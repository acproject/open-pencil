import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { WebSocketServer } from 'ws';
import { z } from 'zod';
import { ALL_TOOLS, CODEGEN_PROMPT, buildComponent, createElement, resolveToTree } from '@open-pencil/core';
const require = createRequire(import.meta.url);
const MCP_VERSION = require('../package.json').version;
const RPC_TIMEOUT = 30_000;
function ok(data) {
    return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
}
function fail(e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { content: [{ type: 'text', text: JSON.stringify({ error: msg }) }], isError: true };
}
export function paramToZod(param) {
    const typeMap = {
        string: () => param.enum
            ? z.enum(param.enum).describe(param.description)
            : z.string().describe(param.description),
        number: () => {
            let s = z.number();
            if (param.min !== undefined)
                s = s.min(param.min);
            if (param.max !== undefined)
                s = s.max(param.max);
            return s.describe(param.description);
        },
        boolean: () => z.boolean().describe(param.description),
        color: () => z.string().describe(param.description),
        'string[]': () => z.array(z.string()).min(1).describe(param.description)
    };
    const schema = typeMap[param.type]();
    return param.required ? schema : schema.optional();
}
export function startServer(options = {}) {
    const httpPort = options.httpPort ?? 7600;
    const wsPort = options.wsPort ?? 7601;
    const enableEval = options.enableEval ?? false;
    const authToken = options.authToken ?? null;
    const corsOrigin = options.corsOrigin ?? null;
    const pending = new Map();
    let browserWs = null;
    let browserToken = null;
    let browserRegistered = false;
    function currentRpcToken() {
        return authToken ?? browserToken;
    }
    // --- WebSocket: browser connects here ---
    function sendToBrowser(body) {
        return new Promise((resolve, reject) => {
            if (!browserWs || browserWs.readyState !== WebSocket.OPEN || !browserRegistered) {
                console.error('[MCP] sendToBrowser failed: browser not connected', {
                    hasBrowserWs: !!browserWs,
                    readyState: browserWs?.readyState,
                    browserRegistered
                });
                reject(new Error('OpenPencil app is not connected'));
                return;
            }
            const id = randomUUID();
            console.log('[MCP] sendToBrowser: sending request', { id, command: body.command });
            const timer = setTimeout(() => {
                pending.delete(id);
                console.error('[MCP] sendToBrowser timeout: request', { id });
                reject(new Error('RPC timeout (30s)'));
            }, RPC_TIMEOUT);
            pending.set(id, { resolve, reject, timer });
            browserWs.send(JSON.stringify({ type: 'request', id, ...body }));
        });
    }
    function handleBrowserMessage(data, ws) {
        try {
            const msg = JSON.parse(data);
            console.log('[MCP] handleBrowserMessage:', msg.type, msg.id);
            if (msg.type === 'register' && msg.token) {
                if (authToken && msg.token !== authToken) {
                    ws.close();
                    return;
                }
                if (browserWs && browserWs !== ws && browserWs.readyState === WebSocket.OPEN) {
                    browserWs.close();
                    rejectAllPending('Browser reconnected');
                }
                browserWs = ws;
                browserToken = msg.token;
                browserRegistered = true;
                console.log('[MCP] Browser registered successfully');
                return;
            }
            if (!browserRegistered || browserWs !== ws)
                return;
            if (msg.type === 'response' && msg.id) {
                console.log('[MCP] Got response for request:', msg.id, { ok: msg.ok, error: msg.error });
                const req = pending.get(msg.id);
                if (!req) {
                    console.error('[MCP] No pending request for response:', msg.id);
                    return;
                }
                pending.delete(msg.id);
                clearTimeout(req.timer);
                if (msg.ok === false)
                    req.reject(new Error(msg.error ?? 'RPC failed'));
                else {
                    const { type: _, id: __, ...payload } = msg;
                    req.resolve(payload);
                }
            }
        }
        catch (e) {
            console.warn('Malformed automation message:', e);
        }
    }
    function rejectAllPending(reason) {
        for (const [id, req] of pending) {
            clearTimeout(req.timer);
            req.reject(new Error(reason));
            pending.delete(id);
        }
    }
    const wss = new WebSocketServer({ port: wsPort, host: '127.0.0.1' });
    wss.on('connection', (ws) => {
        ws.on('message', (raw) => {
            handleBrowserMessage(typeof raw === 'string' ? raw : Buffer.from(raw).toString('utf-8'), ws);
        });
        ws.on('close', () => {
            if (browserWs === ws) {
                browserWs = null;
                browserToken = null;
                browserRegistered = false;
                rejectAllPending('Browser disconnected');
            }
        });
    });
    // --- JSX preprocessing ---
    function preprocessRpc(body) {
        if (body.command !== 'tool')
            return body;
        const args = body.args;
        if (args?.name !== 'render' || !args.args?.jsx)
            return body;
        try {
            const Component = buildComponent(args.args.jsx);
            const element = createElement(Component, null);
            const tree = resolveToTree(element);
            return {
                ...body,
                args: { ...args, args: { ...args.args, jsx: undefined, tree } }
            };
        }
        catch (e) {
            console.warn('JSX preprocessing failed, passing raw:', e instanceof Error ? e.message : e);
            return body;
        }
    }
    // --- HTTP server ---
    const app = new Hono();
    if (corsOrigin) {
        app.use('*', cors({
            origin: corsOrigin,
            allowMethods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
            allowHeaders: [
                'Content-Type',
                'Authorization',
                'x-mcp-token',
                'mcp-session-id',
                'Last-Event-ID',
                'mcp-protocol-version'
            ],
            exposeHeaders: ['mcp-session-id', 'mcp-protocol-version']
        }));
    }
    app.get('/health', (c) => c.json({
        status: browserWs && browserRegistered ? 'ok' : 'no_app',
        authRequired: authToken !== null,
        pendingRequests: pending.size,
        browserConnected: !!browserWs,
        browserRegistered,
        browserReadyState: browserWs?.readyState,
        ...(currentRpcToken() ? { token: currentRpcToken() } : {})
    }));
    app.use('/rpc', async (c, next) => {
        const rpcToken = currentRpcToken();
        if (!browserWs || !browserRegistered || !rpcToken) {
            return c.json({ error: 'OpenPencil app is not connected. Is a document open?' }, 503);
        }
        const auth = c.req.header('authorization');
        const provided = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
        if (provided !== rpcToken) {
            return c.json({ error: 'Unauthorized' }, 401);
        }
        return next();
    });
    app.post('/rpc', async (c) => {
        let body = await c.req.json().catch(() => null);
        if (!body || typeof body !== 'object') {
            return c.json({ error: 'Invalid request body' }, 400);
        }
        try {
            body = preprocessRpc(body);
            const result = await sendToBrowser(body);
            return c.json(result);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            return c.json({ ok: false, error: msg }, 502);
        }
    });
    const mcpSessions = new Map();
    const MAX_MCP_SESSIONS = 10;
    const MCP_SESSION_TTL_MS = 15 * 60_000;
    function cleanupExpiredMCPSessions() {
        const now = Date.now();
        for (const [id, session] of mcpSessions) {
            if (now - session.lastSeen > MCP_SESSION_TTL_MS) {
                mcpSessions.delete(id);
            }
        }
    }
    function createMCPSession(id) {
        const mcpServer = new McpServer({ name: 'open-pencil', version: MCP_VERSION });
        const register = mcpServer.registerTool.bind(mcpServer);
        for (const def of ALL_TOOLS) {
            if (!enableEval && def.name === 'eval')
                continue;
            const shape = {};
            for (const [key, param] of Object.entries(def.params)) {
                shape[key] = paramToZod(param);
            }
            register(def.name, { description: def.description, inputSchema: z.object(shape) }, async (args) => {
                console.log('[MCP] Tool call:', def.name, args);
                try {
                    const result = await sendToBrowser({ command: 'tool', args: { name: def.name, args } });
                    console.log('[MCP] Tool result:', def.name, result);
                    const res = result;
                    if (res.ok === false)
                        return fail(new Error(res.error));
                    const r = res.result;
                    if (r && 'base64' in r && 'mimeType' in r) {
                        return {
                            content: [
                                {
                                    type: 'image',
                                    data: r.base64,
                                    mimeType: r.mimeType
                                }
                            ]
                        };
                    }
                    return ok(r);
                }
                catch (e) {
                    return fail(e);
                }
            });
        }
        register('get_codegen_prompt', {
            description: 'Get design-to-code generation guidelines. Call before generating frontend code.',
            inputSchema: z.object({})
        }, async () => ok({ prompt: CODEGEN_PROMPT }));
        const transport = new WebStandardStreamableHTTPServerTransport({
            sessionIdGenerator: () => id
        });
        // Add debug logging for transport
        const originalSend = transport.send.bind(transport);
        transport.send = async (message, options) => {
            const msgId = message.id;
            const msgMethod = message.method;
            const msgResult = message.result;
            console.log('[MCP] transport.send:', msgMethod || (msgId ? `response to ${msgId}` : 'unknown'));
            try {
                const result = await originalSend(message, options);
                console.log('[MCP] transport.send success');
                return result;
            }
            catch (e) {
                console.error('[MCP] transport.send error:', e);
                throw e;
            }
        };
        void mcpServer.connect(transport);
        mcpSessions.set(id, { transport, lastSeen: Date.now() });
        return transport;
    }
    app.all('/mcp', async (c) => {
        const startTime = Date.now();
        try {
            if (authToken) {
                const auth = c.req.header('authorization');
                const token = auth?.startsWith('Bearer ')
                    ? auth.slice('Bearer '.length)
                    : c.req.header('x-mcp-token');
                if (token !== authToken) {
                    return c.json({ error: 'Unauthorized' }, 401);
                }
            }
            cleanupExpiredMCPSessions();
            const sessionId = c.req.header('mcp-session-id') ?? undefined;
            const existing = sessionId ? mcpSessions.get(sessionId) : undefined;
            if (!existing && mcpSessions.size >= MAX_MCP_SESSIONS) {
                return c.json({ error: 'Too many active MCP sessions' }, { status: 503, headers: { 'Retry-After': '5' } });
            }
            const transport = existing?.transport ?? createMCPSession(sessionId ?? randomUUID());
            const resolvedSessionId = sessionId ??
                [...mcpSessions.entries()].find(([, entry]) => entry.transport === transport)?.[0];
            if (resolvedSessionId) {
                const session = mcpSessions.get(resolvedSessionId);
                if (session)
                    session.lastSeen = Date.now();
            }
            console.log('[MCP] Handling MCP request:', c.req.method, sessionId);
            const response = await transport.handleRequest(c.req.raw);
            console.log('[MCP] MCP request handled in', Date.now() - startTime, 'ms');
            if (c.req.method === 'DELETE' && sessionId) {
                mcpSessions.delete(sessionId);
            }
            return response;
        }
        catch (e) {
            console.error('[MCP] Error handling request:', e);
            throw e;
        }
    });
    return { app, wss, httpPort };
}
