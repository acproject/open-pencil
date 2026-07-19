const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-BeRAGfrS.js","assets/esm-Dn9cCUUK.js","assets/fonts-CtHr95ct.js","assets/fonts-Cyt32BFV.js","assets/rolldown-runtime-QTnfLwEv.js","assets/constants-C8X1U_MM.js","assets/preload-helper-Czpn1I53.js","assets/layout-CxLxNGKf.js","assets/layout-Ch2gPDpI.js","assets/direction-cx9Y6igi.js","assets/canvaskit-Dqs2w2Fj.js","assets/__vite-browser-external-BRm5n2qg.js","assets/core-DnnZJw23.js","assets/core-DNaw6KYU.js","assets/src-BSyOKhXh.js","assets/svg-zx1ohOxd.js","assets/color-DXLypoth.js","assets/render-TxkaeLnu.js","assets/parse-path-naeDPQdc.js","assets/src-BvRk9kiK.js","assets/index-Bmov8ZdT.js","assets/index-CwQze6yO.css","assets/dist-js-CaRtY6X6.js","assets/dist-js-5WpSpE_m.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{A as t,B as n,C as r,D as i,E as a,F as o,H as s,I as c,L as l,M as u,N as d,O as f,P as p,R as m,T as h,c as g,d as _,g as v,h as y,j as b,k as x,l as S,m as C,p as w,t as T,u as E,v as D,w as O,x as ee,z as k}from"./svg-zx1ohOxd.js";import{A,B as j,C as M,D as te,E as N,F as ne,H as re,I as ie,K as ae,L as oe,M as P,N as se,O as ce,P as le,R as ue,T as de,U as fe,V as pe,W as me,c as he,g as ge,h as _e,i as ve,j as ye,k as be,m as xe,n as Se,p as Ce,q as we,t as Te,v as Ee,y as De,z as Oe}from"./constants-C8X1U_MM.js";import{r as ke}from"./esm-Dn9cCUUK.js";import{l as Ae,o as je,r as Me,u as Ne}from"./color-DXLypoth.js";import{t as Pe}from"./preload-helper-Czpn1I53.js";import{_ as Fe,b as Ie,c as Le,f as Re,g as ze,h as Be,i as Ve,l as He,n as Ue,r as We,s as Ge,t as Ke,u as qe,y as Je}from"./fonts-Cyt32BFV.js";import{i as Ye,n as Xe,t as Ze}from"./layout-Ch2gPDpI.js";import{r as Qe}from"./direction-cx9Y6igi.js";import{t as $e}from"./parse-path-naeDPQdc.js";function et(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var F={},tt=[],nt=()=>{},rt=()=>!1,it=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),at=e=>e.startsWith(`onUpdate:`),I=Object.assign,ot=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},st=Object.prototype.hasOwnProperty,L=(e,t)=>st.call(e,t),R=Array.isArray,ct=e=>ht(e)===`[object Map]`,lt=e=>ht(e)===`[object Set]`,ut=e=>ht(e)===`[object Date]`,dt=e=>ht(e)===`[object RegExp]`,z=e=>typeof e==`function`,B=e=>typeof e==`string`,ft=e=>typeof e==`symbol`,V=e=>typeof e==`object`&&!!e,pt=e=>(V(e)||z(e))&&z(e.then)&&z(e.catch),mt=Object.prototype.toString,ht=e=>mt.call(e),gt=e=>ht(e).slice(8,-1),_t=e=>ht(e)===`[object Object]`,vt=e=>B(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,yt=et(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),bt=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},xt=/-\w/g,St=bt(e=>e.replace(xt,e=>e.slice(1).toUpperCase())),Ct=/\B([A-Z])/g,wt=bt(e=>e.replace(Ct,`-$1`).toLowerCase()),Tt=bt(e=>e.charAt(0).toUpperCase()+e.slice(1)),Et=bt(e=>e?`on${Tt(e)}`:``),Dt=(e,t)=>!Object.is(e,t),Ot=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},kt=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},At=e=>{let t=parseFloat(e);return isNaN(t)?e:t},jt=e=>{let t=B(e)?Number(e):NaN;return isNaN(t)?e:t},Mt,Nt=()=>Mt||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{},Pt=et(`Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol`);function Ft(e){if(R(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=B(r)?zt(r):Ft(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(B(e)||V(e))return e}var It=/;(?![^(]*\))/g,Lt=/:([^]+)/,Rt=/\/\*[^]*?\*\//g;function zt(e){let t={};return e.replace(Rt,``).split(It).forEach(e=>{if(e){let n=e.split(Lt);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function Bt(e){let t=``;if(B(e))t=e;else if(R(e))for(let n=0;n<e.length;n++){let r=Bt(e[n]);r&&(t+=r+` `)}else if(V(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}function Vt(e){if(!e)return null;let{class:t,style:n}=e;return t&&!B(t)&&(e.class=Bt(t)),n&&(e.style=Ft(n)),e}var Ht=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,Ut=et(Ht);Ht+``;function Wt(e){return!!e||e===``}function Gt(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=Kt(e[r],t[r]);return n}function Kt(e,t){if(e===t)return!0;let n=ut(e),r=ut(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=ft(e),r=ft(t),n||r)return e===t;if(n=R(e),r=R(t),n||r)return n&&r?Gt(e,t):!1;if(n=V(e),r=V(t),n||r){if(!n||!r||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e){let r=e.hasOwnProperty(n),i=t.hasOwnProperty(n);if(r&&!i||!r&&i||!Kt(e[n],t[n]))return!1}}return String(e)===String(t)}function qt(e,t){return e.findIndex(e=>Kt(e,t))}var Jt=e=>!!(e&&e.__v_isRef===!0),Yt=e=>B(e)?e:e==null?``:R(e)||V(e)&&(e.toString===mt||!z(e.toString))?Jt(e)?Yt(e.value):JSON.stringify(e,Xt,2):String(e),Xt=(e,t)=>Jt(t)?Xt(e,t.value):ct(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Zt(t,r)+` =>`]=n,e),{})}:lt(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Zt(e))}:ft(t)?Zt(t):V(t)&&!R(t)&&!_t(t)?String(t):t,Zt=(e,t=``)=>ft(e)?`Symbol(${e.description??t})`:e;function Qt(e){return e==null?`initial`:typeof e==`string`?e===``?` `:e:String(e)}var $t,en=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&$t&&($t.active?(this.parent=$t,this.index=($t.scopes||=[]).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=$t;try{return $t=this,e()}finally{$t=t}}}on(){++this._on===1&&(this.prevScope=$t,$t=this)}off(){if(this._on>0&&--this._on===0){if($t===this)$t=this.prevScope;else{let e=$t;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function tn(e){return new en(e)}function nn(){return $t}function rn(e,t=!1){$t&&$t.cleanups.push(e)}var H,an=new WeakSet,on=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,$t&&($t.active?$t.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,an.has(this)&&(an.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||un(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Tn(this),pn(this);let e=H,t=xn;H=this,xn=!0;try{return this.fn()}finally{mn(this),H=e,xn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)_n(e);this.deps=this.depsTail=void 0,Tn(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?an.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){hn(this)&&this.run()}get dirty(){return hn(this)}},sn=0,cn,ln;function un(e,t=!1){if(e.flags|=8,t){e.next=ln,ln=e;return}e.next=cn,cn=e}function dn(){sn++}function fn(){if(--sn>0)return;if(ln){let e=ln;for(ln=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;cn;){let t=cn;for(cn=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function pn(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function mn(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),_n(r),vn(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function hn(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(gn(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function gn(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===En)||(e.globalVersion=En,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!hn(e))))return;e.flags|=2;let t=e.dep,n=H,r=xn;H=e,xn=!0;try{pn(e);let n=e.fn(e._value);(t.version===0||Dt(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{H=n,xn=r,mn(e),e.flags&=-3}}function _n(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)_n(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function vn(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function yn(e,t){e.effect instanceof on&&(e=e.effect.fn);let n=new on(e);t&&I(n,t);try{n.run()}catch(e){throw n.stop(),e}let r=n.run.bind(n);return r.effect=n,r}function bn(e){e.effect.stop()}var xn=!0,Sn=[];function Cn(){Sn.push(xn),xn=!1}function wn(){let e=Sn.pop();xn=e===void 0||e}function Tn(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=H;H=void 0;try{t()}finally{H=e}}}var En=0,Dn=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},On=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!H||!xn||H===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==H)t=this.activeLink=new Dn(H,this),H.deps?(t.prevDep=H.depsTail,H.depsTail.nextDep=t,H.depsTail=t):H.deps=H.depsTail=t,kn(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=H.depsTail,t.nextDep=void 0,H.depsTail.nextDep=t,H.depsTail=t,H.deps===t&&(H.deps=e)}return t}trigger(e){this.version++,En++,this.notify(e)}notify(e){dn();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{fn()}}};function kn(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)kn(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var An=new WeakMap,jn=Symbol(``),Mn=Symbol(``),Nn=Symbol(``);function Pn(e,t,n){if(xn&&H){let t=An.get(e);t||An.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new On),r.map=t,r.key=n),r.track()}}function Fn(e,t,n,r,i,a){let o=An.get(e);if(!o){En++;return}let s=e=>{e&&e.trigger()};if(dn(),t===`clear`)o.forEach(s);else{let i=R(e),a=i&&vt(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Nn||!ft(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Nn)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(jn)),ct(e)&&s(o.get(Mn)));break;case`delete`:i||(s(o.get(jn)),ct(e)&&s(o.get(Mn)));break;case`set`:ct(e)&&s(o.get(jn));break}}fn()}function In(e,t){let n=An.get(e);return n&&n.get(t)}function Ln(e){let t=U(e);return t===e?t:(Pn(t,`iterate`,Nn),Tr(e)?t:t.map(Or))}function Rn(e){return Pn(e=U(e),`iterate`,Nn),e}function zn(e,t){return wr(e)?kr(Cr(e)?Or(t):t):Or(t)}var Bn={__proto__:null,[Symbol.iterator](){return Vn(this,Symbol.iterator,e=>zn(this,e))},concat(...e){return Ln(this).concat(...e.map(e=>R(e)?Ln(e):e))},entries(){return Vn(this,`entries`,e=>(e[1]=zn(this,e[1]),e))},every(e,t){return Un(this,`every`,e,t,void 0,arguments)},filter(e,t){return Un(this,`filter`,e,t,e=>e.map(e=>zn(this,e)),arguments)},find(e,t){return Un(this,`find`,e,t,e=>zn(this,e),arguments)},findIndex(e,t){return Un(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return Un(this,`findLast`,e,t,e=>zn(this,e),arguments)},findLastIndex(e,t){return Un(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return Un(this,`forEach`,e,t,void 0,arguments)},includes(...e){return Gn(this,`includes`,e)},indexOf(...e){return Gn(this,`indexOf`,e)},join(e){return Ln(this).join(e)},lastIndexOf(...e){return Gn(this,`lastIndexOf`,e)},map(e,t){return Un(this,`map`,e,t,void 0,arguments)},pop(){return Kn(this,`pop`)},push(...e){return Kn(this,`push`,e)},reduce(e,...t){return Wn(this,`reduce`,e,t)},reduceRight(e,...t){return Wn(this,`reduceRight`,e,t)},shift(){return Kn(this,`shift`)},some(e,t){return Un(this,`some`,e,t,void 0,arguments)},splice(...e){return Kn(this,`splice`,e)},toReversed(){return Ln(this).toReversed()},toSorted(e){return Ln(this).toSorted(e)},toSpliced(...e){return Ln(this).toSpliced(...e)},unshift(...e){return Kn(this,`unshift`,e)},values(){return Vn(this,`values`,e=>zn(this,e))}};function Vn(e,t,n){let r=Rn(e),i=r[t]();return r!==e&&!Tr(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var Hn=Array.prototype;function Un(e,t,n,r,i,a){let o=Rn(e),s=o!==e&&!Tr(e),c=o[t];if(c!==Hn[t]){let t=c.apply(e,a);return s?Or(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,zn(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function Wn(e,t,n,r){let i=Rn(e),a=i!==e&&!Tr(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=zn(e,t)),n.call(this,t,zn(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?zn(e,c):c}function Gn(e,t,n){let r=U(e);Pn(r,`iterate`,Nn);let i=r[t](...n);return(i===-1||i===!1)&&Er(n[0])?(n[0]=U(n[0]),r[t](...n)):i}function Kn(e,t,n=[]){Cn(),dn();let r=U(e)[t].apply(e,n);return fn(),wn(),r}var qn=et(`__proto__,__v_isRef,__isVue`),Jn=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(ft));function Yn(e){ft(e)||(e=String(e));let t=U(this);return Pn(t,`has`,e),t.hasOwnProperty(e)}var Xn=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?gr:hr:i?mr:pr).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=R(e);if(!r){let e;if(a&&(e=Bn[t]))return e;if(t===`hasOwnProperty`)return Yn}let o=Reflect.get(e,t,W(e)?e:n);if((ft(t)?Jn.has(t):qn(t))||(r||Pn(e,`get`,t),i))return o;if(W(o)){let e=a&&vt(t)?o:o.value;return r&&V(e)?br(e):e}return V(o)?r?br(o):vr(o):o}},Zn=class extends Xn{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=R(e)&&vt(t);if(!this._isShallow){let e=wr(i);if(!Tr(n)&&!wr(n)&&(i=U(i),n=U(n)),!a&&W(i)&&!W(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:L(e,t),s=Reflect.set(e,t,n,W(e)?e:r);return e===U(r)&&s&&(o?Dt(n,i)&&Fn(e,`set`,t,n,i):Fn(e,`add`,t,n)),s}deleteProperty(e,t){let n=L(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&Fn(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!ft(t)||!Jn.has(t))&&Pn(e,`has`,t),n}ownKeys(e){return Pn(e,`iterate`,R(e)?`length`:jn),Reflect.ownKeys(e)}},Qn=class extends Xn{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},$n=new Zn,er=new Qn,tr=new Zn(!0),nr=new Qn(!0),rr=e=>e,ir=e=>Reflect.getPrototypeOf(e);function ar(e,t,n){return function(...r){let i=this.__v_raw,a=U(i),o=ct(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),u=n?rr:t?kr:Or;return!t&&Pn(a,`iterate`,c?Mn:jn),I(Object.create(l),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[u(e[0]),u(e[1])]:u(e),done:t}}})}}function or(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function sr(e,t){let n={get(n){let r=this.__v_raw,i=U(r),a=U(n);e||(Dt(n,a)&&Pn(i,`get`,n),Pn(i,`get`,a));let{has:o}=ir(i),s=t?rr:e?kr:Or;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&Pn(U(t),`iterate`,jn),t.size},has(t){let n=this.__v_raw,r=U(n),i=U(t);return e||(Dt(t,i)&&Pn(r,`has`,t),Pn(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=U(a),s=t?rr:e?kr:Or;return!e&&Pn(o,`iterate`,jn),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return I(n,e?{add:or(`add`),set:or(`set`),delete:or(`delete`),clear:or(`clear`)}:{add(e){let n=U(this),r=ir(n),i=U(e),a=!t&&!Tr(e)&&!wr(e)?i:e;return r.has.call(n,a)||Dt(e,a)&&r.has.call(n,e)||Dt(i,a)&&r.has.call(n,i)||(n.add(a),Fn(n,`add`,a,a)),this},set(e,n){!t&&!Tr(n)&&!wr(n)&&(n=U(n));let r=U(this),{has:i,get:a}=ir(r),o=i.call(r,e);o||=(e=U(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?Dt(n,s)&&Fn(r,`set`,e,n,s):Fn(r,`add`,e,n),this},delete(e){let t=U(this),{has:n,get:r}=ir(t),i=n.call(t,e);i||=(e=U(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&Fn(t,`delete`,e,void 0,a),o},clear(){let e=U(this),t=e.size!==0,n=e.clear();return t&&Fn(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=ar(r,e,t)}),n}function cr(e,t){let n=sr(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(L(n,r)&&r in t?n:t,r,i)}var lr={get:cr(!1,!1)},ur={get:cr(!1,!0)},dr={get:cr(!0,!1)},fr={get:cr(!0,!0)},pr=new WeakMap,mr=new WeakMap,hr=new WeakMap,gr=new WeakMap;function _r(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function vr(e){return wr(e)?e:Sr(e,!1,$n,lr,pr)}function yr(e){return Sr(e,!1,tr,ur,mr)}function br(e){return Sr(e,!0,er,dr,hr)}function xr(e){return Sr(e,!0,nr,fr,gr)}function Sr(e,t,n,r,i){if(!V(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=_r(gt(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Cr(e){return wr(e)?Cr(e.__v_raw):!!(e&&e.__v_isReactive)}function wr(e){return!!(e&&e.__v_isReadonly)}function Tr(e){return!!(e&&e.__v_isShallow)}function Er(e){return e?!!e.__v_raw:!1}function U(e){let t=e&&e.__v_raw;return t?U(t):e}function Dr(e){return!L(e,`__v_skip`)&&Object.isExtensible(e)&&kt(e,`__v_skip`,!0),e}var Or=e=>V(e)?vr(e):e,kr=e=>V(e)?br(e):e;function W(e){return e?e.__v_isRef===!0:!1}function Ar(e){return jr(e,!1)}function G(e){return jr(e,!0)}function jr(e,t){return W(e)?e:new Mr(e,t)}var Mr=class{constructor(e,t){this.dep=new On,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:U(e),this._value=t?e:Or(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Tr(e)||wr(e);e=n?e:U(e),Dt(e,t)&&(this._rawValue=e,this._value=n?e:Or(e),this.dep.trigger())}};function Nr(e){e.dep&&e.dep.trigger()}function Pr(e){return W(e)?e.value:e}function K(e){return z(e)?e():Pr(e)}var Fr={get:(e,t,n)=>t===`__v_raw`?e:Pr(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return W(i)&&!W(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Ir(e){return Cr(e)?e:new Proxy(e,Fr)}var Lr=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new On,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function Rr(e){return new Lr(e)}function zr(e){let t=R(e)?Array(e.length):{};for(let n in e)t[n]=Ur(e,n);return t}var Br=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=ft(t)?t:String(t),this._raw=U(e);let r=!0,i=e;if(!R(e)||ft(this._key)||!vt(this._key))do r=!Er(i)||Tr(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=Pr(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&W(this._raw[this._key])){let t=this._object[this._key];if(W(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return In(this._raw,this._key)}},Vr=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function Hr(e,t,n){return W(e)?e:z(e)?new Vr(e):V(e)&&arguments.length>1?Ur(e,t,n):Ar(e)}function Ur(e,t,n){return new Br(e,t,n)}var Wr=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new On(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=En-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&H!==this)return un(this,!0),!0}get value(){let e=this.dep.track();return gn(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function Gr(e,t,n=!1){let r,i;return z(e)?r=e:(r=e.get,i=e.set),new Wr(r,i,n)}var Kr={GET:`get`,HAS:`has`,ITERATE:`iterate`},qr={SET:`set`,ADD:`add`,DELETE:`delete`,CLEAR:`clear`},Jr={},Yr=new WeakMap,Xr=void 0;function Zr(){return Xr}function Qr(e,t=!1,n=Xr){if(n){let t=Yr.get(n);t||Yr.set(n,t=[]),t.push(e)}}function $r(e,t,n=F){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:c}=n,l=e=>i?e:Tr(e)||i===!1||i===0?ei(e,1):ei(e),u,d,f,p,m=!1,h=!1;if(W(e)?(d=()=>e.value,m=Tr(e)):Cr(e)?(d=()=>l(e),m=!0):R(e)?(h=!0,m=e.some(e=>Cr(e)||Tr(e)),d=()=>e.map(e=>{if(W(e))return e.value;if(Cr(e))return l(e);if(z(e))return c?c(e,2):e()})):d=z(e)?t?c?()=>c(e,2):e:()=>{if(f){Cn();try{f()}finally{wn()}}let t=Xr;Xr=u;try{return c?c(e,3,[p]):e(p)}finally{Xr=t}}:nt,t&&i){let e=d,t=i===!0?1/0:i;d=()=>ei(e(),t)}let g=nn(),_=()=>{u.stop(),g&&g.active&&ot(g.effects,u)};if(a&&t){let e=t;t=(...t)=>{let n=e(...t);return _(),n}}let v=h?Array(e.length).fill(Jr):Jr,y=e=>{if(!(!(u.flags&1)||!u.dirty&&!e))if(t){let n=u.run();if(e||i||m||(h?n.some((e,t)=>Dt(e,v[t])):Dt(n,v))){f&&f();let e=Xr;Xr=u;try{let e=[n,v===Jr?void 0:h&&v[0]===Jr?[]:v,p];v=n,c?c(t,3,e):t(...e)}finally{Xr=e}}}else u.run()};return s&&s(y),u=new on(d),u.scheduler=o?()=>o(y,!1):y,p=e=>Qr(e,!1,u),f=u.onStop=()=>{let e=Yr.get(u);if(e){if(c)c(e,4);else for(let t of e)t();Yr.delete(u)}},t?r?y(!0):v=u.run():o?o(y.bind(null,!0),!0):u.run(),_.pause=u.pause.bind(u),_.resume=u.resume.bind(u),_.stop=_,_}function ei(e,t=1/0,n){if(t<=0||!V(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,W(e))ei(e.value,t,n);else if(R(e))for(let r=0;r<e.length;r++)ei(e[r],t,n);else if(lt(e)||ct(e))e.forEach(e=>{ei(e,t,n)});else if(_t(e)){for(let r in e)ei(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&ei(e[r],t,n)}return e}var ti=[];function ni(e){ti.push(e)}function ri(){ti.pop()}function ii(e,t){}var ai={SETUP_FUNCTION:0,0:`SETUP_FUNCTION`,RENDER_FUNCTION:1,1:`RENDER_FUNCTION`,NATIVE_EVENT_HANDLER:5,5:`NATIVE_EVENT_HANDLER`,COMPONENT_EVENT_HANDLER:6,6:`COMPONENT_EVENT_HANDLER`,VNODE_HOOK:7,7:`VNODE_HOOK`,DIRECTIVE_HOOK:8,8:`DIRECTIVE_HOOK`,TRANSITION_HOOK:9,9:`TRANSITION_HOOK`,APP_ERROR_HANDLER:10,10:`APP_ERROR_HANDLER`,APP_WARN_HANDLER:11,11:`APP_WARN_HANDLER`,FUNCTION_REF:12,12:`FUNCTION_REF`,ASYNC_COMPONENT_LOADER:13,13:`ASYNC_COMPONENT_LOADER`,SCHEDULER:14,14:`SCHEDULER`,COMPONENT_UPDATE:15,15:`COMPONENT_UPDATE`,APP_UNMOUNT_CLEANUP:16,16:`APP_UNMOUNT_CLEANUP`},oi={sp:`serverPrefetch hook`,bc:`beforeCreate hook`,c:`created hook`,bm:`beforeMount hook`,m:`mounted hook`,bu:`beforeUpdate hook`,u:`updated`,bum:`beforeUnmount hook`,um:`unmounted hook`,a:`activated hook`,da:`deactivated hook`,ec:`errorCaptured hook`,rtc:`renderTracked hook`,rtg:`renderTriggered hook`,0:`setup function`,1:`render function`,2:`watcher getter`,3:`watcher callback`,4:`watcher cleanup function`,5:`native event handler`,6:`component event handler`,7:`vnode hook`,8:`directive hook`,9:`transition hook`,10:`app errorHandler`,11:`app warnHandler`,12:`ref function`,13:`async component loader`,14:`scheduler flush`,15:`component update`,16:`app unmount cleanup function`};function si(e,t,n,r){try{return r?e(...r):e()}catch(e){li(e,t,n)}}function ci(e,t,n,r){if(z(e)){let i=si(e,t,n,r);return i&&pt(i)&&i.catch(e=>{li(e,t,n)}),i}if(R(e)){let i=[];for(let a=0;a<e.length;a++)i.push(ci(e[a],t,n,r));return i}}function li(e,t,n,r=!0){let i=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||F;if(t){let r=t.parent,i=t.proxy,o=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,o)===!1)return}r=r.parent}if(a){Cn(),si(a,null,10,[e,i,o]),wn();return}}ui(e,n,i,r,o)}function ui(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var di=[],fi=-1,pi=[],mi=null,hi=0,gi=Promise.resolve(),_i=null;function vi(e){let t=_i||gi;return e?t.then(this?e.bind(this):e):t}function yi(e){let t=fi+1,n=di.length;for(;t<n;){let r=t+n>>>1,i=di[r],a=Ti(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function bi(e){if(!(e.flags&1)){let t=Ti(e),n=di[di.length-1];!n||!(e.flags&2)&&t>=Ti(n)?di.push(e):di.splice(yi(t),0,e),e.flags|=1,xi()}}function xi(){_i||=gi.then(Ei)}function Si(e){R(e)?pi.push(...e):mi&&e.id===-1?mi.splice(hi+1,0,e):e.flags&1||(pi.push(e),e.flags|=1),xi()}function Ci(e,t,n=fi+1){for(;n<di.length;n++){let t=di[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;di.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function wi(e){if(pi.length){let e=[...new Set(pi)].sort((e,t)=>Ti(e)-Ti(t));if(pi.length=0,mi){mi.push(...e);return}for(mi=e,hi=0;hi<mi.length;hi++){let e=mi[hi];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}mi=null,hi=0}}var Ti=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ei(e){try{for(fi=0;fi<di.length;fi++){let e=di[fi];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),si(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;fi<di.length;fi++){let e=di[fi];e&&(e.flags&=-2)}fi=-1,di.length=0,wi(e),_i=null,(di.length||pi.length)&&Ei(e)}}var Di,Oi=[];function ki(e,t){Di=e,Di?(Di.enabled=!0,Oi.forEach(({event:e,args:t})=>Di.emit(e,...t)),Oi=[]):typeof window<`u`&&window.HTMLElement&&!(window.navigator?.userAgent)?.includes(`jsdom`)?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(e=>{ki(e,t)}),setTimeout(()=>{Di||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,Oi=[])},3e3)):Oi=[]}var Ai=null,ji=null;function Mi(e){let t=Ai;return Ai=e,ji=e&&e.type.__scopeId||null,t}function Ni(e){ji=e}function Pi(){ji=null}var Fi=e=>Ii;function Ii(e,t=Ai,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Lc(-1);let i=Mi(t),a=Mc.length,o;try{o=e(...n)}finally{for(let e=Mc.length;e>a;e--)Fc();Mi(i),r._d&&Lc(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Li(e,t){if(Ai===null)return e;let n=Tl(Ai),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[i,a,o,s=F]=t[e];i&&(z(i)&&(i={mounted:i,updated:i}),i.deep&&ei(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:o,modifiers:s}))}return e}function Ri(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(Cn(),ci(c,n,8,[e.el,s,e,t]),wn())}}function zi(e,t){if(sl){let n=sl.provides,r=sl.parent&&sl.parent.provides;r===n&&(n=sl.provides=Object.create(r)),n[e]=t}}function Bi(e,t,n=!1){let r=cl();if(r||ws){let i=ws?ws._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&z(t)?t.call(r&&r.proxy):t}}function Vi(){return!!(cl()||ws)}var Hi=Symbol.for(`v-scx`),Ui=()=>Bi(Hi);function Wi(e,t){return Ji(e,null,t)}function Gi(e,t){return Ji(e,null,{flush:`post`})}function Ki(e,t){return Ji(e,null,{flush:`sync`})}function qi(e,t,n){return Ji(e,t,n)}function Ji(e,t,n=F){let{immediate:r,deep:i,flush:a,once:o}=n,s=I({},n),c=t&&r||!t&&a!==`post`,l;if(ml){if(a===`sync`){let e=Ui();l=e.__watcherHandles||=[]}else if(!c){let e=()=>{};return e.stop=nt,e.resume=nt,e.pause=nt,e}}let u=sl;s.call=(e,t,n)=>ci(e,u,t,n);let d=!1;a===`post`?s.scheduler=e=>{rc(e,u&&u.suspense)}:a!==`sync`&&(d=!0,s.scheduler=(e,t)=>{t?e():bi(e)}),s.augmentJob=e=>{t&&(e.flags|=4),d&&(e.flags|=2,u&&(e.id=u.uid,e.i=u))};let f=$r(e,t,s);return ml&&(l?l.push(f):c&&f()),f}function Yi(e,t,n){let r=this.proxy,i=B(e)?e.includes(`.`)?Xi(r,e):()=>r[e]:e.bind(r,r),a;z(t)?a=t:(a=t.handler,n=t);let o=dl(this),s=Ji(i,a.bind(r),n);return o(),s}function Xi(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Zi=new WeakMap,Qi=Symbol(`_vte`),$i=e=>e.__isTeleport,ea=e=>e&&(e.disabled||e.disabled===``),ta=e=>e&&(e.defer||e.defer===``),na=e=>typeof SVGElement<`u`&&e instanceof SVGElement,ra=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,ia=(e,t)=>{let n=e&&e.to;return B(n)?t?t(n):null:n},aa={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=ea(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=ea(e.props),r=e.target=ia(e.props,m),a=ua(r,e,h,p);r&&(o!==`svg`&&na(r)?o=`svg`:o!==`mathml`&&ra(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(b(e,r,a),la(e,!1)))},S=e=>{let t=()=>{if(Zi.get(e)===t){if(Zi.delete(e),ea(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),la(e,!0)}x(e)}};Zi.set(e,t),rc(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),ta(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),la(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=Zi.get(e);if(u){u.flags|=8,Zi.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=ea(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||na(p)?o=`svg`:(o===`mathml`||ra(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),uc(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):oa(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=ia(t.props,m);e&&(t.target=e,oa(t,e,null,l,0))}else g&&oa(t,p,h,l,1);la(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=ea(f),m=a||!p,h=Zi.get(e);if(h&&(h.flags|=8,Zi.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:oa,hydrate:sa};function oa(e,t,n,{o:{insert:r},m:i},a=2){a===0&&r(e.targetAnchor,t,n);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!Zi.has(e)&&(!d||ea(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function sa(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=ia(t.props,c),h=ea(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||ua(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||ua(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),la(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var ca=aa;function la(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function ua(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[Qi]=o,e&&(r(a,e,i),r(o,e,i)),o}var da=Symbol(`_leaveCb`),fa=Symbol(`_enterCb`);function pa(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return vo(()=>{e.isMounted=!0}),xo(()=>{e.isUnmounting=!0}),e}var ma=[Function,Array],ha={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:ma,onEnter:ma,onAfterEnter:ma,onEnterCancelled:ma,onBeforeLeave:ma,onLeave:ma,onAfterLeave:ma,onLeaveCancelled:ma,onBeforeAppear:ma,onAppear:ma,onAfterAppear:ma,onAppearCancelled:ma},ga=e=>{let t=e.subTree;return t.component?ga(t.component):t},_a={name:`BaseTransition`,props:ha,setup(e,{slots:t}){let n=cl(),r=pa();return()=>{let i=t.default&&Ta(t.default(),!0),a=i&&i.length?va(i):n.subTree?Qc():void 0;if(!a)return;let o=U(e),{mode:s}=o;if(r.isLeaving)return Sa(a);let c=Ca(a);if(!c)return Sa(a);let l=xa(c,o,r,n,e=>l=e);c.type!==Ac&&wa(c,l);let u=n.subTree&&Ca(n.subTree);if(u&&u.type!==Ac&&!Hc(u,c)&&ga(n).type!==Ac){let e=xa(u,o,r,n);if(wa(u,e),s===`out-in`&&c.type!==Ac)return r.isLeaving=!0,e.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete e.afterLeave,u=void 0},Sa(a);s===`in-out`&&c.type!==Ac?e.delayLeave=(e,t,n)=>{let i=ba(r,u);i[String(u.key)]=u,e[da]=()=>{t(),e[da]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function va(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Ac){t=n;break}}return t}var ya=_a;function ba(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function xa(e,t,n,r,i){let{appear:a,mode:o,persisted:s=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:d,onBeforeLeave:f,onLeave:p,onAfterLeave:m,onLeaveCancelled:h,onBeforeAppear:g,onAppear:_,onAfterAppear:v,onAppearCancelled:y}=t,b=String(e.key),x=ba(n,e),S=(e,t)=>{e&&ci(e,r,9,t)},C=(e,t)=>{let n=t[1];S(e,t),R(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},w={mode:o,persisted:s,beforeEnter(t){let r=c;if(!n.isMounted)if(a)r=g||c;else return;t[da]&&t[da](!0);let i=x[b];i&&Hc(e,i)&&i.el[da]&&i.el[da](),S(r,[t])},enter(t){if(x[b]===e)return;let r=l,i=u,o=d;if(!n.isMounted)if(a)r=_||l,i=v||u,o=y||d;else return;let s=!1;t[fa]=e=>{s||(s=!0,S(e?o:i,[t]),w.delayedLeave&&w.delayedLeave(),t[fa]=void 0)};let c=t[fa].bind(null,!1);r?C(r,[t,c]):c()},leave(t,r){let i=String(e.key);if(t[fa]&&t[fa](!0),n.isUnmounting)return r();S(f,[t]);let a=!1;t[da]=n=>{a||(a=!0,r(),S(n?h:m,[t]),t[da]=void 0,x[i]===e&&delete x[i])};let o=t[da].bind(null,!1);x[i]=e,p?C(p,[t,o]):o()},clone(e){let a=xa(e,t,n,r,i);return i&&i(a),a}};return w}function Sa(e){if(ao(e))return e=Yc(e),e.children=null,e}function Ca(e){if(!ao(e))return $i(e.type)&&e.children?va(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&z(n.default))return n.default()}}function wa(e,t){e.shapeFlag&6&&e.component?(e.transition=t,wa(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Ta(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===Oc?(o.patchFlag&128&&i++,r=r.concat(Ta(o.children,t,s))):(t||o.type!==Ac)&&r.push(s==null?o:Yc(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function Ea(e,t){return z(e)?I({name:e.name},t,{setup:e}):e}function Da(){let e=cl();return e?(e.appContext.config.idPrefix||`v`)+`-`+e.ids[0]+e.ids[1]++:``}function Oa(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function ka(e){let t=cl(),n=G(null);if(t){let r=t.refs===F?t.refs={}:t.refs;Object.defineProperty(r,e,{enumerable:!0,get:()=>n.value,set:e=>n.value=e})}return n}function Aa(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var ja=new WeakMap;function Ma(e,t,n,r,i=!1){if(R(e)){e.forEach((e,a)=>Ma(e,t&&(R(t)?t[a]:t),n,r,i));return}if(no(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Ma(e,t,n,r.component.subTree);return}let a=r.shapeFlag&4?Tl(r.component):r.el,o=i?null:a,{i:s,r:c}=e,l=t&&t.r,u=s.refs===F?s.refs={}:s.refs,d=s.setupState,f=U(d),p=d===F?rt:e=>!Aa(u,e)&&L(f,e),m=(e,t)=>!(t&&Aa(u,t));if(l!=null&&l!==c){if(Na(t),B(l))u[l]=null,p(l)&&(d[l]=null);else if(W(l)){let e=t;m(l,e.k)&&(l.value=null),e.k&&(u[e.k]=null)}}if(z(c))si(c,s,12,[o,u]);else{let t=B(c),r=W(c);if(t||r){let s=()=>{if(e.f){let n=t?p(c)?d[c]:u[c]:m(c)||!e.k?c.value:u[e.k];if(i)R(n)&&ot(n,a);else if(R(n))n.includes(a)||n.push(a);else if(t)u[c]=[a],p(c)&&(d[c]=u[c]);else{let t=[a];m(c,e.k)&&(c.value=t),e.k&&(u[e.k]=t)}}else t?(u[c]=o,p(c)&&(d[c]=o)):r&&(m(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){let t=()=>{s(),ja.delete(e)};t.id=-1,ja.set(e,t),rc(t,n)}else Na(e),s()}}}function Na(e){let t=ja.get(e);t&&(t.flags|=8,ja.delete(e))}var Pa=!1,Fa=()=>{Pa||=(console.error(`Hydration completed but contains mismatches.`),!0)},Ia=e=>e.namespaceURI.includes(`svg`)&&e.tagName!==`foreignObject`,La=e=>e.namespaceURI.includes(`MathML`),Ra=e=>{if(e.nodeType===1){if(Ia(e))return`svg`;if(La(e))return`mathml`}},za=e=>e.nodeType===8;function Ba(e){let{mt:t,p:n,o:{patchProp:r,createText:i,nextSibling:a,parentNode:o,remove:s,insert:c,createComment:l}}=e,u=(e,t)=>{if(!t.hasChildNodes()){n(null,e,t),wi(),t._vnode=e;return}d(t.firstChild,e,null,null,null),wi(),t._vnode=e},d=(n,r,s,l,u,y=!1)=>{y||=!!r.dynamicChildren;let b=za(n)&&n.data===`[`,x=()=>h(n,r,s,l,u,b),{type:S,ref:C,shapeFlag:w,patchFlag:T}=r,E=n.nodeType;r.el=n,T===-2&&(y=!1,r.dynamicChildren=null);let D=null;switch(S){case kc:E===3?(n.data!==r.children&&(Fa(),n.data=r.children),D=a(n)):r.children===``?(c(r.el=i(``),o(n),n),D=n):D=x();break;case Ac:v(n)?(D=a(n),_(r.el=n.content.firstChild,n,s)):D=E!==8||b?x():a(n);break;case jc:if(b&&(n=a(n),E=n.nodeType),E===1||E===3){D=n;let e=!r.children.length;for(let t=0;t<r.staticCount;t++)e&&(r.children+=D.nodeType===1?D.outerHTML:D.data),t===r.staticCount-1&&(r.anchor=D),D=a(D);return b?a(D):D}else x();break;case Oc:D=b?m(n,r,s,l,u,y):x();break;default:if(w&1)D=(E!==1||r.type.toLowerCase()!==n.tagName.toLowerCase())&&!v(n)?x():f(n,r,s,l,u,y);else if(w&6){r.slotScopeIds=u;let e=o(n);if(D=b?g(n):za(n)&&n.data===`teleport start`?g(n,n.data,`teleport end`):a(n),t(r,e,null,s,l,Ra(e),y),no(r)&&!r.type.__asyncResolved){let t;b?(t=q(Oc),t.anchor=D?D.previousSibling:e.lastChild):t=n.nodeType===3?Xc(``):q(`div`),t.el=n,r.component.subTree=t}}else w&64?D=E===8?r.type.hydrate(n,r,s,l,u,y,e,p):x():w&128&&(D=r.type.hydrate(n,r,s,l,Ra(o(n)),u,y,e,d))}return C!=null&&Ma(C,null,l,r),D},f=(e,t,n,i,a,o)=>{o||=!!t.dynamicChildren;let{type:c,dynamicProps:l,props:u,patchFlag:d,shapeFlag:f,dirs:m,transition:h}=t,g=c===`input`||c===`option`,y=!!l;if(g||y||d!==-1){m&&Ri(t,null,n,`created`);let c=!1;if(v(e)){c=lc(null,h)&&n&&n.vnode.props&&n.vnode.props.appear;let r=e.content.firstChild;if(c){let e=r.getAttribute(`class`);e&&(r.$cls=e),h.beforeEnter(r)}_(r,e,n),t.el=e=r}if(f&16&&!(u&&(u.innerHTML||u.textContent))){let r=p(e.firstChild,t,e,n,i,a,o);for(r&&!Ua(e,1)&&Fa();r;){let e=r;r=r.nextSibling,s(e)}}else if(f&8){let n=t.children;n[0]===`
`&&(e.tagName===`PRE`||e.tagName===`TEXTAREA`)&&(n=n.slice(1));let{textContent:r}=e;r!==n&&r!==n.replace(/\r\n|\r/g,`
`)&&(Ua(e,0)||Fa(),e.textContent=t.children)}if(u){if(g||y||!o||d&48){let t=e.tagName.includes(`-`),i=e.namespaceURI.includes(`svg`)?`svg`:e.namespaceURI.includes(`MathML`)?`mathml`:void 0;for(let a in u)(g&&(a.endsWith(`value`)||a===`indeterminate`)||it(a)&&!yt(a)||a[0]===`.`||t&&!yt(a)||l&&l.includes(a))&&r(e,a,null,u[a],i,n)}else if(u.onClick)r(e,`onClick`,null,u.onClick,void 0,n);else if(d&4&&Cr(u.style))for(let e in u.style)u.style[e]}let b;(b=u&&u.onVnodeBeforeMount)&&rl(b,n,t),m&&Ri(t,null,n,`beforeMount`),((b=u&&u.onVnodeMounted)||m||c)&&Tc(()=>{b&&rl(b,n,t),c&&h.enter(e),m&&Ri(t,null,n,`mounted`)},i)}return e.nextSibling},p=(e,t,r,o,s,l,u)=>{u||=!!t.dynamicChildren;let f=t.children,p=f.length,m=!1;for(let t=0;t<p;t++){let h=u?f[t]:f[t]=$c(f[t]),g=h.type===kc;e?(g&&!u&&t+1<p&&$c(f[t+1]).type===kc&&(c(i(e.data.slice(h.children.length)),r,a(e)),e.data=h.children),e=d(e,h,o,s,l,u)):g&&!h.children?c(h.el=i(``),r):(m||(m=!0,Ua(r,1)||Fa()),n(null,h,r,null,o,s,Ra(r),l))}return e},m=(e,t,n,r,i,s)=>{let{slotScopeIds:u}=t;u&&(i=i?i.concat(u):u);let d=o(e),f=p(a(e),t,d,n,r,i,s);return f&&za(f)&&f.data===`]`?a(t.anchor=f):(Fa(),c(t.anchor=l(`]`),d,f),f)},h=(e,t,r,i,c,l)=>{if(Ga(e,t)||Fa(),t.el=null,l){let t=g(e);for(;;){let n=a(e);if(n&&n!==t)s(n);else break}}let u=a(e),d=o(e);return s(e),n(null,t,d,u,r,i,Ra(d),c),r&&(r.vnode.el=t.el,Rs(r,t.el)),u},g=(e,t=`[`,n=`]`)=>{let r=0;for(;e;)if(e=a(e),e&&za(e)&&(e.data===t&&r++,e.data===n)){if(r===0)return a(e);r--}return e},_=(e,t,n)=>{let r=t.parentNode;r&&r.replaceChild(e,t);let i=n;for(;i;)i.vnode.el===t&&(i.vnode.el=i.subTree.el=e),i=i.parent},v=e=>e.nodeType===1&&e.tagName===`TEMPLATE`;return[u,d]}var Va=`data-allow-mismatch`,Ha={0:`text`,1:`children`,2:`class`,3:`style`,4:`attribute`};function Ua(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(Va);)e=e.parentElement;return Wa(e&&e.getAttribute(Va),t)}function Wa(e,t){if(e==null)return!1;if(e===``)return!0;{let n=e.split(`,`);return t===0&&n.includes(`children`)?!0:n.includes(Ha[t])}}function Ga(e,t){return Ua(e.parentElement,1)||Ka(e)||qa(t)}function Ka(e){return e.nodeType===1&&Wa(e.getAttribute(Va),1)}function qa({props:e}){let t=e&&e[Va];return typeof t==`string`&&Wa(t,1)}var Ja=Nt().requestIdleCallback||(e=>setTimeout(e,1)),Ya=Nt().cancelIdleCallback||(e=>clearTimeout(e)),Xa=(e=1e4)=>t=>{let n=Ja(t,{timeout:e});return()=>Ya(n)};function Za(e){let{top:t,left:n,bottom:r,right:i}=e.getBoundingClientRect(),{innerHeight:a,innerWidth:o}=window;return(t>0&&t<a||r>0&&r<a)&&(n>0&&n<o||i>0&&i<o)}var Qa=e=>(t,n)=>{let r=new IntersectionObserver(e=>{for(let n of e)if(n.isIntersecting){r.disconnect(),t();break}},e);return n(e=>{if(e instanceof Element){if(Za(e))return t(),r.disconnect(),!1;r.observe(e)}}),()=>r.disconnect()},$a=e=>t=>{if(e){let n=matchMedia(e);if(n.matches)t();else return n.addEventListener(`change`,t,{once:!0}),()=>n.removeEventListener(`change`,t)}},eo=(e=[])=>(t,n)=>{B(e)&&(e=[e]);let r=!1,i=e=>{r||(r=!0,a(),t(),e.target.dispatchEvent(new e.constructor(e.type,e)))},a=()=>{n(t=>{for(let n of e)t.removeEventListener(n,i)})};return n(t=>{for(let n of e)t.addEventListener(n,i,{once:!0})}),a};function to(e,t){if(za(e)&&e.data===`[`){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(za(r))if(r.data===`]`){if(--n===0)break}else r.data===`[`&&n++;r=r.nextSibling}}else t(e)}var no=e=>!!e.type.__asyncLoader;function ro(e){z(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:a,timeout:o,suspensible:s=!0,onError:c}=e,l=null,u,d=0,f=()=>(d++,l=null,p()),p=()=>{let e;return l||(e=l=t().catch(e=>{if(e=e instanceof Error?e:Error(String(e)),c)return new Promise((t,n)=>{c(e,()=>t(f()),()=>n(e),d+1)});throw e}).then(t=>e!==l&&l?l:(t&&(t.__esModule||t[Symbol.toStringTag]===`Module`)&&(t=t.default),u=t,t)))};return Ea({name:`AsyncComponentWrapper`,__asyncLoader:p,__asyncHydrate(e,t,n){let r=e.isConnected,i=!1;(t.bu||=[]).push(()=>i=!0);let o=()=>{i||!e.parentNode||r&&!e.isConnected||n()},s=a?()=>{let n=a(o,t=>to(e,t));n&&(t.bum||=[]).push(n)}:o;u?s():p().then(()=>!t.isUnmounted&&s())},get __asyncResolved(){return u},setup(){let e=sl;if(Oa(e),u)return()=>io(u,e);let t=t=>{l=null,li(t,e,13,!r)};if(s&&e.suspense||ml)return p().then(t=>()=>io(t,e)).catch(e=>(t(e),()=>r?q(r,{error:e}):null));let a=Ar(!1),c=Ar(),d=Ar(!!i),f,m;return So(()=>{f!=null&&clearTimeout(f),m!=null&&clearTimeout(m)}),i&&(m=setTimeout(()=>{e.isUnmounted||(d.value=!1)},i)),o!=null&&(f=setTimeout(()=>{if(!e.isUnmounted&&!a.value&&!c.value){let e=Error(`Async component timed out after ${o}ms.`);t(e),c.value=e}},o)),p().then(()=>{e.isUnmounted||(a.value=!0,e.parent&&ao(e.parent.vnode)&&e.parent.update())}).catch(n=>{if(e.isUnmounted){l=null;return}t(n),c.value=n}),()=>{if(a.value&&u)return io(u,e);if(c.value&&r)return q(r,{error:c.value});if(n&&!d.value)return io(n,e)}}})}function io(e,t){let{ref:n,props:r,children:i,ce:a}=t.vnode,o=q(e,r,i);return o.ref=n,o.ce=a,delete t.vnode.ce,o}var ao=e=>e.type.__isKeepAlive,oo={name:`KeepAlive`,__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){let n=cl(),r=n.ctx;if(!r.renderer)return()=>{let e=t.default&&t.default();return e&&e.length===1?e[0]:e};let i=new Map,a=new Set,o=null,s=n.suspense,{renderer:{p:c,m:l,um:u,o:{createElement:d}}}=r,f=d(`div`);r.activate=(e,t,n,r,i)=>{let a=e.component;l(e,t,n,0,s),c(a.vnode,e,t,n,a,s,r,e.slotScopeIds,i),rc(()=>{a.isDeactivated=!1,a.a&&Ot(a.a);let t=e.props&&e.props.onVnodeMounted;t&&rl(t,a.parent,e)},s)},r.deactivate=e=>{let t=e.component;pc(t.m),pc(t.a),l(e,f,null,1,s),rc(()=>{t.da&&Ot(t.da);let n=e.props&&e.props.onVnodeUnmounted;n&&rl(n,t.parent,e),t.isDeactivated=!0},s)};function p(e){po(e),u(e,n,s,!0)}function m(e){i.forEach((t,n)=>{let r=El(no(t)?t.type.__asyncResolved||{}:t.type);r&&!e(r)&&h(n)})}function h(e){let t=i.get(e);t&&(!o||!Hc(t,o))?p(t):o&&po(o),i.delete(e),a.delete(e)}qi(()=>[e.include,e.exclude],([e,t])=>{e&&m(t=>so(e,t)),t&&m(e=>!so(t,e))},{flush:`post`,deep:!0});let g=null,_=()=>{g!=null&&(hc(n.subTree.type)?rc(()=>{i.set(g,mo(n.subTree))},n.subTree.suspense):i.set(g,mo(n.subTree)))};return vo(_),bo(_),xo(()=>{i.forEach(e=>{let{subTree:t,suspense:r}=n,i=mo(t);if(e.type===i.type&&e.key===i.key){po(i);let e=i.component.da;e&&rc(e,r);return}p(e)})}),()=>{if(g=null,!t.default)return o=null;let n=t.default(),r=n[0];if(n.length>1)return o=null,n;if(!Vc(r)||!(r.shapeFlag&4)&&!(r.shapeFlag&128))return o=null,r;let s=mo(r);if(s.type===Ac)return o=null,s;let c=s.type,l=El(no(s)?s.type.__asyncResolved||{}:c),{include:u,exclude:d,max:f}=e;if(u&&(!l||!so(u,l))||d&&l&&so(d,l))return s.shapeFlag&=-257,o=s,r;let p=s.key==null?c:s.key,m=i.get(p);return s.el&&(s=Yc(s),r.shapeFlag&128&&(r.ssContent=s)),g=p,m?(s.el=m.el,s.component=m.component,s.transition&&wa(s,s.transition),s.shapeFlag|=512,a.delete(p),a.add(p)):(a.add(p),f&&a.size>parseInt(f,10)&&h(a.values().next().value)),s.shapeFlag|=256,o=s,hc(r.type)?r:s}}};function so(e,t){return R(e)?e.some(e=>so(e,t)):B(e)?e.split(`,`).includes(t):dt(e)?(e.lastIndex=0,e.test(t)):!1}function co(e,t){uo(e,`a`,t)}function lo(e,t){uo(e,`da`,t)}function uo(e,t,n=sl){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(ho(t,r,n),n){let e=n.parent;for(;e&&e.parent;)ao(e.parent.vnode)&&fo(r,t,n,e),e=e.parent}}function fo(e,t,n,r){let i=ho(t,e,r,!0);So(()=>{ot(r[t],i)},n)}function po(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function mo(e){return e.shapeFlag&128?e.ssContent:e}function ho(e,t,n=sl,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Cn();let i=dl(n),a=ci(t,n,e,r);return i(),wn(),a};return r?i.unshift(a):i.push(a),a}}var go=e=>(t,n=sl)=>{(!ml||e===`sp`)&&ho(e,(...e)=>t(...e),n)},_o=go(`bm`),vo=go(`m`),yo=go(`bu`),bo=go(`u`),xo=go(`bum`),So=go(`um`),Co=go(`sp`),wo=go(`rtg`),To=go(`rtc`);function Eo(e,t=sl){ho(`ec`,e,t)}var Do=`components`,Oo=`directives`;function ko(e,t){return No(Do,e,!0,t)||e}var Ao=Symbol.for(`v-ndc`);function jo(e){return B(e)?No(Do,e,!1)||e:e||Ao}function Mo(e){return No(Oo,e)}function No(e,t,n=!0,r=!1){let i=Ai||sl;if(i){let n=i.type;if(e===Do){let e=El(n,!1);if(e&&(e===t||e===St(t)||e===Tt(St(t))))return n}let a=Po(i[e]||n[e],t)||Po(i.appContext[e],t);return!a&&r?n:a}}function Po(e,t){return e&&(e[t]||e[St(t)]||e[Tt(St(t))])}function Fo(e,t,n,r){let i,a=n&&n[r],o=R(e);if(o||B(e)){let n=o&&Cr(e),r=!1,s=!1;n&&(r=!Tr(e),s=wr(e),e=Rn(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?kr(Or(e[n])):Or(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(V(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}function Io(e,t){for(let n=0;n<t.length;n++){let r=t[n];if(R(r))for(let t=0;t<r.length;t++)e[r[t].name]=r[t].fn;else r&&(e[r.name]=r.key?(...e)=>{let t=r.fn(...e);return t&&(t.key=r.key),t}:r.fn)}return e}function Lo(e,t,n={},r,i,a){if(Ai.ce||Ai.parent&&no(Ai.parent)&&Ai.parent.ce){let e=a!=null&&n.key==null?I({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),Pc(),Bc(Oc,null,[q(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let s=Mc.length;Pc();let c;try{let i=o&&Ro(o(n)),s=n.key||a||i&&i.key;c=Bc(Oc,{key:(s&&!ft(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=Mc.length;e>s;e--)Fc();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),c}function Ro(e){return e.some(e=>!Vc(e)||!(e.type===Ac||e.type===Oc&&!Ro(e.children)))?e:null}function zo(e,t){let n={};for(let r in e)n[t&&/[A-Z]/.test(r)?`on:${r}`:Et(r)]=e[r];return n}var Bo=e=>e?pl(e)?Tl(e):Bo(e.parent):null,Vo=I(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Bo(e.parent),$root:e=>Bo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ds(e),$forceUpdate:e=>e.f||=()=>{bi(e.update)},$nextTick:e=>e.n||=vi.bind(e.proxy),$watch:e=>Yi.bind(e)}),Ho=(e,t)=>e!==F&&!e.__isScriptSetup&&L(e,t),Uo={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(Ho(r,t))return o[t]=1,r[t];else if(i!==F&&L(i,t))return o[t]=2,i[t];else if(L(a,t))return o[t]=3,a[t];else if(n!==F&&L(n,t))return o[t]=4,n[t];else os&&(o[t]=0)}let l=Vo[t],u,d;if(l)return t===`$attrs`&&Pn(e.attrs,`get`,``),l(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==F&&L(n,t))return o[t]=4,n[t];if(d=c.config.globalProperties,L(d,t))return d[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return Ho(i,t)?(i[t]=n,!0):r!==F&&L(r,t)?(r[t]=n,!0):L(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==F&&s[0]!==`$`&&L(e,s)||Ho(t,s)||L(a,s)||L(r,s)||L(Vo,s)||L(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?L(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}},Wo=I({},Uo,{get(e,t){if(t!==Symbol.unscopables)return Uo.get(e,t,e)},has(e,t){return t[0]!==`_`&&!Pt(t)}});function Go(){return null}function Ko(){return null}function qo(e){}function Jo(e){}function Yo(){return null}function Xo(){}function Zo(e,t){return null}function Qo(){return es(`useSlots`).slots}function $o(){return es(`useAttrs`).attrs}function es(e){let t=cl();return t.setupContext||=wl(t)}function ts(e){return R(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function ns(e,t){let n=ts(e);for(let e in t){if(e.startsWith(`__skip`))continue;let r=n[e];r?R(r)||z(r)?r=n[e]={type:r,default:t[e]}:r.default=t[e]:r===null&&(r=n[e]={default:t[e]}),r&&t[`__skip_${e}`]&&(r.skipFactory=!0)}return n}function rs(e,t){return!e||!t?e||t:R(e)&&R(t)?e.concat(t):I({},ts(e),ts(t))}function is(e,t){let n={};for(let r in e)t.includes(r)||Object.defineProperty(n,r,{enumerable:!0,get:()=>e[r]});return n}function as(e){let t=cl(),n=ml,r=e();fl(),n&&ul(!1);let i=()=>{dl(t),n&&ul(!0)},a=()=>{cl()!==t&&t.scope.off(),fl(),n&&ul(!1)};return pt(r)&&(r=r.catch(e=>{throw i(),Promise.resolve().then(()=>Promise.resolve().then(a)),e})),[r,()=>{i(),Promise.resolve().then(a)}]}var os=!0;function ss(e){let t=ds(e),n=e.proxy,r=e.ctx;os=!1,t.beforeCreate&&ls(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:d,mounted:f,beforeUpdate:p,updated:m,activated:h,deactivated:g,beforeDestroy:_,beforeUnmount:v,destroyed:y,unmounted:b,render:x,renderTracked:S,renderTriggered:C,errorCaptured:w,serverPrefetch:T,expose:E,inheritAttrs:D,components:O,directives:ee,filters:k}=t;if(l&&cs(l,r,null),o)for(let e in o){let t=o[e];z(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);V(t)&&(e.data=vr(t))}if(os=!0,a)for(let e in a){let t=a[e],i=J({get:z(t)?t.bind(n,n):z(t.get)?t.get.bind(n,n):nt,set:!z(t)&&z(t.set)?t.set.bind(n):nt});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)us(s[e],r,n,e);if(c){let e=z(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{zi(t,e[t])})}u&&ls(u,e,`c`);function A(e,t){R(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(A(_o,d),A(vo,f),A(yo,p),A(bo,m),A(co,h),A(lo,g),A(Eo,w),A(To,S),A(wo,C),A(xo,v),A(So,b),A(Co,T),R(E))if(E.length){let t=e.exposed||={};E.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={};x&&e.render===nt&&(e.render=x),D!=null&&(e.inheritAttrs=D),O&&(e.components=O),ee&&(e.directives=ee),T&&Oa(e)}function cs(e,t,n=nt){R(e)&&(e=gs(e));for(let n in e){let r=e[n],i;i=V(r)?`default`in r?Bi(r.from||n,r.default,!0):Bi(r.from||n):Bi(r),W(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function ls(e,t,n){ci(R(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function us(e,t,n,r){let i=r.includes(`.`)?Xi(n,r):()=>n[r];if(B(e)){let n=t[e];z(n)&&qi(i,n)}else if(z(e))qi(i,e.bind(n));else if(V(e))if(R(e))e.forEach(e=>us(e,t,n,r));else{let r=z(e.handler)?e.handler.bind(n):t[e.handler];z(r)&&qi(i,r,e)}}function ds(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>fs(c,e,o,!0)),fs(c,t,o)),V(t)&&a.set(t,c),c}function fs(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&fs(e,a,n,!0),i&&i.forEach(t=>fs(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=ps[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var ps={data:ms,props:ys,emits:ys,methods:vs,computed:vs,beforeCreate:_s,created:_s,beforeMount:_s,mounted:_s,beforeUpdate:_s,updated:_s,beforeDestroy:_s,beforeUnmount:_s,destroyed:_s,unmounted:_s,activated:_s,deactivated:_s,errorCaptured:_s,serverPrefetch:_s,components:vs,directives:vs,watch:bs,provide:ms,inject:hs};function ms(e,t){return t?e?function(){return I(z(e)?e.call(this,this):e,z(t)?t.call(this,this):t)}:t:e}function hs(e,t){return vs(gs(e),gs(t))}function gs(e){if(R(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function _s(e,t){return e?[...new Set([].concat(e,t))]:t}function vs(e,t){return e?I(Object.create(null),e,t):t}function ys(e,t){return e?R(e)&&R(t)?[...new Set([...e,...t])]:I(Object.create(null),ts(e),ts(t??{})):t}function bs(e,t){if(!e)return t;if(!t)return e;let n=I(Object.create(null),e);for(let r in t)n[r]=_s(e[r],t[r]);return n}function xs(){return{app:null,config:{isNativeTag:rt,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ss=0;function Cs(e,t){return function(n,r=null){z(n)||(n=I({},n)),r!=null&&!V(r)&&(r=null);let i=xs(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:Ss++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ml,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&z(e.install)?(a.add(e),e.install(c,...t)):z(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||q(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Tl(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(ci(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=ws;ws=c;try{return e()}finally{ws=t}}};return c}}var ws=null;function Ts(e,t,n=F){let r=cl(),i=St(t),a=wt(t),o=Es(e,i),s=Rr((o,s)=>{let c,l=F,u;return Ki(()=>{let t=e[i];Dt(c,t)&&(c=t,s())}),{get(){return o(),n.get?n.get(c):c},set(e){let o=n.set?n.set(e):e;if(!Dt(o,c)&&!(l!==F&&Dt(e,l)))return;let d=r.vnode.props,f=!!(d&&(t in d||i in d||a in d)&&(`onUpdate:${t}`in d||`onUpdate:${i}`in d||`onUpdate:${a}`in d));f||(c=e,s()),r.emit(`update:${t}`,o),Dt(e,l)&&(Dt(e,o)&&!Dt(o,u)||f&&l!==F&&!Dt(o,c))&&s(),l=e,u=o}}});return s[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||F:s,done:!1}:{done:!0}}}},s}var Es=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${St(t)}Modifiers`]||e[`${wt(t)}Modifiers`];function Ds(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||F,i=n,a=t.startsWith(`update:`),o=a&&Es(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>B(e)?e.trim():e)),o.number&&(i=n.map(At)));let s,c=r[s=Et(t)]||r[s=Et(St(t))];!c&&a&&(c=r[s=Et(wt(t))]),c&&ci(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,ci(l,e,6,i)}}var Os=new WeakMap;function ks(e,t,n=!1){let r=n?Os:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!z(e)){let r=e=>{let n=ks(e,t,!0);n&&(s=!0,I(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(V(e)&&r.set(e,null),null):(R(a)?a.forEach(e=>o[e]=null):I(o,a),V(e)&&r.set(e,o),o)}function As(e,t){return!e||!it(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),L(e,t[0].toLowerCase()+t.slice(1))||L(e,wt(t))||L(e,t))}function js(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:l,renderCache:u,props:d,data:f,setupState:p,ctx:m,inheritAttrs:h}=e,g=Mi(e),_,v;try{if(n.shapeFlag&4){let e=i||r,t=e;_=$c(l.call(t,e,u,d,p,f,m)),v=s}else{let e=t;_=$c(e.length>1?e(d,{attrs:s,slots:o,emit:c}):e(d,null)),v=t.props?s:Ns(s)}}catch(t){Mc.length=0,li(t,e,1),_=q(Ac)}let y=_;if(v&&h!==!1){let e=Object.keys(v),{shapeFlag:t}=y;e.length&&t&7&&(a&&e.some(at)&&(v=Ps(v,a)),y=Yc(y,v,!1,!0))}return n.dirs&&(y=Yc(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(n.dirs):n.dirs),n.transition&&wa(y,n.transition),_=y,Mi(g),_}function Ms(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Vc(r)){if(r.type!==Ac||r.children===`v-if`){if(n)return;n=r}}else return}return n}var Ns=e=>{let t;for(let n in e)(n===`class`||n===`style`||it(n))&&((t||={})[n]=e[n]);return t},Ps=(e,t)=>{let n={};for(let r in e)(!at(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Fs(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Is(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(Ls(o,r,n)&&!As(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||Is(r,o,l):!!o;return!1}function Is(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(Ls(t,e,a)&&!As(n,a))return!0}return!1}function Ls(e,t,n){let r=e[n],i=t[n];return n===`style`&&V(r)&&V(i)?!Kt(r,i):r!==i}function Rs({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var zs={},Bs=()=>Object.create(zs),Vs=e=>Object.getPrototypeOf(e)===zs;function Hs(e,t,n,r=!1){let i={},a=Bs();e.propsDefaults=Object.create(null),Ws(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);n?e.props=r?i:yr(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function Us(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=U(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(As(e.emitsOptions,o))continue;let u=t[o];if(c)if(L(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=St(o);i[t]=Gs(c,s,t,u,e,!1)}else u!==a[o]&&(a[o]=u,l=!0)}}}else{Ws(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!L(t,a)&&((r=wt(a))===a||!L(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Gs(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!L(t,e))&&(delete a[e],l=!0)}l&&Fn(e.attrs,`set`,``)}function Ws(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(yt(c))continue;let l=t[c],u;i&&L(i,u=St(c))?!a||!a.includes(u)?n[u]=l:(s||={})[u]=l:As(e.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(a){let t=U(n),r=s||F;for(let o=0;o<a.length;o++){let s=a[o];n[s]=Gs(i,t,s,r[s],e,!L(r,s))}}return o}function Gs(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=L(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&z(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=dl(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===wt(n))&&(r=!0))}return r}var Ks=new WeakMap;function qs(e,t,n=!1){let r=n?Ks:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},s=[],c=!1;if(!z(e)){let r=e=>{c=!0;let[n,r]=qs(e,t,!0);I(o,n),r&&s.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!c)return V(e)&&r.set(e,tt),tt;if(R(a))for(let e=0;e<a.length;e++){let t=St(a[e]);Js(t)&&(o[t]=F)}else if(a)for(let e in a){let t=St(e);if(Js(t)){let n=a[e],r=o[t]=R(n)||z(n)?{type:n}:I({},n),i=r.type,c=!1,l=!0;if(R(i))for(let e=0;e<i.length;++e){let t=i[e],n=z(t)&&t.name;if(n===`Boolean`){c=!0;break}else n===`String`&&(l=!1)}else c=z(i)&&i.name===`Boolean`;r[0]=c,r[1]=l,(c||L(r,`default`))&&s.push(t)}}let l=[o,s];return V(e)&&r.set(e,l),l}function Js(e){return e[0]!==`$`&&!yt(e)}var Ys=e=>e===`_`||e===`_ctx`||e===`$stable`,Xs=e=>R(e)?e.map($c):[$c(e)],Zs=(e,t,n)=>{if(t._n)return t;let r=Ii((...e)=>Xs(t(...e)),n);return r._c=!1,r},Qs=(e,t,n)=>{let r=e._ctx;for(let n in e){if(Ys(n))continue;let i=e[n];if(z(i))t[n]=Zs(n,i,r);else if(i!=null){let e=Xs(i);t[n]=()=>e}}},$s=(e,t)=>{let n=Xs(t);e.slots.default=()=>n},ec=(e,t,n)=>{for(let r in t)(n||!Ys(r))&&(e[r]=t[r])},tc=(e,t,n)=>{let r=e.slots=Bs();if(e.vnode.shapeFlag&32){let e=t._;e?(ec(r,t,n),n&&kt(r,`_`,e,!0)):Qs(t,r)}else t&&$s(e,t)},nc=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=F;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:ec(i,t,n):(a=!t.$stable,Qs(t,i)),o=t}else t&&($s(e,t),o={default:1});if(a)for(let e in i)!Ys(e)&&o[e]==null&&delete i[e]},rc=Tc;function ic(e){return oc(e)}function ac(e){return oc(e,Ba)}function oc(e,t){let n=Nt();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:d,nextSibling:f,setScopeId:p=nt,insertStaticContent:m}=e,h=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Hc(e,t)&&(r=ce(e),ie(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case kc:g(e,t,n,r);break;case Ac:_(e,t,n,r);break;case jc:e??v(t,n,r,o);break;case Oc:O(e,t,n,r,i,a,o,s,c);break;default:d&1?x(e,t,n,r,i,a,o,s,c):d&6?ee(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,de)}u!=null&&i?Ma(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&Ma(e.ref,null,a,e,!0)},g=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},_=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},v=(e,t,n,r)=>{[e.el,e.anchor]=m(e.children,t,n,r,e.el,e.anchor)},y=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=f(e),r(e,n,i),e=a;r(t,n,i)},b=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=f(e),i(e),e=n;i(t)},x=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)S(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),T(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},S=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&w(e.children,f,null,i,s,sc(e,c),l,d),_&&Ri(e,null,i,`created`),C(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!yt(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&rl(p,i,e)}_&&Ri(e,null,i,`beforeMount`);let v=lc(s,g);v&&g.beforeEnter(f),r(f,t,n),((p=m&&m.onVnodeMounted)||v||_)&&rc(()=>{try{p&&rl(p,i,e),v&&g.enter(f),_&&Ri(e,null,i,`mounted`)}finally{}},s)},C=(e,t,n,r,i)=>{if(n&&p(e,n),r)for(let t=0;t<r.length;t++)p(e,r[t]);if(i){let n=i.subTree;if(t===n||hc(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;C(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},w=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?el(e[l]):$c(e[l]);h(null,c,t,n,r,i,a,o,s)}},T=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:d,dirs:f}=t;l|=e.patchFlag&16;let p=e.props||F,m=t.props||F,h;if(n&&cc(n,!1),(h=m.onVnodeBeforeUpdate)&&rl(h,n,t,e),f&&Ri(t,e,n,`beforeUpdate`),n&&cc(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(l=0,s=!1,d=null),(p.innerHTML&&m.innerHTML==null||p.textContent&&m.textContent==null)&&u(c,``),d?E(e.dynamicChildren,d,c,n,r,sc(t,i),o):s||te(e,t,c,null,n,r,sc(t,i),o,!1),l>0){if(l&16)D(c,p,m,n,i);else if(l&2&&p.class!==m.class&&a(c,`class`,null,m.class,i),l&4&&a(c,`style`,p.style,m.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=m[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else!s&&d==null&&D(c,p,m,n,i);((h=m.onVnodeUpdated)||f)&&rc(()=>{h&&rl(h,n,t,e),f&&Ri(t,e,n,`updated`)},r)},E=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el&&(c.type===Oc||!Hc(c,l)||c.shapeFlag&198)?d(c.el):n;h(c,l,u,null,r,i,a,o,!0)}},D=(e,t,n,r,i)=>{if(t!==n){if(t!==F)for(let o in t)!yt(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(yt(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},O=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),w(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(E(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&uc(e,t,!0)):te(e,t,n,f,a,o,c,l,u)},ee=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):k(t,n,r,i,a,o,c):A(e,t,c)},k=(e,t,n,r,i,a,o)=>{let s=e.component=ol(e,r,i);if(ao(e)&&(s.ctx.renderer=de),hl(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,j,o),!e.el){let r=s.subTree=q(Ac);_(null,r,t,n),e.placeholder=r.el}}else j(s,e,t,n,i,a,o)},A=(e,t,n)=>{let r=t.component=e.component;if(Fs(e,t,n))if(r.asyncDep&&!r.asyncResolved){M(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},j=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=fc(e);if(n){t&&(t.el=c.el,M(e,t,o)),n.asyncDep.then(()=>{rc(()=>{e.isUnmounted||l()},i)});return}}let u=t,f;cc(e,!1),t?(t.el=c.el,M(e,t,o)):t=c,n&&Ot(n),(f=t.props&&t.props.onVnodeBeforeUpdate)&&rl(f,s,t,c),cc(e,!0);let p=js(e),m=e.subTree;e.subTree=p,h(m,p,d(m.el),ce(m),e,i,a),t.el=p.el,u===null&&Rs(e,p.el),r&&rc(r,i),(f=t.props&&t.props.onVnodeUpdated)&&rc(()=>rl(f,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=no(t);if(cc(e,!1),l&&Ot(l),!m&&(o=c&&c.onVnodeBeforeMount)&&rl(o,d,t),cc(e,!0),s&&pe){let t=()=>{e.subTree=js(e),pe(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=js(e);h(null,o,n,r,e,i,a),t.el=o.el}if(u&&rc(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;rc(()=>rl(o,d,e),i)}(t.shapeFlag&256||d&&no(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&rc(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new on(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>bi(u),cc(e,!0),l()},M=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Us(e,t.props,r,n),nc(e,t.children,n),Cn(),Ci(e),wn()},te=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){ne(l,f,n,r,i,a,o,s,c);return}else if(p&256){N(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&se(l,i,a),f!==l&&u(n,f)):d&16?m&16?ne(l,f,n,r,i,a,o,s,c):se(l,i,a,!0):(d&8&&u(n,``),m&16&&w(f,n,r,i,a,o,s,c))},N=(e,t,n,r,i,a,o,s,c)=>{e||=tt,t||=tt;let l=e.length,u=t.length,d=Math.min(l,u),f;for(f=0;f<d;f++){let r=t[f]=c?el(t[f]):$c(t[f]);h(e[f],r,n,null,i,a,o,s,c)}l>u?se(e,i,a,!0,!1,d):w(t,n,r,i,a,o,s,c,d)},ne=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?el(t[l]):$c(t[l]);if(Hc(r,u))h(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?el(t[f]):$c(t[f]);if(Hc(r,l))h(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)h(null,t[l]=c?el(t[l]):$c(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)ie(e[l],i,a,!0),l++;else{let p=l,m=l,g=new Map;for(l=m;l<=f;l++){let e=t[l]=c?el(t[l]):$c(t[l]);e.key!=null&&g.set(e.key,l)}let _,v=0,y=f-m+1,b=!1,x=0,S=Array(y);for(l=0;l<y;l++)S[l]=0;for(l=p;l<=d;l++){let r=e[l];if(v>=y){ie(r,i,a,!0);continue}let u;if(r.key!=null)u=g.get(r.key);else for(_=m;_<=f;_++)if(S[_-m]===0&&Hc(r,t[_])){u=_;break}u===void 0?ie(r,i,a,!0):(S[u-m]=l+1,u>=x?x=u:b=!0,h(r,t[u],n,null,i,a,o,s,c),v++)}let C=b?dc(S):tt;for(_=C.length-1,l=y-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||mc(f):r;S[l]===0?h(null,d,n,p,i,a,o,s,c):b&&(_<0||l!==C[_]?re(d,n,p,2):_--)}}},re=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){re(e.component.subTree,t,n,a);return}if(d&128){e.suspense.move(t,n,a);return}if(d&64){c.move(e,t,n,de);return}if(c===Oc){r(s,t,n);for(let e=0;e<u.length;e++)re(u[e],t,n,a);r(e.anchor,t,n);return}if(c===jc){y(e,t,n);return}if(a!==2&&d&1&&l)if(a===0)l.persisted&&!s[da]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),rc(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[da];s._isLeaving&&s[da](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}else r(s,t,n)},ie=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if(d===-2&&(i=!1),s!=null&&(Cn(),Ma(s,null,n,e,!0),wn()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!no(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&rl(_,t,e),u&6)P(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Ri(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,de,r):l&&!l.hasOnce&&(a!==Oc||d>0&&d&64)?se(l,t,n,!1,!0):(a===Oc&&d&384||!i&&u&16)&&se(c,t,n),r&&ae(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&rc(()=>{_&&rl(_,t,e),h&&Ri(e,null,t,`unmounted`),v&&(e.el=null)},n)},ae=e=>{let{type:t,el:n,anchor:r,transition:a}=e;if(t===Oc){oe(n,r);return}if(t===jc){b(e);return}let o=()=>{i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(e.shapeFlag&1&&a&&!a.persisted){let{leave:t,delayLeave:r}=a,i=()=>t(n,o);r?r(e.el,o,i):i()}else o()},oe=(e,t)=>{let n;for(;e!==t;)n=f(e),i(e),e=n;i(t)},P=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;pc(c),pc(l),r&&Ot(r),i.stop(),a&&(a.flags|=8,ie(o,e,t,n)),s&&rc(s,t),rc(()=>{e.isUnmounted=!0},t)},se=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)ie(e[o],t,n,r,i)},ce=e=>{if(e.shapeFlag&6)return ce(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=f(e.anchor||e.el),n=t&&t[Qi];return n?f(n):t},le=!1,ue=(e,t,n)=>{let r;e==null?t._vnode&&(ie(t._vnode,null,null,!0),r=t._vnode.component):h(t._vnode||null,e,t,null,null,null,n),t._vnode=e,le||=(le=!0,Ci(r),wi(),!1)},de={p:h,um:ie,m:re,r:ae,mt:k,mc:w,pc:te,pbc:E,n:ce,o:e},fe,pe;return t&&([fe,pe]=t(de)),{render:ue,hydrate:fe,createApp:Cs(ue,fe)}}function sc({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function cc({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function lc(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function uc(e,t,n=!1){let r=e.children,i=t.children;if(R(r)&&R(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=el(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&uc(t,a)),a.type===kc&&(a.patchFlag===-1&&(a=i[e]=el(a)),a.el=t.el),a.type===Ac&&!a.el&&(a.el=t.el)}}function dc(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function fc(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:fc(t)}function pc(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function mc(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?mc(t.subTree):null}var hc=e=>e.__isSuspense,gc=0,_c={name:`Suspense`,__isSuspense:!0,process(e,t,n,r,i,a,o,s,c,l){if(e==null)yc(t,n,r,i,a,o,s,c,l);else{if(a&&a.deps>0&&!e.suspense.isInFallback){t.suspense=e.suspense,t.suspense.vnode=t,t.el=e.el;return}bc(e,t,n,r,i,o,s,c,l)}},hydrate:Sc,normalize:Cc};function vc(e,t){let n=e.props&&e.props[t];z(n)&&n()}function yc(e,t,n,r,i,a,o,s,c){let{p:l,o:{createElement:u}}=c,d=u(`div`),f=e.suspense=xc(e,i,r,t,d,n,a,o,s,c);l(null,f.pendingBranch=e.ssContent,d,null,r,f,a,o),f.deps>0?(vc(e,`onPending`),vc(e,`onFallback`),l(null,e.ssFallback,t,n,r,null,a,o),Ec(f,e.ssFallback)):f.resolve(!1,!0)}function bc(e,t,n,r,i,a,o,s,{p:c,um:l,o:{createElement:u}}){let d=t.suspense=e.suspense;d.vnode=t,t.el=e.el;let f=t.ssContent,p=t.ssFallback,{activeBranch:m,pendingBranch:h,isInFallback:g,isHydrating:_}=d;if(h)d.pendingBranch=f,Hc(h,f)?(c(h,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0?d.resolve():g&&(_||(c(m,p,n,r,i,null,a,o,s),Ec(d,p)))):(d.pendingId=gc++,_?(d.isHydrating=!1,d.activeBranch=h):l(h,i,d),d.deps=0,d.effects.length=0,d.hiddenContainer=u(`div`),g?(c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0?d.resolve():(c(m,p,n,r,i,null,a,o,s),Ec(d,p))):m&&Hc(m,f)?(c(m,f,n,r,i,d,a,o,s),d.resolve(!0)):(c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0&&d.resolve()));else if(m&&Hc(m,f))c(m,f,n,r,i,d,a,o,s),Ec(d,f);else if(vc(t,`onPending`),d.pendingBranch=f,f.shapeFlag&512?d.pendingId=f.component.suspenseId:d.pendingId=gc++,c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0)d.resolve();else{let{timeout:e,pendingId:t}=d;e>0?setTimeout(()=>{d.pendingId===t&&d.fallback(p)},e):e===0&&d.fallback(p)}}function xc(e,t,n,r,i,a,o,s,c,l,u=!1){let{p:d,m:f,um:p,n:m,o:{parentNode:h,remove:g}}=l,_,v=Dc(e);v&&t&&t.pendingBranch&&(_=t.pendingId,t.deps++);let y=e.props?jt(e.props.timeout):void 0,b=a,x={vnode:e,parent:t,parentComponent:n,namespace:o,container:r,hiddenContainer:i,deps:0,pendingId:gc++,timeout:typeof y==`number`?y:-1,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(e=!1,n=!1){let{vnode:r,activeBranch:i,pendingBranch:o,pendingId:s,effects:c,parentComponent:l,container:u,isInFallback:d}=x,g=!1;if(x.isHydrating)x.isHydrating=!1;else if(!e){g=i&&o.transition&&o.transition.mode===`out-in`;let e=!1;g&&(i.transition.afterLeave=()=>{s===x.pendingId&&(f(o,u,a===b&&!e?m(i):a,0),Si(c),d&&r.ssFallback&&(r.ssFallback.el=null))}),i&&!x.isFallbackMountPending&&(h(i.el)===u&&(a=m(i),e=!0),p(i,l,x,!0),!g&&d&&r.ssFallback&&rc(()=>r.ssFallback.el=null,x)),g||f(o,u,a,0)}x.isFallbackMountPending=!1,Ec(x,o),x.pendingBranch=null,x.isInFallback=!1;let y=x.parent,S=!1;for(;y;){if(y.pendingBranch){y.effects.push(...c),S=!0;break}y=y.parent}!S&&!g&&Si(c),x.effects=[],v&&t&&t.pendingBranch&&_===t.pendingId&&(t.deps--,t.deps===0&&!n&&t.resolve()),vc(r,`onResolve`)},fallback(e){if(!x.pendingBranch)return;let{vnode:t,activeBranch:n,parentComponent:r,container:i,namespace:a}=x;vc(t,`onFallback`);let o=m(n),l=()=>{x.isFallbackMountPending=!1,x.isInFallback&&(d(null,e,i,o,r,null,a,s,c),Ec(x,e))},u=e.transition&&e.transition.mode===`out-in`;u&&(x.isFallbackMountPending=!0,n.transition.afterLeave=l),x.isInFallback=!0,p(n,r,null,!0),u||l()},move(e,t,n){x.activeBranch&&f(x.activeBranch,e,t,n),x.container=e},next(){return x.activeBranch&&m(x.activeBranch)},registerDep(e,t,n){let r=!!x.pendingBranch;r&&x.deps++;let i=e.vnode.el;e.asyncDep.catch(t=>{li(t,e,0)}).then(a=>{if(e.isUnmounted||x.isUnmounted||x.pendingId!==e.suspenseId)return;fl(),e.asyncResolved=!0;let{vnode:s}=e;_l(e,a,!1),i&&(s.el=i);let c=!i&&e.subTree.el;t(e,s,h(i||e.subTree.el),i?null:m(e.subTree),x,o,n),c&&(s.placeholder=null,g(c)),Rs(e,s.el),r&&--x.deps===0&&x.resolve()})},unmount(e,t){x.isUnmounted=!0,x.activeBranch&&p(x.activeBranch,n,e,t),x.pendingBranch&&p(x.pendingBranch,n,e,t)}};return x}function Sc(e,t,n,r,i,a,o,s,c){let l=t.suspense=xc(t,r,n,e.parentNode,document.createElement(`div`),null,i,a,o,s,!0),u=c(e,l.pendingBranch=t.ssContent,n,l,a,o);return l.deps===0&&l.resolve(!1,!0),u}function Cc(e){let{shapeFlag:t,children:n}=e,r=t&32;e.ssContent=wc(r?n.default:n),e.ssFallback=r?wc(n.fallback):q(Ac)}function wc(e){let t;if(z(e)){let n=Ic&&e._c;n&&(e._d=!1,Pc()),e=e(),n&&(e._d=!0,t=Nc,Fc())}return R(e)&&(e=Ms(e)),e=$c(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(t=>t!==e)),e}function Tc(e,t){t&&t.pendingBranch?R(e)?t.effects.push(...e):t.effects.push(e):Si(e)}function Ec(e,t){e.activeBranch=t;let{vnode:n,parentComponent:r}=e,i=t.el;for(;!i&&t.component;)t=t.component.subTree,i=t.el;n.el=i,r&&r.subTree===n&&(r.vnode.el=i,Rs(r,i))}function Dc(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var Oc=Symbol.for(`v-fgt`),kc=Symbol.for(`v-txt`),Ac=Symbol.for(`v-cmt`),jc=Symbol.for(`v-stc`),Mc=[],Nc=null;function Pc(e=!1){Mc.push(Nc=e?null:[])}function Fc(){Mc.pop(),Nc=Mc[Mc.length-1]||null}var Ic=1;function Lc(e,t=!1){Ic+=e,e<0&&Nc&&t&&(Nc.hasOnce=!0)}function Rc(e){return e.dynamicChildren=Ic>0?Nc||tt:null,Fc(),Ic>0&&Nc&&Nc.push(e),e}function zc(e,t,n,r,i,a){return Rc(Kc(e,t,n,r,i,a,!0))}function Bc(e,t,n,r,i){return Rc(q(e,t,n,r,i,!0))}function Vc(e){return e?e.__v_isVNode===!0:!1}function Hc(e,t){return e.type===t.type&&e.key===t.key}function Uc(e){}var Wc=({key:e})=>e??null,Gc=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:B(e)||W(e)||z(e)?{i:Ai,r:e,k:t,f:!!n}:e);function Kc(e,t=null,n=null,r=0,i=null,a=e===Oc?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Wc(t),ref:t&&Gc(t),scopeId:ji,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ai};return s?(tl(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=B(n)?8:16),Ic>0&&!o&&Nc&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Nc.push(c),c}var q=qc;function qc(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Ao)&&(e=Ac),Vc(e)){let r=Yc(e,t,!0);return n&&tl(r,n),Ic>0&&!a&&Nc&&(r.shapeFlag&6?Nc[Nc.indexOf(e)]=r:Nc.push(r)),r.patchFlag=-2,r}if(Dl(e)&&(e=e.__vccOpts),t){t=Jc(t);let{class:e,style:n}=t;e&&!B(e)&&(t.class=Bt(e)),V(n)&&(Er(n)&&!R(n)&&(n=I({},n)),t.style=Ft(n))}let o=B(e)?1:hc(e)?128:$i(e)?64:V(e)?4:z(e)?2:0;return Kc(e,t,n,r,i,o,a,!0)}function Jc(e){return e?Er(e)||Vs(e)?I({},e):e:null}function Yc(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?nl(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Wc(l),ref:t&&t.ref?n&&a?R(a)?a.concat(Gc(t)):[a,Gc(t)]:Gc(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Oc?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Yc(e.ssContent),ssFallback:e.ssFallback&&Yc(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&wa(u,c.clone(u)),u}function Xc(e=` `,t=0){return q(kc,null,e,t)}function Zc(e,t){let n=q(jc,null,e);return n.staticCount=t,n}function Qc(e=``,t=!1){return t?(Pc(),Bc(Ac,null,e)):q(Ac,null,e)}function $c(e){return e==null||typeof e==`boolean`?q(Ac):R(e)?q(Oc,null,e.slice()):Vc(e)?el(e):q(kc,null,String(e))}function el(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Yc(e)}function tl(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(R(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),tl(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!Vs(t)?t._ctx=Ai:r===3&&Ai&&(Ai.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(z(t)){if(r&65){tl(e,{default:t});return}t={default:t,_ctx:Ai},n=32}else t=String(t),r&64?(n=16,t=[Xc(t)]):n=8;e.children=t,e.shapeFlag|=n}function nl(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=Bt([t.class,r.class]));else if(e===`style`)t.style=Ft([t.style,r.style]);else if(it(e)){let n=t[e],i=r[e];i&&n!==i&&!(R(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!at(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function rl(e,t,n,r=null){ci(e,t,7,[n,r])}var il=xs(),al=0;function ol(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||il,a={uid:al++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new en(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:qs(r,i),emitsOptions:ks(r,i),emit:null,emitted:null,propsDefaults:F,inheritAttrs:r.inheritAttrs,ctx:F,data:F,props:F,attrs:F,slots:F,refs:F,setupState:F,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Ds.bind(null,a),e.ce&&e.ce(a),a}var sl=null,cl=()=>sl||Ai,ll,ul;{let e=Nt(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};ll=t(`__VUE_INSTANCE_SETTERS__`,e=>sl=e),ul=t(`__VUE_SSR_SETTERS__`,e=>ml=e)}var dl=e=>{let t=sl;return ll(e),e.scope.on(),()=>{e.scope.off(),ll(t)}},fl=()=>{sl&&sl.scope.off(),ll(null)};function pl(e){return e.vnode.shapeFlag&4}var ml=!1;function hl(e,t=!1,n=!1){t&&ul(t);let{props:r,children:i}=e.vnode,a=pl(e);Hs(e,r,a,t),tc(e,i,n||t);let o=a?gl(e,t):void 0;return t&&ul(!1),o}function gl(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Uo);let{setup:r}=n;if(r){Cn();let n=e.setupContext=r.length>1?wl(e):null,i=dl(e),a=si(r,e,0,[e.props,n]),o=pt(a);if(wn(),i(),(o||e.sp)&&!no(e)&&Oa(e),o){if(a.then(fl,fl),t)return a.then(n=>{_l(e,n,t)}).catch(t=>{li(t,e,0)});e.asyncDep=a}else _l(e,a,t)}else Sl(e,t)}function _l(e,t,n){z(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:V(t)&&(e.setupState=Ir(t)),Sl(e,n)}var vl,yl;function bl(e){vl=e,yl=e=>{e.render._rc&&(e.withProxy=new Proxy(e.ctx,Wo))}}var xl=()=>!vl;function Sl(e,t,n){let r=e.type;if(!e.render){if(!t&&vl&&!r.render){let t=r.template||ds(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r,s=I(I({isCustomElement:n,delimiters:a},i),o);r.render=vl(t,s)}}e.render=r.render||nt,yl&&yl(e)}{let t=dl(e);Cn();try{ss(e)}finally{wn(),t()}}}var Cl={get(e,t){return Pn(e,`get`,``),e[t]}};function wl(e){return{attrs:new Proxy(e.attrs,Cl),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Tl(e){return e.exposed?e.exposeProxy||=new Proxy(Ir(Dr(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Vo)return Vo[n](e)},has(e,t){return t in e||t in Vo}}):e.proxy}function El(e,t=!0){return z(e)?e.displayName||e.name:e.name||t&&e.__name}function Dl(e){return z(e)&&`__vccOpts`in e}var J=(e,t)=>Gr(e,t,ml);function Ol(e,t,n){try{Lc(-1);let r=arguments.length;return r===2?V(t)&&!R(t)?Vc(t)?q(e,null,[t]):q(e,t):q(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Vc(n)&&(n=[n]),q(e,t,n))}finally{Lc(1)}}function kl(){return;function e(t,n,r){let i=t[r];if(R(i)&&i.includes(n)||V(i)&&n in i||t.extends&&e(t.extends,n,r)||t.mixins&&t.mixins.some(t=>e(t,n,r)))return!0}}function Al(e,t,n,r){let i=n[r];if(i&&jl(i,e))return i;let a=t();return a.memo=e.slice(),a.cacheIndex=r,n[r]=a}function jl(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let e=0;e<n.length;e++)if(Dt(n[e],t[e]))return!1;return Ic>0&&Nc&&Nc.push(e),!0}var Ml=`3.5.40`,Nl=nt,Pl=oi,Fl=Di,Il=ki,Ll={createComponentInstance:ol,setupComponent:hl,renderComponentRoot:js,setCurrentRenderingInstance:Mi,isVNode:Vc,normalizeVNode:$c,getComponentPublicInstance:Tl,ensureValidVNode:Ro,pushWarningContext:ni,popWarningContext:ri};function Rl(e=16){let t=crypto.getRandomValues(new Uint8Array(e)),n=``;for(let e of t)n+=e.toString(16).padStart(2,`0`);return n}function zl(){return crypto.getRandomValues(new Int32Array(1))[0]}function Bl(e){return crypto.getRandomValues(new Uint8Array(1))[0]%e}var Y=Uint8Array,Vl=Uint16Array,Hl=Int32Array,Ul=new Y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wl=new Y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gl=new Y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kl=function(e,t){for(var n=new Vl(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Hl(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},ql=Kl(Ul,2),Jl=ql.b,Yl=ql.r;Jl[28]=258,Yl[258]=28;for(var Xl=Kl(Wl,0),Zl=Xl.b,Ql=Xl.r,$l=new Vl(32768),eu=0;eu<32768;++eu){var tu=(eu&43690)>>1|(eu&21845)<<1;tu=(tu&52428)>>2|(tu&13107)<<2,tu=(tu&61680)>>4|(tu&3855)<<4,$l[eu]=((tu&65280)>>8|(tu&255)<<8)>>1}for(var nu=(function(e,t,n){for(var r=e.length,i=0,a=new Vl(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new Vl(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new Vl(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[$l[d]>>c]=l}else for(s=new Vl(r),i=0;i<r;++i)e[i]&&(s[i]=$l[o[e[i]-1]++]>>15-e[i]);return s}),ru=new Y(288),eu=0;eu<144;++eu)ru[eu]=8;for(var eu=144;eu<256;++eu)ru[eu]=9;for(var eu=256;eu<280;++eu)ru[eu]=7;for(var eu=280;eu<288;++eu)ru[eu]=8;for(var iu=new Y(32),eu=0;eu<32;++eu)iu[eu]=5;var au=nu(ru,9,0),ou=nu(ru,9,1),su=nu(iu,5,0),cu=nu(iu,5,1),lu=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},uu=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},du=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},fu=function(e){return(e+7)/8|0},pu=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Y(e.subarray(t,n))},mu=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],hu=function(e,t,n){var r=Error(t||mu[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,hu),!n)throw r;return r},gu=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new Y(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new Y(i*3));var l=function(e){var t=n.length;if(e>t){var r=new Y(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=uu(e,d,1);var v=uu(e,d+1,3);if(d+=3,!v){var y=fu(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&hu(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}else if(v==1)p=ou,m=cu,h=9,g=5;else if(v==2){var S=uu(e,d,31)+257,C=uu(e,d+10,15)+4,w=S+uu(e,d+5,31)+1;d+=14;for(var T=new Y(w),E=new Y(19),D=0;D<C;++D)E[Gl[D]]=uu(e,d+D*3,7);d+=C*3;for(var O=lu(E),ee=(1<<O)-1,k=nu(E,O,1),D=0;D<w;){var A=k[uu(e,d,ee)];d+=A&15;var y=A>>4;if(y<16)T[D++]=y;else{var j=0,M=0;for(y==16?(M=3+uu(e,d,3),d+=2,j=T[D-1]):y==17?(M=3+uu(e,d,7),d+=3):y==18&&(M=11+uu(e,d,127),d+=7);M--;)T[D++]=j}}var te=T.subarray(0,S),N=T.subarray(S);h=lu(te),g=lu(N),p=nu(te,h,1),m=nu(N,g,1)}else hu(1);if(d>_){c&&hu(0);break}}s&&l(f+131072);for(var ne=(1<<h)-1,re=(1<<g)-1,ie=d;;ie=d){var j=p[du(e,d)&ne],ae=j>>4;if(d+=j&15,d>_){c&&hu(0);break}if(j||hu(2),ae<256)n[f++]=ae;else if(ae==256){ie=d,p=null;break}else{var oe=ae-254;if(ae>264){var D=ae-257,P=Ul[D];oe=uu(e,d,(1<<P)-1)+Jl[D],d+=P}var se=m[du(e,d)&re],ce=se>>4;se||hu(3),d+=se&15;var N=Zl[ce];if(ce>3){var P=Wl[ce];N+=du(e,d)&(1<<P)-1,d+=P}if(d>_){c&&hu(0);break}s&&l(f+131072);var le=f+oe;if(f<N){var ue=a-N,de=Math.min(N,le);for(ue+f<0&&hu(3);f<de;++f)n[f]=r[ue+f]}for(;f<le;++f)n[f]=n[f-N]}}t.l=p,t.p=ie,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?pu(n,0,f):n.subarray(0,f)},_u=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},vu=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},yu=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:Eu,l:0};if(i==1){var o=new Y(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new Vl(f+1),m=bu(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new Y(p),l:m}},bu=function(e,t,n){return e.s==-1?Math.max(bu(e.l,t,n+1),bu(e.r,t,n+1)):t[e.s]=n},xu=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Vl(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},Su=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},Cu=function(e,t,n){var r=n.length,i=fu(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},wu=function(e,t,n,r,i,a,o,s,c,l,u){_u(t,u++,n),++i[256];for(var d=yu(i,15),f=d.t,p=d.l,m=yu(a,15),h=m.t,g=m.l,_=xu(f),v=_.c,y=_.n,b=xu(h),x=b.c,S=b.n,C=new Vl(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=yu(C,7),E=T.t,D=T.l,O=19;O>4&&!E[Gl[O-1]];--O);var ee=l+5<<3,k=Su(i,ru)+Su(a,iu)+o,A=Su(i,f)+Su(a,h)+o+14+3*O+Su(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&ee<=k&&ee<=A)return Cu(t,u,e.subarray(c,c+l));var j,M,te,N;if(_u(t,u,1+(A<k)),u+=2,A<k){j=nu(f,p,0),M=f,te=nu(h,g,0),N=h;var ne=nu(E,D,0);_u(t,u,y-257),_u(t,u+5,S-1),_u(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)_u(t,u+3*w,E[Gl[w]]);u+=3*O;for(var re=[v,x],ie=0;ie<2;++ie)for(var ae=re[ie],w=0;w<ae.length;++w){var oe=ae[w]&31;_u(t,u,ne[oe]),u+=E[oe],oe>15&&(_u(t,u,ae[w]>>5&127),u+=ae[w]>>12)}}else j=au,M=ru,te=su,N=iu;for(var w=0;w<s;++w){var P=r[w];if(P>255){var oe=P>>18&31;vu(t,u,j[oe+257]),u+=M[oe+257],oe>7&&(_u(t,u,P>>23&31),u+=Ul[oe]);var se=P&31;vu(t,u,te[se]),u+=N[se],se>3&&(vu(t,u,P>>5&8191),u+=Wl[se])}else vu(t,u,j[P]),u+=M[P]}return vu(t,u,j[256]),u+M[256]},Tu=new Hl([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Eu=new Y(0),Du=function(e,t,n,r,i,a){var o=a.z||e.length,s=new Y(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=Tu[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new Vl(32768),g=a.h||new Vl(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new Hl(25e3),x=new Vl(288),S=new Vl(32),C=0,w=0,T=a.i||0,E=0,D=a.w||0,O=0;T+2<o;++T){var ee=y(T),k=T&32767,A=g[ee];if(h[k]=A,g[ee]=k,D<=T){var j=o-T;if((C>7e3||E>24576)&&(j>423||!l)){u=wu(e,c,0,b,x,S,w,E,O,T-O,u),E=C=w=0,O=T;for(var M=0;M<286;++M)x[M]=0;for(var M=0;M<30;++M)S[M]=0}var te=2,N=0,ne=p,re=k-A&32767;if(j>2&&ee==y(T-re))for(var ie=Math.min(f,j)-1,ae=Math.min(32767,T),oe=Math.min(258,j);re<=ae&&--ne&&k!=A;){if(e[T+te]==e[T+te-re]){for(var P=0;P<oe&&e[T+P]==e[T+P-re];++P);if(P>te){if(te=P,N=re,P>ie)break;for(var se=Math.min(re,P-2),ce=0,M=0;M<se;++M){var le=T-re+M&32767,ue=le-h[le]&32767;ue>ce&&(ce=ue,A=le)}}}k=A,A=h[k],re+=k-A&32767}if(N){b[E++]=268435456|Yl[te]<<18|Ql[N];var de=Yl[te]&31,fe=Ql[N]&31;w+=Ul[de]+Wl[fe],++x[257+de],++S[fe],D=T+te,++C}else b[E++]=e[T],++x[e[T]]}}for(T=Math.max(T,D);T<o;++T)b[E++]=e[T],++x[e[T]];u=wu(e,c,l,b,x,S,w,E,O,T-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=T,a.w=D)}else{for(var T=a.w||0;T<o+l;T+=65535){var pe=T+65535;pe>=o&&(c[u/8|0]=l,pe=o),u=Cu(c,u+1,e.subarray(T,pe))}a.i=o}return pu(s,0,r+fu(u)+i)},Ou=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),ku=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Ou[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Au=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new Y(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Du(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},ju=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Mu=function(e,t){return e[t]|e[t+1]<<8},Nu=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Pu=function(e,t){return Nu(e,t)+Nu(e,t+4)*4294967296},Fu=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function Iu(e,t){return Au(e,t||{},0,0)}function Lu(e,t){return gu(e,{i:2},t&&t.out,t&&t.dictionary)}var Ru=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=ju(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new Y(0),s],Ru(a,o,n,r))}},zu=typeof TextEncoder<`u`&&new TextEncoder,Bu=typeof TextDecoder<`u`&&new TextDecoder;try{Bu.decode(Eu,{stream:!0})}catch{}var Vu=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:pu(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function Hu(e,t){if(t){for(var n=new Y(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(zu)return zu.encode(e);for(var i=e.length,a=new Y(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new Y(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return pu(a,0,o)}function Uu(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}else if(Bu)return Bu.decode(e);else{var i=Vu(e),a=i.s,n=i.r;return n.length&&hu(8),a}}var Wu=function(e,t){return t+30+Mu(e,t+26)+Mu(e,t+28)},Gu=function(e,t,n){var r=Mu(e,t+28),i=Mu(e,t+30),a=Uu(e.subarray(t+46,t+46+r),!(Mu(e,t+8)&2048)),o=t+46+r,s=Ku(e,o,i,n,Nu(e,t+20),Nu(e,t+24),Nu(e,t+42)),c=s[0],l=s[1],u=s[2];return[Mu(e,t+10),c,l,a,o+i+Mu(e,t+32),u]},Ku=function(e,t,n,r,i,a,o){var s=i==4294967295,c=a==4294967295,l=o==4294967295,u=t+n,d=s+c+l;if(r&&d){for(;t+4<u;t+=4+Mu(e,t+2))if(Mu(e,t)==1)return[s?Pu(e,t+4+8*c):i,c?Pu(e,t+4):a,l?Pu(e,t+4+8*(c+s)):o,1];r<2&&hu(13)}return[i,a,o,0]},qu=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&hu(9),t+=r+4}return t},Ju=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=qu(l);Fu(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&hu(10),Fu(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(Fu(e,t,n.crc),Fu(e,t+4,a<0?-a-2:a),Fu(e,t+8,n.size)),Fu(e,t+12,c),Fu(e,t+14,d),t+=16,o!=null&&(Fu(e,t,u),Fu(e,t+6,n.attrs),Fu(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;Fu(e,t,+m),Fu(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Yu=function(e,t,n,r,i){Fu(e,t,101010256),Fu(e,t+8,n),Fu(e,t+10,n),Fu(e,t+12,r),Fu(e,t+16,i)};function Xu(e,t){t||={};var n={},r=[];Ru(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=Hu(o),f=d.length,p=l.comment,m=p&&Hu(p),h=m&&m.length,g=qu(l.extra);f>65535&&hu(11);var _=u?Iu(c,l):c,v=_.length,y=ku();y.p(c),r.push(ju(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+v,a+=76+2*(f+g)+(h||0)+v}for(var b=new Y(a+22),x=i,S=a-i,C=0;C<r.length;++C){var d=r[C];Ju(b,d.o,d,d.f,d.u,d.c.length);var w=30+d.f.length+qu(d.extra);b.set(d.c,d.o+w),Ju(b,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+w+(d.m?d.m.length:0)}return Yu(b,i,r.length,S,x),b}function Zu(e,t){for(var n={},r=e.length-22;Nu(e,r)!=101010256;--r)(!r||e.length-r>65558)&&hu(13);var i=Mu(e,r+8);if(!i)return{};var a=Nu(e,r+16),o=Nu(e,r-20)==117853008;if(o){var s=Nu(e,r-12);o=Nu(e,s)==101075792,o&&(i=Nu(e,s+32),a=Nu(e,s+48))}for(var c=t&&t.filter,l=0;l<i;++l){var u=Gu(e,a,o),d=u[0],f=u[1],p=u[2],m=u[3],h=u[4],g=u[5],_=Wu(e,g);a=h,(!c||c({name:m,size:f,originalSize:p,compression:d}))&&(d?d==8?n[m]=Lu(e.subarray(_,_+f),{out:new Y(p)}):hu(14,`unknown compression type `+d):n[m]=pu(e,_,_+f))}return n}var Qu=new Int32Array(1),$u=new Float32Array(Qu.buffer),ed=new TextDecoder,td=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,Qu[0]=r,$u[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r;for(;(r=this.readByte())&128&&t<56;)e|=BigInt(r&127)<<t,t+=n;return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._data,t=this._index,n=t;for(;e[n]!==0;)n++;return this._index=n+1,ed.decode(e.subarray(t,n))}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;$u[0]=e;let n=Qu[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>4294967295)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-2147483648||e>2147483647)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got `+typeof e+`: `+e);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got `+typeof e+`: `+e);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function X(e){return JSON.stringify(e)}function nd(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}function rd(e,t){let n=[],r=`  `;n.push(`function (bb) {`),n.push(`  var result = {};`),n.push(`  if (!(bb instanceof this.ByteBuffer)) {`),n.push(`    bb = new this.ByteBuffer(bb);`),n.push(`  }`),n.push(``),e.kind===`MESSAGE`&&(n.push(`  while (true) {`),n.push(`    switch (bb.readVarUint()) {`),n.push(`      case 0:`),n.push(`        return result;`),n.push(``),r=`        `);for(let i=0;i<e.fields.length;i++){let a=e.fields[i],o;switch(a.type){case`bool`:o=`!!bb.readByte()`;break;case`byte`:o=`bb.readByte()`;break;case`int`:o=`bb.readVarInt()`;break;case`uint`:o=`bb.readVarUint()`;break;case`float`:o=`bb.readVarFloat()`;break;case`string`:o=`bb.readString()`;break;case`int64`:o=`bb.readVarInt64()`;break;case`uint64`:o=`bb.readVarUint64()`;break;default:{let e=t[a.type];e?o=e.kind===`ENUM`?`this[`+X(e.name)+`][bb.readVarUint()]`:`this[`+X(`decode`+e.name)+`](bb)`:nd(`Invalid type `+X(a.type)+` for field `+X(a.name),a.line,a.column)}}e.kind===`MESSAGE`&&n.push(`      case `+a.value+`:`),a.isArray?a.isDeprecated?a.type===`byte`?n.push(r+`bb.readByteArray();`):(n.push(r+`var length = bb.readVarUint();`),n.push(r+`while (length-- > 0) `+o+`;`)):a.type===`byte`?n.push(r+`result[`+X(a.name)+`] = bb.readByteArray();`):(n.push(r+`var length = bb.readVarUint();`),n.push(r+`var values = result[`+X(a.name)+`] = Array(length);`),n.push(r+`for (var i = 0; i < length; i++) values[i] = `+o+`;`)):a.isDeprecated?n.push(r+o+`;`):n.push(r+`result[`+X(a.name)+`] = `+o+`;`),e.kind===`MESSAGE`&&(n.push(`        break;`),n.push(``))}return e.kind===`MESSAGE`?(n.push(`      default:`),n.push(`        throw new Error("Attempted to parse invalid message");`),n.push(`    }`),n.push(`  }`)):n.push(`  return result;`),n.push(`}`),n.join(`
`)}function id(e,t){let n=[];n.push(`function (message, bb) {`),n.push(`  var isTopLevel = !bb;`),n.push(`  if (isTopLevel) bb = new this.ByteBuffer();`);for(let r=0;r<e.fields.length;r++){let i=e.fields[r],a;if(!i.isDeprecated){switch(i.type){case`bool`:a=`bb.writeByte(value);`;break;case`byte`:a=`bb.writeByte(value);`;break;case`int`:a=`bb.writeVarInt(value);`;break;case`uint`:a=`bb.writeVarUint(value);`;break;case`float`:a=`bb.writeVarFloat(value);`;break;case`string`:a=`bb.writeString(value);`;break;case`int64`:a=`bb.writeVarInt64(value);`;break;case`uint64`:a=`bb.writeVarUint64(value);`;break;default:{let e=t[i.type];if(e)a=e.kind===`ENUM`?`var encoded = this[`+X(e.name)+`][value]; if (encoded === void 0) throw new Error("Invalid value " + JSON.stringify(value) + `+X(` for enum `+X(e.name))+`); bb.writeVarUint(encoded);`:`this[`+X(`encode`+e.name)+`](value, bb);`;else throw Error(`Invalid type `+X(i.type)+` for field `+X(i.name))}}n.push(``),n.push(`  var value = message[`+X(i.name)+`];`),n.push(`  if (value != null) {`),e.kind===`MESSAGE`&&n.push(`    bb.writeVarUint(`+i.value+`);`),i.isArray?i.type===`byte`?n.push(`    bb.writeByteArray(value);`):(n.push(`    var values = value, n = values.length;`),n.push(`    bb.writeVarUint(n);`),n.push(`    for (var i = 0; i < n; i++) {`),n.push(`      value = values[i];`),n.push(`      `+a),n.push(`    }`)):n.push(`    `+a),e.kind===`STRUCT`&&(n.push(`  } else {`),n.push(`    throw new Error(`+X(`Missing required field `+X(i.name))+`);`)),n.push(`  }`)}}return e.kind===`MESSAGE`&&n.push(`  bb.writeVarUint(0);`),n.push(``),n.push(`  if (isTopLevel) return bb.toUint8Array();`),n.push(`}`),n.join(`
`)}function ad(e){let t={},n=e.package,r=[];n===null?(r.push(`var exports = exports || {};`),n=`exports`):r.push(`var `+n+` = exports || `+n+` || {}, exports;`),r.push(n+`.ByteBuffer = `+n+`.ByteBuffer || require("kiwi-schema").ByteBuffer;`);for(let n=0;n<e.definitions.length;n++){let r=e.definitions[n];t[r.name]=r}for(let i=0;i<e.definitions.length;i++){let a=e.definitions[i];switch(a.kind){case`ENUM`:{let e={};for(let t=0;t<a.fields.length;t++){let n=a.fields[t];e[n.name]=n.value,e[n.value]=n.name}r.push(n+`[`+X(a.name)+`] = `+JSON.stringify(e,null,2)+`;`);break}case`STRUCT`:case`MESSAGE`:r.push(``),r.push(n+`[`+X(`decode`+a.name)+`] = `+rd(a,t)+`;`),r.push(``),r.push(n+`[`+X(`encode`+a.name)+`] = `+id(a,t)+`;`);break;default:nd(`Invalid definition kind `+X(a.kind),a.line,a.column);break}}return r.push(``),r.join(`
`)}function od(e){let t={ByteBuffer:td};return Function(`exports`,ad(e))(t),t}var sd=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`],cd=[`ENUM`,`STRUCT`,`MESSAGE`];function ld(e){let t=e instanceof td?e:new td(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte(),i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:cd[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:cd[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=sd.length)throw Error(`Invalid type `+i);n.type=sd[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}return{package:null,definitions:r}}function ud(e){let t=new td,n=e.definitions,r={};t.writeVarUint(n.length);for(let e=0;e<n.length;e++)r[n[e].name]=e;for(let e=0;e<n.length;e++){let i=n[e];t.writeString(i.name),t.writeByte(cd.indexOf(i.kind)),t.writeVarUint(i.fields.length);for(let e=0;e<i.fields.length;e++){let n=i.fields[e],a=sd.indexOf(n.type);t.writeString(n.name),t.writeVarInt(a===-1?r[n.type]:~a),t.writeByte(+!!n.isArray),t.writeVarUint(n.value)}}return t.toUint8Array()}var dd=[`bool`,`byte`,`float`,`int`,`int64`,`string`,`uint`,`uint64`],fd=[`ByteBuffer`,`package`],pd=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,md=/^[A-Za-z_][A-Za-z0-9_]*$/,hd=/^\/\/.*|\s+$/,gd=/^=$/,_d=/^$/,vd=/^;$/,yd=/^-?\d+$/,bd=/^\{$/,xd=/^\}$/,Sd=/^\[\]$/,Cd=/^enum$/,wd=/^struct$/,Td=/^message$/,Ed=/^package$/,Dd=/^\[deprecated\]$/;function Od(e){let t=e.split(pd),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?hd.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&nd(`Syntax error `+X(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function kd(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();nd(`Expected `+r+` but found `+X(e.text),e.line,e.column)}}function i(){let e=t();nd(`Unexpected token `+X(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(Ed)&&(o=t().text,r(md,`identifier`),r(vd,`";"`));s<e.length&&!n(_d);){let e=[],o;n(Cd)?o=`ENUM`:n(wd)?o=`STRUCT`:n(Td)?o=`MESSAGE`:i();let s=t();for(r(md,`identifier`),r(bd,`"{"`);!n(xd);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(md,`identifier`),a=n(Sd));let c=t();r(md,`identifier`);let l=null;o!==`STRUCT`&&(r(gd,`"="`),l=t(),r(yd,`integer`),(l.text|0)+``!==l.text&&nd(`Invalid integer `+X(l.text),l.line,l.column));let u=t();n(Dd)&&(o!==`MESSAGE`&&nd(`Cannot deprecate this field`,u.line,u.column),s=!0),r(vd,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function Ad(e){let t=dd.slice(),n={};for(let r=0;r<e.definitions.length;r++){let i=e.definitions[r];t.indexOf(i.name)!==-1&&nd(`The type `+X(i.name)+` is defined twice`,i.line,i.column),fd.indexOf(i.name)!==-1&&nd(`The type name `+X(i.name)+` is reserved`,i.line,i.column),t.push(i.name),n[i.name]=i}for(let n=0;n<e.definitions.length;n++){let r=e.definitions[n],i=r.fields;if(r.kind===`ENUM`||i.length===0)continue;for(let e=0;e<i.length;e++){let n=i[e];t.indexOf(n.type)===-1&&nd(`The type `+X(n.type)+` is not defined for field `+X(n.name),n.line,n.column)}let a=[];for(let e=0;e<i.length;e++){let t=i[e];a.indexOf(t.value)!==-1&&nd(`The id for field `+X(t.name)+` is used twice`,t.line,t.column),t.value<=0&&nd(`The id for field `+X(t.name)+` must be positive`,t.line,t.column),a.push(t.value)}}let r={},i=e=>{let t=n[e];if(t&&t.kind===`STRUCT`&&(r[e]===1&&nd(`Recursive nesting of `+X(e)+` is not allowed`,t.line,t.column),r[e]!==2&&t)){r[e]=1;let n=t.fields;for(let e=0;e<n.length;e++){let t=n[e];t.isArray||i(t.type)}r[e]=2}return!0};for(let t=0;t<e.definitions.length;t++)i(e.definitions[t].name)}function jd(e){let t=kd(Od(e));return Ad(t),t}new Uint8Array([40,181,47,253]);function Md(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}var Nd=jd(`
package Fig;

enum MessageType {
  JOIN_START = 0;
  NODE_CHANGES = 1;
  USER_CHANGES = 2;
  JOIN_END = 3;
  SIGNAL = 4;
  STYLE = 5;
  STYLE_SET = 6;
  JOIN_START_SKIP_RELOAD = 7;
  NOTIFY_SHOULD_UPGRADE = 8;
  UPGRADE_DONE = 9;
  UPGRADE_REFRESH = 10;
  SCENE_GRAPH_QUERY = 11;
  SCENE_GRAPH_REPLY = 12;
  DIFF = 13;
  CLIENT_BROADCAST = 14;
}

enum Axis {
  X = 0;
  Y = 1;
}

enum Access {
  READ_ONLY = 0;
  READ_WRITE = 1;
}

enum NodePhase {
  CREATED = 0;
  REMOVED = 1;
}

enum WindingRule {
  NONZERO = 0;
  ODD = 1;
}

enum NodeType {
  NONE = 0;
  DOCUMENT = 1;
  CANVAS = 2;
  GROUP = 3;
  FRAME = 4;
  BOOLEAN_OPERATION = 5;
  VECTOR = 6;
  STAR = 7;
  LINE = 8;
  ELLIPSE = 9;
  RECTANGLE = 10;
  REGULAR_POLYGON = 11;
  ROUNDED_RECTANGLE = 12;
  TEXT = 13;
  SLICE = 14;
  SYMBOL = 15;
  INSTANCE = 16;
  STICKY = 17;
  SHAPE_WITH_TEXT = 18;
  CONNECTOR = 19;
  CODE_BLOCK = 20;
  WIDGET = 21;
  STAMP = 22;
  MEDIA = 23;
  HIGHLIGHT = 24;
  SECTION = 25;
  SECTION_OVERLAY = 26;
  WASHI_TAPE = 27;
  VARIABLE = 28;
  VARIABLE_SET = 29;
}

enum ShapeWithTextType {
  SQUARE = 0;
  ELLIPSE = 1;
  DIAMOND = 2;
  TRIANGLE_UP = 3;
  TRIANGLE_DOWN = 4;
  ROUNDED_RECTANGLE = 5;
  PARALLELOGRAM_RIGHT = 6;
  PARALLELOGRAM_LEFT = 7;
  ENG_DATABASE = 8;
  ENG_QUEUE = 9;
  ENG_FILE = 10;
  ENG_FOLDER = 11;
}

enum BlendMode {
  PASS_THROUGH = 0;
  NORMAL = 1;
  DARKEN = 2;
  MULTIPLY = 3;
  LINEAR_BURN = 4;
  COLOR_BURN = 5;
  LIGHTEN = 6;
  SCREEN = 7;
  LINEAR_DODGE = 8;
  COLOR_DODGE = 9;
  OVERLAY = 10;
  SOFT_LIGHT = 11;
  HARD_LIGHT = 12;
  DIFFERENCE = 13;
  EXCLUSION = 14;
  HUE = 15;
  SATURATION = 16;
  COLOR = 17;
  LUMINOSITY = 18;
}

enum PaintType {
  SOLID = 0;
  GRADIENT_LINEAR = 1;
  GRADIENT_RADIAL = 2;
  GRADIENT_ANGULAR = 3;
  GRADIENT_DIAMOND = 4;
  IMAGE = 5;
  EMOJI = 6;
}

enum ImageScaleMode {
  STRETCH = 0;
  FIT = 1;
  FILL = 2;
  TILE = 3;
}

enum EffectType {
  INNER_SHADOW = 0;
  DROP_SHADOW = 1;
  FOREGROUND_BLUR = 2;
  BACKGROUND_BLUR = 3;
}

enum TextCase {
  ORIGINAL = 0;
  UPPER = 1;
  LOWER = 2;
  TITLE = 3;
  SMALL_CAPS = 4;
  SMALL_CAPS_FORCED = 5;
}

enum TextDecoration {
  NONE = 0;
  UNDERLINE = 1;
  STRIKETHROUGH = 2;
}

enum NumberUnits {
  RAW = 0;
  PIXELS = 1;
  PERCENT = 2;
}

enum ConstraintType {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  SCALE = 4;
  FIXED_MIN = 5;
  FIXED_MAX = 6;
}

enum StrokeAlign {
  CENTER = 0;
  INSIDE = 1;
  OUTSIDE = 2;
}

enum StrokeCap {
  NONE = 0;
  ROUND = 1;
  SQUARE = 2;
  ARROW_LINES = 3;
  ARROW_EQUILATERAL = 4;
  DIAMOND_FILLED = 5;
  TRIANGLE_FILLED = 6;
  HIGHLIGHT = 7;
  WASHI_TAPE_1 = 8;
  WASHI_TAPE_2 = 9;
  WASHI_TAPE_3 = 10;
  WASHI_TAPE_4 = 11;
  WASHI_TAPE_5 = 12;
  WASHI_TAPE_6 = 13;
  CIRCLE_FILLED = 14;
}

enum StrokeJoin {
  MITER = 0;
  BEVEL = 1;
  ROUND = 2;
}

enum BooleanOperation {
  UNION = 0;
  INTERSECT = 1;
  SUBTRACT = 2;
  XOR = 3;
}

enum TextAlignHorizontal {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
  JUSTIFIED = 3;
}

enum TextAlignVertical {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

enum MouseCursor {
  DEFAULT = 0;
  CROSSHAIR = 1;
  EYEDROPPER = 2;
  HAND = 3;
  PAINT_BUCKET = 4;
  PEN = 5;
  PENCIL = 6;
  MARKER = 7;
  ERASER = 8;
  HIGHLIGHTER = 9;
}

enum VectorMirror {
  NONE = 0;
  ANGLE = 1;
  ANGLE_AND_LENGTH = 2;
}

enum DashMode {
  CLIP = 0;
  STRETCH = 1;
}

enum ImageType {
  PNG = 0;
  JPEG = 1;
  SVG = 2;
  PDF = 3;
}

enum ExportConstraintType {
  CONTENT_SCALE = 0;
  CONTENT_WIDTH = 1;
  CONTENT_HEIGHT = 2;
}

enum LayoutGridType {
  MIN = 0;
  CENTER = 1;
  STRETCH = 2;
  MAX = 3;
}

enum LayoutGridPattern {
  STRIPES = 0;
  GRID = 1;
}

enum TextAutoResize {
  NONE = 0;
  WIDTH_AND_HEIGHT = 1;
  HEIGHT = 2;
}

enum TextTruncation {
  DISABLED = 0;
  ENDING = 1;
}

enum StyleSetType {
  PERSONAL = 0;
  TEAM = 1;
  CUSTOM = 2;
  FREQUENCY = 3;
  TEMPORARY = 4;
}

enum StyleSetContentType {
  SOLID = 0;
  GRADIENT = 1;
  IMAGE = 2;
}

enum StackMode {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  GRID = 3;
}

enum GridTrackSizeType {
  FIXED = 0;
  FLEX = 1;
  HUG = 2;
}

message GridTrackSize {
  GridTrackSizeType type = 1;
  float value = 2;
}

enum StackAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  BASELINE = 3;
  STRETCH = 4;
}

enum StackCounterAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  AUTO = 4;
  BASELINE = 5;
}

enum StackJustify {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  SPACE_BETWEEN = 3;
}

enum StackSize {
  FIXED = 0;
  RESIZE_TO_FIT = 1;
  RESIZE_TO_FIT_WITH_IMPLICIT_SIZE = 2;
}

enum StackPositioning {
  AUTO = 0;
  ABSOLUTE = 1;
}

enum StackWrap {
  NO_WRAP = 0;
  WRAP = 1;
}

enum ConnectionType {
  NONE = 0;
  INTERNAL_NODE = 1;
  URL = 2;
  BACK = 3;
  CLOSE = 4;
  SET_VARIABLE = 5;
}

enum InteractionType {
  ON_CLICK = 0;
  AFTER_TIMEOUT = 1;
  MOUSE_IN = 2;
  MOUSE_OUT = 3;
  ON_HOVER = 4;
  MOUSE_DOWN = 5;
  MOUSE_UP = 6;
  ON_PRESS = 7;
  NONE = 8;
  DRAG = 9;
  ON_KEY_DOWN = 10;
  ON_VOICE = 11;
}

enum TransitionType {
  INSTANT_TRANSITION = 0;
  DISSOLVE = 1;
  FADE = 2;
  SLIDE_FROM_LEFT = 3;
  SLIDE_FROM_RIGHT = 4;
  SLIDE_FROM_TOP = 5;
  SLIDE_FROM_BOTTOM = 6;
  PUSH_FROM_LEFT = 7;
  PUSH_FROM_RIGHT = 8;
  PUSH_FROM_TOP = 9;
  PUSH_FROM_BOTTOM = 10;
  MOVE_FROM_LEFT = 11;
  MOVE_FROM_RIGHT = 12;
  MOVE_FROM_TOP = 13;
  MOVE_FROM_BOTTOM = 14;
  SLIDE_OUT_TO_LEFT = 15;
  SLIDE_OUT_TO_RIGHT = 16;
  SLIDE_OUT_TO_TOP = 17;
  SLIDE_OUT_TO_BOTTOM = 18;
  MOVE_OUT_TO_LEFT = 19;
  MOVE_OUT_TO_RIGHT = 20;
  MOVE_OUT_TO_TOP = 21;
  MOVE_OUT_TO_BOTTOM = 22;
  MAGIC_MOVE = 23;
  SMART_ANIMATE = 24;
  SCROLL_ANIMATE = 25;
}

enum EasingType {
  IN_CUBIC = 0;
  OUT_CUBIC = 1;
  INOUT_CUBIC = 2;
  LINEAR = 3;
  IN_BACK_CUBIC = 4;
  OUT_BACK_CUBIC = 5;
  INOUT_BACK_CUBIC = 6;
  CUSTOM_CUBIC = 7;
  SPRING = 8;
  GENTLE_SPRING = 9;
  CUSTOM_SPRING = 10;
  SPRING_PRESET_ONE = 11;
  SPRING_PRESET_TWO = 12;
  SPRING_PRESET_THREE = 13;
}

enum ScrollDirection {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  BOTH = 3;
}

enum ScrollContractedState {
  EXPANDED = 0;
  CONTRACTED = 1;
}

struct GUID {
  uint sessionID;
  uint localID;
}

struct Color {
  float r;
  float g;
  float b;
  float a;
}

struct Vector {
  float x;
  float y;
}

struct Rect {
  float x;
  float y;
  float w;
  float h;
}

struct ColorStop {
  Color color;
  float position;
}

struct Matrix {
  float m00;
  float m01;
  float m02;
  float m10;
  float m11;
  float m12;
}

struct ParentIndex {
  GUID guid;
  string position;
}

struct Number {
  float value;
  NumberUnits units;
}

struct FontName {
  string family;
  string style;
  string postscript;
}

enum FontVariantNumericFigure {
  NORMAL = 0;
  LINING = 1;
  OLDSTYLE = 2;
}

enum FontVariantNumericSpacing {
  NORMAL = 0;
  PROPORTIONAL = 1;
  TABULAR = 2;
}

enum FontVariantNumericFraction {
  NORMAL = 0;
  DIAGONAL = 1;
  STACKED = 2;
}

enum FontVariantCaps {
  NORMAL = 0;
  SMALL = 1;
  ALL_SMALL = 2;
  PETITE = 3;
  ALL_PETITE = 4;
  UNICASE = 5;
  TITLING = 6;
}

enum FontVariantPosition {
  NORMAL = 0;
  SUB = 1;
  SUPER = 2;
}

enum FontStyle {
  NORMAL = 0;
  ITALIC = 1;
}

enum OpenTypeFeature {
  PCAP = 0;
  C2PC = 1;
  CASE = 2;
  CPSP = 3;
  TITL = 4;
  UNIC = 5;
  ZERO = 6;
  SINF = 7;
  ORDN = 8;
  AFRC = 9;
  DNOM = 10;
  NUMR = 11;
  LIGA = 12;
  CLIG = 13;
  DLIG = 14;
  HLIG = 15;
  RLIG = 16;
  AALT = 17;
  CALT = 18;
  RCLT = 19;
  SALT = 20;
  RVRN = 21;
  VERT = 22;
  SWSH = 23;
  CSWH = 24;
  NALT = 25;
  CCMP = 26;
  STCH = 27;
  HIST = 28;
  SIZE = 29;
  ORNM = 30;
  ITAL = 31;
  RAND = 32;
  DTLS = 33;
  FLAC = 34;
  MGRK = 35;
  SSTY = 36;
  KERN = 37;
  FWID = 38;
  HWID = 39;
  HALT = 40;
  TWID = 41;
  QWID = 42;
  PWID = 43;
  JUST = 44;
  LFBD = 45;
  OPBD = 46;
  RTBD = 47;
  PALT = 48;
  PKNA = 49;
  LTRA = 50;
  LTRM = 51;
  RTLA = 52;
  RTLM = 53;
  ABRV = 54;
  ABVM = 55;
  ABVS = 56;
  VALT = 57;
  VHAL = 58;
  BLWF = 59;
  BLWM = 60;
  BLWS = 61;
  AKHN = 62;
  CJCT = 63;
  CFAR = 64;
  CPCT = 65;
  CURS = 66;
  DIST = 67;
  EXPT = 68;
  FALT = 69;
  FINA = 70;
  FIN2 = 71;
  FIN3 = 72;
  HALF = 73;
  HALN = 74;
  HKNA = 75;
  HNGL = 76;
  HOJO = 77;
  INIT = 78;
  ISOL = 79;
  JP78 = 80;
  JP83 = 81;
  JP90 = 82;
  JP04 = 83;
  LJMO = 84;
  LOCL = 85;
  MARK = 86;
  MEDI = 87;
  MED2 = 88;
  MKMK = 89;
  NLCK = 90;
  NUKT = 91;
  PREF = 92;
  PRES = 93;
  VPAL = 94;
  PSTF = 95;
  PSTS = 96;
  RKRF = 97;
  RPHF = 98;
  RUBY = 99;
  SMPL = 100;
  TJMO = 101;
  TNAM = 102;
  TRAD = 103;
  VATU = 104;
  VJMO = 105;
  VKNA = 106;
  VKRN = 107;
  VRTR = 108;
  VRT2 = 109;
  SS01 = 110;
  SS02 = 111;
  SS03 = 112;
  SS04 = 113;
  SS05 = 114;
  SS06 = 115;
  SS07 = 116;
  SS08 = 117;
  SS09 = 118;
  SS10 = 119;
  SS11 = 120;
  SS12 = 121;
  SS13 = 122;
  SS14 = 123;
  SS15 = 124;
  SS16 = 125;
  SS17 = 126;
  SS18 = 127;
  SS19 = 128;
  SS20 = 129;
  CV01 = 130;
  CV02 = 131;
  CV03 = 132;
  CV04 = 133;
  CV05 = 134;
  CV06 = 135;
  CV07 = 136;
  CV08 = 137;
  CV09 = 138;
  CV10 = 139;
  CV11 = 140;
  CV12 = 141;
  CV13 = 142;
  CV14 = 143;
  CV15 = 144;
  CV16 = 145;
  CV17 = 146;
  CV18 = 147;
  CV19 = 148;
  CV20 = 149;
  CV21 = 150;
  CV22 = 151;
  CV23 = 152;
  CV24 = 153;
  CV25 = 154;
  CV26 = 155;
  CV27 = 156;
  CV28 = 157;
  CV29 = 158;
  CV30 = 159;
  CV31 = 160;
  CV32 = 161;
  CV33 = 162;
  CV34 = 163;
  CV35 = 164;
  CV36 = 165;
  CV37 = 166;
  CV38 = 167;
  CV39 = 168;
  CV40 = 169;
  CV41 = 170;
  CV42 = 171;
  CV43 = 172;
  CV44 = 173;
  CV45 = 174;
  CV46 = 175;
  CV47 = 176;
  CV48 = 177;
  CV49 = 178;
  CV50 = 179;
  CV51 = 180;
  CV52 = 181;
  CV53 = 182;
  CV54 = 183;
  CV55 = 184;
  CV56 = 185;
  CV57 = 186;
  CV58 = 187;
  CV59 = 188;
  CV60 = 189;
  CV61 = 190;
  CV62 = 191;
  CV63 = 192;
  CV64 = 193;
  CV65 = 194;
  CV66 = 195;
  CV67 = 196;
  CV68 = 197;
  CV69 = 198;
  CV70 = 199;
  CV71 = 200;
  CV72 = 201;
  CV73 = 202;
  CV74 = 203;
  CV75 = 204;
  CV76 = 205;
  CV77 = 206;
  CV78 = 207;
  CV79 = 208;
  CV80 = 209;
  CV81 = 210;
  CV82 = 211;
  CV83 = 212;
  CV84 = 213;
  CV85 = 214;
  CV86 = 215;
  CV87 = 216;
  CV88 = 217;
  CV89 = 218;
  CV90 = 219;
  CV91 = 220;
  CV92 = 221;
  CV93 = 222;
  CV94 = 223;
  CV95 = 224;
  CV96 = 225;
  CV97 = 226;
  CV98 = 227;
  CV99 = 228;
}

struct ExportConstraint {
  ExportConstraintType type;
  float value;
}

struct GUIDMapping {
  GUID from;
  GUID to;
}

struct Blob {
  byte[] bytes;
}

message Image {
  byte[] hash = 1;
  string name = 2;
  uint dataBlob = 3;
}

message Video {
  byte[] hash = 1;
  string s3Url = 2;
}

struct FilterColorAdjust {
  float tint;
  float shadows;
  float highlights;
  float detail;
  float exposure;
  float vignette;
  float temperature;
  float vibrance;
}

message PaintFilterMessage {
  float tint = 1;
  float shadows = 2;
  float highlights = 3;
  float detail = 4 [deprecated];
  float exposure = 5;
  float vignette = 6 [deprecated];
  float temperature = 7;
  float vibrance = 8;
  float contrast = 9;
  float brightness = 10 [deprecated];
}

// Variable binding embedded in Paint - discovered via WS sniffing 2026-01
// Figma wire format: 15 01 04 01 {sessionID varint} {localID varint}
// - 15 = field 21 in Paint
// - 01 = always 1 (binding type for color)
// - 04 = field 4
// - 01 = always 1 (flag)
// - then GUID as raw sessionID + localID varints (no field numbers)
// NOTE: kiwi-schema cannot produce this exact format, handled manually in codec
message PaintVariableBinding {
  uint bindingType = 1;  // Always 1 for color
  uint flag = 2;         // Placeholder  
  uint flag2 = 3;        // Placeholder
  GUID variableID = 4;   // Variable GUID
}

message Paint {
  PaintType type = 1;
  Color color = 2;
  float opacity = 3;
  bool visible = 4;
  BlendMode blendMode = 5;
  ColorStop[] stops = 6;
  Matrix transform = 7;
  Image image = 8;
  Image imageThumbnail = 9;
  Image animatedImage = 16;
  uint animationFrame = 17;
  ImageScaleMode imageScaleMode = 10;
  float rotation = 11;
  float scale = 12;
  FilterColorAdjust filterColorAdjust = 13 [deprecated];
  PaintFilterMessage paintFilter = 14;
  uint[] emojiCodePoints = 15;
  Video video = 18;
  uint originalImageWidth = 19;
  uint originalImageHeight = 20;
  PaintVariableBinding variableBinding = 21; // Not in .fig files. Discovered via WS sniffing 2026-01
}

message FontMetaData {
  FontName key = 1;
  float fontLineHeight = 2;
  byte[] fontDigest = 3;
  FontStyle fontStyle = 4;
  int fontWeight = 5;
}

message FontVariation {
  uint axisTag = 1;
  string axisName = 2;
  float value = 3;
}

message TextData {
  string characters = 1;
  uint[] characterStyleIDs = 2;
  NodeChange[] styleOverrideTable = 3;
  Vector layoutSize = 4;
  Baseline[] baselines = 5;
  Glyph[] glyphs = 6;
  Decoration[] decorations = 7;
  uint layoutVersion = 8;
  FontMetaData[] fontMetaData = 9;
  FontName[] fallbackFonts = 10;
  HyperlinkBox[] hyperlinkBoxes = 11;
  TextLineData[] lines = 12;
  int truncationStartIndex = 13;
  float truncatedHeight = 14;
}

message HyperlinkBox {
  Rect bounds = 1;
  string url = 2;
  GUID guid = 3;
  int hyperlinkID = 4;
}

message Baseline {
  Vector position = 1;
  float width = 2;
  float lineY = 3;
  float lineHeight = 4;
  float lineAscent = 7;
  uint firstCharacter = 5;
  uint endCharacter = 6;
}

message Glyph {
  uint commandsBlob = 1;
  Vector position = 2;
  uint styleID = 3;
  float fontSize = 4;
  uint firstCharacter = 5;
  float advance = 6;
}

message Decoration {
  Rect[] rects = 1;
  uint styleID = 2;
}

message DerivedTextData {
  Vector layoutSize = 1;
  Baseline[] baselines = 2;
  Glyph[] glyphs = 3;
  Decoration[] decorations = 4;
  FontMetaData[] fontMetaData = 6;
  HyperlinkBox[] hyperlinkBoxes = 7;
  int truncationStartIndex = 8;
  float truncatedHeight = 9;
}

message VectorData {
  uint vectorNetworkBlob = 1;
  Vector normalizedSize = 2;
  NodeChange[] styleOverrideTable = 3;
}

message GUIDPath {
  GUID[] guids = 1;
}

message SymbolData {
  GUID symbolID = 1;
  NodeChange[] symbolOverrides = 2;
  float uniformScaleFactor = 3;
}

message GUIDPathMapping {
  GUID id = 1;
  GUIDPath path = 2;
}

message NodeGenerationData {
  NodeChange[] overrides = 1;
}

message DerivedImmutableFrameData {
  NodeChange[] overrides = 1;
  uint version = 2;
}

message SharedSymbolReference {
  string fileKey = 1;
  GUID symbolID = 2;
  string versionHash = 3;
  GUIDPathMapping[] guidPathMappings = 4;
  byte[] bytes = 5;
  GUIDMapping[] libraryGUIDToSubscribingGUID = 6 [deprecated];
  string componentKey = 7;
  GUIDPathMapping[] unflatteningMappings = 8;
  bool isUnflattened = 9;
}

message SharedComponentMasterData {
  string componentKey = 1;
  GUIDPathMapping[] publishingGUIDPathToTeamLibraryGUID = 2;
  bool isUnflattened = 3;
}

message InstanceOverrideStash {
  GUIDPath overridePathOfSwappedInstance = 1;
  string componentKey = 2;
  NodeChange[] overrides = 3;
}

message InstanceOverrideStashV2 {
  GUIDPath overridePathOfSwappedInstance = 1;
  GUID localSymbolID = 2;
  NodeChange[] overrides = 3;
}

message Effect {
  EffectType type = 1;
  Color color = 2;
  Vector offset = 3;
  float radius = 4;
  bool visible = 5;
  BlendMode blendMode = 6;
  float spread = 7;
  bool showShadowBehindNode = 8;
}

message TransitionInfo {
  TransitionType type = 1;
  float duration = 2;
}

enum PrototypeDeviceType {
  NONE = 0;
  PRESET = 1;
  CUSTOM = 2;
  PRESENTATION = 3;
}

enum DeviceRotation {
  NONE = 0;
  CCW_90 = 1;
}

message PrototypeDevice {
  PrototypeDeviceType type = 1;
  Vector size = 2;
  string presetIdentifier = 3;
  DeviceRotation rotation = 4;
}

enum OverlayPositionType {
  CENTER = 0;
  TOP_LEFT = 1;
  TOP_CENTER = 2;
  TOP_RIGHT = 3;
  BOTTOM_LEFT = 4;
  BOTTOM_CENTER = 5;
  BOTTOM_RIGHT = 6;
  MANUAL = 7;
}

enum OverlayBackgroundInteraction {
  NONE = 0;
  CLOSE_ON_CLICK_OUTSIDE = 1;
}

enum OverlayBackgroundType {
  NONE = 0;
  SOLID_COLOR = 1;
}

message OverlayBackgroundAppearance {
  OverlayBackgroundType backgroundType = 1;
  Color backgroundColor = 2;
}

enum NavigationType {
  NAVIGATE = 0;
  OVERLAY = 1;
  SWAP = 2;
  SWAP_STATE = 3;
  SCROLL_TO = 4;
}

message ExportSettings {
  string suffix = 1;
  ImageType imageType = 2;
  ExportConstraint constraint = 3;
  bool svgDataName = 4;
  ExportSVGIDMode svgIDMode = 5;
  bool svgOutlineText = 6;
  bool contentsOnly = 7;
  bool svgForceStrokeMasks = 8;
  bool useAbsoluteBounds = 9;
}

enum ExportSVGIDMode {
  IF_NEEDED = 0;
  ALWAYS = 1;
}

message LayoutGrid {
  LayoutGridType type = 1;
  Axis axis = 2;
  bool visible = 3;
  int numSections = 4;
  float offset = 5;
  float sectionSize = 6;
  float gutterSize = 7;
  Color color = 8;
  LayoutGridPattern pattern = 9;
}

message Guide {
  Axis axis = 1;
  float offset = 2;
  GUID guid = 3;
}

message Path {
  WindingRule windingRule = 1;
  uint commandsBlob = 2;
  uint styleID = 3;
}

enum StyleType {
  NONE = 0;
  FILL = 1;
  STROKE = 2;
  TEXT = 3;
  EFFECT = 4;
  EXPORT = 5;
  GRID = 6;
}

message SharedStyleReference {
  string styleKey = 1;
  string versionHash = 2;
}

message SharedStyleMasterData {
  string styleKey = 1;
  string sortPosition = 2;
  string fileKey = 3;
}

enum ScrollBehavior {
  SCROLLS = 0;
  FIXED_WHEN_CHILD_OF_SCROLLING_FRAME = 1;
}

message ArcData {
  float startingAngle = 1;
  float endingAngle = 2;
  float innerRadius = 3;
}

message SymbolLink {
  string uri = 1;
  string displayName = 2;
  string displayText = 3;
}

message PluginData {
  string pluginID = 1;
  string value = 2;
  string key = 3;
}

message PluginRelaunchData {
  string pluginID = 1;
  string message = 2;
  string command = 3;
  bool isDeleted = 4;
}

enum ConnectorMagnet {
  NONE = 0;
  AUTO = 1;
  TOP = 2;
  LEFT = 3;
  BOTTOM = 4;
  RIGHT = 5;
}

message ConnectorEndpoint {
  GUID endpointNodeID = 1;
  Vector position = 2;
  ConnectorMagnet magnet = 3;
}

message ConnectorControlPoint {
  Vector position = 1;
  Vector axis = 2;
}

enum ConnectorTextSection {
  MIDDLE_TO_START = 0;
  MIDDLE_TO_END = 1;
}

message ConnectorTextMidpoint {
  ConnectorTextSection section = 1;
  float offset = 2;
}

enum ConnectorLineStyle {
  ELBOWED = 0;
  STRAIGHT = 1;
}

message LibraryMoveInfo {
  string oldKey = 1;
  string pasteFileKey = 2;
}

message LibraryMoveHistoryItem {
  GUID sourceNodeId = 1;
  string sourceComponentKey = 2;
}

message WidgetPointer {
  GUID nodeId = 1;
}

enum EditorType {
  DESIGN = 0;
  WHITEBOARD = 1;
}

message NodeChange {
  GUID guid = 1;
  uint guidTag = 53 [deprecated];
  NodePhase phase = 2;
  uint phaseTag = 54 [deprecated];
  ParentIndex parentIndex = 3;
  uint parentIndexTag = 55 [deprecated];
  NodeType type = 4;
  uint typeTag = 56 [deprecated];
  string name = 5;
  uint nameTag = 57 [deprecated];
  bool visible = 6;
  uint visibleTag = 58 [deprecated];
  bool locked = 7;
  uint lockedTag = 59 [deprecated];
  float opacity = 8;
  uint opacityTag = 60 [deprecated];
  BlendMode blendMode = 9;
  uint blendModeTag = 61 [deprecated];
  uint count = 10;
  uint countTag = 62 [deprecated];
  Vector size = 11;
  uint sizeTag = 63 [deprecated];
  Matrix transform = 12;
  uint transformTag = 64 [deprecated];
  float[] dashPattern = 13;
  uint dashPatternTag = 65 [deprecated];
  bool autoRename = 14;
  uint autoRenameTag = 66 [deprecated];
  bool backgroundEnabled = 15;
  uint backgroundEnabledTag = 67 [deprecated];
  bool mask = 16;
  uint maskTag = 68 [deprecated];
  bool exportContentsOnly = 17;
  uint exportContentsOnlyTag = 69 [deprecated];
  bool maskIsOutline = 18;
  uint maskIsOutlineTag = 70 [deprecated];
  float backgroundOpacity = 19;
  uint backgroundOpacityTag = 71 [deprecated];
  float cornerRadius = 20;
  uint cornerRadiusTag = 72 [deprecated];
  float fontSize = 21;
  uint fontSizeTag = 73 [deprecated];
  float paragraphIndent = 22;
  uint paragraphIndentTag = 74 [deprecated];
  float paragraphSpacing = 23;
  uint paragraphSpacingTag = 75 [deprecated];
  float starInnerScale = 24;
  uint starInnerScaleTag = 76 [deprecated];
  float miterLimit = 25;
  uint miterLimitTag = 77 [deprecated];
  float strokeWeight = 26;
  uint strokeWeightTag = 78 [deprecated];
  float textTracking = 27;
  uint textTrackingTag = 79 [deprecated];
  ConstraintType horizontalConstraint = 28;
  uint horizontalConstraintTag = 80 [deprecated];
  StrokeAlign strokeAlign = 29;
  uint strokeAlignTag = 81 [deprecated];
  StrokeCap strokeCap = 30;
  uint strokeCapTag = 82 [deprecated];
  StrokeJoin strokeJoin = 31;
  uint strokeJoinTag = 83 [deprecated];
  TextAlignHorizontal textAlignHorizontal = 32;
  uint textAlignHorizontalTag = 84 [deprecated];
  TextAlignVertical textAlignVertical = 33;
  uint textAlignVerticalTag = 85 [deprecated];
  TextCase textCase = 34;
  uint textCaseTag = 86 [deprecated];
  TextDecoration textDecoration = 35;
  uint textDecorationTag = 87 [deprecated];
  BooleanOperation booleanOperation = 36;
  uint booleanOperationTag = 88 [deprecated];
  ConstraintType verticalConstraint = 37;
  uint verticalConstraintTag = 89 [deprecated];
  Paint[] fillPaints = 38;
  uint fillPaintsTag = 90 [deprecated];
  Paint[] strokePaints = 39;
  uint strokePaintsTag = 91 [deprecated];
  Number lineHeight = 40;
  uint lineHeightTag = 92 [deprecated];
  FontName fontName = 41;
  uint fontNameTag = 93 [deprecated];
  TextData textData = 42;
  uint textDataTag = 94 [deprecated];
  Effect[] effects = 43;
  uint effectsTag = 95 [deprecated];
  VectorMirror handleMirroring = 44;
  uint handleMirroringTag = 96 [deprecated];
  ExportSettings[] exportSettings = 45;
  uint exportSettingsTag = 97 [deprecated];
  TextAutoResize textAutoResize = 46;
  uint textAutoResizeTag = 98 [deprecated];
  LayoutGrid[] layoutGrids = 47;
  uint layoutGridsTag = 99 [deprecated];
  VectorData vectorData = 48;
  uint vectorDataTag = 100 [deprecated];
  uint styleID = 49;
  uint styleIDTag = 101 [deprecated];
  Color backgroundColor = 50;
  uint backgroundColorTag = 102 [deprecated];
  Path[] fillGeometry = 51;
  uint fillGeometryTag = 103 [deprecated];
  Path[] strokeGeometry = 52;
  uint strokeGeometryTag = 104 [deprecated];
  StackMode stackMode = 105;
  uint stackModeTag = 106 [deprecated];
  float stackSpacing = 107;
  uint stackSpacingTag = 108 [deprecated];
  float stackPadding = 109;
  uint stackPaddingTag = 110 [deprecated];
  GUIDPath guidPath = 111;
  uint guidPathTag = 112 [deprecated];
  SymbolData symbolData = 113;
  uint symbolDataTag = 114 [deprecated];
  bool frameMaskDisabled = 115;
  uint frameMaskDisabledTag = 116 [deprecated];
  bool resizeToFit = 117;
  uint resizeToFitTag = 118 [deprecated];
  bool exportBackgroundDisabled = 119;
  StackCounterAlign stackCounterAlign = 120;
  StackJustify stackJustify = 121;
  SharedSymbolReference sharedSymbolReference = 122;
  bool isSymbolPublishable = 123;
  GUIDPathMapping[] sharedSymbolMappings = 124;
  NodeChange[] derivedSymbolData = 125;
  string sharedSymbolVersion = 126;
  bool fontVariantCommonLigatures = 127;
  bool fontVariantContextualLigatures = 128;
  bool fontVariantDiscretionaryLigatures = 129;
  bool fontVariantHistoricalLigatures = 130;
  bool fontVariantOrdinal = 131;
  bool fontVariantSlashedZero = 132;
  FontVariantNumericFigure fontVariantNumericFigure = 133;
  FontVariantNumericSpacing fontVariantNumericSpacing = 134;
  FontVariantNumericFraction fontVariantNumericFraction = 135;
  FontVariantCaps fontVariantCaps = 136;
  FontVariantPosition fontVariantPosition = 137;
  Guide[] guides = 138;
  GUID transitionNodeID = 139;
  GUID prototypeStartNodeID = 140;
  Color prototypeBackgroundColor = 141;
  bool internalOnly = 142;
  GUID overriddenSymbolID = 143;
  string symbolDescription = 144;
  float rectangleTopLeftCornerRadius = 145;
  float rectangleTopRightCornerRadius = 146;
  float rectangleBottomLeftCornerRadius = 147;
  float rectangleBottomRightCornerRadius = 148;
  bool rectangleCornerRadiiIndependent = 149;
  bool rectangleCornerToolIndependent = 150;
  bool proportionsConstrained = 151;
  SharedComponentMasterData sharedComponentMasterData = 152;
  TransitionInfo transitionInfo = 153 [deprecated];
  TransitionType transitionType = 154;
  float transitionDuration = 155;
  EasingType easingType = 156;
  ScrollDirection scrollDirection = 159;
  float cornerSmoothing = 160;
  GUID inheritFillStyleID = 158;
  GUID inheritStrokeStyleID = 162;
  GUID inheritTextStyleID = 167;
  GUID inheritExportStyleID = 168;
  GUID inheritEffectStyleID = 169;
  GUID inheritGridStyleID = 170;
  GUID inheritFillStyleIDForStroke = 185;
  bool isFillStyle = 157 [deprecated];
  bool isStrokeStyle = 161 [deprecated];
  StyleType styleType = 163;
  string styleDescription = 191;
  GUIDPathMapping[] unflatteningMappings = 164;
  Number letterSpacing = 165;
  Vector scrollOffset = 166 [deprecated];
  string version = 171;
  SharedStyleMasterData sharedStyleMasterData = 172;
  SharedStyleReference sharedStyleReference = 173;
  bool isPublishable = 174;
  bool exportTextAsSVGText = 175;
  bool isSoftDeletedStyle = 176;
  bool isNonUpdateable = 177;
  ScrollContractedState scrollContractedState = 178 [deprecated];
  Vector contractedSize = 179 [deprecated];
  string fixedChildrenDivider = 180 [deprecated];
  bool transitionPreserveScroll = 181;
  ConnectionType connectionType = 182;
  string connectionURL = 183;
  PrototypeDevice prototypeDevice = 184;
  ScrollBehavior scrollBehavior = 186;
  InteractionType interactionType = 187;
  float transitionTimeout = 188;
  bool interactionMaintained = 189;
  float interactionDuration = 190;
  bool destinationIsOverlay = 192 [deprecated];
  Paint[] backgroundPaints = 193;
  GUID inheritFillStyleIDForBackground = 194;
  ArcData arcData = 195;
  int derivedSymbolDataLayoutVersion = 196;
  NavigationType navigationType = 197;
  OverlayPositionType overlayPositionType = 198;
  Vector overlayRelativePosition = 199;
  OverlayBackgroundInteraction overlayBackgroundInteraction = 200;
  OverlayBackgroundAppearance overlayBackgroundAppearance = 201;
  string fontVersion = 202;
  uint textUserLayoutVersion = 203;
  PluginData[] pluginData = 204;
  OpenTypeFeature[] toggledOnOTFeatures = 205;
  OpenTypeFeature[] toggledOffOTFeatures = 206;
  bool transitionShouldSmartAnimate = 207;
  StackAlign stackAlign = 208 [deprecated];
  float stackHorizontalPadding = 209;
  float stackVerticalPadding = 210;
  StackSize stackWidth = 211 [deprecated];
  StackSize stackHeight = 212 [deprecated];
  GUID overrideKey = 213;
  string publishFile = 214;
  GUID publishID = 215;
  string componentKey = 216;
  bool isC2 = 217;
  string publishedVersion = 218;
  PluginRelaunchData[] pluginRelaunchData = 219;
  bool containerSupportsFillStrokeAndCorners = 220;
  StackSize stackCounterSizing = 221;
  bool containersSupportFillStrokeAndCorners = 222 [deprecated];
  Hyperlink hyperlink = 223;
  KeyTrigger keyTrigger = 224;
  bool isStateGroup = 225;
  PrototypeInteraction[] prototypeInteractions = 226;
  string voiceEventPhrase = 227;
  GUIDPathMapping[] forceUnflatteningMappings = 228;
  StackSize stackPrimarySizing = 229;
  StackJustify stackPrimaryAlignItems = 230;
  StackAlign stackCounterAlignItems = 231;
  float stackChildPrimaryGrow = 232;
  float stackPaddingRight = 233;
  float stackPaddingBottom = 234;
  GUID[] ancestorPathBeforeDeletion = 235;
  StackCounterAlign stackChildAlignSelf = 236;
  SymbolLink[] symbolLinks = 237;
  StateGroupPropertyValueOrder[] stateGroupPropertyValueOrders = 238;
  TextListData textListData = 239;
  NodeGenerationData nodeGenerationData = 240;
  ShapeWithTextType shapeWithTextType = 241;
  ConnectorEndpoint connectorStart = 242;
  ConnectorEndpoint connectorEnd = 243;
  ConnectorLineStyle connectorLineStyle = 244;
  StrokeCap connectorStartCap = 245;
  StrokeCap connectorEndCap = 246;
  float shapeUserHeight = 247;
  InstanceOverrideStash[] overrideStash = 248;
  PrototypeStartingPoint prototypeStartingPoint = 249;
  InstanceOverrideStashV2[] overrideStashV2 = 250 [deprecated];
  InternalEnumForTest internalEnumForTest = 251;
  string originComponentKey = 252 [deprecated];
  ConnectorControlPoint[] connectorControlPoints = 253;
  DerivedImmutableFrameData derivedImmutableFrameData = 254;
  ConnectorTextMidpoint connectorTextMidpoint = 255;
  LibraryMoveInfo libraryMoveInfo = 256;
  InternalDataForTest internalDataForTest = 257;
  bool useAbsoluteBounds = 258 [deprecated];
  CodeBlockLanguage codeBlockLanguage = 259;
  FontVariation[] fontVariations = 260;
  bool detachOpticalSizeFromFontSize = 261;
  WidgetMetadata widgetMetadata = 262;
  WidgetEvent[] widgetEvents = 263;
  float listSpacing = 264;
  WidgetPropertyMenuItem[] widgetPropertyMenuItems = 265;
  ComponentPropDef[] componentPropDefs = 266;
  ComponentPropRef[] componentPropRefs = 267;
  ComponentPropAssignment[] componentPropAssignments = 268;
  StackPositioning stackPositioning = 269;
  EmbedData embedData = 270;
  bool stackReverseZIndex = 271;
  RichMediaData richMediaData = 272;
  MultiplayerMap widgetSyncedState = 273;
  uint widgetSyncCursor = 274 [deprecated];
  WidgetDerivedSubtreeCursor widgetDerivedSubtreeCursor = 275 [deprecated];
  WidgetPointer widgetCachedAncestor = 276;
  MultiplayerMap renderedSyncedState = 277;
  LinkPreviewData linkPreviewData = 278;
  uint textBidiVersion = 279;
  TextTruncation textTruncation = 280;
  LibraryMoveHistoryItem[] libraryMoveHistory = 281;
  bool shapeTruncates = 282;
  bool sectionContentsHidden = 283;
  bool simplifyInstancePanels = 284;
  WidgetInputBehavior widgetInputBehavior = 285;
  string widgetTooltip = 286;
  bool borderTopHidden = 287 [deprecated];
  bool borderBottomHidden = 288 [deprecated];
  bool borderLeftHidden = 289 [deprecated];
  bool borderRightHidden = 290 [deprecated];
  WidgetHoverStyle widgetHoverStyle = 291;
  bool hasHadRTLText = 292;
  bool isWidgetStickable = 293;
  bool bordersTakeSpace = 294;
  float borderTopWeight = 295;
  float borderBottomWeight = 296;
  float borderLeftWeight = 297;
  float borderRightWeight = 298;
  bool borderStrokeWeightsIndependent = 299;
  VideoPlayback videoPlayback = 300;
  StampData stampData = 301;
  HTMLTag htmlTag = 302;
  ARIARole ariaRole = 303;
  string accessibleLabel = 304;
  bool propsAreBubbled = 305;
  VariableData variableData = 306;
  VariableDataMap variableConsumptionMap = 307;
  VariableSetMode[] variableSetModes = 312;
  VariableSetID variableSetID = 313;
  VariableResolvedDataType variableResolvedType = 314;
  VariableDataValues variableDataValues = 315;
  VariableScope[] variableScopes = 353;
  DerivedTextData derivedTextData = 359;
  uint gridRowCount = 435;
  uint gridColumnCount = 436;
  float gridRowGap = 437;
  float gridColumnGap = 438;
  GridTrackSize[] gridColumnSizes = 474;
  GridTrackSize[] gridRowSizes = 475;
  StackWrap stackWrap = 476;
  float stackCounterSpacing = 477;
}

message VideoPlayback {
  bool autoplay = 1;
  bool mediaLoop = 2;
  bool muted = 3;
}

message WidgetHoverStyle {
  Paint[] fillPaints = 1;
  Paint[] strokePaints = 2;
  float opacity = 3;
  bool areFillPaintsSet = 4;
  bool areStrokePaintsSet = 5;
  bool isOpacitySet = 6;
}

message WidgetDerivedSubtreeCursor {
  uint sessionID = 1;
  uint counter = 2;
}

message MultiplayerMap {
  MultiplayerMapEntry[] entries = 1;
}

message MultiplayerMapEntry {
  string key = 1;
  string value = 2;
}

message ComponentPropRef {
  uint nodeField = 1;
  GUID defID = 2;
  string zombieFallbackName = 3;
  ComponentPropNodeField componentPropNodeField = 4;
  bool isDeleted = 5;
}

enum ComponentPropNodeField {
  VISIBLE = 0;
  TEXT_DATA = 1;
  OVERRIDDEN_SYMBOL_ID = 2;
  INHERIT_FILL_STYLE_ID = 3;
}

message ComponentPropAssignment {
  GUID defID = 1;
  ComponentPropValue value = 2;
}

message ComponentPropDef {
  GUID id = 1;
  string name = 2;
  ComponentPropValue initialValue = 3;
  string sortPosition = 4;
  GUID parentPropDefId = 5;
  ComponentPropType type = 6;
  bool isDeleted = 7;
  ComponentPropPreferredValues preferredValues = 8;
}

message ComponentPropValue {
  bool boolValue = 1;
  TextData textValue = 2;
  GUID guidValue = 3;
}

enum ComponentPropType {
  BOOL = 0;
  TEXT = 1;
  COLOR = 2;
  INSTANCE_SWAP = 3;
}

message ComponentPropPreferredValues {
  string[] stringValues = 1;
}

enum WidgetEvent {
  MOUSE_DOWN = 0;
  CLICK = 1;
  TEXT_EDIT_END = 2;
  ATTACHED_STICKABLES_CHANGED = 3;
  STUCK_STATUS_CHANGED = 4;
}

enum WidgetInputBehavior {
  WRAP = 0;
  TRUNCATE = 1;
  MULTILINE = 2;
}

message WidgetMetadata {
  string pluginID = 1;
  string pluginVersionID = 2;
  string widgetName = 3;
}

enum WidgetPropertyMenuItemType {
  ACTION = 0;
  SEPARATOR = 1;
  COLOR = 2;
  DROPDOWN = 3;
  COLOR_SELECTOR = 4;
  TOGGLE = 5;
  LINK = 6;
}

message WidgetPropertyMenuSelectorOption {
  string option = 1;
  string tooltip = 2;
}

message WidgetPropertyMenuItem {
  string propertyName = 1;
  string tooltip = 2;
  WidgetPropertyMenuItemType itemType = 3;
  string icon = 4;
  WidgetPropertyMenuSelectorOption[] options = 5;
  string selectedOption = 6;
  bool isToggled = 7;
  string href = 8;
}

enum CodeBlockLanguage {
  TYPESCRIPT = 0;
  CPP = 1;
  RUBY = 2;
  CSS = 3;
  JAVASCRIPT = 4;
  HTML = 5;
  JSON = 6;
  GRAPHQL = 7;
  PYTHON = 8;
  GO = 9;
  SQL = 10;
  SWIFT = 11;
  KOTLIN = 12;
  RUST = 13;
}

enum InternalEnumForTest {
  OLD = 1;
}

message InternalDataForTest {
  int testFieldA = 1;
}

message StateGroupPropertyValueOrder {
  string property = 1;
  string[] values = 2;
}

message TextListData {
  int listID = 1 [deprecated];
  BulletType bulletType = 2;
  int indentationLevel = 3;
  int lineNumber = 4 [deprecated];
}

message TextLineData {
  LineType lineType = 1;
  int indentationLevel = 2;
  Directionality directionality = 3;
  DirectionalityIntent directionalityIntent = 4;
}

enum BulletType {
  ORDERED = 0;
  UNORDERED = 1;
  INDENT = 2;
  NO_LIST = 3;
}

enum LineType {
  PLAIN = 0;
  ORDERED_LIST = 1;
  UNORDERED_LIST = 2;
}

enum Directionality {
  LTR = 0;
  RTL = 1;
}

enum DirectionalityIntent {
  IMPLICIT = 0;
  EXPLICIT = 1;
}

message PrototypeInteraction {
  GUID id = 1;
  PrototypeEvent event = 2;
  PrototypeAction[] actions = 3;
  bool isDeleted = 4;
}

message PrototypeEvent {
  InteractionType interactionType = 1;
  bool interactionMaintained = 2;
  float interactionDuration = 3;
  KeyTrigger keyTrigger = 4;
  string voiceEventPhrase = 5;
  float transitionTimeout = 6;
}

message PrototypeAction {
  GUID transitionNodeID = 1;
  TransitionType transitionType = 2;
  float transitionDuration = 3;
  EasingType easingType = 4;
  float transitionTimeout = 5 [deprecated];
  bool transitionShouldSmartAnimate = 6;
  ConnectionType connectionType = 7;
  string connectionURL = 8;
  Vector overlayRelativePosition = 9;
  NavigationType navigationType = 10;
  bool transitionPreserveScroll = 11;
  float[] easingFunction = 12;
  Vector extraScrollOffset = 13;
  GUID targetVariableID = 14;
}

message PrototypeStartingPoint {
  string name = 1;
  string description = 2;
  string position = 3;
}

enum TriggerDevice {
  KEYBOARD = 0;
  UNKNOWN_CONTROLLER = 1;
  XBOX_ONE = 2;
  PS4 = 3;
  SWITCH_PRO = 4;
}

message KeyTrigger {
  int[] keyCodes = 1;
  TriggerDevice triggerDevice = 2;
}

message Hyperlink {
  string url = 1;
  GUID guid = 2;
}

message EmbedData {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailUrl = 4;
  float width = 5;
  float height = 6;
  string embedType = 7;
  string thumbnailImageHash = 8;
  string faviconImageHash = 9;
  string provider = 10;
  string originalText = 11;
  string description = 12;
}

message StampData {
  string userId = 1;
}

message LinkPreviewData {
  string url = 1;
  string title = 2;
  string provider = 3;
  string description = 4;
  string thumbnailImageHash = 5;
  string faviconImageHash = 6;
  float thumbnailImageWidth = 7;
  float thumbnailImageHeight = 8;
}

message Viewport {
  Rect canvasSpaceBounds = 1;
  bool pixelPreview = 2;
  float pixelDensity = 3;
  GUID canvasGuid = 4;
}

message Mouse {
  MouseCursor cursor = 1;
  Vector canvasSpaceLocation = 2;
  Rect canvasSpaceSelectionBox = 3;
  GUID canvasGuid = 4;
}

struct Click {
  uint id;
  Vector point;
}

struct ScrollPosition {
  GUID node;
  Vector scrollOffset;
}

struct TriggeredOverlay {
  GUID overlayGuid;
  GUID hotspotGuid;
  GUID swapGuid;
}

message TriggeredOverlayData {
  GUID overlayGuid = 1;
  GUID hotspotGuid = 2;
  GUID swapGuid = 3;
  GUID prototypeInteractionGuid = 4;
  GUIDPath hotspotBlueprintId = 5;
}

message PresentedState {
  GUID baseScreenID = 1;
  TriggeredOverlayData[] overlays = 2;
}

enum TransitionDirection {
  FORWARD = 0;
  REVERSE = 1;
}

message TopLevelPlaybackChange {
  PresentedState oldState = 1;
  PresentedState newState = 2;
  GUIDPath hotspotBlueprintID = 3;
  GUID interactionID = 4;
  bool isHotspotInNewPresentedState = 5;
  TransitionDirection direction = 6;
  GUIDPath instanceStablePath = 7;
}

message InstanceStateChange {
  GUID stateID = 1;
  GUID interactionID = 2;
  GUIDPath hotspotStablePath = 3;
  GUIDPath instanceStablePath = 4;
  PlaybackChangePhase phase = 5;
}

enum PlaybackChangePhase {
  INITIATED = 0;
  ABORTED = 1;
  COMMITTED = 2;
}

message PlaybackChangeKeyframe {
  PlaybackChangePhase phase = 1;
  float progress = 2;
  float timestamp = 3;
}

message StateMapping {
  GUIDPath stablePath = 1;
  TopLevelPlaybackChange lastTopLevelChange = 2;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 3;
  float timestamp = 4;
}

message ScrollMapping {
  GUIDPath blueprintID = 1;
  uint overlayIndex = 2;
  Vector scrollOffset = 3;
}

message PlaybackUpdate {
  TopLevelPlaybackChange lastTopLevelChange = 1;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 2;
  ScrollMapping[] scrollMappings = 3;
  float timestamp = 4;
  Vector pointerLocation = 5;
  bool isTopLevelFrameChange = 6;
  StateMapping[] stateMappings = 7;
}

message ChatMessage {
  string text = 1;
  string previousText = 2;
}

message VoiceMetadata {
  string connectedCallId = 1;
}

message UserChange {
  uint sessionID = 1;
  bool connected = 2;
  string name = 3;
  Color color = 4;
  string imageURL = 5;
  Viewport viewport = 6;
  Mouse mouse = 7;
  GUID[] selection = 8;
  uint[] observing = 9;
  string deviceName = 10;
  Click[] recentClicks = 11;
  ScrollPosition[] scrollPositions = 12;
  TriggeredOverlay[] triggeredOverlays = 13 [deprecated];
  string userID = 14;
  GUID lastTriggeredHotspot = 15;
  GUID lastTriggeredPrototypeInteractionID = 16;
  TriggeredOverlayData[] triggeredOverlaysData = 17;
  PlaybackUpdate[] playbackUpdates = 18 [deprecated];
  ChatMessage chatMessage = 19;
  VoiceMetadata voiceMetadata = 20;
  bool canWrite = 21;
  bool highFiveStatus = 22;
  InstanceStateChange[] instanceStateChanges = 23;
}

message SceneGraphQuery {
  GUID startingNode = 1;
  uint depth = 2;
}

message NodeChangesMetadata {
  uint blobsFieldOffset = 1;
}

message CursorReaction {
  string imageUrl = 1;
}

message TimerInfo {
  bool isPaused = 1;
  uint timeRemainingMs = 2;
  uint totalTimeMs = 3;
  uint timerID = 4;
  string setBy = 5;
}

message PresenterInfo {
  uint sessionID = 1;
}

message ClientBroadcast {
  uint sessionID = 1;
  CursorReaction cursorReaction = 2;
  TimerInfo timer = 3;
  PresenterInfo presenter = 4;
}

message Message {
  MessageType type = 1;
  uint sessionID = 2;
  uint ackID = 3;
  NodeChange[] nodeChanges = 4;
  UserChange[] userChanges = 5;
  Blob[] blobs = 6;
  string signalName = 7;
  Access access = 8;
  string styleSetName = 9;
  StyleSetType styleSetType = 10;
  StyleSetContentType styleSetContentType = 11;
  int pasteID = 12;
  Vector pasteOffset = 13;
  string pasteFileKey = 14;
  string signalPayload = 15;
  SceneGraphQuery[] sceneGraphQueries = 16;
  NodeChangesMetadata nodeChangesMetadata = 17 [deprecated];
  uint fileVersion = 18;
  bool pasteIsPartiallyOutsideEnclosingFrame = 19;
  GUID pastePageId = 20;
  bool isCut = 21;
  Message[] localUndoStack = 22;
  Message[] localRedoStack = 23;
  ClientBroadcast[] broadcasts = 24;
  uint reconnectSequenceNumber = 25;
  string pasteBranchSourceFileKey = 26;
  EditorType pasteEditorType = 27;
  uint reserved28 = 28;
  uint64 timestamp = 38;
}

message DiffChunk {
  uint[] nodeChanges = 1;
  NodePhase phase = 2 [deprecated];
  NodeChange displayNode = 3;
  GUID canvasId = 4;
  string canvasName = 5;
  bool canvasIsInternal = 6;
  uint[] chunksAffectingThisChunk = 7;
  NodeChange[] basisParentHierarchy = 8;
  NodeChange[] parentHierarchy = 9;
}

message DiffPayload {
  NodeChange[] nodeChanges = 1;
  Blob[] blobs = 2;
  DiffChunk[] diffChunks = 3;
  NodeChange[] diffBasis = 4;
}

enum RichMediaType {
  ANIMATED_IMAGE = 0;
}

message RichMediaData {
  string mediaHash = 1;
  RichMediaType richMediaType = 2;
}

enum VariableDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  ALIAS = 3;
  COLOR = 4;
}

enum VariableResolvedDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  COLOR = 4;
}

message VariableID {
  GUID guid = 1;
}

message VariableSetID {
  GUID guid = 1;
}

message VariableAnyValue {
  bool boolValue = 1;
  string textValue = 2;
  float floatValue = 3;
  VariableID alias = 4;
  Color colorValue = 5;
}

message VariableData {
  VariableAnyValue value = 1;
  VariableDataType dataType = 2;
  VariableResolvedDataType resolvedDataType = 3;
}

message VariableSetMode {
  GUID id = 1;
  string name = 2;
  string sortPosition = 3;
}

message VariableDataValuesEntry {
  GUID modeID = 1;
  VariableData variableData = 2;
}

message VariableDataValues {
  VariableDataValuesEntry[] entries = 1;
}

enum VariableScope {
  ALL_SCOPES = 0;
  TEXT_CONTENT = 1;
  CORNER_RADIUS = 2;
  WIDTH_HEIGHT = 3;
  GAP = 4;
  ALL_FILLS = 5;
  FRAME_FILL = 6;
  SHAPE_FILL = 7;
  TEXT_FILL = 8;
  STROKE = 9;
  STROKE_FLOAT = 10;
  EFFECT_FLOAT = 11;
  EFFECT_COLOR = 12;
  OPACITY = 13;
  FONT_FAMILY = 15;
  FONT_SIZE = 16;
  LINE_HEIGHT = 17;
  LETTER_SPACING = 18;
}

enum VariableField {
  MISSING = 0;
  CORNER_RADIUS = 1;
  STROKE_WEIGHT = 4;
  STACK_SPACING = 5;
  STACK_PADDING_LEFT = 6;
  STACK_PADDING_TOP = 7;
  STACK_PADDING_RIGHT = 8;
  STACK_PADDING_BOTTOM = 9;
  VISIBLE = 10;
  WIDTH = 12;
  HEIGHT = 13;
  RECTANGLE_TOP_LEFT_CORNER_RADIUS = 14;
  RECTANGLE_TOP_RIGHT_CORNER_RADIUS = 15;
  RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS = 16;
  RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS = 17;
  OPACITY = 31;
  FONT_SIZE = 32;
  LETTER_SPACING = 34;
  LINE_HEIGHT = 36;
  STACK_COUNTER_SPACING = 23;
}

message VariableDataMapEntry {
  uint nodeField = 1;
  VariableData variableData = 2;
  VariableField variableField = 3;
}

message VariableDataMap {
  VariableDataMapEntry[] entries = 1;
}

enum HTMLTag {
  AUTO = 0;
  ARTICLE = 1;
  SECTION = 2;
  NAV = 3;
  ASIDE = 4;
  H1 = 5;
  H2 = 6;
  H3 = 7;
  H4 = 8;
  H5 = 9;
  H6 = 10;
  HGROUP = 11;
  HEADER = 12;
  FOOTER = 13;
  ADDRESS = 14;
  P = 15;
  HR = 16;
  PRE = 17;
  BLOCKQUOTE = 18;
  OL = 19;
  UL = 20;
  MENU = 21;
  LI = 22;
  DL = 23;
  DT = 24;
  DD = 25;
  FIGURE = 26;
  FIGCAPTION = 27;
  MAIN = 28;
  DIV = 29;
  A = 30;
  EM = 31;
  STRONG = 32;
  SMALL = 33;
  S = 34;
  CITE = 35;
  Q = 36;
  DFN = 37;
  ABBR = 38;
  RUBY = 39;
  RT = 40;
  RP = 41;
  DATA = 42;
  TIME = 43;
  CODE = 44;
  VAR = 45;
  SAMP = 46;
  KBD = 47;
  SUB = 48;
  SUP = 49;
  I = 50;
  B = 51;
  U = 52;
  MARK = 53;
  BDI = 54;
  BDO = 55;
  SPAN = 56;
  BR = 57;
  WBR = 58;
  PICTURE = 59;
  SOURCE = 60;
  IMG = 61;
  FORM = 62;
  LABEL = 63;
  INPUT = 64;
  BUTTON = 65;
  SELECT = 66;
  DATALIST = 67;
  OPTGROUP = 68;
  OPTION = 69;
  TEXTAREA = 70;
  OUTPUT = 71;
  PROGRESS = 72;
  METER = 73;
  FIELDSET = 74;
  LEGEND = 75;
}

enum ARIARole {
  AUTO = 0;
  BUTTON = 1;
  CHECKBOX = 2;
  GRIDCELL = 3;
  LINK = 4;
  MENUITEM = 5;
  MENUITEMCHECKBOX = 6;
  MENUITEMRADIO = 7;
  OPTION = 8;
  PROGRESSBAR = 9;
  RADIO = 10;
  SCROLLBAR = 11;
  SEARCHBOX = 12;
  SEPARATOR = 13;
  SLIDER = 14;
  SPINBUTTON = 15;
  SWITCH = 16;
  TAB = 17;
  TABPANEL = 18;
  TEXTBOX = 19;
  TREEITEM = 20;
  COMBOBOX = 21;
  GRID = 22;
  LISTBOX = 23;
  MENU = 24;
  MENUBAR = 25;
  RADIOGROUP = 26;
  TABLIST = 27;
  TREE = 28;
  TREEGRID = 29;
  APPLICATION = 30;
  ARTICLE = 31;
  BLOCKQUOTE = 32;
  CAPTION = 33;
  CELL = 34;
  COLUMNHEADER = 35;
  DEFINITION = 36;
  DELETION = 37;
  DIRECTORY = 38;
  DOCUMENT = 39;
  EMPHASIS = 40;
  FEED = 41;
  FIGURE = 42;
  GENERIC = 43;
  GROUP = 44;
  HEADING = 45;
  IMG = 46;
  INSERTION = 47;
  LIST = 48;
  LISTITEM = 49;
  MATH = 50;
  METER = 51;
  NONE = 52;
  NOTE = 53;
  PARAGRAPH = 54;
  PRESENTATION = 55;
  ROW = 56;
  ROWGROUP = 57;
  ROWHEADER = 58;
  STRONG = 59;
  SUBSCRIPT = 60;
  SUPERSCRIPT = 61;
  TABLE = 62;
  TERM = 63;
  TIME = 64;
  TOOLBAR = 65;
  TOOLTIP = 66;
  BANNER = 67;
  COMPLEMENTARY = 68;
  CONTENTINFO = 69;
  FORM = 70;
  MAIN = 71;
  NAVIGATION = 72;
  REGION = 73;
  SEARCH = 74;
  ALERT = 75;
  LOG = 76;
  MARQUEE = 77;
  STATUS = 78;
  TIMER = 79;
  ALERTDIALOG = 80;
  DIALOG = 81;
}
`),Pd=null;async function Fd(){Pd||=od(Nd)}function Id(){if(!Pd)throw Error(`Codec not initialized`);return Pd}function Ld(){return ud(Nd)}function Rd(e,t,n,r,i,a,o,s,c){let l=1-c,u=l*l,d=c*c,f=u*l,p=3*u*c,m=3*l*d,h=d*c;return{x:f*e+p*n+m*i+h*o,y:f*t+p*r+m*a+h*s}}function zd(e,t,n,r,i){let a=1-i,o=a*e.x+i*t.x,s=a*e.y+i*t.y,c=a*t.x+i*n.x,l=a*t.y+i*n.y,u=a*n.x+i*r.x,d=a*n.y+i*r.y,f=a*o+i*c,p=a*s+i*l,m=a*c+i*u,h=a*l+i*d,g=a*f+i*m,_=a*p+i*h;return{left:{p0:{x:e.x,y:e.y},cp1:{x:o,y:s},cp2:{x:f,y:p},p3:{x:g,y:_}},right:{p0:{x:g,y:_},cp1:{x:m,y:h},cp2:{x:u,y:d},p3:{x:r.x,y:r.y}}}}function Bd(e,t){let n=e.segments[t],r=e.vertices[n.start],i=e.vertices[n.end];return{p0:{x:r.x,y:r.y},cp1:{x:r.x+n.tangentStart.x,y:r.y+n.tangentStart.y},cp2:{x:i.x+n.tangentEnd.x,y:i.y+n.tangentEnd.y},p3:{x:i.x,y:i.y}}}function Vd(e){return e.tangentStart.x===0&&e.tangentStart.y===0&&e.tangentEnd.x===0&&e.tangentEnd.y===0}function Hd(e,t,n,r){let i=-e+3*t-3*n+r,a=2*(e-2*t+n),o=-e+t,s=[],c=1e-12;if(Math.abs(i)<c){if(Math.abs(a)>c){let e=-o/a;e>0&&e<1&&s.push(e)}}else{let e=a*a-4*i*o;if(e>=0){let t=Math.sqrt(e),n=(-a+t)/(2*i),r=(-a-t)/(2*i);n>0&&n<1&&s.push(n),r>0&&r<1&&Math.abs(r-n)>c&&s.push(r)}}return s}function Ud(e){let{vertices:t,segments:n}=e;if(t.length===0)return{x:0,y:0,width:0,height:0};let r=1/0,i=1/0,a=-1/0,o=-1/0,s=(e,t)=>{e<r&&(r=e),t<i&&(i=t),e>a&&(a=e),t>o&&(o=t)};for(let e of t)s(e.x,e.y);for(let t=0;t<n.length;t++){let{p0:n,cp1:r,cp2:i,p3:a}=Bd(e,t);for(let e of Hd(n.x,r.x,i.x,a.x)){let t=Rd(n.x,n.y,r.x,r.y,i.x,i.y,a.x,a.y,e);s(t.x,t.y)}for(let e of Hd(n.y,r.y,i.y,a.y)){let t=Rd(n.x,n.y,r.x,r.y,i.x,i.y,a.x,a.y,e);s(t.x,t.y)}}return{x:r,y:i,width:a-r,height:o-i}}function Wd(e,t,n,r,i,a,o=64){let s=0,c=1/0;for(let l=0;l<=o;l++){let u=l/o,d=Rd(n.x,n.y,r.x,r.y,i.x,i.y,a.x,a.y,u),f=d.x-e,p=d.y-t,m=f*f+p*p;m<c&&(c=m,s=u)}let l=Math.max(0,s-1/o),u=Math.min(1,s+1/o);for(let o=0;o<5;o++){let o=(u-l)/4,d=l,f=1/0;for(let s=0;s<=4;s++){let c=l+o*s,u=Rd(n.x,n.y,r.x,r.y,i.x,i.y,a.x,a.y,c),p=u.x-e,m=u.y-t,h=p*p+m*m;h<f&&(f=h,d=c)}s=d,c=f,l=Math.max(0,s-o),u=Math.min(1,s+o)}let d=Rd(n.x,n.y,r.x,r.y,i.x,i.y,a.x,a.y,s);return{t:s,x:d.x,y:d.y,distance:Math.sqrt(c)}}function Gd(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a,s;s=o<1e-12?0:Math.max(0,Math.min(1,((e-n.x)*i+(t-n.y)*a)/o));let c=n.x+s*i,l=n.y+s*a,u=c-e,d=l-t;return{t:s,x:c,y:l,distance:Math.sqrt(u*u+d*d)}}function Kd(e,t,n,r){let i=null;for(let a=0;a<n.segments.length;a++){let o=n.segments[a],s;if(Vd(o)){let r=n.vertices[o.start],i=n.vertices[o.end];s=Gd(e,t,r,i)}else{let{p0:r,cp1:i,cp2:o,p3:c}=Bd(n,a);s=Wd(e,t,r,i,o,c)}s.distance<=r&&(!i||s.distance<i.distance)&&(i={...s,segmentIndex:a})}return i}function qd(e,t,n){let r=e.segments[t],i=e.vertices[r.start],a=e.vertices[r.end],o=e.vertices.length,s=[...e.vertices],c=[...e.segments];if(Vd(r)){let l=i.x+n*(a.x-i.x),u=i.y+n*(a.y-i.y);s.push({x:l,y:u,handleMirroring:`NONE`});let d={start:r.start,end:o,tangentStart:{x:0,y:0},tangentEnd:{x:0,y:0}},f={start:o,end:r.end,tangentStart:{x:0,y:0},tangentEnd:{x:0,y:0}},p=c.length;return c[t]=d,c.push(f),{network:{vertices:s,segments:c,regions:tf(e.regions,t,[t,p],e.segments)},newVertexIndex:o}}let{p0:l,cp1:u,cp2:d,p3:f}=Bd(e,t),{left:p,right:m}=zd(l,u,d,f,n);s.push({x:p.p3.x,y:p.p3.y,handleMirroring:`ANGLE_AND_LENGTH`});let h={start:r.start,end:o,tangentStart:{x:p.cp1.x-i.x,y:p.cp1.y-i.y},tangentEnd:{x:p.cp2.x-p.p3.x,y:p.cp2.y-p.p3.y}},g={start:o,end:r.end,tangentStart:{x:m.cp1.x-p.p3.x,y:m.cp1.y-p.p3.y},tangentEnd:{x:m.cp2.x-a.x,y:m.cp2.y-a.y}},_=c.length;return c[t]=h,c.push(g),{network:{vertices:s,segments:c,regions:tf(e.regions,t,[t,_],e.segments)},newVertexIndex:o}}function Jd(e,t,n,r,i){let a=t[n[0]],o=t[n[1]],s=a.start===r?a.end:a.start,c=o.start===r?o.end:o.start,l=a.start===r?{x:a.tangentEnd.x,y:a.tangentEnd.y}:{x:a.tangentStart.x,y:a.tangentStart.y},u=o.start===r?{x:o.tangentEnd.x,y:o.tangentEnd.y}:{x:o.tangentStart.x,y:o.tangentStart.y},d=e[s],f=e[r],p=e[c],m=Math.hypot(f.x-d.x,f.y-d.y),h=m+Math.hypot(p.x-f.x,p.y-f.y),g=h>1e-6?m/h:.5,_=1-g,v=_>1e-6?1/_:1,y=g>1e-6?1/g:1,b={x:l.x*v,y:l.y*v},x={x:u.x*y,y:u.y*y},S=Rd(d.x,d.y,d.x+b.x,d.y+b.y,p.x+x.x,p.y+x.y,p.x,p.y,g),C=Math.hypot(S.x-f.x,S.y-f.y)<h*.05?{tangentStart:b,tangentEnd:x}:Yd(d,f,p,l,u,_,g);return{start:i(s),end:i(c),tangentStart:C.tangentStart,tangentEnd:C.tangentEnd}}function Yd(e,t,n,r,i,a,o){let s=3*a*a*o,c=3*a*o*o,l={x:t.x-(a*a*a+s)*e.x-(o*o*o+c)*n.x,y:t.y-(a*a*a+s)*e.y-(o*o*o+c)*n.y},u=s*r.x*c*i.y-s*r.y*c*i.x;if(Math.abs(u)>1e-9){let e=(l.x*c*i.y-l.y*c*i.x)/u,t=(s*r.x*l.y-s*r.y*l.x)/u;return{tangentStart:{x:e*r.x,y:e*r.y},tangentEnd:{x:t*i.x,y:t*i.y}}}let d={x:t.x-e.x,y:t.y-e.y},f={x:t.x-n.x,y:t.y-n.y},p={x:s*d.x+c*f.x,y:s*d.y+c*f.y},m=1;return Math.abs(p.x)>Math.abs(p.y)?p.x!==0&&(m=l.x/p.x):p.y!==0&&(m=l.y/p.y),{tangentStart:{x:m*d.x,y:m*d.y},tangentEnd:{x:m*f.x,y:m*f.y}}}function Xd(e,t,n,r){let i=[],a=new Map,o=-1;for(let s=0;s<e.length;s++){if(!n.has(s)){let n=e[s];a.set(s,i.length),i.push({start:t(n.start),end:t(n.end),tangentStart:{...n.tangentStart},tangentEnd:{...n.tangentEnd}});continue}if(!r){a.set(s,null);continue}o===-1&&(o=i.length,i.push(r)),a.set(s,o)}return{segments:i,indexMap:a}}function Zd(e,t){let{vertices:n,segments:r,regions:i}=e,a=[];for(let e=0;e<r.length;e++)(r[e].start===t||r[e].end===t)&&a.push(e);if(n.length<=1)return null;let o=n.filter((e,n)=>n!==t),s=e=>e>t?e-1:e;if(a.length===2){let e=Jd(n,r,a,t,s),c=Xd(r,s,new Set(a),e),l=ef(i,c.indexMap);return{vertices:o,segments:c.segments,regions:l}}let c=Xd(r,s,new Set(a)),l=ef(i,c.indexMap);return{vertices:o,segments:c.segments,regions:l}}function Qd(e,t){let{vertices:n,segments:r}=e;if(n.length<=1)return null;let i=new Set;for(let e=0;e<r.length;e++)(r[e].start===t||r[e].end===t)&&i.add(e);let a=n.filter((e,n)=>n!==t),o=e=>e>t?e-1:e,s=[];for(let e=0;e<r.length;e++)i.has(e)||s.push({...r[e],start:o(r[e].start),end:o(r[e].end)});return{vertices:a,segments:s,regions:[]}}function $d(e,t){let{vertices:n,segments:r}=e,i=[],a=[];for(let e=0;e<r.length;e++){let n=r[e];n.end===t?i.push(e):n.start===t&&a.push(e)}if(i.length===0||a.length===0)return e;let o=n.length,s=[...n,{...n[t]}],c=r.map((e,t)=>a.includes(t)?{...e,start:o}:{...e});for(let e of i)c[e]={...c[e],tangentEnd:{x:0,y:0}};for(let e of a)c[e]={...c[e],tangentStart:{x:0,y:0}};return{vertices:s,segments:c,regions:[]}}function ef(e,t){let n=[];for(let r of e){let e=[];for(let n of r.loops){let r=[];for(let e of n){let n=t.get(e);n!=null&&(r.length>0&&r[r.length-1]===n||r.push(n))}r.length>1&&r[0]===r[r.length-1]&&r.pop(),r.length>=2&&e.push(r)}e.length>0&&n.push({...r,loops:e})}return n}function tf(e,t,n,r){return e.map(e=>({...e,loops:e.loops.map(e=>{let i=[];for(let a=0;a<e.length;a++){if(e[a]!==t){i.push(e[a]);continue}if(!r||n.length<2){i.push(...n);continue}let o=r[t],s=r[e[(a+1)%e.length]];o.end===s.start||o.end===s.end?i.push(...n):i.push(...[...n].reverse())}return i})}))}function nf(e,t,n){switch(t){case`NONE`:return null;case`ANGLE_AND_LENGTH`:return{x:-e.x,y:-e.y};case`ANGLE`:{let t=n??Math.hypot(e.x,e.y),r=Math.hypot(e.x,e.y);if(r<1e-9)return{x:0,y:0};let i=t/r;return{x:-e.x*i,y:-e.y*i}}}return null}function rf(e,t,n){for(let r=0;r<e.segments.length;r++){if(r===n)continue;let i=e.segments[r];if(i.start===t)return{segmentIndex:r,tangentField:`tangentStart`};if(i.end===t)return{segmentIndex:r,tangentField:`tangentEnd`}}return null}function af(e,t){let n=[];for(let r=0;r<e.segments.length;r++){let i=e.segments[r];i.start===t&&n.push({segmentIndex:r,tangentField:`tangentStart`,neighborIndex:i.end}),i.end===t&&n.push({segmentIndex:r,tangentField:`tangentEnd`,neighborIndex:i.start})}return n}function of(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=new Map;if(t)for(let e of t)s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e);c.push({x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`})}let l=[];for(let e=0;e<a;e++){r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let u=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0);r+=4;let t=e===0?`EVENODD`:`NONZERO`,i=n.getUint32(r,!0);r+=4;let a=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;a.push(t)}u.push({windingRule:t,loops:a})}return{vertices:c,segments:l,regions:u}}function sf(e){let t=new Map,n=[],r=1;for(let i of e.vertices){let e=i.handleMirroring??`NONE`;e!==`NONE`&&(t.has(e)||(t.set(e,r),n.push({styleID:r,handleMirroring:e}),r++))}return{table:n,mirroringToId:t}}function cf(e,t){let{vertices:n,segments:r,regions:i}=e,a=0;for(let e of i){a+=8;for(let t of e.loops)a+=4+t.length*4}let o=12+n.length*12+r.length*28+a,s=new ArrayBuffer(o),c=new DataView(s),l=0;c.setUint32(l,n.length,!0),l+=4,c.setUint32(l,r.length,!0),l+=4,c.setUint32(l,i.length,!0),l+=4;for(let e of n){let n=e.handleMirroring??`NONE`,r=n!==`NONE`&&t?.get(n)||0;c.setUint32(l,r,!0),l+=4,c.setFloat32(l,e.x,!0),l+=4,c.setFloat32(l,e.y,!0),l+=4}for(let e of r)c.setUint32(l,0,!0),l+=4,c.setUint32(l,e.start,!0),l+=4,c.setFloat32(l,e.tangentStart.x,!0),l+=4,c.setFloat32(l,e.tangentStart.y,!0),l+=4,c.setUint32(l,e.end,!0),l+=4,c.setFloat32(l,e.tangentEnd.x,!0),l+=4,c.setFloat32(l,e.tangentEnd.y,!0),l+=4;for(let e of i){c.setUint32(l,e.windingRule===`EVENODD`?0:1,!0),l+=4,c.setUint32(l,e.loops.length,!0),l+=4;for(let t of e.loops){c.setUint32(l,t.length,!0),l+=4;for(let e of t)c.setUint32(l,e,!0),l+=4}}return new Uint8Array(s)}function lf(e,t){let{vertices:n,segments:r,regions:i}=t;if(i.length>0){let t=[];for(let a of i){let i=new e.Path;for(let e of a.loops)uf(i,e,r,n);i.setFillType(a.windingRule===`EVENODD`?e.FillType.EvenOdd:e.FillType.Winding),t.push(i)}return t}let a=new e.Path,o=new Set,s=pf(r,n.length);for(let e of s){if(e.length===0)continue;let t=ff(e,r);a.moveTo(n[t].x,n[t].y);for(let i of e){o.add(i);let e=r[i],s=e.start===t;df(a,e,n,s),t=s?e.end:e.start}}for(let e=0;e<r.length;e++){if(o.has(e))continue;let t=r[e];a.moveTo(n[t.start].x,n[t.start].y),df(a,t,n,!0)}return[a]}function uf(e,t,n,r){if(t.length===0)return;let i=n[t[0]],a;if(t.length===1)a=i.start;else{let e=n[t[1]];a=i.end===e.start||i.end===e.end?i.start:i.end}e.moveTo(r[a].x,r[a].y);for(let i of t){let t=n[i],o=t.start===a;df(e,t,r,o),a=o?t.end:t.start}e.close()}function df(e,t,n,r){let i=r?n[t.start]:n[t.end],a=r?n[t.end]:n[t.start],o=t.tangentStart,s=t.tangentEnd;o.x===0&&o.y===0&&s.x===0&&s.y===0?e.lineTo(a.x,a.y):r?e.cubicTo(i.x+o.x,i.y+o.y,a.x+s.x,a.y+s.y,a.x,a.y):e.cubicTo(i.x+s.x,i.y+s.y,a.x+o.x,a.y+o.y,a.x,a.y)}function ff(e,t){if(e.length<2)return t[e[0]].start;let n=t[e[0]],r=t[e[1]];return n.start===r.start||n.start===r.end?n.end:n.start}function pf(e,t){if(e.length===0)return[];let n=new Map;for(let t=0;t<e.length;t++){let r=e[t];n.has(r.start)||n.set(r.start,[]),n.has(r.end)||n.set(r.end,[]),n.get(r.start)?.push(t),n.get(r.end)?.push(t)}let r=new Set,i=[],a=[...n.entries()].filter(([,e])=>e.length===1).map(([e])=>e),o=a.length>0?a:[e[0].start];for(let t of o){let a=t,o=[];for(;;){let t=n.get(a);if(!t)break;let i=t.find(e=>!r.has(e));if(i===void 0)break;r.add(i),o.push(i);let s=e[i];a=s.start===a?s.end:s.start}o.length>0&&i.push(o)}return i}function mf(e){return Ud(e)}var hf=0,gf=1,_f=2,vf=4;function yf(e,t,n){let r=new e.Path;if(!(t.buffer instanceof ArrayBuffer))return r;let i=new DataView(t.buffer,t.byteOffset,t.byteLength),a=0;for(;a<t.length;)switch(t[a++]){case hf:r.close();break;case gf:{let e=i.getFloat32(a,!0),t=i.getFloat32(a+4,!0);a+=8,r.moveTo(e,t);break}case _f:{let e=i.getFloat32(a,!0),t=i.getFloat32(a+4,!0);a+=8,r.lineTo(e,t);break}case vf:{let e=i.getFloat32(a,!0),t=i.getFloat32(a+4,!0),n=i.getFloat32(a+8,!0),o=i.getFloat32(a+12,!0),s=i.getFloat32(a+16,!0),c=i.getFloat32(a+20,!0);a+=24,r.cubicTo(e,t,n,o,s,c);break}default:return r}return r.setFillType(n===`EVENODD`?e.FillType.EvenOdd:e.FillType.Winding),r}var bf=`open-pencil`,xf=`textDirection`,Sf=`layoutDirection`;function Z(e){return`${e.sessionID}:${e.localID}`}function Cf(e){let[t,n]=e.split(`:`);return{sessionID:parseInt(t,10),localID:parseInt(n,10)}}var wf={cornerRadius:`CORNER_RADIUS`,topLeftRadius:`RECTANGLE_TOP_LEFT_CORNER_RADIUS`,topRightRadius:`RECTANGLE_TOP_RIGHT_CORNER_RADIUS`,bottomLeftRadius:`RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS`,bottomRightRadius:`RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS`,strokeWeight:`STROKE_WEIGHT`,itemSpacing:`STACK_SPACING`,paddingLeft:`STACK_PADDING_LEFT`,paddingTop:`STACK_PADDING_TOP`,paddingRight:`STACK_PADDING_RIGHT`,paddingBottom:`STACK_PADDING_BOTTOM`,counterAxisSpacing:`STACK_COUNTER_SPACING`,visible:`VISIBLE`,opacity:`OPACITY`,width:`WIDTH`,height:`HEIGHT`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`},Tf=Object.fromEntries(Object.entries(wf).map(([e,t])=>[t,e])),Ef=Ae;function Df(e){return Object.keys(e).sort((e,t)=>Number(e)-Number(t)).map(t=>e[Number(t)]).map(e=>e.toString(16).padStart(2,`0`)).join(``)}function Of(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}var kf=null;function Af(e){kf=e}function jf(e){let t=e.colorVar?.value?.alias;if(!(!t||!kf)&&t.guid)return kf(t.guid)??void 0}function Mf(e){return e?e.map(e=>{let t={type:e.type,color:Ef(jf(e)??e.color),opacity:e.opacity??1,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`};if(e.type.startsWith(`GRADIENT`)&&e.stops&&(t.gradientStops=e.stops.map(e=>({color:Ef(e.color),position:e.position})),e.transform&&(t.gradientTransform=Of(e.transform))),e.type===`IMAGE`){if(e.image&&typeof e.image==`object`){let n=e.image;typeof n.hash==`object`?t.imageHash=Df(n.hash):typeof n.hash==`string`&&(t.imageHash=n.hash)}t.imageScaleMode=e.imageScaleMode??`FILL`,e.transform&&(t.imageTransform=Of(e.transform))}return t}):[]}function Nf(e,t,n,r,i,a){if(!e)return[];let o=`CENTER`;return n===`INSIDE`?o=`INSIDE`:n===`OUTSIDE`&&(o=`OUTSIDE`),e.map(e=>({color:Ef(jf(e)??e.color),weight:t??1,opacity:e.opacity??1,visible:e.visible??!0,align:o,cap:r??`NONE`,join:i??`MITER`,dashPattern:a??[]}))}function Pf(e){return e?e.map(e=>({type:e.type,color:Ef(e.color),offset:e.offset??{x:0,y:0},radius:e.radius??0,spread:e.spread??0,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`})):[]}var Ff={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`VECTOR`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`};function If(e){return e?Ff[e]??`RECTANGLE`:`RECTANGLE`}function Lf(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function Rf(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;case`FILL`:return`FILL`;default:return`FIXED`}}function zf(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:return`SPACE_BETWEEN`;default:return`MIN`}}function Bf(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function Vf(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function Hf(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function Uf(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}function Wf(e,t){return e?e.units===`PIXELS`?e.value:e.units===`PERCENT`?e.value/100*(t??14):e.units===`RAW`?e.value*(t??14):null:null}function Gf(e,t){return e?e.units===`PIXELS`?e.value:e.units===`PERCENT`?e.value/100*(t??14):e.value:0}function Kf(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function qf(e,t){let n={};if(e.fontName&&(n.fontFamily=e.fontName.family,n.fontWeight=Je(e.fontName.style),n.italic=e.fontName.style.toLowerCase().includes(`italic`)),e.fontSize!==void 0&&(n.fontSize=e.fontSize),e.letterSpacing&&(n.letterSpacing=Gf(e.letterSpacing,e.fontSize??t)),e.lineHeight){let r=Wf(e.lineHeight,e.fontSize??t);r!=null&&(n.lineHeight=r)}let r=e.textDecoration;if(r&&(n.textDecoration=Uf(r)),e.fillPaints){let t=Mf(e.fillPaints);t.length>0&&(n.fills=t)}return n}function Jf(e,t){let n=new Map;for(let r of e){let e=r.styleID;if(e===void 0)continue;let i=qf(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function Yf(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){if(r!==0){let e=t.get(r);e&&n.push({start:i,length:a-i,style:e})}a<e.length&&(r=e[a],i=a)}return n}function Xf(e){let t=e.textData;if(!t?.characterStyleIDs||!t.styleOverrideTable)return[];let n=t.characterStyleIDs;if(n.length===0||t.styleOverrideTable.length===0)return[];let r=Jf(t.styleOverrideTable,e.fontSize);return r.size===0?[]:Yf(n,r)}function Zf(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=of(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0;if(a&&o>0&&s>0&&(a.x!==o||a.y!==s)){let e=o/a.x,t=s/a.y;for(let n of i.vertices)n.x*=e,n.y*=t;for(let n of i.segments)n.tangentStart={x:n.tangentStart.x*e,y:n.tangentStart.y*t},n.tangentEnd={x:n.tangentEnd.x*e,y:n.tangentEnd.y*t}}return i}catch{return null}}function Qf(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:r.windingRule===`EVENODD`?`EVENODD`:`NONZERO`,commandsBlob:e})}return n}function $f(e){let t={};return e.fillPaints?.forEach((e,n)=>{e.colorVariableBinding&&(t[`fills/${n}/color`]=Z(e.colorVariableBinding.variableID))}),e.strokePaints?.forEach((e,n)=>{e.colorVariableBinding&&(t[`strokes/${n}/color`]=Z(e.colorVariableBinding.variableID))}),t}function ep(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function tp(e,t){return e.pluginData?.find(e=>e.pluginID===bf&&e.key===t)?.value??null}function np(e){return ep(e).map(e=>{let t=e.key.indexOf(`/`);return t===-1?{namespace:e.pluginId,key:e.key,value:e.value}:{namespace:e.key.slice(0,t),key:e.key.slice(t+1),value:e.value}})}function rp(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}function ip(e){let t=e.transform?.m02??0,n=e.transform?.m12??0,r=e.size?.x??100,i=e.size?.y??100,a=0,o=!1;if(e.transform){e.transform.m00*e.transform.m11-e.transform.m01*e.transform.m10<0&&(o=!0);let t=o?-1:1;a=Math.atan2(e.transform.m10*t,e.transform.m00*t)*(180/Math.PI)}return{x:t,y:n,width:r,height:i,rotation:a,flipX:o,flipY:!1}}function ap(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function op(e){return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:Je(e.fontName?.style??``),italic:e.fontName?.style.toLowerCase().includes(`italic`)??!1,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:e.textAutoResize??`NONE`,textCase:e.textCase??`ORIGINAL`,textDecoration:Uf(e.textDecoration),lineHeight:Wf(e.lineHeight,e.fontSize),letterSpacing:Gf(e.letterSpacing,e.fontSize),maxLines:e.maxLines??null,styleRuns:Xf(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:tp(e,xf)||`AUTO`}}function sp(e){return{paddingTop:e.stackVerticalPadding??e.stackPadding??0,paddingBottom:e.stackPaddingBottom??e.stackVerticalPadding??e.stackPadding??0,paddingLeft:e.stackHorizontalPadding??e.stackPadding??0,paddingRight:e.stackPaddingRight??e.stackHorizontalPadding??e.stackPadding??0}}function cp(e){return{layoutMode:Lf(e.stackMode),itemSpacing:e.stackSpacing??0,...sp(e),primaryAxisSizing:Rf(e.stackPrimarySizing),counterAxisSizing:Rf(e.stackCounterSizing),primaryAxisAlign:zf(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:Bf(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:Vf(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.strokesIncludedInLayout??!1,layoutDirection:tp(e,Sf)||`AUTO`}}function lp(e,t){return{vectorNetwork:Zf(e,t),fillGeometry:Qf(e.fillGeometry,t),strokeGeometry:Qf(e.strokeGeometry,t),arcData:Kf(e.arcData),strokeCap:e.strokeCap??`NONE`,strokeJoin:e.strokeJoin??`MITER`,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:4}}function up(e,t){let n=If(e.type);return n===`FRAME`&&dp(e)&&(n=`COMPONENT_SET`),{nodeType:n,name:e.name??n,...ip(e),opacity:e.opacity??1,visible:e.visible??!0,locked:e.locked??!1,blendMode:e.blendMode??`PASS_THROUGH`,fills:Mf(e.fillPaints),strokes:Nf(e.strokePaints,e.strokeWeight,e.strokeAlign,e.strokeCap,e.strokeJoin,e.dashPattern??[]),effects:Pf(e.effects),...ap(e),...op(e),horizontalConstraint:Hf(e.horizontalConstraint),verticalConstraint:Hf(e.verticalConstraint),...cp(e),...lp(e,t),minWidth:e.minWidth??null,maxWidth:e.maxWidth??null,minHeight:e.minHeight??null,maxHeight:e.maxHeight??null,isMask:e.isMask??!1,maskType:e.maskType??`ALPHA`,expanded:!0,autoRename:e.autoRename??!0,boundVariables:$f(e),pluginData:ep(e),sharedPluginData:np(e),pluginRelaunchData:rp(e),clipsContent:e.frameMaskDisabled===!1&&e.resizeToFit!==!0,componentId:pp(e)}}function dp(e){let t=e.componentPropDefs;return t?.length?t.some(e=>e.type===`VARIANT`):!1}function fp(e,t,n){let r=t.stackMode;if(r===`HORIZONTAL`||r===`VERTICAL`){let t=r===`HORIZONTAL`?`m02`:`m12`;e.sort((e,r)=>(n.get(e)?.transform?.[t]??0)-(n.get(r)?.transform?.[t]??0))}else e.sort((e,t)=>{let r=n.get(e)?.parentIndex?.position??``,i=n.get(t)?.parentIndex?.position??``;return r<i?-1:+(r>i)})}function pp(e){let t=e.symbolData;return t?.symbolID?Z(t.symbolID):``}function mp(e,t,n){let r={};t.text!==n.text&&(r.text=t.text),t.visible!==n.visible&&(r.visible=t.visible),t.opacity!==n.opacity&&(r.opacity=t.opacity),t.fills!==n.fills&&(r.fills=b(t.fills)),t.strokes!==n.strokes&&(r.strokes=p(t.strokes)),t.effects!==n.effects&&(r.effects=x(t.effects)),t.styleRuns!==n.styleRuns&&(r.styleRuns=o(t.styleRuns)),t.layoutGrow!==n.layoutGrow&&(r.layoutGrow=t.layoutGrow),t.textAutoResize!==n.textAutoResize&&(r.textAutoResize=t.textAutoResize),t.locked!==n.locked&&(r.locked=t.locked),Object.keys(r).length>0&&e.updateNode(n.id,r)}function hp(e,t,n,r){let i=e.getNode(t);if(i){for(let t of Array.from(n.childIds))e.deleteNode(t);e.updateNode(n.id,{name:i.name,componentId:i.componentId}),mp(e,i,n),i.childIds.length>0&&e.populateInstanceChildren(n.id,t),r.add(n.id)}}function gp(e,t,n,r,i){let a=e.getNode(t),o=e.getNode(n);if(!a||!o)return;let s=Math.min(a.childIds.length,o.childIds.length);for(let t=0;t<s;t++){if(i?.has(o.childIds[t]))continue;let n=e.getNode(a.childIds[t]),s=e.getNode(o.childIds[t]);if(!(!n||!s||n.type!==s.type)){if(n.type===`INSTANCE`&&r.has(a.childIds[t])&&n.componentId!==s.componentId){hp(e,a.childIds[t],s,r);continue}mp(e,n,s),gp(e,a.childIds[t],o.childIds[t],r,i)}}}function _p(e){let t=new Map;for(let n of e.getAllNodes()){if(!n.componentId)continue;let e=t.get(n.componentId);e||(e=[],t.set(n.componentId,e)),e.push(n.id)}return t}function vp(e,t){let n=new Set(t);for(let r of t){let t=e.getNode(r);for(;t?.parentId;){let r=e.getNode(t.parentId);if(!r)break;(r.type===`INSTANCE`||r.type===`COMPONENT`)&&n.add(r.id),t=r}}return n}function yp(e,t){let n=new Set,r=[...e];for(let e=r.pop();e!==void 0;e=r.pop()){let i=t.get(e);if(i)for(let e of i)n.has(e)||(n.add(e),r.push(e))}return n}function bp(e,t,n,r,i){if(t.size===0)return;r.clear();let a=_p(e),o=vp(e,t),s=yp(o,a),c=i&&i.size>0?new Set([...t,...i]):t,l=new Set,u=[...o];for(let t=u.shift();t!==void 0;t=u.shift()){let r=a.get(t);if(!r)continue;let i=e.getNode(t);if(i)for(let a of r){if(!s.has(a)||l.has(a))continue;l.add(a);let r=e.getNode(a);if(r){if(c.has(a)){u.push(a);continue}if(mp(e,i,r),i.childIds.length!==r.childIds.length){for(let t of Array.from(r.childIds))e.deleteNode(t);i.childIds.length>0&&e.populateInstanceChildren(r.id,t)}else i.childIds.length>0&&r.childIds.length>0&&gp(e,t,r.id,n,c);u.push(a)}}}}function xp(e){let{graph:t}=e,n=new Set;for(let e of t.getAllNodes()){if(e.type!==`INSTANCE`||!e.componentId)continue;let r=t.getNode(e.componentId);if(!r||r.width<=0||r.height<=0||e.width===r.width&&e.height===r.height||e.layoutMode!==`NONE`)continue;let i=e.width/r.width,a=e.height/r.height;Math.abs(i-1)<.001&&Math.abs(a-1)<.001||Sp(t,e,r,i,a,n)}n.size>0&&Cp(t,n)}function Sp(e,t,n,r,i,a){let o=Math.min(t.childIds.length,n.childIds.length);for(let s=0;s<o;s++){let o=e.getNode(t.childIds[s]),c=e.getNode(n.childIds[s]);if(!o||!c)continue;let l=o.horizontalConstraint===`SCALE`,u=o.verticalConstraint===`SCALE`;if(!l&&!u)continue;let d={};l&&(d.x=c.x*r,d.width=c.width*r),u&&(d.y=c.y*i,d.height=c.height*i),e.updateNode(o.id,d),a.add(o.id),o.childIds.length>0&&c.childIds.length>0&&Sp(e,o,c,l?r:1,u?i:1,a)}}function Cp(e,t){let n=_p(e),r=[...t],i=new Set;for(let t=r.shift();t!==void 0;t=r.shift()){let a=e.getNode(t);if(!a)continue;let o=n.get(t);if(o)for(let t of o){if(i.has(t))continue;i.add(t);let n=e.getNode(t);if(!n)continue;let o={};n.width!==a.width&&(o.width=a.width),n.height!==a.height&&(o.height=a.height),n.x!==a.x&&(o.x=a.x),n.y!==a.y&&(o.y=a.y),Object.keys(o).length>0&&e.updateNode(t,o),r.push(t)}}}var wp=20;function Tp(e){function t(n,r=0){let i=e.preComputedRoot.get(n);if(i!==void 0)return i;if(r>wp)return n;let a=e.graph.getNode(n);if(a?.componentId&&a.componentId!==n){let i=t(a.componentId,r+1);return e.preComputedRoot.set(n,i),i}return e.preComputedRoot.set(n,n),n}for(let n of e.graph.getAllNodes())n.componentId&&t(n.id)}function Ep(e,t,n=0){let r=e.componentIdRoot.get(t);if(r!==void 0)return r;if(n>wp)return e.componentIdRoot.set(t,t),t;let i=e.graph.getNode(t);if(i?.componentId){let r=Ep(e,i.componentId,n+1);return e.componentIdRoot.set(t,r),r}let a=e.nodeIdToGuid.get(t);if(a){let r=e.changeMap.get(a)?.symbolData?.symbolID;if(r){let i=e.guidToNodeId.get(Z(r));if(i&&i!==t){let r=Ep(e,i,n+1);return e.componentIdRoot.set(t,r),r}}}return e.componentIdRoot.set(t,t),t}function Dp(e,t,n){let r=e.graph.getNode(t);if(!r)return null;for(let t of r.childIds)if(e.graph.getNode(t)?.componentId===n)return t;let i=e.preComputedRoot.get(n)??Ep(e,n);if(i){let t=null,n=!1;for(let a of r.childIds){let r=e.graph.getNode(a);if(r?.componentId&&(e.preComputedRoot.get(r.componentId)??Ep(e,r.componentId))===i){if(t){n=!0;break}t=a}}if(t&&!n)return t}for(let t of r.childIds){let r=Dp(e,t,n);if(r)return r}return null}function Op(e,t,n){let r=t;for(let t of n){let n=Z(t),i=e.overrideKeyToGuid.get(n)??n,a=e.guidToNodeId.get(i);if(!a)return null;if(e.graph.getNode(r)?.componentId===a)continue;let o=Dp(e,r,a);if(o){r=o;continue}let s=e.graph.getNode(r);if(s?.childIds.length===1){r=s.childIds[0];continue}return null}return r}function kp(e,t,n){let r=e.graph.getNode(t);if(r?.type!==`INSTANCE`)return;let i=r.componentId?Ep(e,r.componentId):void 0,a=i?e.graph.getNode(i):void 0;for(let t of Array.from(r.childIds))e.graph.deleteNode(t);let o=e.graph.getNode(n),s={componentId:n};o?.name&&a?.name&&r.name===a.name&&(s.name=o.name),e.graph.updateNode(t,s),o&&o.childIds.length>0&&e.graph.populateInstanceChildren(t,n),e.componentIdRoot.clear()}function Ap(e,t,n){return t===1&&n===1?e:e.map(e=>{let r=e.commandsBlob.slice(),i=new DataView(r.buffer,r.byteOffset,r.byteLength),a=0;for(;a<r.length;){let e=r[a++];if(e===0)continue;let o=-1;if(e===1||e===2?o=1:e===4&&(o=3),o<0){console.warn(`scaleGeometryBlobs: unknown path command ${e} at offset ${a-1}`);break}for(let e=0;e<o;e++)i.setFloat32(a,i.getFloat32(a,!0)*t,!0),i.setFloat32(a+4,i.getFloat32(a+4,!0)*n,!0),a+=8}return{windingRule:e.windingRule,commandsBlob:r}})}function jp(e,t,n){let r={},i=Qf(e.fillGeometry,n),a=Qf(e.strokeGeometry,n);return i.length>0?r.fillGeometry=i:e.size&&t.fillGeometry.length>0&&t.width>0&&t.height>0&&(r.fillGeometry=Ap(t.fillGeometry,e.size.x/t.width,e.size.y/t.height)),a.length>0?r.strokeGeometry=a:e.size&&t.strokeGeometry.length>0&&t.width>0&&t.height>0&&(r.strokeGeometry=Ap(t.strokeGeometry,e.size.x/t.width,e.size.y/t.height)),r}function Mp(e){let t=new Set,n=new Set;for(let[r,i]of e.changeMap){if(i.type!==`INSTANCE`)continue;let a=i.derivedSymbolData;if(!a?.length)continue;let o=e.guidToNodeId.get(r);if(o)for(let r of a){let i=r.guidPath?.guids;if(!i?.length)continue;let a=Op(e,o,i);if(!a)continue;let s=e.graph.getNode(a);if(!s)continue;let c={};r.size&&(c.width=r.size.x,c.height=r.size.y),r.transform&&(c.x=r.transform.m02,c.y=r.transform.m12),Object.assign(c,jp(r,s,e.blobs)),Object.keys(c).length>0&&(e.graph.updateNode(a,c),t.add(a),r.size&&n.add(a))}}return{modified:t,sizeSet:n}}function Np(e,t,n){if(t.size===0)return;let r=_p(e.graph),i=[...t],a=new Set;for(let t=i.shift();t!==void 0;t=i.shift()){let o=e.graph.getNode(t);if(!o)continue;let s=r.get(t);if(s)for(let t of s){if(a.has(t))continue;a.add(t);let r=e.graph.getNode(t);if(r){if(!n.has(t)){let n={};o.width!==r.width&&(n.width=o.width),o.height!==r.height&&(n.height=o.height),o.x!==r.x&&(n.x=o.x),o.y!==r.y&&(n.y=o.y),o.fillGeometry!==r.fillGeometry&&(n.fillGeometry=u(o.fillGeometry)),o.strokeGeometry!==r.strokeGeometry&&(n.strokeGeometry=u(o.strokeGeometry)),Object.keys(n).length>0&&e.graph.updateNode(t,n)}i.push(t)}}}}function Pp(e){let{modified:t,sizeSet:n}=Mp(e);Np(e,t,n)}function Fp(e){let t=new Set;function n(r){let i=e.getNode(r);if(i?.type!==`INSTANCE`||!i.componentId||i.childIds.length>0||t.has(r))return;t.add(r);let a=e.getNode(i.componentId);if(a){a.type===`INSTANCE`&&a.componentId&&a.childIds.length===0&&n(a.id);for(let t of a.childIds){let r=e.getNode(t);r?.type===`INSTANCE`&&r.componentId&&r.childIds.length===0&&n(t)}a.childIds.length>0&&i.childIds.length===0&&e.populateInstanceChildren(r,i.componentId)}}for(let t of e.getAllNodes())t.type===`INSTANCE`&&t.componentId&&t.childIds.length===0&&n(t.id);let r=!0;for(;r;){r=!1;for(let t of e.getAllNodes()){if(t.type!==`INSTANCE`||!t.componentId||t.childIds.length>0)continue;let n=e.getNode(t.componentId);n&&n.childIds.length>0&&(e.populateInstanceChildren(t.id,t.componentId),r=!0)}}}function Ip(e){return e.boolValue===void 0&&e.textValue===void 0&&e.guidValue===void 0}function Lp(e,t,n){let r=t;for(let t=0;r&&t<10;t++){let t=e.nodeIdToGuid.get(r);if(t){let e=n.get(t);if(e)return e}let i=e.graph.getNode(r)?.componentId??void 0;if(i===r)break;r=i}}function Rp(e,t,n=!1){let r=new Map;for(let i of t){if(!i.defID)continue;let t=Z(i.defID);if(n&&Ip(i.value)){let n=e.propDefaults.get(t);if(n){r.set(t,n);continue}}r.set(t,i.value)}return r}function zp(e,t,n,r,i){let a=e.graph.getNode(t);if(a)for(let t of a.childIds){let a=e.graph.getNode(t);if(!a?.componentId){zp(e,t,n,r,i);continue}let o=Lp(e,a.componentId,r);if(o)for(let r of o){if(!r.defID)continue;let a=n.get(Z(r.defID));if(a){if(r.componentPropNodeField===`VISIBLE`&&a.boolValue!==void 0)e.graph.updateNode(t,{visible:a.boolValue}),i?.add(t);else if(r.componentPropNodeField===`OVERRIDDEN_SYMBOL_ID`){let n=a.textValue??(a.guidValue?Z(a.guidValue):void 0);if(!n)continue;let r=e.guidToNodeId.get(n);r&&(kp(e,t,r),i?.add(t))}}}zp(e,t,n,r,i)}}function Bp(e,t,n,r){for(let i of e.graph.getAllNodes()){if(i.type!==`INSTANCE`)continue;let a=e.nodeIdToGuid.get(i.id);if(!a)continue;let o=t.get(a);o&&zp(e,i.id,Rp(e,o),n,r)}}function Vp(e,t,n){for(let[r,i]of e.changeMap){let a=e.guidToNodeId.get(r);if(!a||e.graph.getNode(a)?.type!==`INSTANCE`)continue;let o=i.symbolData?.symbolOverrides;if(o)for(let r of o){if(!r.componentPropAssignments?.length)continue;let i=r.guidPath?.guids;if(!i?.length)continue;let o=Op(e,a,i);o&&zp(e,o,Rp(e,r.componentPropAssignments,!0),t,n)}}}function Hp(e){let t=new Set,n=new Map;for(let[t,r]of e.changeMap)r.componentPropRefs?.length&&n.set(t,r.componentPropRefs);if(n.size===0)return t;let r=new Map;for(let[t,n]of e.changeMap)n.componentPropAssignments?.length&&r.set(t,n.componentPropAssignments);return Bp(e,r,n,t),Vp(e,n,t),t}function Up(e,t){if(e.textData!=null){let n=e.textData;n.characters!=null&&(t.text=n.characters);let r=Xf(e);r.length>0&&(t.styleRuns=r)}e.fillPaints!=null&&(t.fills=Mf(e.fillPaints)),e.strokePaints!=null&&(t.strokes=Nf(e.strokePaints,e.strokeWeight,e.strokeAlign)),e.effects!=null&&(t.effects=Pf(e.effects)),e.visible!=null&&(t.visible=e.visible),e.opacity!=null&&(t.opacity=e.opacity),e.name!=null&&(t.name=e.name),e.locked!=null&&(t.locked=e.locked)}function Wp(e,t){if(e.size!=null){let n=e.size;n.x!=null&&(t.width=n.x),n.y!=null&&(t.height=n.y)}e.cornerRadius!=null&&(t.cornerRadius=e.cornerRadius),e.rectangleTopLeftCornerRadius!=null&&(t.topLeftRadius=e.rectangleTopLeftCornerRadius),e.rectangleTopRightCornerRadius!=null&&(t.topRightRadius=e.rectangleTopRightCornerRadius),e.rectangleBottomRightCornerRadius!=null&&(t.bottomRightRadius=e.rectangleBottomRightCornerRadius),e.rectangleBottomLeftCornerRadius!=null&&(t.bottomLeftRadius=e.rectangleBottomLeftCornerRadius),e.rectangleCornerRadiiIndependent!=null&&(t.independentCorners=e.rectangleCornerRadiiIndependent),e.arcData!=null&&(t.arcData=Kf(e.arcData)),e.frameMaskDisabled!=null&&(t.clipsContent=e.frameMaskDisabled===!1)}function Gp(e,t){e.stackSpacing!=null&&(t.itemSpacing=e.stackSpacing),e.stackPrimarySizing!=null&&(t.primaryAxisSizing=Rf(e.stackPrimarySizing)),e.stackCounterSizing!=null&&(t.counterAxisSizing=Rf(e.stackCounterSizing)),e.stackPrimaryAlignItems!=null&&(t.primaryAxisAlign=zf(e.stackPrimaryAlignItems)),e.stackCounterAlignItems!=null&&(t.counterAxisAlign=Bf(e.stackCounterAlignItems)),e.stackChildPrimaryGrow!=null&&(t.layoutGrow=e.stackChildPrimaryGrow),e.stackChildAlignSelf!=null&&(t.layoutAlignSelf=Vf(e.stackChildAlignSelf)),e.stackPositioning!=null&&(t.layoutPositioning=e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`),e.stackVerticalPadding!=null&&(t.paddingTop=e.stackVerticalPadding,e.stackPaddingBottom??(t.paddingBottom=e.stackVerticalPadding)),e.stackHorizontalPadding!=null&&(t.paddingLeft=e.stackHorizontalPadding,e.stackPaddingRight??(t.paddingRight=e.stackHorizontalPadding)),e.stackPaddingBottom!=null&&(t.paddingBottom=e.stackPaddingBottom),e.stackPaddingRight!=null&&(t.paddingRight=e.stackPaddingRight)}function Kp(e,t){if(e.strokeWeight!=null&&!e.strokePaints&&(t.strokes=t.strokes??[]),e.strokeAlign!=null&&t.strokes){let n=`CENTER`;e.strokeAlign===`INSIDE`?n=`INSIDE`:e.strokeAlign===`OUTSIDE`&&(n=`OUTSIDE`);for(let e of t.strokes)e.align=n}e.borderTopWeight!=null&&(t.borderTopWeight=e.borderTopWeight),e.borderRightWeight!=null&&(t.borderRightWeight=e.borderRightWeight),e.borderBottomWeight!=null&&(t.borderBottomWeight=e.borderBottomWeight),e.borderLeftWeight!=null&&(t.borderLeftWeight=e.borderLeftWeight),e.borderStrokeWeightsIndependent!=null&&(t.independentStrokeWeights=e.borderStrokeWeightsIndependent)}function qp(e,t){if(e.fontName!=null){let n=e.fontName;n.family&&(t.fontFamily=n.family),n.style&&(t.fontWeight=Je(n.style),t.italic=n.style.toLowerCase().includes(`italic`))}e.fontSize!=null&&(t.fontSize=e.fontSize),e.textAlignHorizontal!=null&&(t.textAlignHorizontal=e.textAlignHorizontal),e.textAutoResize!=null&&(t.textAutoResize=e.textAutoResize),e.lineHeight!=null&&(t.lineHeight=Wf(e.lineHeight,e.fontSize)),e.letterSpacing!=null&&(t.letterSpacing=Gf(e.letterSpacing,e.fontSize)),e.maxLines!=null&&(t.maxLines=e.maxLines),e.textTruncation!=null&&(t.textTruncation=e.textTruncation===`ENDING`?`ENDING`:`DISABLED`),e.textDecoration!=null&&(t.textDecoration=Uf(e.textDecoration))}function Jp(e){let t={};return Up(e,t),Wp(e,t),Gp(e,t),Kp(e,t),qp(e,t),t}function Yp(e){let t=new Set;e.componentIdRoot.clear();for(let[n,r]of e.changeMap){if(r.type!==`INSTANCE`)continue;let i=r.symbolData?.symbolOverrides;if(!i?.length)continue;let a=e.guidToNodeId.get(n);if(a)for(let n of i){let r=n.guidPath?.guids;if(!r?.length)continue;let i=Op(e,a,r);if(!i||i===a&&e.kiwiPropertyNodes.has(a))continue;if(t.add(i),n.overriddenSymbolID){let t=Z(n.overriddenSymbolID),r=e.guidToNodeId.get(t);r&&(kp(e,i,r),e.swappedInstances.add(i))}let{guidPath:o,overriddenSymbolID:s,componentPropAssignments:c,...l}=n;if(Object.keys(l).length===0)continue;let u=Jp(l);Object.keys(u).length>0&&e.graph.updateNode(i,u)}}return t}function Xp(e,t,n){let r=new Set;for(let[i,a]of n){let n=t.get(i);if(!n)continue;let o=e.getNode(a);if(!o?.componentId)continue;let s=e.getNode(o.componentId);if(!s)continue;let c=n.fillPaints!==void 0&&o.fills!==s.fills,l=(n.cornerRadius!==void 0||n.rectangleCornerRadiiIndependent!==void 0)&&o.cornerRadius!==s.cornerRadius,u=n.visible===!1&&s.visible;(c||l||u)&&r.add(a)}return r}function Zp(e,t,n,r){let i=new Map;for(let[e,n]of t)n.overrideKey&&i.set(Z(n.overrideKey),e);let a=new Map;for(let[,e]of t)if(e.componentPropDefs?.length)for(let t of e.componentPropDefs)t.id&&t.initialValue&&a.set(Z(t.id),t.initialValue);let o=new Map;for(let[e,t]of n)o.set(t,e);let s=Xp(e,t,n);return{graph:e,changeMap:t,guidToNodeId:n,blobs:r,overrideKeyToGuid:i,nodeIdToGuid:o,propDefaults:a,preComputedRoot:new Map,componentIdRoot:new Map,swappedInstances:new Set,kiwiPropertyNodes:s}}function Qp(e,t,n,r=[]){Fp(e);let i=Zp(e,t,n,r);Tp(i);let a=Yp(i);for(let e of i.kiwiPropertyNodes)a.add(e);bp(e,a,i.swappedInstances,i.componentIdRoot);let o=Hp(i);o.size>0&&bp(e,o,i.swappedInstances,i.componentIdRoot,a),Pp(i),xp(i)}function $p(e,t){return[...e.map(e=>({pluginID:e.pluginId,key:e.key,value:e.value})),...t.map(e=>({pluginID:e.namespace,key:`${e.namespace}/${e.key}`,value:e.value}))]}function em(e){return e.map(e=>({pluginID:e.pluginId,command:e.command,message:e.message,isDeleted:e.isDeleted}))}var tm=1;function nm(e,t){return t.strokes.map(t=>({type:`SOLID`,color:e.safeColor(t.color),opacity:t.opacity,visible:t.visible,blendMode:`NORMAL`}))}function rm(e,t,n){t.independentStrokeWeights&&(n.borderStrokeWeightsIndependent=!0,n.borderTopWeight=t.borderTopWeight,n.borderRightWeight=t.borderRightWeight,n.borderBottomWeight=t.borderBottomWeight,n.borderLeftWeight=t.borderLeftWeight),t.fills.length>0&&(n.fillPaints=t.fills.map(e.fillToKiwiPaint)),e.serializeCornerRadii(t,n),t.effects.length>0&&(n.effects=t.effects.map(t=>({type:t.type===`LAYER_BLUR`?`FOREGROUND_BLUR`:t.type,color:e.safeColor(t.color),offset:t.offset,radius:t.radius,spread:t.spread,visible:t.visible}))),t.type===`TEXT`&&e.serializeTextProps(t,n,e.graph,e.fontDigestMap),n.frameMaskDisabled=!t.clipsContent,t.horizontalConstraint!==`MIN`&&(n.horizontalConstraint=t.horizontalConstraint),t.verticalConstraint!==`MIN`&&(n.verticalConstraint=t.verticalConstraint),t.strokeCap!==`NONE`&&(n.strokeCap=t.strokeCap),t.strokeJoin!==`MITER`&&(n.strokeJoin=t.strokeJoin),t.strokeMiterLimit!==28.96&&(n.miterLimit=t.strokeMiterLimit),t.dashPattern.length>0&&(n.dashPattern=t.dashPattern),t.arcData&&(n.arcData={startingAngle:t.arcData.startingAngle,endingAngle:t.arcData.endingAngle,innerRadius:t.arcData.innerRadius}),t.autoRename||(n.autoRename=!1)}function im(e,t,n,r,i){let a={sessionID:1,localID:r.value++};i.nodeIdToGuid?.set(e.id,a);let o=nm(i,e),s={guid:a,parentIndex:{guid:t,position:i.fractionalPosition(n)},type:i.mapToFigmaType(e.type),name:e.name,visible:e.visible,opacity:e.opacity,phase:`CREATED`,size:{x:e.width,y:e.height},transform:i.computeExportTransform(e,i.graph),strokeWeight:e.strokes[0]?.weight??tm,strokeAlign:e.strokes[0]?.align??`INSIDE`};rm(i,e,s),o.length>0&&(s.strokePaints=o),i.serializeLayoutProps(e,s),i.serializeGeometry(e,s,i.blobs),i.serializeVariableBindings(e,s,i.graph,i.varIdToGuid);let c=$p(e.pluginData,e.sharedPluginData);c.length>0&&(s.pluginData&&s.pluginData.length>0?s.pluginData=[...c,...s.pluginData]:s.pluginData=c),e.pluginRelaunchData.length>0&&(s.pluginRelaunchData=em(e.pluginRelaunchData));let l=[s],u=i.graph.getChildren(e.id);for(let e=0;e<u.length;e++)l.push(...i.sceneNodeToKiwi(u[e],a,e,r,i));return l}var am=new Map,om=`open-pencil`,sm=`textDirection`,cm=`layoutDirection`;function lm(e,t,n,r){e.pluginData||=[];let i=e.pluginData.findIndex(e=>e.pluginID===t&&e.key===n);i===-1?e.pluginData.push({pluginID:t,key:n,value:r}):e.pluginData[i].value=r}async function um(e){if(typeof crypto<`u`){let t=await crypto.subtle.digest(`SHA-1`,e);return new Uint8Array(t)}return new Uint8Array(20)}async function dm(e,t){let n=`${e}|${t}`,r=am.get(n);if(r)return r;let i=qe(e,t);if(!i)return null;let a=await um(i);return am.set(n,a),a}async function fm(e){let t=new Set;for(let n of e.getAllNodes()){if(n.type!==`TEXT`)continue;let e=Ie(n.fontWeight,n.italic);t.add(`${n.fontFamily}|${e}`);for(let e of n.styleRuns){let r=e.style.fontFamily??n.fontFamily,i=e.style.fontWeight??n.fontWeight,a=e.style.italic??n.italic;t.add(`${r}|${Ie(i,a)}`)}}let n=new Map;for(let e of t){let[t,r]=e.split(`|`),i=await dm(t,r);i&&n.set(e,i)}return n}function pm(e){if(new TextDecoder().decode(e.slice(0,8))!==`fig-kiwi`)return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}async function mm(e){try{return Lu(e)}catch{return(await Pe(()=>import(`./esm-BeRAGfrS.js`),__vite__mapDeps([0,1]))).decompress(e)}}function hm(e,t,n=101){let r=Iu(t),i=16+e.length+4+r.length,a=new Uint8Array(i),o=new DataView(a.buffer);a.set(new TextEncoder().encode(`fig-kiwi`),0),o.setUint32(8,n,!0);let s=12;return o.setUint32(s,e.length,!0),s+=4,a.set(e,s),s+=e.length,o.setUint32(s,r.length,!0),s+=4,a.set(r,s),a}function gm(e){switch(e){case`FRAME`:return`FRAME`;case`RECTANGLE`:return`RECTANGLE`;case`ROUNDED_RECTANGLE`:return`ROUNDED_RECTANGLE`;case`ELLIPSE`:return`ELLIPSE`;case`TEXT`:return`TEXT`;case`LINE`:return`LINE`;case`STAR`:return`STAR`;case`POLYGON`:return`REGULAR_POLYGON`;case`VECTOR`:return`VECTOR`;case`GROUP`:return`FRAME`;case`SECTION`:return`SECTION`;case`COMPONENT`:return`SYMBOL`;case`COMPONENT_SET`:return`SYMBOL`;case`INSTANCE`:return`INSTANCE`;case`CONNECTOR`:return`CONNECTOR`;case`SHAPE_WITH_TEXT`:return`SHAPE_WITH_TEXT`;default:return`RECTANGLE`}}function _m(e){return String.fromCharCode(33+e)}function vm(e){let t=Math.max(1,e.split(`
`).length);return Array.from({length:t},()=>({lineType:`PLAIN`}))}function ym(e,t){let n=[],r=new Set,i=(e,i,a)=>{let o=Ie(i,a),s=Fe(e),c=`${s}|${o}`;r.has(c)||(r.add(c),n.push({key:{family:s,style:o,postscript:``},fontLineHeight:1.2,fontDigest:t.get(c),fontStyle:a?`ITALIC`:`NORMAL`,fontWeight:i}))};i(e.fontFamily,e.fontWeight,e.italic);for(let t of e.styleRuns)i(t.style.fontFamily??e.fontFamily,t.style.fontWeight??e.fontWeight,t.style.italic??e.italic);return{layoutSize:{x:e.width,y:e.height},fontMetaData:n}}function bm(e){let t=e.styleRuns;if(t.length===0)return{characters:e.text,lines:vm(e.text)};let n=Array.from({length:e.text.length}).fill(0),r=new Map,i=1;for(let e of t){let t=JSON.stringify(e.style),a=r.get(t);a||(a={id:i++,style:e.style},r.set(t,a));for(let t=e.start;t<e.start+e.length&&t<n.length;t++)n[t]=a.id}let a=[];for(let{id:t,style:n}of r.values()){let r={styleID:t},i=n.fontWeight??e.fontWeight,o=n.italic??e.italic;r.fontName={family:Fe(n.fontFamily??e.fontFamily),style:Ie(i,o),postscript:``},n.fontSize!==void 0&&(r.fontSize=n.fontSize),n.letterSpacing!==void 0&&(r.letterSpacing={value:n.letterSpacing,units:`PIXELS`}),n.lineHeight!==void 0&&n.lineHeight!==null&&(r.lineHeight={value:n.lineHeight,units:`PIXELS`}),n.textDecoration&&(r.textDecoration=n.textDecoration),n.fills&&n.fills.length>0&&(r.fillPaints=n.fills.map(Sm)),a.push(r)}return{characters:e.text,lines:vm(e.text),characterStyleIDs:n,styleOverrideTable:a}}function xm(e){return{r:e.r,g:e.g,b:e.b,a:e.a??1}}function Sm(e){let t={type:e.type,color:xm(e.color),opacity:e.opacity,visible:e.visible,blendMode:e.blendMode??`NORMAL`};return e.gradientStops&&(t.stops=e.gradientStops.map(e=>({color:xm(e.color),position:e.position}))),e.gradientTransform&&(t.transform=e.gradientTransform),e.imageHash&&(t.image={hash:e.imageHash}),e.imageScaleMode&&(t.imageScaleMode=e.imageScaleMode),e.imageTransform&&(t.transform=e.imageTransform),t}function Cm(e,t){(e.cornerRadius>0||e.independentCorners)&&(t.cornerRadius=e.cornerRadius,t.rectangleCornerRadiiIndependent=e.independentCorners,t.rectangleTopLeftCornerRadius=e.independentCorners?e.topLeftRadius:e.cornerRadius,t.rectangleTopRightCornerRadius=e.independentCorners?e.topRightRadius:e.cornerRadius,t.rectangleBottomLeftCornerRadius=e.independentCorners?e.bottomLeftRadius:e.cornerRadius,t.rectangleBottomRightCornerRadius=e.independentCorners?e.bottomRightRadius:e.cornerRadius),e.cornerSmoothing>0&&(t.cornerSmoothing=e.cornerSmoothing)}function wm(e,t){if(e.textAutoResize===`NONE`)return`NONE`;let n=e.parentId?t.getNode(e.parentId):void 0;return n&&n.layoutMode!==`NONE`&&n.layoutMode!==`GRID`&&e.layoutPositioning!==`ABSOLUTE`?`NONE`:e.textAutoResize}function Tm(e,t,n,r){lm(t,om,sm,e.textDirection),t.fontSize=e.fontSize,t.fontName={family:Fe(e.fontFamily),style:Ie(e.fontWeight,e.italic),postscript:``},t.textData=bm(e);let i=wm(e,n);i!==`NONE`&&(t.textAutoResize=i),t.textAlignHorizontal=e.textAlignHorizontal,t.textUserLayoutVersion=3,r&&(t.derivedTextData=ym(e,r)),t.lineHeight={value:e.lineHeight==null?Math.ceil(e.fontSize*1.2):e.lineHeight,units:`PIXELS`},e.letterSpacing!==0&&(t.letterSpacing={value:e.letterSpacing,units:`PIXELS`}),e.textDecoration!==`NONE`&&(t.textDecoration=e.textDecoration===`UNDERLINE`?`UNDERLINE`:`STRIKETHROUGH`)}function Em(e,t){lm(t,om,cm,e.layoutDirection),e.layoutMode!==`NONE`&&e.layoutMode!==`GRID`&&(t.stackMode=e.layoutMode,t.stackSpacing=e.itemSpacing,t.stackVerticalPadding=e.paddingTop,t.stackHorizontalPadding=e.paddingLeft,t.stackPaddingBottom=e.paddingBottom,t.stackPaddingRight=e.paddingRight,t.stackPrimarySizing=e.primaryAxisSizing===`HUG`?`RESIZE_TO_FIT`:`FIXED`,t.stackCounterSizing=e.counterAxisSizing===`HUG`?`RESIZE_TO_FIT`:`FIXED`,t.stackPrimaryAlignItems=e.primaryAxisAlign,t.stackCounterAlignItems=e.counterAxisAlign,e.layoutWrap===`WRAP`&&(t.stackWrap=`WRAP`),e.counterAxisSpacing>0&&(t.stackCounterSpacing=e.counterAxisSpacing),t.bordersTakeSpace=e.strokesIncludedInLayout),e.layoutPositioning===`ABSOLUTE`&&(t.stackPositioning=`ABSOLUTE`),e.layoutGrow>0&&(t.stackChildPrimaryGrow=e.layoutGrow),e.layoutAlignSelf!==`AUTO`&&(t.stackChildAlignSelf=e.layoutAlignSelf)}function Dm(e,t,n){if(e.vectorNetwork&&e.type===`VECTOR`){let{table:r,mirroringToId:i}=sf(e.vectorNetwork),a=n.length;n.push(cf(e.vectorNetwork,i));let o={vectorNetworkBlob:a,normalizedSize:{x:e.width,y:e.height}};r.length>0&&(o.styleOverrideTable=r),t.vectorData=o}e.fillGeometry.length>0&&(t.fillGeometry=e.fillGeometry.map(e=>{let t=n.length;return n.push(e.commandsBlob),{windingRule:e.windingRule,commandsBlob:t}})),e.strokeGeometry.length>0&&(t.strokeGeometry=e.strokeGeometry.map(e=>{let t=n.length;return n.push(e.commandsBlob),{windingRule:e.windingRule,commandsBlob:t}}))}function Om(e,t,n,r){if(Object.keys(e.boundVariables).length===0)return;let i=[],a={COLOR:`COLOR`,BOOLEAN:`BOOLEAN`,STRING:`STRING`};for(let[t,o]of Object.entries(e.boundVariables)){let e=wf[t];if(!e)continue;let s=n.variables.get(o);if(!s)continue;let c=r?.get(o)??Cf(o),l=a[s.type]??`FLOAT`;i.push({variableData:{value:{alias:{guid:c}},dataType:`ALIAS`,resolvedDataType:l},variableField:e})}i.length>0&&(t.variableConsumptionMap={entries:i})}function km(e,t){let n=e.flipX?-1:1,r=Math.cos(e.rotation*Math.PI/180),i=Math.sin(e.rotation*Math.PI/180),a=e.parentId?t.getNode(e.parentId):void 0,o=a&&a.layoutMode!==`NONE`&&a.layoutMode!==`GRID`&&e.layoutPositioning!==`ABSOLUTE`;return{m00:r*n,m01:-i,m02:o?0:e.x,m10:i*n,m11:r,m12:o?0:e.y}}function Am(e,t,n,r,i,a,o,s,c){return im(e,t,n,r,{graph:i,blobs:a,nodeIdToGuid:o,fontDigestMap:s,varIdToGuid:c,fractionalPosition:_m,mapToFigmaType:gm,fillToKiwiPaint:Sm,safeColor:xm,computeExportTransform:km,serializeCornerRadii:Cm,serializeTextProps:Tm,serializeLayoutProps:Em,serializeGeometry:Dm,serializeVariableBindings:Om,sceneNodeToKiwi:im})}var jm={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},Mm=1;function Nm(e,t=`display-p3`){return{guid:e,type:`DOCUMENT`,name:`Document`,visible:!0,opacity:1,phase:`CREATED`,transform:{...jm},strokeWeight:Mm,strokeAlign:`CENTER`,strokeJoin:`MITER`,documentColorProfile:t===`display-p3`?`DISPLAY_P3`:`SRGB`}}function Pm(e,t,n,r,i){return{guid:e,parentIndex:{guid:t,position:n},type:`CANVAS`,name:r,visible:!0,opacity:1,phase:`CREATED`,transform:{...jm},strokeWeight:Mm,strokeAlign:`CENTER`,strokeJoin:`MITER`,...i}}async function Fm(){await Fd()}async function Im(e){let t=e.match(/\(figmeta\)(.*?)\(\/figmeta\)/),n=e.match(/\(figma\)(.*?)\(\/figma\)/s);if(!t||!n)return null;let r=JSON.parse(atob(t[1])),i=pm(Uint8Array.fromBase64(n[1]));if(!i)return null;let a=od(ld(new td(Lu(i[0])))),o=await mm(i[1]),s=a.decodeMessage(o),c=(s.blobs??[]).map(e=>e.bytes instanceof Uint8Array?e.bytes:new Uint8Array(Object.values(e.bytes)));return{nodes:s.nodeChanges??[],meta:r,blobs:c}}var Lm=new Set([`DOCUMENT`,`CANVAS`,`VARIABLE_SET`,`VARIABLE`,`VARIABLE_COLLECTION`,`STYLE`,`STYLE_SET`,`INTERNAL_ONLY_NODE`,`WIDGET`,`STAMP`,`STICKY`,`SHAPE_WITH_TEXT`,`CONNECTOR`,`CODE_BLOCK`,`TABLE_NODE`,`TABLE_CELL`,`SECTION_OVERLAY`,`SLIDE`]);function Rm(e){let t=new Map,n=new Map;for(let r of e){if(!r.guid)continue;let e=`${r.guid.sessionID}:${r.guid.localID}`;t.set(e,r),r.parentIndex?.guid&&n.set(e,`${r.parentIndex.guid.sessionID}:${r.parentIndex.guid.localID}`)}return{guidMap:t,parentMap:n}}function zm(e,t){let n=new Set;for(let[t,r]of e)r.type===`CANVAS`&&r.internalOnly&&n.add(t);let r=new Set;function i(e){r.add(e);for(let[n,a]of t)a===e&&!r.has(n)&&i(n)}for(let e of n)i(e);return{internalCanvasIds:n,internalFigmaIds:r}}function Bm(e,t,n){let r=[],i=[];for(let[a,o]of e){if(Lm.has(o.type??``))continue;let s=t.get(a);(!s||!e.has(s)||Lm.has(e.get(s)?.type??``))&&(s&&n.has(s)?i.push(a):r.push(a))}return{topLevel:r,internalTopLevel:i}}function Vm(e,t){for(let[,n]of e){let r=t.getNode(n);if(r?.type!==`INSTANCE`||!r.componentId)continue;let i=e.get(r.componentId);i&&t.updateNode(n,{componentId:i})}}function Hm(e,t){for(let[,n]of e){let e=t.getNode(n);e?.type===`INSTANCE`&&e.childIds.length===0&&(!e.componentId||!t.getNode(e.componentId))&&t.updateNode(n,{type:`FRAME`,componentId:``})}}function Um(e,t,n,r=0,i=0,a=[]){let{guidMap:o,parentMap:s}=Rm(e),{internalCanvasIds:c,internalFigmaIds:l}=zm(o,s),{topLevel:u,internalTopLevel:d}=Bm(o,s,c),f=new Map,p=[];function m(e,c){if(f.has(e))return;let u=o.get(e);if(!u)return;let{nodeType:d,...h}=up(u,a);if(d===`DOCUMENT`||d===`VARIABLE`)return;c===n&&(h.x=(h.x??0)+r,h.y=(h.y??0)+i);let g=t.createNode(d,c,h);f.set(e,g.id),c===n&&!l.has(e)&&p.push(g.id);let _=[];for(let[t,n]of s)n===e&&!Lm.has(o.get(t)?.type??``)&&_.push(t);fp(_,u,o);for(let e of _)m(e,g.id)}for(let e of d)m(e,n);for(let e of u)m(e,n);Vm(f,t),Qp(t,o,f,a);for(let e of d){let n=f.get(e);n&&t.deleteNode(n)}return Hm(f,t),p}function Wm(e,t){let n=Id(),r=Iu(Ld()),i={sessionID:0,localID:0},a={sessionID:0,localID:1},o={value:100},s=[Nm(i,t.documentColorSpace),Pm(a,i,`!`,`Page 1`)],c=[];for(let n=0;n<e.length;n++)s.push(...Am(e[n],a,n,o,t,c));let l={type:`NODE_CHANGES`,sessionID:0,ackID:0,pasteID:zl(),pasteFileKey:`openpencil`,nodeChanges:s};c.length>0&&(l.blobs=c.map(e=>({bytes:e})));let u=hm(r,n.encodeMessage(l)).toBase64(),d={fileKey:`openpencil`,pasteID:l.pasteID,dataType:`scene`};return`<meta charset='utf-8'><span data-metadata="<!--(figmeta)${btoa(JSON.stringify(d))}(/figmeta)-->"></span><span data-buffer="<!--(figma)${u}(/figma)-->"></span>`}var Gm=class{ck;renderer=null;_state=null;caretVisible=!0;constructor(e){this.ck=e}prepareMove(e){let t=this._state;return t?(e&&t.selectionAnchor===null&&(t.selectionAnchor=t.cursor),e||(t.selectionAnchor=null),t):null}get state(){return this._state}get isActive(){return this._state!==null}get nodeId(){return this._state?.nodeId??null}setRenderer(e){this.renderer=e}start(e){this._state={nodeId:e.id,text:e.text,cursor:e.text.length,selectionAnchor:null,paragraph:null,textDirection:Qe(e)},this.rebuildParagraph(e)}stop(){if(!this._state)return null;let e={nodeId:this._state.nodeId,text:this._state.text};return this._state.paragraph?.delete(),this._state=null,e}rebuildParagraph(e){let t=this._state;!t||!this.renderer||(t.paragraph?.delete(),t.textDirection=Qe(e),t.paragraph=this.renderer.buildParagraph(e))}hasSelection(){let e=this._state;return e!==null&&e.selectionAnchor!==null&&e.selectionAnchor!==e.cursor}getSelectionRange(){let e=this._state;return!e||e.selectionAnchor===null||e.selectionAnchor===e.cursor?null:[Math.min(e.cursor,e.selectionAnchor),Math.max(e.cursor,e.selectionAnchor)]}getSelectedText(){let e=this.getSelectionRange();return!e||!this._state?``:this._state.text.slice(e[0],e[1])}selectAll(){let e=this._state;e&&(e.selectionAnchor=0,e.cursor=e.text.length)}selectWord(e){let t=this._state;if(!t)return;let n=t.text,r=e,i=e;for(;r>0&&!Km(n[r-1]);)r--;for(;i<n.length&&!Km(n[i]);)i++;t.selectionAnchor=r,t.cursor=i}setCursorAt(e,t,n=!1){let r=this._state;if(!r?.paragraph)return;let i=r.paragraph.getGlyphPositionAtCoordinate(e,t).pos;n?r.selectionAnchor===null&&(r.selectionAnchor=r.cursor):r.selectionAnchor=null,r.cursor=i}selectLine(e){let t=this._state;if(!t?.paragraph)return;let n=t.paragraph.getLineNumberAt(e);if(n<0)return;let r=t.paragraph.getLineMetricsAt(n);r&&(t.selectionAnchor=r.startIndex,t.cursor=r.endExcludingWhitespaces)}selectWordAt(e,t){let n=this._state;if(!n?.paragraph)return;let r=n.paragraph.getGlyphPositionAtCoordinate(e,t).pos;this.selectWord(r)}selectLineAt(e,t){let n=this._state;if(!n?.paragraph)return;let r=n.paragraph.getGlyphPositionAtCoordinate(e,t).pos;this.selectLine(r)}insert(e,t){let n=this._state;if(!n)return;let r=this.getSelectionRange();r?(n.text=n.text.slice(0,r[0])+e+n.text.slice(r[1]),n.cursor=r[0]+e.length):(n.text=n.text.slice(0,n.cursor)+e+n.text.slice(n.cursor),n.cursor+=e.length),n.selectionAnchor=null,this.rebuildParagraph(t)}backspace(e){let t=this._state;if(!t)return;let n=this.getSelectionRange();n?(t.text=t.text.slice(0,n[0])+t.text.slice(n[1]),t.cursor=n[0]):t.cursor>0&&(t.text=t.text.slice(0,t.cursor-1)+t.text.slice(t.cursor),t.cursor--),t.selectionAnchor=null,this.rebuildParagraph(e)}delete(e){let t=this._state;if(!t)return;let n=this.getSelectionRange();n?(t.text=t.text.slice(0,n[0])+t.text.slice(n[1]),t.cursor=n[0]):t.cursor<t.text.length&&(t.text=t.text.slice(0,t.cursor)+t.text.slice(t.cursor+1)),t.selectionAnchor=null,this.rebuildParagraph(e)}moveLeft(e=!1){let t=this._state;if(t){if(!e&&this.hasSelection()){let e=this.getSelectionRange();e&&(t.cursor=e[0]),t.selectionAnchor=null;return}this.prepareMove(e),t.textDirection===`RTL`?t.cursor<t.text.length&&t.cursor++:t.cursor>0&&t.cursor--}}moveRight(e=!1){let t=this._state;if(t){if(!e&&this.hasSelection()){let e=this.getSelectionRange();e&&(t.cursor=e[1]),t.selectionAnchor=null;return}this.prepareMove(e),t.textDirection===`RTL`?t.cursor>0&&t.cursor--:t.cursor<t.text.length&&t.cursor++}}moveUp(e=!1){let t=this._state;if(!t?.paragraph)return;this.prepareMove(e);let n=this.getCaretRect();if(!n)return;let r=t.paragraph.getLineMetrics()[0]?.height??14;t.cursor=t.paragraph.getGlyphPositionAtCoordinate(n.x,n.y0-r/2).pos}moveDown(e=!1){let t=this._state;if(!t?.paragraph)return;this.prepareMove(e);let n=this.getCaretRect();if(!n)return;let r=t.paragraph.getLineMetrics()[0]?.height??14;t.cursor=t.paragraph.getGlyphPositionAtCoordinate(n.x,n.y1+r/2).pos}moveToLineStart(e=!1){let t=this._state;if(!t?.paragraph)return;this.prepareMove(e);let n=t.paragraph.getLineNumberAt(t.cursor);if(n<0)return;let r=t.paragraph.getLineMetricsAt(n);r&&(t.cursor=t.textDirection===`RTL`?r.endExcludingWhitespaces:r.startIndex)}moveToLineEnd(e=!1){let t=this._state;if(!t?.paragraph)return;this.prepareMove(e);let n=t.paragraph.getLineNumberAt(t.cursor);if(n<0)return;let r=t.paragraph.getLineMetricsAt(n);r&&(t.cursor=t.textDirection===`RTL`?r.startIndex:r.endExcludingWhitespaces)}moveWordLeft(e=!1){let t=this.prepareMove(e);if(!t)return;let n=t.cursor;for(;n>0&&Km(t.text[n-1]);)n--;for(;n>0&&!Km(t.text[n-1]);)n--;t.cursor=n}moveWordRight(e=!1){let t=this.prepareMove(e);if(!t)return;let n=t.cursor;for(;n<t.text.length&&!Km(t.text[n]);)n++;for(;n<t.text.length&&Km(t.text[n]);)n++;t.cursor=n}getCaretRect(){let e=this._state;if(!e?.paragraph)return null;let t=e.text,n=e.cursor;if(t.length===0){let t=e.paragraph.getLineMetrics();if(t.length===0)return null;let n=t[0];return{x:n.left,y0:0,y1:n.height}}let r,i,a=!1;n===0?(r=0,i=1,a=e.textDirection===`RTL`):n>=t.length?(r=t.length-1,i=t.length,a=e.textDirection!==`RTL`):(r=n,i=n+1);let o=e.paragraph.getRectsForRange(r,i,this.ck.RectHeightStyle.Max,this.ck.RectWidthStyle.Tight);if(o.length===0)return null;let[s,c,l,u]=o[0].rect;return{x:a?l:s,y0:c,y1:u}}getSelectionRects(){let e=this._state;if(!e?.paragraph)return[];let t=this.getSelectionRange();return t?e.paragraph.getRectsForRange(t[0],t[1],this.ck.RectHeightStyle.Max,this.ck.RectWidthStyle.Tight).map(e=>{let[t,n,r,i]=e.rect;return{x:t,y:n,width:r-t,height:i-n}}):[]}};function Km(e){return/\s|[.,;:!?()[\]{}"'`<>/\\|@#$%^&*~+=\-_]/.test(e)}var qm=class{undoStack=[];redoStack=[];batchEntries=null;batchLabel=``;apply(e){e.forward(),this.batchEntries?this.batchEntries.push(e):(this.undoStack.push(e),this.redoStack=[])}push(e){this.batchEntries?this.batchEntries.push(e):(this.undoStack.push(e),this.redoStack=[])}undo(){let e=this.undoStack.pop();return e?(e.inverse(),this.redoStack.push(e),e.label):null}redo(){let e=this.redoStack.pop();return e?(e.forward(),this.undoStack.push(e),e.label):null}beginBatch(e){this.batchLabel=e,this.batchEntries=[]}commitBatch(){if(!this.batchEntries||this.batchEntries.length===0){this.batchEntries=null;return}let e=this.batchEntries,t=this.batchLabel;this.batchEntries=null,this.undoStack.push({label:t,forward:()=>e.forEach(e=>e.forward()),inverse:()=>[...e].reverse().forEach(e=>e.inverse())}),this.redoStack=[]}clear(){this.undoStack=[],this.redoStack=[],this.batchEntries=null}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}get undoLabel(){return this.undoStack.at(-1)?.label??null}get redoLabel(){return this.redoStack.at(-1)?.label??null}};function Jm(e,t,n,r){return r===`min`?e:r===`center`?(e+t)/2-n/2:t-n}function Ym(e,t,n,r){let i=t.parentId?e.graph.getNode(t.parentId):void 0,a=i?.width??0,o=i?.height??0;n===`horizontal`?e.graph.updateNode(t.id,{x:Jm(0,a,t.width,r)}):e.graph.updateNode(t.id,{y:Jm(0,o,t.height,r)})}function Xm(e,t,n,r){let i=new Map;for(let n of t)i.set(n.id,e.graph.getAbsolutePosition(n.id));let a=c(t,e=>i.get(e)??{x:0,y:0}),o=a.x,s=a.y,l=a.x+a.width,u=a.y+a.height;for(let a of t){if(!i.get(a.id))continue;let t=a.parentId?e.graph.getAbsolutePosition(a.parentId):{x:0,y:0};if(n===`horizontal`){let n=Jm(o,l,a.width,r);e.graph.updateNode(a.id,{x:n-t.x})}else{let n=Jm(s,u,a.height,r);e.graph.updateNode(a.id,{y:n-t.y})}}}function Zm(e){function t(t,n,r){if(t.length===0)return;let i=t.map(t=>e.graph.getNode(t)).filter(e=>e!=null);if(i.length===0)return;let a=new Map;for(let e of i)a.set(e.id,{x:e.x,y:e.y});i.length===1?Ym(e,i[0],n,r):Xm(e,i,n,r);let o=new Map;for(let e of i)o.set(e.id,{x:e.x,y:e.y});e.undo.push({label:`Align`,forward:()=>{for(let[t,n]of o)e.graph.updateNode(t,n),e.runLayoutForNode(t)},inverse:()=>{for(let[t,n]of a)e.graph.updateNode(t,n),e.runLayoutForNode(t)}});for(let n of t)e.runLayoutForNode(n);e.requestRender()}function n(t,n){if(t.length===0)return;let r=new Map;for(let i of t){let t=e.graph.getNode(i);if(!t)continue;r.set(i,{flipX:t.flipX,flipY:t.flipY});let a=n===`horizontal`?{flipX:!t.flipX}:{flipY:!t.flipY};e.graph.updateNode(i,a)}let i=new Map;for(let[t]of r){let n=e.graph.getNode(t);n&&i.set(t,{flipX:n.flipX,flipY:n.flipY})}e.undo.push({label:`Flip`,forward:()=>{for(let[t,n]of i)e.graph.updateNode(t,n)},inverse:()=>{for(let[t,n]of r)e.graph.updateNode(t,n)}}),e.requestRender()}function r(t,n){if(t.length===0)return;let r=new Map;for(let i of t){let t=e.graph.getNode(i);t&&(r.set(i,t.rotation),e.graph.updateNode(i,{rotation:((t.rotation+n)%360+360)%360}))}let i=new Map;for(let[t]of r){let n=e.graph.getNode(t);n&&i.set(t,n.rotation)}e.undo.push({label:`Rotate`,forward:()=>{for(let[t,n]of i)e.graph.updateNode(t,{rotation:n})},inverse:()=>{for(let[t,n]of r)e.graph.updateNode(t,{rotation:n})}}),e.requestRender()}return{alignNodes:t,flipNodes:n,rotateNodes:r}}var Qm=Symbol(`mixed`);function $m(e,t){let n=Ke[e]??`Regular`;return t?`${n} Italic`:n}var eh=Object.fromEntries([...Object.entries(Ke).map(([e,t])=>[t.toLowerCase(),Number(e)]),[`ultra light`,200],[``,400],[`demi bold`,600],[`ultra bold`,800],[`heavy`,900]]);function th(e){let t=e.toLowerCase(),n=t.includes(`italic`);return{weight:eh[t.replace(/italic/i,``).trim()]??400,italic:n}}var Q=Symbol(`id`),$=Symbol(`graph`),nh=Symbol(`api`),rh=`open-pencil`,ih=class{[Q];[$];[nh];constructor(e,t,n){this[Q]=e,this[$]=t,this[nh]=n}_raw(){let e=this[$].getNode(this[Q]);if(!e)throw Error(`Node ${this[Q]} has been removed`);return e}_parentLayout(){let e=this._raw();if(!e.parentId)return`NONE`;let t=this[$].getNode(e.parentId);if(!t)return`NONE`;let n=t.layoutMode;return n===`HORIZONTAL`||n===`VERTICAL`?n:`NONE`}get id(){return this[Q]}get type(){return this._raw().type}get name(){return this._raw().name}set name(e){this[$].updateNode(this[Q],{name:e})}get removed(){return!this[$].getNode(this[Q])}get x(){return this._raw().x}set x(e){this[$].updateNode(this[Q],{x:e})}get y(){return this._raw().y}set y(e){this[$].updateNode(this[Q],{y:e})}get width(){return this._raw().width}get height(){return this._raw().height}get rotation(){return this._raw().rotation}set rotation(e){this[$].updateNode(this[Q],{rotation:e})}resize(e,t){this[$].updateNode(this[Q],{width:e,height:t})}resizeWithoutConstraints(e,t){this.resize(e,t)}get absoluteTransform(){let e=this[$].getAbsolutePosition(this[Q]);return[[1,0,e.x],[0,1,e.y]]}get absoluteBoundingBox(){return this[$].getAbsoluteBounds(this[Q])}get absoluteRenderBounds(){return this.absoluteBoundingBox}get fills(){return Object.freeze(b(this._raw().fills))}set fills(e){this[$].updateNode(this[Q],{fills:e.map(e=>({...e,color:Ae(e.color),gradientStops:e.gradientStops?.map(e=>({...e,color:Ae(e.color)}))}))})}get strokes(){return Object.freeze(p(this._raw().strokes))}set strokes(e){this[$].updateNode(this[Q],{strokes:e.map(e=>({...e,color:Ae(e.color)}))})}get effects(){return Object.freeze(x(this._raw().effects))}set effects(e){this[$].updateNode(this[Q],{effects:e.map(e=>({...e,color:Ae(e.color)}))})}get opacity(){return this._raw().opacity}set opacity(e){this[$].updateNode(this[Q],{opacity:e})}get visible(){return this._raw().visible}set visible(e){this[$].updateNode(this[Q],{visible:e})}get locked(){return this._raw().locked}set locked(e){this[$].updateNode(this[Q],{locked:e})}get blendMode(){return this._raw().blendMode}set blendMode(e){this[$].updateNode(this[Q],{blendMode:e})}get clipsContent(){return this._raw().clipsContent}set clipsContent(e){this[$].updateNode(this[Q],{clipsContent:e})}get cornerRadius(){let e=this._raw();return e.independentCorners?Qm:e.cornerRadius}set cornerRadius(e){e!==Qm&&this[$].updateNode(this[Q],{cornerRadius:e,topLeftRadius:e,topRightRadius:e,bottomRightRadius:e,bottomLeftRadius:e,independentCorners:!1})}get topLeftRadius(){return this._raw().topLeftRadius}set topLeftRadius(e){this[$].updateNode(this[Q],{topLeftRadius:e,independentCorners:!0})}get topRightRadius(){return this._raw().topRightRadius}set topRightRadius(e){this[$].updateNode(this[Q],{topRightRadius:e,independentCorners:!0})}get bottomLeftRadius(){return this._raw().bottomLeftRadius}set bottomLeftRadius(e){this[$].updateNode(this[Q],{bottomLeftRadius:e,independentCorners:!0})}get bottomRightRadius(){return this._raw().bottomRightRadius}set bottomRightRadius(e){this[$].updateNode(this[Q],{bottomRightRadius:e,independentCorners:!0})}get cornerSmoothing(){return this._raw().cornerSmoothing}set cornerSmoothing(e){this[$].updateNode(this[Q],{cornerSmoothing:e})}get strokeWeight(){let e=this._raw().strokes;return e.length>0?e[0].weight:0}set strokeWeight(e){let t=this._raw();if(t.strokes.length>0){let n=p(t.strokes);n[0].weight=e,this[$].updateNode(this[Q],{strokes:n})}}get strokeAlign(){let e=this._raw().strokes;return e.length>0?e[0].align:`INSIDE`}set strokeAlign(e){let t=this._raw();if(t.strokes.length>0){let n=p(t.strokes);n[0].align=e,this[$].updateNode(this[Q],{strokes:n})}}get dashPattern(){return Object.freeze([...this._raw().dashPattern])}set dashPattern(e){this[$].updateNode(this[Q],{dashPattern:[...e]})}get strokeCap(){return this._raw().strokeCap}set strokeCap(e){this[$].updateNode(this[Q],{strokeCap:e})}get strokeJoin(){return this._raw().strokeJoin}set strokeJoin(e){this[$].updateNode(this[Q],{strokeJoin:e})}get strokeMiterLimit(){return this._raw().strokeMiterLimit}set strokeMiterLimit(e){this[$].updateNode(this[Q],{strokeMiterLimit:e})}get strokeTopWeight(){return this._raw().borderTopWeight}set strokeTopWeight(e){this[$].updateNode(this[Q],{borderTopWeight:e,independentStrokeWeights:!0})}get strokeBottomWeight(){return this._raw().borderBottomWeight}set strokeBottomWeight(e){this[$].updateNode(this[Q],{borderBottomWeight:e,independentStrokeWeights:!0})}get strokeLeftWeight(){return this._raw().borderLeftWeight}set strokeLeftWeight(e){this[$].updateNode(this[Q],{borderLeftWeight:e,independentStrokeWeights:!0})}get strokeRightWeight(){return this._raw().borderRightWeight}set strokeRightWeight(e){this[$].updateNode(this[Q],{borderRightWeight:e,independentStrokeWeights:!0})}get characters(){return this._raw().text}set characters(e){this[$].updateNode(this[Q],{text:e})}get fontSize(){return this._raw().fontSize}set fontSize(e){this[$].updateNode(this[Q],{fontSize:e})}get fontName(){let e=this._raw();return{family:e.fontFamily,style:$m(e.fontWeight,e.italic)}}set fontName(e){let{weight:t,italic:n}=th(e.style);this[$].updateNode(this[Q],{fontFamily:e.family,fontWeight:t,italic:n})}get fontWeight(){return this._raw().fontWeight}set fontWeight(e){this[$].updateNode(this[Q],{fontWeight:e})}get textAlignHorizontal(){return this._raw().textAlignHorizontal}set textAlignHorizontal(e){this[$].updateNode(this[Q],{textAlignHorizontal:e})}get textDirection(){return this._raw().textDirection}set textDirection(e){this[$].updateNode(this[Q],{textDirection:e})}get textAlignVertical(){return this._raw().textAlignVertical}set textAlignVertical(e){this[$].updateNode(this[Q],{textAlignVertical:e})}get textAutoResize(){return this._raw().textAutoResize}set textAutoResize(e){this[$].updateNode(this[Q],{textAutoResize:e})}get letterSpacing(){return this._raw().letterSpacing}set letterSpacing(e){this[$].updateNode(this[Q],{letterSpacing:e})}get lineHeight(){return this._raw().lineHeight}set lineHeight(e){this[$].updateNode(this[Q],{lineHeight:e})}get textCase(){return this._raw().textCase}set textCase(e){this[$].updateNode(this[Q],{textCase:e})}get textDecoration(){return this._raw().textDecoration}set textDecoration(e){this[$].updateNode(this[Q],{textDecoration:e})}get maxLines(){return this._raw().maxLines}set maxLines(e){this[$].updateNode(this[Q],{maxLines:e})}get textTruncation(){return this._raw().textTruncation}set textTruncation(e){this[$].updateNode(this[Q],{textTruncation:e})}get autoRename(){return this._raw().autoRename}set autoRename(e){this[$].updateNode(this[Q],{autoRename:e})}insertCharacters(e,t){let n=this._raw(),r=n.text.slice(0,e)+t+n.text.slice(e);this[$].updateNode(this[Q],{text:r})}deleteCharacters(e,t){let n=this._raw(),r=n.text.slice(0,e)+n.text.slice(t);this[$].updateNode(this[Q],{text:r})}get layoutMode(){return this._raw().layoutMode}set layoutMode(e){this[$].updateNode(this[Q],{layoutMode:e})}get layoutDirection(){let e=this._raw();return Object.hasOwn(e,`layoutDirection`)?e.layoutDirection:`AUTO`}set layoutDirection(e){this[$].updateNode(this[Q],{layoutDirection:e})}get primaryAxisAlignItems(){return this._raw().primaryAxisAlign}set primaryAxisAlignItems(e){this[$].updateNode(this[Q],{primaryAxisAlign:e})}get counterAxisAlignItems(){return this._raw().counterAxisAlign}set counterAxisAlignItems(e){this[$].updateNode(this[Q],{counterAxisAlign:e})}get itemSpacing(){return this._raw().itemSpacing}set itemSpacing(e){this[$].updateNode(this[Q],{itemSpacing:e})}get counterAxisSpacing(){return this._raw().counterAxisSpacing}set counterAxisSpacing(e){this[$].updateNode(this[Q],{counterAxisSpacing:e})}get paddingTop(){return this._raw().paddingTop}set paddingTop(e){this[$].updateNode(this[Q],{paddingTop:e})}get paddingRight(){return this._raw().paddingRight}set paddingRight(e){this[$].updateNode(this[Q],{paddingRight:e})}get paddingBottom(){return this._raw().paddingBottom}set paddingBottom(e){this[$].updateNode(this[Q],{paddingBottom:e})}get paddingLeft(){return this._raw().paddingLeft}set paddingLeft(e){this[$].updateNode(this[Q],{paddingLeft:e})}get layoutWrap(){return this._raw().layoutWrap}set layoutWrap(e){this[$].updateNode(this[Q],{layoutWrap:e})}get primaryAxisSizingMode(){return this._raw().primaryAxisSizing===`HUG`?`AUTO`:this._raw().primaryAxisSizing}set primaryAxisSizingMode(e){let t=e===`AUTO`?`HUG`:e;this[$].updateNode(this[Q],{primaryAxisSizing:t})}get counterAxisSizingMode(){return this._raw().counterAxisSizing===`HUG`?`AUTO`:this._raw().counterAxisSizing}set counterAxisSizingMode(e){let t=e===`AUTO`?`HUG`:e;this[$].updateNode(this[Q],{counterAxisSizing:t})}get counterAxisAlignContent(){return this._raw().counterAxisAlignContent}set counterAxisAlignContent(e){this[$].updateNode(this[Q],{counterAxisAlignContent:e})}get itemReverseZIndex(){return this._raw().itemReverseZIndex}set itemReverseZIndex(e){this[$].updateNode(this[Q],{itemReverseZIndex:e})}get strokesIncludedInLayout(){return this._raw().strokesIncludedInLayout}set strokesIncludedInLayout(e){this[$].updateNode(this[Q],{strokesIncludedInLayout:e})}get layoutPositioning(){return this._raw().layoutPositioning}set layoutPositioning(e){this[$].updateNode(this[Q],{layoutPositioning:e})}get layoutGrow(){return this._raw().layoutGrow}set layoutGrow(e){this[$].updateNode(this[Q],{layoutGrow:e})}get layoutAlign(){let e=this._raw();return e.layoutAlignSelf===`AUTO`?`INHERIT`:e.layoutAlignSelf}set layoutAlign(e){let t=e===`INHERIT`?`AUTO`:e;this[$].updateNode(this[Q],{layoutAlignSelf:t})}get layoutSizingHorizontal(){let e=this._raw(),t=e.layoutMode===`NONE`?this._parentLayout():e.layoutMode;return t===`NONE`?`FIXED`:t===`HORIZONTAL`?e.primaryAxisSizing:e.counterAxisSizing}set layoutSizingHorizontal(e){let t=this._raw(),n=t.layoutMode===`NONE`?this._parentLayout():t.layoutMode,r=this._parentLayout()===`HORIZONTAL`,i=n===`VERTICAL`?{counterAxisSizing:e}:{primaryAxisSizing:e};r&&(i.layoutGrow=+(e===`FILL`)),this[$].updateNode(this[Q],i)}get layoutSizingVertical(){let e=this._raw(),t=e.layoutMode===`NONE`?this._parentLayout():e.layoutMode;return t===`NONE`?`FIXED`:t===`VERTICAL`?e.primaryAxisSizing:e.counterAxisSizing}set layoutSizingVertical(e){let t=this._raw(),n=t.layoutMode===`NONE`?this._parentLayout():t.layoutMode,r=this._parentLayout()===`VERTICAL`,i=n===`HORIZONTAL`?{counterAxisSizing:e}:{primaryAxisSizing:e};r&&(i.layoutGrow=+(e===`FILL`)),this[$].updateNode(this[Q],i)}get constraints(){let e=this._raw();return{horizontal:e.horizontalConstraint,vertical:e.verticalConstraint}}set constraints(e){this[$].updateNode(this[Q],{horizontalConstraint:e.horizontal,verticalConstraint:e.vertical})}get minWidth(){return this._raw().minWidth}set minWidth(e){this[$].updateNode(this[Q],{minWidth:e})}get maxWidth(){return this._raw().maxWidth}set maxWidth(e){this[$].updateNode(this[Q],{maxWidth:e})}get minHeight(){return this._raw().minHeight}set minHeight(e){this[$].updateNode(this[Q],{minHeight:e})}get maxHeight(){return this._raw().maxHeight}set maxHeight(e){this[$].updateNode(this[Q],{maxHeight:e})}get isMask(){return this._raw().isMask}set isMask(e){this[$].updateNode(this[Q],{isMask:e})}get maskType(){return this._raw().maskType}set maskType(e){this[$].updateNode(this[Q],{maskType:e})}get expanded(){return this._raw().expanded}set expanded(e){this[$].updateNode(this[Q],{expanded:e})}get mainComponent(){let e=this._raw();if(!e.componentId)return null;let t=this[$].getNode(e.componentId);return t?this[nh].wrapNode(t.id):null}createInstance(){let e=this._raw();if(e.type!==`COMPONENT`)throw Error(`createInstance() can only be called on components`);let t=this[nh].currentPageId,n=this[$].createInstance(e.id,t);if(!n)throw Error(`Failed to create instance`);return this[nh].wrapNode(n.id)}get parent(){let e=this._raw();return e.parentId?this[nh].wrapNode(e.parentId):null}get children(){return this[$].getChildren(this[Q]).map(e=>this[nh].wrapNode(e.id))}appendChild(e){this[$].reparentNode(e[Q],this[Q])}insertChild(e,t){this[$].reparentNode(t[Q],this[Q]),this[$].reorderChild(t[Q],this[Q],e)}clone(){let e=this._raw().parentId??this[nh].currentPageId,t=this[$].cloneTree(this[Q],e);if(!t)throw Error(`Failed to clone node ${this[Q]}`);return this[nh].wrapNode(t.id)}remove(){this[$].deleteNode(this[Q])}findAll(e){let t=[],n=r=>{for(let i of this[$].getChildren(r)){let r=this[nh].wrapNode(i.id);(!e||e(r))&&t.push(r),n(i.id)}};return n(this[Q]),t}findOne(e){let t=n=>{for(let r of this[$].getChildren(n)){let n=this[nh].wrapNode(r.id);if(e(n))return n;let i=t(r.id);if(i)return i}return null};return t(this[Q])}findChild(e){for(let t of this[$].getChildren(this[Q])){let n=this[nh].wrapNode(t.id);if(e(n))return n}return null}findChildren(e){return this[$].getChildren(this[Q]).map(e=>this[nh].wrapNode(e.id)).filter(t=>!e||e(t))}findAllWithCriteria(e){let t=e.types?new Set(e.types):null;return this.findAll(e=>!t||t.has(e.type))}getPluginData(e){return this._raw().pluginData.find(t=>t.pluginId===rh&&t.key===e)?.value??``}setPluginData(e,t){let n=this._raw().pluginData.filter(t=>!(t.pluginId===rh&&t.key===e));t!==``&&n.push({pluginId:rh,key:e,value:t}),this[$].updateNode(this[Q],{pluginData:n})}getPluginDataKeys(){return this._raw().pluginData.filter(e=>e.pluginId===rh).map(e=>e.key)}getSharedPluginData(e,t){return this._raw().sharedPluginData.find(n=>n.namespace===e&&n.key===t)?.value??``}setSharedPluginData(e,t,n){let r=this._raw().sharedPluginData.filter(n=>!(n.namespace===e&&n.key===t));n!==``&&r.push({namespace:e,key:t,value:n}),this[$].updateNode(this[Q],{sharedPluginData:r})}getSharedPluginDataKeys(e){return this._raw().sharedPluginData.filter(t=>t.namespace===e).map(e=>e.key)}getFillOkHCL(e=0){return v(this._raw(),e)}setFillOkHCL(e,t=0){this[$].updateNode(this[Q],r(this._raw(),t,e))}getStrokeOkHCL(e=0){return D(this._raw(),e)}setStrokeOkHCL(e,t=0){this[$].updateNode(this[Q],O(this._raw(),t,e))}toJSON(e,t=0){let n=this._raw(),r={id:n.id,type:n.type,name:n.name,x:n.x,y:n.y,width:n.width,height:n.height};n.fills.length>0&&(r.fills=n.fills),n.strokes.length>0&&(r.strokes=n.strokes),n.effects.length>0&&(r.effects=n.effects),n.opacity!==1&&(r.opacity=n.opacity),n.cornerRadius>0&&(r.cornerRadius=n.cornerRadius),n.visible||(r.visible=!1),n.text&&(r.characters=n.text),n.type===`TEXT`&&(r.textDirection=n.textDirection),n.layoutMode!==`NONE`&&(r.layoutMode=n.layoutMode,r.layoutDirection=n.layoutDirection,r.itemSpacing=n.itemSpacing);let i=this[$].getChildren(this[Q]);return i.length>0&&(e!==void 0&&t>=e?r.childCount=i.length:r.children=i.map(n=>this[nh].wrapNode(n.id).toJSON(e,t+1))),r}toString(){let e=this._raw();return`[${e.type} "${e.name}" ${e.id}]`}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.toString()}};function ah(e){let t=2166136261,n=2166136261,r=2166136261,i=2166136261,a=2166136261;for(let o=0;o<e.length;o++){let s=e[o];switch(o%5){case 0:t^=s,t=Math.imul(t,16777619)>>>0;break;case 1:n^=s,n=Math.imul(n,16777619)>>>0;break;case 2:r^=s,r=Math.imul(r,16777619)>>>0;break;case 3:i^=s,i=Math.imul(i,16777619)>>>0;break;case 4:a^=s,a=Math.imul(a,16777619)>>>0;break}}return[t,n,r,i,a].map(e=>e.toString(16).padStart(8,`0`)).join(``)}var oh=class{graph;_currentPageId;_selection=[];_nodeCache=new Map;_pageProxies=new WeakSet;mixed=Qm;constructor(e){this.graph=e;let t=e.getPages();this._currentPageId=t[0]?.id??e.rootId}get currentPageId(){return this._currentPageId}wrapNode(e){let t=this._nodeCache.get(e);return t||(t=new ih(e,this.graph,this),this._nodeCache.set(e,t)),t}_ensurePageProxy(e){return this._pageProxies.has(e)||(Object.defineProperty(e,"selection",{get:()=>this._selection,set:e=>{this._selection=e},enumerable:!0,configurable:!0}),this._pageProxies.add(e)),e}get root(){return this.wrapNode(this.graph.rootId)}get currentPage(){return this._ensurePageProxy(this.wrapNode(this._currentPageId))}set currentPage(e){this._currentPageId=e[Q]}getNodeById(e){return this.graph.getNode(e)?this.wrapNode(e):null}_createNode(e){let t=this.graph.createNode(e,this._currentPageId);return this.wrapNode(t.id)}createFrame(){return this._createNode(`FRAME`)}createRectangle(){return this._createNode(`RECTANGLE`)}createEllipse(){return this._createNode(`ELLIPSE`)}createText(){return this._createNode(`TEXT`)}createLine(){return this._createNode(`LINE`)}createPolygon(){return this._createNode(`POLYGON`)}createStar(){return this._createNode(`STAR`)}createVector(){return this._createNode(`VECTOR`)}createComponent(){return this._createNode(`COMPONENT`)}createSection(){return this._createNode(`SECTION`)}createPage(){let e=this.graph.addPage(`Page`);return this.wrapNode(e.id)}group(e,t){let n=this.graph.createNode(`GROUP`,t[Q]);for(let t of e)this.graph.reparentNode(t[Q],n.id);return this.wrapNode(n.id)}ungroup(e){let t=this.graph.getNode(e[Q]);if(t?.type!==`GROUP`)return;let n=t.parentId??this._currentPageId;for(let e of Array.from(t.childIds))this.graph.reparentNode(e,n);this.graph.deleteNode(e[Q])}createComponentFromNode(e){let t=this.graph.getNode(e[Q]);if(!t)throw Error(`Node not found`);let n=t.parentId??this._currentPageId,r=this.graph.createNode(`COMPONENT`,n);this.graph.updateNode(r.id,{name:t.name,width:t.width,height:t.height,x:t.x,y:t.y,fills:b(t.fills),strokes:p(t.strokes),effects:x(t.effects),cornerRadius:t.cornerRadius,topLeftRadius:t.topLeftRadius,topRightRadius:t.topRightRadius,bottomRightRadius:t.bottomRightRadius,bottomLeftRadius:t.bottomLeftRadius,independentCorners:t.independentCorners,opacity:t.opacity,layoutMode:t.layoutMode,primaryAxisAlign:t.primaryAxisAlign,counterAxisAlign:t.counterAxisAlign,itemSpacing:t.itemSpacing,paddingTop:t.paddingTop,paddingRight:t.paddingRight,paddingBottom:t.paddingBottom,paddingLeft:t.paddingLeft,pluginData:structuredClone(t.pluginData),sharedPluginData:structuredClone(t.sharedPluginData),pluginRelaunchData:structuredClone(t.pluginRelaunchData)});for(let e of t.childIds)this.graph.cloneTree(e,r.id);return this.graph.deleteNode(e[Q]),this.wrapNode(r.id)}getVariableById(e){return this.graph.variables.get(e)??null}getLocalVariables(e){let t=[...this.graph.variables.values()];return e?t.filter(t=>t.type===e):t}getLocalVariableCollections(){return[...this.graph.variableCollections.values()]}getVariableCollectionById(e){return this.graph.variableCollections.get(e)??null}createVariable(e,t,n,r){return this.graph.createVariable(e,t,n,r)}setVariableValue(e,t,n){let r=this.graph.variables.get(e);if(!r)throw Error(`Variable "${e}" not found`);r.valuesByMode[t]=n}deleteVariable(e){this.graph.removeVariable(e)}createVariableCollection(e){return this.graph.createCollection(e)}deleteVariableCollection(e){this.graph.removeCollection(e)}bindVariable(e,t,n){this.graph.bindVariable(e,t,n)}unbindVariable(e,t){this.graph.unbindVariable(e,t)}booleanOperation(e,t){if(t.length<2)throw Error(`Need at least 2 nodes for boolean operation`);let n=t.map(e=>this.graph.getNode(e)),r=n[0];if(!r||n.some(e=>!e))throw Error(`One or more nodes not found`);let i=r.parentId??this._currentPageId,a=this.graph.createNode(`GROUP`,i,{name:`Boolean ${e.toLowerCase()}`,x:r.x,y:r.y,width:r.width,height:r.height});for(let e of t)this.graph.reparentNode(e,a.id);return this.wrapNode(a.id)}flattenNode(e){if(e.length===0)throw Error(`Need at least 1 node to flatten`);let t=this.graph.getNode(e[0]);if(!t)throw Error(`Node not found`);let n=t.parentId??this._currentPageId,r=this.graph.createNode(`VECTOR`,n,{name:`Flatten`,x:t.x,y:t.y,width:t.width,height:t.height,fills:b(t.fills)});for(let t of e)this.graph.deleteNode(t);return this.wrapNode(r.id)}_viewport={x:0,y:0,zoom:1};get viewport(){return{center:{x:this._viewport.x,y:this._viewport.y},zoom:this._viewport.zoom,scrollAndZoomIntoView:e=>{let t=l(e.map(e=>e.absoluteBoundingBox));if(t.width===0&&t.height===0&&e.length===0)return;let n=t.width+160,r=t.height+160,i=de?window.innerWidth:1280,a=de?window.innerHeight:720,o=Math.min(i/n,a/r,1);this._viewport={x:t.x+t.width/2,y:t.y+t.height/2,zoom:o}}}}set viewport(e){this._viewport={x:e.center.x,y:e.center.y,zoom:e.zoom}}createImage(e){let t=ah(e);return this.graph.images.set(t,e),{hash:t}}async loadFontAsync(e){}notify(e){return typeof console<`u`&&console.log(`[figma.notify] ${e}`),{cancel(){}}}commitUndo(){}triggerUndo(){}exportImage;saveFile},sh=[`drawArrays`,`drawElements`,`drawArraysInstanced`,`drawElementsInstanced`],ch=class{count=0;originals=new Map;gl;constructor(e){if(this.gl=e,e)for(let t of sh){let n=e[t].bind(e);this.originals.set(t,n),e[t]=(...e)=>{this.count++,n(...e)}}}reset(){let e=this.count;return this.count=0,e}destroy(){let e=this.gl;if(e){for(let[t,n]of this.originals)e[t]=n;this.originals.clear()}}},lh=typeof performance<`u`,uh=class{stack=[];roots=[];frameStart=0;begin(e,t,n,r){let i={nodeId:e,name:t,type:n,depth:this.stack.length,startTime:lh?performance.now()-this.frameStart:0,endTime:0,selfTime:0,drawCalls:0,culled:r,children:[]};this.stack.push(i)}end(e){let t=this.stack.pop();if(!t)return;t.endTime=lh?performance.now()-this.frameStart:0,t.drawCalls=e;let n=0;for(let e of t.children)n+=e.endTime-e.startTime;t.selfTime=t.endTime-t.startTime-n;let r=this.stack[this.stack.length-1];r?r.children.push(t):this.roots.push(t)}reset(e){this.stack.length=0,this.roots.length=0,this.frameStart=e}getRootProfiles(){return this.roots}};function dh(e){let t=[],n=new Map,r=[];function i(e,r){let i=`${e}\0${r}`,a=n.get(i);return a===void 0&&(a=t.length,t.push({name:`${r} (${e})`}),n.set(i,a)),a}function a(e){let t=i(e.nodeId,e.name);r.push({type:`O`,at:e.startTime,frame:t});for(let t of e.children)a(t);r.push({type:`C`,at:e.endTime,frame:t})}for(let t of e.rootProfiles)a(t);return JSON.stringify({$schema:`https://www.speedscope.app/file-format-schema.json`,shared:{frames:t},profiles:[{type:`evented`,name:`Frame Render`,unit:`milliseconds`,startValue:0,endValue:e.totalTimeMs,events:r}]},null,2)}var fh=120,ph=typeof performance<`u`,mh=class{frameTime=0;cpuTime=0;gpuTime=0;minFrameTime=1/0;maxFrameTime=0;avgFrameTime=0;minCpuTime=1/0;maxCpuTime=0;avgCpuTime=0;minGpuTime=1/0;maxGpuTime=0;avgGpuTime=0;smoothedFps=0;totalNodes=0;culledNodes=0;drawCalls=0;scenePictureCacheHit=!1;frameTimeBuffer=new Float64Array(fh);cpuTimeBuffer=new Float64Array(fh);gpuTimeBuffer=new Float64Array(fh);bufferIndex=0;bufferCount=0;lastTimestamp=0;recordFrame(e){let t=ph?performance.now():0;this.lastTimestamp>0&&(this.frameTime=t-this.lastTimestamp),this.lastTimestamp=t,this.cpuTime=e;let n=this.bufferIndex;this.frameTimeBuffer[n]=this.frameTime,this.cpuTimeBuffer[n]=this.cpuTime,this.gpuTimeBuffer[n]=this.gpuTime,this.bufferIndex=(n+1)%fh,this.bufferCount<fh&&this.bufferCount++,this.computeStats()}getFrameTimeHistory(){return this.frameTimeBuffer}getCpuTimeHistory(){return this.cpuTimeBuffer}getGpuTimeHistory(){return this.gpuTimeBuffer}getBufferIndex(){return this.bufferIndex}getBufferCount(){return this.bufferCount}computeStats(){let e=this.bufferCount;if(e===0)return;let t=0,n=1/0,r=0,i=0,a=1/0,o=0,s=0,c=1/0,l=0;for(let u=0;u<e;u++){let e=this.frameTimeBuffer[u];t+=e,e<n&&(n=e),e>r&&(r=e);let d=this.cpuTimeBuffer[u];i+=d,d<a&&(a=d),d>o&&(o=d);let f=this.gpuTimeBuffer[u];s+=f,f<c&&(c=f),f>l&&(l=f)}this.minFrameTime=n,this.maxFrameTime=r,this.avgFrameTime=t/e,this.minCpuTime=a,this.maxCpuTime=o,this.avgCpuTime=i/e,this.minGpuTime=c,this.maxGpuTime=l,this.avgGpuTime=s/e,this.smoothedFps=this.avgFrameTime>0?1e3/this.avgFrameTime:0}},hh=4,gh=class{gl;ext=null;pending=[];activeQuery=null;_lastGpuTimeMs=NaN;get available(){return this.ext!==null}get lastGpuTimeMs(){return this._lastGpuTimeMs}constructor(e){this.gl=e,e&&(this.ext=e.getExtension(`EXT_disjoint_timer_query_webgl2`)??null)}beginFrame(){if(!this.gl||!this.ext||this.pending.length>=hh)return;let e=this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,e),this.activeQuery=e}endFrame(){!this.gl||!this.ext||!this.activeQuery||(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.activeQuery),this.activeQuery=null)}pollResults(){if(!this.gl||!this.ext)return null;let e=this.gl.getParameter(this.ext.GPU_DISJOINT_EXT),t=null,n=[];for(let r of this.pending)if(this.gl.getQueryParameter(r,this.gl.QUERY_RESULT_AVAILABLE)){if(!e){let e=this.gl.getQueryParameter(r,this.gl.QUERY_RESULT);this._lastGpuTimeMs=e/1e6,t=this._lastGpuTimeMs}this.gl.deleteQuery(r)}else n.push(r);return this.pending=n,t}destroy(){if(this.gl){this.activeQuery&&=(this.ext&&this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.gl.deleteQuery(this.activeQuery),null);for(let e of this.pending)this.gl.deleteQuery(e);this.pending=[]}}},_h=120,vh=13,yh=6,bh=2,xh=40,Sh=50,Ch=16.67,wh=16.7,Th=33.3,Eh=4,Dh=20,Oh=6,kh=10,Ah=_h*2.5,jh=130,Mh=Math.max(jh*2,Ah)+yh*2,Nh=class{ck;bgPaint;textPaint;dimTextPaint;greenPaint;yellowPaint;redPaint;gpuPaint;budgetLinePaint;graphBgPaint;hudFont;constructor(e){this.ck=e,this.bgPaint=new e.Paint,this.bgPaint.setStyle(e.PaintStyle.Fill),this.bgPaint.setColor(e.Color4f(.1,.1,.1,.85)),this.bgPaint.setAntiAlias(!0),this.textPaint=new e.Paint,this.textPaint.setStyle(e.PaintStyle.Fill),this.textPaint.setColor(e.Color4f(.9,.9,.9,1)),this.textPaint.setAntiAlias(!0),this.dimTextPaint=new e.Paint,this.dimTextPaint.setStyle(e.PaintStyle.Fill),this.dimTextPaint.setColor(e.Color4f(.55,.55,.55,1)),this.dimTextPaint.setAntiAlias(!0),this.greenPaint=new e.Paint,this.greenPaint.setStyle(e.PaintStyle.Fill),this.greenPaint.setColor(e.Color4f(.3,.85,.4,1)),this.greenPaint.setAntiAlias(!0),this.yellowPaint=new e.Paint,this.yellowPaint.setStyle(e.PaintStyle.Fill),this.yellowPaint.setColor(e.Color4f(1,.85,.2,1)),this.yellowPaint.setAntiAlias(!0),this.redPaint=new e.Paint,this.redPaint.setStyle(e.PaintStyle.Fill),this.redPaint.setColor(e.Color4f(1,.3,.3,1)),this.redPaint.setAntiAlias(!0),this.gpuPaint=new e.Paint,this.gpuPaint.setStyle(e.PaintStyle.Fill),this.gpuPaint.setColor(e.Color4f(.4,.6,1,1)),this.gpuPaint.setAntiAlias(!0),this.budgetLinePaint=new e.Paint,this.budgetLinePaint.setStyle(e.PaintStyle.Stroke),this.budgetLinePaint.setStrokeWidth(1),this.budgetLinePaint.setColor(e.Color4f(1,1,1,.3)),this.budgetLinePaint.setAntiAlias(!0),this.budgetLinePaint.setPathEffect(e.PathEffect.MakeDash([3,3],0)),this.graphBgPaint=new e.Paint,this.graphBgPaint.setStyle(e.PaintStyle.Fill),this.graphBgPaint.setColor(e.Color4f(.05,.05,.05,.5)),this.graphBgPaint.setAntiAlias(!0),this.hudFont=new e.Font(null,10)}setTypeface(e){this.hudFont.delete(),this.hudFont=new this.ck.Font(e,10)}draw(e,t,n,r){let i=r?Dh:0,a=t.getBufferCount()>0,o=[`render:scene`,`render:drawPicture`,`render:recordPicture`,`render:volatile`,`render:sectionTitles`,`render:componentLabels`,`render:selection`,`render:rulers`,`render:flush`].filter(e=>(n.get(e)??0)>.01),s=(3+(o.length>0?1+o.length:0))*vh,c=a?59:0,l=s+yh*2+c,u=i+yh,d=i+yh,f=this.ck.LTRBRect(u,d,u+Mh,d+l);e.drawRRect(this.ck.RRectXY(f,Eh,Eh),this.bgPaint);let p=u+yh,m=p+jh,h=d+yh+vh,g=Math.round(t.smoothedFps),_=t.avgFrameTime.toFixed(1),v=t.avgCpuTime.toFixed(1),y=!Number.isNaN(t.avgGpuTime)&&t.avgGpuTime>0,b=y?t.avgGpuTime.toFixed(1):`n/a`,x=t.scenePictureCacheHit?`HIT`:`MISS`;if(e.drawText(`FPS: ${g} (${_}ms)`,p,h,this.textPaint,this.hudFont),e.drawText(`Nodes: ${t.totalNodes} (${t.culledNodes} culled)`,m,h,this.textPaint,this.hudFont),h+=vh,e.drawText(`CPU: ${v}ms`,p,h,this.textPaint,this.hudFont),e.drawText(`Draws: ${t.drawCalls}`,m,h,this.textPaint,this.hudFont),h+=vh,e.drawText(`GPU: ${b}${y?`ms`:``}`,p,h,this.textPaint,this.hudFont),e.drawText(`Cache: ${x}`,m,h,this.textPaint,this.hudFont),o.length>0){h+=vh,e.drawText(`Phases:`,p,h,this.dimTextPaint,this.hudFont);for(let t of o){h+=vh;let r=(n.get(t)??0).toFixed(2),i=t.replace(`render:`,``);e.drawText(`  ${i}: ${r}ms`,p,h,this.dimTextPaint,this.hudFont)}}if(a){let n=u+yh,r=h+yh;this.drawBarGraph(e,t,n,r),this.drawLegendRow(e,n,r+xh+vh-2)}}drawLegendRow(e,t,n){let r=[[this.greenPaint,`60fps`],[this.yellowPaint,`30fps`],[this.redPaint,`slow`],[this.gpuPaint,`GPU`]],i=t;for(let[t,a]of r){let r=n-Oh+1;e.drawRect(this.ck.LTRBRect(i,r,i+Oh,r+Oh),t),i+=9,e.drawText(a,i,n,this.dimTextPaint,this.hudFont),i+=a.length*5.5+kh}}drawBarGraph(e,t,n,r){let i=this.ck.LTRBRect(n,r,n+Ah,r+xh);e.drawRRect(this.ck.RRectXY(i,2,2),this.graphBgPaint);let a=t.getCpuTimeHistory(),o=t.getGpuTimeHistory(),s=t.getBufferCount(),c=t.getBufferIndex(),l=_h-s;for(let t=0;t<s;t++){let i=(c+t)%_h,s=a[i];if(s<=0)continue;let u=Math.min(s/Sh*xh,xh),d=n+(t+l)*2.5,f=r+xh-u,p;p=s<wh?this.greenPaint:s<Th?this.yellowPaint:this.redPaint,e.drawRect(this.ck.LTRBRect(d,f,d+bh,r+xh),p);let m=o[i];if(!Number.isNaN(m)&&m>0){let t=Math.min(m/Sh*xh,xh);e.drawRect(this.ck.LTRBRect(d,r+xh-t,d+bh,r+xh),this.gpuPaint)}}let u=r+xh-Ch/Sh*xh;e.drawLine(n,u,n+Ah,u,this.budgetLinePaint)}destroy(){this.bgPaint.delete(),this.textPaint.delete(),this.dimTextPaint.delete(),this.greenPaint.delete(),this.yellowPaint.delete(),this.redPaint.delete(),this.gpuPaint.delete(),this.budgetLinePaint.delete(),this.graphBgPaint.delete(),this.hudFont.delete()}};function Ph(e){return e===`frame`?`primary`:e===`render:flush`?`tertiary-dark`:e===`render:recordPicture`?`tertiary`:e.startsWith(`render:`)?`secondary`:e.startsWith(`layout:`)?`secondary-dark`:`secondary-light`}var Fh=.05,Ih=class{enabled=!1;averages=new Map;starts=new Map;beginPhase(e){!this.enabled||typeof performance>`u`||this.starts.set(e,performance.now())}endPhase(e){if(!this.enabled||typeof performance>`u`)return;let t=this.starts.get(e);if(t===void 0)return;this.starts.delete(e);let n=performance.now()-t,r=this.averages.get(e);this.averages.set(e,r===void 0?n:r+(n-r)*Fh),performance.measure(e,{start:t,detail:{devtools:{dataType:`track-entry`,track:`Renderer`,trackGroup:`OpenPencil`,color:Ph(e)}}})}clearPhases(){this.starts.clear(),this.averages.clear()}},Lh=typeof performance<`u`?()=>performance.now():()=>0,Rh=class{ck;enabled=!1;hudVisible=!1;capturing=!1;stats=new mh;phases=new Ih;gpuTimer;drawCallCounter;hud=null;typeface=null;captureStack=null;captureFrameStart=0;lastCapture=null;renderStartTime=0;constructor(e,t){this.ck=e,this.gpuTimer=new gh(t),this.drawCallCounter=new ch(t)}toggle(){this.hudVisible=!this.hudVisible,this.enabled=this.hudVisible,this.phases.enabled=this.enabled}beginFrame(){this.enabled&&(this.renderStartTime=Lh(),this.phases.beginPhase(`frame`),this.gpuTimer.beginFrame(),this.drawCallCounter.reset())}endFrame(){if(!this.enabled)return;this.gpuTimer.endFrame(),this.gpuTimer.pollResults();let e=Lh()-this.renderStartTime;this.stats.gpuTime=this.gpuTimer.lastGpuTimeMs,this.stats.drawCalls=this.drawCallCounter.count,this.stats.recordFrame(e),this.phases.endPhase(`frame`)}beginPhase(e){this.enabled&&this.phases.beginPhase(e)}endPhase(e){this.enabled&&this.phases.endPhase(e)}setNodeCounts(e,t){this.stats.totalNodes=e,this.stats.culledNodes=t}setCacheHit(e){this.stats.scenePictureCacheHit=e}beginCapture(){this.capturing=!0,this.captureStack=new uh,this.captureFrameStart=Lh(),this.captureStack.reset(this.captureFrameStart)}endCapture(){if(!this.capturing||!this.captureStack)return null;this.capturing=!1;let e={timestamp:this.captureFrameStart,totalTimeMs:Lh()-this.captureFrameStart,cpuTimeMs:this.stats.cpuTime,gpuTimeMs:this.gpuTimer.lastGpuTimeMs,totalNodes:this.stats.totalNodes,culledNodes:this.stats.culledNodes,drawCalls:this.stats.drawCalls,scenePictureCacheHit:this.stats.scenePictureCacheHit,rootProfiles:this.captureStack.getRootProfiles()};return this.lastCapture=e,this.captureStack=null,e}beginNode(e,t,n,r){this.captureStack?.begin(e,t,n,r)}endNode(e){this.captureStack?.end(this.drawCallCounter.count-e)}getLastCapture(){return this.lastCapture}exportSpeedscope(){return this.lastCapture?dh(this.lastCapture):null}downloadSpeedscope(){let e=this.exportSpeedscope();if(!e||typeof document>`u`)return;let t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`openpencil-frame-${Date.now()}.speedscope.json`,r.click(),URL.revokeObjectURL(n)}setTypeface(e){this.typeface=e,this.hud?.setTypeface(e)}drawHUD(e,t){this.hudVisible&&(this.hud||(this.hud=new Nh(this.ck),this.typeface&&this.hud.setTypeface(this.typeface)),this.hud.draw(e,this.stats,this.phases.averages,t))}destroy(){this.gpuTimer.destroy(),this.drawCallCounter.destroy(),this.hud?.destroy(),this.hud=null,this.phases.clearPhases()}};function zh(e){return e._flashPaint||(e._flashPaint=new e.ck.Paint,e._flashPaint.setStyle(e.ck.PaintStyle.Stroke),e._flashPaint.setAntiAlias(!0)),e._flashPaint}function Bh(e,t,n,r,i,a,o=0){let s=n.getNode(r);if(!s)return!1;let c=n.getAbsolutePosition(r),l=(c.x+s.width/2)*e.zoom+e.panX,u=(c.y+s.height/2)*e.zoom+e.panY,d=s.width/2*e.zoom,f=s.height/2*e.zoom,p=5+o,m=zh(e);m.setColor(e.ck.Color4f(i.r,i.g,i.b,a)),m.setStrokeWidth(2),t.save(),s.rotation!==0&&t.rotate(s.rotation,l,u);let h=e.ck.RRectXY(e.ck.LTRBRect(l-d-p,u-f-p,l+d+p,u+f+p),4,4);return t.drawRRect(h,m),t.restore(),!0}function Vh(e,t,n){let r=performance.now();for(let i of e._aiActiveNodes){let a=r%ve/ve;Bh(e,t,n,i,Te,.3+.5*(.5+.5*Math.sin(a*Math.PI*2)))}for(let i=e._aiDoneFlashes.length-1;i>=0;i--){let a=e._aiDoneFlashes[i],o=r-a.startTime;if(o>800){e._aiDoneFlashes.splice(i,1);continue}let s=o/800,c=s<.3?s/.3:1-(s-.3)/.7;Bh(e,t,n,a.nodeId,Se,c)}}function Hh(e,t,n,r,i){let a=`ds:${t},${n},${r},${i[0]},${i[1]},${i[2]},${i[3]}`,o=e.imageFilterCache.get(a);return o||(o=e.ck.ImageFilter.MakeDropShadowOnly(t,n,r,r,i,null),e.imageFilterCache.set(a,o)),o}function Uh(e,t){let n=`blur:${t}`,r=e.imageFilterCache.get(n);return r||(r=e.ck.ImageFilter.MakeBlur(t,t,e.ck.TileMode.Clamp,null),e.imageFilterCache.set(n,r)),r}function Wh(e,t){let n=`dblur:${t}`,r=e.imageFilterCache.get(n);return r||(r=e.ck.ImageFilter.MakeBlur(t,t,e.ck.TileMode.Decal,null),e.imageFilterCache.set(n,r)),r}function Gh(e,t){let n=e.maskFilterCache.get(t);return n||(n=e.ck.MaskFilter.MakeBlur(e.ck.BlurStyle.Normal,t,!0),e.maskFilterCache.set(t,n)),n}function Kh(e,t,n,r,i,a){t.save(),e.clipNodeShape(t,n,r,i),e.effectLayerPaint.setImageFilter(e.getCachedBlur(a)),t.saveLayer(e.effectLayerPaint),t.restore(),t.restore()}function qh(e,t,n,r,i){switch(n.type){case`VECTOR`:{let r=e.getFillGeometry(n);if(r)for(let n of r)t.drawPath(n,e.fillPaint);else{let r=e.getVectorPaths(n);if(r)for(let n of r)t.drawPath(n,e.fillPaint)}break}case`ELLIPSE`:n.arcData?e.drawArc(t,n,e.fillPaint):t.drawOval(r,e.fillPaint);break;case`TEXT`:e.renderText(t,n);break;case`LINE`:t.drawLine(0,0,n.width,n.height,e.fillPaint);break;case`POLYGON`:case`STAR`:{let r=e.makePolygonPath(n);t.drawPath(r,e.fillPaint),r.delete();break}default:i?t.drawRRect(e.makeRRect(n),e.fillPaint):t.drawRect(r,e.fillPaint)}}function Jh(e,t,n,r,i=0){if(e.fillPaint.setShader(null),t.type===`SOLID`){let a=e.resolveFillColor(t,i,n,r);return e.fillPaint.setColor(e.ck.Color4f(a.r,a.g,a.b,a.a)),!0}return t.type.startsWith(`GRADIENT`)&&t.gradientStops&&t.gradientTransform?(e.applyGradientFill(t,n,r),!0):t.type===`IMAGE`&&t.imageHash?e.applyImageFill(t,n,r):!1}function Yh(e,t,n,r){let i=t.gradientStops,a=t.gradientTransform;if(!i||!a)return;let o=i.map((i,a)=>{let o=e.resolveFillColorInfo({...t,type:`SOLID`,color:i.color,opacity:i.color.a,visible:!0},a,n,r).color;return e.ck.Color4f(o.r,o.g,o.b,o.a)}),s=i.map(e=>e.position),c=n.width,l=n.height;if(t.type===`GRADIENT_LINEAR`){let t=a.m02*c,n=a.m12*l,r=(a.m00+a.m02)*c,i=(a.m10+a.m12)*l,u=e.ck.Shader.MakeLinearGradient([t,n],[r,i],o,s,e.ck.TileMode.Clamp);e.fillPaint.setShader(u)}else if(t.type===`GRADIENT_RADIAL`||t.type===`GRADIENT_DIAMOND`){let t=e.ck.Matrix.multiply(e.ck.Matrix.scaled(c,l),[a.m00,a.m01,a.m02,a.m10,a.m11,a.m12,0,0,1]),n=e.ck.Shader.MakeRadialGradient([.5,.5],.5,o,s,e.ck.TileMode.Clamp,t);e.fillPaint.setShader(n)}else if(t.type===`GRADIENT_ANGULAR`){let t=e.ck.Matrix.multiply(e.ck.Matrix.scaled(c,l),[a.m00,a.m01,a.m02,a.m10,a.m11,a.m12,0,0,1]),n=e.ck.Shader.MakeSweepGradient(.5,.5,o,s,e.ck.TileMode.Clamp,t);e.fillPaint.setShader(n)}}function Xh(e,t,n,r){let i=t.imageHash;if(!i)return!1;let a=e.imageCache.get(i);if(!a){let t=r.images.get(i);if(!t)return!1;if(a=e.ck.MakeImageFromEncoded(t)??void 0,a)e.imageCache.set(i,a);else return!1}let o=a.width(),s=a.height(),c=t.imageScaleMode??`FILL`;if(c===`TILE`){let t=a.makeShaderCubic(e.ck.TileMode.Repeat,e.ck.TileMode.Repeat,1/3,1/3);return e.fillPaint.setShader(t),!0}let l,u,d,f;if(c===`CROP`&&t.imageTransform){let e=t.imageTransform;l=e.m02*o,u=e.m12*s,d=e.m00*o,f=e.m11*s}else if(c===`FIT`){let e=Math.min(n.width/o,n.height/s);d=o,f=s,l=-(n.width/e-o)/2,u=-(n.height/e-s)/2}else{let e=Math.max(n.width/o,n.height/s);d=n.width/e,f=n.height/e,l=(o-d)/2,u=(s-f)/2}let p=a.makeShaderCubic(e.ck.TileMode.Clamp,e.ck.TileMode.Clamp,1/3,1/3,e.ck.Matrix.multiply(e.ck.Matrix.scaled(n.width/d,n.height/f),e.ck.Matrix.translated(-l,-u)));return e.fillPaint.setShader(p),!0}function Zh(e,t,n,r){let i=n.arcData;if(!i)return;let a=n.width/2,o=n.height/2,s=n.width/2,c=n.height/2,l=s*i.innerRadius,u=c*i.innerRadius,d=i.startingAngle*(180/Math.PI),f=i.endingAngle*(180/Math.PI)-d,p=new e.ck.Path,m=e.ck.LTRBRect(0,0,n.width,n.height);if(i.innerRadius>0){p.addArc(m,d,f);let t=e.ck.LTRBRect(a-l,o-u,a+l,o+u),n=new e.ck.Path;n.addArc(t,d+f,-f),p.addPath(n),p.close(),n.delete()}else Math.abs(f)>=359.99?p.addOval(m):(p.moveTo(a,o),p.addArc(m,d,f),p.close());t.drawPath(p,r),p.delete()}var Qh=new Set([`COMPONENT`,`COMPONENT_SET`]);function $h(e,t,n,r,i){return e+n>=i.x&&t+r>=i.y&&e<=i.x+i.w&&t<=i.y+i.h}var eg=class{sections=[];components=[];cachedSceneVersion=-1;cachedPageId=null;update(e,t,n){n===this.cachedSceneVersion&&t===this.cachedPageId||(this.rebuild(e,t),this.cachedSceneVersion=n,this.cachedPageId=t)}invalidate(){this.cachedSceneVersion=-1,this.cachedPageId=null,this.sections=[],this.components=[]}getSections(e,t){let n=[];for(let r of this.sections){let i=e.getNode(r.nodeId);!i||!$h(r.absX,r.absY,i.width,i.height,t)||n.push({node:i,absX:r.absX,absY:r.absY,nested:r.nested})}return n}getComponents(e,t){let n=[];for(let r of this.components){let i=e.getNode(r.nodeId);!i||!$h(r.absX,r.absY,i.width,i.height,t)||n.push({node:i,absX:r.absX,absY:r.absY,inside:r.parentType===`COMPONENT_SET`})}return n}rebuild(e,t){this.sections=[],this.components=[];let n=e.getNode(t??e.rootId);n&&this.walkChildren(e,n.id,0,0,!1)}walkChildren(e,t,n,r,i){let a=e.getNode(t);if(!a)return;let o=a.type;for(let t of a.childIds){let a=e.getNode(t);if(!a||!a.visible)continue;let s=n+a.x,c=r+a.y;a.type===`SECTION`?(this.sections.push({nodeId:t,absX:s,absY:c,nested:i}),this.walkChildren(e,t,s,c,!0)):(Qh.has(a.type)&&this.components.push({nodeId:t,absX:s,absY:c,parentType:o}),a.childIds.length>0&&this.walkChildren(e,t,s,c,i))}}};function tg(e,t,n){if(!e.sectionTitleFont)return;let r=e.labelCache.getSections(n,e.worldViewport);if(r.length===0)return;let i=e.sectionTitleFont,a=i.getGlyphIDs(`…`),o=i.getGlyphWidths(a)[0];for(let{node:a,absX:s,absY:c,nested:l}of r)ng(e,t,i,a,n,s,c,l,`…`,o)}function ng(e,t,n,r,i,a,o,s,c,l){let u=a*e.zoom+e.panX,d=o*e.zoom+e.panY,f=r.width*e.zoom,p=Math.max(f,0),m=n.getGlyphIDs(r.name),h=n.getGlyphWidths(m),g=0;for(let e of h)g+=e;let _=p-16,v=r.name,y=g;if(y>_&&_>l){let e=0,t=0;for(let n=0;n<h.length&&!(e+h[n]+l>_);n++)e+=h[n],t=n+1;v=r.name.slice(0,t)+c,y=e+l}else _<=l&&(v=c,y=l);let b=Math.min(y+16,p),x=s?6:-30,S=r.fills.length>0&&r.fills[0].visible?e.resolveFillColor(r.fills[0],0,r,i):{r:.37,g:.37,b:.37,a:1};t.save(),t.translate(u,d),r.rotation!==0&&t.rotate(r.rotation,0,0),e.auxFill.setColor(e.ck.Color4f(S.r,S.g,S.b,S.a));let C=e.ck.LTRBRect(0,x,0+b,x+24);t.drawRRect(e.ck.RRectXY(C,5,5),e.auxFill);let w=.299*S.r+.587*S.g+.114*S.b;e.auxFill.setColor(w>.5?e.ck.BLACK:e.ck.WHITE);let T=x+24*.7;t.drawText(v,8,T,e.auxFill,n),t.restore()}function rg(e,t,n){if(!e.componentLabelFont)return;let r=e.labelCache.getComponents(n,e.worldViewport);if(r.length===0)return;let i=e.componentLabelFont,a=e.compColor();for(let{node:n,absX:o,absY:s,inside:c}of r){let r=o*e.zoom+e.panX,l=s*e.zoom+e.panY,u=r,d;d=c?l+6+11:l-6;let f=u,p=d-11*.75,m=f+10/2,h=p+10/2;if(e.auxFill.setColor(a),n.type===`COMPONENT_SET`){let n=5*.45,r=new e.ck.Path;for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let i=m+e*3.25,a=h+t*3.25;r.moveTo(i,a-n),r.lineTo(i+n,a),r.lineTo(i,a+n),r.lineTo(i-n,a),r.close()}t.drawPath(r,e.auxFill),r.delete()}else{let n=new e.ck.Path;n.moveTo(m,h-5),n.lineTo(m+5,h),n.lineTo(m,h+5),n.lineTo(m-5,h),n.close(),t.drawPath(n,e.auxFill),n.delete()}t.drawText(n.name,u+10+4,d,e.auxFill,i)}}var ig=[.23,.51,.96],ag=[.376,.647,.98];function og(e,t,n){let r=new Set(e);for(let e of t){let[t,i]=e.split(`:`),a=n[Number(t)];r.add(i===`tangentStart`?a.start:a.end)}let i=new Set(r);for(let e of n)r.has(e.start)&&i.add(e.end),r.has(e.end)&&i.add(e.start);return i}function sg(e,t,n,r){if(!r)return;let{segments:i,selectedVertexIndices:a}=r,o=r.vertices,s=r.regions;if(o.length===0)return;ug(e);let c=(t,n)=>({x:t*e.zoom+e.panX,y:n*e.zoom+e.panY}),l=r.selectedHandles??new Set,u=r.hoveredHandleInfo??null,d=og(a,l,i);cg(e,t,n,r.nodeId,o,i,s),fg(e,t,o,i,s),pg(e,t,o,i,d,c,l,u),gg(e,t,o,a,c)}function cg(e,t,n,r,i,a,o){let s=n.getNode(r);if(!s)return;let c=Ud({vertices:i,segments:a,regions:o}),l={vertices:i.map(e=>({...e,x:e.x-c.x,y:e.y-c.y})),segments:a,regions:o},u=s.vectorNetwork,d=s.x,f=s.y,p=s.width,m=s.height;s.vectorNetwork=l,s.x=c.x,s.y=c.y,s.width=c.width,s.height=c.height,e.vectorPathCache.delete(r),e.fillGeometryCache.delete(r),e.strokeGeometryCache.delete(r),t.save(),t.translate(c.x*e.zoom+e.panX,c.y*e.zoom+e.panY),t.scale(e.zoom,e.zoom),e.renderShapeUncached(t,s,n),t.restore(),s.vectorNetwork=u,s.x=d,s.y=f,s.width=p,s.height=m,e.vectorPathCache.delete(r),e.fillGeometryCache.delete(r),e.strokeGeometryCache.delete(r)}var lg=new WeakMap;function ug(e){if(lg.has(e))return;let t=e.ck,n=new t.Paint;n.setStyle(t.PaintStyle.Stroke),n.setStrokeWidth(1),n.setColor(t.Color4f(.6,.6,.6,1)),n.setAntiAlias(!0);let r=new t.Paint;r.setStyle(t.PaintStyle.Stroke),r.setStrokeWidth(1),r.setColor(t.Color4f(ig[0],ig[1],ig[2],1)),r.setAntiAlias(!0);let i=new t.Paint;i.setStyle(t.PaintStyle.Stroke),i.setStrokeWidth(1),i.setColor(t.Color4f(ag[0],ag[1],ag[2],1)),i.setAntiAlias(!0);let a=new t.Paint;a.setStyle(t.PaintStyle.Stroke),a.setStrokeWidth(1),a.setColor(t.Color4f(ig[0],ig[1],ig[2],1)),a.setAntiAlias(!0);let o=new t.Paint;o.setStyle(t.PaintStyle.Fill),o.setColor(t.Color4f(ig[0],ig[1],ig[2],1)),o.setAntiAlias(!0);let s=new t.Paint;s.setStyle(t.PaintStyle.Fill),s.setColor(t.Color4f(ig[0],ig[1],ig[2],1)),s.setAntiAlias(!0);let c=new t.Paint;c.setStyle(t.PaintStyle.Stroke),c.setStrokeWidth(3),c.setColor(t.Color4f(1,1,1,1)),c.setAntiAlias(!0);let l=new t.Paint;l.setStyle(t.PaintStyle.Fill),l.setColor(t.Color4f(ag[0],ag[1],ag[2],1)),l.setAntiAlias(!0);let u=new t.Paint;u.setStyle(t.PaintStyle.Stroke),u.setStrokeWidth(3),u.setColor(t.Color4f(1,1,1,1)),u.setAntiAlias(!0);let d=new t.Paint;d.setStyle(t.PaintStyle.Stroke),d.setStrokeWidth(1),d.setColor(t.Color4f(.698,.698,.698,1)),d.setAntiAlias(!0),lg.set(e,{handleLinePaint:n,handleLineSelectedPaint:r,handleLineHoverPaint:i,vertexStroke1px:a,vertexSelectedFill:o,handleSelectedFill:s,handleSelectedStroke:c,handleHoverFill:l,handleHoverStroke:u,techStrokePaint:d})}function dg(e){let t=lg.get(e);if(!t)throw Error(`Node edit paints are not initialized`);return t}function fg(e,t,n,r,i){let{techStrokePaint:a}=dg(e),o={vertices:n,segments:r,regions:i},s=lf(e.ck,o);a.setStrokeWidth(1/e.zoom),t.save(),t.translate(e.panX,e.panY),t.scale(e.zoom,e.zoom);for(let e of s)t.drawPath(e,a),e.delete();t.restore()}function pg(e,t,n,r,i,a,o,s){let c=dg(e);for(let l=0;l<r.length;l++){let u=r[l];mg(e,t,n,u,l,`tangentStart`,i,a,o,s,c),mg(e,t,n,u,l,`tangentEnd`,i,a,o,s,c)}}function mg(e,t,n,r,i,a,o,s,c,l,u){let d=a===`tangentStart`?r.start:r.end;if(!o.has(d))return;let f=r[a];if(f.x===0&&f.y===0)return;let p=`${i}:${a}`,m=c.has(p),h=!m&&!!l&&l.segmentIndex===i&&l.tangentField===a,g=u.handleLinePaint;m?g=u.handleLineSelectedPaint:h&&(g=u.handleLineHoverPaint);let _=s(n[d].x,n[d].y),v=s(n[d].x+f.x,n[d].y+f.y);if(t.drawLine(_.x,_.y,v.x,v.y,g),m){hg(e,t,v.x,v.y,u.handleSelectedFill,u.handleSelectedStroke);return}if(h){hg(e,t,v.x,v.y,u.handleHoverFill,u.handleHoverStroke);return}hg(e,t,v.x,v.y,e.penVertexFill,u.vertexStroke1px)}function hg(e,t,n,r,i,a){let o=be,s=new e.ck.Path;s.moveTo(n,r-o),s.lineTo(n+o,r),s.lineTo(n,r+o),s.lineTo(n-o,r),s.close(),t.drawPath(s,a),t.drawPath(s,i),s.delete()}function gg(e,t,n,r,i){let a=e.penVertexFill,{vertexStroke1px:o,vertexSelectedFill:s}=dg(e);for(let e=0;e<n.length;e++){let c=i(n[e].x,n[e].y);r.has(e)?(t.drawCircle(c.x,c.y,3,s),t.drawCircle(c.x,c.y,3,o)):(t.drawCircle(c.x,c.y,3,a),t.drawCircle(c.x,c.y,3,o))}}function _g(e,t){return t?.rotationPreview?.nodeId===e.id?t.rotationPreview.angle:e.rotation}function vg(e,t,n){let r=1/0,i=1/0,a=-1/0,o=-1/0,c=[];for(let l of t){let t=e.getNode(l);if(!t)continue;c.push(t);let u=e.getAbsolutePosition(l),d=_g(t,n);if(d!==0){let e=s(u.x,u.y,t.width,t.height,d);for(let t of e)r=Math.min(r,t.x),i=Math.min(i,t.y),a=Math.max(a,t.x),o=Math.max(o,t.y);continue}r=Math.min(r,u.x),i=Math.min(i,u.y),a=Math.max(a,u.x+t.width),o=Math.max(o,u.y+t.height)}return{nodes:c,minX:r,minY:i,maxX:a,maxY:o}}function yg(e,t,r,i,a,o){let s=i.parentId?r.getNode(i.parentId):null,c=!s||s.type===`CANVAS`||s.type===`SECTION`;if(i.type!==`FRAME`||!c)return;let l=r.getAbsolutePosition(i.id),u=_g(i,a),d=u===0?{x:l.x,y:l.y}:n(l.x,l.y,l.x+i.width/2,l.y+i.height/2,k(u)),f=d.x*e.zoom+e.panX,p=d.y*e.zoom+e.panY-8;e.auxFill.setColor(e.selColor()),t.save(),t.translate(f,p),u!==0&&t.rotate(u,0,8),t.drawText(i.name,0,0,e.auxFill,o),t.restore()}function bg(e,t,n,r,i,a){let o=`${Math.round(r.width)} × ${Math.round(r.height)}`,s=a.getGlyphIDs(o),c=a.getGlyphWidths(s),l=0;for(let e of c)l+=e;let u=l+12,d=e.isComponentType(r.type)?e.compColor():e.selColor(),f=n.getAbsolutePosition(r.id),p=_g(r,i),m=(f.x+r.width/2)*e.zoom+e.panX,h=(f.y+r.height/2)*e.zoom+e.panY,g=r.height*e.zoom/2+6;t.save(),t.translate(m,h),p!==0&&t.rotate(p,0,0),e.auxFill.setColor(d);let _=e.ck.RRectXY(e.ck.LTRBRect(-u/2,g,u/2,g+18),4,4);t.drawRRect(_,e.auxFill),e.auxFill.setColor(e.ck.WHITE),t.drawText(o,-u/2+6,g+13,e.auxFill,a),t.restore()}function xg(e,t,n,r,i,a,o,s){let c=`${Math.round(a-r)} × ${Math.round(o-i)}`,l=s.getGlyphIDs(c),u=s.getGlyphWidths(l),d=0;for(let e of u)d+=e;let f=d+12,p=r*e.zoom+e.panX,m=a*e.zoom+e.panX,h=o*e.zoom+e.panY,g=(p+m)/2-f/2,_=h+6,v=n.length>0&&n.every(t=>e.isComponentType(t.type))?e.compColor():e.selColor();e.auxFill.setColor(v);let y=e.ck.RRectXY(e.ck.LTRBRect(g,_,g+f,_+18),4,4);t.drawRRect(y,e.auxFill),e.auxFill.setColor(e.ck.WHITE),t.drawText(c,g+6,_+13,e.auxFill,s)}function Sg(e,t,n,r,i){let a=e.labelFont,o=e.sizeFont;if(!a||!o)return;let s=i??{},{nodes:c,minX:l,minY:u,maxX:d,maxY:f}=vg(n,r,s);if(c.length!==0){if(c.length===1){yg(e,t,n,c[0],s,a),bg(e,t,n,c[0],s,o);return}xg(e,t,c,l,u,d,f,o)}}function Cg(e,t,n){let{vertices:r,segments:i}=t,a=new e.ck.Path;for(let e of i){let t=n(r[e.start].x,r[e.start].y),i=n(r[e.end].x,r[e.end].y);if(a.moveTo(t.x,t.y),e.tangentStart.x===0&&e.tangentStart.y===0&&e.tangentEnd.x===0&&e.tangentEnd.y===0)a.lineTo(i.x,i.y);else{let t=n(r[e.start].x+e.tangentStart.x,r[e.start].y+e.tangentStart.y),o=n(r[e.end].x+e.tangentEnd.x,r[e.end].y+e.tangentEnd.y);a.cubicTo(t.x,t.y,o.x,o.y,i.x,i.y)}}return a}function wg(e,t,n){let{vertices:r,dragTangent:i,cursorX:a,cursorY:o}=t;if(r.length===0)return null;if(t.pendingClose&&r.length>2){let t=new e.ck.Path,a=n(r[r.length-1].x,r[r.length-1].y),o=n(r[0].x,r[0].y);if(t.moveTo(a.x,a.y),i){let e=n(r[0].x+i.x,r[0].y+i.y);t.cubicTo(a.x,a.y,e.x,e.y,o.x,o.y)}else t.lineTo(o.x,o.y);return t}if(a==null||o==null)return null;let s=new e.ck.Path,c=n(r[r.length-1].x,r[r.length-1].y),l=n(a,o);if(s.moveTo(c.x,c.y),i){let e=n(r[r.length-1].x+i.x,r[r.length-1].y+i.y);s.cubicTo(e.x,e.y,l.x,l.y,l.x,l.y)}else s.lineTo(l.x,l.y);return s}function Tg(e,t,n,r){let i=Cg(e,n,r);t.drawPath(i,e.penLiveStrokePaint),t.drawPath(i,e.penPathPaint),i.delete();let a=wg(e,n,r);a&&(t.drawPath(a,e.penPathPaint),a.delete())}function Eg(e,t,n,r,i){e.drawCircle(t,n,be,r),e.drawCircle(t,n,be,i)}function Dg(e,t,n,r,i){let{vertices:a,segments:o,dragTangent:s}=t;for(let t of o){let o=t.tangentStart,s=t.tangentEnd;if(o.x!==0||o.y!==0){let s=n(a[t.start].x,a[t.start].y),c=n(a[t.start].x+o.x,a[t.start].y+o.y);e.drawLine(s.x,s.y,c.x,c.y,r),Eg(e,c.x,c.y,i,r)}if(s.x!==0||s.y!==0){let o=n(a[t.end].x,a[t.end].y),c=n(a[t.end].x+s.x,a[t.end].y+s.y);e.drawLine(o.x,o.y,c.x,c.y,r),Eg(e,c.x,c.y,i,r)}}if(s&&a.length>0){let o=t.pendingClose?a[0]:a[a.length-1],c=n(o.x,o.y),l=n(o.x+s.x,o.y+s.y),u=t.oppositeDragTangent??{x:-s.x,y:-s.y},d=n(o.x+u.x,o.y+u.y);e.drawLine(c.x,c.y,l.x,l.y,r),(u.x!==0||u.y!==0)&&e.drawLine(c.x,c.y,d.x,d.y,r),Eg(e,l.x,l.y,i,r),Eg(e,d.x,d.y,i,r)}}function Og(e,t,n){if(!n||n.vertices.length===0)return;let{vertices:r}=n,i=e.penVertexFill,a=e.penVertexStroke,o=(t,n)=>({x:t*e.zoom+e.panX,y:n*e.zoom+e.panY});Tg(e,t,n,o),Dg(t,n,o,e.penHandlePaint,i);for(let e=0;e<r.length;e++){let s=o(r[e].x,r[e].y),c=e===0&&n.closingToFirst?5:3;t.drawCircle(s.x,s.y,c,i),t.drawCircle(s.x,s.y,c,a)}}function kg(e,t,n,r){if(!(!r||r.length===0))for(let i of r){let r=i.x*e.zoom+e.panX,a=i.y*e.zoom+e.panY,{r:o,g:s,b:c}=i.color;if(i.selection?.length){e.auxStroke.setColor(e.ck.Color4f(o,s,c,.6)),e.auxStroke.setStrokeWidth(1.5),e.auxStroke.setPathEffect(null);for(let r of i.selection){let i=n.getNode(r);if(!i)continue;let a=n.getAbsolutePosition(r),o=a.x*e.zoom+e.panX,s=a.y*e.zoom+e.panY,c=i.width*e.zoom,l=i.height*e.zoom;t.drawRect(e.ck.XYWHRect(o,s,c,l),e.auxStroke)}}let l=new e.ck.Path;if(l.moveTo(r,a),l.lineTo(r,a+9*1.35),l.lineTo(r+9*.38,a+9),l.lineTo(r+9*.72,a+9*1.5),l.lineTo(r+9*.92,a+9*1.38),l.lineTo(r+9*.58,a+9*.88),l.lineTo(r+9,a+9*.82),l.close(),e.auxStroke.setColor(e.ck.Color4f(1,1,1,1)),e.auxStroke.setStrokeWidth(2),e.auxStroke.setPathEffect(null),t.drawPath(l,e.auxStroke),e.auxFill.setColor(e.ck.Color4f(o,s,c,1)),t.drawPath(l,e.auxFill),l.delete(),i.name){let n=e.labelFont;if(n){n.setSize(10);let l=r+12,u=a+20,d=n.getGlyphIDs(i.name),f=n.getGlyphWidths(d),p=0;for(let e of f)p+=e;e.auxFill.setColor(e.ck.Color4f(o,s,c,1));let m=e.ck.RRectXY(e.ck.XYWHRect(l-4,u-10-2+2,p+8,14),4,4);t.drawRRect(m,e.auxFill),e.auxFill.setColor(e.ck.Color4f(1,1,1,1)),t.drawText(i.name,l,u,e.auxFill,n)}}}}function Ag(e,t){let n=[],r=t;for(;n.unshift(r),r.parentId;){let t=e.getNode(r.parentId);if(!t||t.id===e.rootId||t.type===`CANVAS`)break;r=t}return n}function jg(e,t,n,r){if(!r)return;let i=n.getNode(r);if(!i)return;e.auxStroke.setStrokeWidth(1/e.zoom),e.auxStroke.setColor(e.isComponentType(i.type)?e.compColor():e.selColor()),e.auxStroke.setPathEffect(null);let a=Ag(n,i);t.save(),t.translate(e.panX,e.panY),t.scale(e.zoom,e.zoom);for(let e of a)t.translate(e.x,e.y),e.rotation!==0&&t.rotate(e.rotation,e.width/2,e.height/2);e.strokeNodeShape(t,i,e.auxStroke),t.restore()}function Mg(e,t,n,r){if(!r)return;let i=n.getNode(r);if(!i)return;let a=n.getAbsolutePosition(i.id),o=a.x*e.zoom+e.panX,s=a.y*e.zoom+e.panY;if(e.auxStroke.setStrokeWidth(1),e.auxStroke.setColor(e.selColor(pe)),e.auxStroke.setPathEffect(e.ck.PathEffect.MakeDash([4,4],0)),t.save(),t.translate(o,s),i.rotation!==0){let n=i.width/2*e.zoom,r=i.height/2*e.zoom;t.rotate(i.rotation,n,r)}t.drawRect(e.ck.LTRBRect(0,0,i.width*e.zoom,i.height*e.zoom),e.auxStroke),t.restore(),e.auxStroke.setPathEffect(null)}function Ng(e,t,n,r,i){if(r.size===0)return;let a=i.nodeEditState?.nodeId??null;if(e.drawParentFrameOutlines(t,n,r),r.size===1){let o=[...r][0];if(i.editingTextId===o||a===o)return;let s=n.getNode(o);if(!s)return;let c=e.isComponentType(s.type);e.selectionPaint.setColor(c?e.compColor():e.selColor()),e.selectionPaint.setStrokeWidth(1);let l=i.rotationPreview?.nodeId===o?i.rotationPreview.angle:s.rotation;e.drawNodeSelection(t,s,l,n),e.drawSelectionLabels(t,n,r,i),e.selectionPaint.setColor(e.selColor());return}for(let o of r){if(a===o)continue;let r=n.getNode(o);if(!r)continue;let s=e.isComponentType(r.type);e.selectionPaint.setColor(s?e.compColor():e.selColor()),e.selectionPaint.setStrokeWidth(1);let c=i.rotationPreview?.nodeId===o?i.rotationPreview.angle:r.rotation;e.drawNodeOutline(t,r,c,n)}e.selectionPaint.setColor(e.selColor());let o=[...r].filter(e=>e!==a).map(e=>n.getNode(e)).filter(e=>e!==void 0);o.length!==0&&(e.drawGroupBounds(t,o,n),e.drawSelectionLabels(t,n,r,i))}function Pg(e,t,n,r,i,a){let o=i.getAbsolutePosition(n.id),s=(o.x+n.width/2)*e.zoom+e.panX,c=(o.y+n.height/2)*e.zoom+e.panY,l=n.width/2*e.zoom,u=n.height/2*e.zoom;t.save(),r!==0&&t.rotate(r,s,c),a(s-l,c-u,s+l,c+u),t.restore()}function Fg(e,t,n,r,i){Pg(e,t,n,r,i,(n,r,i,a)=>{t.drawRect(e.ck.LTRBRect(n,r,i,a),e.selectionPaint),e.drawHandle(t,n,r),e.drawHandle(t,i,r),e.drawHandle(t,n,a),e.drawHandle(t,i,a);let o=(n+i)/2,s=(r+a)/2;e.drawHandle(t,o,r),e.drawHandle(t,o,a),e.drawHandle(t,n,s),e.drawHandle(t,i,s)})}function Ig(e,t,n,r){let i=new Set;for(let a of r){let o=n.getNode(a);if(!o?.parentId)continue;let s=n.getNode(o.parentId);if(!s||s.type===`CANVAS`||i.has(o.parentId)||r.has(o.parentId))continue;let c=s,l=c.parentId?n.getNode(c.parentId):null;if(!l||l.type===`CANVAS`)continue;i.add(o.parentId);let u=n.getAbsolutePosition(c.id),d=u.x*e.zoom+e.panX,f=u.y*e.zoom+e.panY,p=c.width*e.zoom,m=c.height*e.zoom;t.save(),c.rotation!==0&&t.rotate(c.rotation,d+p/2,f+m/2),t.drawRect(e.ck.LTRBRect(d,f,d+p,f+m),e.parentOutlinePaint),t.restore()}}function Lg(e,t,n,r,i){Pg(e,t,n,r,i,(n,r,i,a)=>{t.drawRect(e.ck.LTRBRect(n,r,i,a),e.selectionPaint)})}function Rg(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of n){let n=r.getAbsolutePosition(t.id);if(t.rotation!==0){let r=e.getRotatedCorners(t,n);for(let e of r)i=Math.min(i,e.x),a=Math.min(a,e.y),o=Math.max(o,e.x),s=Math.max(s,e.y)}else{let r=n.x*e.zoom+e.panX,c=n.y*e.zoom+e.panY,l=(n.x+t.width)*e.zoom+e.panX,u=(n.y+t.height)*e.zoom+e.panY;i=Math.min(i,r),a=Math.min(a,c),o=Math.max(o,l),s=Math.max(s,u)}}e.auxStroke.setStrokeWidth(1),e.auxStroke.setColor(e.selColor(pe)),e.auxStroke.setPathEffect(null),t.drawRect(e.ck.LTRBRect(i,a,o,s),e.auxStroke),e.drawHandle(t,i,a),e.drawHandle(t,o,a),e.drawHandle(t,i,s),e.drawHandle(t,o,s);let c=(i+o)/2,l=(a+s)/2;e.drawHandle(t,c,a),e.drawHandle(t,c,s),e.drawHandle(t,i,l),e.drawHandle(t,o,l)}function zg(e,t,n){return s((n.x+t.width/2)*e.zoom+e.panX,(n.y+t.height/2)*e.zoom+e.panY,t.width/2*e.zoom,t.height/2*e.zoom,t.rotation)}function Bg(e,t,n,r){e.auxFill.setColor(e.ck.WHITE);let i=e.ck.LTRBRect(n-3,r-3,n+3,r+3);t.drawRect(i,e.auxFill),t.drawRect(i,e.selectionPaint)}function Vg(e,t,n){if(!(!n||n.length===0))for(let r of n)if(r.axis===`x`){let n=r.position*e.zoom+e.panX,i=r.from*e.zoom+e.panY,a=r.to*e.zoom+e.panY;t.drawLine(n,i,n,a,e.snapPaint)}else{let n=r.position*e.zoom+e.panY,i=r.from*e.zoom+e.panX,a=r.to*e.zoom+e.panX;t.drawLine(i,n,a,n,e.snapPaint)}}function Hg(e,t,n){if(!n||n.width<=0||n.height<=0)return;let r=n.x*e.zoom+e.panX,i=n.y*e.zoom+e.panY,a=(n.x+n.width)*e.zoom+e.panX,o=(n.y+n.height)*e.zoom+e.panY,s=e.ck.LTRBRect(r,i,a,o);e.auxFill.setColor(e.selColor(te)),t.drawRect(s,e.auxFill),t.drawRect(s,e.selectionPaint)}function Ug(e,t,n){if(e._flashes.length===0)return;let r=performance.now();for(let i=e._flashes.length-1;i>=0;i--){let a=e._flashes[i],o=r-a.startTime;if(o>900){e._flashes.splice(i,1);continue}let s,c;if(o<200){let e=o/200,t=e<.5?2*e*e:1-(-2*e+2)**2/2;s=t,c=(1-t)*30}else if(o<600)s=1,c=0;else{let e=(o-200-400)/300;s=1-e*e,c=0}Bh(e,t,n,a.nodeId,M,s,c)||e._flashes.splice(i,1)}}function Wg(e,t,n){if(n)if(e.auxStroke.setStrokeWidth(2),e.auxStroke.setColor(e.selColor()),e.auxStroke.setPathEffect(null),n.direction===`HORIZONTAL`){let r=n.y*e.zoom+e.panY,i=n.x*e.zoom+e.panX,a=(n.x+n.length)*e.zoom+e.panX;t.drawLine(i,r,a,r,e.auxStroke)}else{let r=n.x*e.zoom+e.panX,i=n.y*e.zoom+e.panY,a=(n.y+n.length)*e.zoom+e.panY;t.drawLine(r,i,r,a,e.auxStroke)}}function Gg(e,t,n,r){e.auxStroke.setStrokeWidth(1/e.zoom),e.auxStroke.setColor(e.selColor()),e.auxStroke.setPathEffect(null),t.drawRect(e.ck.LTRBRect(0,0,n.width,n.height),e.auxStroke);let i=r.getSelectionRects();if(i.length>0){e.auxFill.setColor(e.ck.Color4f(me.r,me.g,me.b,me.a));for(let n of i)t.drawRect(e.ck.LTRBRect(n.x,n.y,n.x+n.width,n.y+n.height),e.auxFill)}if(r.caretVisible&&!r.hasSelection()){let n=r.getCaretRect();if(n){e.auxFill.setColor(e.ck.Color4f(fe.r,fe.g,fe.b,fe.a));let r=1/e.zoom;t.drawRect(e.ck.LTRBRect(n.x-r/2,n.y0,n.x+r/2,n.y1),e.auxFill)}}}function Kg(e,t,n){let r=c(n,e=>t.getAbsolutePosition(e));return{sx1:r.x*e.zoom+e.panX,sx2:(r.x+r.width)*e.zoom+e.panX,sy1:r.y*e.zoom+e.panY,sy2:(r.y+r.height)*e.zoom+e.panY}}function qg(e,t,n,r,i){let a=e.viewportWidth,o=r/5;t.save(),t.clipRect(e.ck.LTRBRect(20,0,a,20),e.ck.ClipOp.Intersect,!1);let s=-e.panX/e.zoom,c=(a-e.panX)/e.zoom,l=Math.floor(s/r)*r;for(let a=l;a<=c;a+=o){let o=a*e.zoom+e.panX;if(o<20)continue;let s=Math.abs(a%r)<se,c=s?20*P:20*le;t.drawLine(o,20-c,o,20,e.rulerTickPaint),s&&(i!=null&&(Math.abs(o-i.sx1)<30||Math.abs(o-i.sx2)<30)||t.drawText(Qg(a),o+2,20*ne,e.rulerTextPaint,n))}t.restore()}function Jg(e,t,n,r,i){let a=e.viewportHeight,o=r/5;t.save(),t.clipRect(e.ck.LTRBRect(0,20,20,a),e.ck.ClipOp.Intersect,!1);let s=-e.panY/e.zoom,c=(a-e.panY)/e.zoom,l=Math.floor(s/r)*r;for(let a=l;a<=c;a+=o){let o=a*e.zoom+e.panY;if(o<20)continue;let s=Math.abs(a%r)<se,c=s?20*P:20*le;t.drawLine(20-c,o,20,o,e.rulerTickPaint),s&&(i!=null&&(Math.abs(o-i.sy1)<30||Math.abs(o-i.sy2)<30)||(t.save(),t.translate(20*ne,o-2),t.rotate(-90,0,0),t.drawText(Qg(a),0,3,e.rulerTextPaint,n),t.restore()))}t.restore()}function Yg(e,t,n,r){let i=e.viewportWidth,a=e.viewportHeight;if(i===0||a===0)return;t.drawRect(e.ck.LTRBRect(0,0,i,20),e.rulerBgPaint),t.drawRect(e.ck.LTRBRect(0,20,20,a),e.rulerBgPaint),t.drawRect(e.ck.LTRBRect(0,0,20,20),e.rulerBgPaint);let o=e.sizeFont??e.textFont;if(!o)return;let s=Zg(e),c=[...r].map(e=>n.getNode(e)).filter(e=>e!==void 0),l=c.length>0?Kg(e,n,c):null;qg(e,t,o,s,l),Jg(e,t,o,s,l),l&&(e.rulerHlPaint.setColor(e.selColor(ye)),t.drawRect(e.ck.LTRBRect(Math.max(20,l.sx1),0,l.sx2,20),e.rulerHlPaint),t.drawRect(e.ck.LTRBRect(0,Math.max(20,l.sy1),20,l.sy2),e.rulerHlPaint),Xg(e,t,o,Math.round((l.sx1-e.panX)/e.zoom).toString(),Math.max(20,l.sx1),0,`horizontal`),Xg(e,t,o,Math.round((l.sx2-e.panX)/e.zoom).toString(),l.sx2,0,`horizontal`),Xg(e,t,o,Math.round((l.sy1-e.panY)/e.zoom).toString(),0,Math.max(20,l.sy1),`vertical`),Xg(e,t,o,Math.round((l.sy2-e.panY)/e.zoom).toString(),0,l.sy2,`vertical`))}function Xg(e,t,n,r,i,a,o){let s=n.getGlyphIDs(r),c=n.getGlyphWidths(s).reduce((e,t)=>e+t,0);if(e.rulerBadgePaint.setColor(e.selColor()),o===`horizontal`){let a=i-(c+6)/2;t.drawRRect(e.ck.RRectXY(e.ck.LTRBRect(a,3,a+c+6,17),2,2),e.rulerBadgePaint),t.drawText(r,a+3,20*ne,e.rulerLabelPaint,n)}else{let i=c+6,o=a-i/2;t.save(),t.translate(10,o+i/2),t.rotate(-90,0,0),t.drawRRect(e.ck.RRectXY(e.ck.LTRBRect(-i/2,-14/2,i/2,14/2),2,2),e.rulerBadgePaint),t.drawText(r,-i/2+3,14/2-3,e.rulerLabelPaint,n),t.restore()}}function Zg(e){let t=100/e.zoom,n=10**Math.floor(Math.log10(t)),r=t/n;return r<=1?n:r<=2?2*n:r<=5?5*n:10*n}function Qg(e){return Math.round(e).toString()}function $g(e,t,n,r){if(!(t.childIds.length===0||(t.type===`FRAME`||t.type===`COMPONENT`||t.type===`INSTANCE`)&&t.clipsContent))return!1;let i=e.worldViewport,a=t.width,o=t.height;if(t.rotation!==0){let e=Math.sqrt(a*a+o*o),t=n+a/2,s=r+o/2;return t-e/2>i.x+i.w||s-e/2>i.y+i.h||t+e/2<i.x||s+e/2<i.y}return n>i.x+i.w||r>i.y+i.h||n+a<i.x||r+o<i.y}function e_(e,t,n,r,i){let a=i.rotationPreview?.nodeId===r?i.rotationPreview.angle:n.rotation;a!==0&&t.rotate(a,n.width/2,n.height/2),(n.flipX||n.flipY)&&(t.translate(n.flipX?n.width:0,n.flipY?n.height:0),t.scale(n.flipX?-1:1,n.flipY?-1:1))}function t_(e,t,n,r,i,a){r.type===`SECTION`?e.renderSection(t,r,n):r.type===`COMPONENT_SET`?e.renderComponentSet(t,r,n):e.renderShape(t,r,n),a.editingTextId===i&&a.textEditor?.state?.paragraph&&e.drawTextEditOverlay(t,r,a.textEditor),a.dropTargetId===i&&(e.auxStroke.setStrokeWidth(2/e.zoom),e.auxStroke.setColor(e.selColor(De)),t.drawRect(e.ck.LTRBRect(0,0,r.width,r.height),e.auxStroke))}function n_(e,t,n,r,i,a,o){if((r.type===`FRAME`||r.type===`COMPONENT`||r.type===`INSTANCE`)&&r.clipsContent&&r.childIds.length>0){t.save(),r.cornerRadius>0||r.independentCorners&&(r.topLeftRadius>0||r.topRightRadius>0||r.bottomRightRadius>0||r.bottomLeftRadius>0)?t.clipRRect(e.makeRRect(r),e.ck.ClipOp.Intersect,!0):t.clipRect(e.ck.LTRBRect(0,0,r.width,r.height),e.ck.ClipOp.Intersect,!0);for(let s of r.childIds)e.renderNode(t,n,s,i,a,o);t.restore()}else for(let s of r.childIds)e.renderNode(t,n,s,i,a,o)}function r_(e,t,n,r,i,a=0,o=0){let s=n.getNode(r);if(!s||!s.visible||i.nodeEditState?.nodeId===r)return;e._nodeCount++;let c=a+s.x,l=o+s.y;if($g(e,s,c,l)){e._culledCount++;return}t.save(),t.translate(s.x,s.y),s.opacity<1&&(e.opacityPaint.setAlphaf(s.opacity),t.saveLayer(e.opacityPaint));let u=s.effects.find(e=>e.visible&&(e.type===`LAYER_BLUR`||e.type===`FOREGROUND_BLUR`));u&&(e.effectLayerPaint.setImageFilter(e.getCachedBlur(u.radius/2)),t.saveLayer(e.effectLayerPaint)),e_(e,t,s,r,i),t_(e,t,n,s,r,i),n_(e,t,n,s,i,c,l),u&&t.restore(),s.opacity<1&&t.restore(),t.restore()}function i_(e,t,n,r){let i=e.ck.LTRBRect(0,0,n.width,n.height),a=e.ck.RRectXY(i,5,5);for(let i=0;i<n.fills.length;i++){let o=n.fills[i];o.visible&&e.applyFill(o,n,r,i)&&(e.fillPaint.setAlphaf(o.opacity),t.drawRRect(a,e.fillPaint),e.fillPaint.setShader(null))}for(let i=0;i<n.strokes.length;i++){let o=n.strokes[i];if(!o.visible)continue;let s=e.resolveStrokeColor(o,i,n,r);e.strokePaint.setColor(e.ck.Color4f(s.r,s.g,s.b,s.a)),e.strokePaint.setStrokeWidth(o.weight),e.strokePaint.setAlphaf(o.opacity),n.independentStrokeWeights?e.drawIndividualSideStrokes(t,n,o.align):e.drawRRectStrokeWithAlign(t,a,n,o)}}function a_(e,t,n,r){let i=e.ck.LTRBRect(0,0,n.width,n.height),a=e.ck.RRectXY(i,5,5);for(let i=0;i<n.fills.length;i++){let o=n.fills[i];o.visible&&e.applyFill(o,n,r,i)&&(e.fillPaint.setAlphaf(o.opacity),t.drawRRect(a,e.fillPaint),e.fillPaint.setShader(null))}e.auxStroke.setStrokeWidth(e.COMPONENT_SET_BORDER_WIDTH/e.zoom),e.auxStroke.setColor(e.compColor()),e.auxStroke.setPathEffect(e.ck.PathEffect.MakeDash([e.COMPONENT_SET_DASH/e.zoom,e.COMPONENT_SET_DASH_GAP/e.zoom],0)),t.drawRRect(a,e.auxStroke),e.auxStroke.setPathEffect(null)}function o_(e,t,n,r){if(n.effects.length>0&&n.effects.some(e=>e.visible)){let i=e.nodePictureCache.get(n.id);if(i){t.drawPicture(i);return}let a=e.effectOverflow(n),o=e.ck.LTRBRect(-a,-a,n.width+a,n.height+a),s=new e.ck.PictureRecorder,c=s.beginRecording(o);e.renderShapeUncached(c,n,r);let l=s.finishRecordingAsPicture();s.delete(),e.nodePictureCache.set(n.id,l),t.drawPicture(l)}else e.renderShapeUncached(t,n,r)}function s_(e){return e.cornerRadius>0||e.independentCorners&&(e.topLeftRadius>0||e.topRightRadius>0||e.bottomRightRadius>0||e.bottomLeftRadius>0)}function c_(e,t){if(e.fills.some(e=>e.visible)||e.childIds.length===0)return null;let n=t.getNode(e.childIds[0]);return n?.visible?n:null}function l_(e,t){switch(t){case`ROUND`:return e.ck.StrokeCap.Round;case`SQUARE`:return e.ck.StrokeCap.Square;default:return e.ck.StrokeCap.Butt}}function u_(e,t){switch(t){case`ROUND`:return e.ck.StrokeJoin.Round;case`BEVEL`:return e.ck.StrokeJoin.Bevel;default:return e.ck.StrokeJoin.Miter}}function d_(e,t,n,r,i){e.fillPaint.setColor(e.ck.Color4f(r.r,r.g,r.b,r.a)),e.fillPaint.setAlphaf(i),e.fillPaint.setShader(null);for(let r of n)t.drawPath(r,e.fillPaint)}function f_(e,t,n,r,i){let a={width:r.weight,miter_limit:4,cap:l_(e,r.cap??`NONE`),join:u_(e,r.join??`MITER`)};e.fillPaint.setColor(e.ck.Color4f(i.r,i.g,i.b,i.a)),e.fillPaint.setAlphaf(r.opacity),e.fillPaint.setShader(null);for(let r of n){let n=r.copy().stroke(a);n&&(t.drawPath(n,e.fillPaint),n.delete())}}function p_(e,t,n,r,i,a,o){e.strokePaint.setColor(e.ck.Color4f(o.r,o.g,o.b,o.a)),e.strokePaint.setStrokeWidth(a.weight),e.strokePaint.setAlphaf(a.opacity),a.cap&&e.strokePaint.setStrokeCap(l_(e,a.cap)),a.join&&e.strokePaint.setStrokeJoin(u_(e,a.join)),a.dashPattern&&a.dashPattern.length>0?e.strokePaint.setPathEffect(e.ck.PathEffect.MakeDash(a.dashPattern,0)):e.strokePaint.setPathEffect(null),n.independentStrokeWeights&&e.isRectangularType(n.type)?e.drawIndividualSideStrokes(t,n,a.align):e.drawStrokeWithAlign(t,n,r,i,a.align)}function m_(e,t,n,r){let i=e.ck.LTRBRect(0,0,n.width,n.height),a=s_(n),o=c_(n,r);e.renderEffects(t,n,i,a,`behind`,o);for(let o=0;o<n.fills.length;o++){let s=n.fills[o];s.visible&&e.applyFill(s,n,r,o)&&(e.fillPaint.setAlphaf(s.opacity),e.drawNodeFill(t,n,i,a),e.fillPaint.setShader(null))}let s=n.type===`VECTOR`?e.getStrokeGeometry(n):null,c=!s&&n.type===`VECTOR`?e.getVectorPaths(n):null;for(let o=0;o<n.strokes.length;o++){let l=n.strokes[o];if(!l.visible)continue;let u=e.resolveStrokeColor(l,o,n,r);if(s){d_(e,t,s,u,l.opacity);continue}if(c){f_(e,t,c,l,u);continue}p_(e,t,n,i,a,l,u)}e.renderEffects(t,n,i,a,`front`)}function h_(e,t,n,r,i,a,o){for(let s of n.effects)if(s.visible){if(a===`behind`&&s.type===`DROP_SHADOW`){let r=s.spread,a=s.radius/2;if(n.type===`TEXT`){let r=e.ck.Color4f(s.color.r,s.color.g,s.color.b,s.color.a),i=e.getCachedDropShadow(s.offset.x,s.offset.y,a,r);e.effectLayerPaint.setImageFilter(i),t.saveLayer(e.effectLayerPaint),e.renderText(t,n),t.restore()}else{let c=o??n,l=o?s_(o):i;e.auxFill.setColor(e.color4f(s.color.r,s.color.g,s.color.b,s.color.a)),e.auxFill.setMaskFilter(e.getCachedMaskBlur(a)),e.auxFill.setImageFilter(null),t.save(),t.translate(s.offset.x,s.offset.y),c.type===`ELLIPSE`?t.drawOval(e.ltrb(-r,-r,c.width+r,c.height+r),e.auxFill):l?t.drawRRect(e.makeRRectWithSpread(c,r),e.auxFill):t.drawRect(e.ltrb(-r,-r,c.width+r,c.height+r),e.auxFill),t.restore(),e.auxFill.setMaskFilter(null)}}if(a===`behind`&&s.type===`BACKGROUND_BLUR`&&e.applyClippedBlur(t,n,r,i,s.radius/2),a===`front`&&s.type===`INNER_SHADOW`){if(n.type===`TEXT`){e.effectLayerPaint.setImageFilter(e.getCachedDecalBlur(s.radius)),e.effectLayerPaint.setColorFilter(e.ck.ColorFilter.MakeBlend(e.ck.Color4f(s.color.r,s.color.g,s.color.b,s.color.a),e.ck.BlendMode.SrcIn)),t.saveLayer(e.effectLayerPaint),t.save(),t.translate(s.offset.x,s.offset.y),e.renderText(t,n),t.restore(),t.restore(),e.effectLayerPaint.setColorFilter(null);continue}let a=s.spread;if(e.auxFill.setColor(e.ck.Color4f(s.color.r,s.color.g,s.color.b,s.color.a)),e.auxFill.setImageFilter(e.getCachedDecalBlur(s.radius)),t.save(),n.type===`ELLIPSE`){let n=new e.ck.Path;n.addOval(r),t.clipPath(n,e.ck.ClipOp.Intersect,!0),n.delete()}else i?t.clipRRect(e.makeRRect(n),e.ck.ClipOp.Intersect,!0):t.clipRect(r,e.ck.ClipOp.Intersect,!0);let o=s.radius*2,c=e.ck.LTRBRect(-o+s.offset.x,-o+s.offset.y,n.width+o+s.offset.x,n.height+o+s.offset.y),l=new e.ck.Path;if(l.addRect(c),n.type===`ELLIPSE`){let t=new e.ck.Path,r=e.ck.LTRBRect(s.offset.x+a,s.offset.y+a,n.width+s.offset.x-a,n.height+s.offset.y-a);t.addOval(r),l.op(t,e.ck.PathOp.Difference),t.delete()}else if(i){let t=new e.ck.Path;t.addRRect(e.makeRRectWithOffset(n,s.offset.x+a,s.offset.y+a,-a)),l.op(t,e.ck.PathOp.Difference),t.delete()}else{let t=new e.ck.Path;t.addRect(e.ck.LTRBRect(s.offset.x+a,s.offset.y+a,n.width+s.offset.x-a,n.height+s.offset.y-a)),l.op(t,e.ck.PathOp.Difference),t.delete()}t.drawPath(l,e.auxFill),l.delete(),t.restore(),e.auxFill.setImageFilter(null)}}}function g_(e,t,n){let r=n.text;if(r){if(t.save(),t.clipRect(e.ck.LTRBRect(0,0,n.width,n.height),e.ck.ClipOp.Intersect,!1),n.textPicture){let r=e.ck.MakePicture(n.textPicture);if(r){t.drawPicture(r),r.delete(),t.restore();return}}if(e.fontsLoaded&&e.fontProvider){let r=e.buildParagraph(n,e.fillPaint.getColor());t.drawParagraph(r,0,0),r.delete()}else e.textFont&&t.drawText(r,0,n.fontSize||e.DEFAULT_FONT_SIZE,e.fillPaint,e.textFont);t.restore()}}function __(e,t,n,r){let i=new e.ck.Path;switch(t.type){case`ELLIPSE`:i.addOval(n);break;case`VECTOR`:{let n=e.getVectorPaths(t);if(n)for(let e of n)i.addPath(e);break}case`POLYGON`:case`STAR`:{let n=e.makePolygonPath(t);i.addPath(n),n.delete();break}default:r?i.addRRect(e.makeRRect(t)):i.addRect(n)}return i}function v_(e,t){let n=new e.ck.Path,r=t.width/2,i=t.height/2,a=t.width/2,o=t.height/2,s=Math.max(3,t.pointCount),c=t.type===`STAR`,l=c?t.starInnerRadius:1,u=c?s*2:s,d=-Math.PI/2;for(let e=0;e<u;e++){let t=d+2*Math.PI*e/u,s=c&&e%2==1?l:1,f=r+a*s*Math.cos(t),p=i+o*s*Math.sin(t);e===0?n.moveTo(f,p):n.lineTo(f,p)}return n.close(),n}function y_(e,t){return t.independentCorners?new Float32Array([0,0,t.width,t.height,t.topLeftRadius,t.topLeftRadius,t.topRightRadius,t.topRightRadius,t.bottomRightRadius,t.bottomRightRadius,t.bottomLeftRadius,t.bottomLeftRadius]):e.ck.RRectXY(e.ck.LTRBRect(0,0,t.width,t.height),t.cornerRadius,t.cornerRadius)}function b_(e,t,n){return t.independentCorners?new Float32Array([-n,-n,t.width+n,t.height+n,Math.max(0,t.topLeftRadius+n),Math.max(0,t.topLeftRadius+n),Math.max(0,t.topRightRadius+n),Math.max(0,t.topRightRadius+n),Math.max(0,t.bottomRightRadius+n),Math.max(0,t.bottomRightRadius+n),Math.max(0,t.bottomLeftRadius+n),Math.max(0,t.bottomLeftRadius+n)]):e.ck.RRectXY(e.ck.LTRBRect(-n,-n,t.width+n,t.height+n),Math.max(0,t.cornerRadius+n),Math.max(0,t.cornerRadius+n))}function x_(e,t,n,r,i){let a=i;return t.independentCorners?new Float32Array([n+a,r+a,t.width+n-a,t.height+r-a,Math.max(0,t.topLeftRadius-a),Math.max(0,t.topLeftRadius-a),Math.max(0,t.topRightRadius-a),Math.max(0,t.topRightRadius-a),Math.max(0,t.bottomRightRadius-a),Math.max(0,t.bottomRightRadius-a),Math.max(0,t.bottomLeftRadius-a),Math.max(0,t.bottomLeftRadius-a)]):e.ck.RRectXY(e.ck.LTRBRect(n+a,r+a,t.width+n-a,t.height+r-a),Math.max(0,t.cornerRadius-a),Math.max(0,t.cornerRadius-a))}function S_(e,t,n,r,i){if(n.type===`ELLIPSE`){let n=new e.ck.Path;n.addOval(r),t.clipPath(n,e.ck.ClipOp.Intersect,!0),n.delete()}else i?t.clipRRect(e.makeRRect(n),e.ck.ClipOp.Intersect,!0):t.clipRect(r,e.ck.ClipOp.Intersect,!0)}function C_(e,t){if(!t.vectorNetwork)return null;let n=e.vectorPathCache.get(t.id);if(n)return n;let r=lf(e.ck,t.vectorNetwork);return e.vectorPathCache.set(t.id,r),r}function w_(e,t){if(t.fillGeometry.length===0)return null;let n=e.fillGeometryCache.get(t.id);if(n)return n;let r=t.fillGeometry.map(t=>yf(e.ck,t.commandsBlob,t.windingRule));return e.fillGeometryCache.set(t.id,r),r}function T_(e,t){if(t.strokeGeometry.length===0)return null;let n=e.strokeGeometryCache.get(t.id);if(n)return n;let r=t.strokeGeometry.map(t=>yf(e.ck,t.commandsBlob,t.windingRule));return e.strokeGeometryCache.set(t.id,r),r}function E_(e,t,n,r,i){switch(n.type){case`VECTOR`:{let r=e.getVectorPaths(n);if(r)for(let n of r)t.drawPath(n,e.strokePaint);break}case`ELLIPSE`:n.arcData?e.drawArc(t,n,e.strokePaint):t.drawOval(r,e.strokePaint);break;case`POLYGON`:case`STAR`:{let r=e.makePolygonPath(n);t.drawPath(r,e.strokePaint),r.delete();break}default:i?t.drawRRect(e.makeRRect(n),e.strokePaint):t.drawRect(r,e.strokePaint)}}function D_(e,t,n,r,i,a){if(a===`INSIDE`){t.save(),e.clipNodeShape(t,n,r,i);let a=e.strokePaint.getStrokeWidth();e.strokePaint.setStrokeWidth(a*2),e.drawNodeStroke(t,n,r,i),e.strokePaint.setStrokeWidth(a),t.restore()}else if(a===`OUTSIDE`){t.save();let a=e.ck.LTRBRect(-n.width,-n.height,n.width*2,n.height*2),o=new e.ck.Path;o.addRect(a);let s=e.makeNodeShapePath(n,r,i);o.op(s,e.ck.PathOp.Difference),s.delete(),t.clipPath(o,e.ck.ClipOp.Intersect,!0),o.delete();let c=e.strokePaint.getStrokeWidth();e.strokePaint.setStrokeWidth(c*2),e.drawNodeStroke(t,n,r,i),e.strokePaint.setStrokeWidth(c),t.restore()}else e.drawNodeStroke(t,n,r,i)}function O_(e,t,n,r,i){if(i.align===`INSIDE`)t.save(),t.clipRRect(n,e.ck.ClipOp.Intersect,!0),e.strokePaint.setStrokeWidth(i.weight*2),t.drawRRect(n,e.strokePaint),e.strokePaint.setStrokeWidth(i.weight),t.restore();else if(i.align===`OUTSIDE`){t.save();let a=new e.ck.Path;a.addRect(e.ck.LTRBRect(-r.width,-r.height,r.width*2,r.height*2));let o=new e.ck.Path;o.addRRect(n),a.op(o,e.ck.PathOp.Difference),o.delete(),t.clipPath(a,e.ck.ClipOp.Intersect,!0),a.delete(),e.strokePaint.setStrokeWidth(i.weight*2),t.drawRRect(n,e.strokePaint),e.strokePaint.setStrokeWidth(i.weight),t.restore()}else t.drawRRect(n,e.strokePaint)}function k_(e,t,n,r){let i=n.width,a=n.height,o=r===`INSIDE`,s=r===`OUTSIDE`,c=n.borderTopWeight;if(c>0){let n=0;o?n=c/2:s&&(n=-c/2),e.strokePaint.setStrokeWidth(c),t.drawLine(0,n,i,n,e.strokePaint)}let l=n.borderRightWeight;if(l>0){let n=i;o?n=i-l/2:s&&(n=i+l/2),e.strokePaint.setStrokeWidth(l),t.drawLine(n,0,n,a,e.strokePaint)}let u=n.borderBottomWeight;if(u>0){let n=a;o?n=a-u/2:s&&(n=a+u/2),e.strokePaint.setStrokeWidth(u),t.drawLine(0,n,i,n,e.strokePaint)}let d=n.borderLeftWeight;if(d>0){let n=0;o?n=d/2:s&&(n=-d/2),e.strokePaint.setStrokeWidth(d),t.drawLine(n,0,n,a,e.strokePaint)}}function A_(e,t,n,r){let i=e.ck.LTRBRect(0,0,n.width,n.height);switch(n.type){case`ELLIPSE`:t.drawOval(i,r);return;case`VECTOR`:{let i=e.getVectorPaths(n);if(i)for(let e of i)t.drawPath(e,r);return}case`LINE`:t.drawLine(0,0,n.width,n.height,r);return;case`POLYGON`:case`STAR`:{let i=e.makePolygonPath(n);t.drawPath(i,r),i.delete();return}}if(n.cornerRadius>0||n.independentCorners&&(n.topLeftRadius>0||n.topRightRadius>0||n.bottomRightRadius>0||n.bottomLeftRadius>0))if(n.independentCorners){let e=new Float32Array([0,0,n.width,n.height,n.topLeftRadius,n.topLeftRadius,n.topRightRadius,n.topRightRadius,n.bottomRightRadius,n.bottomRightRadius,n.bottomLeftRadius,n.bottomLeftRadius]);t.drawRRect(e,r)}else t.drawRRect(e.ck.RRectXY(i,n.cornerRadius,n.cornerRadius),r);else t.drawRect(i,r)}function j_(e,t){let n=new Set;n.add(t.fontFamily||`Inter`);for(let e of t.styleRuns)e.style.fontFamily&&n.add(e.style.fontFamily);return[...n].every(e=>Re(e))}function M_(e,t,n){if(!e.fontsLoaded||!e.fontProvider||!j_(e,t)||t.type!==`TEXT`||!t.text)return null;let r=z_(e,t);r.layout(P_(t,n));let i=r.getLongestLine(),a=r.getHeight();return r.delete(),{width:Math.ceil(i),height:Math.ceil(a)}}function N_(e,t){if(!e.fontsLoaded||!e.fontProvider||!j_(e,t)||t.type!==`TEXT`||!t.text)return null;let n=e.ck,r=new n.PictureRecorder,i=n.LTRBRect(0,0,t.width||1e6,t.height||1e6),a=r.beginRecording(i),o=z_(e,t);a.drawParagraph(o,0,0),o.delete();let s=r.finishRecordingAsPicture();r.delete();let c=s.serialize();return s.delete(),c??null}function P_(e,t){return t===void 0?e.textAutoResize===`WIDTH_AND_HEIGHT`?1e6:e.width||1e6:t}function F_(e,t){if(e.textTruncation!==`ENDING`)return{};let n={ellipsis:`…`};if(e.maxLines!=null&&e.maxLines>0)n.maxLines=e.maxLines;else if(e.height>0){let r=e.lineHeight||t*1.2;n.maxLines=Math.max(1,Math.floor(e.height/r))}return n}function I_(e,t){let n=Qe(t);switch(t.textAlignHorizontal){case`CENTER`:return e.TextAlign.Center;case`RIGHT`:return n===`RTL`?e.TextAlign.Left:e.TextAlign.Right;case`JUSTIFIED`:return e.TextAlign.Justify;default:return n===`RTL`?e.TextAlign.Right:e.TextAlign.Left}}function L_(e,t){switch(t){case`UNDERLINE`:return e.UnderlineDecoration;case`STRIKETHROUGH`:return e.LineThroughDecoration;default:return e.NoDecoration}}function R_(e,t,n,r,i,a,o){let s=e.ck,c=n.text,l=0;for(let e of n.styleRuns){l<e.start&&t.addText(c.slice(l,e.start));let u=e.style,d=u.lineHeight===void 0?n.lineHeight:u.lineHeight,f=u.fontSize??i,p=r;if(u.fills){let e=u.fills.find(e=>e.visible&&e.type===`SOLID`);if(e){let t=_(e.color).color;p=s.Color4f(t.r,t.g,t.b,t.a*e.opacity)}}t.pushStyle(new s.TextStyle({color:p,fontFamilies:a(u.fontFamily??(n.fontFamily||`Inter`)),fontSize:f,fontStyle:{weight:{value:(u.fontWeight??n.fontWeight)||400},slant:u.italic??n.italic?s.FontSlant.Italic:s.FontSlant.Upright},letterSpacing:u.letterSpacing??(n.letterSpacing||0),decoration:L_(s,u.textDecoration??n.textDecoration),heightMultiplier:d?d/f:void 0,halfLeading:o})),t.addText(c.slice(e.start,e.start+e.length)),t.pop(),l=e.start+e.length}l<c.length&&t.addText(c.slice(l))}function z_(e,t,n,{halfLeading:r=!1}={}){let i=e.ck,a=n??i.BLACK,o=t.fontSize||14,s=Le(),c=Ge(),l=He(),u=Qe(t),d=F_(t,o),f=e=>{let t=[e];return e!==`Inter`&&t.push(_e),t.push(...c),t.push(...s),t.push(...l),[...new Set(t)]},p=new i.ParagraphStyle({textAlign:I_(i,t),textDirection:u===`RTL`?i.TextDirection.RTL:i.TextDirection.LTR,...d,textStyle:{color:a,fontFamilies:f(t.fontFamily||`Inter`),fontSize:o,fontStyle:{weight:{value:t.fontWeight||400},slant:t.italic?i.FontSlant.Italic:i.FontSlant.Upright},letterSpacing:t.letterSpacing||0,decoration:L_(i,t.textDecoration),heightMultiplier:t.lineHeight?t.lineHeight/o:void 0,halfLeading:r}});if(!e.fontProvider)throw Error(`Font provider not initialized`);let m=i.ParagraphBuilder.MakeFromFontProvider(p,e.fontProvider);t.styleRuns.length===0?m.addText(t.text):R_(e,m,t,a,o,f,r);let h=m.build();return t.textAutoResize===`WIDTH_AND_HEIGHT`?(h.layout(1e6),h.layout(Math.max(t.width||1,Math.ceil(h.getLongestLine())))):h.layout(P_(t)),m.delete(),h}var B_=class{ck;surface;fillPaint;strokePaint;selectionPaint;parentOutlinePaint;snapPaint;auxFill;auxStroke;opacityPaint;effectLayerPaint;imageFilterCache=new Map;maskFilterCache=new Map;_tmpColor=new Float32Array(4);_tmpRect=new Float32Array(4);textFont=null;labelFont=null;sizeFont=null;sectionTitleFont=null;componentLabelFont=null;fontMgr=null;fontProvider=null;fontsLoaded=!1;imageCache=new Map;vectorPathCache=new Map;fillGeometryCache=new Map;strokeGeometryCache=new Map;scenePicture=null;scenePictureVersion=-1;scenePicturePageId=null;nodePictureCache=new Map;labelCache=new eg;profiler;rulerBgPaint;rulerTickPaint;rulerTextPaint;rulerHlPaint;rulerBadgePaint;rulerLabelPaint;penPathPaint;penLiveStrokePaint;penHandlePaint;penVertexFill;penVertexStroke;panX=0;panY=0;zoom=1;dpr=1;viewportWidth=0;viewportHeight=0;showRulers=!0;pageColor=he;pageId=null;worldViewport={x:0,y:0,w:0,h:0};_nodeCount=0;_culledCount=0;_flashes=[];_flashPaint=null;_aiActiveNodes=new Set;_aiDoneFlashes=[];DEFAULT_FONT_SIZE=14;COMPONENT_SET_BORDER_WIDTH=xe;COMPONENT_SET_DASH=6;COMPONENT_SET_DASH_GAP=4;color4f(e,t,n,r){let i=this._tmpColor;return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}ltrb(e,t,n,r){let i=this._tmpRect;return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}selColor(e=1){return this.ck.Color4f(j.r,j.g,j.b,e)}compColor(e=1){return this.ck.Color4f(Ce.r,Ce.g,Ce.b,e)}isComponentType(e){return e===`COMPONENT`||e===`COMPONENT_SET`||e===`INSTANCE`}isRectangularType(e){return e===`FRAME`||e===`RECTANGLE`||e===`ROUNDED_RECTANGLE`||e===`COMPONENT`||e===`INSTANCE`||e===`SECTION`||e===`GROUP`}effectOverflow(e){let t=0;for(let n of e.effects){if(!n.visible)continue;let e=n.radius,r=n.spread,i=Math.abs(n.offset.x),a=Math.abs(n.offset.y);t=Math.max(t,e+r+i,e+r+a)}return t}constructor(e,t,n){this.ck=e,this.surface=t,this.profiler=new Rh(e,n??null),this.fillPaint=new e.Paint,this.fillPaint.setStyle(e.PaintStyle.Fill),this.fillPaint.setAntiAlias(!0),this.strokePaint=new e.Paint,this.strokePaint.setStyle(e.PaintStyle.Stroke),this.strokePaint.setAntiAlias(!0),this.selectionPaint=new e.Paint,this.selectionPaint.setStyle(e.PaintStyle.Stroke),this.selectionPaint.setStrokeWidth(1),this.selectionPaint.setColor(this.selColor()),this.selectionPaint.setAntiAlias(!0),this.parentOutlinePaint=new e.Paint,this.parentOutlinePaint.setStyle(e.PaintStyle.Stroke),this.parentOutlinePaint.setStrokeWidth(1),this.parentOutlinePaint.setColor(this.selColor(ce)),this.parentOutlinePaint.setAntiAlias(!0),this.parentOutlinePaint.setPathEffect(e.PathEffect.MakeDash([4,4],0)),this.snapPaint=new e.Paint,this.snapPaint.setStyle(e.PaintStyle.Stroke),this.snapPaint.setStrokeWidth(1),this.snapPaint.setColor(this.ck.Color4f(re.r,re.g,re.b,1)),this.snapPaint.setAntiAlias(!0),this.auxFill=new e.Paint,this.auxFill.setStyle(e.PaintStyle.Fill),this.auxFill.setAntiAlias(!0),this.auxStroke=new e.Paint,this.auxStroke.setStyle(e.PaintStyle.Stroke),this.auxStroke.setAntiAlias(!0),this.opacityPaint=new e.Paint,this.effectLayerPaint=new e.Paint,this.textFont=new e.Font(null,14);let r=A;this.rulerBgPaint=new e.Paint,this.rulerBgPaint.setColor(e.Color4f(r.r,r.g,r.b,1)),this.rulerTickPaint=new e.Paint,this.rulerTickPaint.setColor(e.Color4f(oe.r,oe.g,oe.b,1)),this.rulerTickPaint.setStrokeWidth(1),this.rulerTickPaint.setAntiAlias(!0);let i=ie;this.rulerTextPaint=new e.Paint,this.rulerTextPaint.setColor(e.Color4f(i.r,i.g,i.b,1)),this.rulerTextPaint.setAntiAlias(!0),this.rulerHlPaint=new e.Paint,this.rulerHlPaint.setAntiAlias(!0),this.rulerBadgePaint=new e.Paint,this.rulerBadgePaint.setAntiAlias(!0),this.rulerLabelPaint=new e.Paint,this.rulerLabelPaint.setColor(e.Color4f(1,1,1,1)),this.rulerLabelPaint.setAntiAlias(!0),this.penPathPaint=new e.Paint,this.penPathPaint.setStyle(e.PaintStyle.Stroke),this.penPathPaint.setStrokeWidth(1),this.penPathPaint.setColor(e.Color4f(.698,.698,.698,1)),this.penPathPaint.setAntiAlias(!0),this.penLiveStrokePaint=new e.Paint,this.penLiveStrokePaint.setStyle(e.PaintStyle.Stroke),this.penLiveStrokePaint.setStrokeWidth(2),this.penLiveStrokePaint.setColor(e.Color4f(0,0,0,1)),this.penLiveStrokePaint.setAntiAlias(!0),this.penHandlePaint=new e.Paint,this.penHandlePaint.setStyle(e.PaintStyle.Stroke),this.penHandlePaint.setStrokeWidth(1),this.penHandlePaint.setColor(this.selColor(ce)),this.penHandlePaint.setAntiAlias(!0),this.penVertexFill=new e.Paint,this.penVertexFill.setStyle(e.PaintStyle.Fill),this.penVertexFill.setColor(e.WHITE),this.penVertexFill.setAntiAlias(!0),this.penVertexStroke=new e.Paint,this.penVertexStroke.setStyle(e.PaintStyle.Stroke),this.penVertexStroke.setStrokeWidth(1),this.penVertexStroke.setColor(this.selColor()),this.penVertexStroke.setAntiAlias(!0)}getFontProvider(){return this.fontProvider}async loadFonts(){console.log(`[Renderer] loadFonts() called`),this.fontProvider=this.ck.TypefaceFontProvider.Make();let{initFontService:e,loadFont:t,ensureArabicFallback:n,ensureCJKFallback:r,ensureEmojiFallback:i}=await Pe(async()=>{let{initFontService:e,loadFont:t,ensureArabicFallback:n,ensureCJKFallback:r,ensureEmojiFallback:i}=await import(`./fonts-CtHr95ct.js`);return{initFontService:e,loadFont:t,ensureArabicFallback:n,ensureCJKFallback:r,ensureEmojiFallback:i}},__vite__mapDeps([2,3,4,5,6]));e(this.ck,this.fontProvider),console.log(`[Renderer] Loading default font:`,_e);let a=await t(_e,`Regular`);if(console.log(`[Renderer] Default font data loaded:`,a?`success`:`failed`),a){let e=this.ck.Typeface.MakeFreeTypeFaceFromData(a);e&&(this.textFont?.delete(),this.labelFont?.delete(),this.sizeFont?.delete(),this.sectionTitleFont?.delete(),this.componentLabelFont?.delete(),this.textFont=new this.ck.Font(e,14),this.labelFont=new this.ck.Font(e,11),this.sizeFont=new this.ck.Font(e,10),this.sectionTitleFont=new this.ck.Font(e,12),this.componentLabelFont=new this.ck.Font(e,11),this.profiler.setTypeface(e),console.log(`[Renderer] Default font registered in CanvasKit`)),this.fontMgr=this.ck.FontMgr.FromData(a)??null}this.fontsLoaded=!0,this.invalidateAllPictures(),console.log(`[Renderer] Awaiting ensureCJKFallback()`);let o=await r();console.log(`[Renderer] CJK fallback resolved:`,o),console.log(`[Renderer] Awaiting ensureArabicFallback()`);let s=await n();console.log(`[Renderer] Arabic fallback resolved:`,s),console.log(`[Renderer] Awaiting ensureEmojiFallback()`);let c=await i();console.log(`[Renderer] Emoji fallback resolved:`,c),(o.length>0||s.length>0||c.length>0)&&this.invalidateAllPictures()}async prepareForExport(e,t,n){let{collectFontKeys:r,loadFont:i}=await Pe(async()=>{let{collectFontKeys:e,loadFont:t}=await import(`./fonts-CtHr95ct.js`);return{collectFontKeys:e,loadFont:t}},__vite__mapDeps([2,3,4,5,6])),{getTextMeasurer:a,setTextMeasurer:o,computeAllLayouts:s}=await Pe(async()=>{let{getTextMeasurer:e,setTextMeasurer:t,computeAllLayouts:n}=await import(`./layout-CxLxNGKf.js`);return{getTextMeasurer:e,setTextMeasurer:t,computeAllLayouts:n}},__vite__mapDeps([7,8,9])),c=a();o((e,t)=>this.measureTextNode(e,t));let l=r(e,n);return await Promise.all(l.map(([e,t])=>i(e,t))),s(e,t),()=>o(c)}replaceSurface(e){this.surface.delete(),this.surface=e,this.invalidateScenePicture()}invalidateScenePicture(){this.scenePicture?.delete(),this.scenePicture=null,this.scenePictureVersion=-1}invalidateAllPictures(){this.invalidateScenePicture();for(let e of this.nodePictureCache.values())e?.delete();this.nodePictureCache.clear()}invalidateNodePicture(e){let t=this.nodePictureCache.get(e);t&&(t.delete(),this.nodePictureCache.delete(e))}flashNode(e){this._flashes.push({nodeId:e,startTime:performance.now()})}aiMarkActive(e){for(let t of e)this._aiActiveNodes.add(t)}aiMarkDone(e){let t=performance.now();for(let n of e)this._aiActiveNodes.delete(n)&&this._aiDoneFlashes.push({nodeId:n,startTime:t})}aiFlashDone(e){let t=performance.now();for(let n of e)this._aiDoneFlashes.push({nodeId:n,startTime:t})}aiClearActive(){this._aiActiveNodes.clear()}aiClearAll(){this._aiActiveNodes.clear(),this._aiDoneFlashes=[]}get hasActiveFlashes(){return this._flashes.length>0||this._aiActiveNodes.size>0||this._aiDoneFlashes.length>0}hitTestSectionTitle(e,t,n){if(!this.sectionTitleFont)return null;let r=e.getNode(this.pageId??e.rootId);if(!r)return null;let i=this.sectionTitleFont,a=null,o=(r,s,c,l)=>{let u=e.getNode(r);if(u)for(let r=u.childIds.length-1;r>=0;r--){if(a)return;let d=u.childIds[r],f=e.getNode(d);if(!f||!f.visible)continue;let p=s+f.x,m=c+f.y;if(f.type===`SECTION`){let e=i.getGlyphIDs(f.name),r=i.getGlyphWidths(e),s=0;for(let e of r)s+=e;let c=Math.min(s+16,f.width*this.zoom)/this.zoom,u=24/this.zoom,h=6/this.zoom,g=t-p,_=n-m,v=g,y=_;if(f.rotation!==0){let e=-f.rotation*Math.PI/180,t=Math.cos(e),n=Math.sin(e);v=g*t-_*n,y=g*n+_*t}let b=l?h:-u-h;if(v>=0&&v<=0+c&&y>=b&&y<=b+u){a=f;return}o(d,p,m,!0)}else f.childIds.length>0&&o(d,p,m,l)}};return o(r.id,0,0,!1),a}hitTestComponentLabel(e,t,n){if(!this.componentLabelFont)return null;let r=e.getNode(this.pageId??e.rootId);if(!r)return null;let i=this.componentLabelFont,a=new Set([`COMPONENT`,`COMPONENT_SET`]),o=null,s=(r,c,l)=>{let u=e.getNode(r);if(u)for(let r=u.childIds.length-1;r>=0;r--){if(o)return;let d=u.childIds[r],f=e.getNode(d);if(!f||!f.visible)continue;let p=c+f.x,m=l+f.y;if(a.has(f.type)){let e=i.getGlyphIDs(f.name),r=i.getGlyphWidths(e),a=0;for(let e of r)a+=e;let s=(14+a)/this.zoom,c=11/this.zoom,l=6/this.zoom,d=u.type===`COMPONENT_SET`,h=p,g;if(g=d?m+l:m-c-l,t>=h&&t<=h+s&&n>=g&&n<=g+c){o=f;return}}f.childIds.length>0&&s(d,p,m)}};return s(r.id,0,0),o}hitTestFrameTitle(e,t,n,r){if(!this.labelFont||r.size!==1)return null;let i=[...r][0],a=e.getNode(i);if(a?.type!==`FRAME`)return null;let o=a.parentId?e.getNode(a.parentId):null;if(!(!o||o.type===`CANVAS`||o.type===`SECTION`))return null;let s=e.getAbsolutePosition(i),c=this.labelFont,l=c.getGlyphIDs(a.name),u=c.getGlyphWidths(l),d=0;for(let e of u)d+=e;let f=d/this.zoom,p=11/this.zoom,m=t-s.x,h=n-s.y,g=m,_=h;if(a.rotation!==0){let e=-a.rotation*Math.PI/180,t=Math.cos(e),n=Math.sin(e);g=m*t-h*n,_=m*n+h*t}let v=-8/this.zoom-p;return g>=0&&g<=0+f&&_>=v&&_<=v+p?a:null}renderSceneToCanvas(e,t,n){let r=this.worldViewport;this.worldViewport={x:-1e9,y:-1e9,w:2e9,h:2e9};let i=t.getNode(n);if(i)for(let n of i.childIds)this.renderNode(e,t,n,{});this.worldViewport=r}renderFromEditorState(e,t,n,r,i,a=!0){let o=e;this.dpr=de&&window.devicePixelRatio||1,this.panX=e.panX,this.panY=e.panY,this.zoom=e.zoom,this.viewportWidth=r,this.viewportHeight=i,this.showRulers=a,this.pageColor=e.pageColor,this.pageId=e.currentPageId,this.render(t,e.selectedIds,{hoveredNodeId:e.hoveredNodeId,enteredContainerId:e.enteredContainerId,editingTextId:e.editingTextId,textEditor:n,marquee:e.marquee,snapGuides:e.snapGuides,rotationPreview:e.rotationPreview,dropTargetId:e.dropTargetId,layoutInsertIndicator:e.layoutInsertIndicator,penState:e.penState?{...e.penState,cursorX:e.penCursorX??void 0,cursorY:e.penCursorY??void 0}:null,nodeEditState:o.nodeEditState??null,remoteCursors:e.remoteCursors},e.sceneVersion)}render(e,t,n={},r=-1){let i=this.profiler;i.beginFrame(),e.clearAbsPosCache();let a=this.surface.getCanvas();a.clear(this.ck.Color4f(this.pageColor.r,this.pageColor.g,this.pageColor.b,1)),this.worldViewport={x:-this.panX/this.zoom,y:-this.panY/this.zoom,w:this.viewportWidth/this.zoom,h:this.viewportHeight/this.zoom};let o=n.dropTargetId!=null||n.rotationPreview!=null||n.editingTextId!=null||n.nodeEditState!=null,s=!o&&this.scenePicture&&r===this.scenePictureVersion&&this.pageId===this.scenePicturePageId;if(i.setCacheHit(!!s),a.save(),a.scale(this.dpr,this.dpr),a.translate(this.panX,this.panY),a.scale(this.zoom,this.zoom),i.beginPhase(`render:scene`),s)i.beginPhase(`render:drawPicture`),this.scenePicture&&a.drawPicture(this.scenePicture),i.endPhase(`render:drawPicture`);else if(o){this._nodeCount=0,this._culledCount=0,i.beginPhase(`render:volatile`);let t=e.getNode(this.pageId??e.rootId);if(t)for(let r of t.childIds)this.renderNode(a,e,r,n,0,0);i.endPhase(`render:volatile`)}else this._nodeCount=0,this._culledCount=0,i.beginPhase(`render:recordPicture`),this.recordScenePicture(a,e,r),i.endPhase(`render:recordPicture`);i.endPhase(`render:scene`),a.restore(),a.save(),a.scale(this.dpr,this.dpr),this.labelCache.update(e,this.pageId,r),i.beginPhase(`render:sectionTitles`),this.drawSectionTitles(a,e),i.endPhase(`render:sectionTitles`),i.beginPhase(`render:componentLabels`),this.drawComponentLabels(a,e),i.endPhase(`render:componentLabels`),a.restore(),a.save(),a.scale(this.dpr,this.dpr),this.drawHoverHighlight(a,e,n.hoveredNodeId===n.nodeEditState?.nodeId?null:n.hoveredNodeId),this.drawEnteredContainer(a,e,n.enteredContainerId),i.beginPhase(`render:selection`),this.drawSelection(a,e,t,n),i.endPhase(`render:selection`),this.drawFlashes(a,e),this.drawSnapGuides(a,n.snapGuides),this.drawMarquee(a,n.marquee),this.drawLayoutInsertIndicator(a,n.layoutInsertIndicator),this.drawNodeEditOverlay(a,e,n.nodeEditState),this.drawPenOverlay(a,n.penState),this.drawRemoteCursors(a,e,n.remoteCursors),i.beginPhase(`render:rulers`),this.showRulers&&this.drawRulers(a,e,t),i.endPhase(`render:rulers`),i.drawHUD(a,this.showRulers),a.restore(),i.beginPhase(`render:flush`),this.surface.flush(),i.endPhase(`render:flush`),i.setNodeCounts(this._nodeCount,this._culledCount),i.endFrame()}recordScenePicture(e,t,n){this.scenePicture?.delete();let r=this.worldViewport;this.worldViewport={x:-1e6,y:-1e6,w:2e6,h:2e6};let i=new this.ck.PictureRecorder,a=t.getNode(this.pageId??t.rootId),o=a?a.childIds.map(e=>t.getNode(e)).filter(e=>e!=null):[],s=o.length>0?m(o,e=>t.getAbsolutePosition(e)):{x:0,y:0,width:1,height:1},c=1024,l=this.ck.LTRBRect(s.x-c,s.y-c,s.x+s.width+c,s.y+s.height+c),u=i.beginRecording(l);if(a)for(let e of a.childIds)this.renderNode(u,t,e,{},0,0);this.scenePicture=i.finishRecordingAsPicture(),i.delete(),this.worldViewport=r,this.scenePictureVersion=n,this.scenePicturePageId=this.pageId,e.drawPicture(this.scenePicture)}invalidateVectorPath(e){let t=this.vectorPathCache.get(e);if(t){for(let e of t)e.delete();this.vectorPathCache.delete(e)}for(let t of[this.fillGeometryCache,this.strokeGeometryCache]){let n=t.get(e);if(n){for(let e of n)e.delete();t.delete(e)}}}measureTextNode(e,t){return M_(this,e,t)}isNodeFontLoaded(e){return j_(this,e)}buildTextPicture(e){return N_(this,e)}buildParagraph(e,t,n){return z_(this,e,t,n)}resolveFillColorInfo(e,t,n,r){let i=n.boundVariables[`fills/${t}/color`];if(i){let e=r.resolveColorVariable(i);if(e)return{color:e,cssColor:``,sourceSpace:`srgb`,targetSpace:r.documentColorSpace,clipped:!1}}return g(e,t,n,{documentColorSpace:r.documentColorSpace})}resolveFillColor(e,t,n,r){return this.resolveFillColorInfo(e,t,n,r).color}resolveStrokeColorInfo(e,t,n,r){let i=n.boundVariables[`strokes/${t}/color`];if(i){let e=r.resolveColorVariable(i);if(e)return{color:e,cssColor:``,sourceSpace:`srgb`,targetSpace:r.documentColorSpace,clipped:!1}}return S(e,t,n,{documentColorSpace:r.documentColorSpace})}resolveStrokeColor(e,t,n,r){return this.resolveStrokeColorInfo(e,t,n,r).color}screenToCanvas(e,t){return{x:(e-this.panX)/this.zoom,y:(t-this.panY)/this.zoom}}destroyed=!1;destroy(){if(!this.destroyed){this.destroyed=!0;for(let e of this.imageCache.values())e.delete();this.imageCache.clear();for(let e of[this.vectorPathCache,this.fillGeometryCache,this.strokeGeometryCache]){for(let t of e.values())for(let e of t)e.delete();e.clear()}this.fillPaint.delete(),this.strokePaint.delete(),this.selectionPaint.delete(),this.snapPaint.delete(),this.auxFill.delete(),this.auxStroke.delete(),this.opacityPaint.delete(),this.textFont?.delete(),this.labelFont?.delete(),this.sizeFont?.delete(),this.fontMgr?.delete(),this.fontProvider?.delete(),this.rulerBgPaint.delete(),this.rulerTickPaint.delete(),this.rulerTextPaint.delete(),this.rulerHlPaint.delete(),this.rulerBadgePaint.delete(),this.rulerLabelPaint.delete(),this.penPathPaint.delete(),this.penLiveStrokePaint.delete(),this.penHandlePaint.delete(),this.penVertexFill.delete(),this.penVertexStroke.delete(),this.effectLayerPaint.delete();for(let e of this.imageFilterCache.values())e?.delete();this.imageFilterCache.clear();for(let e of this.maskFilterCache.values())e?.delete();this.maskFilterCache.clear();for(let e of this.nodePictureCache.values())e?.delete();this.nodePictureCache.clear(),this.scenePicture?.delete(),this._flashPaint?.delete(),this.profiler.destroy(),this.surface.delete()}}drawHoverHighlight(e,t,n){jg(this,e,t,n)}drawEnteredContainer(e,t,n){Mg(this,e,t,n)}drawSelection(e,t,n,r){Ng(this,e,t,n,r)}drawNodeSelection(e,t,n,r){Fg(this,e,t,n,r)}drawSelectionLabels(e,t,n,r){Sg(this,e,t,n,r)}drawParentFrameOutlines(e,t,n){Ig(this,e,t,n)}drawNodeOutline(e,t,n,r){Lg(this,e,t,n,r)}drawGroupBounds(e,t,n){Rg(this,e,t,n)}getRotatedCorners(e,t){return zg(this,e,t)}drawHandle(e,t,n){Bg(this,e,t,n)}drawSnapGuides(e,t){Vg(this,e,t)}drawMarquee(e,t){Hg(this,e,t)}drawFlashes(e,t){Ug(this,e,t),Vh(this,e,t)}drawLayoutInsertIndicator(e,t){Wg(this,e,t)}drawTextEditOverlay(e,t,n){Gg(this,e,t,n)}drawNodeEditOverlay(e,t,n){sg(this,e,t,n)}drawPenOverlay(e,t){Og(this,e,t)}drawRemoteCursors(e,t,n){kg(this,e,t,n)}drawRulers(e,t,n){Yg(this,e,t,n)}drawSectionTitles(e,t){tg(this,e,t)}drawComponentLabels(e,t){rg(this,e,t)}renderNode(e,t,n,r,i=0,a=0){r_(this,e,t,n,r,i,a)}renderSection(e,t,n){i_(this,e,t,n)}renderComponentSet(e,t,n){a_(this,e,t,n)}renderShape(e,t,n){o_(this,e,t,n)}renderShapeUncached(e,t,n){m_(this,e,t,n)}renderEffects(e,t,n,r,i,a){h_(this,e,t,n,r,i,a)}renderText(e,t){g_(this,e,t)}drawNodeFill(e,t,n,r){qh(this,e,t,n,r)}applyFill(e,t,n,r=0){return Jh(this,e,t,n,r)}applyGradientFill(e,t,n){Yh(this,e,t,n)}applyImageFill(e,t,n){return Xh(this,e,t,n)}drawArc(e,t,n){Zh(this,e,t,n)}drawNodeStroke(e,t,n,r){E_(this,e,t,n,r)}drawStrokeWithAlign(e,t,n,r,i){D_(this,e,t,n,r,i)}drawRRectStrokeWithAlign(e,t,n,r){O_(this,e,t,n,r)}drawIndividualSideStrokes(e,t,n){k_(this,e,t,n)}strokeNodeShape(e,t,n){A_(this,e,t,n)}makeNodeShapePath(e,t,n){return __(this,e,t,n)}makePolygonPath(e){return v_(this,e)}makeRRect(e){return y_(this,e)}makeRRectWithSpread(e,t){return b_(this,e,t)}makeRRectWithOffset(e,t,n,r){return x_(this,e,t,n,r)}clipNodeShape(e,t,n,r){S_(this,e,t,n,r)}getVectorPaths(e){return C_(this,e)}getFillGeometry(e){return w_(this,e)}getStrokeGeometry(e){return T_(this,e)}getCachedDropShadow(e,t,n,r){return Hh(this,e,t,n,r)}getCachedBlur(e){return Uh(this,e)}getCachedDecalBlur(e){return Wh(this,e)}getCachedMaskBlur(e){return Gh(this,e)}applyClippedBlur(e,t,n,r,i){Kh(this,e,t,n,r,i)}},V_=null,H_=null;async function U_(){if(V_)return V_;let t=(await Pe(async()=>{let{default:t}=await import(`./canvaskit-Dqs2w2Fj.js`).then(t=>e(t.default,1));return{default:t}},__vite__mapDeps([10,4,11]))).default,n=import.meta.resolve(`canvaskit-wasm/full`),r=new URL(`.`,n).pathname;return V_=await t({locateFile:e=>r+e}),V_}async function W_(){let e=await U_();if(H_)return{ck:e,renderer:H_};let t=e.MakeSurface(1,1);if(!t)throw Error(`Failed to create CanvasKit surface`);let n=new B_(e,t);return n.viewportWidth=1,n.viewportHeight=1,n.dpr=1,await n.loadFonts(),H_=n,{ck:e,renderer:n}}async function G_(e,t,n,r={}){let{ck:i,renderer:a}=await W_();a.invalidateAllPictures();let o=await a.prepareForExport(e,t,n);try{return w(i,a,e,t,n,{scale:r.scale??1,format:r.format??`PNG`,quality:r.quality})}finally{o()}}var K_=new Map([[12,`xs`],[14,`sm`],[16,`base`],[18,`lg`],[20,`xl`],[24,`2xl`],[30,`3xl`],[36,`4xl`],[48,`5xl`],[60,`6xl`],[72,`7xl`],[96,`8xl`],[128,`9xl`]]),q_=new Map([[0,`0`],[5,`5`],[10,`10`],[15,`15`],[20,`20`],[25,`25`],[30,`30`],[35,`35`],[40,`40`],[45,`45`],[50,`50`],[55,`55`],[60,`60`],[65,`65`],[70,`70`],[75,`75`],[80,`80`],[85,`85`],[90,`90`],[95,`95`],[100,`100`]]),J_=new Map([[100,`thin`],[200,`extralight`],[300,`light`],[400,`normal`],[500,`medium`],[600,`semibold`],[700,`bold`],[800,`extrabold`],[900,`black`]]),Y_=new Map([[2,`sm`],[4,`DEFAULT`],[6,`md`],[8,`lg`],[12,`xl`],[16,`2xl`],[24,`3xl`],[9999,`full`]]);function X_(e){if(e===0)return`0`;if(e===1)return`px`;let t=e/4;return Number.isInteger(t)||t*2===Math.round(t*2)?String(t):`[${e}px]`}function Z_(e){let t=e.toLowerCase();return t===`#ffffff`||t===`#fff`?`white`:t===`#000000`||t===`#000`?`black`:t===`#00000000`?`transparent`:`[${e}]`}function Q_(e){return K_.get(e)??`[${e}px]`}function $_(e){return J_.get(e)??`[${e}]`}function ev(e){if(e>=9999)return`full`;let t=Y_.get(e);return t===`DEFAULT`?``:t||`[${e}px]`}function tv(e){let t=Math.round(e*100);return q_.get(t)??`[${e}]`}var nv={FRAME:`Frame`,RECTANGLE:`Rectangle`,ROUNDED_RECTANGLE:`Rectangle`,ELLIPSE:`Ellipse`,TEXT:`Text`,LINE:`Line`,STAR:`Star`,POLYGON:`Polygon`,VECTOR:`Vector`,GROUP:`Group`,SECTION:`Section`,COMPONENT:`Component`,COMPONENT_SET:`Frame`,INSTANCE:`Frame`},rv={FRAME:`div`,RECTANGLE:`div`,ROUNDED_RECTANGLE:`div`,ELLIPSE:`div`,TEXT:`p`,LINE:`div`,STAR:`div`,POLYGON:`div`,VECTOR:`div`,GROUP:`div`,SECTION:`section`,COMPONENT:`div`,COMPONENT_SET:`div`,INSTANCE:`div`};function iv(e,t=1){return je(e,t)}function av(e){let t=e.filter(e=>e.visible&&e.type===`SOLID`);return t.length===1?iv(t[0].color,t[0].opacity):null}function ov(e){let t=e.filter(e=>e.visible);return t.length===1?{color:iv(t[0].color,t[0].opacity),weight:t[0].weight}:null}function sv(e){return e.type!==`DROP_SHADOW`&&e.type!==`INNER_SHADOW`?null:`${e.offset.x} ${e.offset.y} ${e.radius} ${iv(e.color,e.color.a)}`}function cv(e){if(e.type!==`DROP_SHADOW`&&e.type!==`INNER_SHADOW`)return null;let t=Me(e.color),n=e.type===`INNER_SHADOW`?`inset_`:``,r=e.spread===0?``:`_${e.spread}px`;return`${n}${e.offset.x}px_${e.offset.y}px_${e.radius}px${r}_${t}`}function lv(e){let t=Number(e.toFixed(2)),n=Math.round(t);return t===n&&new Set([0,1,2,3,6,12,45,90,180]).has(n)?String(n):`[${t}deg]`}function uv(e){return`['${e.replace(/\\/g,`\\\\`).replace(/'/g,`\\'`)}']`}var dv={"{":`&#123;`,"}":`&#125;`,"<":`&lt;`,">":`&gt;`,"&":`&amp;`};function fv(e){return e.replace(/[{}<>&]/g,e=>dv[e])}function pv(e,t){return typeof t==`string`?`${e}="${t}"`:typeof t==`number`?`${e}={${t}}`:typeof t==`boolean`?t?e:`${e}={false}`:`${e}={${JSON.stringify(t)}}`}function mv(e,t){let n=e.parentId?t.getNode(e.parentId):null;return{isAutoLayout:e.layoutMode!==`NONE`,isGrid:e.layoutMode===`GRID`,isFlex:e.layoutMode===`HORIZONTAL`||e.layoutMode===`VERTICAL`,parentIsAutoLayout:n?n.layoutMode!==`NONE`:!1,parentIsGrid:n?n.layoutMode===`GRID`:!1}}function hv(e){let{paddingTop:t,paddingRight:n,paddingBottom:r,paddingLeft:i}=e;return t===0&&n===0&&r===0&&i===0?null:{pt:t,pr:n,pb:r,pl:i}}function gv(e,t,n,r){let{pt:i,pr:a,pb:o,pl:s}=e;return i===a&&a===o&&o===s?[t(i)]:i===o&&s===a?n(i,s):r(e)}function _v(e){if(e.cornerRadius<=0)return null;if(e.independentCorners)return{tl:e.topLeftRadius,tr:e.topRightRadius,br:e.bottomRightRadius,bl:e.bottomLeftRadius};let t=e.cornerRadius;return{tl:t,tr:t,br:t,bl:t}}function vv(e){return e.sizing===`FR`?`${e.value}fr`:e.sizing===`FIXED`?`${e.value}px`:`auto`}function yv(e){return e.map(vv).join(` `)}function bv(e,t){t.push([`grid`,!0]),e.gridTemplateColumns.length>0&&t.push([`columns`,yv(e.gridTemplateColumns)]),e.gridTemplateRows.length>0&&t.push([`rows`,yv(e.gridTemplateRows)]),e.width>0&&t.push([`w`,e.width]),e.gridTemplateRows.length>0&&e.height>0&&t.push([`h`,e.height]),e.gridColumnGap>0&&t.push([`columnGap`,e.gridColumnGap]),e.gridRowGap>0&&t.push([`rowGap`,e.gridRowGap])}function xv(e,t){t.push([`flex`,e.layoutMode===`HORIZONTAL`?`row`:`col`]),e.layoutDirection===`RTL`&&t.push([`dir`,`rtl`]);let n=e.layoutMode===`HORIZONTAL`?`width`:`height`,r=e.layoutMode===`HORIZONTAL`?`height`:`width`;e.primaryAxisSizing===`FILL`?t.push([n===`width`?`w`:`h`,`fill`]):e.primaryAxisSizing!==`HUG`&&t.push([n===`width`?`w`:`h`,e[n]]),e.counterAxisSizing===`FILL`?t.push([r===`width`?`w`:`h`,`fill`]):e.counterAxisSizing!==`HUG`&&t.push([r===`width`?`w`:`h`,e[r]])}function Sv(e,t){if(!e.gridPosition)return;let n=e.gridPosition;n.column>0&&t.push([`colStart`,n.column]),n.row>0&&t.push([`rowStart`,n.row]),n.columnSpan>1&&t.push([`colSpan`,n.columnSpan]),n.rowSpan>1&&t.push([`rowSpan`,n.rowSpan])}function Cv(e,t){e.itemSpacing>0&&t.push([`gap`,e.itemSpacing]),e.layoutWrap===`WRAP`&&(t.push([`wrap`,!0]),e.counterAxisSpacing>0&&t.push([`rowGap`,e.counterAxisSpacing])),e.primaryAxisAlign===`CENTER`?t.push([`justify`,`center`]):e.primaryAxisAlign===`MAX`?t.push([`justify`,`end`]):e.primaryAxisAlign===`SPACE_BETWEEN`&&t.push([`justify`,`between`]),e.counterAxisAlign===`CENTER`?t.push([`items`,`center`]):e.counterAxisAlign===`MAX`?t.push([`items`,`end`]):e.counterAxisAlign===`STRETCH`&&t.push([`items`,`stretch`])}function wv(e,t){let n=hv(e);n&&t.push(...gv(n,e=>[`p`,e],(e,t)=>[[`py`,e],[`px`,t]],({pt:e,pr:t,pb:n,pl:r})=>{let i=[];return e>0&&i.push([`pt`,e]),t>0&&i.push([`pr`,t]),n>0&&i.push([`pb`,n]),r>0&&i.push([`pl`,r]),i}))}function Tv(e,t){let n=_v(e);if(!n)return;let{tl:r,tr:i,br:a,bl:o}=n;r===i&&i===a&&a===o?t.push([`rounded`,r]):(r>0&&t.push([`roundedTL`,r]),i>0&&t.push([`roundedTR`,i]),a>0&&t.push([`roundedBR`,a]),o>0&&t.push([`roundedBL`,o]))}function Ev(e,t){let n=av(e.fills);n&&t.push([`bg`,n]);let r=ov(e.strokes);r&&(t.push([`stroke`,r.color]),r.weight!==1&&t.push([`strokeWidth`,r.weight])),Tv(e,t),e.cornerSmoothing>0&&t.push([`cornerSmoothing`,e.cornerSmoothing]),e.opacity<1&&t.push([`opacity`,Math.round(e.opacity*100)/100]),e.rotation!==0&&t.push([`rotate`,Math.round(e.rotation*100)/100]),e.blendMode!==`PASS_THROUGH`&&e.blendMode!==`NORMAL`&&t.push([`blendMode`,e.blendMode.toLowerCase()]),e.clipsContent&&t.push([`overflow`,`hidden`]);for(let n of e.effects)if(n.visible)if(n.type===`DROP_SHADOW`||n.type===`INNER_SHADOW`){let e=sv(n);e&&t.push([`shadow`,e])}else(n.type===`LAYER_BLUR`||n.type===`BACKGROUND_BLUR`)&&t.push([`blur`,n.radius])}function Dv(e,t,n){t.parentIsAutoLayout||t.parentIsGrid||(e.x!==0&&n.push([`x`,e.x]),e.y!==0&&n.push([`y`,e.y]))}function Ov(e,t,n,r){if(t.isGrid?bv(e,r):t.isFlex?xv(e,r):e.type===`TEXT`?kv(e,n,r):(e.width>0&&r.push([`w`,e.width]),e.height>0&&r.push([`h`,e.height])),t.parentIsAutoLayout&&(e.layoutGrow>0&&r.push([`grow`,e.layoutGrow]),e.layoutAlignSelf===`STRETCH`)){let t=e.parentId?n.getNode(e.parentId):null;if(t&&(t.layoutMode===`HORIZONTAL`||t.layoutMode===`VERTICAL`)){let e=t.layoutMode===`HORIZONTAL`?`h`:`w`;r.some(([t])=>t===e)||r.push([e,`fill`])}}}function kv(e,t,n){let r=e.textAutoResize,i=r===`NONE`||r===`TRUNCATE`,a=e.layoutAlignSelf===`STRETCH`&&(e.parentId?t.getNode(e.parentId):null)?.layoutMode===`VERTICAL`,o=e.layoutGrow>0&&(e.parentId?t.getNode(e.parentId):null)?.layoutMode===`HORIZONTAL`;r!==`WIDTH_AND_HEIGHT`&&!a&&!o&&e.width>0&&n.push([`w`,e.width]),i&&e.height>0&&n.push([`h`,e.height])}function Av(e,t){let n=Qe(e);e.fontSize!==14&&t.push([`size`,e.fontSize]),e.fontFamily&&e.fontFamily!==`Inter`&&t.push([`font`,e.fontFamily]),e.fontWeight!==400&&(e.fontWeight===700?t.push([`weight`,`bold`]):e.fontWeight===500?t.push([`weight`,`medium`]):t.push([`weight`,e.fontWeight])),n===`RTL`&&t.push([`dir`,`rtl`]),e.textAlignHorizontal!==`LEFT`&&t.push([`textAlign`,e.textAlignHorizontal.toLowerCase()]),e.lineHeight!=null&&t.push([`lineHeight`,e.lineHeight]),e.letterSpacing!==0&&t.push([`letterSpacing`,e.letterSpacing]),e.textDecoration!==`NONE`&&t.push([`textDecoration`,e.textDecoration.toLowerCase()]),e.textCase!==`ORIGINAL`&&t.push([`textCase`,e.textCase.toLowerCase()]),e.maxLines!=null&&t.push([`maxLines`,e.maxLines]),e.textTruncation===`ENDING`&&e.maxLines==null&&t.push([`truncate`,!0]);let r=av(e.fills);if(r){let e=t.findIndex(([e])=>e===`bg`);e!==-1&&t.splice(e,1),t.push([`color`,r])}}function jv(e,t){e.type===`STAR`&&(e.pointCount!==5&&t.push([`points`,e.pointCount]),e.starInnerRadius!==.382&&t.push([`innerRadius`,e.starInnerRadius])),e.type===`POLYGON`&&e.pointCount!==3&&t.push([`points`,e.pointCount])}function Mv(e,t){let n=[],r=mv(e,t);return e.name&&e.name!==e.type&&n.push([`name`,e.name]),Dv(e,r,n),Ov(e,r,t,n),r.parentIsGrid&&Sv(e,n),r.isFlex&&Cv(e,n),r.isAutoLayout&&wv(e,n),Ev(e,n),e.type===`TEXT`&&Av(e,n),jv(e,n),n}function Nv(e,t){let n=ev(t);return n?`${e}-${n}`:e}function Pv(e){return e.every(e=>e.sizing===`FR`&&e.value===1)?String(e.length):`[${e.map(vv).join(`_`)}]`}function Fv(e,t){t.push(`grid`),e.gridTemplateColumns.length>0&&t.push(`grid-cols-${Pv(e.gridTemplateColumns)}`),e.gridTemplateRows.length>0&&t.push(`grid-rows-${Pv(e.gridTemplateRows)}`),e.width>0&&t.push(`w-${X_(e.width)}`),e.gridTemplateRows.length>0&&e.height>0&&t.push(`h-${X_(e.height)}`),e.gridColumnGap>0&&t.push(`gap-x-${X_(e.gridColumnGap)}`),e.gridRowGap>0&&t.push(`gap-y-${X_(e.gridRowGap)}`)}function Iv(e,t){t.push(`flex`),e.layoutDirection===`RTL`&&t.push(`[direction:rtl]`),e.layoutMode===`VERTICAL`&&t.push(`flex-col`);let n=e.layoutMode===`HORIZONTAL`?`width`:`height`,r=e.layoutMode===`HORIZONTAL`?`height`:`width`,i=n===`width`?`w`:`h`,a=r===`width`?`w`:`h`;e.primaryAxisSizing===`FILL`?t.push(`${i}-full`):e.primaryAxisSizing!==`HUG`&&t.push(`${i}-${X_(e[n])}`),e.counterAxisSizing===`FILL`?t.push(`${a}-full`):e.counterAxisSizing!==`HUG`&&t.push(`${a}-${X_(e[r])}`)}function Lv(e,t){if(!e.gridPosition)return;let n=e.gridPosition;n.column>0&&t.push(`col-start-${n.column}`),n.row>0&&t.push(`row-start-${n.row}`),n.columnSpan>1&&t.push(`col-span-${n.columnSpan}`),n.rowSpan>1&&t.push(`row-span-${n.rowSpan}`)}function Rv(e,t){e.itemSpacing>0&&t.push(`gap-${X_(e.itemSpacing)}`),e.layoutWrap===`WRAP`&&(t.push(`flex-wrap`),e.counterAxisSpacing>0&&t.push(`gap-y-${X_(e.counterAxisSpacing)}`)),e.primaryAxisAlign===`CENTER`?t.push(`justify-center`):e.primaryAxisAlign===`MAX`?t.push(`justify-end`):e.primaryAxisAlign===`SPACE_BETWEEN`&&t.push(`justify-between`),e.counterAxisAlign===`CENTER`?t.push(`items-center`):e.counterAxisAlign===`MAX`?t.push(`items-end`):e.counterAxisAlign===`STRETCH`&&t.push(`items-stretch`)}function zv(e,t){let n=hv(e);n&&t.push(...gv(n,e=>`p-${X_(e)}`,(e,t)=>[`py-${X_(e)}`,`px-${X_(t)}`],({pt:e,pr:t,pb:n,pl:r})=>{let i=[];return e>0&&i.push(`pt-${X_(e)}`),t>0&&i.push(`pr-${X_(t)}`),n>0&&i.push(`pb-${X_(n)}`),r>0&&i.push(`pl-${X_(r)}`),i}))}function Bv(e,t){let n=_v(e);if(!n)return;let{tl:r,tr:i,br:a,bl:o}=n;r===i&&i===a&&a===o?t.push(Nv(`rounded`,r)):(r>0&&t.push(Nv(`rounded-tl`,r)),i>0&&t.push(Nv(`rounded-tr`,i)),a>0&&t.push(Nv(`rounded-br`,a)),o>0&&t.push(Nv(`rounded-bl`,o)))}function Vv(e,t){let n=av(e.fills);n&&e.type!==`TEXT`&&t.push(`bg-${Z_(n)}`);let r=ov(e.strokes);r&&(r.weight===1?t.push(`border`):t.push(`border-${X_(r.weight)}`),t.push(`border-${Z_(r.color)}`)),Bv(e,t),e.opacity<1&&t.push(`opacity-${tv(e.opacity)}`),e.rotation!==0&&t.push(`rotate-${lv(e.rotation)}`),e.clipsContent&&t.push(`overflow-hidden`);for(let n of e.effects)if(n.visible)if(n.type===`DROP_SHADOW`||n.type===`INNER_SHADOW`){let e=cv(n);e&&t.push(`shadow-[${e}]`)}else n.type===`LAYER_BLUR`||n.type===`FOREGROUND_BLUR`?t.push(`blur-[${n.radius}px]`):t.push(`backdrop-blur-[${n.radius}px]`)}function Hv(e,t){t.push(`text-${Q_(e.fontSize)}`),Qe(e)===`RTL`&&t.push(`[direction:rtl]`),e.fontFamily&&e.fontFamily!==`Inter`&&t.push(`font-${uv(e.fontFamily)}`),e.fontWeight!==400&&t.push(`font-${$_(e.fontWeight)}`),e.textAlignHorizontal!==`LEFT`&&t.push(`text-${e.textAlignHorizontal.toLowerCase()}`);let n=av(e.fills);n&&t.push(`text-${Z_(n)}`)}function Uv(e,t){let n=[],r=mv(e,t);return r.isGrid?Fv(e,n):r.isFlex?Iv(e,n):(e.width>0&&n.push(`w-${X_(e.width)}`),e.height>0&&n.push(`h-${X_(e.height)}`)),r.parentIsAutoLayout&&e.layoutGrow>0&&n.push(`grow`),r.parentIsGrid&&Lv(e,n),r.isFlex&&Rv(e,n),r.isAutoLayout&&zv(e,n),Vv(e,n),e.type===`TEXT`&&Hv(e,n),n}function Wv(e,t,n,r){let i=(r===`tailwind`?rv:nv)[e.type];if(!i)return``;let a=`  `.repeat(n),o;if(r===`tailwind`){let n=Uv(e,t);o=`${e.name&&e.name!==e.type?` data-name="${e.name}"`:``}${n.length>0?` className="${n.join(` `)}"`:``}`.trim()}else o=Mv(e,t).map(([e,t])=>pv(e,t)).join(` `);let s=o?`<${i} ${o}`:`<${i}`,c=t.getChildren(e.id);if(e.type===`TEXT`){let t=e.text;if(!t)return`${a}${s} />`;let n=fv(t);return n.includes(`
`)?[`${a}${s}>`,...n.split(`
`).map(e=>`${a}  ${e}`),`${a}</${i}>`].join(`
`):`${a}${s}>${n}</${i}>`}if(c.length===0)return`${a}${s} />`;let l=c.filter(e=>e.visible).map(e=>Wv(e,t,n+1,r)).filter(Boolean);return l.length===0?`${a}${s} />`:[`${a}${s}>`,...l,`${a}</${i}>`].join(`
`)}function Gv(e,t,n=`openpencil`){let r=t.getNode(e);return r?Wv(r,t,0,n):``}function Kv(e,t,n=`openpencil`){return e.map(e=>Gv(e,t,n)).filter(Boolean).join(`

`)}function qv(e){function t(e,t){let n=[];function r(t){let i=e.getNode(t);if(i){n.push({...i});for(let e of i.childIds)r(e)}}for(let e of t)r(e);return n}function n(t,n,r){let i=t.map(t=>e.graph.getNode(t)).filter(e=>e!=null),a=l(i);if(a.width===0&&a.height===0&&i.length===0)return;let o=n-(a.x+a.width/2),s=r-(a.y+a.height/2);for(let n of t){let t=e.graph.getNode(n);t&&e.graph.updateNode(n,{x:t.x+o,y:t.y+s})}}async function r(t){let n=Ue(e.graph,t);if(n.length===0)return[];let r=await Promise.all(n.map(([t,n])=>e.loadFont(t,n))),i=n.filter((e,t)=>r[t]===null);return Ze(e.graph,e.state.currentPageId),i}function i(t){let n=new Set(e.state.selectedIds),r=new Set(t.map(e=>e.id)),i=t.filter(e=>!e.parentId||!r.has(e.parentId)),a=[],o=[];for(let t of i){let n=t.parentId??e.state.currentPageId,r=e.graph.cloneTree(t.id,n,{name:t.name+` copy`,x:t.x+20,y:t.y+20});if(!r)continue;a.push(r.id);let i=e.graph.getNode(r.id);i&&o.push(structuredClone(i))}let s=t=>{let n=structuredClone(t);return n.childIds=t.childIds.map(t=>e.graph.getNode(t)).filter(e=>e!=null).map(e=>s(e)).map(e=>e.id),n};for(let e=0;e<o.length;e++)o[e]=s(o[e]);let c=new Map;for(let e of o)c.set(e.id,e);let l=(t,n)=>{let{id:r,parentId:i,childIds:a,...o}=t,s=e.graph.createNode(t.type,n,o);for(let e of a){let t=c.get(e);t&&l(t,s.id)}return s.id};a.length>0&&(e.state.selectedIds=new Set(a),e.undo.push({label:`Duplicate`,forward:()=>{let t=[];for(let n of o){let r=n.parentId??e.state.currentPageId;t.push(l(n,r))}e.state.selectedIds=new Set(t)},inverse:()=>{for(let t of[...e.state.selectedIds].reverse())e.graph.deleteNode(t);e.state.selectedIds=n}}))}function a(t,n){if(n.length===0)return;let r=n.map(e=>e.name).join(`
`),i=Wm(n,e.graph);i&&t.setData(`text/html`,i),t.setData(`text/plain`,r)}function o(i,a){Im(i).then(i=>{if(i){let o=new Set(e.state.selectedIds),c=Um(i.nodes,e.graph,e.state.currentPageId,0,0,i.blobs);if(c.length>0){let{width:i,height:l}=e.getViewportSize();n(c,a?.x??(-e.state.panX+i/2)/e.state.zoom,a?.y??(-e.state.panY+l/2)/e.state.zoom),Ze(e.graph,e.state.currentPageId),e.state.selectedIds=new Set(c);let u=t(e.graph,c),d=e.state.currentPageId;e.undo.push({label:`Paste`,forward:()=>{for(let t of u)e.graph.createNode(t.type,t.parentId??d,{...t,childIds:[]});Ze(e.graph,d),e.state.selectedIds=new Set(c)},inverse:()=>{for(let t of[...c].reverse())e.graph.deleteNode(t);Ze(e.graph,d),e.state.selectedIds=o}}),r(c),s(c)}}})}function s(n){return t(e.graph,n).some(t=>t.fills.some(t=>t.type===`IMAGE`&&t.imageHash&&!e.graph.images.has(t.imageHash)))}function c(){let t=[];for(let n of e.state.selectedIds){let r=e.graph.getNode(n);if(!r||r.locked)continue;let i=r.parentId??e.state.currentPageId,a=e.graph.getNode(i)?.childIds.indexOf(n)??-1;t.push({id:n,parentId:i,snapshot:{...r},index:a})}if(t.length===0)return;let n=new Set(e.state.selectedIds);for(let{id:n}of t)e.graph.deleteNode(n);e.undo.push({label:`Delete`,forward:()=>{for(let{id:n}of t)e.graph.deleteNode(n);e.state.selectedIds=new Set},inverse:()=>{for(let{snapshot:n,parentId:r,index:i}of[...t].reverse())e.graph.createNode(n.type,r,n),i>=0&&e.graph.reorderChild(n.id,r,i);e.state.selectedIds=n}}),e.state.selectedIds=new Set}function u(t){let n=ah(t);return e.graph.images.set(n,t),n}let d=4096;function f(t){let n=e.getCk();if(!n)return null;let r=n.MakeImageFromEncoded(t);if(!r)return null;let i=r.width(),a=r.height();if(r.delete(),i>d||a>d){let e=Math.min(d/i,d/a);i=Math.round(i*e),a=Math.round(a*e)}return{w:i,h:a}}function p(t,n,r,i,a,o=`Image`){let s=u(t),c=o.replace(/\.[^.]+$/,``),l=e.state.currentPageId,d={type:`IMAGE`,imageHash:s,imageScaleMode:`FILL`,color:{r:0,g:0,b:0,a:0},opacity:1,visible:!0},f=e.graph.createNode(`RECTANGLE`,l,{name:c,x:n,y:r,width:i,height:a,fills:[d]}),p=f.id,m={...f};return e.undo.push({label:`Place image`,forward:()=>{e.graph.images.set(s,t),e.graph.createNode(m.type,l,m)},inverse:()=>{e.graph.deleteNode(p),e.graph.images.delete(s);let t=new Set(e.state.selectedIds);t.delete(p),e.state.selectedIds=t}}),p}async function m(t,n,r){let i=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer()),n=f(t);n&&i.push({bytes:t,name:e.name,...n})}if(!i.length)return;let a=0;for(let e of i)a+=e.w;a+=20*(i.length-1);let o=Math.max(...i.map(e=>e.h)),s=n-a/2,c=r-o/2,l=[];for(let e of i){let t=p(e.bytes,s,c,e.w,e.h,e.name);t&&l.push(t),s+=e.w+20}l.length&&(e.state.selectedIds=new Set(l),e.requestRender())}function h(t){return t.map(t=>e.graph.getNode(t)?.name??t).join(`
`)}function g(t){let n=t.length>0?t:e.graph.getChildren(e.state.currentPageId).map(e=>e.id);return T(e.graph,e.state.currentPageId,n)}function _(t){return t.length>0?Kv(t,e.graph):null}return{collectSubtrees:t,centerNodesAt:n,loadFontsForNodes:r,duplicateSelected:i,writeCopyData:a,pasteFromHTML:o,warnMissingImages:s,deleteSelected:c,storeImage:u,placeImageFiles:m,copySelectionAsText:h,copySelectionAsSVG:g,copySelectionAsJSX:_}}function Jv(e,n,r){return r===`assign`?null:{fills:e.fills.map(e=>{let r=t(e);if(e.type===`SOLID`){let t=E(ee(e.color),{documentColorSpace:n}).color;return r.color=t,r.opacity=t.a,r}return e.gradientStops&&(r.gradientStops=e.gradientStops.map(e=>{let t=E(ee(e.color),{documentColorSpace:n}).color;return{...e,color:t}})),r}),strokes:e.strokes.map(e=>{let t=d(e),r=E(ee(e.color),{documentColorSpace:n}).color;return t.color=r,t.opacity=r.a,t}),effects:x(e.effects).map(e=>{let t=E(ee(e.color),{documentColorSpace:n}).color;return{...e,color:t}}),styleRuns:o(e.styleRuns).map(e=>({...e,style:{...e.style,fills:e.style.fills?.map(e=>{let r=t(e);if(e.type===`SOLID`){let t=E(ee(e.color),{documentColorSpace:n}).color;r.color=t,r.opacity=t.a}return r})}}))}}function Yv(e){function t(t,n=`assign`){if(e.graph.documentColorSpace!==t){if(n===`convert`)for(let r of e.graph.getAllNodes()){let i=Jv(r,t,n);i&&e.graph.updateNode(r.id,i)}e.graph.documentColorSpace=t,e.requestRender()}}return{setDocumentColorSpace:t}}function Xv(e){function t(t,n){if(t.length===0)return;let r=new Set(e.state.selectedIds);if(t.length===1){let n=t[0],i=n.type;if(n.type===`COMPONENT`)return;if(n.type===`FRAME`||n.type===`GROUP`){e.graph.updateNode(n.id,{type:`COMPONENT`}),e.state.selectedIds=new Set([n.id]),e.undo.push({label:`Create component`,forward:()=>{e.graph.updateNode(n.id,{type:`COMPONENT`}),e.state.selectedIds=new Set([n.id])},inverse:()=>{e.graph.updateNode(n.id,{type:i}),e.state.selectedIds=r}});return}}n(`COMPONENT`,t)}function n(e,t){e.length<2||e.every(e=>e.type===`COMPONENT`)&&t(`COMPONENT_SET`,e)}function r(t,n,r){let i=e.graph.getNode(t);if(i?.type!==`COMPONENT`)return null;let a=i.parentId??e.state.currentPageId,o=e.graph.createInstance(t,a,{x:n??i.x+i.width+40,y:r??i.y});if(!o)return null;let s=o.id;return e.state.selectedIds=new Set([s]),e.undo.push({label:`Create instance`,forward:()=>{e.graph.createInstance(t,a,{...o}),e.state.selectedIds=new Set([s])},inverse:()=>{e.graph.deleteNode(s),e.state.selectedIds=new Set([t])}}),s}function i(t){if(t?.type!==`INSTANCE`)return;let n=t.componentId;e.graph.detachInstance(t.id),e.state.selectedIds=new Set([t.id]),e.undo.push({label:`Detach instance`,forward:()=>{e.graph.detachInstance(t.id),e.requestRender()},inverse:()=>{e.graph.updateNode(t.id,{type:`INSTANCE`,componentId:n,overrides:{}})}})}function a(t,n){if(!t?.componentId)return;let r=e.graph.getMainComponent(t.id);if(!r)return;let i=r;for(;i&&i.type!==`CANVAS`;)i=i.parentId?e.graph.getNode(i.parentId):void 0;i&&i.id!==e.state.currentPageId&&n(i.id),e.state.selectedIds=new Set([r.id]);let a=e.graph.getAbsolutePosition(r.id),{width:o,height:s}=e.getViewportSize();e.state.panX=o/2-(a.x+r.width/2)*e.state.zoom,e.state.panY=s/2-(a.y+r.height/2)*e.state.zoom,e.requestRender()}return{createComponentFromSelection:t,createComponentSetFromComponents:n,createInstanceFromComponent:r,detachInstance:i,goToMainComponent:a}}function Zv(e){function t(t,n){e.graph.updateNode(t,n),e.runLayoutForNode(t)}function n(t,n,r=`Update`){let i=e.graph.getNode(t);if(!i)return;let a=Object.fromEntries(Object.keys(n).map(e=>[e,i[e]]));e.graph.updateNode(t,n),e.runLayoutForNode(t),e.undo.push({label:r,forward:()=>{e.graph.updateNode(t,n),e.runLayoutForNode(t)},inverse:()=>{e.graph.updateNode(t,a),e.runLayoutForNode(t)}}),e.requestRender()}function r(t,n){let r=e.graph.getNode(t);if(!r)return;let i={layoutMode:r.layoutMode,itemSpacing:r.itemSpacing,paddingTop:r.paddingTop,paddingRight:r.paddingRight,paddingBottom:r.paddingBottom,paddingLeft:r.paddingLeft,primaryAxisSizing:r.primaryAxisSizing,counterAxisSizing:r.counterAxisSizing,primaryAxisAlign:r.primaryAxisAlign,counterAxisAlign:r.counterAxisAlign,gridTemplateColumns:r.gridTemplateColumns,gridTemplateRows:r.gridTemplateRows,gridColumnGap:r.gridColumnGap,gridRowGap:r.gridRowGap,width:r.width,height:r.height},a={layoutMode:n};if(n===`GRID`&&r.layoutMode!==`GRID`){let n=e.graph.getChildren(t),i=Math.max(2,Math.ceil(Math.sqrt(n.length))),o=Math.max(1,Math.ceil(n.length/i));if(a.gridTemplateColumns=Array.from({length:i},()=>({sizing:`FR`,value:1})),a.gridTemplateRows=Array.from({length:o},()=>({sizing:`FR`,value:1})),a.gridColumnGap=0,a.gridRowGap=0,a.primaryAxisSizing=`FIXED`,a.counterAxisSizing=`FIXED`,r.primaryAxisSizing===`HUG`||r.counterAxisSizing===`HUG`){let e=Math.max(...n.map(e=>e.width),100),t=Math.max(...n.map(e=>e.height),100);a.width=e*i,a.height=t*o}a.paddingTop=0,a.paddingRight=0,a.paddingBottom=0,a.paddingLeft=0}else n!==`NONE`&&r.layoutMode===`NONE`&&(a.itemSpacing=0,a.paddingTop=0,a.paddingRight=0,a.paddingBottom=0,a.paddingLeft=0,a.primaryAxisSizing=`HUG`,a.counterAxisSizing=`HUG`,a.primaryAxisAlign=`MIN`,a.counterAxisAlign=`MIN`);e.graph.updateNode(t,a),n!==`NONE`&&Xe(e.graph,t),e.runLayoutForNode(t);let o=e.graph.getNode(t);if(!o)return;let s=Object.fromEntries(Object.keys(i).map(e=>[e,o[e]]));e.undo.push({label:n===`NONE`?`Remove auto layout`:`Add auto layout`,forward:()=>{e.graph.updateNode(t,s),n!==`NONE`&&Xe(e.graph,t),e.runLayoutForNode(t)},inverse:()=>{e.graph.updateNode(t,i),e.runLayoutForNode(t)}})}function i(t,n,r){let i=e.graph.getNode(t);if(!i)return;let a=i.boundVariables[n];e.graph.bindVariable(t,n,r),e.undo.push({label:`Bind variable`,forward:()=>{e.graph.bindVariable(t,n,r),e.requestRender()},inverse:()=>{a?e.graph.bindVariable(t,n,a):e.graph.unbindVariable(t,n),e.requestRender()}}),e.requestRender()}function a(t,n){let r=e.graph.getNode(t);if(!r)return;let i=r.boundVariables[n];i&&(e.graph.unbindVariable(t,n),e.undo.push({label:`Unbind variable`,forward:()=>{e.graph.unbindVariable(t,n),e.requestRender()},inverse:()=>{e.graph.bindVariable(t,n,i),e.requestRender()}}),e.requestRender())}return{updateNode:t,updateNodeWithUndo:n,setLayoutMode:r,bindVariable:i,unbindVariable:a}}function Qv(e){let t=new Map;async function n(n){if(e.graph.getNode(n)?.type!==`CANVAS`)return;t.set(e.state.currentPageId,{panX:e.state.panX,panY:e.state.panY,zoom:e.state.zoom,pageColor:{...e.state.pageColor}}),e.state.currentPageId=n,e.state.enteredContainerId=null,e.state.selectedIds=new Set;let r=t.get(n);r?(e.state.panX=r.panX,e.state.panY=r.panY,e.state.zoom=r.zoom,e.state.pageColor={...r.pageColor}):(e.state.panX=0,e.state.panY=0,e.state.zoom=1,e.state.pageColor={...he});let i=Ue(e.graph,e.graph.getChildren(n).map(e=>e.id));i.length>0&&await Promise.all(i.map(([t,n])=>e.loadFont(t,n))),await Promise.all([Ve(),We()]),Ze(e.graph,n),e.requestRender()}function r(t){let r=e.graph.getPages(),i=t??`Page ${r.length+1}`,a=e.graph.addPage(i);return n(a.id),a.id}function i(r){let i=e.graph.getPages();if(i.length<=1)return;let a=i.findIndex(e=>e.id===r);if(e.graph.deleteNode(r),t.delete(r),e.state.currentPageId===r){let t=Math.min(a,i.length-2);n(e.graph.getPages()[t].id)}}function a(t,n){e.graph.updateNode(t,{name:n})}function o(t){e.state.pageColor=t,e.requestRender()}function s(){t.clear()}return{switchPage:n,addPage:r,deletePage:i,renamePage:a,setPageColor:o,clearPageViewports:s}}function $v(e){function t(t,n=!1){if(n){let n=new Set(e.state.selectedIds);for(let e of t)n.has(e)?n.delete(e):n.add(e);e.state.selectedIds=n}else e.state.selectedIds=new Set(t)}function n(){e.state.selectedIds=new Set}function r(){let t=e.graph.getChildren(e.state.currentPageId);e.state.selectedIds=new Set(t.map(e=>e.id))}function i(t){e.state.marquee=t,e.requestRepaint()}function a(t){e.state.snapGuides=t,e.requestRepaint()}function o(t){e.state.rotationPreview=t,e.requestRepaint()}function s(t){e.state.hoveredNodeId!==t&&(e.state.hoveredNodeId=t,e.requestRepaint())}function c(t){e.state.dropTargetId=t,e.requestRepaint()}function l(t){e.state.layoutInsertIndicator=t,e.requestRepaint()}function u(){e.state.enteredContainerId&&!e.graph.getNode(e.state.enteredContainerId)&&(e.state.enteredContainerId=null)}function d(t){e.state.enteredContainerId=t}function f(){let t=e.state.enteredContainerId;if(!t)return;let n=e.graph.getNode(t)?.parentId;n&&n!==e.state.currentPageId?e.state.enteredContainerId=n:e.state.enteredContainerId=null,e.state.selectedIds=new Set(t?[t]:[])}function p(){let t=[];for(let n of e.state.selectedIds){let r=e.graph.getNode(n);r&&t.push({...r})}return t}function m(){if(e.state.selectedIds.size!==1)return;let t=e.state.selectedIds.values().next().value,n=e.graph.getNode(t);return n?{...n}:void 0}function h(){return e.graph.flattenTree(e.state.currentPageId)}function g(t,n,r=!1){let i=e.state.enteredContainerId;if(i)if(!e.graph.getNode(i))e.state.enteredContainerId=null;else{let a=e.graph.getAbsolutePosition(i),o=t-a.x,s=n-a.y;return r?e.graph.hitTestDeep(o,s,i):e.graph.hitTest(o,s,i)}return r?e.graph.hitTestDeep(t,n,e.state.currentPageId):e.graph.hitTest(t,n,e.state.currentPageId)}function _(r,i){let a=g(r,i);a?e.state.selectedIds.has(a.id)||t([a.id]):n()}return{select:t,clearSelection:n,selectAll:r,setMarquee:i,setSnapGuides:a,setRotationPreview:o,setHoveredNode:s,setDropTarget:c,setLayoutInsertIndicator:l,validateEnteredContainer:u,enterContainer:d,exitContainer:f,getSelectedNodes:p,getSelectedNode:m,getLayerTree:h,hitTestAtPoint:g,selectAtPoint:_}}var ey={type:`SOLID`,color:{r:0,g:0,b:0,a:1},opacity:1,visible:!0},ty={color:{r:0,g:0,b:0,a:1},weight:2,opacity:1,visible:!0,align:`CENTER`},ny={FRAME:ge,SECTION:ue,RECTANGLE:Ee,ELLIPSE:Ee,POLYGON:Ee,STAR:Ee,LINE:ey,TEXT:ey};function ry(e,t){let n={x:-t.x,y:-t.y},r=Math.hypot(n.x,n.y);if(r<=1e-6)return e;let i={x:n.x/r,y:n.y/r},a=Math.max(0,e.x*i.x+e.y*i.y);return{x:i.x*a,y:i.y*a}}function iy(e,t,n,r){if(t){if(!n)return;n.start===0?n.tangentStart={x:e.x,y:e.y}:n.end===0&&(n.tangentEnd={x:e.x,y:e.y});return}r&&(r.tangentEnd={x:e.x,y:e.y})}function ay(e){function t(t,n,r,i,a,o){let s=ny[t]??ny.RECTANGLE,c=o??e.state.currentPageId,l={x:n,y:r,width:i,height:a,fills:[{...s}]};t===`SECTION`&&(l.strokes=[{...Oe}],l.cornerRadius=5),t===`POLYGON`&&(l.pointCount=3),t===`STAR`&&(l.pointCount=5,l.starInnerRadius=.38);let u=e.graph.createNode(t,c,l),d=u.id,f={...u};return e.undo.push({label:`Create ${t.toLowerCase()}`,forward:()=>{e.graph.createNode(f.type,c,f)},inverse:()=>{e.graph.deleteNode(d);let t=new Set(e.state.selectedIds);t.delete(d),e.state.selectedIds=t}}),d}function n(t,n){if(!e.state.penState){e.state.penState={vertices:[{x:t,y:n}],segments:[],dragTangent:null,oppositeDragTangent:null,pendingClose:!1,closingToFirst:!1},e.requestRender();return}let r=e.state.penState,i=r.vertices.length-1;r.vertices.push({x:t,y:n});let a=r.vertices.length-1;r.segments.push({start:i,end:a,tangentStart:r.dragTangent??{x:0,y:0},tangentEnd:{x:0,y:0}}),r.dragTangent=null,r.oppositeDragTangent=null,r.pendingClose=!1,e.requestRender()}function r(t,n,r){if(!e.state.penState)return;let i=e.state.penState,a={x:t,y:n},o=!!i.pendingClose&&i.vertices.length>2,s=o?0:i.vertices.length-1,c=i.segments.length>0?i.segments[i.segments.length-1]:void 0,l=i.segments.length>0?i.segments[0]:void 0,u=r?.oppositeTangent??i.oppositeDragTangent??(c?c.tangentEnd:{x:-t,y:-n});if(r?.constrainToOpposite&&(a=ry(a,u)),i.dragTangent=a,r?.keepOpposite??o)i.oppositeDragTangent={x:u.x,y:u.y},iy(u,o,l,c),r?.constrainToOpposite?i.vertices[s].handleMirroring=`ANGLE`:i.vertices[s].handleMirroring=`NONE`;else{let e={x:-a.x,y:-a.y};i.oppositeDragTangent=e,iy(e,o,l,c),i.vertices[s].handleMirroring=`ANGLE_AND_LENGTH`}e.requestRender()}function i(t){e.state.penState&&(e.state.penState.closingToFirst=t,e.requestRender())}function a(t){e.state.penState&&(e.state.penState.pendingClose=t,e.requestRepaint())}function o(t,n){if(!e.state.penState)return;let r=e.state.penState,i=r.pendingClose&&r.vertices.length>2?0:r.vertices.length-1;r.vertices[i].x=t,r.vertices[i].y=n,e.requestRender()}function s(n){let r=e.state.penState;if(!r||r.vertices.length<2){e.state.penState=null,e.state.penCursorX=null,e.state.penCursorY=null;return}if(n&&r.pendingClose&&r.vertices.length>2){let e=r.vertices.length-1;r.segments.push({start:e,end:0,tangentStart:{x:0,y:0},tangentEnd:r.dragTangent??{x:0,y:0}})}let i=n?[{windingRule:`NONZERO`,loops:[r.segments.map((e,t)=>t)]}]:[],a={vertices:r.vertices.map(e=>({...e})),segments:r.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:i},o=mf(a),s={vertices:a.vertices.map(e=>({...e,x:e.x-o.x,y:e.y-o.y})),segments:a.segments,regions:a.regions},c=r,l=c.resumedFills?c.resumedFills.map(e=>({...e})):[],u=c.resumedStrokes?c.resumedStrokes.map(e=>({...e})):[{...ty}],d=t(`VECTOR`,o.x,o.y,o.width,o.height);e.graph.updateNode(d,{vectorNetwork:s,name:`Vector`,fills:l,strokes:u}),e.state.selectedIds=new Set([d]),e.state.penState=null,e.state.penCursorX=null,e.state.penCursorY=null,e.state.activeTool=`SELECT`,e.requestRender()}function c(){e.state.penState=null,e.state.penCursorX=null,e.state.penCursorY=null,e.state.activeTool=`SELECT`,e.requestRender()}function l(t){let n=e.graph.getNode(t);if(n?.type!==`SECTION`)return;let r=n.parentId??e.state.currentPageId,i=e.graph.getChildren(r),a=n.x,o=n.y,s=a+n.width,c=o+n.height,l=[];for(let e of i){if(e.id===t)continue;let n=e.x,r=e.y,i=n+e.width,u=r+e.height;n>=a&&r>=o&&i<=s&&u<=c&&l.push(e.id)}if(l.length===0)return;let u=[];for(let n of l){let i=e.graph.getNode(n);if(!i)continue;let s=i.x-a,c=i.y-o;u.push({id:n,oldParent:r,oldX:i.x,oldY:i.y,newX:s,newY:c}),e.graph.reparentNode(n,t),e.graph.updateNode(n,{x:s,y:c})}e.undo.push({label:`Adopt into section`,forward:()=>{for(let n of u)e.graph.reparentNode(n.id,t),e.graph.updateNode(n.id,{x:n.newX,y:n.newY})},inverse:()=>{for(let t of u)e.graph.reparentNode(t.id,t.oldParent),e.graph.updateNode(t.id,{x:t.oldX,y:t.oldY})}})}function u(t){e.state.activeTool=t}return{createShape:t,penAddVertex:n,penSetDragTangent:r,penSetClosingToFirst:i,penSetPendingClose:a,penSetKnotPosition:o,penCommit:s,penCancel:c,adoptNodesIntoSection:l,setTool:u}}function oy(e){function t(e){return e.charAt(0)+e.slice(1).toLowerCase()}function n(t){return!t||t===e.graph.rootId||t===e.state.currentPageId}function r(t,n,r){let i=e.graph.getNode(t);if(i){if(i.parentId!==n){let r=e.graph.getAbsolutePosition(t),i=e.graph.getAbsolutePosition(n);e.graph.updateNode(t,{x:r.x-i.x,y:r.y-i.y})}e.graph.reorderChild(t,n,r),Xe(e.graph,n),e.runLayoutForNode(n)}}function i(t,n,i){let a=e.graph.getNode(n);if(!a||a.layoutMode===`NONE`)return;let o=e.graph.getNode(t);if(!o)return;let s=o.parentId??e.state.currentPageId,c=o.x,l=o.y,u=e.graph.getNode(s)?.childIds.indexOf(t)??-1;r(t,n,i),e.undo.push({label:`Reorder`,forward:()=>{r(t,n,i)},inverse:()=>{e.graph.reorderChild(t,s,u>=0?u:0),e.graph.updateNode(t,{x:c,y:l}),Xe(e.graph,s),e.runLayoutForNode(s),s!==n&&(Xe(e.graph,n),e.runLayoutForNode(n))}})}function a(t,n,r){let i=e.graph.getNode(t);if(!i)return;let a=i.parentId??e.state.currentPageId,o=e.graph.getNode(a)?.childIds.indexOf(t)??0,s=i.x,c=i.y;e.graph.reorderChild(t,n,r),e.runLayoutForNode(n),a!==n&&e.runLayoutForNode(a),e.undo.push({label:`Reorder`,forward:()=>{e.graph.reorderChild(t,n,r),e.runLayoutForNode(n),a!==n&&e.runLayoutForNode(a)},inverse:()=>{e.graph.reorderChild(t,a,o),e.graph.updateNode(t,{x:s,y:c}),e.runLayoutForNode(a),a!==n&&e.runLayoutForNode(n)}})}function o(t,n){let r=e.graph.getNode(n);for(let i of t)e.graph.getNode(i)?.type===`SECTION`&&r&&r.type!==`CANVAS`&&r.type!==`SECTION`||e.graph.reparentNode(i,n)}function s(t,r,i){if(r.length===0)return null;let a=r[0].parentId??e.state.currentPageId;if(!r.every(t=>(t.parentId??e.state.currentPageId)===a))return null;let o=e.graph.getNode(a);if(!o)return null;let s=new Set(e.state.selectedIds),l=r.map(e=>e.id),u=r.map(e=>({id:e.id,x:e.x,y:e.y})),{x:d,y:f,width:p,height:m}=c(r,t=>e.graph.getAbsolutePosition(t)),h=d+p,g=f+m,_=n(a)?{x:0,y:0}:e.graph.getAbsolutePosition(a),v=Math.min(...l.map(e=>o.childIds.indexOf(e))),y=t===`COMPONENT_SET`?40:0,b={COMPONENT_SET:r[0].name.split(`/`)[0]?.trim()||`Component Set`,COMPONENT:`Component`,GROUP:`Group`,FRAME:`Frame`},x=e.graph.createNode(t,a,{name:b[t]??t,x:d-_.x-y,y:f-_.y-y,width:h-d+y*2,height:g-f+y*2,fills:t===`COMPONENT_SET`?[{type:`SOLID`,color:{r:.96,g:.96,b:.96,a:1},opacity:1,visible:!0}]:[],...i}),S=x.id;e.graph.insertChildAt(S,a,v);for(let t of r)e.graph.reparentNode(t.id,S);return e.state.selectedIds=new Set([S]),e.undo.push({label:`Create ${t.toLowerCase().replace(`_`,` `)}`,forward:()=>{let n=e.graph.createNode(t,a,{...x,...i,id:S});e.graph.insertChildAt(n.id,a,v);for(let t of u)e.graph.reparentNode(t.id,n.id);e.state.selectedIds=new Set([n.id])},inverse:()=>{for(let t of u)e.graph.reparentNode(t.id,a),e.graph.updateNode(t.id,{x:t.x,y:t.y});e.graph.deleteNode(S),e.state.selectedIds=s}}),S}function l(t){if(t.length===0)return;let r=t[0].parentId??e.state.currentPageId;if(!t.every(t=>(t.parentId??e.state.currentPageId)===r))return;let i=new Set(e.state.selectedIds),a=t.map(e=>({id:e.id,x:e.x,y:e.y,parentId:r})),o=c(t,t=>e.graph.getAbsolutePosition(t)),s=n(r)?{x:0,y:0}:e.graph.getAbsolutePosition(r),l=t.length<=1||o.height>o.width?`VERTICAL`:`HORIZONTAL`,u=e.graph.createNode(`FRAME`,r,{name:`Frame`,x:o.x-s.x,y:o.y-s.y,width:o.width,height:o.height,layoutMode:l,primaryAxisSizing:`HUG`,counterAxisSizing:`HUG`,primaryAxisAlign:`MIN`,counterAxisAlign:`MIN`,fills:[]}),d=u.id,f=t.map(t=>({id:t.id,pos:e.graph.getAbsolutePosition(t.id)})).sort((e,t)=>e.pos.y-t.pos.y||e.pos.x-t.pos.x).map(e=>e.id);for(let t of f)e.graph.reparentNode(t,d);Xe(e.graph,d),e.runLayoutForNode(d),e.state.selectedIds=new Set([d]),e.undo.push({label:`Wrap in auto layout`,forward:()=>{let t=e.graph.createNode(`FRAME`,r,{...u,id:d});for(let n of a)e.graph.reparentNode(n.id,t.id);Xe(e.graph,t.id),e.runLayoutForNode(t.id),e.state.selectedIds=new Set([t.id])},inverse:()=>{for(let t of a)e.graph.reparentNode(t.id,t.parentId),e.graph.updateNode(t.id,{x:t.x,y:t.y});e.graph.deleteNode(d),e.state.selectedIds=i}})}function u(e){return s(`GROUP`,e)}function d(t){if(t?.type!==`GROUP`)return;let n=t,r=n.parentId??e.state.currentPageId,i=e.graph.getNode(r);if(!i)return;let a=i.childIds.indexOf(n.id),o=[...n.childIds],s=new Set(e.state.selectedIds),c=o.map(t=>{let n=e.graph.getNode(t);return n?{id:t,x:n.x,y:n.y}:{id:t,x:0,y:0}}),l=n.id,u={...n,childIds:[...n.childIds]};for(let t=0;t<o.length;t++)e.graph.reparentNode(o[t],r),e.graph.insertChildAt(o[t],r,a+t);e.graph.deleteNode(n.id),e.state.selectedIds=new Set(o),e.undo.push({label:`Ungroup`,forward:()=>{for(let t=0;t<o.length;t++)e.graph.reparentNode(o[t],r),e.graph.insertChildAt(o[t],r,a+t);e.graph.deleteNode(l),e.state.selectedIds=new Set(o)},inverse:()=>{let t=e.graph.createNode(`GROUP`,r,{...u,childIds:[],id:l});e.graph.insertChildAt(t.id,r,a);for(let n of c)e.graph.reparentNode(n.id,t.id),e.graph.updateNode(n.id,{x:n.x,y:n.y});e.state.selectedIds=s}})}function f(){for(let t of e.state.selectedIds){let n=e.graph.getNode(t);if(!n?.parentId)continue;let r=e.graph.getNode(n.parentId);r&&r.childIds.indexOf(t)!==r.childIds.length-1&&e.graph.insertChildAt(t,n.parentId,r.childIds.length)}e.requestRender()}function p(){for(let t of e.state.selectedIds){let n=e.graph.getNode(t);if(!n?.parentId)continue;let r=e.graph.getNode(n.parentId);r&&r.childIds.indexOf(t)!==0&&e.graph.insertChildAt(t,n.parentId,0)}e.requestRender()}function m(t){let n=e.graph.getNode(t);n&&e.graph.updateNode(t,{visible:!n.visible})}function h(t){let n=e.graph.getNode(t);n&&e.graph.updateNode(t,{locked:!n.locked})}function g(){for(let t of e.state.selectedIds)m(t)}function _(){for(let t of e.state.selectedIds)h(t)}function v(t){if(e.graph.getNode(t)?.type!==`CANVAS`)return;let n=[...e.state.selectedIds];for(let r of n)e.graph.reparentNode(r,t);e.state.selectedIds=new Set}function y(n,r){let i=e.graph.getNode(n);if(!i)return;let a=r.trim();e.graph.updateNode(n,{name:a||t(i.type)})}return{isTopLevel:n,reorderInAutoLayout:i,reorderChildWithUndo:a,reparentNodes:o,wrapSelectionInContainer:s,wrapInAutoLayout:l,groupSelected:u,ungroupSelected:d,bringToFront:f,sendToBack:p,toggleNodeVisibility:m,toggleNodeLock:h,toggleVisibility:g,toggleLock:_,moveToPage:v,renameNode:y}}function sy(e){function t(t){let r=e.getTextEditor();e.state.editingTextId&&n();let i=e.graph.getNode(t);i&&(e.state.editingTextId=t,r&&(r.setRenderer(e.getRenderer()),r.start(i)),e.requestRender())}function n(){let t=e.getTextEditor();if(!t?.isActive){e.state.editingTextId=null;return}let n=t.stop();if(!n){e.state.editingTextId=null,e.requestRender();return}let r=e.graph.getNode(n.nodeId)?.text??``,i=n.text;e.graph.updateNode(n.nodeId,{text:i}),e.state.editingTextId=null,r!==i&&e.undo.push({label:`Edit text`,forward:()=>{e.graph.updateNode(n.nodeId,{text:i})},inverse:()=>{e.graph.updateNode(n.nodeId,{text:r})}})}return{startTextEditing:t,commitTextEdit:n}}function cy(e){function t(t){let n=new Map;for(let[r]of t){let t=e.graph.getNode(r);t&&n.set(r,{x:t.x,y:t.y})}e.undo.push({label:`Move`,forward:()=>{for(let[t,r]of n)e.graph.updateNode(t,r),e.runLayoutForNode(t)},inverse:()=>{for(let[n,r]of t)e.graph.updateNode(n,r),e.runLayoutForNode(n)}})}function n(t){let n=new Map;for(let[r]of t){let t=e.graph.getNode(r);t&&n.set(r,{x:t.x,y:t.y,parentId:t.parentId??e.state.currentPageId})}e.undo.push({label:`Move`,forward:()=>{for(let[t,r]of n)e.graph.reparentNode(t,r.parentId),e.graph.updateNode(t,{x:r.x,y:r.y}),e.runLayoutForNode(t)},inverse:()=>{for(let[n,r]of t)e.graph.reparentNode(n,r.parentId),e.graph.updateNode(n,{x:r.x,y:r.y}),e.runLayoutForNode(n)}})}function r(t,n){let r=e.graph.getNode(t);if(!r)return;let i={x:r.x,y:r.y,width:r.width,height:r.height};e.undo.push({label:`Resize`,forward:()=>{e.graph.updateNode(t,i),e.runLayoutForNode(t)},inverse:()=>{e.graph.updateNode(t,n),e.runLayoutForNode(t)}})}function i(t,n){let r=e.graph.getNode(t);if(!r)return;let i=r.rotation;e.undo.push({label:`Rotate`,forward:()=>{e.graph.updateNode(t,{rotation:i})},inverse:()=>{e.graph.updateNode(t,{rotation:n})}})}function a(t,n,r=`Update`){let i=e.graph.getNode(t);if(!i)return;let a=Object.fromEntries(Object.keys(n).map(e=>[e,i[e]]));e.undo.push({label:r,forward:()=>{e.graph.updateNode(t,a),e.runLayoutForNode(t)},inverse:()=>{e.graph.updateNode(t,n),e.runLayoutForNode(t)}})}function o(t){e.undo.undo(),t()}function s(t){e.undo.redo(),t(),e.requestRender()}function c(){let t=new Map,n=r=>{let i=e.graph.getNode(r);if(i){t.set(r,structuredClone(i));for(let e of i.childIds)n(e)}};return n(e.state.currentPageId),t}function l(t){let n=e.state.currentPageId,r=e.graph.getNode(n),i=t.get(n);if(!r||!i)return;for(let t of r.childIds.slice())e.graph.deleteNode(t);let a=(n,r)=>{for(let i of r){let o=t.get(i);if(!o)continue;let{id:s,parentId:c,childIds:l,...u}=o,d=e.graph.createNode(o.type,n,u);e.graph.reorderChild(d.id,n,r.indexOf(i)),a(d.id,l)}};a(n,i.childIds),e.graph.clearAbsPosCache(),Ze(e.graph,n),e.state.selectedIds=new Set,e.state.hoveredNodeId=null,e.requestRender()}function u(t){e.undo.push(t)}return{commitMove:t,commitMoveWithReparent:n,commitResize:r,commitRotation:i,commitNodeUpdate:a,undoAction:o,redoAction:s,snapshotPage:c,restorePageFromSnapshot:l,pushUndoEntry:u}}function ly(e){function t(t){return e.graph.getVariablesByType(t)}function n(t){return e.graph.variables.get(t)}function r(t){return e.graph.resolveColorVariable(t)}function i(t){return e.graph.getVariablesForCollection(t)}function a(t){return e.graph.variableCollections.get(t)}function o(){return[...e.graph.variableCollections.values()]}function s(){return e.graph.variableCollections.size}function c(){return e.graph.variables.size}function l(t,n){let r=e.graph.variableCollections.get(t);if(!r)return;let i=r.name;r.name=n,e.undo.push({label:`Rename collection`,forward:()=>{let r=e.graph.variableCollections.get(t);r&&(r.name=n),e.requestRender()},inverse:()=>{let n=e.graph.variableCollections.get(t);n&&(n.name=i),e.requestRender()}}),e.requestRender()}function u(t){e.graph.addCollection(t),e.undo.push({label:`Add collection`,forward:()=>{e.graph.addCollection(t),e.requestRender()},inverse:()=>{e.graph.removeCollection(t.id),e.requestRender()}}),e.requestRender()}function d(t){let n=e.graph.variableCollections.get(t);if(!n)return;let r=structuredClone(n),i=r.variableIds.map(t=>e.graph.variables.get(t)).filter(e=>e!=null).map(e=>structuredClone(e));e.graph.removeCollection(t),e.undo.push({label:`Remove collection`,forward:()=>{e.graph.removeCollection(t),e.requestRender()},inverse:()=>{e.graph.addCollection(r);for(let t of i)e.graph.addVariable(t);e.requestRender()}}),e.requestRender()}function f(t){e.graph.addVariable(t),e.undo.push({label:`Add variable`,forward:()=>{e.graph.addVariable(t),e.requestRender()},inverse:()=>{e.graph.removeVariable(t.id),e.requestRender()}}),e.requestRender()}function p(t){let n=e.graph.variables.get(t);if(!n)return;let r=structuredClone(n);e.graph.removeVariable(t),e.undo.push({label:`Remove variable`,forward:()=>{e.graph.removeVariable(t),e.requestRender()},inverse:()=>{e.graph.addVariable(r),e.requestRender()}}),e.requestRender()}function m(t,n){let r=e.graph.variables.get(t);if(!r)return;let i=r.name;r.name=n,e.undo.push({label:`Rename variable`,forward:()=>{let r=e.graph.variables.get(t);r&&(r.name=n),e.requestRender()},inverse:()=>{let n=e.graph.variables.get(t);n&&(n.name=i),e.requestRender()}}),e.requestRender()}function h(t,n,r){let i=e.graph.variables.get(t);if(!i)return;let a=structuredClone(i.valuesByMode[n]),o=structuredClone(r);i.valuesByMode[n]=o,e.undo.push({label:`Update variable value`,forward:()=>{let r=e.graph.variables.get(t);r&&(r.valuesByMode[n]=structuredClone(o)),e.requestRender()},inverse:()=>{let r=e.graph.variables.get(t);r&&(r.valuesByMode[n]=structuredClone(a)),e.requestRender()}}),e.requestRender()}return{getVariablesByType:t,getVariable:n,resolveColorVariable:r,getVariablesForCollection:i,getCollection:a,getCollections:o,getCollectionCount:s,getVariableCount:c,renameCollection:l,addCollection:u,removeCollection:d,addVariable:f,removeVariable:p,renameVariable:m,updateVariableValue:h}}function uy(e){function t(t,n){return{x:(t-e.state.panX)/e.state.zoom,y:(n-e.state.panY)/e.state.zoom}}function n(t,n,r){let i=Math.min(ae,Math.max(we,Math.exp(-t/50))),a=Math.max(.02,Math.min(256,e.state.zoom*i));e.state.panX=n-(n-e.state.panX)*(a/e.state.zoom),e.state.panY=r-(r-e.state.panY)*(a/e.state.zoom),e.state.zoom=a,e.requestRepaint()}function r(t,n){e.state.panX+=t,e.state.panY+=n,e.requestRepaint()}function i(t,n,r,i){let a=r-t+160,o=i-n+160,{width:s,height:c}=e.getViewportSize(),l=Math.min(s/a,c/o,1);e.state.zoom=l,e.state.panX=(s-a*l)/2-t*l+80*l,e.state.panY=(c-o*l)/2-n*l+80*l,e.requestRepaint()}function a(){let t=e.graph.getChildren(e.state.currentPageId);if(t.length===0)return;let n=l(t);i(n.x,n.y,n.x+n.width,n.y+n.height)}function o(t){let{width:n,height:r}=e.getViewportSize(),i=(-e.state.panX+n/2)/e.state.zoom,a=(-e.state.panY+r/2)/e.state.zoom;e.state.zoom=Math.max(.02,Math.min(256,t)),e.state.panX=n/2-i,e.state.panY=r/2-a,e.requestRepaint()}function s(){o(1)}function u(){if(e.state.selectedIds.size===0)return;let t=[...e.state.selectedIds].map(t=>e.graph.getNode(t)).filter(e=>e!=null);if(t.length===0)return;let n=c(t,t=>e.graph.getAbsolutePosition(t));i(n.x,n.y,n.x+n.width,n.y+n.height)}return{screenToCanvas:t,applyZoom:n,pan:r,zoomToBounds:i,zoomToFit:a,zoomTo100:s,zoomToLevel:o,zoomToSelection:u}}function dy(e){return{activeTool:`SELECT`,currentPageId:e,selectedIds:new Set,marquee:null,snapGuides:[],rotationPreview:null,dropTargetId:null,layoutInsertIndicator:null,hoveredNodeId:null,editingTextId:null,penState:null,penCursorX:null,penCursorY:null,remoteCursors:[],documentName:`Untitled`,panX:0,pageColor:{...he},panY:0,zoom:1,renderVersion:0,sceneVersion:0,loading:!1,enteredContainerId:null}}function fy(e){let t=e?.graph??new h,n=e?.skipInitialGraphSetup??!1,r=new qm,i=e?.loadFont??Be,a=e?.getViewportSize??(()=>de?{width:window.innerWidth,height:window.innerHeight}:{width:800,height:600}),o=null,s=null,c=null;Fm();let l=e?.state??dy(t.getPages()[0].id);function u(){l.renderVersion++,l.sceneVersion++}function d(){l.renderVersion++}function f(e){let n=t.getNode(e);if(!n)return;Ze(t,e);let r=n.parentId?t.getNode(n.parentId):void 0;for(;r;)r.layoutMode!==`NONE`&&Xe(t,r.id),r=r.parentId?t.getNode(r.parentId):void 0}let p=null;function m(){let e=p;if(!e)return;p=null;let n=new Set;for(let r of e){let e=t.getNode(r);for(;e;){if(e.type===`COMPONENT`){n.add(e.id);break}e=e.parentId?t.getNode(e.parentId):void 0}}for(let e of n)t.syncInstances(e);n.size>0&&u()}function g(e){p||(p=new Set,queueMicrotask(m)),p.add(e)}function _(e,t){`vectorNetwork`in t&&s?.invalidateVectorPath(e),s?.invalidateNodePicture(e),g(e),u()}function v(e){g(e),u()}let y=[];function b(){for(let e of y)e();y=[t.emitter.on(`node:updated`,_),t.emitter.on(`node:created`,e=>v(e.id)),t.emitter.on(`node:deleted`,v),t.emitter.on(`node:reparented`,v),t.emitter.on(`node:reordered`,v)]}n||b();let x={get graph(){return t},set graph(e){t=e},undo:r,state:l,loadFont:i,getViewportSize:a,getCk:()=>o,getRenderer:()=>s,getTextEditor:()=>c,requestRender:u,requestRepaint:d,runLayoutForNode:f,subscribeToGraph:b},S=uy(x),C=$v(x),w=Qv(x),T=ay(x),E=oy(x),D=Xv(x),O=qv(x),ee=Yv(x),k=cy(x),A=sy(x),j=Zv(x),M=ly(x),te=Zm(x);function N(e,t){o=e,s=t,c=new Gm(e),Ye((e,n)=>t.measureTextNode(e,n))}function ne(e){t=e,b(),l.currentPageId=t.getPages()[0]?.id??t.rootId,l.selectedIds=new Set,l.hoveredNodeId=null,w.clearPageViewports(),u()}return{get graph(){return t},get renderer(){return s},get textEditor(){return c},undo:r,state:l,getNode:e=>t.getNode(e),getImage:e=>t.images.get(e),getChildren:e=>t.getChildren(e),getPages:e=>t.getPages(e),requestRender:u,requestRepaint:d,setCanvasKit:N,replaceGraph:ne,subscribeToGraph:b,...C,...w,...T,...E,...j,...te,...M,...A,...S,commitMove:k.commitMove,commitMoveWithReparent:k.commitMoveWithReparent,commitResize:k.commitResize,commitRotation:k.commitRotation,commitNodeUpdate:k.commitNodeUpdate,undoAction:()=>k.undoAction(C.validateEnteredContainer),redoAction:()=>k.redoAction(C.validateEnteredContainer),snapshotPage:k.snapshotPage,restorePageFromSnapshot:k.restorePageFromSnapshot,pushUndoEntry:k.pushUndoEntry,setDocumentColorSpace:ee.setDocumentColorSpace,duplicateSelected:()=>O.duplicateSelected(C.getSelectedNodes()),writeCopyData:e=>O.writeCopyData(e,C.getSelectedNodes()),pasteFromHTML:O.pasteFromHTML,deleteSelected:O.deleteSelected,storeImage:O.storeImage,placeImageFiles:O.placeImageFiles,loadFontsForNodes:O.loadFontsForNodes,copySelectionAsText:O.copySelectionAsText,copySelectionAsSVG:O.copySelectionAsSVG,copySelectionAsJSX:O.copySelectionAsJSX,createComponentFromSelection:()=>D.createComponentFromSelection(C.getSelectedNodes(),E.wrapSelectionInContainer),createComponentSetFromComponents:()=>D.createComponentSetFromComponents(C.getSelectedNodes(),E.wrapSelectionInContainer),createInstanceFromComponent:D.createInstanceFromComponent,detachInstance:()=>D.detachInstance(C.getSelectedNode()),goToMainComponent:()=>D.goToMainComponent(C.getSelectedNode(),w.switchPage),wrapInAutoLayout:()=>E.wrapInAutoLayout(C.getSelectedNodes()),groupSelected:()=>E.groupSelected(C.getSelectedNodes()),ungroupSelected:()=>E.ungroupSelected(C.getSelectedNode())}}function py(e,t,n,r,i,a){let o={"canvas.fig":[hm(e,t,a),{level:0}],"thumbnail.png":[n,{level:0}],"meta.json":new TextEncoder().encode(r)};for(let e of i)o[e.name]=[e.data,{level:0}];return Xu(o)}var my=Uint8Array.from(atob(`iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`),e=>e.charCodeAt(0));function hy(e,t){return typeof e==`object`&&`aliasId`in e?{value:{alias:{guid:Cf(e.aliasId)}},dataType:`ALIAS`,resolvedDataType:{COLOR:`COLOR`,BOOLEAN:`BOOLEAN`,STRING:`STRING`}[t]??`FLOAT`}:t===`COLOR`&&typeof e==`object`&&`r`in e?{value:{colorValue:xm(e)},dataType:`COLOR`,resolvedDataType:`COLOR`}:t===`BOOLEAN`?{value:{boolValue:!!e},dataType:`BOOLEAN`,resolvedDataType:`BOOLEAN`}:t===`STRING`?{value:{textValue:typeof e==`string`?e:JSON.stringify(e)},dataType:`STRING`,resolvedDataType:`STRING`}:{value:{floatValue:Number(e)},dataType:`FLOAT`,resolvedDataType:`FLOAT`}}function gy(e){let t=[];for(let[n,r]of e.images)t.push({name:`images/${n}`,data:new Uint8Array(r)});return t}var _y=400,vy=225;async function yy(e,t,n,r){await Fd();let i=Id(),a=Iu(Ld()),o={sessionID:0,localID:0},s={value:2},c=[Nm(o,e.documentColorSpace)],l=[],u=e.getPages(!0),d=new Map,f=new Map,p=await fm(e),m=null;for(let t=0;t<u.length;t++){let n=u[t],r={sessionID:0,localID:s.value++};n.internalOnly&&(m=r);let i=Pm(r,o,_m(t),n.name,{backgroundOpacity:1,backgroundColor:{...he},backgroundEnabled:!0});n.internalOnly&&(i.internalOnly=!0),c.push(i);let a=e.getChildren(n.id);for(let t=0;t<a.length;t++)c.push(...Am(a[t],r,t,s,e,l,d,p,f))}if(e.variableCollections.size>0){m||(m={sessionID:0,localID:s.value++},c.push(Pm(m,o,_m(u.length),`Internal Only Canvas`,{internalOnly:!0})));let t=new Map,n=0;for(let[r,i]of e.variableCollections){let a={sessionID:0,localID:s.value++};f.set(r,a);let o={guid:a,parentIndex:{guid:m,position:_m(n++)},type:`VARIABLE_SET`,name:i.name,phase:`CREATED`,strokeAlign:`CENTER`,strokeJoin:`BEVEL`,variableSetModes:i.modes.map((e,n)=>{let r={sessionID:0,localID:s.value++};return t.set(e.modeId,r),{id:r,name:e.name,sortPosition:_m(n)}})};c.push(o);let l=0;for(let n of i.variableIds){let r=e.variables.get(n);if(!r)continue;let i={sessionID:0,localID:s.value++};f.set(n,i);let o={COLOR:`COLOR`,BOOLEAN:`BOOLEAN`,STRING:`STRING`}[r.type]??`FLOAT`,u=Object.entries(r.valuesByMode).map(([e,n])=>({modeID:t.get(e)??Cf(e),variableData:hy(n,r.type)})),d={guid:i,parentIndex:{guid:m,position:_m(l++)},type:`VARIABLE`,name:r.name,phase:`CREATED`,strokeAlign:`CENTER`,strokeJoin:`BEVEL`,variableSetID:{guid:a},variableResolvedType:o,variableDataValues:{entries:u},variableScopes:[`ALL_SCOPES`]};c.push(d)}}}let h={type:`NODE_CHANGES`,sessionID:0,ackID:0,nodeChanges:c};l.length>0&&(h.blobs=l.map(e=>({bytes:e})));let g=i.encodeMessage(h),_=r??u[0]?.id,v=(t&&n&&_?C(t,n,e,_,_y,vy):null)??my,y=JSON.stringify({version:1,app:`OpenPencil`,createdAt:new Date().toISOString()}),b=gy(e),x=e.figKiwiVersion??void 0;if(N){let{invoke:e}=await Pe(async()=>{let{invoke:e}=await import(`./core-DnnZJw23.js`);return{invoke:e}},__vite__mapDeps([12,13]));return new Uint8Array(await e(`build_fig_file`,{schemaDeflated:Array.from(a),kiwiData:Array.from(g),thumbnailPng:Array.from(v),metaJson:y,images:b.map(e=>({name:e.name,data:Array.from(e.data)})),figKiwiVersion:x}))}return Sy(a,g,v,y,b,x)}function by(){return typeof Worker<`u`&&de}function xy(e,t,n,r,i){return new Promise((a,o)=>{let s=new Worker(new URL(`/assets/export-worker-Da87vD4F.js`,``+import.meta.url),{type:`module`});s.onmessage=e=>{a(e.data),s.terminate()},s.onerror=e=>{o(Error(e.message)),s.terminate()};let c=i.map(e=>({name:e.name,data:new Uint8Array(e.data)})),l=[e.buffer,t.buffer,n.buffer,...c.map(e=>e.data.buffer)];s.postMessage({schemaDeflated:e,kiwiData:t,thumbnailPng:n,metaJson:r,images:c},l)})}function Sy(e,t,n,r,i,a){return by()?xy(e,t,n,r,i):Promise.resolve(py(e,t,n,r,i,a))}function Cy(e){return e===`color`?`COLOR`:e===`number`?`FLOAT`:`STRING`}function wy(e,t){return t===`COLOR`&&typeof e==`string`?Ne(e):t===`FLOAT`&&typeof e==`number`?e:t===`STRING`?String(e):typeof e==`number`?e:String(e)}function Ty(e){return e===`COLOR`?{r:0,g:0,b:0,a:1}:e===`FLOAT`?0:e!==`BOOLEAN`&&``}function Ey(e){return typeof e==`string`&&e.startsWith(`$--`)}function Dy(e){return e.replace(/^\$/,``)}function Oy(e,t,n,r){if(!Ey(n))return;let i=r.byName.get(Dy(n));i&&(e.boundVariables[t]=i.id)}function ky(e,t,n){let r=i(),a=[],o=Object.keys(n);if(o.length>0){let e=o[0];for(let t of n[e])a.push({modeId:i(),name:t})}a.length===0&&a.push({modeId:i(),name:`Default`});let s={id:r,name:`Variables`,modes:a,defaultModeId:a[0].modeId,variableIds:[]};e.addCollection(s);let c=new Map;if(o.length>0){let e=o[0];for(let t of a)c.set(`${e}:${t.name}`,t.modeId)}let l=new Map;for(let[n,o]of Object.entries(t)){let t=i(),s=Cy(o.type),u={};if(Array.isArray(o.value))for(let e of o.value)if(e.theme){let[t,n]=Object.entries(e.theme)[0],r=c.get(`${t}:${n}`);r&&(u[r]=wy(e.value,s))}else u[a[0].modeId]=wy(e.value,s);else u[a[0].modeId]=wy(o.value,s);for(let e of a)e.modeId in u||(u[e.modeId]=u[a[0].modeId]??Ty(s));let d={id:t,name:n,type:s,collectionId:r,valuesByMode:u,description:``,hiddenFromPublishing:!1};e.addVariable(d),l.set(n,{id:t,variable:d})}let u=a[0].modeId;function d(e){let t=l.get(e.replace(/^\$/,``));if(t)return t.variable.valuesByMode[u]??Object.values(t.variable.valuesByMode)[0]}return{byName:l,activeModeId:u,collectionId:r,modeByThemeName:c,resolveColor(e){let t=d(e);return t===void 0?Ne(e):typeof t==`object`&&`r`in t?t:typeof t==`string`?Ne(t):{r:0,g:0,b:0,a:1}},resolveNumber(e){let t=d(e);return typeof t==`number`?t:0},resolveString(e){let t=d(e);return typeof t==`string`?t:``},setActiveTheme(t){let n=c.get(`theme:${t}`);n&&(u=n,e.activeMode.set(r,n))}}}function Ay(e,t){let n=typeof e==`string`?e:e.color;return Ey(n)?t.resolveColor(n):Ne(n)}function jy(e,t,n){return e===void 0?[]:(Array.isArray(e)?e:[e]).map((e,r)=>{let i=typeof e==`string`||e.enabled!==!1,a=Ay(e,t),o={type:`SOLID`,visible:i,opacity:a.a,color:a};return n&&Oy(n,`fills[${r}]`,typeof e==`string`?e:e.color,t),o})}function My(e){return typeof e.thickness==`number`?e.thickness:Math.max(...Object.values(e.thickness))}function Ny(e,t,n){if(!e?.fill)return[];let r=Ey(e.fill)?t.resolveColor(e.fill):Ne(e.fill),i=`CENTER`;e.align===`inside`?i=`INSIDE`:e.align===`outside`&&(i=`OUTSIDE`);let a={visible:!0,color:r,opacity:r.a,weight:My(e),align:i,dashPattern:[]};return n&&(Oy(n,`strokes[0]`,e.fill,t),typeof e.thickness==`object`&&(n.independentStrokeWeights=!0,n.borderTopWeight=e.thickness.top??0,n.borderRightWeight=e.thickness.right??0,n.borderBottomWeight=e.thickness.bottom??0,n.borderLeftWeight=e.thickness.left??0),n.strokeJoin=Py(e.join),n.strokeCap=Fy(e.cap)),[a]}function Py(e){return e===`round`?`ROUND`:e===`bevel`?`BEVEL`:`MITER`}function Fy(e){return e===`round`?`ROUND`:e===`square`?`SQUARE`:`NONE`}function Iy(e){return e?(Array.isArray(e)?e:[e]).flatMap(e=>{if(e.type!==`shadow`)return[];let t=e.color?Ne(e.color):{r:0,g:0,b:0,a:.25};return[{type:e.shadowType===`inner`?`INNER_SHADOW`:`DROP_SHADOW`,visible:!0,blendMode:`NORMAL`,color:t,offset:e.offset??{x:0,y:0},radius:e.blur??0,spread:e.spread??0}]}):[]}function Ly(e,t,n){if(t!==void 0){if(Array.isArray(t)){let r=t.map(e=>zy(e,0,n).value);e.independentCorners=!0,e.topLeftRadius=r[0]??0,e.topRightRadius=r[1]??0,e.bottomRightRadius=r[2]??0,e.bottomLeftRadius=r[3]??0;return}e.cornerRadius=zy(t,0,n).value}}function Ry(e,t){if(t!==void 0){if(Array.isArray(t)){e.paddingTop=t[0]??0,e.paddingRight=t[1]??0,e.paddingBottom=t[2]??0,e.paddingLeft=t[3]??0;return}e.paddingTop=t,e.paddingRight=t,e.paddingBottom=t,e.paddingLeft=t}}function zy(e,t,n){if(e===void 0)return{value:t,sizing:`FIXED`};if(typeof e==`number`)return{value:e,sizing:`FIXED`};if(e===`fill_container`)return{value:t,sizing:`FILL`};if(e===`hug_content`)return{value:t,sizing:`HUG`};if(Ey(e)&&n)return{value:n.resolveNumber(e),sizing:`FIXED`};let r=Number(e);return{value:Number.isFinite(r)?r:t,sizing:`FIXED`}}function By(e){return e.layout===`row`||e.layout===`horizontal`?`HORIZONTAL`:e.layout===`column`||e.layout===`vertical`?`VERTICAL`:`NONE`}function Vy(e){return e===`center`?`CENTER`:e===`end`?`MAX`:e===`space-between`?`SPACE_BETWEEN`:`MIN`}function Hy(e){return e===`center`?`CENTER`:e===`end`?`MAX`:e===`stretch`?`STRETCH`:`MIN`}function Uy(e){return e===`center`?`CENTER`:e===`right`||e===`end`?`RIGHT`:e===`justified`?`JUSTIFIED`:`LEFT`}function Wy(e){return e===`center`?`CENTER`:e===`bottom`||e===`end`?`BOTTOM`:`TOP`}function Gy(e){return typeof e==`number`?e:e===`thin`?100:e===`extralight`?200:e===`light`?300:e===`medium`?500:e===`semibold`?600:e===`bold`?700:e===`extrabold`?800:e===`black`?900:400}function Ky(e){return e.type===`frame`?e.reusable?`COMPONENT`:`FRAME`:e.type===`rectangle`?`RECTANGLE`:e.type===`ellipse`?`ELLIPSE`:e.type===`text`||e.type===`icon_font`?`TEXT`:e.type===`path`?`VECTOR`:e.type===`ref`?`INSTANCE`:`FRAME`}function qy(e){let t=new Map,n=new Map;for(let[r,i]of e){if(i.type!==`VARIABLE`)continue;t.set(r,i.variableDataValues?.entries??[]);let e=i.variableSetID?.guid?Z(i.variableSetID.guid):void 0,a=i.parentIndex?.guid?Z(i.parentIndex.guid):void 0;e?n.set(r,e):a&&n.set(r,a)}let r=new Map;for(let[t,n]of e){if(n.type!==`VARIABLE_SET`)continue;let e=n.variableSetModes??[];e.length>0&&r.set(t,Z(e[0].id))}return function e(i,a=0){if(a>10)return null;let o=Z(i),s=t.get(o);if(!s?.length)return null;let c=n.get(o),l=c?r.get(c):void 0,u=l?s.find(e=>Z(e.modeID)===l):void 0;u||=s[0];let d=u.variableData.value;return d?d.colorValue?d.colorValue:d.alias?e(d.alias.guid,a+1):null:null}}function Jy(e){let t=new Map,n=new Map,r=new Map;for(let i of e){if(!i.guid||i.phase===`REMOVED`)continue;let e=Z(i.guid);if(t.set(e,i),i.parentIndex?.guid){let t=Z(i.parentIndex.guid);n.set(e,t);let a=r.get(t);a||(a=[],r.set(t,a)),a.push(e)}}for(let[e,n]of r){let r=t.get(e);r&&fp(n,r,t)}return{changeMap:t,parentMap:n,childrenMap:r}}function Yy(e){return e===`COLOR`?`COLOR`:e===`BOOLEAN`?`BOOLEAN`:e===`STRING`?`STRING`:`FLOAT`}function Xy(e){let t=e.variableData;if(!t.value)return;let n=t.dataType??t.resolvedDataType;if(n===`COLOR`&&t.value.colorValue){let e=t.value.colorValue;return{r:e.r,g:e.g,b:e.b,a:e.a}}return n===`BOOLEAN`?t.value.boolValue??!1:n===`STRING`?t.value.textValue??``:n===`ALIAS`&&t.value.alias?.guid?{aliasId:Z(t.value.alias.guid)}:t.value.floatValue??0}function Zy(e){return e===`BOOLEAN`?!1:e===`STRING`?``:e===`COLOR`?{r:0,g:0,b:0,a:1}:0}function Qy(e,t){for(let[n,r]of e){if(r.type!==`VARIABLE_SET`)continue;let e=(r.variableSetModes??[]).map(e=>({modeId:Z(e.id),name:e.name}));e.length===0&&e.push({modeId:`default`,name:`Default`}),t.addCollection({id:n,name:r.name??`Variables`,modes:e,defaultModeId:e[0].modeId,variableIds:[]})}}function $y(e,t,n){for(let[r,i]of e){if(i.type!==`VARIABLE`)continue;let a=i.variableSetID?.guid?Z(i.variableSetID.guid):t.get(r)??``;if(!n.variableCollections.has(a)){let t=e.get(a);n.addCollection({id:a,name:t?.name??`Variables`,modes:[{modeId:`default`,name:`Default`}],defaultModeId:`default`,variableIds:[]})}let o=Yy(i.variableResolvedType),s={};if(i.variableDataValues?.entries)for(let e of i.variableDataValues.entries){let t=Xy(e);t!==void 0&&(s[Z(e.modeID)]=t)}if(Object.keys(s).length===0){let e=n.variableCollections.get(a)?.defaultModeId??`default`;s[e]=Zy(o)}n.addVariable({id:r,name:i.name??`Variable`,type:o,collectionId:a,valuesByMode:s,description:``,hiddenFromPublishing:!1})}}function eb(e,t,n,r,i,a,o){let s=null;for(let[e,n]of t)if(n.type===`DOCUMENT`||e===`0:0`){s=e;break}if(s)for(let n of r.get(s)??[]){let s=t.get(n);if(s)if(s.type===`CANVAS`){let t=e.addPage(s.name??`Page`);a.set(n,t.id),s.internalOnly&&(t.internalOnly=!0),i.add(n);for(let e of r.get(n)??[])o(e,t.id)}else o(n,e.getPages()[0]?.id??e.rootId)}else{let r=[];for(let[e]of t){let i=n.get(e);(!i||!t.has(i))&&r.push(e)}let i=e.getPages()[0]??e.addPage(`Page 1`);for(let e of r)o(e,i.id)}}function tb(e,t,n){for(let[r,i]of e){if(!i.variableConsumptionMap?.entries?.length)continue;let e=t.get(r);if(e)for(let t of i.variableConsumptionMap.entries){let r=t.variableData?.value?.alias?.guid;if(!r)continue;let i=Tf[t.variableField??``];i&&n.bindVariable(e,i,Z(r))}}}function nb(e,t){for(let n of e.getAllNodes()){if(n.type!==`INSTANCE`||!n.componentId)continue;let e=t.get(n.componentId);e&&(n.componentId=e)}}function rb(e){return e.find(e=>e.type===`DOCUMENT`)?.documentColorProfile===`DISPLAY_P3`?`display-p3`:`srgb`}function ib(e,t=[],n){let r=new h;if(r.documentColorSpace=rb(e),n)for(let[e,t]of n)r.images.set(e,t);for(let e of r.getPages(!0))r.deleteNode(e.id);let{changeMap:i,parentMap:a,childrenMap:o}=Jy(e),s=new Map,c=new Set,l=new Map,u=e=>o.get(e)??[];function d(e,n){if(c.has(e))return;c.add(e);let a=i.get(e);if(!a)return;let{nodeType:o,...f}=up(a,t);if(o===`DOCUMENT`||o===`VARIABLE`||a.type===`VARIABLE_SET`)return;let p=s.get(n)??n,m=r.createNode(o,p,f);l.set(e,m.id);for(let t of u(e))d(t,m.id)}return eb(r,i,a,o,c,s,d),Qy(i,r),$y(i,a,r),tb(i,l,r),nb(r,l),Af(qy(i)),Qp(r,i,l,t),Af(null),r.getPages(!0).length===0&&r.addPage(`Page 1`),r}function ab(e){if(new TextDecoder().decode(e.slice(0,8))!==`fig-kiwi`)return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint32(8,!0),r=12,i=[];for(;r<e.length;){let n=t.getUint32(r,!0);r+=4,i.push(e.slice(r,r+n)),r+=n}if(i.length<2)return null;let a=i[1],o;if(Md(a))o=ke(a);else try{o=Lu(a)}catch{o=a}return{schemaDeflated:i[0],dataRaw:o,version:n}}function ob(e){let t=Zu(new Uint8Array(e),{filter:e=>e.name===`canvas.fig`||e.name===`canvas`||e.name.startsWith(`images/`)&&e.name!==`images/`}),n=Object.keys(t),r=null;for(let e of n)if(e===`canvas.fig`||e===`canvas`){r=t[e];break}if(!r){let e=0;for(let i of n){let n=i.toLowerCase();n.endsWith(`.png`)||n.endsWith(`.jpg`)||n.endsWith(`.json`)||t[i].byteLength>e&&(e=t[i].byteLength,r=t[i])}}if(!r)throw Error(`No canvas data found in .fig file. Entries: ${n.join(`, `)}`);let i=ab(r);if(!i)throw Error(`Invalid fig-kiwi container`);let a=od(ld(new td(Lu(i.schemaDeflated)))).decodeMessage(i.dataRaw),o=a.nodeChanges;if(!o||o.length===0)throw Error(`No nodes found in .fig file`);let s=(a.blobs??[]).map(e=>e.bytes instanceof Uint8Array?e.bytes:new Uint8Array(Object.values(e.bytes))),c=[];for(let e of n)e.startsWith(`images/`)&&e!==`images/`&&c.push([e.replace(`images/`,``),t[e]]);return{nodeChanges:o,blobs:s,images:c,figKiwiVersion:i.version}}function sb(e){let{nodeChanges:t,blobs:n,images:r,figKiwiVersion:i}=ob(e),a=ib(t,n,new Map(r));return a.figKiwiVersion=i,a}function cb(e){return new Promise((t,n)=>{let r=new Worker(new URL(`/assets/fig-parse-worker-CxQ4j68f.js`,``+import.meta.url),{type:`module`});r.onmessage=e=>{if(r.terminate(),e.data.error){n(Error(e.data.error));return}let{nodeChanges:i,blobs:a,images:o,figKiwiVersion:s}=e.data,c=ib(i,a,new Map(o));c.figKiwiVersion=s,t(c)},r.onerror=e=>{r.terminate(),n(Error(e.message||`Worker failed to parse .fig file`))},r.postMessage(e,[e])})}async function lb(e){if(typeof Worker<`u`&&de){let t=e.slice(0);try{return await cb(e)}catch(e){return console.warn(`Worker parsing failed, falling back to main thread:`,e),sb(t)}}return sb(e)}async function ub(e){return lb(await e.arrayBuffer())}function db(e,t,n){if(e.vertices.length===0)return;let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let t of e.vertices)r=Math.min(r,t.x),i=Math.max(i,t.x),a=Math.min(a,t.y),o=Math.max(o,t.y);let s=i-r,c=o-a;if(s<.01||c<.01)return;let l=t/s,u=n/c;if(!(Math.abs(l-1)<.01&&Math.abs(u-1)<.01)){for(let t of e.vertices)t.x=(t.x-r)*l,t.y=(t.y-a)*u;for(let t of e.segments)t.tangentStart={x:t.tangentStart.x*l,y:t.tangentStart.y*u},t.tangentEnd={x:t.tangentEnd.x*l,y:t.tangentEnd.y*u}}}function fb(e,t){return e?Ey(e)?t.resolveString(e):e:`Inter`}function pb(e){return{id:e.id,name:e.name??(e.type===`icon_font`?e.iconFontName??`Icon`:e.type),x:e.x??0,y:e.y??0,visible:e.enabled!==!1,opacity:e.opacity??1,rotation:e.rotation??0,flipX:e.flipX??!1,flipY:e.flipY??!1,clipsContent:e.clip??!1,boundVariables:{}}}function mb(e,t,n,r,i){e.layoutMode=t,e.primaryAxisAlign=Vy(n.justifyContent),e.counterAxisAlign=Hy(n.alignItems),e.itemSpacing=n.gap??0,t===`VERTICAL`?(e.primaryAxisSizing=i,e.counterAxisSizing=r):(e.primaryAxisSizing=r,e.counterAxisSizing=i)}function hb(e,t,n){e.text=t.type===`icon_font`?t.iconFontName??``:t.content??``,e.fontFamily=t.type===`icon_font`?t.iconFontFamily??`Material Symbols Sharp`:fb(t.fontFamily,n),e.fontSize=t.fontSize??14,e.fontWeight=Gy(t.fontWeight??(t.type===`icon_font`?t.weight:void 0)),e.textAlignHorizontal=Uy(t.textAlign),e.textAlignVertical=Wy(t.textAlignVertical),t.lineHeight!==void 0&&(e.lineHeight=t.lineHeight<5?t.lineHeight*e.fontSize:t.lineHeight),t.letterSpacing!==void 0&&(e.letterSpacing=t.letterSpacing),e.textAutoResize=t.textGrowth===`fixed-width`?`HEIGHT`:`WIDTH_AND_HEIGHT`,t.fontFamily&&Ey(t.fontFamily)&&Oy(e,`fontFamily`,t.fontFamily,n)}function gb(e,t){let n=e.type===`text`||e.type===`icon_font`,r=n?20:100,i=n&&e.width===void 0?1e4:r,a=zy(e.width,i,t),o=zy(e.height,r,t),s=By(e);return e.width===void 0&&s!==`NONE`&&(a.sizing=`HUG`),e.height===void 0&&s!==`NONE`&&(o.sizing=`HUG`),{w:a,h:o,layout:s,isTextLike:n}}function _b(e,t,n){let r=e.layoutMode===`HORIZONTAL`;e.layoutMode=n.layoutMode,e.primaryAxisAlign=n.primaryAxisAlign,e.counterAxisAlign=n.counterAxisAlign;let i=e.layoutMode===`HORIZONTAL`;if(r!==i){let t=e.primaryAxisSizing;e.primaryAxisSizing=e.counterAxisSizing,e.counterAxisSizing=t}let a=i?`primaryAxisSizing`:`counterAxisSizing`,o=i?`counterAxisSizing`:`primaryAxisSizing`;t.width===void 0&&(e[a]=n[a]),t.height===void 0&&(e[o]=n[o]),t.gap===void 0&&(e.itemSpacing=n.itemSpacing),t.padding===void 0&&(e.paddingTop=n.paddingTop,e.paddingRight=n.paddingRight,e.paddingBottom=n.paddingBottom,e.paddingLeft=n.paddingLeft),t.clip===void 0&&(e.clipsContent=n.clipsContent)}function vb(e,t,n,r){n&&(t.fill===void 0&&n.fill!==void 0&&(e.fills=jy(n.fill,r,e)),t.stroke===void 0&&n.stroke&&(e.strokes=Ny(n.stroke,r,e)),t.effect===void 0&&n.effect&&(e.effects=Iy(n.effect)),t.cornerRadius===void 0&&Ly(e,n.cornerRadius,r))}function yb(e,t,n,r,i,a){if(!t.ref)return;let o=r.get(t.ref)??t.ref;e.componentId=o;let s=n.getNode(o);s&&(t.width===void 0&&(e.width=s.width),t.height===void 0&&(e.height=s.height),t.layout===void 0&&_b(e,t,s),vb(e,t,i.get(t.ref),a))}function bb(e,t,n,r,i){for(let a of e){if(a.type===`ref`){let e=t.getNode(a.id);e&&yb(e,a,t,n,r,i)}a.children&&bb(a.children,t,n,r,i)}}function xb(e,t){let n=Object.values(e)[0];n&&t.setActiveTheme(n)}function Sb(e,t,n,r,i,a){if(e.type===`prompt`)return null;e.theme&&xb(e.theme,r);let{w:o,h:s,layout:c,isTextLike:l}=gb(e,r),u=pb(e);u.width=o.value,u.height=s.value;let d=n.getNode(t)?.layoutMode??`NONE`;c!==`NONE`&&mb(u,c,e,d===`NONE`&&o.sizing===`FILL`?`FIXED`:o.sizing,d===`NONE`&&s.sizing===`FILL`?`FIXED`:s.sizing);let f=n.createNode(Ky(e),t,u);if(e.fill!==void 0&&(f.fills=jy(e.fill,r,f)),e.stroke&&(f.strokes=Ny(e.stroke,r,f)),f.effects=Iy(e.effect),Ly(f,e.cornerRadius,r),Ry(f,e.padding),l&&(hb(f,e,r),d===`NONE`&&e.width===void 0&&!e.textGrowth&&(f.textAutoResize=`NONE`,f.width=f.text.length*f.fontSize*.65,f.height=f.fontSize*(f.lineHeight?f.lineHeight/f.fontSize:1.2))),e.type===`path`&&e.geometry){let t=$e(e.geometry);f.vectorNetwork=t,db(t,f.width,f.height)}if(d!==`NONE`){let e=d===`VERTICAL`;o.sizing===`FILL`&&(e?f.layoutAlignSelf=`STRETCH`:f.layoutGrow=1),s.sizing===`FILL`&&(e?f.layoutGrow=1:f.layoutAlignSelf=`STRETCH`)}if(e.reusable&&(i.set(e.id,f.id),a.set(e.id,e)),e.children)for(let t of e.children)Sb(t,f.id,n,r,i,a);return f.id}function Cb(e,t,n,r,i,a){if(a>2)return;let o=e.getNode(t);if(o)for(let t of o.childIds){let o=e.getNode(t);o&&(o.name===n&&o.type===r&&i.push(o),Cb(e,t,n,r,i,a+1))}}function wb(e,t,n){let r=e.getNode(t);if(r)for(let t of r.childIds){let r=e.getNode(t);if(!r)continue;if(r.componentId===n)return r;let i=wb(e,t,n);if(i)return i}}function Tb(e,t,n){let r=e.getNode(n);if(!r)return;let i=[];return Cb(e,t,r.name,r.type,i,0),i.length===1?i[0]:void 0}function Eb(e,t,n){t.fill!==void 0&&(e.fills=jy(t.fill,n,e)),t.content!==void 0&&(e.text=t.content),t.x!==void 0&&(e.x=t.x),t.y!==void 0&&(e.y=t.y),t.enabled!==void 0&&(e.visible=t.enabled),t.width!==void 0&&(e.width=zy(t.width,e.width,n).value),t.height!==void 0&&(e.height=zy(t.height,e.height,n).value),t.rotation!==void 0&&(e.rotation=t.rotation),t.name!==void 0&&(e.name=t.name)}function Db(e){for(let t of e.getAllNodes())t.type===`INSTANCE`&&t.componentId&&t.childIds.length===0&&e.getNode(t.componentId)&&f(e,t.id,t.componentId)}function Ob(e,t,n,r,i){if(t.type!==`ref`||!t.descendants)return;let a=e.getNode(t.id);if(a)for(let[o,s]of Object.entries(t.descendants)){let t=wb(e,a.id,o)??Tb(e,a.id,o);if(t){if(s.children){let a=t.childIds.slice();for(let t of a)e.deleteNode(t);for(let a of s.children)Sb(a,t.id,e,n,r,i)}Eb(t,s,n);continue}s.type&&s.id&&Sb(s,a.id,e,n,r,i)}}function kb(e,t,n,r,i){for(let a of e)Ob(t,a,n,r,i),a.children&&kb(a.children,t,n,r,i)}function Ab(e,t){for(let n of e)n.reusable&&t.set(n.id,n.id),n.children&&Ab(n.children,t)}function jb(e,t,n){for(let[r,i]of Object.entries(e.boundVariables)){let a=t.variables.get(i);if(!a)continue;let o=a.valuesByMode[n.activeModeId]??Object.values(a.valuesByMode)[0];if(r.startsWith(`fills[`)&&typeof o==`object`&&`r`in o){let t=Number.parseInt(r.match(/\d+/)?.[0]??`0`,10);e.fills[t]&&(e.fills[t].color=o)}else if(r.startsWith(`strokes[`)&&typeof o==`object`&&`r`in o){let t=Number.parseInt(r.match(/\d+/)?.[0]??`0`,10);e.strokes[t]&&(e.strokes[t].color=o)}}for(let r of e.childIds){let e=t.getNode(r);e&&jb(e,t,n)}}function Mb(e,t,n){for(let r of e){r.theme&&xb(r.theme,n);let e=t.getNode(r.id);e&&jb(e,t,n),r.children&&Mb(r.children,t,n)}}function Nb(e){for(let t of e.getAllNodes()){if(t.type!==`INSTANCE`||!t.componentId)continue;let n=e.getNode(t.componentId);n&&(t.width<=100&&n.width>100&&(t.width=n.width),t.height<=100&&n.height>100&&(t.height=n.height),n.layoutGrow>0&&(t.layoutGrow=n.layoutGrow),n.layoutAlignSelf!==`AUTO`&&(t.layoutAlignSelf=n.layoutAlignSelf),t.fills=b(t.fills),t.strokes=p(t.strokes),t.effects=x(t.effects))}}function Pb(e){for(let t of e.getAllNodes())t.type!==`TEXT`||!t.text||t.text.length<=1||t.width>=t.fontSize*2||(t.width=t.text.length*t.fontSize*.65)}function Fb(e){console.log(`[parsePenFile] Starting to parse .pen file`),e.charCodeAt(0)===65279&&(e=e.slice(1));let t=JSON.parse(e);console.log(`[parsePenFile] Parsed document, version:`,t.version),console.log(`[parsePenFile] Children count:`,t.children.length);let n=new h;for(let e of n.getPages(!0))n.deleteNode(e.id);let r=ky(n,t.variables??{},t.themes??{}),i=new Map,a=new Map;Ab(t.children,i),console.log(`[parsePenFile] Collected component IDs:`,i.size);let o=n.addPage(`Page 1`);console.log(`[parsePenFile] Created page:`,o.id,o.name);for(let e of t.children){let t=Sb(e,o.id,n,r,i,a);console.log(`[parsePenFile] Created node:`,t,`from pen node type:`,e.type)}return console.log(`[parsePenFile] Before applyAllRefProps, nodes count:`,Array.from(n.getAllNodes()).length),bb(t.children,n,i,a,r),Db(n),console.log(`[parsePenFile] After first populateInstances, nodes count:`,Array.from(n.getAllNodes()).length),kb(t.children,n,r,i,a),Db(n),console.log(`[parsePenFile] After second populateInstances, nodes count:`,Array.from(n.getAllNodes()).length),Mb(t.children,n,r),Nb(n),Pb(n),console.log(`[parsePenFile] Final graph pages:`,Array.from(n.getPages(!0)).length),console.log(`[parsePenFile] Final graph nodes:`,Array.from(n.getAllNodes()).length),console.log(`[parsePenFile] Page child IDs:`,o.childIds),n.getPages(!0).length===0&&n.addPage(`Page 1`),n}function Ib(e,t){return new TextDecoder(`utf-8`,{fatal:!1}).decode(e.slice(t))}function Lb(e,t){return new TextDecoder(`utf-16le`,{fatal:!1}).decode(e.slice(t))}function Rb(e,t){return new TextDecoder(`utf-16be`,{fatal:!1}).decode(e.slice(t))}function zb(e){e.charCodeAt(0)===65279&&(e=e.slice(1));let t=0;for(;t<e.length&&e.charCodeAt(t)!==123&&e.charCodeAt(t)!==91;)t++;return t>0&&(console.warn(`[readPenFile] Stripped`,t,`leading non-JSON characters`),e=e.slice(t)),e}function Bb(e){return e.length>=3&&e[0]===239&&e[1]===187&&e[2]===191?(console.log(`[readPenFile] Detected UTF-8 BOM`),Ib(e,3)):e.length>=2&&e[0]===255&&e[1]===254?(console.log(`[readPenFile] Detected UTF-16 LE BOM`),Lb(e,2)):e.length>=2&&e[0]===254&&e[1]===255?(console.log(`[readPenFile] Detected UTF-16 BE BOM`),Rb(e,2)):e.length>=2&&e[0]===0&&e[1]!==0?(console.log(`[readPenFile] Detected possible UTF-16 BE (no BOM)`),Rb(e,0)):e.length>=2&&e[1]===0&&e[0]!==0?(console.log(`[readPenFile] Detected possible UTF-16 LE (no BOM)`),Lb(e,0)):Ib(e,0)}async function Vb(e){try{return await lb(e.slice(0))}catch{return null}}function Hb(e){return e.length>=3&&e[0]===239&&e[1]===187&&e[2]===191||e.length>=2&&(e[0]===255&&e[1]===254||e[0]===254&&e[1]===255)||e[0]===123||e[0]===91}async function Ub(e){let t=await e.arrayBuffer(),n=new Uint8Array(t);if(t.byteLength===0)throw Error(`File is empty: `+e.name);if(!Hb(n)){console.warn(`[readPenFile] File does not start with JSON or BOM bytes, trying fig format`);let e=await Vb(t);if(e)return e}let r=Array.from(n.slice(0,Math.min(20,n.length))).map(e=>e.toString(16).padStart(2,`0`)).join(` `);console.log(`[readPenFile] File:`,e.name,`size:`,e.size,`type:`,e.type,`bufferSize:`,t.byteLength,`firstBytes:`,r);let i=Bb(n);if(i.charCodeAt(0)===65533){console.warn(`[readPenFile] UTF-8 decode produced replacement character, trying fig format fallback`);let n=await Vb(t);if(n)return n;try{i=await e.text()}catch(e){console.warn(`[readPenFile] file.text() also failed:`,e)}}i=zb(i),console.log(`[readPenFile] Final json length:`,i.length,`first char code:`,i.charCodeAt(0),`first 80 chars:`,i.substring(0,80));try{return Fb(i)}catch(n){console.error(`[readPenFile] parsePenFile failed, attempting fig format fallback`);let r=await Vb(t);if(r)return r;try{let t=zb(await e.text());if(t!==i)return console.log(`[readPenFile] file.text() produced different content, retrying parse`),Fb(t)}catch(e){console.warn(`[readPenFile] file.text() fallback also failed:`,e)}throw n}}function Wb(e){return`#${Math.round(e.r*255).toString(16).padStart(2,`0`)}${Math.round(e.g*255).toString(16).padStart(2,`0`)}${Math.round(e.b*255).toString(16).padStart(2,`0`)}${Math.round(e.a*255).toString(16).padStart(2,`0`)}`}function Gb(e){if(e.length===0)return null;let t=e[0];return t.type!==`SOLID`||!t.visible?null:Wb({...t.color,a:t.opacity})}function Kb(e){return e.visible?{fill:Wb(e.color),align:e.align===`INSIDE`?`inside`:e.align===`OUTSIDE`?`outside`:`center`,thickness:e.weight}:null}function qb(e){return e.length===0?null:e.filter(e=>e.visible&&(e.type===`DROP_SHADOW`||e.type===`INNER_SHADOW`)).map(e=>({type:`shadow`,shadowType:e.type===`INNER_SHADOW`?`inner`:`outer`,color:Wb(e.color),offset:e.offset,blur:e.radius,spread:e.spread}))}function Jb(e){return e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:e.cornerRadius}function Yb(e){let t=e.paddingTop,n=e.paddingRight,r=e.paddingBottom,i=e.paddingLeft;return t===n&&n===r&&r===i?t===0?void 0:t:[t,n,r,i]}function Xb(e){return e===`HORIZONTAL`?`row`:e===`VERTICAL`?`column`:`none`}function Zb(e){switch(e){case`COMPONENT`:case`COMPONENT_SET`:return`frame`;case`FRAME`:return`frame`;case`RECTANGLE`:return`rectangle`;case`ELLIPSE`:return`ellipse`;case`TEXT`:return`text`;case`VECTOR`:return`path`;case`INSTANCE`:return`ref`;default:return`frame`}}function Qb(e,t,n){let r={type:Zb(e.type),id:e.id,name:e.name,x:e.x,y:e.y,width:e.width,height:e.height,opacity:e.opacity===1?void 0:e.opacity,enabled:e.visible?void 0:!1,clip:e.clipsContent||void 0,rotation:e.rotation===0?void 0:e.rotation,flipX:e.flipX||void 0,flipY:e.flipY||void 0,reusable:e.type===`COMPONENT`||e.type===`COMPONENT_SET`||void 0,cornerRadius:void 0,stroke:void 0,effect:void 0,layout:void 0,gap:void 0,padding:void 0,justifyContent:void 0,alignItems:void 0,children:void 0,content:void 0,fontFamily:void 0,fontSize:void 0,fontWeight:void 0,lineHeight:void 0,letterSpacing:void 0,textAlign:void 0,textAlignVertical:void 0,textGrowth:void 0,ref:void 0,descendants:void 0,slot:void 0,geometry:void 0,iconFontName:void 0,iconFontFamily:void 0,weight:void 0,model:void 0,theme:void 0},i=Gb(e.fills);if(i&&(r.fill=i),e.strokes.length>0){let t=Kb(e.strokes[0]);t&&(r.stroke=t)}let a=qb(e.effects);a&&a.length>0&&(r.effect=a);let o=Jb(e);o!==void 0&&(r.cornerRadius=o);let s=Yb(e);return s!==void 0&&(r.padding=s),e.layoutMode!==`NONE`&&(r.layout=Xb(e.layoutMode),r.gap=e.itemSpacing===0?void 0:e.itemSpacing,r.justifyContent=e.primaryAxisAlign===`MIN`?void 0:e.primaryAxisAlign.toLowerCase(),r.alignItems=e.counterAxisAlign===`MIN`?void 0:e.counterAxisAlign.toLowerCase()),e.type===`TEXT`&&e.text&&(r.content=e.text,r.fontFamily=e.fontFamily,r.fontSize=e.fontSize,r.fontWeight=e.fontWeight&&e.fontWeight!==400?e.fontWeight:void 0,r.lineHeight=e.lineHeight??void 0,r.letterSpacing=e.letterSpacing===0?void 0:e.letterSpacing,r.textAlign=e.textAlignHorizontal===`LEFT`?void 0:e.textAlignHorizontal.toLowerCase(),r.textAlignVertical=e.textAlignVertical===`TOP`?void 0:e.textAlignVertical.toLowerCase()),e.type===`INSTANCE`&&e.componentId&&(r.ref=n.get(e.componentId)??e.componentId),e.childIds.length>0&&(r.children=e.childIds.map(e=>{let r=t.getNode(e);return r?Qb(r,t,n):null}).filter(e=>e!==null)),r}function $b(e){if(e.variableCollections.size===0)return;let t={},n=new Set;for(let[,r]of e.variableCollections)for(let i of r.variableIds){let a=e.variables.get(i);if(!a)continue;let o={type:a.type===`COLOR`?`color`:a.type===`FLOAT`?`number`:`string`,value:[]},s=[];for(let[e,t]of Object.entries(a.valuesByMode)){let i=r.modes.find(t=>t.modeId===e);if(!i)continue;let a;a=typeof t==`object`&&`r`in t?Wb(t):t;let o={value:a,theme:{theme:i.name}};s.push(o),n.add(i.name)}o.value=s,t[a.name]=o}if(Object.keys(t).length!==0)return{variables:t,themes:{theme:Array.from(n)}}}function ex(e,t){let n=e.getPages(!0),r=t?e.getNode(t):n.length>0?n[0]:null;if(!r)return JSON.stringify({version:`1.0`,children:[]});let i=new Map;for(let t of e.getAllNodes())(t.type===`COMPONENT`||t.type===`COMPONENT_SET`)&&i.set(t.id,t.id);let a=[],o=r.childIds;for(let t of o){let n=e.getNode(t);n&&a.push(Qb(n,e,i))}let s={version:`1.0`,children:a},c=$b(e);return c&&(s.variables=c.variables,s.themes=c.themes),JSON.stringify(s,null,2)}var tx=class{adapters;constructor(e){this.adapters=e}listFormats(){return this.adapters}getFormat(e){return this.adapters.find(t=>t.id===e)??null}listReadableFormats(){return this.adapters.filter(e=>e.support.readDocument)}listWritableFormats(){return this.adapters.filter(e=>e.support.writeDocument)}listExportFormats(e){return this.adapters.filter(t=>{switch(e){case`document`:return!!t.support.exportDocument;case`page`:return!!t.support.exportPage;case`selection`:return!!t.support.exportSelection;case`node`:return!!t.support.exportNode;default:return!1}})}findReader(e,t){return this.adapters.find(n=>{if(!n.support.readDocument)return!1;if(n.matchesFile)return n.matchesFile(e,t);let r=e.toLowerCase();return n.extensions.some(e=>r.endsWith(`.${e}`))})??null}async readDocument(e,t){let n=this.findReader(e.name??``,e.mimeType);if(!n?.readDocument)throw Error(`Unsupported document format: ${e.name??`unknown`}`);return n.readDocument(e,t)}async writeDocument(e,t,n,r){let i=this.getFormat(e);if(!i?.writeDocument)throw Error(`Format does not support writeDocument: ${e}`);return i.writeDocument(t,n,r)}async exportContent(e,t,n,r){let i=this.getFormat(e);if(!i?.exportContent)throw Error(`Format does not support exportContent: ${e}`);return i.exportContent(t,n,r)}};function nx(e){return/\.([^.]+)$/.exec(e.toLowerCase())?.[1]??``}function rx(e){return e.scope===`node`?e.nodeId:e.scope===`selection`&&e.nodeIds.length===1?e.nodeIds[0]:null}function ix(e,t){let n=e.getNode(t);for(;n?.parentId;){let t=e.getNode(n.parentId);if(!t)return null;if(t.type===`CANVAS`)return t.id;n=t}return n?.type===`CANVAS`?n.id:null}function ax(e){switch(e.target.scope){case`document`:{let t=e.graph.getPages()[0];return{pageId:t.id,nodeIds:t.childIds}}case`page`:{let t=e.graph.getNode(e.target.pageId);return t?{pageId:t.id,nodeIds:t.childIds}:null}case`selection`:{let t=e.target.nodeIds[0];if(!t)return null;let n=ix(e.graph,t);if(!n)return null;if(!e.target.nodeIds.every(t=>ix(e.graph,t)===n))throw Error(`Export selection must stay on a single page`);return{pageId:n,nodeIds:e.target.nodeIds}}case`node`:return ax({...e,target:{scope:`selection`,nodeIds:[e.target.nodeId]}});default:return null}}async function ox(e,t,n){let r=ax(e);if(!r)return null;let i=t.scale??1;return n?.canvasKit&&n.renderer?w(n.canvasKit,n.renderer,e.graph,r.pageId,r.nodeIds,{scale:i,format:t.format,quality:t.quality}):G_(e.graph,r.pageId,r.nodeIds,{scale:i,format:t.format,quality:t.quality})}function sx(e){let t=e===`JPG`?`jpg`:e.toLowerCase(),n=`image/png`;return e===`JPG`?n=`image/jpeg`:e===`WEBP`&&(n=`image/webp`),{id:t,label:e,role:`derived-export`,category:`raster`,extensions:[t],mimeTypes:[n],support:{exportDocument:!0,exportPage:!0,exportSelection:!0,exportNode:!0},exportOptions:{scale:!0,quality:e!==`PNG`,colorSpace:!1},async exportContent(r,i,a){let o=await ox(r,{format:e,scale:i?.scale,quality:i?.quality},a);if(!o)throw Error(`Nothing to export`);return{format:t,mimeType:n,extension:t,data:o}}}}var cx={id:`fig`,label:`OpenPencil Document`,role:`native-document`,category:`document`,extensions:[`fig`],mimeTypes:[`application/octet-stream`],support:{readDocument:!0,writeDocument:!0,exportDocument:!0,exportPage:!0,exportSelection:!0,exportNode:!0},exportOptions:{scale:!1,quality:!1},matchesFile(e){return nx(e)===`fig`},async readDocument(e){let t=e.data.slice().buffer;return{graph:await lb(t),sourceFormat:`fig`}},async writeDocument(e,t,n){return{format:`fig`,mimeType:`application/octet-stream`,extension:`fig`,data:await yy(e,n?.canvasKit,n?.renderer,t?.thumbnailPageId)}},async exportContent(e,t,n){let r=y(e.graph,e.target);return{format:`fig`,mimeType:`application/octet-stream`,extension:`fig`,data:await yy(r.graph,n?.canvasKit,n?.renderer,t?.thumbnailPageId??r.pageId??void 0)}}},lx={id:`pen`,label:`Pencil Document`,role:`interchange-document`,category:`document`,extensions:[`pen`],mimeTypes:[`application/json`,`text/plain`],support:{readDocument:!0},matchesFile(e,t){return nx(e)===`pen`||t===`application/json`},async readDocument(e){return{graph:Fb(new TextDecoder().decode(e.data)),sourceFormat:`pen`}}},ux=sx(`PNG`),dx=sx(`JPG`),fx=sx(`WEBP`),px={id:`svg`,label:`SVG`,role:`derived-export`,category:`vector`,extensions:[`svg`],mimeTypes:[`image/svg+xml`],support:{exportDocument:!0,exportPage:!0,exportSelection:!0,exportNode:!0},exportOptions:{scale:!1,quality:!1,colorSpace:!0},async exportContent(e,t){let n=ax(e);if(!n)throw Error(`Nothing to export`);let r=T(e.graph,n.pageId,n.nodeIds,t);if(!r)throw Error(`Nothing to export`);return{format:`svg`,mimeType:`image/svg+xml`,extension:`svg`,data:r,encoding:`utf8`}}},mx={id:`jsx`,label:`JSX`,role:`derived-export`,category:`code`,extensions:[`jsx`],mimeTypes:[`text/plain`,`text/jsx`],support:{exportSelection:!0,exportNode:!0},exportOptions:{scale:!1,quality:!1},async exportContent(e,t){let n=t?.format??`openpencil`,r=rx(e.target),i=``;if(r?i=Gv(r,e.graph,n):e.target.scope===`selection`&&(i=Kv(e.target.nodeIds,e.graph,n)),!i)throw Error(`Nothing to export`);return{format:`jsx`,mimeType:`text/plain`,extension:`jsx`,data:i,encoding:`utf8`}}},hx=[cx,lx,ux,dx,fx,px,mx],gx=null,_x=null;async function vx(){return gx||(_x||=Pe(async()=>{let{invoke:e}=await import(`./core-DnnZJw23.js`);return{invoke:e}},__vite__mapDeps([12,13])).then(({invoke:e})=>e(`list_system_fonts`)).then(e=>(gx=e,e)).catch(()=>[]),_x)}function yx(){N&&vx().then(bx)}function bx(e){if(!(typeof document>`u`))for(let{family:t}of e){let e=new FontFace(t,`local("${t}")`);document.fonts.add(e)}}async function xx(){if(N)return(await vx()).map(e=>e.family);let{listFamilies:e}=await Pe(async()=>{let{listFamilies:e}=await import(`./src-BSyOKhXh.js`);return{listFamilies:e}},__vite__mapDeps([14,15,5,16,9,3,4,6,8,17,18,19,20,11,21]));return e()}async function Sx(e,t=`Regular`){if(N)try{let{invoke:n}=await Pe(async()=>{let{invoke:e}=await import(`./core-DnnZJw23.js`);return{invoke:e}},__vite__mapDeps([12,13])),r=await n(`load_system_font`,{family:e,style:t}),i=new Uint8Array(r).buffer;ze(e,t,i);let a=Je(t),o=t.toLowerCase().includes(`italic`)?`italic`:`normal`,s=new FontFace(e,i,{weight:String(a),style:o});return await s.load(),document.fonts.add(s),i}catch{return Be(e,t)}return Be(e,t)}function Cx(e,t,n={}){let r,i,a,o=!0,s=()=>{o=!0,a()};qi(e,s,{flush:`sync`,...n});let c=typeof t==`function`?t:t.get,l=typeof t==`function`?void 0:t.set,u=Rr((e,t)=>(i=e,a=t,{get(){return o&&=(r=c(r),!1),i(),r},set(e){l?.(e)}}));return u.trigger=s,u}function wx(e,t){return nn()?(rn(e,t),!0):!1}function Tx(){let e=new Set,t=t=>{e.delete(t)};return{on:n=>{e.add(n);let r=()=>t(n);return wx(r),{off:r}},off:t,trigger:(...t)=>Promise.all(Array.from(e).map(e=>e(...t))),clear:()=>{e.clear()}}}function Ex(e){let t=!1,n,r=tn(!0);return((...i)=>(t||=(n=r.run(()=>e(...i)),!0),n))}var Dx=new WeakMap,Ox=(...e)=>{let t=e[0],n=cl()?.proxy??nn();if(n==null&&!Vi())throw Error(`injectLocal must be called in setup`);return n&&Dx.has(n)&&t in Dx.get(n)?Dx.get(n)[t]:Bi(...e)},kx=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var Ax=e=>e!==void 0,jx=Object.prototype.toString,Mx=e=>jx.call(e)===`[object Object]`,Nx=()=>{},Px=(e,t)=>Object.hasOwn(e,t),Fx=Ix();function Ix(){var e,t;return kx&&!!(!((e=window)==null||(e=e.navigator)==null)&&e.userAgent)&&(/iP(?:ad|hone|od)/.test(window.navigator.userAgent)||((t=window)==null||(t=t.navigator)==null?void 0:t.maxTouchPoints)>2&&/iPad|Macintosh/.test(window?.navigator.userAgent))}function Lx(...e){if(e.length!==1)return Hr(...e);let t=e[0];return typeof t==`function`?br(Rr(()=>({get:t,set:Nx}))):Ar(t)}function Rx(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return n}var zx=e=>e();function Bx(e,t={}){let n,r,i=Nx,a=e=>{clearTimeout(e),i(),i=Nx},o;return s=>{let c=K(e),l=K(t.maxWait);return n&&a(n),c<=0||l!==void 0&&l<=0?(r&&=(a(r),void 0),Promise.resolve(s())):new Promise((e,u)=>{i=t.rejectOnCancel?u:e,o=s,l&&!r&&(r=setTimeout(()=>{n&&a(n),r=void 0,e(o())},l)),n=setTimeout(()=>{r&&a(r),r=void 0,e(s())},c)})}}function Vx(e=zx,t={}){let{initialState:n=`active`}=t,r=Lx(n===`active`);function i(){r.value=!1}function a(){r.value=!0}return{isActive:xr(r),pause:i,resume:a,eventFilter:(...t)=>{r.value&&e(...t)}}}function Hx(e){let t;function n(){return t||=e(),t}return n.reset=async()=>{let e=t;t=void 0,e&&await e},n}function Ux(e,t){if(typeof e==`number`)return e+t;let n=e.match(/^-?\d+\.?\d*/)?.[0]||``,r=e.slice(n.length),i=Number.parseFloat(n)+t;return Number.isNaN(i)?e:i+r}function Wx(e){return e.endsWith(`rem`)?Number.parseFloat(e)*16:Number.parseFloat(e)}function Gx(e){return Array.isArray(e)?e:[e]}function Kx(e){return e||cl()}function qx(e){if(!kx)return e;let t=0,n,r,i=()=>{--t,r&&t<=0&&(r.stop(),n=void 0,r=void 0)};return((...a)=>(t+=1,r||(r=tn(!0),n=r.run(()=>e(...a))),wx(i),n))}function Jx(e){return vr(W(e)?new Proxy({},{get(t,n,r){return Pr(Reflect.get(e.value,n,r))},set(t,n,r){return W(e.value[n])&&!W(r)?e.value[n].value=r:e.value[n]=r,!0},deleteProperty(t,n){return Reflect.deleteProperty(e.value,n)},has(t,n){return Reflect.has(e.value,n)},ownKeys(){return Object.keys(e.value)},getOwnPropertyDescriptor(){return{enumerable:!0,configurable:!0}}}):e)}function Yx(e){return Jx(J(e))}function Xx(e,...t){let n=t.flat(),r=n[0];return Yx(()=>Object.fromEntries(typeof r==`function`?Object.entries(zr(e)).filter(([e,t])=>!r(K(t),e)):Object.entries(zr(e)).filter(e=>!n.includes(e[0]))))}function Zx(e,t=1e4){return Rr((n,r)=>{let i=K(e),a,o=()=>setTimeout(()=>{i=K(e),r()},K(t));return wx(()=>{clearTimeout(a)}),{get(){return n(),i},set(e){i=e,r(),clearTimeout(a),a=o()}}})}function Qx(e,t=200,n={}){return Rx(Bx(t,n),e)}function $x(e,t,n={}){let{eventFilter:r=zx,...i}=n;return qi(e,Rx(r,t),i)}function eS(e,t,n={}){let{eventFilter:r,initialState:i=`active`,...a}=n,{eventFilter:o,pause:s,resume:c,isActive:l}=Vx(r,{initialState:i});return{stop:$x(e,t,{...a,eventFilter:o}),pause:s,resume:c,isActive:l}}function tS(e,t){Kx(t)&&xo(e,t)}function nS(e,t=!0,n){Kx(n)?vo(e,n):t?e():vi(e)}function rS(e,t,n={}){let{immediate:r=!0,immediateCallback:i=!1}=n,a=G(!1),o;function s(){o&&=(clearTimeout(o),void 0)}function c(){a.value=!1,s()}function l(...n){i&&e(),s(),a.value=!0,o=setTimeout(()=>{a.value=!1,o=void 0,e(...n)},K(t))}return r&&(a.value=!0,kx&&l()),wx(c),{isPending:xr(a),start:l,stop:c}}function iS(e=1e3,t={}){let{controls:n=!1,callback:r}=t,i=rS(r??Nx,e,t),a=J(()=>!i.isPending.value);return n?{ready:a,...i}:a}function aS(e,t,n){return qi(e,t,{...n,immediate:!0})}function oS(e,t,n){return qi(e,t,{...n,once:!0})}function sS(e,t,n){let r=qi(e,(e,i,a)=>{e&&(n?.once&&vi(()=>r()),t(e,i,a))},{...n,once:!1});return r}var cS=kx?window:void 0,lS=kx?window.document:void 0,uS=kx?window.navigator:void 0;kx&&window.location;function dS(e){let t=K(e);return t?.$el??t}function fS(...e){let t=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),n=J(()=>{let t=Gx(K(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return aS(()=>[n.value?.map(e=>dS(e))??[cS].filter(e=>e!=null),Gx(K(n.value?e[1]:e[0])),Gx(Pr(n.value?e[2]:e[1])),K(n.value?e[3]:e[2])],([e,n,r,i],a,o)=>{if(!e?.length||!n?.length||!r?.length)return;let s=Mx(i)?{...i}:i,c=e.flatMap(e=>n.flatMap(n=>r.map(r=>t(e,n,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}var pS=!1;function mS(e,t,n={}){let{window:r=cS,ignore:i=[],capture:a=!0,detectIframe:o=!1,controls:s=!1}=n;if(!r)return s?{stop:Nx,cancel:Nx,trigger:Nx}:Nx;if(Fx&&!pS){pS=!0;let e={passive:!0};Array.from(r.document.body.children).forEach(t=>t.addEventListener(`click`,Nx,e)),r.document.documentElement.addEventListener(`click`,Nx,e)}let c=!0,l=e=>K(i).some(t=>{if(typeof t==`string`)return Array.from(r.document.querySelectorAll(t)).some(t=>t===e.target||e.composedPath().includes(t));{let n=dS(t);return n&&(e.target===n||e.composedPath().includes(n))}});function u(e){let t=K(e);return t&&t.$.subTree.shapeFlag===16}function d(e,t){let n=K(e),r=n.$.subTree&&n.$.subTree.children;return r==null||!Array.isArray(r)?!1:r.some(e=>e.el===t.target||t.composedPath().includes(e.el))}let f=n=>{let r=dS(e);if(n.target!=null&&!(!(r instanceof Element)&&u(e)&&d(e,n))&&!(!r||r===n.target||n.composedPath().includes(r))){if(`detail`in n&&n.detail===0&&(c=!l(n)),!c){c=!0;return}t(n)}},p=!1,m=[fS(r,`click`,e=>{p||(p=!0,setTimeout(()=>{p=!1},0),f(e))},{passive:!0,capture:a}),fS(r,`pointerdown`,t=>{let n=dS(e);c=!l(t)&&!!(n&&!t.composedPath().includes(n))},{passive:!0}),o&&fS(r,`blur`,n=>{setTimeout(()=>{let i=dS(e),a=r.document.activeElement;for(;a?.shadowRoot;)a=a.shadowRoot.activeElement;a?.tagName===`IFRAME`&&!i?.contains(r.document.activeElement)&&t(n)},0)},{passive:!0})].filter(Boolean),h=()=>m.forEach(e=>e());return s?{stop:h,cancel:()=>{c=!1},trigger:e=>{c=!0,f(e),c=!1}}:h}function hS(){let e=G(!1),t=cl();return t&&vo(()=>{e.value=!0},t),e}function gS(e){let t=hS();return J(()=>(t.value,!!e()))}function _S(e){return typeof e==`function`?e:typeof e==`string`?t=>t.key===e:Array.isArray(e)?t=>e.includes(t.key):()=>!0}function vS(...e){let t,n,r={};e.length===3?(t=e[0],n=e[1],r=e[2]):e.length===2?typeof e[1]==`object`?(t=!0,n=e[0],r=e[1]):(t=e[0],n=e[1]):(t=!0,n=e[0]);let{target:i=cS,eventName:a=`keydown`,passive:o=!1,dedupe:s=!1}=r,c=_S(t);return fS(i,a,e=>{e.repeat&&K(s)||c(e)&&n(e)},o)}function yS(e,t={}){let{immediate:n=!0,fpsLimit:r=null,window:i=cS,once:a=!1}=t,o=G(!1),s=J(()=>{let e=K(r);return e?1e3/e:null}),c=0,l=null;function u(t){if(!o.value||!i)return;c||=t;let n=t-c;if(s.value&&n<s.value){l=i.requestAnimationFrame(u);return}if(c=t,e({delta:n,timestamp:t}),a){o.value=!1,l=null;return}l=i.requestAnimationFrame(u)}function d(){!o.value&&i&&(o.value=!0,c=0,l=i.requestAnimationFrame(u))}function f(){o.value=!1,l!=null&&i&&(i.cancelAnimationFrame(l),l=null)}return n&&d(),wx(f),{isActive:xr(o),pause:f,resume:d}}var bS=Symbol(`vueuse-ssr-width`);function xS(){let e=Vi()?Ox(bS,null):null;return typeof e==`number`?e:void 0}function SS(e,t={}){let{window:n=cS,ssrWidth:r=xS()}=t,i=gS(()=>n&&`matchMedia`in n&&typeof n.matchMedia==`function`),a=G(typeof r==`number`),o=G(),s=G(!1);return Wi(()=>{if(a.value){a.value=!i.value,s.value=K(e).split(`,`).some(e=>{let t=e.includes(`not all`),n=e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),i=e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),a=!!(n||i);return n&&a&&(a=r>=Wx(n[1])),i&&a&&(a=r<=Wx(i[1])),t?!a:a});return}i.value&&(o.value=n.matchMedia(K(e)),s.value=o.value.matches)}),fS(o,`change`,e=>{s.value=e.matches},{passive:!0}),J(()=>s.value)}function CS(e,t={}){function n(t,n){let r=K(e[K(t)]);return n!=null&&(r=Ux(r,n)),typeof r==`number`&&(r=`${r}px`),r}let{window:r=cS,strategy:i=`min-width`,ssrWidth:a=xS()}=t,o=typeof a==`number`,s=o?G(!1):{value:!0};o&&nS(()=>s.value=!!r);function c(e,t){return!s.value&&o?e===`min`?a>=Wx(t):a<=Wx(t):r?r.matchMedia(`(${e}-width: ${t})`).matches:!1}let l=e=>SS(()=>`(min-width: ${n(e)})`,t),u=e=>SS(()=>`(max-width: ${n(e)})`,t),d=Object.keys(e).reduce((e,t)=>(Object.defineProperty(e,t,{get:()=>i===`min-width`?l(t):u(t),enumerable:!0,configurable:!0}),e),{});function f(){let t=Object.keys(e).map(e=>[e,d[e],Wx(n(e))]).sort((e,t)=>e[2]-t[2]);return J(()=>t.filter(([,e])=>e.value).map(([e])=>e))}return Object.assign(d,{greaterOrEqual:l,smallerOrEqual:u,greater(e){return SS(()=>`(min-width: ${n(e,.1)})`,t)},smaller(e){return SS(()=>`(max-width: ${n(e,-.1)})`,t)},between(e,r){return SS(()=>`(min-width: ${n(e)}) and (max-width: ${n(r,-.1)})`,t)},isGreater(e){return c(`min`,n(e,.1))},isGreaterOrEqual(e){return c(`min`,n(e))},isSmaller(e){return c(`max`,n(e,-.1))},isSmallerOrEqual(e){return c(`max`,n(e))},isInBetween(e,t){return c(`min`,n(e))&&c(`max`,n(t,-.1))},current:f,active(){let e=f();return J(()=>e.value.length===0?``:e.value.at(i===`min-width`?-1:0))}})}function wS(e,t={}){let{controls:n=!1,navigator:r=uS}=t,i=gS(()=>r&&`permissions`in r),a=G(),o=typeof e==`string`?{name:e}:e,s=G(),c=()=>{s.value=a.value?.state??`prompt`};fS(a,`change`,c,{passive:!0});let l=Hx(async()=>{if(i.value){if(!a.value)try{a.value=await r.permissions.query(o)}catch{a.value=void 0}finally{c()}if(n)return U(a.value)}});return l(),n?{state:s,isSupported:i,query:l}:s}function TS(e={}){let{navigator:t=uS,read:n=!1,source:r,copiedDuring:i=1500,legacy:a=!1}=e,o=gS(()=>t&&`clipboard`in t),s=wS(`clipboard-read`),c=wS(`clipboard-write`),l=J(()=>o.value||a),u=G(``),d=G(!1),f=G(!1),p=rS(()=>d.value=!1,i,{immediate:!1}),m=0;async function h(){let e=!(o.value&&b(s.value));if(!e)try{u.value=await t.clipboard.readText()}catch{e=!0}e&&(u.value=y())}l.value&&n&&fS([`copy`,`cut`],h,{passive:!0});async function g(e){let n=e??K(r);if(l.value&&n!=null){f.value=!0;let e=!(o.value&&b(c.value));if(!e)try{let e=_(n);await t.clipboard.write([e])}catch{e=!0}if(e)if(typeof n==`string`)u.value=n,v(n);else{let e=++m,t=await n();t!=null&&e===m&&(u.value=t,v(t))}d.value=!0,p.start(),f.value=!1}}function _(e){return typeof e==`string`?(u.value=e,new ClipboardItem({"text/plain":e})):new ClipboardItem({"text/plain":e().then((e=``)=>(u.value=e,new Blob([e],{type:`text/plain`})))})}function v(e){let t=document.createElement(`textarea`);t.value=e,t.style.position=`absolute`,t.style.opacity=`0`,t.setAttribute(`readonly`,``),document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}function y(){var e,t;return((e=document)==null||(t=e.getSelection)==null||(t=t.call(e))==null?void 0:t.toString())??``}function b(e){return e===`granted`||e===`prompt`}return{copyPending:xr(f),isSupported:l,text:xr(u),copied:xr(d),copy:g}}function ES(e){return JSON.parse(JSON.stringify(e))}var DS=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},OS=`__vueuse_ssr_handlers__`,kS=AS();function AS(){return OS in DS||(DS[OS]=DS[OS]||{}),DS[OS]}function jS(e,t){return kS[e]||t}function MS(e){return e==null?`any`:e instanceof Set?`set`:e instanceof Map?`map`:e instanceof Date?`date`:typeof e==`boolean`?`boolean`:typeof e==`string`?`string`:typeof e==`object`?`object`:Number.isNaN(e)?`any`:`number`}var NS={boolean:{read:e=>e===`true`,write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},PS=`vueuse-storage`;function FS(e,t,n,r={}){let{flush:i=`pre`,deep:a=!0,listenToStorageChanges:o=!0,writeDefaults:s=!0,mergeDefaults:c=!1,shallow:l,window:u=cS,eventFilter:d,onError:f=e=>{console.error(e)},initOnMounted:p}=r,m=(l?G:Ar)(typeof t==`function`?t():t),h=J(()=>K(e));if(!n)try{n=jS(`getDefaultStorage`,()=>cS?.localStorage)()}catch(e){f(e)}if(!n)return m;let g=K(t),_=MS(g),v=r.serializer??NS[_],{pause:y,resume:b}=eS(m,e=>C(e),{flush:i,deep:a,eventFilter:d});qi(h,()=>T(),{flush:i});let x=!1;u&&o&&(n instanceof Storage?fS(u,`storage`,e=>{p&&!x||T(e)},{passive:!0}):fS(u,PS,e=>{p&&!x||E(e)})),p?nS(()=>{x=!0,T()}):T();function S(e,t){if(u){let r={key:h.value,oldValue:e,newValue:t,storageArea:n};u.dispatchEvent(n instanceof Storage?new StorageEvent(`storage`,r):new CustomEvent(PS,{detail:r}))}}function C(e){try{let t=n.getItem(h.value);if(e==null)S(t,null),n.removeItem(h.value);else{let r=v.write(e);t!==r&&(n.setItem(h.value,r),S(t,r))}}catch(e){f(e)}}function w(e){let t=e?e.newValue:n.getItem(h.value);if(t==null)return s&&g!=null&&n.setItem(h.value,v.write(g)),g;if(!e&&c){let e=v.read(t);return typeof c==`function`?c(e,g):_===`object`&&!Array.isArray(e)?{...g,...e}:e}else if(typeof t!=`string`)return t;else return v.read(t)}function T(e){if(!(e&&e.storageArea!==n)){if(e&&e.key==null){m.value=g;return}if(!(e&&e.key!==h.value)){y();try{let t=v.write(m.value);(e===void 0||e?.newValue!==t)&&(m.value=w(e))}catch(e){f(e)}finally{e?vi(b):b()}}}}function E(e){T(e.detail)}return m}function IS(e){let t=cl(),n=Cx(()=>null,()=>e?dS(e):t.proxy.$el);return bo(n.trigger),vo(n.trigger),n}function LS(e,t,n={}){let{window:r=cS,...i}=n,a,o=gS(()=>r&&`ResizeObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=qi(J(()=>{let t=K(e);return Array.isArray(t)?t.map(e=>dS(e)):[dS(t)]}),e=>{if(s(),o.value&&r){a=new ResizeObserver(t);for(let t of e)t&&a.observe(t,i)}},{immediate:!0,flush:`post`}),l=()=>{s(),c()};return wx(l),{isSupported:o,stop:l}}function RS(e,t={width:0,height:0},n={}){let{window:r=cS,box:i=`content-box`}=n,a=J(()=>{var t;return(t=dS(e))==null||(t=t.namespaceURI)==null?void 0:t.includes(`svg`)}),o=G(t.width),s=G(t.height),{stop:c}=LS(e,([t])=>{let n=i===`border-box`?t.borderBoxSize:i===`content-box`?t.contentBoxSize:t.devicePixelContentBoxSize;if(r&&a.value){let t=dS(e);if(t){let e=t.getBoundingClientRect();o.value=e.width,s.value=e.height}}else if(n){let e=Gx(n);o.value=e.reduce((e,{inlineSize:t})=>e+t,0),s.value=e.reduce((e,{blockSize:t})=>e+t,0)}else o.value=t.contentRect.width,s.value=t.contentRect.height},n);nS(()=>{let n=dS(e);n&&(o.value=`offsetWidth`in n?n.offsetWidth:t.width,s.value=`offsetHeight`in n?n.offsetHeight:t.height)});let l=qi(()=>dS(e),e=>{o.value=e?t.width:0,s.value=e?t.height:0});function u(){c(),l()}return{width:o,height:s,stop:u}}var zS={multiple:!0,accept:`*`,reset:!1,directory:!1};function BS(e){if(!e)return null;if(e instanceof FileList)return e;let t=new DataTransfer;for(let n of e)t.items.add(n);return t.files}function VS(e={}){let{document:t=lS}=e,n=Ar(BS(e.initialFiles)),{on:r,trigger:i}=Tx(),{on:a,trigger:o}=Tx(),s=J(()=>{let r=dS(e.input)??(t?t.createElement(`input`):void 0);return r&&(r.type=`file`,r.onchange=e=>{n.value=e.target.files,i(n.value)},r.oncancel=()=>{o()}),r}),c=()=>{n.value=null,s.value&&s.value.value&&(s.value.value=``,i(null))},l=e=>{let t=s.value;t&&(t.multiple=K(e.multiple),t.accept=K(e.accept),t.webkitdirectory=K(e.directory),Px(e,`capture`)&&(t.capture=K(e.capture)))};return Wi(()=>{l(e)}),{files:br(n),open:t=>{let n=s.value;if(!n)return;let r={...zS,...e,...t};l(r),K(r.reset)&&c(),n.click()},reset:c,onCancel:a,onChange:r}}function HS(e,t,n={}){let{window:r=cS}=n;return FS(e,t,r?.localStorage,n)}var US={ctrl:`control`,command:`meta`,cmd:`meta`,option:`alt`,up:`arrowup`,down:`arrowdown`,left:`arrowleft`,right:`arrowright`};function WS(e={}){let{reactive:t=!1,target:n=cS,aliasMap:r=US,passive:i=!0,onEventFired:a=Nx}=e,o=vr(new Set),s={toJSON(){return{}},current:o},c=t?vr(s):s,l=new Set,u=new Map([[`Meta`,l],[`Shift`,new Set],[`Alt`,new Set]]),d=new Set;function f(e,n){e in c&&(t?c[e]=n:c[e].value=n)}function p(){o.clear();for(let e of d)f(e,!1)}function m(e,t,n){if(!(!e||typeof t.getModifierState!=`function`)){for(let[e,r]of u)if(t.getModifierState(e)){n.forEach(e=>r.add(e));break}}}function h(e,t){if(e)return;let n=`${t[0].toUpperCase()}${t.slice(1)}`,r=u.get(n);if(![`shift`,`alt`].includes(t)||!r)return;let i=Array.from(r),a=i.indexOf(t);i.forEach((e,t)=>{t>=a&&(o.delete(e),f(e,!1))}),r.clear()}function g(e,t){let n=e.key?.toLowerCase(),r=[e.code?.toLowerCase(),n].filter(Boolean);if(n){n&&(t?o.add(n):o.delete(n));for(let e of r)d.add(e),f(e,t);m(t,e,[...o,...r]),h(t,n),n===`meta`&&!t&&(l.forEach(e=>{o.delete(e),f(e,!1)}),l.clear())}}fS(n,`keydown`,e=>(g(e,!0),a(e)),{passive:i}),fS(n,`keyup`,e=>(g(e,!1),a(e)),{passive:i}),fS(`blur`,p,{passive:i}),fS(`focus`,p,{passive:i});let _=new Proxy(c,{get(e,n,i){if(typeof n!=`string`)return Reflect.get(e,n,i);if(n=n.toLowerCase(),n in r&&(n=r[n]),!(n in c))if(/[+_-]/.test(n)){let e=n.split(/[+_-]/g).map(e=>e.trim());c[n]=J(()=>e.map(e=>K(_[e])).every(Boolean))}else c[n]=G(!1);let a=Reflect.get(e,n,i);return t?K(a):a}});return _}function GS(e){let t=G(),n=()=>{t.value&&URL.revokeObjectURL(t.value),t.value=void 0};return qi(()=>K(e),e=>{n(),e&&(t.value=URL.createObjectURL(e))},{immediate:!0}),wx(n),xr(t)}function KS(e=IS()){let t=G(),n=()=>{let n=dS(e);n&&(t.value=n.parentElement)};return nS(n),qi(()=>K(e),n),t}function qS(e=`history`,t={}){let{initialValue:n={},removeNullishValues:r=!0,removeFalsyValues:i=!1,write:a=!0,writeMode:o=`replace`,window:s=cS,stringify:c=e=>e.toString()}=t;if(!s)return vr(n);let l=vr({});function u(){if(e===`history`)return s.location.search||``;if(e===`hash`){let e=s.location.hash||``,t=e.indexOf(`?`);return t>0?e.slice(t):``}else return(s.location.hash||``).replace(/^#/,``)}function d(t){let n=c(t);if(e===`history`)return`${n?`?${n}`:``}${s.location.hash||``}`;if(e===`hash-params`)return`${s.location.search||``}${n?`#${n}`:``}`;let r=s.location.hash||`#`,i=r.indexOf(`?`);return i>0?`${s.location.search||``}${r.slice(0,i)}${n?`?${n}`:``}`:`${s.location.search||``}${r}${n?`?${n}`:``}`}function f(){return new URLSearchParams(u())}function p(e){let t=new Set(Object.keys(l));for(let n of e.keys()){let r=e.getAll(n);l[n]=r.length>1?r:e.get(n)||``,t.delete(n)}Array.from(t).forEach(e=>delete l[e])}let{pause:m,resume:h}=eS(l,()=>{let e=new URLSearchParams(``);Object.keys(l).forEach(t=>{let n=l[t];Array.isArray(n)?n.forEach(n=>e.append(t,n)):r&&n==null||i&&!n?e.delete(t):e.set(t,n)}),g(e,!1)},{deep:!0});function g(e,t,n=!0){m(),t&&p(e),o===`replace`?s.history.replaceState(s.history.state,s.document.title,s.location.pathname+d(e)):n&&s.history.pushState(s.history.state,s.document.title,s.location.pathname+d(e)),vi(()=>h())}function _(){a&&g(f(),!0,!1)}let v={passive:!0};fS(s,`popstate`,_,v),e!==`history`&&fS(s,`hashchange`,_,v);let y=f();return y.keys().next().value?p(y):Object.assign(l,n),l}function JS(e,t,n,r={}){var i,a;let{clone:o=!1,passive:s=!1,eventName:c,deep:l=!1,defaultValue:u,shouldEmit:d}=r,f=cl(),p=n||f?.emit||(f==null||(i=f.$emit)==null?void 0:i.bind(f))||(f==null||(a=f.proxy)==null||(a=a.$emit)==null?void 0:a.bind(f?.proxy)),m=c;t||=`modelValue`,m||=`update:${t.toString()}`;let h=e=>o?typeof o==`function`?o(e):ES(e):e,g=()=>Ax(e[t])?h(e[t]):u,_=e=>{d?d(e)&&p(m,e):p(m,e)};if(s){let n=Ar(g()),r=!1;return qi(()=>e[t],e=>{r||(r=!0,n.value=h(e),vi(()=>r=!1))}),qi(n,n=>{!r&&(n!==e[t]||l)&&_(n)},{deep:l}),n}else return J({get(){return g()},set(e){_(e)}})}function YS(e={}){let{window:t=cS,initialWidth:n=1/0,initialHeight:r=1/0,listenOrientation:i=!0,includeScrollbar:a=!0,type:o=`inner`}=e,s=G(n),c=G(r),l=()=>{if(t)if(o===`outer`)s.value=t.outerWidth,c.value=t.outerHeight;else if(o===`visual`&&t.visualViewport){let{width:e,height:n,scale:r}=t.visualViewport;s.value=Math.round(e*r),c.value=Math.round(n*r)}else a?(s.value=t.innerWidth,c.value=t.innerHeight):(s.value=t.document.documentElement.clientWidth,c.value=t.document.documentElement.clientHeight)};l(),nS(l);let u={passive:!0};return fS(`resize`,l,u),t&&o===`visual`&&t.visualViewport&&fS(t.visualViewport,`resize`,l,u),i&&qi(SS(`(orientation: portrait)`),()=>l()),{width:s,height:c}}var XS=3e3,ZS=Ar([]),QS=0,$S=!1;function eC(e,t=`default`){ZS.value.push({id:++QS,message:e,variant:t})}function tC(e){ZS.value=ZS.value.filter(t=>t.id!==e)}function nC(){$S||($S=!0,fS(window,`error`,e=>{eC(e.message||`An unexpected error occurred`,`error`)}),fS(window,`unhandledrejection`,e=>{eC((e.reason instanceof Error?e.reason.message:String(e.reason))||`An unexpected error occurred`,`error`)}))}var rC={show:eC,remove:tC,toasts:ZS,setupGlobalErrorHandler:nC,TOAST_DURATION:XS};function iC(e){let t=e??new h,n=yr({...dy(t.getPages()[0].id),showUI:!0,showRulers:!0,showRemoteCursors:!0,activeRibbonTab:`panels`,panelMode:`design`,actionToast:null,mobileDrawerSnap:`closed`,clipboardHtml:``,autosaveEnabled:!1,cursorCanvasX:null,cursorCanvasY:null,nodeEditState:null}),r=fy({graph:t,state:n,loadFont:Sx,skipInitialGraphSetup:!!e}),i=new tx(hx);e&&r.subscribeToGraph();let o=J(()=>(n.sceneVersion,r.getSelectedNodes())),s=J(()=>o.value.length===1?o.value[0]:void 0),c=J(()=>(n.sceneVersion,r.getLayerTree())),l=null,u=null,d=null,f=0,p=0,m=null;Fm();function g(e,t,n){let r=new Blob([e.buffer],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,a.style.display=`none`,document.body.appendChild(a),a.click(),setTimeout(()=>{document.body.removeChild(a),URL.revokeObjectURL(i)},100)}let _=Qx(async()=>{if(n.sceneVersion!==f&&n.autosaveEnabled)try{await Ee((u?.split(`/`).pop()??``).toLowerCase().endsWith(`.pen`)?Ce():await Se())}catch(e){console.warn(`Autosave failed:`,e)}},3e3);qi(()=>n.sceneVersion,e=>{e!==f&&n.autosaveEnabled&&(!l&&!u||_())});let v=0;function y(e){let t=r.renderer;if(t){for(let n of e)t.flashNode(n);v||T()}}function b(e){r.renderer&&(r.renderer.aiMarkActive(e),v||T())}function x(e){r.renderer&&(r.renderer.aiMarkDone(e),v||T())}function S(e){r.renderer&&(r.renderer.aiFlashDone(e),v||T())}function C(){r.renderer?.aiClearAll()}function T(){if(!r.renderer?.hasActiveFlashes){v=0;return}n.renderVersion++,v=requestAnimationFrame(T)}function E(e){n.penState&&e!==`PEN`&&e!==`HAND`&&r.penCommit(!1),n.activeTool=e}function D(e){let i=t.getNode(e);if(i?.type!==`VECTOR`||!i.vectorNetwork)return;let a=i.vectorNetwork,o=a.vertices.map(e=>({...e,x:e.x+i.x,y:e.y+i.y}));n.penState={vertices:o,segments:a.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),dragTangent:null,oppositeDragTangent:null,closingToFirst:!1,pendingClose:!1,resumingNodeId:e,resumedFills:[...i.fills],resumedStrokes:[...i.strokes]},t.deleteNode(e),n.selectedIds=new Set,n.activeTool=`PEN`,r.requestRender()}function O(e,t){let n=t,r=new Set([t]);for(;;){let t=!1;for(let i of e){let e=-1;if(i.start===n&&!r.has(i.end)?e=i.end:i.end===n&&!r.has(i.start)&&(e=i.start),e!==-1){r.add(e),n=e,t=!0;break}}if(!t)break}return n}function ee(e,t,n){let r=[],i=[],a=new Set,o=n;for(r.push(e[o]),a.add(o);;){let n=!1;for(let s of t){let t=-1,c=!1;if(s.start===o&&!a.has(s.end)?(t=s.end,c=!0):s.end===o&&!a.has(s.start)&&(t=s.start,c=!1),t===-1)continue;let l=r.length-1;r.push(e[t]);let u=r.length-1;i.push({start:l,end:u,tangentStart:c?{...s.tangentStart}:{...s.tangentEnd},tangentEnd:c?{...s.tangentEnd}:{...s.tangentStart}}),a.add(t),o=t,n=!0;break}if(!n)break}return{orderedVertices:r,orderedSegments:i}}function k(e,i){let a=t.getNode(e);if(a?.type!==`VECTOR`||!a.vectorNetwork)return;let o=a.vectorNetwork,s=o.vertices.map(e=>({...e,x:e.x+a.x,y:e.y+a.y})),c=o.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),{orderedVertices:l,orderedSegments:u}=ee(s,c,O(c,i));n.penState={vertices:l,segments:u,dragTangent:null,oppositeDragTangent:null,closingToFirst:!1,pendingClose:!1,resumingNodeId:e,resumedFills:[...a.fills],resumedStrokes:[...a.strokes]},t.deleteNode(e),n.selectedIds=new Set,n.activeTool=`PEN`,r.requestRender()}function A(){return n.nodeEditState}function j(e,t){e.vertices=t.vertices.map(e=>({...e})),e.segments=t.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),e.regions=t.regions.map(e=>({windingRule:e.windingRule,loops:e.loops.map(e=>[...e])}))}function M(e){return{vertices:e.vertices.map(e=>({...e})),segments:e.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:e.regions.map(e=>({windingRule:e.windingRule,loops:e.loops.map(e=>[...e])}))}}function te(e){let n=t.getNode(e.nodeId);if(n?.type!==`VECTOR`)return;let i=M(e),a=Ud(i),o={vertices:i.vertices.map(e=>({...e,x:e.x-a.x,y:e.y-a.y})),segments:i.segments,regions:i.regions};t.updateNode(n.id,{x:a.x,y:a.y,width:a.width,height:a.height,vectorNetwork:o}),r.requestRender()}function ne(e){let i=t.getNode(e);if(i?.type!==`VECTOR`||!i.vectorNetwork)return;let o=i.vectorNetwork.vertices.map(e=>({...e,x:e.x+i.x,y:e.y+i.y}));n.nodeEditState={nodeId:e,origNetwork:a(i.vectorNetwork),origBounds:{x:i.x,y:i.y,width:i.width,height:i.height},vertices:o,segments:i.vectorNetwork.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:i.vectorNetwork.regions.map(e=>({windingRule:e.windingRule,loops:e.loops.map(e=>[...e])})),selectedVertexIndices:new Set,draggedHandleInfo:null,selectedHandles:new Set,hoveredHandleInfo:null},n.selectedIds=new Set([e]),r.requestRender()}function re(e){let i=A();if(i){if(t.getNode(i.nodeId)?.type!==`VECTOR`){n.nodeEditState=null,r.requestRender();return}e?te(i):(t.updateNode(i.nodeId,{x:i.origBounds.x,y:i.origBounds.y,width:i.origBounds.width,height:i.origBounds.height,vectorNetwork:a(i.origNetwork)}),r.requestRender()),n.nodeEditState=null}}function ie(e,t){let n=A();if(n){if(t){let t=new Set(n.selectedVertexIndices);t.has(e)?t.delete(e):t.add(e),n.selectedVertexIndices=t}else n.selectedVertexIndices=new Set([e]);r.requestRepaint()}}function ae(e,t,n){return Math.hypot(e.x,e.y)>1e-6?e:{x:t.x-n.x,y:t.y-n.y}}function oe(e,t,n,r){let i=t[0],a=Math.hypot(n.x,n.y);if(a<=1e-6)return i;let o={x:n.x/a,y:n.y/a},s=1/0;for(let n of t){let t=e.segments[n.segmentIndex],a=e.vertices[r],c=e.vertices[n.neighborIndex],l=ae(t[n.tangentField],c,a),u=Math.hypot(l.x,l.y);if(u<1e-6)continue;let d={x:l.x/u,y:l.y/u},f=o.x*d.x+o.y*d.y;f<s&&(s=f,i=n)}return i}function P(e,t,n,r,i,a,o,s){let c=r.filter(e=>!(e.segmentIndex===n.segmentIndex&&e.tangentField===n.tangentField));if(c.length===0)return null;let l=e.vertices[n.neighborIndex],u=oe(e,c,ae(i[a],l,s),o),d=e.segments[u.segmentIndex],f=e.vertices[u.neighborIndex],p=ae(d[u.tangentField],f,s),m=Math.hypot(p.x,p.y);if(m<=1e-6)return null;let h={x:-p.x/m,y:-p.y/m},g=Math.max(0,t.x*h.x+t.y*h.y);return s.handleMirroring=`ANGLE`,{x:h.x*g,y:h.y*g}}function se(e,t,n,i){let a=A();if(!a)return;let o=a.segments[e],s=i?.breakMirroring??!1,c=i?.continuous??!1,l=i?.lockDirection??!1,u=t===`tangentStart`?o.start:o.end,d=a.vertices[u],f=M(a),p=af(f,u),m=p.find(n=>n.segmentIndex===e&&n.tangentField===t),h={x:n.x,y:n.y};c&&m&&(h=P(a,n,m,p,o,t,u,d)??h),o[t]=h;let g=d.handleMirroring??`NONE`;if(l&&g===`NONE`){o[t]={x:n.x,y:n.y},r.requestRepaint();return}if(s){d.handleMirroring=`NONE`,r.requestRepaint();return}if(g===`NONE`){r.requestRepaint();return}let _=rf(f,u,e);if(!_){r.requestRepaint();return}let v=a.segments[_.segmentIndex],y=v[_.tangentField],b=g===`ANGLE`?Math.hypot(y.x,y.y):void 0,x=nf(h,g,b);x&&(v[_.tangentField]=x),r.requestRepaint()}function ce(e,t,n,i,a,o){let s=A();if(!s||a==null||o==null)return;let c=af(M(s),e);if(c.length===0)return;let l=c.filter(e=>e.segmentIndex===a&&e.tangentField===o);if(l.length===0)return;let u={x:t,y:n},d=i?{x:t,y:n}:{x:-t,y:-n},f=l[0];s.segments[f.segmentIndex][f.tangentField]=u;for(let e=1;e<l.length;e++){let t=l[e];s.segments[t.segmentIndex][t.tangentField]=u}if(!i)for(let e of c)l.includes(e)||(s.segments[e.segmentIndex][e.tangentField]=d);s.vertices[e].handleMirroring=i?`NONE`:`ANGLE_AND_LENGTH`,r.requestRepaint()}function le(e){let t=A();if(!t)return;let n=af(M(t),e);for(let e of n)t.segments[e.segmentIndex][e.tangentField]={x:0,y:0};t.vertices[e].handleMirroring=`NONE`,r.requestRepaint()}function ue(e,t){let n=A();if(!n||e===t||e<0||t<0||e>=n.vertices.length||t>=n.vertices.length)return;let i=e,a=t,o=e=>e===i?a:e>i?e-1:e;j(n,{vertices:n.vertices.filter((e,t)=>t!==i),segments:n.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd},start:o(e.start),end:o(e.end)})).filter(e=>e.start!==e.end),regions:[]}),n.selectedVertexIndices=new Set([o(a)]),n.selectedHandles=new Set,r.requestRender()}function fe(e,t){let i=A();if(!i)return;let a=M(i),o=Kd(e,t,a,8/n.zoom);if(!o)return;let s=qd(a,o.segmentIndex,o.t);j(i,s.network),i.selectedVertexIndices=new Set([s.newVertexIndex]),i.selectedHandles=new Set,r.requestRender()}function pe(e){let t=A();if(!t)return;let n=Zd(M(t),e);n&&(j(t,n),t.selectedVertexIndices=new Set,t.selectedHandles=new Set,r.requestRender())}function me(e,t){let n=A();if(!n||n.selectedVertexIndices.size<2)return;let i=[...n.selectedVertexIndices],a=e===`horizontal`?`x`:`y`,o=1/0,s=-1/0;for(let e of i){let t=n.vertices[e][a];t<o&&(o=t),t>s&&(s=t)}let c=(o+s)/2;t===`min`?c=o:t===`max`&&(c=s);for(let e of i)n.vertices[e]={...n.vertices[e],[a]:c};r.requestRepaint()}function he(){let e=A();if(!e)return;let t=M(e);for(let n of e.selectedHandles){let[e,r]=n.split(`:`),i=Number(e),a=t.segments[i];r===`tangentStart`?a.tangentStart={x:0,y:0}:a.tangentEnd={x:0,y:0}}let n=[...e.selectedVertexIndices].sort((e,t)=>t-e);for(let e of n){let n=Qd(t,e);if(!n)break;t=n}j(e,t),e.selectedVertexIndices=new Set,e.selectedHandles=new Set,r.requestRender()}function ge(){let e=A();if(!e||e.selectedVertexIndices.size===0)return;let[t]=e.selectedVertexIndices;j(e,$d(M(e),t)),e.selectedHandles=new Set,e.selectedVertexIndices=new Set([t]),r.requestRender()}function _e(){return new Promise(e=>requestAnimationFrame(()=>e()))}function ve(e,t,r,i){ke(),l=r??null,u=i??null,d=e,f=n.sceneVersion,(l||u)&&Ae()}function ye(){ke(),_.cancel?.()}async function be(e,t,i){try{n.loading=!0,await _e();let a=await ub(e);await _e(),r.replaceGraph(a),r.undo.clear(),n.documentName=e.name.replace(/\.fig$/i,``),ve(e.name,`fig`,t,i),n.selectedIds=new Set;let o=r.graph.getPages()[0]?.id??r.graph.rootId;await r.switchPage(o),r.requestRender()}catch(e){console.error(`Failed to open .fig file:`,e),rC.show(`Failed to open file: ${e instanceof Error?e.message:String(e)}`,`error`)}finally{n.loading=!1}}async function xe(e,t,i){try{n.loading=!0,await _e();let a=await Ub(e);await _e(),r.replaceGraph(a),r.undo.clear(),n.documentName=e.name.replace(/\.pen$/i,``),ve(e.name,`pen`,t,i),n.selectedIds=new Set;let o=r.graph.getPages()[0]?.id??r.graph.rootId;await r.switchPage(o),r.requestRender()}catch(e){console.error(`Failed to open .pen file:`,e),rC.show(`Failed to open file: ${e instanceof Error?e.message:String(e)}`,`error`)}finally{n.loading=!1}}function Se(){return yy(r.graph,void 0,r.renderer??void 0,n.currentPageId)}function Ce(){let e=ex(r.graph,n.currentPageId);return new TextEncoder().encode(e)}async function we(){console.log(`[open-pencil] saveFigFile called, filePath:`,u,`fileHandle:`,!!l);let e=de&&new URLSearchParams(window.location.search).has(`embed`);if(console.log(`[open-pencil] saveFigFile isAIIDE:`,e),e&&u){console.log(`[open-pencil] Saving to existing path:`,u);let e,t=u.split(`/`).pop()?.toLowerCase()??``;try{t.endsWith(`.pen`)?(console.log(`[open-pencil] Step 1: Building pen file...`),e=Ce(),console.log(`[open-pencil] Step 1 complete: data size:`,e.length)):(console.log(`[open-pencil] Step 1: Building fig file...`),e=await Se(),console.log(`[open-pencil] Step 1 complete: data size:`,e.length))}catch(e){throw console.error(`[open-pencil] Step 1 FAILED:`,e),e}try{console.log(`[open-pencil] Step 2: Writing file...`),await Ee(e),console.log(`[open-pencil] Step 2 complete: file written`)}catch(e){throw console.error(`[open-pencil] Step 2 FAILED (writeFile):`,e),e}return}if(e){console.log(`[open-pencil] No existing path, calling saveFigFileAs for pen format`);let e=String(n.documentName||`Untitled`)+`.pen`;try{console.log(`[open-pencil] Sending DESIGN_SAVE_FILE_DIALOG message for pen format...`);let t=`DESIGN_SAVE_FILE_DIALOG:`+e;window.webkit?.messageHandlers?.scriptMessageHandler?(window.webkit.messageHandlers.scriptMessageHandler.postMessage(t),console.log(`[open-pencil] DESIGN_SAVE_FILE_DIALOG sent via webkit.messageHandlers`)):(window.parent.postMessage({type:`DESIGN_SAVE_FILE_DIALOG`,filename:e},`*`),console.log(`[open-pencil] DESIGN_SAVE_FILE_DIALOG sent via postMessage`))}catch(e){throw console.error(`[open-pencil] Failed to send save dialog request:`,e),e}console.log(`[open-pencil] Waiting for file path from C++...`);let t=await new Promise((e,t)=>{let n=setTimeout(()=>{console.error(`[open-pencil] Save dialog timeout`),t(Error(`Save dialog timeout`))},3e4),r=t=>{console.log(`[open-pencil] Received message:`,t.data?.type),t.data?.type===`DESIGN_FILE_PATH_SELECTED`&&(console.log(`[open-pencil] File path received:`,t.data.filePath),clearTimeout(n),window.removeEventListener(`message`,r),e(t.data.filePath||``))};window.addEventListener(`message`,r)});if(console.log(`[open-pencil] Selected path:`,t),!t){console.log(`[open-pencil] Save cancelled or no path returned`);return}u=String(t),l=null,n.documentName=u.split(`/`).pop()?.replace(/\.pen$/i,``)??`Untitled`,console.log(`[open-pencil] Building pen file data...`);let r=Ce();console.log(`[open-pencil] Saving file to:`,u,`data size:`,r.length),await Ee(r),Ae();return}if(u||l)await Ee((u?.split(`/`).pop()??``).toLowerCase().endsWith(`.pen`)?Ce():await Se());else if(d){let e=d.toLowerCase().endsWith(`.pen`)?Ce():await Se();g(new Uint8Array(e),d,`application/octet-stream`)}else await Te()}async function Te(){console.log(`[open-pencil] saveFigFileAs called`);let e=de&&new URLSearchParams(window.location.search).has(`embed`);if(console.log(`[open-pencil] isAIIDE:`,e,`URL:`,window.location.search),e){console.log(`[open-pencil] Using AI-IDE save flow`);let e=String(n.documentName||`Untitled`)+`.fig`;try{console.log(`[open-pencil] Sending DESIGN_SAVE_FILE_DIALOG message...`);let t=`DESIGN_SAVE_FILE_DIALOG:`+e;window.webkit?.messageHandlers?.scriptMessageHandler?(window.webkit.messageHandlers.scriptMessageHandler.postMessage(t),console.log(`[open-pencil] DESIGN_SAVE_FILE_DIALOG sent via webkit.messageHandlers`)):(window.parent.postMessage({type:`DESIGN_SAVE_FILE_DIALOG`,filename:e},`*`),console.log(`[open-pencil] DESIGN_SAVE_FILE_DIALOG sent via postMessage`))}catch(e){throw console.error(`[open-pencil] Failed to send save dialog request:`,e),e}console.log(`[open-pencil] Waiting for file path from C++...`);let t=await new Promise((e,t)=>{let n=setTimeout(()=>{console.error(`[open-pencil] Save dialog timeout`),t(Error(`Save dialog timeout`))},3e4),r=t=>{console.log(`[open-pencil] Received message:`,t.data?.type),t.data?.type===`DESIGN_FILE_PATH_SELECTED`&&(console.log(`[open-pencil] File path received:`,t.data.filePath),clearTimeout(n),window.removeEventListener(`message`,r),e(t.data.filePath||``))};window.addEventListener(`message`,r)});if(console.log(`[open-pencil] Selected path:`,t),!t){console.log(`[open-pencil] Save cancelled or no path returned`);return}u=String(t),l=null;let r=u.toLowerCase().endsWith(`.pen`);n.documentName=u.split(`/`).pop()?.replace(/\.[^.]+$/i,``)??`Untitled`,await Ee(r?Ce():await Se()),Ae();return}if(N){let{save:e}=await Pe(async()=>{let{save:e}=await import(`./dist-js-CaRtY6X6.js`);return{save:e}},__vite__mapDeps([22,13])),t=await e({defaultPath:`Untitled.fig`,filters:[{name:`Figma file`,extensions:[`fig`]},{name:`Pencil file`,extensions:[`pen`]}]});if(!t)return;u=t,l=null;let r=t.toLowerCase().endsWith(`.pen`);n.documentName=t.split(`/`).pop()?.replace(/\.[^.]+$/i,``)??`Untitled`,await Ee(r?Ce():await Se()),Ae();return}let t=prompt(`Save as:`,d??`Untitled.fig`);if(!t)return;d=t;let r=t.toLowerCase().endsWith(`.pen`);n.documentName=t.replace(/\.[^.]+$/i,``);let i=r?Ce():await Se();g(new Uint8Array(i),t,`application/octet-stream`)}async function Ee(e){if(console.log(`[open-pencil] writeFile called, filePath:`,u,`fileHandle:`,!!l),p=Date.now(),u&&N){let{writeFile:t}=await Pe(async()=>{let{writeFile:e}=await import(`./dist-js-5WpSpE_m.js`);return{writeFile:e}},__vite__mapDeps([23,13]));await t(u,e),f=n.sceneVersion;return}let t=de&&new URLSearchParams(window.location.search).has(`embed`);if(console.log(`[open-pencil] writeFile isAIIDE:`,t,`filePath:`,u),t&&u){console.log(`[open-pencil] writeFile Step A: Converting to base64, data size:`,e.length);let t;try{let n=Array.from(new Uint8Array(e)).map(e=>String.fromCharCode(e)).join(``);t=btoa(n),console.log(`[open-pencil] writeFile Step A complete: base64 length:`,t.length)}catch(e){throw console.error(`[open-pencil] writeFile Step A FAILED (base64 conversion):`,e),e}let r=String(u),i=`DESIGN_SAVE_FILE_DIRECT:`+r+`:`+t;try{window.webkit?.messageHandlers?.scriptMessageHandler?(console.log(`[open-pencil] writeFile Step B: Using webkit.messageHandlers, message length:`,i.length),window.webkit.messageHandlers.scriptMessageHandler.postMessage(i),console.log(`[open-pencil] writeFile Step B complete: message sent`),f=n.sceneVersion):(console.log(`[open-pencil] writeFile Step B: webkit.messageHandlers not available, using postMessage`),window.parent.postMessage({type:`DESIGN_SAVE_FILE_DATA`,filePath:r,data:t},`*`),console.log(`[open-pencil] writeFile Step B complete: postMessage sent`),f=n.sceneVersion)}catch(e){throw console.error(`[open-pencil] writeFile Step B FAILED (send to native):`,e),e}return}if(l){let t=await l.createWritable();await t.write(new Uint8Array(e)),await t.close(),f=n.sceneVersion}}let De=1e3;async function Oe(){let e={panX:n.panX,panY:n.panY,zoom:n.zoom},t=n.currentPageId;if(u&&N){let{readFile:e}=await Pe(async()=>{let{readFile:e}=await import(`./dist-js-5WpSpE_m.js`);return{readFile:e}},__vite__mapDeps([23,13])),t=await e(u),n=new Blob([t]),i=u.split(`/`).pop()??`Untitled.fig`,a=new File([n],i),o;o=i.toLowerCase().endsWith(`.pen`)?await Ub(a):await ub(a),r.replaceGraph(o)}else if(l){let e=await l.getFile(),t;t=e.name.toLowerCase().endsWith(`.pen`)?await Ub(e):await ub(e),r.replaceGraph(t)}else return;r.undo.clear(),f=n.sceneVersion,n.selectedIds=new Set,r.graph.getNode(t)?n.currentPageId=t:n.currentPageId=r.graph.getPages()[0]?.id??r.graph.rootId,n.panX=e.panX,n.panY=e.panY,n.zoom=e.zoom,r.requestRender()}function ke(){m&&=(m(),null)}async function Ae(){if(ke(),u&&N){let{watch:e}=await Pe(async()=>{let{watch:e}=await import(`./dist-js-5WpSpE_m.js`);return{watch:e}},__vite__mapDeps([23,13])),t=await e(u,e=>{typeof e.type!=`object`||!(`modify`in e.type)||Date.now()-p<De||Oe()},{delayMs:500});m=()=>t()}else if(l){let e=(await l.getFile()).lastModified,t=setInterval(async()=>{if(!l){clearInterval(t);return}try{let t=await l.getFile();if(t.lastModified>e){if(e=t.lastModified,Date.now()-p<De)return;Oe()}}catch{clearInterval(t)}},2e3);m=()=>clearInterval(t)}}async function je(e,t,i){let a=r.renderer;if(!a)return null;let o=e.length>0?e:r.graph.getChildren(n.currentPageId).map(e=>e.id);return o.length===0?null:w(a.ck,a,r.graph,n.currentPageId,o,{scale:t,format:i})}function Me(e){return e.scope===`node`?r.graph.getNode(e.nodeId)?.name??`Export`:e.scope===`selection`&&e.nodeIds.length===1?r.graph.getNode(e.nodeIds[0])?.name??`Export`:e.scope===`page`?r.graph.getNode(e.pageId)?.name??`Page`:`Export`}function Ne(){let e=[...n.selectedIds];return e.length>0?{scope:`selection`,nodeIds:e}:{scope:`page`,pageId:n.currentPageId}}function Fe(){return i.listExportFormats(n.selectedIds.size>0?`selection`:`page`)}async function Ie(e,t,n){let a=i.getFormat(t);if(!a)throw Error(`Unknown export format: ${t}`);let o;t===`png`||t===`jpg`||t===`webp`?o={format:t.toUpperCase(),scale:n?.scale??1,quality:n?.quality}:t===`jsx`&&(o={format:n?.jsxFormat??`openpencil`});let s=await i.exportContent(t,{graph:r.graph,target:e},o,r.renderer?{canvasKit:r.renderer.ck,renderer:r.renderer}:void 0),c=Me(e),l=t===`png`||t===`jpg`||t===`webp`?`${c}@${n?.scale??1}x.${s.extension}`:`${c}.${s.extension}`;await Re(typeof s.data==`string`?new TextEncoder().encode(s.data):new Uint8Array(s.data),l,a.label,`.${s.extension}`,s.mimeType)}async function Le(e,t){await Ie(Ne(),t,{scale:e})}async function Re(e,t,n,r,i){if(de&&new URLSearchParams(window.location.search).has(`embed`)){let n=Array.from(new Uint8Array(e)).map(e=>String.fromCharCode(e)).join(``),r=btoa(n),i=`DESIGN_SAVE_FILE_DIALOG:`+t;window.webkit?.messageHandlers?.scriptMessageHandler?window.webkit.messageHandlers.scriptMessageHandler.postMessage(i):window.parent.postMessage({type:`DESIGN_SAVE_FILE_DIALOG`,filename:t},`*`),await new Promise(e=>{let t=n=>{if(n.data?.type===`DESIGN_FILE_PATH_SELECTED`){window.removeEventListener(`message`,t);let i=n.data.filePath;if(!i){e();return}let a=`DESIGN_SAVE_FILE_DIRECT:`+i+`:`+r;window.webkit?.messageHandlers?.scriptMessageHandler?window.webkit.messageHandlers.scriptMessageHandler.postMessage(a):window.parent.postMessage({type:`DESIGN_SAVE_FILE_DATA`,filePath:i,data:r},`*`),e()}};window.addEventListener(`message`,t),setTimeout(()=>{window.removeEventListener(`message`,t),e()},6e4)});return}if(N){let{save:i}=await Pe(async()=>{let{save:e}=await import(`./dist-js-CaRtY6X6.js`);return{save:e}},__vite__mapDeps([22,13])),a=await i({defaultPath:t,filters:[{name:n,extensions:[r.slice(1)]}]});if(!a)return;let{writeFile:o}=await Pe(async()=>{let{writeFile:e}=await import(`./dist-js-5WpSpE_m.js`);return{writeFile:e}},__vite__mapDeps([23,13]));await o(a,e);return}if(window.showSaveFilePicker)try{let a=await(await window.showSaveFilePicker({suggestedName:t,types:[{description:`${n} file`,accept:{[i]:[r]}}]})).createWritable();await a.write(new Uint8Array(e)),await a.close();return}catch(e){if(e.name===`AbortError`)return}g(e,t,i)}function ze(){let e=new DataTransfer;r.writeCopyData(e),n.clipboardHtml=e.getData(`text/html`)}function Be(){ze(),r.deleteSelected()}function Ve(){n.clipboardHtml&&r.pasteFromHTML(n.clipboardHtml)}function He(){let e=document.querySelector(`[data-test-id="canvas-element"]`);if(e){let t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}return{x:window.innerWidth/2,y:window.innerHeight/2}}function Ue(){r.renderer?.profiler.toggle(),r.requestRepaint()}let We={...r,state:n,selectedNodes:o,selectedNode:s,layerTree:c,flashNodes:y,aiMarkActive:b,aiMarkDone:x,aiFlashDone:S,aiClearAll:C,setTool:E,penResumeOnPath:D,penResumeFromEndpoint:k,enterNodeEditMode:ne,exitNodeEditMode:re,nodeEditSelectVertex:ie,nodeEditSetHandle:se,nodeEditBendHandle:ce,nodeEditZeroVertexHandles:le,nodeEditConnectEndpoints:ue,nodeEditAddVertex:fe,nodeEditRemoveVertex:pe,nodeEditAlignVertices:me,nodeEditDeleteSelected:he,nodeEditBreakAtVertex:ge,openFigFile:be,openPenFile:xe,saveFigFile:we,saveFigFileAs:Te,setDocumentSource:ve,dispose:ye,renderExportImage:je,listSelectionExportFormats:Fe,exportTarget:Ie,exportSelection:Le,mobileCopy:ze,mobileCut:Be,mobilePaste:Ve,viewportScreenCenter:He,toggleProfiler:Ue};return Object.defineProperties(We,{graph:{enumerable:!0,get:()=>r.graph},renderer:{enumerable:!0,get:()=>r.renderer},textEditor:{enumerable:!0,get:()=>r.textEditor}}),We}var aC=G();function oC(e){aC.value=e,Nr(aC)}function sC(){if(!aC.value)throw console.error(`[open-pencil] Editor store not provided`),Error(`Editor store not provided`);return aC.value}var cC=new Proxy({},{get(e,t){try{return Reflect.get(sC(),t)}catch(e){throw console.error(`[open-pencil] Failed to get property from store:`,t,e),e}}});function lC(){return cC}var uC=1;function dC(){return`tab-${uC++}`}var fC=G([]),pC=G(``),mC=J(()=>fC.value.find(e=>e.id===pC.value)),hC=J(()=>fC.value.map(e=>({id:e.id,name:e.store.state.documentName,isActive:e.id===pC.value})));function gC(){let e=fC.value.find(e=>e.id===pC.value);if(!e)throw Error(`No active tab`);return e.store}function _C(e,t){let n=e??iC(t),r={id:dC(),store:n};return fC.value=[...fC.value,r],vC(r),r}function vC(e){pC.value=e.id,oC(e.store),Nr(fC),window.__OPEN_PENCIL_STORE__=e.store}function yC(e){let t=fC.value.find(t=>t.id===e);t&&vC(t)}function bC(e){let t=fC.value.findIndex(t=>t.id===e);if(t===-1)return;let n=fC.value[t],r=pC.value===e;if(fC.value=fC.value.filter(t=>t.id!==e),fC.value.length===0){_C(),n.store.dispose();return}if(r){let e=Math.min(t,fC.value.length-1);vC(fC.value[e])}n.store.dispose()}async function xC(e,t,n){let r=mC.value,i=r?.store.state.documentName===`Untitled`&&!r.store.undo.canUndo,a=e.name.toLowerCase().endsWith(`.pen`),o=a?await Ub(e):await ub(e),s=a?`pen`:`fig`,c=e.name.replace(/\.[^.]+$/i,``),l=iC(o);_C(l),l.undo.clear(),l.state.documentName=c,l.setDocumentSource(e.name,s,t,n),l.state.selectedIds=new Set;let u=l.graph.getPages()[0]?.id??l.graph.rootId;await l.switchPage(u),l.requestRender(),i&&bC(r.id)}function SC(){return fC.value.length}function CC(){return{tabs:hC,activeTabId:pC,createTab:_C,switchTab:yC,closeTab:bC,openFileInNewTab:xC,getActiveStore:gC,tabCount:SC}}export{lx as $,Ot as $i,cl as $n,Qo as $r,Rd as $t,YS as A,Qr as Ai,si as An,Pc as Ar,ih as At,wx as B,Hr as Bi,Io as Bn,jo as Br,gm as Bt,hS as C,Er as Ci,oo as Cn,Eo as Cr,gh as Ct,LS as D,Tr as Di,kc as Dn,Co as Dr,ch as Dt,yS as E,W as Ei,ca as En,wo as Er,dh as Et,Ax as F,yr as Fi,Qc as Fn,bl as Fr,Im as Ft,sS as G,F as Gi,Ea as Gn,Hi as Gr,of as Gt,iS as H,K as Hi,Xc as Hn,Lc as Hr,Am as Ht,Fx as I,xr as Ii,zc as In,Fo as Ir,Fm as It,yx as J,Tt as Ji,Xo as Jn,Uc as Jr,lf as Jt,xx as K,nt as Ki,Ko as Kn,Ll as Kr,cf as Kt,Xx as L,G as Li,ac as Ln,Lo as Lr,hm as Lt,Ex as M,vr as Mi,J as Mn,zi as Mr,Gm as Mt,qx as N,br as Ni,Kc as Nn,Ni as Nr,Wm as Nt,qS as O,Dr as Oi,ii as On,So as Or,oh as Ot,kx as P,Ar as Pi,Bc as Pn,Si as Pr,Um as Pt,mx as Q,Wt as Qi,Fl as Qn,Ui as Qr,Qd as Qt,Zx as R,bn as Ri,is as Rn,ko as Rr,mm as Rt,WS as S,Zr as Si,Oc as Sn,lo as Sr,Ih as St,KS as T,wr as Ti,_c as Tn,To as Tr,uh as Tt,rS as U,Nr as Ui,q as Un,Il as Ur,sf as Ut,Qx as V,zr as Vi,Zc as Vn,xa as Vr,pm as Vt,oS as W,Pr as Wi,ro as Wn,wa as Wr,mf as Wt,cx as X,L as Xi,Go as Xn,Da as Xr,Ud as Xt,hx as Y,I as Yi,Jo as Yn,$o as Yr,$d as Yt,dx as Z,wt as Zi,Yo as Zn,Ts as Zr,Hd as Zt,TS as _,Yt as _a,qr as _i,ya as _n,vi as _r,G_ as _t,gC as a,_t as aa,Wi as ai,Kd as an,Xa as ar,Fb as at,VS as b,tn as bi,ai as bn,xo as br,eg as bt,SC as c,B as ca,as as ci,zd as cn,Qa as cr,ub as ct,rC as d,qt as da,Li as di,Ld as dn,jl as dr,yy as dt,R as ea,ka as ei,af as en,Ta as er,ux as et,cS as f,At as fa,Al as fi,Fd as fn,xl as fr,py as ft,CS as g,Ft as ga,Kr as gi,zl as gn,nl as gr,Kv as gt,dS as h,Vt as ha,on as hi,Bl as hn,rs as hr,Gv as ht,_C as i,it as ia,qi as ii,Wd as in,Vi as ir,ex as it,Tx as j,Ir as ji,Yc as jn,Pi as jr,qm as jt,JS as k,rn as ki,ci as kn,bo as kr,ah as kt,CC as l,ft as la,Ii as li,qd as ln,kl as lr,ib as lt,vS as m,Qt as ma,en as mi,Rl as mn,ns as mr,fy as mt,hC as n,at as na,Ml as ni,Vd as nn,Ol as nr,fx as nt,xC as o,lt as oa,Gi as oi,Zd as on,eo as or,Ub as ot,mS as p,Bt as pa,Fi as pi,Md as pn,Vc as pr,dy as pt,Sx as q,St as qi,qo as qn,zo as qr,yf as qt,bC as r,V as ra,Nl as ri,nf as rn,li as rr,tx as rt,yC as s,Ut as sa,Ki as si,Bd as sn,$a as sr,lb as st,mC as t,z as ta,pa as ti,rf as tn,Jc as tr,px as tt,lC as u,Kt as ua,Zo as ui,Id as un,Bi as ur,Sy as ut,RS as v,Et as va,Rr as vi,ha as vn,co as vr,U_ as vt,GS as w,Cr as wi,jc as wn,vo as wr,mh as wt,HS as x,nn as xi,Pl as xn,yo as xr,Rh as xt,fS as y,jt as ya,yn as yi,Ac as yn,_o as yr,B_ as yt,tS as z,U as zi,ic as zn,Mo as zr,_m as zt};