import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Plugin } from 'vite'

function resolveBunCommand(): string {
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA
    if (appData) {
      const npmBun = resolve(appData, 'npm', 'node_modules', 'bun', 'bin', 'bun.exe')
      if (existsSync(npmBun)) {
        return npmBun
      }
    }
    const pathDirs = (process.env.PATH || '').split(';')
    for (const dir of pathDirs) {
      const bunExe = resolve(dir, 'bun.exe')
      if (existsSync(bunExe)) {
        return bunExe
      }
    }
    return 'bun.exe'
  }
  return 'bun'
}

// TODO: production — bundle MCP server as Tauri sidecar or spawn via shell plugin
export function automationPlugin(authToken: string | null, corsOrigin: string): Plugin {
  let child: ReturnType<typeof spawn> | null = null

  return {
    name: 'open-pencil-automation',
    configureServer() {
      if (child) return
      if (process.env.OPENPENCIL_DISABLE_MCP_SPAWN === 'true') return

      const bunCmd = resolveBunCommand()

      child = spawn(bunCmd, ['run', 'packages/mcp/src/index.ts'], {
        stdio: ['ignore', 'inherit', 'pipe'],
        env: {
          ...process.env,
          PORT: '7600',
          WS_PORT: '7601',
          ...(authToken ? { OPENPENCIL_MCP_AUTH_TOKEN: authToken } : {}),
          OPENPENCIL_MCP_CORS_ORIGIN: corsOrigin
        }
      })

      child.stderr?.on('data', (data: Buffer) => {
        const text = data.toString()
        if (text.includes('EADDRINUSE')) {
          console.error(
            '\x1b[31m[MCP] Port 7600 already in use. Is another OpenPencil instance running?\x1b[0m'
          )
          child?.kill()
          child = null
          return
        }
        process.stderr.write(data)
      })

      child.on('exit', (code) => {
        if (code && code !== 0 && child) {
          console.error(`[MCP] Server exited with code ${code}`)
        }
        child = null
      })
    },
    buildEnd() {
      child?.kill()
      child = null
    }
  }
}
