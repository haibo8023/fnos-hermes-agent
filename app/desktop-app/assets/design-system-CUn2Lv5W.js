import{o as e}from"./rolldown-runtime-Cw2AbfQG.js";import{G as t,K as n,q as r,s as i}from"./vendor-react-DNgbZINb.js";import{s as a}from"./shell-variant-bFgyOM4P.js";import{a as o,i as s,n as c,o as l}from"./page-sidebar-BN53wtlM.js";import"./routes-DXpLx2Cb.js";import{r as u}from"./shell-sheet-Cb6iamEw.js";import{c as d,i as f,l as p,o as m,t as h}from"./page-header-DJoB0egL.js";import{t as g}from"./button-CM-Ejyo3.js";import{t as _}from"./copy-button-AzEu_5_1.js";import"./route-owner-BVxYOLQP.js";import{a as v,c as y,d as b,f as x,i as S,l as C,n as ee,o as w,s as T,u as E}from"./design-system-copy-iTKe4qKG.js";import{t as D}from"./split-button-BLhS8vQu.js";import{$t as O,Bn as k,Hn as A,g as j}from"./en-Bj4_Tnpv.js";import{n as M,t as N}from"./confirm-dialog-B8YmWAsL.js";import{n as P,r as F,t as I}from"./alert-wnda7TNR.js";import{t as L}from"./badge-DCRqMLuR.js";import{t as R}from"./empty-state-BSRUvjd8.js";import{r as z,t as B}from"./error-state-CyveRrKf.js";import{t as V}from"./glyph-spinner-DsYxNgtR.js";import{n as H,t as te}from"./loader-DuWSst-u.js";import{t as U}from"./progress-c_3jkZdn.js";import{n as ne,t as re}from"./skeleton-DGzqOApx.js";import{_ as ie,a as ae,d as oe,f as se,g as ce,h as le,i as ue,l as de,m as fe,n as pe,o as me,p as he,r as ge,t as _e,u as ve}from"./tabs-Bywa8RRt.js";import{c as ye,d as be,n as xe,s as Se,t as Ce}from"./settings-card-DrgkkobZ.js";import{a as we,c as Te,d as Ee,i as De,n as Oe,o as ke,s as Ae,t as je}from"./sheet-DzZWoL9g.js";import{t as Me}from"./codicon-CA7P8vgW.js";import{t as Ne}from"./disclosure-caret-8QHZVdjO.js";import{t as Pe}from"./profile-glyph-CNj0UPbR.js";import{Fn as Fe,Pn as W,Rn as Ie}from"./layout-BGOH1-eI.js";import{n as Le,t as Re}from"./checkbox-CwvUo9Pv.js";import{n as ze,t as Be}from"./field-DbjQ734m.js";import{t as G}from"./input-cdbo9xW5.js";import{t as Ve}from"./sanitized-input-a6bEGmZL.js";import{t as He}from"./search-field-CE6sPCtD.js";import{t as Ue}from"./segmented-control-CSWS8sKO.js";import{a as We,c as Ge,i as Ke,n as qe,r as Je,s as Ye,t as Xe}from"./select-9ny65dsP.js";import{t as Ze}from"./slider-CA_J2BBR.js";import{t as K}from"./switch-DrmDZEgB.js";import{t as Qe}from"./textarea-Czv9cIk9.js";import{a as q,i as $e,n as et,o as tt,r as nt,s as rt,t as it}from"./pagination-ojqLEHqp.js";import{n as at,t as ot}from"./actions-menu-DpZ-ZpeF.js";import{a as st,c as ct,i as lt,l as ut,n as dt,o as ft,s as pt,t as mt}from"./dialog-YFBIC97F.js";import{a as ht,d as gt,h as _t,n as vt,o as yt,r as bt,t as xt,u as St}from"./dropdown-menu-B9gZyX39.js";import{i as Ct,r as wt,t as Tt}from"./popover-KvIW4FtR.js";import{r as Et}from"./tooltip-DlXOzfm_.js";import{t as Dt}from"./fade-text-DkpYbrj7.js";import{t as Ot}from"./highlight-matches-CNMBip4U.js";import{n as kt,r as At,t as jt}from"./kbd-uwvEEkSV.js";import{t as Mt}from"./path-text-vm6iJqQl.js";import{o as Nt}from"./shell-presentation-Dty8HAWi.js";import{a as Pt,c as Ft,r as It,t as Lt}from"./first-time-copy-Df6_fRIq.js";import{l as Rt}from"./context-C7az1_RH.js";import{t as zt}from"./preload-helper-DUTjbZNf.js";import{i as Bt}from"./use-media-query-8oe3uMUP.js";var J=n(),Y=e(r(),1),Vt=`:root[data-shell='portal']`,Ht={[Vt]:`base`,":root.dark[data-shell='portal']":`dark`,[`${Vt}:not(.dark)`]:`light`},X=e=>e.replace(/\s+/g,` `).trim();function Ut(e,t){let n=e[t],r=t+1;for(;r<e.length&&e[r]!==n;)r+=e[r]===`\\`?2:1;return r+1}function Wt(e){let t={prelude:``,decls:[],children:[]},n=[t],r=``,i=``,a=0,o=0,s=()=>{let e=r.trim();r=``;let t=e.indexOf(`:`);t>0&&!e.startsWith(`@`)&&n.at(-1).decls.push({prop:e.slice(0,t).trim(),value:X(e.slice(t+1)),note:i}),i=``};for(;o<e.length;){let t=e[o];if(e.startsWith(`/*`,o)){let t=e.indexOf(`*/`,o+2),n=t<0?e.length:t;r.trim()||(i=X(e.slice(o+2,n))),o=n+2}else if(t===`"`||t===`'`){let t=Ut(e,o);r+=e.slice(o,t),o=t}else{if(o+=1,t===`(`||t===`)`)a=Math.max(0,a+(t===`(`?1:-1));else if(a===0&&t===`{`){let e={prelude:X(r),decls:[],children:[]};n.at(-1).children.push(e),n.push(e),r=``,i=``;continue}else if(a===0&&t===`;`){s();continue}else if(a===0&&t===`}`){s(),n.length>1&&n.pop();continue}r+=t}}return t}function Gt(e){return e.startsWith(Vt)?e.slice(26).trim():e}function Kt(e){return e.filter(e=>e.prop.startsWith(`--`))}function qt(e){let t=new Map,n=e=>{let n=t.get(e.prop)??{name:e.prop,note:``,values:{},overrides:[]};return n.note||=e.note,t.set(e.prop,n),n},r=(e,t)=>{for(let r of Kt(e))n(r).overrides.push({condition:t,value:r.value})};for(let t of Wt(e).children){let e=Ht[t.prelude];if(e)for(let r of Kt(t.decls))n(r).values[e]=r.value;else if(t.prelude.startsWith(`@`)){for(let e of Kt(t.decls))n(e).values.base=e.value;for(let e of t.children){let n=Ht[e.prelude],i=n===`base`?``:n?` (${n})`:` ${Gt(e.prelude)}`;r(e.decls,`${t.prelude}${i}`)}}else r(t.decls,Gt(t.prelude))}return[...t.values()]}function Jt(e){return[...e.matchAll(/@import\s+['"]\.\/([\w-]+)\.css['"]/g)].map(e=>e[1])}function Yt(e){let t=Jt(e.index??``),n=Object.keys(e).filter(e=>e!==`index`&&!t.includes(e)).sort();return[...t,...n].filter(t=>e[t]!==void 0).map(t=>({file:t,about:Xt(e[t]),tokens:qt(e[t])}))}function Xt(e){let t=/^\s*\/\*([\s\S]*?)\*\//.exec(e);return t?X(t[1]):``}function Zt(e,t,n){let r=t.trim();return/^-?\d*\.?\d+m?s$/.test(r)?`duration`:/^(cubic-bezier|steps)\(|^ease|^linear/.test(r)?`easing`:/-layer-/.test(e)&&/^-?\d+$/.test(r)?`layer`:/-font-/.test(e)&&!/size|line|weight/.test(e)?`font`:/shadow/.test(e)&&n(`box-shadow`,r)?`shadow`:/radius/.test(e)&&n(`border-radius`,r)&&!/^\d*\.?\d+$/.test(r)?`radius`:/tracking|letter-spacing/.test(e)&&n(`letter-spacing`,r)?`tracking`:(/-type-.*-size$/.test(e)||/^--text-ds-[\w-]+$/.test(e))&&!/--/.test(e.slice(2))?n(`font-size`,r)?`type-size`:`value`:n(`color`,r)?`color`:n(`width`,r)?`length`:`value`}function Qt(e){let t=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(e),n=/^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(e),r=t?t.slice(1,4).map(Number):n?n.slice(1,4).map(e=>Number(e)*255):null;if(!r)return e;let i=(t??n)[4],a=i===void 0?1:i.endsWith(`%`)?parseFloat(i)/100:Number(i),o=e=>Math.round(Math.min(255,Math.max(0,e))).toString(16).padStart(2,`0`);return`#${r.map(o).join(``)}${a<1?o(a*255):``}`}var $t=[`actions`,`inputs`,`overlays`,`feedback`,`layout`,`text`,`icons`],Z=()=>(...e)=>e,Q=e(t(),1),en=Z()(`default`,`secondary`,`outline`,`ghost`,`chip`,`floating`,`destructive`,`destructiveOutline`,`link`,`text`,`textStrong`,`grip`),tn=Z()(`xs`,`sm`,`default`,`lg`,`touch`,`inline`,`micro`),nn=Z()(`icon-xs`,`icon-compact`,`icon-sm`,`icon`,`icon-lg`,`icon-titlebar`),rn=[{id:`commit`,label:`Commit`},{id:`commit-push`,label:`Commit & push`}];function an(){let e=(0,J.c)(2),[t,n]=(0,Y.useState)(rn[0].id),r;return e[0]===t?r=e[1]:(r=(0,Q.jsx)(D,{actions:rn,onTrigger:on,onValueChange:n,value:t}),e[0]=t,e[1]=r),r}function on(){}function sn(){let e=(0,J.c)(4),[t,n]=(0,Y.useState)(!1),r,i;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=()=>n(!1),i=()=>n(!0),e[0]=r,e[1]=i):(r=e[0],i=e[1]);let a;return e[2]===t?a=e[3]:(a=(0,Q.jsx)(x,{generating:t,generatingLabel:`Generating`,label:`Generate`,onCancel:r,onGenerate:i}),e[2]=t,e[3]=a),a}var cn=[{title:`Button`,source:`components/ui/button.tsx`,use:`Every action. Pick a variant and a size; never restyle one with className.`,group:`actions`,examples:[...en.map(e=>({label:e,render:()=>(0,Q.jsx)(g,{size:e===`grip`?`grip`:`default`,variant:e,children:e===`grip`?null:`Save changes`})})),...tn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(g,{size:e,variant:`secondary`,children:`Save`})})),...nn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(g,{"aria-label":`Add`,size:e,variant:`secondary`,children:(0,Q.jsx)(O,{})})})),{label:`disabled`,render:()=>(0,Q.jsx)(g,{disabled:!0,children:`Save changes`})},{label:`loading`,render:()=>(0,Q.jsx)(g,{loading:!0,children:`Save changes`})}]},{title:`CopyButton`,source:`components/ui/copy-button.tsx`,use:`Copy a value to the clipboard with its own copied / failed feedback.`,group:`actions`,examples:[{label:`button`,render:()=>(0,Q.jsx)(_,{text:`hermes`})},{label:`icon`,render:()=>(0,Q.jsx)(_,{appearance:`icon`,text:`hermes`})},{label:`inline`,render:()=>(0,Q.jsx)(_,{appearance:`inline`,text:`hermes`})}]},{title:`SplitButton`,source:`components/ui/split-button.tsx`,use:`A primary action with alternates behind a caret; picking one makes it the default.`,group:`actions`,examples:[{label:`default`,render:()=>(0,Q.jsx)(an,{})}]},{title:`GenerateButton`,source:`components/ui/generate-button.tsx`,use:`Start a generation and cancel it from the same place.`,group:`actions`,examples:[{label:`idle, then generating`,render:()=>(0,Q.jsx)(sn,{})}]},{title:`TitleMenuTrigger`,source:`components/ui/title-menu-trigger.tsx`,use:`A compact "Label ▾" trigger for a menu that belongs to a title.`,group:`actions`,examples:[{label:`default`,render:()=>(0,Q.jsx)(b,{children:`All agents`})}]}],ln=Z()(`default`,`muted`,`success`,`warn`,`destructive`,`outline`,`solid`),un=Z()(`default`,`xs`,`overlay`),dn=Z()(`default`,`warning`,`success`,`destructive`),fn=Z()(`sm`,`default`,`lg`),pn=Z()(`idle`,`saving`,`done`),mn=Z()(`ok`,`error`,`warn`,`neutral`),hn={ok:`Connected`,error:`Failed`,warn:`Waiting`,neutral:`Off`},gn=[{title:`Badge`,source:`components/ui/badge.tsx`,use:`A short status or count beside a label.`,group:`feedback`,examples:[...ln.map(e=>({label:e,render:()=>(0,Q.jsx)(L,{variant:e,children:`Running`})})),...un.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(L,{size:e,variant:`solid`,children:e===`overlay`?`3`:`New`})}))]},{title:`StatusLabel`,source:`app/redesign/status-label.tsx`,use:`The one uppercase status pill; its tone carries the meaning and every pair is AA in both modes.`,group:`feedback`,examples:[{label:`all four`,render:()=>(0,Q.jsx)(`div`,{className:`flex flex-wrap items-center gap-2`,children:mn.map(e=>(0,Q.jsx)(ce,{tone:e,children:hn[e]},e))})},...mn.map(e=>({label:e,render:()=>(0,Q.jsx)(ce,{tone:e,children:hn[e]})}))]},{title:`Alert`,source:`components/ui/alert.tsx`,covers:[`components/ui/square-alert.tsx`],use:`A notice inside a page about the page itself.`,group:`feedback`,examples:dn.map(e=>({label:e,render:()=>(0,Q.jsxs)(I,{variant:e,children:[(0,Q.jsx)(j,{}),(0,Q.jsx)(F,{children:`Machine offline`}),(0,Q.jsx)(P,{children:`Routines on it wait until it is back.`})]})}))},{title:`EmptyState`,source:`components/ui/empty-state.tsx`,use:`A list or page with nothing in it yet, and the one action that starts it.`,group:`feedback`,examples:[{label:`with action`,render:()=>(0,Q.jsx)(R,{action:(0,Q.jsx)(g,{variant:`secondary`,children:`New routine`}),description:`Routines run tasks on a schedule.`,title:`No routines yet`})}]},{title:`ErrorState`,source:`components/ui/error-state.tsx`,use:`Something failed: say what, and offer the way forward. ErrorBanner for a line inside content.`,group:`feedback`,examples:[{label:`ErrorState`,render:()=>(0,Q.jsx)(z,{description:`Check the connection, then try again.`,title:`The library could not load`,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Try again`})})},{label:`ErrorBanner`,render:()=>(0,Q.jsx)(B,{children:`The upload stopped at 40%.`})}]},{title:`Skeleton`,source:`components/ui/skeleton.tsx`,use:`A placeholder shaped like the content that replaces it.`,group:`feedback`,examples:[{label:`Skeleton`,render:()=>(0,Q.jsx)(ne,{className:`ds-skeleton-line`})},{label:`CountSkeleton`,render:()=>(0,Q.jsx)(re,{})}]},{title:`Progress`,source:`components/ui/progress.tsx`,use:`How far a known amount of work has got, or that it is underway.`,group:`feedback`,examples:[...fn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(U,{size:e,value:.6})})),{label:`indeterminate`,render:()=>(0,Q.jsx)(U,{indeterminate:!0})},{label:`animated`,render:()=>(0,Q.jsx)(U,{animated:!0,indeterminate:!0})},{label:`destructive`,render:()=>(0,Q.jsx)(U,{destructive:!0,value:.92})}]},{title:`Loader`,source:`components/ui/loader.tsx`,use:`A page or panel waiting on something long; each curve is a named type.`,group:`feedback`,examples:te.map(e=>({label:e,render:()=>(0,Q.jsx)(H,{className:`ds-loader`,label:e,type:e})}))},{title:`GlyphSpinner`,source:`components/ui/glyph-spinner.tsx`,use:`Work in progress inside a line of text, matching the terminal spinner.`,group:`feedback`,examples:[{label:`default`,render:()=>(0,Q.jsx)(V,{ariaLabel:`Working`})}]},{title:`PortalStatusGlyph`,source:`components/ui/portal-status-glyph.tsx`,use:`Portal live-activity mark shared by the chat sidebar and the transcript wait row.`,group:`feedback`,examples:[{label:`working`,render:()=>(0,Q.jsx)(E,{state:`working`})},{label:`orbit`,render:()=>(0,Q.jsx)(E,{state:`delegating`})},{label:`done`,render:()=>(0,Q.jsx)(E,{state:`done`})},{label:`failed`,render:()=>(0,Q.jsx)(E,{state:`failed`})}]},{title:`StatusPulse`,source:`components/ui/status-pulse.tsx`,use:`A live status dot that pulses with a rest between plays, so an idle window can sleep.`,group:`feedback`,examples:[{label:`opacity`,render:()=>(0,Q.jsx)(C,{className:`ds-status-dot`,kind:`opacity`})},{label:`ping`,render:()=>(0,Q.jsx)(C,{className:`ds-status-dot`,kind:`ping`})}]},{title:`ActionStatus`,source:`components/ui/action-status.tsx`,use:`A button's label through idle, working and done.`,group:`feedback`,examples:pn.map(e=>({label:e,render:()=>(0,Q.jsx)(g,{variant:`secondary`,children:(0,Q.jsx)(M,{busy:`Saving`,done:`Saved`,idle:`Save`,state:e})})}))}],_n=[{title:`PixelIcon`,source:`components/ui/pixel-icon.tsx`,use:`The redesign's icon set; every name in lib/pixel-icon-registry.ts.`,group:`icons`,dense:!0,examples:Object.keys(A).map(e=>({label:e,render:()=>(0,Q.jsx)(k,{className:`ds-icon`,name:e})}))},{title:`Codicon`,source:`components/ui/codicon.tsx`,use:`An icon by its codicon name; in the redesign it draws the pixel icon mapped to that name.`,group:`icons`,examples:[`add`,`search`,`settings-gear`,`ellipsis`,`loading`].map(e=>({label:e,render:()=>(0,Q.jsx)(Me,{name:e,spinning:e===`loading`})}))},{title:`DisclosureCaret`,source:`components/ui/disclosure-caret.tsx`,use:`The caret of a section that opens and closes.`,group:`icons`,examples:[{label:`closed`,render:()=>(0,Q.jsx)(Ne,{open:!1})},{label:`open`,render:()=>(0,Q.jsx)(Ne,{open:!0})}]},{title:`FileTypeIcon`,source:`components/ui/file-type-icon.tsx`,use:`A file by its name or language.`,group:`icons`,examples:[`notes.md`,`main.py`,`index.tsx`,`data.json`].map(e=>({label:e,render:()=>(0,Q.jsx)(se,{path:e})}))},{title:`ToolIcon`,source:`components/ui/tool-icon.tsx`,use:`The glyph of a tool call in the transcript.`,group:`icons`,examples:[`edit`,`eye`,`file`,`diff`].map(e=>({label:e,render:()=>(0,Q.jsx)(he,{name:e})}))},{title:`AgentMark`,source:`components/ui/agent-mark.tsx`,use:`An agent's circular cyanotype artwork orb tinted with one of Figma's 8 theme color masks (normal or inverted).`,group:`icons`,covers:[`components/ui/agent-orb.tsx`,`components/ui/agent-orb-picker.tsx`,`components/ui/figma-agent-icon.tsx`],examples:[{label:`default (blue)`,render:()=>(0,Q.jsx)(oe,{fallback:null,profile:`default`,size:32})},...Ie.map((e,t)=>({label:e.label,render:()=>(0,Q.jsx)(be,{color:e.hue,index:30+t*17,size:32})})),{label:`inverted`,render:()=>(0,Q.jsx)(be,{color:`#0000f2`,index:30,inverted:!0,size:32})},{label:`FigmaAgentIcon outline`,render:()=>(0,Q.jsx)(y,{color:Fe(`research`),size:32,variant:`outline`})}]},{title:`ProfileGlyph`,source:`components/ui/profile-glyph.tsx`,use:`A profile's initial on a tint of its colour; the default profile is home.`,group:`icons`,examples:[{label:`named`,render:()=>(0,Q.jsx)(Pe,{color:Fe(`research`),isDefault:!1,name:`research`})},{label:`default`,render:()=>(0,Q.jsx)(Pe,{color:null,isDefault:!0,name:`default`})}]},{title:`AvatarChip`,source:`components/ui/avatar-chip.tsx`,use:`A small square mark for a person, a provider or a service, with a monogram when it has no logo.`,group:`icons`,examples:[{label:`monogram`,render:()=>(0,Q.jsx)(Ee,{name:`Research`})}]}],vn=Z()(`xs`,`sm`,`default`,`lg`);function yn(e){let t=(0,J.c)(8),{invalid:n,size:r}=e,[i,a]=(0,Y.useState)(`daily`),o=n||void 0,s;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsx)(Ge,{}),t[0]=s):s=t[0];let c;t[1]!==r||t[2]!==o?(c=(0,Q.jsx)(Ye,{"aria-invalid":o,"aria-label":`How often`,size:r,children:s}),t[1]=r,t[2]=o,t[3]=c):c=t[3];let l;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(l=(0,Q.jsx)(qe,{children:(0,Q.jsxs)(Je,{children:[(0,Q.jsx)(We,{children:`How often`}),(0,Q.jsx)(Ke,{value:`hourly`,children:`Every hour`}),(0,Q.jsx)(Ke,{value:`daily`,children:`Every day`}),(0,Q.jsx)(Ke,{value:`weekly`,children:`Every week`})]})}),t[4]=l):l=t[4];let u;return t[5]!==c||t[6]!==i?(u=(0,Q.jsxs)(Xe,{onValueChange:a,value:i,children:[c,l]}),t[5]=c,t[6]=i,t[7]=u):u=t[7],u}function bn(){let e=(0,J.c)(3),[t,n]=(0,Y.useState)(`all`),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=[{id:`all`,label:`All`},{id:`images`,label:`Images`},{id:`files`,label:`Files`}],e[0]=r):r=e[0];let i;return e[1]===t?i=e[2]:(i=(0,Q.jsx)(Ue,{onChange:n,options:r,value:t}),e[1]=t,e[2]=i),i}function xn(e){let t=(0,J.c)(3),{variant:n}=e,[r,i]=(0,Y.useState)(``),a;return t[0]!==r||t[1]!==n?(a=(0,Q.jsx)(He,{onChange:i,placeholder:`Search library`,value:r,variant:n}),t[0]=r,t[1]=n,t[2]=a):a=t[2],a}function Sn(e){let t=(0,J.c)(7),{variant:n}=e,[r,i]=(0,Y.useState)(n===`pill`),a;t[0]===r?a=t[1]:(a=()=>i(!r),t[0]=r,t[1]=a);let o=n===`card`?`Reads the web`:void 0,s;return t[2]!==r||t[3]!==a||t[4]!==o||t[5]!==n?(s=(0,Q.jsx)(w,{label:`Research`,on:r,onToggle:a,sub:o,variant:n}),t[2]=r,t[3]=a,t[4]=o,t[5]=n,t[6]=s):s=t[6],s}function Cn(){let e=(0,J.c)(2),[t,n]=(0,Y.useState)(W[0]??null),r;return e[0]===t?r=e[1]:(r=(0,Q.jsx)(ve,{clearLabel:`No colour`,onChange:n,swatches:W,value:t}),e[0]=t,e[1]=r),r}function wn(){let e=(0,J.c)(5),t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t={},e[0]=t):t=e[0];let[n,r]=(0,Y.useState)(t),i,a;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(i=[{name:`workspace`,prompt:`Workspace`,required:!0,secret:!1,default:``},{name:`token`,prompt:`Access token`,required:!1,secret:!0,default:``}],a=(e,t)=>r(n=>({...n,[e]:t})),e[1]=i,e[2]=a):(i=e[1],a=e[2]);let o;return e[3]===n?o=e[4]:(o=(0,Q.jsx)(v,{draft:n,fields:i,onChange:a}),e[3]=n,e[4]=o),o}function Tn(){let e=(0,J.c)(2),[t,n]=(0,Y.useState)(``),r;return e[0]===t?r=e[1]:(r=(0,Q.jsx)(Ve,{"aria-label":`Agent name`,onValueChange:n,placeholder:`lowercase-only`,sanitize:En,value:t}),e[0]=t,e[1]=r),r}function En(e){return e.toLowerCase().replace(/[^a-z0-9-]/g,`-`)}var Dn=[{title:`Input`,source:`components/ui/input.tsx`,use:`One line of text; the control chrome every field shares (components/ui/control.ts).`,group:`inputs`,covers:[`components/ui/control.ts`],examples:[...vn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(G,{"aria-label":`Input ${e}`,placeholder:`Agent name`,size:e})})),{label:`prefix, suffix`,render:()=>(0,Q.jsx)(G,{"aria-label":`Budget`,defaultValue:`20`,prefix:`$`,suffix:`/ month`})},{label:`invalid`,render:()=>(0,Q.jsx)(G,{"aria-invalid":!0,"aria-label":`Invalid`,defaultValue:`not a url`})},{label:`disabled`,render:()=>(0,Q.jsx)(G,{"aria-label":`Disabled`,defaultValue:`Read only`,disabled:!0})}]},{title:`SanitizedInput`,source:`components/ui/sanitized-input.tsx`,use:`An Input that rewrites what is typed as it is typed (names, slugs).`,group:`inputs`,examples:[{label:`default`,render:()=>(0,Q.jsx)(Tn,{})}]},{title:`Textarea`,source:`components/ui/textarea.tsx`,use:`Several lines of text, with the Input chrome.`,group:`inputs`,examples:[{label:`default`,render:()=>(0,Q.jsx)(Qe,{"aria-label":`Instructions`,placeholder:`What should this agent do?`})},{label:`invalid`,render:()=>(0,Q.jsx)(Qe,{"aria-invalid":!0,"aria-label":`Invalid instructions`,defaultValue:`{{ unclosed`})}]},{title:`Field`,source:`components/ui/field.tsx`,use:`A label over a control, with an optional hint or error under it.`,group:`inputs`,examples:[{label:`with hint`,render:()=>(0,Q.jsxs)(Be,{htmlFor:`ds-field-name`,label:`Name`,children:[(0,Q.jsx)(G,{defaultValue:`research`,id:`ds-field-name`}),(0,Q.jsx)(ze,{children:`Shown in the sidebar.`})]})},{label:`optional, error`,render:()=>(0,Q.jsxs)(Be,{htmlFor:`ds-field-url`,label:`Website`,optional:!0,optionalLabel:`Optional`,children:[(0,Q.jsx)(G,{"aria-invalid":!0,defaultValue:`example`,id:`ds-field-url`}),(0,Q.jsx)(ze,{error:!0,children:`Enter a full address.`})]})}]},{title:`SetupFieldList`,source:`components/ui/setup-field-list.tsx`,use:`The fields a connector or channel asks for, from its own schema.`,group:`inputs`,examples:[{label:`required and secret`,render:()=>(0,Q.jsx)(wn,{})}]},{title:`Select`,source:`components/ui/select.tsx`,use:`One choice from a list too long for a segmented control.`,group:`inputs`,examples:[{label:`grouped`,render:()=>(0,Q.jsx)(yn,{})},...vn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(yn,{size:e})})),{label:`invalid`,render:()=>(0,Q.jsx)(yn,{invalid:!0})}]},{title:`SegmentedControl`,source:`components/ui/segmented-control.tsx`,use:`Two to four mutually exclusive choices that switch a view or a mode.`,group:`inputs`,examples:[{label:`default`,render:()=>(0,Q.jsx)(bn,{})},{label:`disabled`,render:()=>(0,Q.jsx)(Ue,{disabled:!0,onChange:()=>void 0,options:[{id:`on`,label:`On`},{id:`off`,label:`Off`}],value:`on`})}]},{title:`Checkbox`,source:`components/ui/checkbox.tsx`,use:`An independent yes / no in a list; CheckboxMark when the whole row is the toggle.`,group:`inputs`,examples:[{label:`unchecked`,render:()=>(0,Q.jsx)(Re,{"aria-label":`Unchecked`})},{label:`checked`,render:()=>(0,Q.jsx)(Re,{"aria-label":`Checked`,defaultChecked:!0})},{label:`indeterminate`,render:()=>(0,Q.jsx)(Re,{"aria-label":`Indeterminate`,checked:`indeterminate`})},{label:`disabled`,render:()=>(0,Q.jsx)(Re,{"aria-label":`Disabled`,disabled:!0})},{label:`CheckboxMark`,render:()=>(0,Q.jsx)(Le,{checked:!0})}]},{title:`Switch`,source:`components/ui/switch.tsx`,use:`A setting that takes effect at once.`,group:`inputs`,examples:[{label:`off`,render:()=>(0,Q.jsx)(K,{"aria-label":`Off`})},{label:`on`,render:()=>(0,Q.jsx)(K,{"aria-label":`On`,defaultChecked:!0})},{label:`size xs`,render:()=>(0,Q.jsx)(K,{"aria-label":`Small`,defaultChecked:!0,size:`xs`})},{label:`disabled`,render:()=>(0,Q.jsx)(K,{"aria-label":`Disabled`,disabled:!0})}]},{title:`Slider`,source:`components/ui/slider.tsx`,use:`A value on a continuous range (intensity, size).`,group:`inputs`,examples:[{label:`default`,render:()=>(0,Q.jsx)(Ze,{"aria-label":`Intensity`,defaultValue:40})}]},{title:`SearchField`,source:`components/ui/search-field.tsx`,use:`The one search box: filter a list or a page, Escape clears it.`,group:`inputs`,examples:[{label:`box`,render:()=>(0,Q.jsx)(xn,{variant:`box`})},{label:`underline`,render:()=>(0,Q.jsx)(xn,{variant:`underline`})}]},{title:`Chip`,source:`components/ui/chip.tsx`,use:`A pressable choice among several that can be on together.`,group:`inputs`,examples:[{label:`card`,render:()=>(0,Q.jsx)(Sn,{variant:`card`})},{label:`pill`,render:()=>(0,Q.jsx)(Sn,{variant:`pill`})}]},{title:`ColorSwatches`,source:`components/ui/color-swatches.tsx`,use:`Pick a colour for an agent or a project, or clear it.`,group:`inputs`,examples:[{label:`default`,render:()=>(0,Q.jsx)(Cn,{})}]},{title:`AccentSwatch`,source:`components/ui/accent-swatch.tsx`,use:`One accent colour as a round swatch, or the custom-colour well.`,group:`inputs`,examples:[{label:`active`,render:()=>(0,Q.jsx)(T,{active:!0,hex:W[0],name:`First swatch`})},{label:`rest`,render:()=>(0,Q.jsx)(T,{active:!1,hex:W[1],name:`Second swatch`})}]}],$=[`Started the morning digest`,`Read 14 new messages`,`Wrote a summary`,`Sent it to your chat`,`Done`],On=[{id:`overview`,label:`Overview`},{id:`history`,label:`History`,meta:12},{id:`settings`,label:`Settings`}];function kn(){let e=(0,J.c)(3),[t,n]=(0,Y.useState)(`overview`),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,Q.jsx)(g,{variant:`secondary`,children:`Open chat`}),e[0]=r):r=e[0];let i;return e[1]===t?i=e[2]:(i=(0,Q.jsx)(h,{actions:r,description:`Reads the news each morning and sends a summary.`,tabs:(0,Q.jsx)(f,{label:`Agent`,onChange:n,tabs:On,value:t}),title:`Research`}),e[1]=t,e[2]=i),i}function An(){let e=(0,J.c)(2),[t,n]=(0,Y.useState)(`overview`),r;return e[0]===t?r=e[1]:(r=(0,Q.jsx)(m,{onChange:n,tabs:On,value:t}),e[0]=t,e[1]=r),r}function jn(){let e=(0,J.c)(3),[t,n]=(0,Y.useState)(`all`),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=[`all`,`images`,`files`],e[0]=r):r=e[0];let i;return e[1]===t?i=e[2]:(i=(0,Q.jsx)(`div`,{className:`ds-row`,children:r.map(e=>(0,Q.jsxs)(d,{active:t===e,onClick:()=>n(e),children:[e,e===`all`&&(0,Q.jsx)(p,{children:`24`})]},e))}),e[1]=t,e[2]=i),i}var Mn=e=>Array.from({length:e},(e,t)=>(0,Q.jsx)(ne,{className:`ds-tile`,"data-size":t%3},t)),Nn=[{title:`PageHeader`,source:`app/redesign/page-header.tsx`,use:`Every routed page's H1, description, actions and tab bar, at one place on all of them.`,group:`layout`,examples:[{label:`with tabs and an action`,render:()=>(0,Q.jsx)(kn,{})}]},{title:`SettingsCard`,source:`app/settings/settings-card.tsx`,use:`Grouped rows on one card under a section heading; a link row opens, an add row starts.`,group:`layout`,examples:[{label:`group, link rows, add row`,render:()=>(0,Q.jsx)(Se,{description:`Where this agent can be reached.`,title:`Channels`,children:(0,Q.jsxs)(xe,{children:[(0,Q.jsx)(ye,{description:`Connected`,meta:`2 chats`,onClick:()=>void 0,title:`Telegram`}),(0,Q.jsx)(ye,{description:`Not connected`,onClick:()=>void 0,title:`Slack`}),(0,Q.jsx)(Ce,{children:`Add a channel`})]})})}]},{title:`Tabs`,source:`components/ui/tabs.tsx`,use:`Switch between views of the same thing inside a panel.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(_e,{defaultValue:`preview`,children:(0,Q.jsxs)(pe,{children:[(0,Q.jsx)(ge,{value:`preview`,children:`Preview`}),(0,Q.jsx)(ge,{value:`source`,children:`Source`})]})})}]},{title:`TextTab`,source:`components/ui/text-tab.tsx`,use:`A quiet text tab in a header row, with an optional count.`,group:`layout`,examples:[{label:`active, rest, meta`,render:()=>(0,Q.jsx)(jn,{})}]},{title:`ResponsiveTabs`,source:`components/ui/tab-dropdown.tsx`,use:`Text tabs on a wide header that fold into one dropdown when they no longer fit.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(An,{})}]},{title:`Pagination`,source:`components/ui/pagination.tsx`,use:`Move through pages of a long table.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(it,{children:(0,Q.jsxs)(nt,{children:[(0,Q.jsx)(q,{children:(0,Q.jsx)(rt,{})}),(0,Q.jsx)(q,{children:(0,Q.jsx)(et,{isActive:!0,children:`1`})}),(0,Q.jsx)(q,{children:(0,Q.jsx)(et,{children:`2`})}),(0,Q.jsx)(q,{children:(0,Q.jsx)($e,{})}),(0,Q.jsx)(q,{children:(0,Q.jsx)(tt,{})})]})})}]},{title:`Separator`,source:`components/ui/separator.tsx`,use:`One hairline between groups that space alone cannot separate.`,group:`layout`,examples:[{label:`horizontal`,render:()=>(0,Q.jsx)(ie,{})}]},{title:`ScrollArea`,source:`components/ui/scroll-area.tsx`,use:`A bounded region with the app scrollbar.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(ue,{className:`ds-scroll-box`,children:$.concat($).map((e,t)=>(0,Q.jsx)(`p`,{children:e},t))})}]},{title:`FadeScroll`,source:`components/ui/fade-scroll.tsx`,use:`A short scroller whose edges fade only while content is clipped behind them.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(me,{maxHeight:`5rem`,children:$.concat($).map((e,t)=>(0,Q.jsx)(`p`,{children:e},t))})}]},{title:`LogView`,source:`components/ui/log-view.tsx`,use:`Selectable, wrapping monospace output (logs, a command result).`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(ae,{children:$.join(`
`)})}]},{title:`Reel`,source:`components/ui/reel.tsx`,use:`A sideways row of cards that snaps as it scrolls.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(fe,{children:Mn(6)})}]},{title:`Masonry`,source:`components/ui/masonry.tsx`,use:`Cards of uneven height in balanced columns, in source order.`,group:`layout`,examples:[{label:`default`,render:()=>(0,Q.jsx)(le,{className:`ds-masonry`,children:Mn(6)})}]}];function Pn(){let e=(0,J.c)(5),t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=(0,Q.jsx)(ut,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Rename agent`})}),e[0]=t):t=e[0];let n;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(n=(0,Q.jsxs)(pt,{children:[(0,Q.jsx)(ct,{children:`Rename agent`}),(0,Q.jsx)(st,{children:`The new name shows everywhere this agent appears.`})]}),e[1]=n):n=e[1];let r;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,Q.jsx)(Be,{htmlFor:`ds-dialog-name`,label:`Name`,children:(0,Q.jsx)(G,{defaultValue:`research`,id:`ds-dialog-name`})}),e[2]=r):r=e[2];let i;e[3]===Symbol.for(`react.memo_cache_sentinel`)?(i=(0,Q.jsx)(dt,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Cancel`})}),e[3]=i):i=e[3];let a;return e[4]===Symbol.for(`react.memo_cache_sentinel`)?(a=(0,Q.jsxs)(mt,{children:[t,(0,Q.jsxs)(lt,{children:[n,r,(0,Q.jsxs)(ft,{children:[i,(0,Q.jsx)(dt,{asChild:!0,children:(0,Q.jsx)(g,{children:`Save`})})]})]})]}),e[4]=a):a=e[4],a}function Fn(){let e=(0,J.c)(5),[t,n]=(0,Y.useState)(!1),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,Q.jsx)(g,{onClick:()=>n(!0),variant:`destructiveOutline`,children:`Delete routine`}),e[0]=r):r=e[0];let i,a;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(i=()=>n(!1),a=()=>n(!1),e[1]=i,e[2]=a):(i=e[1],a=e[2]);let o;return e[3]===t?o=e[4]:(o=(0,Q.jsxs)(Q.Fragment,{children:[r,(0,Q.jsx)(N,{cancelLabel:`Keep it`,confirmLabel:`Delete`,description:`Its runs stay in the agent's history.`,destructive:!0,onClose:i,onConfirm:a,open:t,title:`Delete “Morning digest”?`})]}),e[3]=t,e[4]=o),o}function In(){let e=(0,J.c)(10),[t,n]=(0,Y.useState)(!0),r;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,Q.jsx)(_t,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Open menu`})}),e[0]=r):r=e[0];let i;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(i=(0,Q.jsx)(yt,{children:`View`}),e[1]=i):i=e[1];let a;e[2]===t?a=e[3]:(a=(0,Q.jsx)(vt,{checked:t,onCheckedChange:n,children:`Compact rows`}),e[2]=t,e[3]=a);let o;e[4]===Symbol.for(`react.memo_cache_sentinel`)?(o=(0,Q.jsx)(St,{}),e[4]=o):o=e[4];let s,c,l;e[5]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsxs)(ht,{children:[`New chat`,(0,Q.jsx)(gt,{children:`⌘N`})]}),c=(0,Q.jsx)(ht,{disabled:!0,children:`Export`}),l=(0,Q.jsx)(ht,{variant:`destructive`,children:`Delete`}),e[5]=s,e[6]=c,e[7]=l):(s=e[5],c=e[6],l=e[7]);let u;return e[8]===a?u=e[9]:(u=(0,Q.jsxs)(xt,{children:[r,(0,Q.jsxs)(bt,{align:`start`,children:[i,a,o,s,c,l]})]}),e[8]=a,e[9]=u),u}var Ln=e=>(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(e.Item,{children:`Rename`}),(0,Q.jsx)(e.Item,{children:`Duplicate`}),(0,Q.jsx)(e.Separator,{}),(0,Q.jsx)(e.Item,{variant:`destructive`,children:`Delete`})]}),Rn=[{title:`Dialog`,source:`components/ui/dialog.tsx`,use:`A short task that needs the whole attention: a title, a body and footer actions.`,group:`overlays`,examples:[{label:`with a field`,render:()=>(0,Q.jsx)(Pn,{})}]},{title:`ConfirmDialog`,source:`components/ui/confirm-dialog.tsx`,use:`Ask before something that cannot be undone; destructive focuses the safe choice.`,group:`overlays`,examples:[{label:`destructive`,render:()=>(0,Q.jsx)(Fn,{})}]},{title:`Sheet`,source:`components/ui/sheet.tsx`,use:`A panel from a window edge for a secondary task.`,group:`overlays`,covers:[`components/ui/sheet-motion.ts`],examples:[{label:`side right`,render:()=>(0,Q.jsxs)(Oe,{children:[(0,Q.jsx)(Te,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Open sheet`})}),(0,Q.jsx)(De,{side:`right`,children:(0,Q.jsxs)(ke,{children:[(0,Q.jsx)(Ae,{children:`Details`}),(0,Q.jsx)(we,{children:`Secondary information about the selected item.`})]})})]})},{label:`size extraWide`,render:()=>(0,Q.jsxs)(Oe,{children:[(0,Q.jsx)(Te,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Open extra wide sheet`})}),(0,Q.jsx)(De,{size:`extraWide`,children:(0,Q.jsxs)(ke,{className:`${je.top} ${je.x}`,children:[(0,Q.jsx)(Ae,{children:`Details`}),(0,Q.jsx)(we,{children:`640px wide, and the whole window at 640px and below.`})]})})]})}]},{title:`Popover`,source:`components/ui/popover.tsx`,use:`Something small anchored to its trigger: a picker, a preview, a short form.`,group:`overlays`,examples:[{label:`default`,render:()=>(0,Q.jsxs)(Tt,{children:[(0,Q.jsx)(Ct,{asChild:!0,children:(0,Q.jsx)(g,{variant:`secondary`,children:`Open popover`})}),(0,Q.jsx)(wt,{children:`Popovers float on the floating surface, stroke and shadow.`})]})}]},{title:`Tip`,source:`components/ui/tooltip.tsx`,use:`Name an unlabelled control on hover or keyboard focus; never a native title.`,group:`overlays`,examples:[{label:`on an icon button`,render:()=>(0,Q.jsx)(Et,{label:`New chat`,children:(0,Q.jsx)(g,{"aria-label":`New chat`,size:`icon-sm`,variant:`secondary`,children:(0,Q.jsx)(O,{})})})}]},{title:`DropdownMenu`,source:`components/ui/dropdown-menu.tsx`,use:`Actions and options behind a trigger: labels, checks, shortcuts, separators.`,group:`overlays`,covers:[`components/ui/menu.ts`],examples:[{label:`items, check, shortcut, destructive`,render:()=>(0,Q.jsx)(In,{})}]},{title:`ActionsMenu`,source:`components/ui/actions-menu.tsx`,use:`A row's ⋯ menu and its right-click menu from one item list, so they never drift.`,group:`overlays`,covers:[`components/ui/context-menu.tsx`],examples:[{label:`kebab`,render:()=>(0,Q.jsx)(at,{ariaLabel:`Agent actions`,items:Ln,children:(0,Q.jsx)(g,{"aria-label":`Agent actions`,size:`icon-sm`,variant:`ghost`,children:(0,Q.jsx)(Me,{name:`ellipsis`})})})},{label:`right-click (context-menu.tsx)`,render:()=>(0,Q.jsx)(ot,{ariaLabel:`Agent actions`,items:Ln,children:(0,Q.jsx)(`div`,{className:`ds-context-target`,children:`Right-click here`})})}]}],zn=Z()(`default`,`ghost`,`capturing`,`inverted`),Bn=Z()(`sm`,`md`),Vn=[{title:`Kbd`,source:`components/ui/kbd.tsx`,use:`A key or a shortcut, as a keycap; KbdCombo spells a keybind from its combo string.`,group:`text`,examples:[...zn.map(e=>({label:e,render:()=>(0,Q.jsx)(jt,{variant:e,children:`K`})})),...Bn.map(e=>({label:`size ${e}`,render:()=>(0,Q.jsx)(jt,{size:e,children:`Esc`})})),{label:`KbdGroup`,render:()=>(0,Q.jsx)(At,{keys:[`⌘`,`⇧`,`N`]})},{label:`KbdCombo`,render:()=>(0,Q.jsx)(kt,{combo:`mod+k`})}]},{title:`PathText`,source:`components/ui/path-text.tsx`,use:`A filesystem path on one line: home-relative, the middle elided, the full path in a tip.`,group:`text`,examples:[{label:`default`,render:()=>(0,Q.jsx)(Mt,{path:`~/projects/notes/reading-list.md`})}]},{title:`HighlightMatches`,source:`components/ui/highlight-matches.tsx`,use:`Mark where a search query matched inside a result.`,group:`text`,examples:[{label:`query "dig"`,render:()=>(0,Q.jsx)(Ot,{query:`dig`,text:`Morning digest`})}]},{title:`FadeText`,source:`components/ui/fade-text.tsx`,use:`One line that fades out at its end instead of an ellipsis, only while it overflows.`,group:`text`,examples:[{label:`overflowing`,render:()=>(0,Q.jsx)(Dt,{className:`ds-fade-text`,children:`A chat title long enough to run past the end of its row`})}]},{title:`DecodeText`,source:`components/ui/decode-text.tsx`,use:`Text that resolves from scrambled glyphs, for a value that just arrived.`,group:`text`,examples:[{label:`on mount`,render:()=>(0,Q.jsx)(de,{text:`Thinking`})}]},{title:`DiffCount`,source:`components/ui/diff-count.tsx`,use:`A change's added and removed line counts.`,group:`text`,examples:[{label:`default`,render:()=>(0,Q.jsx)(S,{added:42,removed:7})}]}],Hn=[...cn,...Dn,...Rn,...gn,...Nn,...Vn,..._n],Un={"card-stack":`Stacks, swipes and promotes a live queue of pending approvals; it needs that queue.`,command:`The list behind ⌘K and the searchable pickers. It scrolls its selected row into view as it mounts, which would move this page; press ⌘K to see it.`,"connector-card":`Renders a live connector record (status, accounts, actions); see Capabilities › Connectors.`,"connector-logo":`Loads a service's icon from its website; this page makes no network requests.`,"dialog-portal-context":`Internal: tells popovers which container an open dialog portals into.`,"drop-affordance":`Class names for the file-drop sheet, painted only while a file is dragged over a drop target.`,"fan-menu":`Opens from the composer's attach button with its own gesture; see it there.`,favicon:`Loads a site's favicon over the network; this page makes no network requests.`,"keyboard-first":`Hooks that tell keyboard focus from pointer focus; no UI of its own.`,"pane-tab":`The pane tree's tab chrome; selection, drag and close need a live zone.`,"pane-tab-keyboard":`Hook: arrow-key movement across pane tabs; no UI of its own.`,"preview-document-frame":`Hosts a previewed document in a sandboxed frame; it needs a real document.`,"row-button":`An unstyled full-row click target: its look is the row that uses it (PageSidebarRow, SettingsLinkRow).`,"sandboxed-frame":`Hosts untrusted content in a sandboxed iframe; it needs content to host.`,"setup-form-dialog":`The setup dialog for a connector or channel, driven by its live schema and save path; its fields are SetupFieldList.`,sidebar:`The classic shell's sidebar frame; it needs the shell's provider and layout.`,"tooltip-placement":`The placement table Tip reads; no UI of its own.`,"use-zoom-pan":`The hook behind Zoomable; no UI of its own.`,zoomable:`Zoom and pan over live media (an image, a diagram) in a preview pane.`},Wn=e=>`ds-components-${e}`,Gn=`ds-components-not-shown`;function Kn(e){let t=(0,J.c)(7),{example:n}=e,r=n.render,i;t[0]===r?i=t[1]:(i=(0,Q.jsx)(`div`,{className:`ds-example-stage`,children:(0,Q.jsx)(r,{})}),t[0]=r,t[1]=i);let a;t[2]===n.label?a=t[3]:(a=(0,Q.jsx)(`figcaption`,{children:n.label}),t[2]=n.label,t[3]=a);let o;return t[4]!==i||t[5]!==a?(o=(0,Q.jsxs)(`figure`,{className:`ds-example`,children:[i,a]}),t[4]=i,t[5]=a,t[6]=o):o=t[6],o}function qn(e){let t=(0,J.c)(20),{entry:n}=e,r=n.title,i=n.source,a;t[0]===n.title?a=t[1]:(a=(0,Q.jsx)(`h4`,{children:n.title}),t[0]=n.title,t[1]=a);let o;t[2]===n.source?o=t[3]:(o=(0,Q.jsxs)(`code`,{className:`ds-source`,children:[`src/`,n.source]}),t[2]=n.source,t[3]=o);let s;t[4]===n.use?s=t[5]:(s=(0,Q.jsx)(`p`,{className:`ds-about`,children:n.use}),t[4]=n.use,t[5]=s);let c;t[6]!==a||t[7]!==o||t[8]!==s?(c=(0,Q.jsxs)(`header`,{className:`ds-entry-head`,children:[a,o,s]}),t[6]=a,t[7]=o,t[8]=s,t[9]=c):c=t[9];let l=n.dense?``:void 0,u;t[10]===n.examples?u=t[11]:(u=n.examples.map(Jn),t[10]=n.examples,t[11]=u);let d;t[12]!==l||t[13]!==u?(d=(0,Q.jsx)(`div`,{className:`ds-examples`,"data-dense":l,children:u}),t[12]=l,t[13]=u,t[14]=d):d=t[14];let f;return t[15]!==n.source||t[16]!==n.title||t[17]!==c||t[18]!==d?(f=(0,Q.jsxs)(`article`,{"aria-label":r,className:`ds-entry`,"data-entry":i,children:[c,d]}),t[15]=n.source,t[16]=n.title,t[17]=c,t[18]=d,t[19]=f):f=t[19],f}function Jn(e){return(0,Q.jsx)(Kn,{example:e},e.label)}function Yn(e){let t=(0,J.c)(15),{copy:n}=e,r;t[0]===n.groups?r=t[1]:(r=$t.map(e=>(0,Q.jsxs)(`section`,{"aria-labelledby":`${Wn(e)}-title`,className:`ds-family`,id:Wn(e),children:[(0,Q.jsx)(`header`,{className:`ds-family-head`,children:(0,Q.jsx)(`h3`,{id:`${Wn(e)}-title`,children:n.groups[e]})}),Hn.filter(t=>t.group===e).map(Zn)]},e)),t[0]=n.groups,t[1]=r);let i;t[2]===n.notShown?i=t[3]:(i=(0,Q.jsx)(`h3`,{id:`${Gn}-title`,children:n.notShown}),t[2]=n.notShown,t[3]=i);let a;t[4]===n.notShownIntro?a=t[5]:(a=(0,Q.jsx)(`p`,{className:`ds-about`,children:n.notShownIntro}),t[4]=n.notShownIntro,t[5]=a);let o;t[6]!==i||t[7]!==a?(o=(0,Q.jsxs)(`header`,{className:`ds-family-head`,children:[i,a]}),t[6]=i,t[7]=a,t[8]=o):o=t[8];let s;t[9]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsx)(`dl`,{className:`ds-not-shown`,children:Object.entries(Un).map(Xn)}),t[9]=s):s=t[9];let c;t[10]===o?c=t[11]:(c=(0,Q.jsxs)(`section`,{"aria-labelledby":`${Gn}-title`,className:`ds-family`,id:Gn,children:[o,s]}),t[10]=o,t[11]=c);let l;return t[12]!==r||t[13]!==c?(l=(0,Q.jsxs)(Q.Fragment,{children:[r,c]}),t[12]=r,t[13]=c,t[14]=l):l=t[14],l}function Xn(e){let[t,n]=e;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`dt`,{children:(0,Q.jsx)(`code`,{children:t})}),(0,Q.jsx)(`dd`,{children:n})]},t)}function Zn(e){return(0,Q.jsx)(qn,{entry:e},e.title)}function Qn(e){let t=(0,J.c)(12),{description:n,label:r,value:i}=e,a;t[0]===r?a=t[1]:(a=(0,Q.jsx)(`span`,{className:`ds-content-label`,children:r}),t[0]=r,t[1]=a);let o;t[2]===n?o=t[3]:(o=(0,Q.jsx)(`span`,{className:`ds-content-description`,children:n}),t[2]=n,t[3]=o);let s;t[4]!==a||t[5]!==o?(s=(0,Q.jsxs)(`div`,{className:`ds-content-main`,children:[a,o]}),t[4]=a,t[5]=o,t[6]=s):s=t[6];let c;t[7]===i?c=t[8]:(c=(0,Q.jsx)(`span`,{className:`ds-content-value`,children:i}),t[7]=i,t[8]=c);let l;return t[9]!==s||t[10]!==c?(l=(0,Q.jsxs)(`div`,{className:`ds-content-row`,children:[s,c]}),t[9]=s,t[10]=c,t[11]=l):l=t[11],l}function $n(){let e=(0,J.c)(8),t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=(0,Q.jsx)(`h3`,{className:`ds-content-heading`,children:`Plan & credits`}),e[0]=t):t=e[0];let n;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(n=(0,Q.jsxs)(`div`,{className:`ds-content-card`,children:[(0,Q.jsx)(Qn,{description:`Renews on 12 December`,label:`Current plan`,value:`Pro`}),(0,Q.jsx)(Qn,{description:`Credits added to your balance`,label:`Balance`,value:`$10.00`})]}),e[1]=n):n=e[1];let r,i;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(r=(0,Q.jsxs)(`div`,{className:`ds-content-banner`,role:`note`,children:[(0,Q.jsx)(`span`,{className:`ds-content-label`,children:`Auto-refill is off`}),(0,Q.jsx)(`span`,{className:`ds-content-description`,children:`Add credits before your balance runs out.`})]}),i=(0,Q.jsx)(`h3`,{className:`ds-content-heading`,children:`Usage`}),e[2]=r,e[3]=i):(r=e[2],i=e[3]);let a;e[4]===Symbol.for(`react.memo_cache_sentinel`)?(a=(0,Q.jsxs)(`div`,{className:`ds-content-main`,children:[(0,Q.jsx)(`span`,{className:`ds-content-label`,children:`Subscription credits`}),(0,Q.jsx)(`span`,{className:`ds-content-description`,children:`Included with your plan`})]}),e[4]=a):a=e[4];let o;e[5]===Symbol.for(`react.memo_cache_sentinel`)?(o=(0,Q.jsxs)(`div`,{className:`ds-content-row`,"data-usage":``,children:[a,(0,Q.jsx)(`div`,{"aria-hidden":!0,className:`ds-content-meter`,children:(0,Q.jsx)(`span`,{style:{width:`64%`}})}),(0,Q.jsx)(`span`,{className:`ds-content-value`,children:`$10.00`})]}),e[5]=o):o=e[5];let s;e[6]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsxs)(`div`,{className:`ds-content-main`,children:[(0,Q.jsx)(`span`,{className:`ds-content-label`,children:`Top-up credits`}),(0,Q.jsx)(`span`,{className:`ds-content-description`,children:`Never expire while your plan is active`})]}),e[6]=s):s=e[6];let c;return e[7]===Symbol.for(`react.memo_cache_sentinel`)?(c=(0,Q.jsxs)(`div`,{className:`ds-content`,children:[t,n,r,i,(0,Q.jsxs)(`div`,{className:`ds-content-card`,children:[o,(0,Q.jsxs)(`div`,{className:`ds-content-row`,"data-usage":``,children:[s,(0,Q.jsx)(`div`,{"aria-hidden":!0,className:`ds-content-meter`,children:(0,Q.jsx)(`span`,{style:{width:`32%`}})}),(0,Q.jsx)(`span`,{className:`ds-content-value`,children:`$5.00`})]})]})]}),e[7]=c):c=e[7],c}function er(e){let t=(0,J.c)(33),{copy:n}=e,{renderedMode:r,setMode:i}=Rt(),a=Nt(It),o=Lt().splash.theme.colors,s=n.preview,c;t[0]===n.mode?c=t[1]:(c=(0,Q.jsx)(`span`,{className:`ds-caption`,children:n.mode}),t[0]=n.mode,t[1]=c);let l;t[2]===n.light?l=t[3]:(l={id:`light`,label:n.light},t[2]=n.light,t[3]=l);let u;t[4]===n.dark?u=t[5]:(u={id:`dark`,label:n.dark},t[4]=n.dark,t[5]=u);let d;t[6]!==l||t[7]!==u?(d=[l,u],t[6]=l,t[7]=u,t[8]=d):d=t[8];let f;t[9]!==r||t[10]!==i||t[11]!==d?(f=(0,Q.jsx)(Ue,{onChange:i,options:d,value:r}),t[9]=r,t[10]=i,t[11]=d,t[12]=f):f=t[12];let p;t[13]!==c||t[14]!==f?(p=(0,Q.jsxs)(`div`,{className:`ds-preview-control`,children:[c,f]}),t[13]=c,t[14]=f,t[15]=p):p=t[15];let m;t[16]===n.accent?m=t[17]:(m=(0,Q.jsx)(`span`,{className:`ds-caption`,children:n.accent}),t[16]=n.accent,t[17]=m);let h;t[18]===o?h=t[19]:(h=Pt.map(e=>({id:e,label:o[e]})),t[18]=o,t[19]=h);let g;t[20]!==a||t[21]!==h?(g=(0,Q.jsx)(Ue,{onChange:Ft,options:h,sizing:`content`,value:a}),t[20]=a,t[21]=h,t[22]=g):g=t[22];let _;t[23]!==g||t[24]!==m?(_=(0,Q.jsxs)(`div`,{className:`ds-preview-control`,children:[m,g]}),t[23]=g,t[24]=m,t[25]=_):_=t[25];let v;t[26]===n.previewNote?v=t[27]:(v=(0,Q.jsx)(`p`,{className:`ds-preview-note`,children:n.previewNote}),t[26]=n.previewNote,t[27]=v);let y;return t[28]!==n.preview||t[29]!==_||t[30]!==v||t[31]!==p?(y=(0,Q.jsxs)(`div`,{"aria-label":s,className:`ds-preview`,role:`group`,children:[p,_,v]}),t[28]=n.preview,t[29]=_,t[30]=v,t[31]=p,t[32]=y):y=t[32],y}var tr=`/* Bridge: the portal's roles under the names shared (classic) components already read. Components in
   components/ui and the chat stay single-sourced; under the gate these names resolve to portal roles. */
:root[data-shell='portal'] {
  /* Brand marks belong to the shell, not the skin: neutral fills and rows take no accent tint. */
  --theme-fill-primary-accent-mix: 0%;
  --theme-fill-secondary-accent-mix: 0%;
  --theme-fill-tertiary-accent-mix: 0%;
  --theme-fill-quaternary-accent-mix: 0%;
  --theme-fill-quinary-accent-mix: 0%;
  --theme-row-hover-accent-mix: 0%;
  --theme-row-active-accent-mix: 0%;
  --theme-control-hover-accent-mix: 0%;
  --theme-control-active-accent-mix: 0%;
  --ui-text-primary: var(--portal-text-primary);
  --ui-text-secondary: var(--portal-text-secondary);
  --ui-text-tertiary: var(--portal-text-tertiary);
  --ui-text-quaternary: var(--portal-text-quaternary);
  --ui-bg-card: var(--portal-surface-card);
  --ui-stroke-primary: var(--portal-stroke-strong);
  /* Ink 14 in both modes; the field role is 14 / 18 (Phase B). */
  --ui-stroke-secondary: var(--portal-raw-ink-14);
  --ui-stroke-tertiary: var(--portal-stroke-hairline);
  --ui-stroke-quaternary: var(--portal-stroke-hairline);
  --sidebar-edge-border: var(--portal-stroke-edge);
  --ui-sidebar-surface-background: var(--portal-sidebar-background);
  --ui-chat-surface-background: var(--portal-surface-stage);
  --ui-editor-surface-background: var(--portal-surface-stage);
  /* Tailwind rounded-* in shared components: the redesign's squarer scale. */
  --radius-scalar: 0.6;
  --terminal-panel-min-width: min(22rem, 40vw);
  --global-nav-width: var(--portal-rail-reserve);
  --page-nav-row-height: var(--portal-row-panel);
  --composer-width: var(--portal-column-conversation);
  --dialog-body-padding: 1.5rem;
  --dialog-body-gap: 1.5rem;
  /* Figma's 30×30 chrome buttons (r3, 16px glyphs): titlebar, rails, pane headers; breadcrumb spacing
     906:19467. */
  --titlebar-control-size: var(--portal-row-chrome);
  --titlebar-control-height: var(--portal-row-chrome);
  --titlebar-icon-size: 1rem;
  --titlebar-control-gap: 0.625rem;
  /* One status family: shared components' success inks read the redesign's online green. */
  --ui-green: var(--portal-status-online);
}

/* The theme writes --ui-success inline on the root (themes/context.tsx), which no root rule can
   override; it is re-pointed one level down, where every surface (and every body-portalled one)
   inherits it. */
:root[data-shell='portal'] body {
  --ui-success: var(--portal-status-online);
}

/* Pages (overlays and workspace pages) lay their body on the page canvas, not on chat panels. */
:root[data-shell='portal'] :is([data-overlay-surface][data-page-surface], [data-tree-group][data-zone-page]) {
  --ui-chat-surface-background: var(--portal-page-background);
  --ui-editor-surface-background: var(--portal-page-background);
  --ui-sidebar-surface-background: var(--portal-page-sidebar-background);
}
`,nr=`/* Chinese, Japanese and Korean glyphs. Installed fonts only: nothing here is bundled or downloaded.
   Two rules live in this file:

   - Weight. Most of these families have a regular and a bold and little between, so the label weight
     (600) lands on the bold. Each family below is a regular up to 599 and a bold from 600, and where
     they are used the label weight is 599: a label is regular, emphasis (600 and up) stays bold.
   - Region. Han characters share code points but not shapes (直, 骨), so the family follows the
     language: the app's, or \`lang="ja"\` on a block with kana (lib/prose-language.ts). An app in any
     other language uses none of this and draws Asian text in the system's own font: no web API names
     that font, and \`navigator.languages\` does not predict it.

   The unicode-range keeps Latin, digits and shared punctuation (“ ” … —) on the app's own faces.
   A host with none of the named fonts falls through to the stack behind them. */
@font-face {
  font-family: 'Portal JP';
  font-weight: 1 599;
  src:
    local('Hiragino Sans W3'), local('HiraginoSans-W3'),
    local('Yu Gothic UI Regular'), local('YuGothicUI-Regular'),
    local('Meiryo'),
    local('Noto Sans CJK JP'), local('NotoSansCJKjp-Regular');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal JP';
  font-weight: 600 1000;
  src:
    local('Hiragino Sans W6'), local('HiraginoSans-W6'),
    local('Yu Gothic UI Bold'), local('YuGothicUI-Bold'),
    local('Meiryo Bold'), local('Meiryo-Bold'),
    local('Noto Sans CJK JP Bold'), local('NotoSansCJKjp-Bold');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal SC';
  font-weight: 1 599;
  src:
    local('PingFang SC Regular'), local('PingFangSC-Regular'),
    local('Microsoft YaHei'), local('MicrosoftYaHei'),
    local('Noto Sans CJK SC'), local('NotoSansCJKsc-Regular');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal SC';
  font-weight: 600 1000;
  src:
    local('PingFang SC Semibold'), local('PingFangSC-Semibold'),
    local('Microsoft YaHei Bold'), local('MicrosoftYaHei-Bold'),
    local('Noto Sans CJK SC Bold'), local('NotoSansCJKsc-Bold');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal TC';
  font-weight: 1 599;
  src:
    local('PingFang TC Regular'), local('PingFangTC-Regular'),
    local('Microsoft JhengHei'), local('MicrosoftJhengHeiRegular'),
    local('Noto Sans CJK TC'), local('NotoSansCJKtc-Regular');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal TC';
  font-weight: 600 1000;
  src:
    local('PingFang TC Semibold'), local('PingFangTC-Semibold'),
    local('Microsoft JhengHei Bold'), local('MicrosoftJhengHeiBold'),
    local('Noto Sans CJK TC Bold'), local('NotoSansCJKtc-Bold');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal KR';
  font-weight: 1 599;
  src:
    local('Apple SD Gothic Neo Regular'), local('AppleSDGothicNeo-Regular'),
    local('Malgun Gothic'), local('MalgunGothic'),
    local('Noto Sans CJK KR'), local('NotoSansCJKkr-Regular');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal KR';
  font-weight: 600 1000;
  src:
    local('Apple SD Gothic Neo Bold'), local('AppleSDGothicNeo-Bold'),
    local('Malgun Gothic Bold'), local('MalgunGothicBold'),
    local('Noto Sans CJK KR Bold'), local('NotoSansCJKkr-Bold');
  unicode-range: U+2E80-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-323AF;
}

@font-face {
  font-family: 'Portal Hangul';
  font-weight: 1 599;
  src:
    local('Apple SD Gothic Neo Regular'), local('AppleSDGothicNeo-Regular'),
    local('Malgun Gothic'), local('MalgunGothic'),
    local('Noto Sans CJK KR'), local('NotoSansCJKkr-Regular');
  unicode-range: U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF;
}

@font-face {
  font-family: 'Portal Hangul';
  font-weight: 600 1000;
  src:
    local('Apple SD Gothic Neo Bold'), local('AppleSDGothicNeo-Bold'),
    local('Malgun Gothic Bold'), local('MalgunGothicBold'),
    local('Noto Sans CJK KR Bold'), local('NotoSansCJKkr-Bold');
  unicode-range: U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF;
}

:root[data-shell='portal']:lang(ja) {
  /* The faces for Han, kana and hangul, behind the brand's or the chosen font and before the theme's.
     Each value ends in a comma: outside these languages the name is unset and leaves no gap. */
  --portal-font-cjk: 'Portal JP', 'Portal Hangul',;
}

:root[data-shell='portal']:lang(zh) {
  --portal-font-cjk: 'Portal SC', 'Portal Hangul',;
}

:root[data-shell='portal']:lang(zh-hant) {
  --portal-font-cjk: 'Portal TC', 'Portal Hangul',;
}

:root[data-shell='portal']:lang(ko) {
  --portal-font-cjk: 'Portal Hangul', 'Portal KR',;
}

:root[data-shell='portal']:is(:lang(ja), :lang(zh), :lang(ko)),
:root[data-shell='portal'] [lang='ja'] {
  --portal-weight-medium: 599;
  --font-weight-medium: 599;
}

/* Text on the theme's own stack (sheets, \`font-sans\`): the same faces, behind a chosen font. */
:where(:root[data-shell='portal']:is(:lang(ja), :lang(zh), :lang(ko)) :is(body, .font-sans)) {
  font-family: var(--dt-font-chosen, 'Portal Hangul'), var(--portal-font-cjk,) var(--dt-font-sans);
}

/* Japanese text in an app of another language (tagged by lib/prose-language.ts, body face only). */
:root[data-shell='portal'] [lang='ja'] {
  font-family: var(--dt-font-chosen, 'Mona Sans'), 'Portal JP', var(--dt-font-sans);
}
`,rr=`/* Colour roles (LANGUAGE §1.2). Base = dark, \`:not(.dark)\` = light. A role reads primitives (raw.css)
   or the skin's seeds (--ui-base, --ui-bg-chrome, --ui-bg-elevated, --portal-skin-window); a skin never
   decides a role. Values are today's: where Figma's newest frames want another value, the "Still to unify" table
   in DESIGN.md says so, and the change is a one-line edit here. */
:root[data-shell='portal'] {
  /* The one tint the dark surfaces mix in. The Portal skin paints Figma's navy with it; a custom skin
     clears it so its own theme supplies an untinted surface (see [data-custom-skin] below). Keeping it
     a token is what lets the default dark mode stay mathematically identical to Figma while every
     other theme paints clean. */
  --portal-surface-tint: var(--portal-raw-blue);
  /* Brand, in the accent (blue unless the person picked another). The fill is the same in every theme
     and mode, and so is the ink on it (white, or the navy on a bright accent); thin rings, underlines
     and small brand text use the brand ink, which lightens on dark canvases and darkens on light ones
     for contrast. */
  --portal-surface-brand: var(--portal-raw-accent);
  --portal-text-on-brand: var(--portal-raw-accent-on);
  /* The loading screen's subtitle (HADESK-464): the slate for this mode (see raw.css). */
  --portal-loading-subtitle: var(--portal-raw-loading-subtitle-dark);
  /* A brand-filled card under the pointer (the sidebar's Create an Account): a step toward the ink. */
  --portal-surface-brand-hover: color-mix(in srgb, var(--portal-surface-brand) 86%, var(--ui-base));
  --portal-text-brand: var(--portal-raw-accent-ink-dark);
  /* Appearance thumbnails (settings/appearance-thumbnails.css, HADESK-644): canvas, the schematic's
     row pills and their stroke, its strong and quiet bars, the unselected frame and the selected one
     (brand ink: AA on either canvas) with its soft ring. */
  --portal-thumb-canvas: var(--portal-raw-thumb-canvas-dark);
  --portal-thumb-pill: var(--portal-raw-highlight-5);
  --portal-thumb-stroke: var(--portal-raw-ink-14);
  --portal-thumb-bar-strong: color-mix(in srgb, var(--ui-base) 24%, transparent);
  --portal-thumb-bar: var(--portal-raw-ink-14);
  --portal-thumb-frame: var(--portal-raw-ink-14);
  --portal-thumb-frame-selected: var(--portal-text-brand);
  --portal-thumb-ring-selected: color-mix(in srgb, var(--portal-text-brand) 25%, transparent);
  /* The composer card (msg 16292:15670): white .05 / blue .10 / black .80 at .94, flattened onto the
     stage so the transcript never shows through. Figma's card lets 6% of the art through, which lifts
     it to #171635 on Wing; the opaque card takes white .08 to land there. Light draws it white
     (16292:27185). Its resting prompt is the card's heading line (16292:15681), a step back from typed text. */
  --portal-composer-fill: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 8%,
    color-mix(
      in srgb,
      var(--portal-surface-tint) 10%,
      color-mix(in srgb, var(--portal-raw-black) 80%, var(--ui-chat-surface-background))
    )
  );
  --portal-composer-prompt-ink: var(--portal-text-tertiary);
  /* The composer's high-contrast CTA circle: Talk, Stop and the dictation strip's insert. Ink at .9
     carrying the card's own colour — black-on-white in light, white-on-navy in dark (HADESK-378). */
  --portal-composer-cta-fill: var(--portal-raw-ink-90);
  --portal-composer-cta-ink: var(--portal-composer-fill);
  /* Brand selection: selected destinations, segments, scope chips, choice tiles and the DEFAULT /
     RUNNING chips (856:3444, 1036:7318). */
  --portal-surface-brand-selected: var(--portal-raw-brand-25);
  --portal-spectrum-red: var(--portal-raw-spectrum-red);
  --portal-spectrum-yellow: var(--portal-raw-spectrum-yellow);

  /* Text ladder. Figma steps ink 1 / .8 / .6 / .5 / .4 / .3, but .4 and .3 fail AA for the 12-13px meta
     and labels that use them, so the ladder's floor is 60% ink: the least alpha that keeps readable
     text at every real surface (sidebar, stage, page canvas, cards, popovers, selected rows), with the
     rungs above spaced by contrast rather than alpha (LB-08). */
  --portal-text-primary: var(--ui-base);
  --portal-text-secondary: color-mix(in srgb, var(--ui-base) 70%, transparent);
  --portal-text-tertiary: color-mix(in srgb, var(--ui-base) 64%, transparent);
  --portal-text-quaternary: color-mix(in srgb, var(--ui-base) 60%, transparent);
  /* Notifications tray badges (HADESK-1076): unread is violet ink on a violet tile, read is neutral
     ink on a neutral tile. Both pairs clear 4.5:1 against the card in each mode. */
  --portal-tray-unread-icon: var(--portal-raw-violet-ink-dark);
  --portal-tray-unread-bg: color-mix(in srgb, var(--portal-raw-violet) 26%, transparent);
  --portal-tray-read-icon: var(--portal-text-tertiary);
  --portal-tray-read-bg: color-mix(in srgb, var(--ui-base) 8%, transparent);
  /* A page's breadcrumb trail (HADESK-387): 60% ink at rest, its parent steps 90% ink and underlined
     under the pointer, the current page plain text at the trail's own ink. */
  --portal-breadcrumb-ink: color-mix(in srgb, var(--ui-base) 60%, transparent);
  --portal-breadcrumb-link-ink: color-mix(in srgb, var(--ui-base) 90%, transparent);
  /* The one-line description under a page's H1 (HADESK-387): 72% ink, the same on every page. */
  --portal-page-description-ink: color-mix(in srgb, var(--ui-base) 72%, transparent);
  /* The floor as a layer opacity, for a live line that dims as a whole: full-ink regular text quieted
     by opacity, not a pale ink stacked under a fade (the working row, design review 2026-11-17).
     Never below 60%: a dimmer line stops being readable (LB-08). */
  --portal-text-quiet-opacity: 0.6;
  /* What the rest of the first-time splash fades to while one of its rows is lit (Figma 18924:28709,
     18924:28895: everything but that row dims by a fifth): one value for the card's dimmed ink and,
     inverted, the navigation veil laid around the place the row points at. */
  --portal-backdrop-opacity: 0.8;

  /* Window canvas (rails, titlebar band): the skin's own canvas, else its chrome. Under the launch's
     artwork (portal-artwork.css) it is that artwork's ground instead. */
  --portal-surface-canvas: var(--portal-skin-window, var(--ui-bg-chrome));
  /* The artworks' grounds (Prod - Desktop › Brand 16291:10506, each row's Background fill): brand blue
     under black .94 and white .05 (Vanilla 16292:10768), black .90 (Wing 16292:13812), black .96
     (Angel 16292:17116, Ascend 16292:20301); Karborn lays black .98 on the blue and lightens it with a
     blue .10 filter (16292:35757). Light paints #f2f2f2 under both of its artworks (16292:26683).
     HADESK-861 "After B" darkens the rail's default (Vanilla / no artwork) ground to white .02 /
     black .94 / the brand tint at .20 over the navy, the first rung of the three-column ladder. */
  --portal-artwork-ground-vanilla: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 2%,
    color-mix(
      in srgb,
      var(--portal-raw-black) 94%,
      color-mix(in srgb, var(--portal-surface-tint) 20%, var(--portal-raw-navy))
    )
  );
  --portal-artwork-ground-wing: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(in srgb, var(--portal-raw-black) 90%, var(--portal-surface-tint))
  );
  --portal-artwork-ground-photo: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(in srgb, var(--portal-raw-black) 96%, var(--portal-surface-tint))
  );
  --portal-artwork-ground-karborn: color-mix(
    in srgb,
    var(--portal-surface-tint) 10%,
    color-mix(in srgb, var(--portal-raw-black) 98%, var(--portal-surface-tint))
  );
  --portal-artwork-ground-light: var(--portal-raw-white);
  /* Panels over the artwork are veils, Figma's three-layer fills (top layer first), so the art reads
     through each at its own strength: navy, the brand blue under black, where the previous design
     put chat on a neutral (white 5% on black). The stage of a new chat and a page body
     (Panel/flexible 16292:18060, 16292:19906): white .05 / black .85 / blue .35 (HADESK-861 "After B":
     the stage's #0D0D1C rung, shared by Settings and Connections bodies). */
  --portal-surface-stage-veil: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(in srgb, var(--portal-raw-black) 85%, color-mix(in srgb, var(--portal-surface-tint) 35%, transparent))
  );
  /* A conversation strengthens it to focus the transcript (05 · Workspace/Chat 16292:18949):
     white .05 / black .85 / blue .35 (HADESK-861 "After B"). */
  --portal-surface-stage-veil-conversation: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(in srgb, var(--portal-raw-black) 85%, color-mix(in srgb, var(--portal-surface-tint) 35%, transparent))
  );
  /* The stage flattened onto the canvas: what covers inside a conversation paint (the docked
     composer's floor, overlays on the transcript) where the art itself is not repainted. */
  --portal-surface-stage: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(
      in srgb,
      var(--portal-raw-black) 85%,
      color-mix(in srgb, var(--portal-surface-tint) 35%, var(--portal-surface-canvas))
    )
  );
  /* The chat sidebar's opaque fill (the shared sidebar surface, sheets): its veil flattened onto the
     canvas. HADESK-861 "After B": white .02 / black .85 / blue .30 — the sidebar's #0A0A17 rung,
     between the rail and the stage. */
  --portal-sidebar-background: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 2%,
    color-mix(
      in srgb,
      var(--portal-raw-black) 85%,
      color-mix(in srgb, var(--portal-surface-tint) 30%, var(--portal-surface-canvas))
    )
  );
  /* Routed pages lay their nav and body on the window canvas like chat (06 · Settings/Account
     16292:19723): the band shows the art, the body is the new chat's stage, flattened here for what
     covers it. HADESK-861 "After B" keeps Settings, Connections and every page body on the stage's rung. */
  --portal-page-background: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(
      in srgb,
      var(--portal-raw-black) 85%,
      color-mix(in srgb, var(--portal-surface-tint) 35%, var(--portal-surface-canvas))
    )
  );
  --portal-page-sidebar-background: var(--portal-sidebar-background);
  /* A collection's cards and table on a page body (Library 1163:18113, 1163:18155): white .02 /
     black .50 / blue .10 over the stage. */
  --portal-surface-collection: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 2%,
    color-mix(in srgb, var(--portal-raw-black) 65%, color-mix(in srgb, var(--portal-surface-tint) 10%, transparent))
  );
  /* Menus, popovers, dialogs, drawers, toasts: the solid floating fill (#0D0D1E on dark, #FFFFFF on
     light). Solid, never see-through (LB-08). */
  --portal-surface-elevated: var(--portal-raw-elevated-dark);
  /* Model picker, filter, provider, effort, and help floating menus: opaque #202033 on dark, elevated white on light. */
  --portal-surface-floating: var(--portal-raw-floating-dark);
  /* Cards of grouped rows (1036:7576, 18563:9589): HADESK-861 "After B" lifts them off the page as
     content groups — white .07 / black .55 / blue .20, no outer rim. */
  --portal-surface-card: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 7%,
    color-mix(in srgb, var(--portal-raw-black) 55%, color-mix(in srgb, var(--portal-surface-tint) 20%, transparent))
  );
  /* Global Settings' and Connections' cards share that lifted fill (18563:9589); their dividers
     light/10 and section heads at .8 ink. */
  --portal-settings-card: var(--portal-surface-card);
  --portal-settings-divider: var(--portal-raw-ink-10);
  /* The first-time splash's cards (Onboarding 18695:17163 "Information", the artwork cards): white .02
     / black .60 / blue .20 over the stage. */
  --portal-welcome-card: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 2%,
    color-mix(in srgb, var(--portal-raw-black) 60%, color-mix(in srgb, var(--portal-surface-tint) 20%, transparent))
  );
  /* Hermes' answer to a message held until sign up (18695:18641): the accent at 10%. */
  --portal-surface-brand-card: var(--portal-raw-brand-10);
  /* Status labels (redesign/status-label.tsx): dark wears the solid pill with crisp ink, light the
     pale tint with the deepened ink; every pair is ≥ 4.5:1 in both modes, computed in
     status-label.test.tsx. The waiting names are the settings and agent badges' aliases. */
  --portal-badge-ok-fill: var(--portal-raw-badge-green);
  --portal-badge-ok-ink: var(--portal-raw-pure-white);
  --portal-badge-error-fill: var(--portal-raw-badge-red);
  --portal-badge-error-ink: var(--portal-raw-pure-white);
  --portal-badge-warn-fill: var(--portal-raw-badge-amber-deep);
  --portal-badge-warn-ink: var(--portal-status-attention);
  --portal-badge-neutral-fill: var(--portal-raw-badge-neutral-strong);
  --portal-badge-neutral-ink: var(--portal-raw-badge-neutral-ink);
  --portal-badge-waiting-fill: var(--portal-badge-warn-fill);
  --portal-badge-waiting-ink: var(--portal-badge-warn-ink);
  /* The dark rim inside a colour swatch and a chosen artwork card (18695:18079): black .80. */
  --portal-choice-rim: color-mix(in srgb, var(--portal-raw-black) 80%, transparent);
  --portal-settings-section-ink: color-mix(in srgb, var(--ui-base) 80%, transparent);
  /* The column's Agent settings card (16292:16428): light/5. */
  --portal-settings-link: var(--portal-raw-ink-5);
  /* Neutral selection: list rows, nav rows (1036:7409), with --portal-stroke-selected. */
  --portal-surface-selected: var(--portal-raw-ink-10);
  /* A row under the pointer on a panel, the stage or a card: hover 7%, selected 10%, one level per
     state everywhere (LB-08). */
  --portal-surface-row-hover: var(--portal-raw-ink-7);
  /* Content still loading (skeleton bars, tiles and rows): one quiet ink block on any surface. */
  --portal-surface-skeleton: var(--portal-raw-ink-8);
  /* 30px chrome buttons and the session pill: the band's navy tile, white .05 / black .60 / blue .20
     (16292:15285, 16292:15297), the glyph at .4; hover and pressed brighten a step each. */
  --portal-surface-chrome: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 5%,
    color-mix(in srgb, var(--portal-raw-black) 60%, color-mix(in srgb, var(--portal-surface-tint) 20%, transparent))
  );
  --portal-surface-chrome-hover: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 8%,
    color-mix(in srgb, var(--portal-raw-black) 60%, color-mix(in srgb, var(--portal-surface-tint) 30%, transparent))
  );
  --portal-surface-chrome-pressed: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 10%,
    color-mix(in srgb, var(--portal-raw-black) 60%, color-mix(in srgb, var(--portal-surface-tint) 40%, transparent))
  );
  --portal-text-chrome: var(--portal-raw-ink-40);
  /* The status bar's chips (tab 1262:39845): the band's chrome tile in dark, white .6 in light. */
  --portal-status-chip-fill: var(--portal-surface-chrome);
  /* Your own lines in the HUD's transcript: the brand ink lightened to body-text contrast on its
     navy sheet. One value in both modes; the sheet is always dark. */
  --portal-hud-ink-user: color-mix(in srgb, var(--portal-raw-blue-ink-dark) 55%, var(--portal-raw-pure-white));
  /* The global rail's buttons (Figma 2366:20518): no fill at rest (canvas shows through), 60% rest
     ink, 7% fill on hover, and 10% fill with full ink when selected. */
  --portal-rail-fill: transparent;
  --portal-rail-fill-hover: var(--portal-raw-ink-7);
  --portal-rail-fill-selected: var(--portal-raw-ink-10);
  --portal-rail-ink: var(--portal-raw-ink-60);
  --portal-rail-ink-selected: var(--portal-text-primary);
  /* A list panel's start row (New agent, New routine) wears New chat's slab (16292:15511): light/5, no
     rim; dark/2 on light. */
  --portal-panel-action: var(--portal-raw-ink-5);
  --portal-panel-action-hover: var(--portal-raw-ink-8);
  /* Secondary and icon buttons (877:4189) at rest, hover and pressed: one ink step each. */
  --portal-surface-control: var(--portal-raw-ink-5);
  --portal-surface-control-hover: var(--portal-raw-ink-8);
  --portal-surface-control-pressed: var(--portal-raw-ink-10);
  /* Inputs, search, segmented tracks (895:9670). */
  --portal-surface-field: var(--portal-raw-ink-4);
  /* Select triggers (856:3456). */
  --portal-surface-select: var(--portal-raw-ink-8);
  /* A menu item under the pointer, on the elevated surface. */
  --portal-surface-floating-hover: var(--portal-raw-ink-7);
  /* The modal scrim: a plain dim, never a blur. */
  --portal-surface-scrim: var(--portal-raw-shadow-50);
  /* Danger, one family (1038:7836). The confirm of a destructive dialog (878:7066) is the solid slab
     with white ink (7.3:1); every other destructive mark (outline buttons, menu items, banners) is the
     8% tint with a 50% stroke and the danger ink, which keeps 4.5:1 on that tint: #FF7373 on dark
     (≈7:1), the slab's own red on light (≈6:1). */
  --portal-surface-danger-solid: var(--portal-raw-danger);
  --portal-text-on-danger: var(--portal-raw-pure-white);
  --portal-surface-danger: var(--portal-raw-danger-8);
  --portal-surface-danger-hover: var(--portal-raw-danger-14);
  --portal-surface-danger-pressed: var(--portal-raw-danger-20);
  --portal-stroke-danger: var(--portal-raw-danger-50);
  --portal-text-danger: var(--portal-raw-danger-bright);

  /* Strokes. Card edges, the panel-to-stage edge, page footer rules (1038:7803). */
  --portal-stroke-hairline: var(--portal-raw-ink-10);
  /* Between rows inside a card and under the page tabs (877:4229, 1038:7499): one level, 10%
     (LB-08). */
  --portal-stroke-divider: var(--portal-raw-ink-10);
  /* The chat sidebar's edge and header rule (Var1 147:7470: light/10). */
  --portal-stroke-edge: var(--portal-raw-ink-10);
  --portal-stroke-control: color-mix(in srgb, var(--ui-base) 18%, transparent);
  --portal-stroke-field: color-mix(in srgb, var(--ui-base) 24%, transparent);
  /* Selects, checkbox and radio at rest. */
  --portal-stroke-strong: var(--portal-raw-ink-28);
  --portal-stroke-selected: var(--portal-raw-ink-5);
  --portal-stroke-floating: var(--portal-raw-ink-10);
  /* 1px 14%-ink perimeter stroke for model picker, filter, provider, effort, and help floating menus. */
  --portal-stroke-floating-menu: var(--portal-raw-ink-14);

  /* Status inks, one set for the whole redesign (sidebar machines, dots, chips, page status text):
     online is secondary/green at .6 (1089:8305, the newest sidebar), pending Figma's orange, failed its soft red; each passes
     4.5:1 on its mode's panels. */
  --portal-status-online: var(--portal-raw-green-60);
  --portal-status-pending: var(--portal-raw-orange);
  --portal-status-attention: var(--portal-raw-amber);
  --portal-status-error-ink: var(--portal-raw-danger-soft);
  /* Status badges (components/ui/badge.tsx success / warn): the status ink on a tint of itself, so
     each mode's ink brings its own tint. */
  --portal-badge-online-fill: color-mix(in srgb, var(--portal-status-online) 12%, transparent);
  --portal-badge-pending-fill: color-mix(in srgb, var(--portal-status-pending) 12%, transparent);
  /* Alerts (components/ui/alert.tsx): the redesign card, ink 2 under an ink 5 hairline; the variant
     speaks through its icon's status ink only. */
  --portal-surface-alert: var(--portal-raw-ink-2);
  --portal-stroke-alert: var(--portal-raw-ink-5);
  /* Keycaps (components/ui/kbd.tsx and the New agent row, 1038:7401): ink 4 under a 1px ink 14 rim. */
  --portal-surface-keycap: var(--portal-raw-ink-4);
  --portal-stroke-keycap: var(--portal-raw-ink-14);
  /* GitHub pull-request state inks (chat PR link chips and their hover card): merged violet, open green,
     closed red, draft the muted tertiary ink; each is the swatch set's AA ink for its mode. */
  --portal-pr-merged-ink: var(--portal-raw-violet-ink-dark);
  --portal-pr-open-ink: var(--portal-raw-green-ink-dark);
  --portal-pr-closed-ink: var(--portal-raw-red-ink-dark);
  --portal-pr-draft-ink: var(--portal-text-tertiary);
  /* Messaging platform status chips (HADESK-411, Figma 2937:10668). */
  --msg-chip-good-fill: var(--portal-raw-msg-chip-good-fill);
  --msg-chip-good-ink: var(--portal-raw-msg-chip-good-ink);
  --msg-chip-warn-fill: var(--portal-raw-msg-chip-warn-fill);
  --msg-chip-warn-ink: var(--portal-raw-msg-chip-warn-ink);
  --msg-chip-attention-fill: var(--portal-raw-msg-chip-attention-fill);
  --msg-chip-attention-ink: var(--portal-raw-msg-chip-attention-ink);
  --msg-chip-danger-fill: var(--portal-raw-msg-chip-danger-fill);
  --msg-chip-danger-ink: var(--portal-raw-msg-chip-danger-ink);
  --msg-chip-neutral-fill: var(--portal-raw-msg-chip-neutral-fill);
  --msg-chip-neutral-ink: var(--portal-raw-msg-chip-neutral-ink);
  --msg-chip-brand-fill: var(--portal-surface-brand);
  --msg-chip-brand-ink: var(--portal-text-on-brand);
  --portal-focus-ring-color: var(--portal-text-brand);
  /* Interactive control state fills and strokes. */
  --portal-surface-brand-pressed: color-mix(in srgb, var(--portal-surface-brand) 80%, var(--portal-raw-black));
  --portal-surface-brand-tile-hover: color-mix(in srgb, var(--portal-surface-brand) 85%, var(--portal-raw-black));
  --portal-surface-brand-tile-pressed: color-mix(in srgb, var(--portal-surface-brand) 70%, var(--portal-raw-black));
  --portal-surface-brand-chip-hover: color-mix(in srgb, var(--portal-surface-brand) 85%, var(--portal-text-on-brand));
  --portal-surface-control-toggled: color-mix(in srgb, var(--portal-surface-brand) 22%, transparent);
  --portal-surface-switch-hover: color-mix(in srgb, var(--ui-base) 20%, transparent);
  --portal-stroke-checkbox-hover: color-mix(in srgb, var(--ui-base) 45%, transparent);
  --portal-surface-card-inline: color-mix(in srgb, var(--ui-base) 5%, var(--ui-chat-surface-background));

  /* The chat sidebar, side tool panels and page navs (Panel 16292:18203): white .02 / black .85 /
     blue .30 (HADESK-861 "After B": one rung with the sidebar's own fill), so the art still reads
     through. */
  --portal-sidebar-panel-background: color-mix(
    in srgb,
    var(--portal-raw-pure-white) 2%,
    color-mix(in srgb, var(--portal-raw-black) 85%, color-mix(in srgb, var(--portal-surface-tint) 30%, transparent))
  );
  /* Agent orb cyanotype duotone masks (Figma Artwork 17032:1351). */
  --portal-orb-mask-blue: var(--portal-raw-blue);
  --portal-orb-mask-violet: var(--portal-raw-violet);
  --portal-orb-mask-pink: var(--portal-raw-pink);
  --portal-orb-mask-red: var(--portal-raw-red);
  --portal-orb-mask-orange: var(--portal-raw-orange-deep);
  --portal-orb-mask-yellow: var(--portal-raw-yellow);
  --portal-orb-mask-green: var(--portal-raw-green);
  --portal-orb-mask-cyan: var(--portal-raw-cyan);
  --portal-orb-ring: var(--portal-stroke-hairline);
  /* Page tabs (Foundations 03.1, HADESK-236): 72% rest, 90% hover/selected, 60% count, 20%/90% underline. */
  --portal-tab-ink: color-mix(in srgb, var(--ui-base) 72%, transparent);
  --portal-tab-ink-active: color-mix(in srgb, var(--ui-base) 90%, transparent);
  --portal-tab-count-ink: color-mix(in srgb, var(--ui-base) 60%, transparent);
  --portal-tab-underline-hover: color-mix(in srgb, var(--ui-base) 20%, transparent);
  --portal-tab-underline-active: color-mix(in srgb, var(--ui-base) 90%, transparent);
  /* Global nav sidebar (HADESK-265 / Figma 2660:22050). */
  --portal-nav-brand-ink: color-mix(in srgb, var(--ui-base) 98%, transparent);
  --portal-nav-ink: color-mix(in srgb, var(--ui-base) 72%, transparent);
  --portal-nav-ink-active: color-mix(in srgb, var(--ui-base) 90%, transparent);
  --portal-nav-count-ink: color-mix(in srgb, var(--ui-base) 60%, transparent);
  --portal-nav-fill-hover: var(--portal-raw-ink-5);
  --portal-nav-fill-selected: var(--portal-raw-ink-10);
  --portal-nav-handle-hover: color-mix(in srgb, var(--portal-surface-brand) 60%, transparent);
  --portal-nav-collapse-outline: color-mix(in srgb, var(--portal-surface-brand) 35%, transparent);
  --portal-nav-collapse-tint: color-mix(in srgb, var(--portal-surface-brand) 6%, transparent);
}

/* Light: Brand rev 491 + AA. The same alphas over #f2f2f2; strokes take one step more to stay visible. */
:root[data-shell='portal']:not(.dark) {
  --portal-text-brand: var(--portal-raw-accent-ink-light);
  --portal-loading-subtitle: var(--portal-raw-loading-subtitle-light);
  --portal-thumb-canvas: var(--portal-raw-thumb-canvas-light);
  --portal-thumb-pill: var(--portal-raw-pure-white);
  --portal-thumb-stroke: color-mix(in srgb, var(--ui-base) 12%, transparent);
  --portal-thumb-bar-strong: var(--portal-raw-ink-22);
  --portal-thumb-bar: color-mix(in srgb, var(--ui-base) 12%, transparent);
  --portal-thumb-frame: color-mix(in srgb, var(--ui-base) 12%, transparent);
  --portal-thumb-ring-selected: color-mix(in srgb, var(--portal-text-brand) 10%, transparent);
  --portal-text-danger: var(--portal-raw-danger);
  --portal-surface-brand-selected: var(--portal-raw-brand-12);
  --portal-text-secondary: color-mix(in srgb, var(--ui-base) 80%, transparent);
  --portal-text-tertiary: color-mix(in srgb, var(--ui-base) 72%, transparent);
  --portal-text-quaternary: color-mix(in srgb, var(--ui-base) 64%, transparent);
  --portal-tray-unread-icon: var(--portal-raw-violet);
  --portal-tray-unread-bg: color-mix(in srgb, var(--portal-raw-violet) 12%, transparent);
  --portal-tray-read-icon: var(--portal-text-tertiary);
  --portal-tray-read-bg: color-mix(in srgb, var(--ui-base) 6%, transparent);
  --portal-text-quiet-opacity: 0.64;
  /* A skin without its own canvas gets chrome with 5% ink. */
  --portal-surface-canvas: var(--portal-skin-window, color-mix(in srgb, var(--ui-base) 5%, var(--ui-bg-chrome)));
  /* Light veils are white (16292:27185, 16292:28348, 16292:24306): the new chat's stage and a page body
     at .80, a conversation at .96 under black .02, the sidebar at .98. */
  --portal-surface-stage-veil: color-mix(in srgb, var(--portal-raw-pure-white) 80%, transparent);
  --portal-surface-stage-veil-conversation: color-mix(
    in srgb,
    var(--portal-raw-black) 2%,
    color-mix(in srgb, var(--portal-raw-pure-white) 96%, transparent)
  );
  --portal-surface-stage: color-mix(
    in srgb,
    var(--portal-raw-black) 2%,
    color-mix(in srgb, var(--portal-raw-pure-white) 96%, var(--portal-surface-canvas))
  );
  --portal-sidebar-background: color-mix(in srgb, var(--portal-raw-pure-white) 98%, var(--portal-surface-canvas));
  --portal-page-background: color-mix(in srgb, var(--portal-raw-pure-white) 80%, var(--portal-surface-canvas));
  --portal-sidebar-panel-background: color-mix(in srgb, var(--portal-raw-pure-white) 98%, transparent);
  /* Light's rail (Figma 2366:20518): transparent at rest, 60% glyph ink, 7% hover, 10% selected. */
  --portal-rail-fill: transparent;
  --portal-rail-fill-hover: var(--portal-raw-ink-7);
  --portal-rail-fill-selected: var(--portal-raw-ink-10);
  --portal-rail-ink: var(--portal-raw-ink-60);
  /* Counts need AA on the light canvas and on the 10% selected fill (HADESK-326): 63% clears 4.5:1
     on both; dark keeps the 60% default. */
  --portal-nav-count-ink: color-mix(in srgb, var(--ui-base) 63%, transparent);
  /* Light's band tiles are white .20 on #f2f2f2 (16292:25930), the glyph black .80 at .6. */
  --portal-surface-chrome: color-mix(in srgb, var(--portal-raw-pure-white) 20%, transparent);
  --portal-surface-chrome-hover: var(--portal-raw-ink-5);
  --portal-surface-chrome-pressed: var(--portal-raw-ink-10);
  --portal-text-chrome: color-mix(in srgb, var(--ui-base) 48%, transparent);
  --portal-status-chip-fill: color-mix(in srgb, var(--portal-raw-pure-white) 60%, transparent);
  /* Light's section containers are a borderless 5% black fill over the pale stage (HADESK-379). */
  --portal-surface-card: color-mix(in srgb, var(--portal-raw-black) 5%, transparent);
  --portal-settings-card: color-mix(in srgb, var(--portal-raw-black) 5%, transparent);
  /* Figma draws the onboarding in dark only: light takes a white card and a white rim. */
  --portal-welcome-card: color-mix(in srgb, var(--portal-raw-pure-white) 85%, transparent);
  --portal-choice-rim: color-mix(in srgb, var(--portal-raw-pure-white) 80%, transparent);
  /* Status labels on #f2f2f2: the pale tint carries the deepened ink (status-label.test.tsx). */
  --portal-badge-ok-fill: var(--portal-raw-badge-green-tint);
  --portal-badge-ok-ink: var(--portal-raw-badge-green);
  --portal-badge-error-fill: var(--portal-raw-badge-red-tint);
  --portal-badge-error-ink: var(--portal-raw-badge-red);
  --portal-badge-warn-fill: var(--portal-raw-badge-amber-tint);
  --portal-badge-neutral-fill: var(--portal-raw-badge-neutral-tint);
  --portal-badge-neutral-ink: var(--portal-raw-badge-neutral-ink-strong);
  --portal-composer-fill: color-mix(in srgb, var(--portal-raw-pure-white) 98%, var(--ui-chat-surface-background));
  --portal-panel-action: var(--portal-raw-ink-2);
  --portal-panel-action-hover: var(--portal-raw-ink-5);
  --portal-surface-collection: color-mix(in srgb, var(--portal-raw-black) 5%, transparent);
  --portal-surface-control: var(--portal-raw-ink-3);
  --portal-surface-control-hover: var(--portal-raw-ink-5);
  --portal-surface-control-pressed: var(--portal-raw-ink-8);
  --portal-surface-field: var(--portal-raw-ink-2);
  --portal-surface-select: var(--portal-raw-ink-4);
  --portal-surface-floating-hover: var(--portal-raw-ink-7);
  --portal-surface-scrim: var(--portal-raw-shadow-20);
  --portal-stroke-divider: var(--portal-raw-ink-10);
  --portal-stroke-hairline: var(--portal-raw-ink-10);
  --portal-surface-elevated: var(--portal-raw-elevated-light);
  --portal-surface-floating: var(--portal-surface-elevated);
  --portal-stroke-control: color-mix(in srgb, var(--ui-base) 26%, transparent);
  --portal-stroke-field: color-mix(in srgb, var(--ui-base) 32%, transparent);
  --portal-status-online: var(--portal-raw-mint-deep);
  --portal-status-pending: color-mix(in srgb, var(--portal-raw-orange) 70%, var(--portal-raw-black));
  --portal-status-attention: var(--portal-raw-badge-amber);
  --portal-status-error-ink: var(--portal-raw-danger);
  --portal-pr-merged-ink: var(--portal-raw-violet);
  --portal-pr-open-ink: var(--portal-raw-green-deep);
  --portal-pr-closed-ink: var(--portal-raw-red-ink-light);
  /* Messaging chips on light: the same roles at tint strength, ink deepened for AA. */
  --msg-chip-good-fill: var(--portal-raw-badge-green-tint);
  --msg-chip-good-ink: var(--portal-raw-badge-green);
  --msg-chip-warn-fill: var(--portal-raw-badge-amber-tint);
  --msg-chip-warn-ink: var(--portal-raw-badge-amber);
  --msg-chip-attention-fill: var(--portal-raw-badge-amber-tint);
  --msg-chip-attention-ink: var(--portal-raw-badge-amber);
  --msg-chip-danger-fill: var(--portal-raw-badge-red-tint);
  --msg-chip-danger-ink: var(--portal-raw-badge-red);
  --msg-chip-neutral-fill: var(--portal-raw-badge-neutral-tint);
  --msg-chip-neutral-ink: var(--portal-raw-badge-neutral-ink-strong);
  --msg-chip-brand-fill: var(--portal-raw-brand-12);
  --msg-chip-brand-ink: var(--portal-raw-accent-ink-light);
  --portal-surface-card-inline: color-mix(in srgb, var(--ui-base) 2%, var(--ui-chat-surface-background));
  /* High-contrast light-mode orb masks & swatches for yellow, green, and cyan (HADESK-233). */
  --portal-orb-mask-yellow: var(--portal-raw-orb-yellow-light);
  --portal-orb-mask-green: var(--portal-raw-badge-green);
  --portal-orb-mask-cyan: var(--portal-raw-cyan-ink-light);
}

/* A custom skin — a VS Code Marketplace theme, a local YAML skin, a plugin theme, or any built-in
   that is not the Portal palette (themes/context.tsx sets [data-custom-skin] on the root) — paints
   the redesign out of that theme's own seeds. The Portal skin keeps Figma's navy; here the tint is
   cleared and every surface role the artwork used to supply comes from the theme, so no #0000F2 /
   #0D0D1E navy is ever mixed in. The values are deliberately mode-agnostic: an ink step over the
   theme's own background is a lift on dark and a shade on light, which is how classic paints a skin. */
:root[data-shell='portal'][data-custom-skin] {
  --portal-surface-tint: transparent;
  --portal-surface-canvas: var(--portal-skin-window, var(--ui-bg-chrome));
  --portal-surface-stage: var(--theme-background-seed);
  --portal-page-background: var(--theme-background-seed);
  --portal-sidebar-background: var(--ui-bg-sidebar);
  --portal-page-sidebar-background: var(--portal-sidebar-background);
  --portal-surface-stage-veil: color-mix(in srgb, var(--theme-background-seed) 92%, transparent);
  --portal-surface-stage-veil-conversation: color-mix(in srgb, var(--theme-background-seed) 96%, transparent);
  --portal-composer-fill: var(--ui-bg-elevated);
  --portal-surface-card: color-mix(in srgb, var(--ui-base) 4%, var(--theme-background-seed));
  --portal-settings-card: color-mix(in srgb, var(--ui-base) 4%, var(--theme-background-seed));
  --portal-surface-collection: color-mix(in srgb, var(--ui-base) 3%, var(--theme-background-seed));
  --portal-welcome-card: color-mix(in srgb, var(--ui-base) 5%, var(--theme-background-seed));
  --portal-surface-elevated: var(--ui-bg-elevated);
  --portal-surface-floating: var(--ui-bg-elevated);
  --portal-sidebar-panel-background: var(--portal-sidebar-background);
  /* The loading screen's subtitle stays the theme's own muted ink: the navy slate would tint a
     custom theme blue (HADESK-464). */
  --portal-loading-subtitle: var(--portal-text-secondary);
  --portal-surface-chrome: var(--portal-raw-ink-5);
  --portal-surface-chrome-hover: var(--portal-raw-ink-8);
  --portal-surface-chrome-pressed: var(--portal-raw-ink-10);
  --portal-text-chrome: var(--portal-raw-ink-60);
  --portal-status-chip-fill: var(--portal-surface-chrome);
}

/* Window Glass (macOS default): <body> is the canvas's one painter, tinted with the portal canvas at
   the user's Glass intensity (0 = solid), and portal-artwork.css takes the art off the canvas so the
   native material shows. Scope 'sidebar' (the default) is classic's Finder shape (styles.css): the
   material left of the sidebar's edge (--glass-rail-edge, store/translucency.ts), the opaque canvas
   right of it, so the content column keeps opaque layers under its text. These rules are unlayered on
   purpose: they hold under Glass too (styles.css \`@layer base\`). */
:root[data-shell='portal'][data-hermes-glass] body {
  background: color-mix(in srgb, var(--portal-surface-canvas) var(--translucency-glass-keep, 100%), transparent);
}

:root[data-shell='portal'][data-hermes-glass][data-hermes-glass-scope='sidebar'] body {
  background: linear-gradient(
    to right,
    color-mix(in srgb, var(--portal-surface-canvas) var(--translucency-glass-keep, 100%), transparent)
      var(--glass-rail-edge, 0px),
    var(--portal-surface-canvas) var(--glass-rail-edge, 0px)
  );
}

:root[data-shell='portal'][data-hermes-glass][data-hermes-glass-scope='sidebar'][dir='rtl'] body {
  background: linear-gradient(
    to left,
    color-mix(in srgb, var(--portal-surface-canvas) var(--translucency-glass-keep, 100%), transparent)
      var(--glass-rail-edge, 0px),
    var(--portal-surface-canvas) var(--glass-rail-edge, 0px)
  );
}

/* A page's band is canvas like every other screen's: under Glass it shows the material (a route
   overlay's covered chat is unpainted, contrib/route-cover.tsx), so the band never changes material
   between Chats and a page. */
:root[data-shell='portal'][data-hermes-glass]
  :is([data-slot='page-toolbar'], [data-tree-group][data-zone-page] > [data-panel-header]) {
  background-color: transparent;
}
`,ir=`/* The redesign's design tokens: the ONLY file anything imports (main.tsx, right after styles.css).
   Every block is gated on <html data-shell="portal">, so classic never sees them. Order matters only
   against styles.css: these root rules tie its own \`:root.dark { --ui-text-* … }\` on specificity and
   must come after it. See DESIGN.md "Portal design language". */
@import './raw.css';
@import './color.css';
@import './type.css';
@import './cjk.css';
@import './space.css';
@import './shape.css';
@import './motion.css';
@import './layers.css';
@import './bridge.css';
@import './sidebar.css';
`,ar=`/* Layers (LANGUAGE §4), portal-local: stacking inside the stage and the composer. The app's overlay
   stack (styles.css --z-*) stays authoritative for menus, dialogs and toasts. */
:root[data-shell='portal'] {
  /* The notifications tray's scroll veil, over the list but under its pinned header (HADESK-1076). */
  --portal-layer-tray-veil: 2;
  /* Layout-tree corner-spandrel masks: over layout-cover's z-index: 1 top highlight without clipping. */
  --portal-layer-frame-corners: 2;
  /* The docked composer's own top layer (its spectrum edge over the card). */
  --portal-layer-dock: 5;
  /* What floats over the transcript inside the stage (the conversation header row). */
  --portal-layer-stage-overlay: 20;
  /* Sheets below wide (the chat sidebar, a page panel) and their scrim: over the stage and the band,
     under menus and popovers (z-50), so a row's menu opens over its sheet. The rail joins a compact
     sheet from outside the page layer, so it alone sits just over route pages and z-50 surfaces. */
  --portal-layer-sheet-scrim: 44;
  --portal-layer-sheet: 45;
  --portal-layer-sheet-rail: 51;
  /* Full-page route overlays (Settings, Agents, Routines, …): over the layout frame and root sheet
     scrim, under the global nav resize handle and z-50 sheets, menus, popovers and status bar. */
  --portal-layer-page: 46;
  /* Global nav trailing-edge resize handle: straddles the rail seam over full-page route overlays
     while staying under z-50 modal sheets, menus, popovers and dialogs. */
  --portal-layer-nav-resize: 47;
  /* The status bar stands in the canvas on route pages too, and under the menus and popovers
     opened after it. */
  --portal-layer-status-bar: 50;
  /* A splash row's spotlight on the nav (app/discovery/nav-spotlight.tsx): over the rail, the chat
     sidebar and their sheets, which it points into; it is never hit. */
  --portal-layer-spotlight: 52;
  /* Hover/focus popovers floating beside the sidebar: above sheets and the rail. */
  --portal-layer-popover: 55;
}
`,or=`/* Motion (LANGUAGE §4): fast for hover returns and small state flips, base for disclosures, popovers
   and reveals, slow for drawers and decorative fades; one easing (a quick settle). Navigation, selection,
   panel folds and resizes never animate, hover enters instantly, and every transition stands down
   under prefers-reduced-motion. */
:root[data-shell='portal'] {
  --portal-motion-fast: 120ms;
  --portal-motion-tab: 150ms;
  --portal-motion-base: 180ms;
  --portal-motion-slow: 240ms;
  /* The notifications tray's wing artwork fades in once, with the tray (HADESK-1076). */
  --portal-motion-tray-wing: 600ms;
  --portal-motion-spin: 1.2s;
  --portal-motion-orbit: 2.2s;
  /* The live status glyph's turn advances 24 times a second (29 steps of the 1.2s spin, 53 of the
     2.2s orbit) instead of on every display frame. At 11px a step moves the arc under a pixel, so it
     still reads as a smooth turn, while a 144Hz screen renders the glyph 24 times a second, not 144
     (HADESK-759). Keep each count at its period × 24 and aligned with portal-status-glyph.tsx. */
  --portal-ease-indicator-spin: steps(29);
  --portal-ease-indicator-orbit: steps(53);
  --portal-motion-type-erase-step: 14ms;
  --portal-motion-type-out: 70ms;
  --portal-motion-type-in-step: 32ms;
  --portal-motion-type-in: 260ms;
  --portal-motion-title-reveal: 650ms;
  /* The simplified composer (HADESK-378): its 50px row, the dictation strip's 120ms bar cadence
     and 260ms bar settle, the 3.2s placeholder hold with its 300ms exit, 45ms word stagger and
     260ms first-word delay, and the Talk to Hermes avatar's breathing (5.5s listening, 2.6s
     talking). */
  --portal-motion-dictation-bar: 260ms;
  --portal-motion-placeholder-exit: 300ms;
  --portal-motion-placeholder-in: 300ms;
  --portal-motion-placeholder-stagger: 45ms;
  --portal-motion-placeholder-delay: 260ms;
  --portal-motion-breath: 5.5s;
  --portal-motion-breath-talking: 2.6s;
  /* The avatar's organic border-radius morph (rest / while it talks) and the artwork's drift. */
  --portal-motion-morph: 9s;
  --portal-motion-morph-talking: 6s;
  --portal-motion-drift: 14s;
  --portal-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --portal-ease-type-in: cubic-bezier(0.2, 0.7, 0.2, 1);
  --portal-ease-type-fade: cubic-bezier(0.3, 0.6, 0.4, 1);
  --portal-ease-reveal: cubic-bezier(0.25, 0.8, 0.25, 1);
}
`,sr=`/* Primitives: the only colour literals in the redesign (scripts/check_desktop_design_tokens.py flags a
   colour anywhere else). Theme-independent; the roles in color.css choose among them. An ink step is the
   skin's foreground (--ui-base) at an alpha, so it is right in both modes and every skin. */
:root[data-shell='portal'] {
  /* Figma primary/blue: fills of primary actions, toggles, checked states, the active tab underline. */
  --portal-raw-blue: #0000f2;
  /* The blue lightened to AA for thin marks (rings, links, counts) on navy. */
  --portal-raw-blue-ink-dark: #8585ff;
  /* The loading screen's subtitle (HADESK-464): a cool slate, one step off the ink ladder so the
     brand headline keeps the eye. The light mode's slate is ~6:1 on #f2f2f2. */
  --portal-raw-loading-subtitle-light: #565883;
  /* The dark mode's slate: ~7.9:1 on the navy (#07071a). */
  --portal-raw-loading-subtitle-dark: #9ea0c7;
  /* "Make it yours" (Onboarding 18695:18059): the seven other colours the brand gesture can wear, in
     the swatches' order. Each is a fill, the ink on it, the brand ink on light and the brand ink on
     navy. Deep fills (violet, pink, red, orange) take white ink and are their own light ink; bright
     ones (yellow, green, cyan: Figma's secondary colours as drawn) take the navy ink and a darkened
     light ink. Every set keeps the blue's contrast duties: 4.5:1 for the on-brand ink, the brand ink
     on every light and dark panel, and the text on a brand selection (portal-accent-contrast.test.ts). */
  --portal-raw-violet: #6d28d9;
  --portal-raw-violet-ink-dark: #b79cff;
  --portal-raw-pink: #b0124f;
  --portal-raw-pink-ink-dark: #ff80b0;
  --portal-raw-red: #c40d0d;
  --portal-raw-red-ink-light: #b00c0c;
  --portal-raw-red-ink-dark: #ff8080;
  --portal-raw-orange-deep: #a33f00;
  --portal-raw-orange-ink-dark: #ff9a52;
  --portal-raw-yellow: #f2f200;
  --portal-raw-yellow-ink-light: #666000;
  --portal-raw-orb-yellow-light: #9e7400;
  --portal-raw-green-deep: #086b36;
  --portal-raw-green-ink-dark: #3fd68a;
  --portal-raw-cyan: #00f2f2;
  --portal-raw-cyan-ink-light: #00696b;
  /* The ink on a bright fill: the dark canvas navy (--portal-raw-navy-channels). */
  --portal-raw-navy: #0b0b24;
  /* The accent the brand gesture wears: the blue, or the person's pick (data-portal-accent, below). The
     navy family (veils, panels, the composer card) stays on the blue whatever the accent. */
  --portal-raw-accent: var(--portal-raw-blue);
  --portal-raw-accent-on: var(--portal-raw-white);
  --portal-raw-accent-ink-light: var(--portal-raw-blue);
  --portal-raw-accent-ink-dark: var(--portal-raw-blue-ink-dark);
  /* Figma primary/white: ink on the brand fill. */
  --portal-raw-white: #f2f2f2;
  --portal-raw-pure-white: #fff;
  --portal-raw-black: #000;
  /* The floating fill (menus, popovers, dialogs, drawers, toasts): solid in both modes, never
     see-through (LB-08; Figma 878:6044 #0D0D1E on dark, white on light). */
  --portal-raw-elevated-dark: #0d0d1e;
  --portal-raw-elevated-light: #ffffff;
  /* Appearance thumbnails (HADESK-644): the sidebar-view schematic canvas on light and on dark, and
     the Dark color-mode preview, which keeps its own canvas in both modes so it stays recognizable. */
  --portal-raw-thumb-canvas-light: #f3f3f6;
  --portal-raw-thumb-canvas-dark: #111129;
  --portal-raw-thumb-dark-preview: #0e0e22;
  /* Opaque navy-charcoal for model picker, filter, provider, effort, and benchmark help floating menus on dark. */
  --portal-raw-floating-dark: #202033;
  /* Figma secondary/green (live dots and gradients); at .6 it is the connected / online ink on dark
     (1089:8305). */
  --portal-raw-green: #00f279;
  --portal-raw-green-60: color-mix(in srgb, var(--portal-raw-green) 60%, transparent);
  /* Connected / online ink on light: the green darkened to AA. */
  --portal-raw-mint-deep: #0f6d4a;
  /* Status labels (redesign/status-label.css): each semantic pair is chosen for ≥ 4.5:1 between its
     ink and fill in both modes, computed in status-label.test.tsx. Dark wears the solid pill with
     white (or amber-on-brown) ink; light wears the pale tint with the deepened ink. */
  --portal-raw-badge-green: #007a3d;
  --portal-raw-badge-green-tint: #e6f4ec;
  --portal-raw-badge-red: #b42318;
  --portal-raw-badge-red-tint: #fdecec;
  --portal-raw-badge-amber-deep: #5c3b00;
  --portal-raw-amber: #f2c230;
  --portal-raw-badge-amber: #8a4b00;
  --portal-raw-badge-amber-tint: #fff4e0;
  --portal-raw-badge-neutral-strong: #2b2b3d;
  --portal-raw-badge-neutral-ink: #e8e8f0;
  --portal-raw-badge-neutral-ink-strong: #3f3f46;
  --portal-raw-badge-neutral-tint: #ececef;
  /* Messaging platform status chips (HADESK-411, Figma 2937:10668): the dark-mode solid pills. */
  --portal-raw-msg-chip-good-fill: #005a2e;
  --portal-raw-msg-chip-good-ink: #e2f5ea;
  --portal-raw-msg-chip-warn-fill: #4d4a00;
  --portal-raw-msg-chip-warn-ink: #faf6c8;
  --portal-raw-msg-chip-attention-fill: #6b4000;
  --portal-raw-msg-chip-attention-ink: #fdf0dc;
  --portal-raw-msg-chip-danger-fill: #931a25;
  --portal-raw-msg-chip-danger-ink: #fce7e8;
  --portal-raw-msg-chip-neutral-fill: #4a4a55;
  --portal-raw-msg-chip-neutral-ink: #ededf0;
  /* Figma secondary/orange: pending and warning. */
  --portal-raw-orange: #f27900;
  /* Danger fill and stroke (877:4212, 878:7066, 1038:7836) and its soft status text (877:4312). */
  --portal-raw-danger: #a22a20;
  --portal-raw-danger-soft: #cc8a84;
  /* The danger label on dark (1038:7836): bright enough for 4.5:1 on the danger tint. */
  --portal-raw-danger-bright: #ff7373;
  /* The composer's spectrum edge (906:19872). */
  --portal-raw-spectrum-red: #aa1515;
  --portal-raw-spectrum-yellow: #ddd61c;
  /* The neutral of a hovered sidebar row's gradient (1089:8351): the selected row's brand ramp in
     grayscale. */
  --portal-raw-gray: #797979;
  /* The HUD's transcript sheet: the dark canvas navy as channels, laid at the HUD's own alphas
     (styles.css). Always dark, in both modes: its ink is white over someone else's window. */
  --portal-raw-navy-channels: 11 11 36;
  /* Shadow inks. */
  --portal-raw-shadow-4: rgb(0 0 0 / 0.04);
  --portal-raw-shadow-8: rgb(0 0 0 / 0.08);
  --portal-raw-shadow-20: rgb(0 0 0 / 0.2);
  --portal-raw-shadow-50: rgb(0 0 0 / 0.5);
  /* The workspace frame's top highlight (16292:14463): white at .05. */
  --portal-raw-highlight-5: rgb(255 255 255 / 0.05);
  /* Light's workspace frame shadow ink (16292:23801): a navy at .1. */
  --portal-raw-shadow-navy-10: rgb(18 20 38 / 0.1);
  /* The ink ladder (LANGUAGE §1.1): Figma's light/2, 5, 10, 40 plus the page steps 3, 4, 8, 14, 22, 28
     and the rail's 7 (hover) and 60 (rest ink).
     No other neutral alpha belongs to the language; the off-ladder steps still in use are listed in
     color.css and the "Still to unify" table. */
  --portal-raw-ink-2: color-mix(in srgb, var(--ui-base) 2%, transparent);
  --portal-raw-ink-3: color-mix(in srgb, var(--ui-base) 3%, transparent);
  --portal-raw-ink-4: color-mix(in srgb, var(--ui-base) 4%, transparent);
  --portal-raw-ink-5: color-mix(in srgb, var(--ui-base) 5%, transparent);
  --portal-raw-ink-7: color-mix(in srgb, var(--ui-base) 7%, transparent);
  --portal-raw-ink-8: color-mix(in srgb, var(--ui-base) 8%, transparent);
  --portal-raw-ink-10: color-mix(in srgb, var(--ui-base) 10%, transparent);
  --portal-raw-ink-14: color-mix(in srgb, var(--ui-base) 14%, transparent);
  --portal-raw-ink-20: color-mix(in srgb, var(--ui-base) 20%, transparent);
  --portal-raw-ink-22: color-mix(in srgb, var(--ui-base) 22%, transparent);
  --portal-raw-ink-28: color-mix(in srgb, var(--ui-base) 28%, transparent);
  --portal-raw-ink-40: color-mix(in srgb, var(--ui-base) 40%, transparent);
  --portal-raw-ink-50: color-mix(in srgb, var(--ui-base) 50%, transparent);
  --portal-raw-ink-60: color-mix(in srgb, var(--ui-base) 60%, transparent);
  /* The simplified composer's waveform and its high-contrast CTA (HADESK-378): the dictation bars
     rest at 60 and read 85 once hot; Talk / Stop fill with 90. */
  --portal-raw-ink-85: color-mix(in srgb, var(--ui-base) 85%, transparent);
  --portal-raw-ink-90: color-mix(in srgb, var(--ui-base) 90%, transparent);
  /* The Talk to Hermes avatar's halo (HADESK-378): the prototype's pink, at .28, blurred under the
     face. The one literal the composer needed. */
  --portal-raw-voice-halo: rgb(214 40 110 / 0.28);
  /* Brand tints, in the accent: row selection 8, info banner 10, light brand selection 12, dark brand
     selection 25, info banner stroke 60. */
  --portal-raw-brand-8: color-mix(in srgb, var(--portal-raw-accent) 8%, transparent);
  --portal-raw-brand-10: color-mix(in srgb, var(--portal-raw-accent) 10%, transparent);
  --portal-raw-brand-12: color-mix(in srgb, var(--portal-raw-accent) 12%, transparent);
  --portal-raw-brand-25: color-mix(in srgb, var(--portal-raw-accent) 25%, transparent);
  --portal-raw-brand-60: color-mix(in srgb, var(--portal-raw-accent) 60%, transparent);
  /* Danger tints (1038:7836): the tint 8, its hover and pressed steps 14 and 20, the stroke 50. */
  --portal-raw-danger-8: color-mix(in srgb, var(--portal-raw-danger) 8%, transparent);
  --portal-raw-danger-14: color-mix(in srgb, var(--portal-raw-danger) 14%, transparent);
  --portal-raw-danger-20: color-mix(in srgb, var(--portal-raw-danger) 20%, transparent);
  --portal-raw-danger-50: color-mix(in srgb, var(--portal-raw-danger) 50%, transparent);
  /* The sidebar's agent cards and open chat (HADESK-861 "After B"): the dark palette's cool lavender
     veil for a resting agent, the brand's Cobalt ramp for the open chat, and the deeper solid Bot
     Mode cobalt when that agent's own Bot Chat is the focused tab. The rims are the same inks one
     step brighter than each fill so the card separates from the panel. */
  --portal-raw-agent-idle-from: rgb(135 145 255 / 0.08);
  --portal-raw-agent-idle-to: rgb(255 255 255 / 0.035);
  --portal-raw-agent-idle-rim: rgb(165 172 255 / 0.2);
  --portal-raw-agent-idle-highlight: rgb(190 196 255 / 0.09);
  --portal-raw-agent-chat-from: rgb(64 72 255 / 0.28);
  --portal-raw-agent-chat-to: rgb(44 50 195 / 0.18);
  --portal-raw-agent-chat-rim: rgb(133 138 255 / 0.42);
  --portal-raw-agent-bot-from: #2727b8;
  --portal-raw-agent-bot-to: #191a78;
  --portal-raw-agent-bot-rim: rgb(133 138 255 / 0.55);
  /* The open chat's Solid Slate (HADESK-861 "After B"): a brand-free pill that sits above the
     agent card without borrowing the accent, with the spec's top highlight, rim and drop. */
  --portal-raw-slate-selected: #1f202c;
  --portal-raw-slate-selected-highlight: color-mix(in srgb, var(--portal-raw-white) 14%, transparent);
  --portal-raw-slate-selected-shadow: color-mix(in srgb, var(--portal-raw-black) 45%, transparent);
}

/* The accent picked in "Make it yours" (store/portal-accent.ts). Blue sets no attribute. A block names
   all four: fill, the ink on it, and the brand ink on light and on dark. */
:root[data-shell='portal'][data-portal-accent='violet'] {
  --portal-raw-accent: var(--portal-raw-violet);
  --portal-raw-accent-on: var(--portal-raw-white);
  --portal-raw-accent-ink-light: var(--portal-raw-violet);
  --portal-raw-accent-ink-dark: var(--portal-raw-violet-ink-dark);
}

:root[data-shell='portal'][data-portal-accent='pink'] {
  --portal-raw-accent: var(--portal-raw-pink);
  --portal-raw-accent-on: var(--portal-raw-white);
  --portal-raw-accent-ink-light: var(--portal-raw-pink);
  --portal-raw-accent-ink-dark: var(--portal-raw-pink-ink-dark);
}

:root[data-shell='portal'][data-portal-accent='red'] {
  --portal-raw-accent: var(--portal-raw-red);
  --portal-raw-accent-on: var(--portal-raw-white);
  --portal-raw-accent-ink-light: var(--portal-raw-red-ink-light);
  --portal-raw-accent-ink-dark: var(--portal-raw-red-ink-dark);
}

:root[data-shell='portal'][data-portal-accent='orange'] {
  --portal-raw-accent: var(--portal-raw-orange-deep);
  --portal-raw-accent-on: var(--portal-raw-white);
  --portal-raw-accent-ink-light: var(--portal-raw-orange-deep);
  --portal-raw-accent-ink-dark: var(--portal-raw-orange-ink-dark);
}

:root[data-shell='portal'][data-portal-accent='yellow'] {
  --portal-raw-accent: var(--portal-raw-yellow);
  --portal-raw-accent-on: var(--portal-raw-navy);
  --portal-raw-accent-ink-light: var(--portal-raw-yellow-ink-light);
  --portal-raw-accent-ink-dark: var(--portal-raw-yellow);
}

:root[data-shell='portal'][data-portal-accent='green'] {
  --portal-raw-accent: var(--portal-raw-green);
  --portal-raw-accent-on: var(--portal-raw-navy);
  --portal-raw-accent-ink-light: var(--portal-raw-green-deep);
  --portal-raw-accent-ink-dark: var(--portal-raw-green-ink-dark);
}

:root[data-shell='portal'][data-portal-accent='cyan'] {
  --portal-raw-accent: var(--portal-raw-cyan);
  --portal-raw-accent-on: var(--portal-raw-navy);
  --portal-raw-accent-ink-light: var(--portal-raw-cyan-ink-light);
  --portal-raw-accent-ink-dark: var(--portal-raw-cyan);
}

:root[data-shell='portal'][data-portal-accent='custom'] {
  --portal-raw-accent: var(--portal-custom-fill);
  --portal-raw-accent-on: var(--portal-custom-on);
  --portal-raw-accent-ink-light: var(--portal-custom-light);
  --portal-raw-accent-ink-dark: var(--portal-custom-dark);
}
`,cr=`/* Shape (LANGUAGE §4): the radius says what a thing is. Explicit px: the root's --radius-scalar would
   otherwise land Tailwind's rounded-* between Figma's steps. Elevation is flat: only floating things
   cast a shadow. */
:root[data-shell='portal'] {
  /* The tray's own steps (HADESK-1076): the unread count's 6px rounded rectangle and the 8px card
     badge tile. The notice card itself takes the 10px sheet-card step. */
  --portal-radius-tray-count: 6px;
  --portal-radius-tray-badge: 8px;
  /* The mobile app card's QR tile: the tray's one white square. */
  --portal-radius-tray-qr: 8px;
  /* Chips, counts, segments, tags (877:4186). */
  --portal-radius-chip: 2px;
  /* Buttons, inputs, selects, checkboxes, keycaps, chrome buttons, page-panel rows (1036:7409). */
  --portal-radius-control: 3px;
  /* Cards, tables, banners, menus (1036:7576, 878:6044). */
  --portal-radius-card: 4px;
  /* Media cards and the collections they sit beside (Library 1163:18113: 12px; its table draws 15,
     held to the card's step). */
  --portal-radius-tile: 12px;
  /* Messaging platform drawer cards and banners (HADESK-528, Foundations 06: 10px). */
  --portal-radius-sheet-card: 0.625rem;
  /* Chat content (bubble, tool row, code card) and chat-sidebar rows (491:40655, 147:7470). */
  --portal-radius-surface: 6px;
  /* Popovers, dialogs, choice tiles (616:1685). */
  --portal-radius-floating: 8px;
  /* The outer top corner of panels, the stage and the composer (906:19804). */
  --portal-radius-panel: 9px;
  /* The redesigned composer's one rounded rectangle (HADESK-378). */
  --portal-radius-composer: 0.75rem;
  /* Chat in-transcript connector and catalog-install cards (HADESK-1188): the quiet 16px surface
     the card's rows sit on; the rows carry the dividers, not the card. */
  --portal-radius-connector-card: 1rem;
  /* The composer's 36px icon buttons — plus, mic, ×, ■, Mute, … (HADESK-378, Yuna's 10px). */
  --portal-radius-composer-control: 0.625rem;
  /* The workspace frame: the one card the chat sidebar and the stage (or a page's nav and body) sit
     in, inset from the window (Content 16292:14463). Global Settings' cards round the same
     (Card 16292:16456). */
  --portal-radius-frame: 15px;
  --portal-radius-settings-card: var(--portal-radius-frame);
  /* The Settings column's Agent settings card (16292:16428). */
  --portal-radius-settings-link: 9px;
  /* The Settings column's rows and its search tile (18563:12472, 18563:12431). */
  --portal-radius-settings-nav-row: 9px;
  --portal-radius-settings-search: var(--portal-radius-surface);
  --portal-shadow-settings-link: 0 1px 4px var(--portal-raw-shadow-20);
  /* Switch tracks, swatches, dots. */
  --portal-radius-round: 999px;

  /* The one focus ring: 2px of brand ink as an outline, so it never replaces a control's own stroke
     shadow. Outset by default; a context whose scroller or overflow would clip an outset ring (sidebar,
     page nav) sets --portal-focus-ring-offset to the inset value on its container and every control
     inside follows. */
  --portal-focus-ring-width: 2px;
  --portal-focus-ring-outset: 1px;
  --portal-focus-ring-inset: calc(-1 * var(--portal-focus-ring-width));
  --portal-focus-ring-offset: var(--portal-focus-ring-outset);
  /* Disabled controls and muted inactive chrome (DESIGN.md, "States are derived"). */
  --portal-opacity-disabled: 0.4;

  /* Menus, popovers, dialogs (878:6044): one soft drop shadow. */
  --portal-shadow-floating: 0 8px 24px var(--portal-raw-shadow-50);
  /* The composer card casts none (msg 16292:15670). */
  --portal-shadow-composer: none;
  /* The workspace frame lifted off the artwork (16292:14463): a soft shadow up and around it. */
  --portal-shadow-workspace: 0 -4px 30px var(--portal-raw-shadow-20);
  /* ...and its inner highlight along the top (inner shadow, 16292:14463): white .05, 1px down, 2px soft. */
  --portal-shadow-workspace-highlight: inset 0 1px 2px var(--portal-raw-highlight-5);
}

/* Light has no Figma frame: a lighter, two-step shadow keeps floating surfaces off #f2f2f2 pages. */
:root[data-shell='portal']:not(.dark) {
  --portal-shadow-floating: 0 1px 2px var(--portal-raw-shadow-4), 0 8px 24px var(--portal-raw-shadow-8);
  /* Light's frame shadow falls below it (16292:23801). */
  --portal-shadow-workspace: 0 8px 12px var(--portal-raw-shadow-navy-10);
  --portal-shadow-workspace-highlight: none;
}
`,lr=`/* The chat sidebar (app/chat/sidebar/portal/**), matched to "Prod - Desktop" (Panel 16292:15497,
   04 · Workspace/Agent; light 16292:25093). Where the sidebar draws a state differently from the pages
   (row hover, the open chat, captions, the count pill, keycaps, agent cards) it keeps its own named
   roles here instead of the page roles (DESIGN.md › The chat sidebar is a variant). Change these to
   change the sidebar alone. */
:root[data-shell='portal'] {
  --sessions-pane-width: 21.25rem;
  /* Below this the New-chat split and the agent cards start to truncate (sash drags); the sash
     reaches 40px past the default. */
  --sessions-pane-min-width: 17.5rem;
  --sessions-pane-max-width: 23.75rem;
  /* Dragging the sash this far under the minimum folds the sidebar away (1054:22350), as ⌘B does; a
     drag that stops short of it rests at the minimum. Classic has no such width, so it never folds. */
  --sessions-pane-collapse-width: calc(var(--sessions-pane-min-width) - 4.5rem);
  /* The header (Top 16292:15498): the wordmark and its caption on a 30px inset, 30px under the
     panel's top edge, the search button 28px from its end edge; 24px over New chat (its own 12 plus
     the list's 12px top pad). */
  --portal-sidebar-head-top: 1.875rem;
  --portal-sidebar-head-bottom: 1.5rem;
  --portal-sidebar-head-start: 1.875rem;
  --portal-sidebar-head-end: 1.75rem;
  /* Chats column title (Figma 2659:20401: Oswald Light 32/36, -1px). */
  --portal-sidebar-wordmark-size: 2rem;
  --portal-sidebar-wordmark-line: 2.25rem;
  --portal-sidebar-wordmark-tracking: -1px;
  --portal-sidebar-wordmark-gap: 0.625rem;
  /* The list (Centre 16292:15509): section captions and row text on a 32px inset; New chat and row
     fills bleed 12px past it (the 300px New chat in a 340px panel); 12px between the actions and
     the first section. */
  --portal-sidebar-inset: 2rem;
  --portal-sidebar-bleed: 0.75rem;
  --portal-sidebar-gutter: calc(var(--portal-sidebar-inset) - var(--portal-sidebar-bleed));
  --portal-sidebar-actions-gap: 0.75rem;
  /* A caption sits 10px under what precedes it and 16px over its first row's text; rows are 20px of
     text 16px apart (36 pitch, 04 · Workspace/Agent); an agent's chats are 40px (16292:15602). */
  --portal-sidebar-row: 2rem;
  --portal-sidebar-pin-row: 2.25rem;
  --portal-sidebar-chat-row: 2.5rem;
  --portal-sidebar-row-gap: 0px;
  /* HADESK-467: 4px of background between two lit chat fills. The fills inset by half of it on each
     edge; the rows keep their pitch, so the hit areas stay edge to edge. */
  --portal-sidebar-chat-fill-gap: 0.25rem;
  --portal-sidebar-section-gap: 0.5rem;
  --portal-sidebar-label-top: 0.625rem;
  --portal-sidebar-label-bottom: 0.5rem;
  /* The 5px leading dot, 12px before the title (16px past its box in Figma's item). */
  --portal-sidebar-dot: 0.3125rem;
  --portal-sidebar-dot-gap: 0.75rem;
  /* Tags, ages and statuses: Figma's Nous/Uppercase at 0.6px tracking, on the shared 12px meta step
     (LB-08, HADESK-322: no redesign label under the 11px floor; Figma draws 10). */
  --portal-sidebar-caption: var(--portal-type-meta-size);
  --portal-sidebar-caption-tracking: 0.06em;
  --portal-sidebar-meta-font: var(--portal-font-signal);
  /* Section captions: Nous/Metadata, the mono signal font in sentence case (16292:15526); 14px where
     Figma draws 13, as every 13px UI step (type.css › --portal-type-ui-size). */
  --portal-sidebar-label-font: var(--portal-font-signal);
  --portal-sidebar-label-size: var(--portal-type-ui-size);
  --portal-sidebar-label-line: 1rem;
  --portal-sidebar-label-glyph: 1rem;
  /* Row titles: Nous/Compact at 20px line (16292:15538) — Medium 500 at rest, SemiBold 600 when
     open (HADESK-332). */
  --portal-sidebar-row-weight: 500;
  --portal-sidebar-row-line: 1.25rem;
  --portal-sidebar-hover: var(--portal-raw-ink-4);
  --portal-sidebar-press: color-mix(in srgb, var(--ui-base) 7%, transparent);
  /* Chat rows (1252:38769): the open chat takes the brand selection inside a 1px brand rule
     (HADESK-834), a row under the pointer a 1.5px light/20 rule; ink is full for those, unread chats
     and the flat rows, the floor for an agent's other chats (Figma's .4 fails AA). */
  --portal-sidebar-row-radius: var(--portal-radius-control);
  --portal-sidebar-row-ink: var(--ui-text-primary);
  --portal-sidebar-chat-ink: var(--ui-text-quaternary);
  --portal-sidebar-row-selected-ink: var(--ui-text-primary);
  --portal-sidebar-chat-radius: var(--portal-radius-surface);
  /* HADESK-834: the open chat (pinned or an agent's) takes the pages' AA brand-selection surface,
     so it reads above the agent card, which is only the active container. The inset rule traces
     the pill inside its rounded edge rather than drawing a second box around it. */
  --portal-sidebar-row-selected: var(--portal-surface-brand-selected);
  --portal-sidebar-row-selected-rule: color-mix(in srgb, var(--portal-text-brand) 45%, transparent);
  /* The open chat's inset rule (and, in the dark palette, its lift); a mode or skin replaces the
     whole shadow, never a piece of it. */
  --portal-sidebar-row-selected-shadow: inset 0 0 0 1px var(--portal-sidebar-row-selected-rule);
  --portal-sidebar-row-hover-rule: var(--portal-raw-ink-20);
  --portal-sidebar-row-hover-rule-width: 1.5px;
  --portal-sidebar-card: var(--portal-raw-ink-5);
  /* New chat (16292:15511): 40px, radius 3, light/5 (dark/2 on light), 12px sides, 10px gap, a 16px
     glyph; rimless light/5 keycaps (16292:15520) in the mono font at 11px, 60% ink. The search
     button (16292:15507) is a 30px square on the same fill. */
  --portal-sidebar-action: var(--portal-raw-ink-2);
  --portal-sidebar-action-key: var(--portal-raw-ink-5);
  --portal-sidebar-action-rim: var(--portal-raw-ink-10);
  --portal-sidebar-action-pad: 0.75rem;
  --portal-sidebar-action-gap: 0.625rem;
  --portal-sidebar-action-weight: 500;
  --portal-sidebar-key-font: var(--portal-font-signal);
  --portal-sidebar-key-ink: var(--ui-text-tertiary);
  --portal-sidebar-search-button: var(--portal-row-chrome);
  /* An open machine is one card (set 16292:15581): radius 12, light/2, 5px in from the rows on each
     side, its header 16px over and under its name; its agents 6px inside it. */
  --portal-sidebar-machine-fill: var(--portal-raw-ink-2);
  --portal-sidebar-machine-radius: 12px;
  --portal-sidebar-machine-pad: 0.3125rem;
  --portal-sidebar-machine-head: 2.5rem;
  /* Agent cards (16292:15592; HADESK-505 / HADESK-861 "After B"): radius 9, 10px leading pad + 6px
     inset (16px total leading, matching 16px trailing), 12px over and under, a soft drop shadow and a
     1px top highlight. The resting card is a cool lavender veil; the open chat is the brand's Cobalt
     ramp, and an agent whose own Bot Chat is the focused tab wears the deeper solid Bot Mode cobalt.
     Light: blue .10 / white .80 under a 1px brand rule, the open one brand .35, the others brand .10
     (16292:25188, 16292:25226), the CRT texture at 90%. The fill roles are gradient IMAGE layers: the
     card's ground composites them as a layer, so a flat fill is wrapped the same way. */
  --portal-sidebar-agent-inset: 0.375rem;
  --portal-sidebar-agent-radius: 9px;
  --portal-sidebar-agent-pad-block: 0.75rem;
  --portal-sidebar-agent-pad-start: 0.625rem;
  --portal-sidebar-agent-pad-end: 1rem;
  --portal-sidebar-agent-gap: 0.75rem;
  --portal-sidebar-agent-action-gap: 0.25rem;
  --portal-sidebar-agent-avatar: 2rem;
  --portal-sidebar-agent-avatar-radius: var(--portal-radius-round);
  --portal-sidebar-agent-shadow:
    inset 0 1px 0 var(--portal-raw-agent-idle-highlight),
    0 1px 4px var(--portal-raw-shadow-20);
  --portal-sidebar-agent-fill: linear-gradient(
    135deg,
    var(--portal-raw-agent-idle-from),
    var(--portal-raw-agent-idle-to)
  );
  --portal-sidebar-agent-fill-open: linear-gradient(
    115deg,
    var(--portal-raw-agent-chat-from),
    var(--portal-raw-agent-chat-to)
  );
  --portal-sidebar-agent-fill-bot: linear-gradient(
    125deg,
    var(--portal-raw-agent-bot-from),
    var(--portal-raw-agent-bot-to)
  );
  --portal-sidebar-agent-rule: var(--portal-raw-agent-idle-rim);
  --portal-sidebar-agent-rule-open: var(--portal-raw-agent-chat-rim);
  --portal-sidebar-agent-rule-bot: var(--portal-raw-agent-bot-rim);
  --portal-sidebar-agent-hover: var(--portal-raw-ink-4);
  --portal-sidebar-agent-texture-opacity: 0.05;
  --portal-sidebar-agent-subtitle: var(--ui-text-quaternary);
  /* On the open agent's brand slab the floor needs .7 to hold 4.5:1. */
  --portal-sidebar-agent-subtitle-open: var(--ui-text-secondary);
  /* An agent's chats (list 1250:37633): 6px over and under, rows as wide as the agent's card, the
     dot 24px into the row, the title 22px after it, the age 14px from the row's end. */
  --portal-sidebar-chats-pad: 0.375rem;
  --portal-sidebar-chat-start: 0.75rem;
  --portal-sidebar-chat-end: 0.625rem;
  --portal-sidebar-chat-dot-gap: 0.625rem;
  --portal-sidebar-chat-title: calc(
    var(--portal-sidebar-chat-start) + var(--portal-sidebar-dot) + var(--portal-sidebar-chat-dot-gap)
  );
  /* Branched chat rows (Figma 3159:10891 / 3159:10935): indented 24px from the parent's leading
     edge with zero connector lines/elbows; 32px pill on a 36px pitch (4px gap) and 10px inner
     horizontal padding. */
  --portal-sidebar-branch-indent: 1.5rem;
  --portal-sidebar-branch-row: 2rem;
  --portal-sidebar-branch-gap: 0.25rem;
  --portal-sidebar-branch-pad: 0.625rem;
  /* The corner arrow before a nested chat's title (3159:10935): a 10x11 glyph in a 16px slot,
     tertiary ink quieted to Figma's .42 so the marker reads without competing with the title. */
  --portal-sidebar-branch-arrow-slot: 1rem;
  --portal-sidebar-branch-arrow-ink: color-mix(in srgb, var(--ui-text-tertiary) 42%, transparent);
  /* A draft row's ring and the project draft chat's dot; a read session row draws no dot. */
  --portal-sidebar-dot-ink: var(--ui-text-quaternary);
  /* Captions, tags, subtitles and ages take the ladder's floor where Figma's .3-.4 fail AA. */
  --portal-sidebar-label: var(--ui-text-quaternary);
  --portal-sidebar-meta: var(--ui-text-quaternary);
  --portal-sidebar-green: var(--portal-status-online);
  --portal-sidebar-orange: var(--portal-status-pending);
  /* Device row (HADESK-435): a 6px dot, the name, the folded count, a reserved 88px status slot,
     New agent, and the disclosure at the far right. The dropdown is 300 wide with 16px insets and
     36px detail/action rows; it borrows the sidebar's popover radius and the floating shadow. */
  --portal-device-dot: 0.375rem;
  --portal-device-heading-gap: 0.25rem;
  --portal-device-status-slot: 5.5rem;
  --portal-device-menu-width: 18.75rem;
  --portal-device-menu-radius: var(--portal-sidebar-popover-radius);
  --portal-device-row: 2.25rem;
  --portal-sidebar-amber: var(--portal-status-attention);
  --portal-sidebar-popover-radius: 10px;
  --portal-sidebar-count-fill: var(--portal-raw-brand-25);
  --portal-sidebar-count-radius: 10px;
  /* The usage-stats offer (1370:34567): the agent card's light/5, radius and drop on the sidebar's
     opaque fill, so rows never show through; 16px pads, the text on the list's 32px inset past the
     lattice art, which lightens in at Figma's .8 (light multiplies it in, inverted, so the streak
     reads dark on white). */
  --portal-sidebar-offer-fill: var(--portal-sidebar-card);
  --portal-sidebar-offer-ground: var(--portal-sidebar-background);
  --portal-sidebar-offer-radius: var(--portal-sidebar-agent-radius);
  --portal-sidebar-offer-shadow: var(--portal-sidebar-agent-shadow);
  --portal-sidebar-offer-pad: 1rem;
  --portal-sidebar-offer-gap: 0.75rem;
  --portal-sidebar-offer-text-gap: 0.375rem;
  --portal-sidebar-offer-title-ink: var(--ui-text-primary);
  --portal-sidebar-offer-body-ink: var(--portal-sidebar-meta);
  --portal-sidebar-offer-share-ink: var(--ui-text-primary);
  --portal-sidebar-offer-decline-ink: var(--portal-sidebar-meta);
  --portal-sidebar-offer-art-blend: lighten;
  --portal-sidebar-offer-art-filter: none;
  --portal-sidebar-offer-art-opacity: 0.8;
}

/* Compact (breakpoints.ts: max-width 639.98px): tighter sidebar gutters, header insets, wordmark
   and agent-card padding so headings, touch actions, machine names and agent labels stay legible. */
@media (max-width: 639.98px) {
  :root[data-shell='portal'] {
    --portal-sidebar-head-top: 1rem;
    --portal-sidebar-head-bottom: 1rem;
    --portal-sidebar-head-start: 1rem;
    --portal-sidebar-head-end: 0.75rem;
    --portal-sidebar-wordmark-size: 1.5rem;
    --portal-sidebar-wordmark-line: 1.75rem;
    --portal-sidebar-inset: 1rem;
    --portal-sidebar-bleed: 0.375rem;
    --portal-sidebar-agent-pad-start: 0.5rem;
    --portal-sidebar-agent-pad-end: 0.25rem;
    --portal-sidebar-agent-avatar: 1.75rem;
    --portal-sidebar-agent-gap: 0.5rem;
    --portal-sidebar-agent-action-gap: 0;
    --portal-sidebar-chat-start: 0.5rem;
    --portal-sidebar-chat-end: 0.5rem;
    --portal-device-heading-gap: 0.125rem;
  }
}

/* Touch and pen hide the "Connected" status label in favour of the ellipsis (portal-sidebar.css),
   so the machine header yields its 88px text reserve back to the machine name. */
@media (hover: none), (pointer: coarse) {
  :root[data-shell='portal'] {
    --portal-device-status-slot: 1.75rem;
  }
}

/* Compact spacing (tokens/space.css): pinned rows 30, an agent's chats 32. An explicit Compact
   choice applies on every pointer — touch, pen, or mouse. */
:root[data-shell='portal'][data-portal-density='compact'] {
  --portal-sidebar-pin-row: 1.875rem;
  --portal-sidebar-chat-row: 2rem;
}

/* Sidebar style (store/portal-sidebar-style.ts; cards is the default above). Slim: one 36px line per
   agent card (a 24px tile, 6px over and under) under a 32px machine header. Rows: 28px cards (a 20px
   tile, 4px over and under) under a 28px header, and 32px chat rows. Both lay the card's name and its
   bare chat count on that one line (portal-sidebar.css). */
:root[data-shell='portal'][data-portal-sidebar='slim'] {
  --portal-sidebar-machine-head: 2rem;
  --portal-sidebar-agent-pad-block: 0.375rem;
  --portal-sidebar-agent-avatar: 1.5rem;
  --portal-sidebar-agent-gap: 0.625rem;
}

:root[data-shell='portal'][data-portal-sidebar='rows'] {
  --portal-sidebar-machine-head: 1.75rem;
  --portal-sidebar-agent-pad-block: 0.25rem;
  --portal-sidebar-agent-avatar: 1.25rem;
  --portal-sidebar-agent-gap: 0.5rem;
  --portal-sidebar-chat-row: 2rem;
}

:root[data-shell='portal']:not(.dark) {
  --portal-sidebar-row-selected-rule: color-mix(in srgb, var(--portal-text-brand) 38%, transparent);
  /* Light's cards are one flat blue .10 / white .80 wash: wrapped as a gradient so the card's ground
     can composite it as an image layer in every mode (HADESK-861). */
  --portal-sidebar-agent-fill: linear-gradient(
    color-mix(in srgb, var(--portal-raw-blue) 10%, color-mix(in srgb, var(--portal-raw-pure-white) 80%, transparent)),
    color-mix(in srgb, var(--portal-raw-blue) 10%, color-mix(in srgb, var(--portal-raw-pure-white) 80%, transparent))
  );
  --portal-sidebar-agent-fill-open: var(--portal-sidebar-agent-fill);
  --portal-sidebar-agent-fill-bot: var(--portal-sidebar-agent-fill);
  --portal-sidebar-agent-rule: color-mix(in srgb, var(--portal-raw-blue) 10%, transparent);
  --portal-sidebar-agent-rule-open: color-mix(in srgb, var(--portal-raw-blue) 35%, transparent);
  --portal-sidebar-agent-rule-bot: var(--portal-sidebar-agent-rule-open);
  --portal-sidebar-agent-shadow: 0 0 transparent;
  --portal-sidebar-agent-texture-opacity: 0.9;
  --portal-sidebar-agent-subtitle-open: var(--ui-text-quaternary);
  --portal-sidebar-count-fill: var(--portal-raw-brand-10);
  --portal-sidebar-offer-art-blend: multiply;
  --portal-sidebar-offer-art-filter: invert(1) hue-rotate(180deg);
}

:root.dark[data-shell='portal'] {
  --portal-sidebar-action: var(--portal-raw-ink-5);
}

/* HADESK-861 "After B": Portal's dark sidebar (never a custom skin) paints the open chat Solid Slate
   D — a brand-free pill that reads above the cobalt agent card — with the spec's top highlight, inner
   rim and short drop. It has no backdrop-filter: the fill alone carries the pill. */
:root.dark[data-shell='portal']:not([data-custom-skin]) {
  --portal-sidebar-row-selected: var(--portal-raw-slate-selected);
  --portal-sidebar-row-selected-rule: color-mix(in srgb, var(--portal-raw-white) 16%, transparent);
  --portal-sidebar-row-selected-shadow:
    inset 0 1px 0 var(--portal-raw-slate-selected-highlight),
    inset 0 0 0 1px var(--portal-sidebar-row-selected-rule),
    0 2px 6px var(--portal-raw-slate-selected-shadow);
}

/* Custom skins (Noir, VS Code, YAML skins) drop Portal's blue tint from sidebar agent cards. Their
   open chat reads as a real ink wash with a visible rule (HADESK-834), not the 5% ink a skin's
   low-contrast canvas would swallow. A flat fill is wrapped as a gradient so the card's ground
   composites it as an image layer in every mode (HADESK-861). */
:root[data-shell='portal'][data-custom-skin] {
  --portal-sidebar-row-selected: var(--portal-raw-ink-10);
  --portal-sidebar-row-selected-rule: var(--portal-stroke-control);
  --portal-sidebar-agent-fill: linear-gradient(in srgb, var(--ui-bg-card), var(--ui-bg-card));
  --portal-sidebar-agent-fill-open: linear-gradient(
    in srgb,
    color-mix(in srgb, var(--ui-base) 8%, var(--ui-bg-card)),
    color-mix(in srgb, var(--ui-base) 8%, var(--ui-bg-card))
  );
  --portal-sidebar-agent-fill-bot: var(--portal-sidebar-agent-fill-open);
  --portal-sidebar-agent-rule: var(--portal-stroke-hairline);
  --portal-sidebar-agent-rule-open: var(--portal-stroke-control);
  --portal-sidebar-agent-rule-bot: var(--portal-stroke-control);
}

/* A dark custom skin keeps the theme's own drop shadow, without Portal's lavender top highlight. */
:root.dark[data-shell='portal'][data-custom-skin] {
  --portal-sidebar-agent-shadow: 0 1px 4px var(--portal-raw-shadow-20);
}
`,ur=`/* Space and layout (LANGUAGE §3). Spacing itself is Tailwind's 4px scale (\`gap-3\` = 12px); these are the
   named geometry every page and the shell share. Root-scoped so route overlays and body-portalled
   dialogs, menus and popovers see the shell's geometry. */
:root[data-shell='portal'] {
  /* The global rail and the developer rail: 74px, 15px either side of a 44px button, the inset the
     band's trailing cluster keeps from the window. Figma draws 60 (1036:7202); the owner asked for
     less canvas around the rails, then for a larger hit target around the rail's glyphs. app/shell/titlebar.ts
     mirrors the number for the band's lead. */
  --portal-rail-width: 5rem;
  /* The right developer rail holds 30px chrome buttons (no macOS lights): 52px gives 11px each side. */
  --portal-developer-rail-width: 3.25rem;
  /* What the rail takes from the layout: its width, none on compact, where it rides the sheet. */
  --portal-rail-reserve: var(--portal-rail-width);
  /* The global rail ("Prod - Desktop" rail 16292:15233): no brand badge (its layer is hidden in every
     row), the destinations from 77px down and 15px apart, the developer rail's own start and rhythm
     (Figma draws 90 and 20; two rails of the same buttons then never share a row), clear of the
     macOS traffic lights, which sit in the 60px band above; 44px buttons (a generous target around
     the rail's 24px glyphs), the foot's 40px off the window floor. The band and the developer rail
     keep the 20px chrome glyph; only the global rail's destinations grew (DESIGN.md › Rail). */
  /* The global rail's destinations start clear of the macOS traffic lights, which the native window
     seats at the top of the rail's own column. The workspace frame is no longer held down by a band,
     so this inset alone keeps the lights out of the rail's buttons. */
  --portal-rail-top: 4.9375rem;
  --portal-rail-button: 2.5rem;
  --portal-rail-glyph: 1.25rem;
  --portal-rail-gap: 0.5rem;
  /* The band's and developer rail's chrome glyphs: 20px, the size the global rail's destinations
     carried before their buttons grew. */
  --portal-chrome-glyph: 1.25rem;
  /* A rail menu or popover opens one tight gap past the rail's edge, whatever the rail button's size
     (44px, the touch target too): the distance from the button's end to the rail's, plus that gap. */
  --portal-rail-popover-offset: calc(
    (var(--portal-rail-width) - var(--portal-rail-button)) / 2 + var(--portal-space-tight)
  );
  /* The way back to a folded sidebar or page panel in Simple mode (1061:7816): a 44×40 floating button
     at the stage's top-leading corner, clear of the band. Advanced keeps it in the band. */
  --portal-panel-reveal-width: 2.75rem;
  --portal-panel-reveal-height: 2.5rem;
  --portal-panel-reveal-inset: 1rem;
  --portal-panel-reveal-glyph: 1.125rem;

  /* The responsive model (app/redesign/breakpoints.ts, DESIGN.md › Responsive): compact below 640px,
     medium below 1024px, wide from there. A custom property cannot feed a media query, so there is no
     breakpoint token: every redesign query repeats the literal (max-width: 639.98px / 1023.98px) with
     a comment naming the class. */
  /* Below wide the chat sidebar and page panels are sheets over the stage: the sidebar's width, leaving
     a 56px strip of scrim to tap. Divide (100vw - 3.5rem) by --browser-ui-scale so Webapp zoom > 100%
     keeps the dismiss scrim at 56 screen px instead of clipping past the viewport edge or bloating it. */
  --portal-sheet-width: min(var(--sessions-pane-width), calc((100vw - 3.5rem) / var(--browser-ui-scale, 1)));
  /* The sheet's panel past the rail: the whole sheet on medium (the rail stays in the layout), the
     sheet less the rail on compact (the rail rides the sheet). */
  --portal-sheet-panel-width: calc(var(--portal-sheet-width) - var(--portal-rail-width) + var(--portal-rail-reserve));
  /* The widest a sheet's panel may be: from the rail's edge to the scrim strip. A plugin pane's sheet
     keeps the width the pane declares, up to this. Divided by --browser-ui-scale like the sheet width,
     so Webapp zoom > 100% keeps the plugin sheet and its scrim on screen. */
  --portal-sheet-panel-max-width: calc((100vw - 3.5rem) / var(--browser-ui-scale, 1) - var(--portal-rail-width));
  /* The smallest hit area on a coarse pointer (WCAG 2.5.5); a control's visual may stay smaller. */
  --portal-touch-target: 2.75rem;
  /* The smallest hit area on a fine pointer (WCAG 2.5.8, HADESK-322): every icon and text control is at
     least 24px square, however small its glyph; a dense row keeps its rhythm with negative block
     margins rather than a shrunken target. */
  --portal-target-min: 1.5rem;
  /* A phone's tighter rhythm (compact and short windows): the composer's padding and gaps, its dock's
     floor, and on touch its control rows, whose 44px targets overlap the padding. */
  --portal-space-compact: 0.75rem;
  --portal-space-tight: 0.5rem;
  /* The simplified composer's resting row (HADESK-378). */
  --portal-composer-single-row: 3.125rem;
  --portal-composer-row-touch: 1.75rem;
  /* The browser's safe area (notch, home indicator) once the page is laid out under it
     (viewport-fit=cover, app/redesign/browser-chrome.ts); zero on every other host. The app root is
     inset by it as a whole (portal-shell.css), so only body-portalled surfaces (dialogs) read these. */
  --portal-safe-top: env(safe-area-inset-top, 0px);
  --portal-safe-bottom: env(safe-area-inset-bottom, 0px);
  --portal-safe-start: env(safe-area-inset-left, 0px);
  --portal-safe-end: env(safe-area-inset-right, 0px);
  /* ONE sidebar column for every rail destination: page panels (Agents, Routines, Settings) take the
     chat sidebar's width — the user's sash width once they size it (published by the pane tree as
     --portal-sidebar-width), else its default — so switching destinations never moves the panel edge,
     its divider or the stage's content edge. */
  --portal-panel-width: var(--portal-sidebar-width, var(--sessions-pane-width));
  /* Narrow split route tiles (portal-layout.css <= 48rem): keep list panels readable without crushing detail panes. */
  --portal-panel-width-compact: clamp(11rem, 34cqi, 13rem);
  /* The page-frame contract: a page's content column sits centred in its stage (the frame past the
     page's sidebar panel, where it has one), as the chat column does, and never closer to the
     stage's edges than this inset. Figma left-anchors the column; the owner centres it. */
  --portal-frame-inset: 1.25rem;
  /* The workspace frame's gaps: the content container sits 6px from the window's top, end and floor
     and flush against the global rail's edge on the leading side. Only that outer container rounds
     (15px, --portal-radius-frame); the columns inside it keep square corners and are divided by
     1px hairlines. The same gaps apply on every section, chat or not. */
  --portal-workspace-inset-top: 0.375rem;
  --portal-workspace-inset-end: 0.375rem;
  --portal-workspace-inset-bottom: 0.375rem;
  /* The status bar ("status bar", rev 11/16: Frame 403 1262:39850) stands in the floor under the
     frame: 20px chips 9px apart, 12px off the window's floor and 8px under the frame, whose floor
     gap grows to 40px while the bar is open. Collapsed (1264:40699), its toggle floats 7px inside
     the frame's end corner. Open, it rests a step back so the floor stays quiet, and comes to full
     under the pointer or the keyboard. The step is small: at half ink the readouts could not be
     read over the artwork until the pointer found them. */
  --portal-status-bar-rest-opacity: 0.95;
  --portal-status-bar-height: 1.25rem;
  --portal-status-bar-gap: 0.5625rem;
  --portal-status-bar-floor: 0.75rem;
  --portal-status-bar-open-inset: 2.5rem;
  --portal-status-bar-corner: 0.4375rem;
  --portal-status-bar-glyph: 0.8125rem;
  /* The first-time splash's glyph (Onboarding 18695:17165): 16 on a place's row. */
  --portal-welcome-glyph: 1rem;
  /* The notice strip (app/shell/butterbar.tsx: the terms) is one 24px row at the window's
     floor, under the frame; while it shows, the status bar stands on it rather than over it. */
  --portal-notice-strip-height: 1.5rem;
  /* The one column every rail page shares (Capabilities 919:9281: 980): Agents, Capabilities, Library,
     Routines, Messaging, Webhooks and the Spawn tree all centre it in their stage through the page
     stage contract (portal-pages.css), which is its only reader outside this folder
     (scripts/check_desktop_design_tokens.py). Figma draws forms and details at 840 (1036:7189); the
     owner keeps one width so no heading moves between pages. Then the conversation shared by the
     transcript and the docked composer: as wide as its stage allows, up to 960. The composer's card
     is the column's width and the turns stand inside it by the card's own inset, so a reply starts
     where the composer's text does and a prompt ends inside the card's far edge. Figma draws 440 (chat 16292:16175) and the column was 640; at
     either, a wide window left most of the stage empty beside a narrow column, and dragging the
     sidebar narrower gave the chat nothing. It now takes the room there is, as classic's does, with
     a cap so a line never runs the width of a wide monitor. */
  --portal-column-page: 61.25rem;
  --portal-column-conversation: 60rem;
  --portal-column-conversation-gutter: 1rem;
  --portal-composer-inset: 1.25rem;
  /* The 640 column: the landing's composer before the first message (16292:14822), and what stands
     on the stage in its place (the splashes, the held exchange, the offers over the composer). */
  --portal-column-landing: 40rem;
  /* The developer tool panel's default width (Files, Terminal, Review and Browser share one width,
     redesign/developer-tool-panel.ts): room for an 80-column terminal beside the conversation. */
  --portal-tool-panel-width: 23.75rem;
  /* Dragging the panel's sash this far under its minimum (the Overview tab's 17.5rem floor)
     folds the panel away — the right side's mirror of --sessions-pane-collapse-width — as the
     ⌘\\ toggle does; a drag that stops short rests at the minimum. Classic has no such width,
     so its sash never folds. */
  --developer-tool-panel-collapse-width: calc(17.5rem - 4.5rem);
  /* The least a page's column keeps clear of its stage's sides, when the stage is narrower than the
     column. */
  --page-content-inset: 1.5rem;
  /* How far a sideways scroller's trailing edge fades while more follows (portal-pages.css). */
  --portal-scroll-edge-fade: 1.5rem;
  --page-content-max-width: calc(var(--portal-column-page) + 2 * var(--page-content-inset));
  /* Two-column directory grids (Agents, Connections › Apps, Connections › Messaging) scale their
     column gap with their wrapper's available content width: 24px at 640px, 40px at 800px, and
     64px from 1040px up (HADESK-605). */
  --portal-directory-column-gap: clamp(1.5rem, calc(10cqw - 2.5rem), 4rem);
  /* The app's compact scrollbar (rail, inline code/thinking blocks) vs page-surface scrollbar
     (Settings, Agent Settings, Routines, Library): page scrollers carry a 14px hit lane with a
     transparent 3px border so the visual pill stays 8px while staying easy to grab on Wayland. */
  --portal-scrollbar-size: 0.5rem;
  --portal-page-scrollbar-size: 0.875rem;
  /* What \`scrollbar-gutter: stable\` really reserves beside a page scroller: the size above where the
     browser draws the styled scrollbar, 0 under overlay scrollbars. Measured at boot onto <html>
     (page-scrollbar-gutter.ts); a page stage gives this back, never the size (portal-pages.css). */
  --portal-page-scrollbar-gutter: var(--portal-page-scrollbar-size);
  --portal-page-end-space: 2rem;
  /* The page header (PageHeader, app/redesign/page-header.tsx), one geometry for every routed page so
     its H1 sits at the same y on all of them: 48 from the top of the content area (HADESK-387), a
     title block that always reserves the agent header's 68 (877:4166: 56 tile, or H1 44 + 6 + one
     13px line), 24 to the tabs and from the tabs to the content (877:4166 gap 24), 32h tabs
     (877:4200) and the page rhythm of 24 between sections and after a heading with no tabs. A detail
     page's breadcrumb (12/16 + 8 above the H1) sits inside that 48 band: its container starts at
     --portal-page-top-breadcrumb so the H1 never moves. */
  --portal-page-top: 3rem;
  --portal-page-title-block: 4.25rem;
  --portal-page-header-gap: 1.5rem;
  --portal-page-rhythm: 1.5rem;
  --portal-page-tab-height: 2rem;
  /* The breadcrumb's line and the gap under it: together the band a detail page's trail takes out of
     the page top, so the H1 below it stays at --portal-page-top (0 on compact, where the page top is
     the same 24 the trail needs). */
  --portal-breadcrumb-line: 1rem;
  --portal-breadcrumb-gap: 0.5rem;
  --portal-page-top-breadcrumb: calc(
    var(--portal-page-top) - var(--portal-breadcrumb-line) - var(--portal-breadcrumb-gap)
  );
  /* A page's list panel (Agents, Routines) shares the chat sidebar's and the Settings column's header
     (Top 16292:15498, 16292:16360): its title 30px in and 30px down on a 36px line, its first control
     122px under the panel's top, where New chat and the Settings rows start. */
  --portal-panel-title-top: 1.875rem;
  --portal-panel-title-inset: 1.875rem;
  --portal-panel-title-line: 2.25rem;
  --portal-panel-first-row: 7.625rem;
  /* Global Settings ("Prod - Desktop" 06 · Settings/Account, Panel/flexible 16292:16447) and shared
     page cards (HADESK-379): a 640px column centred in the stage, its header 48px under the stage's
     top (HADESK-387: the same top as every page), or the page top less the breadcrumb band when a
     subpage shows one; every card bleeds 24px (16px under 640px) past the text edge with 8px block
     padding, and rows pad 12px top and bottom with no side padding so every page shares one text
     edge. */
  --portal-settings-column: 40rem;
  --portal-settings-top: 3rem;
  --portal-settings-inset: 1.5rem;
  /* The Messaging platform sheet's card and banner bleed past its text edge (HADESK-528,
     Foundations 02/06): 24px at the 640 sheet, 16px under 640, matching the page's cards. */
  --portal-sheet-bleed: 1.5rem;
  --portal-card-pad-block: 0.5rem;
  --portal-settings-card-pad: 1rem;
  --portal-settings-row-pad: 0.75rem;
  /* The column's panel (Panel 16292:16359): the title on a 30px inset, 30px down, 20px over 40px rows
     4px apart; the Agent settings card 20px under them (16292:16428). */
  --portal-settings-nav-inset: 1.875rem;
  --portal-settings-nav-gap: 0.25rem;
  --portal-settings-related-gap: 1.25rem;
  --portal-settings-link-width: 17.125rem;
  /* Its title is Nous/Identity: 30px on a 36px line (16292:16363). The rows start 122px down: Figma's
     "// META INFO" caption under the title is placeholder copy and not built, its room is kept. */
  --portal-settings-nav-title-line: 2.25rem;
  --portal-settings-nav-head-gap: 3.5rem;
  /* The actions of a dialog or drawer footer (1038:7792): taller than the page's 36px buttons. */
  --portal-dialog-action-height: 2.75rem;
  /* The band's title pill starts 25px past the stage's leading edge (tab 16292:15297 at x 425, the
     stage at 400), after the Back/Forward group. */
  --portal-session-tab-inset: 1.5625rem;
  /* The band's trailing Agent settings (settings-2 16292:15303) steps 13px in from the trailing
     cluster's end, which stands 12px off the window or beside the native caption buttons: 25px from
     the window's end, 10px inside a frame that ends 15px from it. */
  --portal-band-trail-inset: 0.8125rem;
  /* Row heights: 30 chrome buttons (906:19469), 40 panel list rows (1038:7408). */
  --portal-row-chrome: 1.875rem;
  --portal-row-panel: 2.5rem;
  /* What Compact spacing takes off each side of a list row whose height is its padding or its own
     fixed floor (menus, page panel rows, side panel rows, Agents rows): nothing at the default, so
     such a row subtracts it twice from its comfortable size and keeps that size exactly. */
  --portal-row-trim: 0px;

  /* Shared icon glyph box and chat stage/composer/transcript spacing tokens. */
  --portal-icon-size: 1rem;
  --portal-composer-dock-floor: 1.875rem;
  --portal-composer-dock-fade: 1rem;
  /* Zero: the chat bar (Engineer mode) is an in-flow row at the top of the chat column, so the
     transcript reserves no header band. The conversation therefore starts at the column's own top
     edge, and nothing fades beneath a label row that no longer exists. */
  --portal-stage-header-height: 0px;
  /* The Engineer-mode chat bar at the top of the chat column (48px): chat tabs and their \`+\`
     (another chat tab), the status pill, the side-panel toggle and the View menu share one row. */
  --portal-chat-bar-height: 3rem;
  --portal-composer-row: 1.125rem;
  --portal-composer-gap: 1rem;
  --portal-conversation-turn-gap: 1.875rem;
  --portal-conversation-prompt-clearance: 0.75rem;
}

/* Wide monitors (1440px+ / 1760px+): let Settings, Routines, Capabilities, Library, and Agents
   use more horizontal room instead of stranding wide empty margins beside a narrow column. */
@media (min-width: 1440px) {
  :root[data-shell='portal'] {
    --portal-column-page: 72rem;
    --portal-settings-column: 52rem;
  }
}

@media (min-width: 1760px) {
  :root[data-shell='portal'] {
    --portal-column-page: 80rem;
    --portal-settings-column: 58rem;
  }
}

/* Reading width (Settings › Appearance, store/portal-reading-width.ts): comfortable stays 960px,
   wide opens to 1200px, and full uses the entire chat stage width. */
:root[data-shell='portal'][data-portal-reading-width='wide'] {
  --portal-column-conversation: 75rem;
}

:root[data-shell='portal'][data-portal-reading-width='full'] {
  --portal-column-conversation: 100%;
}

/* Over the developer rail, where it has a column, the band's trailing cluster ends on the rail's own
   column of buttons. Only where the band runs to the window's end: beside native caption buttons
   (Windows, Linux) the inset is the cluster's one gap from them, and the rail's column is not under
   it anyway. */
@media (min-width: 640px) {
  :root[data-shell='portal'][data-developer-rail] [data-band-end='window'] {
    --portal-band-trail-inset: 0rem;
  }

  /* Companion to portal-controls.css: when a desktop overlay page scroller starts below the 48px
     self-drawn window controls, collapse its internal page top padding so titles stay at the same y. */
  :root[data-shell='portal'][data-window-controls-end]
    [data-overlay-surface][data-page-surface]:not([data-in-tile])
    :is(.agent-page-scroll, .agent-directory-scroll, .page-stage[data-scrolls], .page-scroll) {
    --portal-page-top: 0px;
    --portal-page-top-breadcrumb: 0px;
  }
}

/* Medium (breakpoints.ts: max-width 1023.98px). */
@media (max-width: 1023.98px) {
  :root[data-shell='portal'] {
    --portal-settings-top: var(--portal-page-top);
  }
}

/* Compact (breakpoints.ts: max-width 639.98px): no rail column, and every page inset is one 16px
   gutter. */
@media (max-width: 639.98px) {
  :root[data-shell='portal'] {
    --portal-composer-inset: var(--portal-space-compact);
    --portal-rail-reserve: 0px;
    --portal-page-top: 1.5rem;
    --portal-frame-inset: 1rem;
    --page-content-inset: 1rem;
    --portal-settings-inset: 1rem;
    --portal-sheet-bleed: 1rem;
  }
}

/* Compact spacing (Settings › Appearance › Spacing, store/portal-density.ts): shorter rows and
   nothing else (the sidebar's rows: tokens/sidebar.css). Every list takes 8px off a row: panel rows
   40 → 32, the row pad of Settings, Routines, Library, Capabilities and Agents rows 12 → 8 a side,
   and the trim the rest subtract. Shell chrome (rail, band, status bar) keeps its geometry. An
   explicit Compact choice applies on every pointer; the browser host's coarse-pointer block below
   still raises the chrome buttons (\`--portal-row-chrome\`) that Compact leaves alone. */
:root[data-shell='portal'][data-portal-density='compact'] {
  --portal-row-panel: 2rem;
  --portal-row-trim: 0.25rem;
  --portal-settings-row-pad: 0.5rem;
  --portal-page-tab-height: var(--portal-row-chrome);
}

/* A coarse pointer on the browser host: chrome buttons (band, rails, pane headers) and panel rows take
   the touch target. Native Desktop keeps its pointer rhythm on any pointer, as classic does. */
@media (hover: none), (pointer: coarse) {
  html[data-hermes-desktop-host='browser'][data-shell='portal'] {
    --portal-row-chrome: var(--portal-touch-target);
    --portal-row-panel: var(--portal-touch-target);
    --portal-page-tab-height: var(--portal-touch-target);
  }
}
`,dr=`/* Tailwind utilities for the redesign's roles, under a \`ds-\` namespace (\`text-ds-caption\`,
   \`rounded-ds-card\`, \`bg-ds-card\`, \`text-ds-text-3\`). Imported by styles.css, the Tailwind entry, so
   the utilities compile with the rest; it holds no values of its own, only reads of the role tokens,
   which exist only under <html data-shell="portal">. Use them in redesign-only markup; mixed markup
   keeps Tailwind's own scale on its classic branch. Tailwind's rounded-* and text-* are not remapped:
   classic primitives rendered inside the redesign depend on them. */
@theme inline {
  --text-ds-caption: var(--portal-type-caption-size);
  --text-ds-caption--line-height: 1.4;
  --text-ds-caption--letter-spacing: var(--portal-tracking-caption);
  --text-ds-chip: var(--portal-type-chip-size);
  --text-ds-chip--line-height: 1.4;
  --text-ds-chip--letter-spacing: var(--portal-tracking-chip);
  --text-ds-micro: var(--portal-type-micro-size);
  --text-ds-micro--line-height: 1.4;
  --text-ds-micro--letter-spacing: var(--portal-tracking-ui);
  --text-ds-meta: var(--portal-type-meta-size);
  --text-ds-meta--line-height: 1.4;
  --text-ds-meta--letter-spacing: var(--portal-tracking-ui);
  --text-ds-ui: var(--portal-type-ui-size);
  --text-ds-ui--line-height: 1.4;
  --text-ds-ui--letter-spacing: var(--portal-tracking-ui);
  --text-ds-body: var(--portal-type-body-size);
  --text-ds-body--line-height: 1.4;
  --text-ds-section: var(--portal-type-section-size);
  --text-ds-section--line-height: 1.1;
  --text-ds-display-lg: var(--portal-type-display-lg-size);
  --text-ds-display-lg--line-height: 1.1;
  --text-ds-display-lg--letter-spacing: var(--portal-tracking-display);
  --text-ds-display-xl: var(--portal-type-display-xl-size);
  --text-ds-display-xl--line-height: 1.1;
  --text-ds-display-xl--letter-spacing: var(--portal-tracking-display);

  --radius-ds-chip: var(--portal-radius-chip);
  --radius-ds-control: var(--portal-radius-control);
  --radius-ds-card: var(--portal-radius-card);
  --radius-ds-surface: var(--portal-radius-surface);
  --radius-ds-floating: var(--portal-radius-floating);
  --radius-ds-panel: var(--portal-radius-panel);

  --color-ds-card: var(--portal-surface-card);
  --color-ds-row-hover: var(--portal-surface-row-hover);
  --color-ds-selected: var(--portal-surface-selected);
  --color-ds-control: var(--portal-surface-control);
  --color-ds-field: var(--portal-surface-field);
  --color-ds-chrome: var(--portal-surface-chrome);
  --color-ds-elevated: var(--portal-surface-elevated);
  --color-ds-brand: var(--portal-surface-brand);
  --color-ds-brand-selected: var(--portal-surface-brand-selected);
  --color-ds-hairline: var(--portal-stroke-hairline);
  --color-ds-divider: var(--portal-stroke-divider);
  --color-ds-stroke-control: var(--portal-stroke-control);
  --color-ds-stroke-field: var(--portal-stroke-field);
  --color-ds-text: var(--portal-text-primary);
  --color-ds-text-2: var(--portal-text-secondary);
  --color-ds-text-3: var(--portal-text-tertiary);
  --color-ds-text-4: var(--portal-text-quaternary);
  --color-ds-brand-ink: var(--portal-text-brand);
  --color-ds-on-brand: var(--portal-text-on-brand);

  /* Status roles (\`text-ds-success\`, \`bg-ds-warning/10\`, \`border-ds-danger/40\`). Unlike the roles
     above they are meant for mixed markup too: shared components wear them in both shells, so each
     falls back, outside the redesign where the portal role is undefined, to classic's own semantic
     ink (\`--ui-green\`, \`--ui-status-warning\` and the skin's \`--dt-destructive\`, from styles.css). */
  --color-ds-success: var(--portal-status-online, var(--ui-green));
  --color-ds-warning: var(--portal-status-attention, var(--ui-status-warning));
  --color-ds-danger: var(--portal-text-danger, var(--dt-destructive));
}
`,fr=`/* Type (LANGUAGE §2). Figma sets Rules Compressed and Aeonik Fono Pro (trial-licensed); the redesign
   ships the bundled SIL OFL stand-ins: Oswald for display, Mona Sans for everything else (licence texts:
   public/licenses/fonts/, copied into dist/). Each is declared in two weight ranges with a gap at 599,
   the label weight beside Asian text (cjk.css), so it draws at exactly 600 there too. Sizes are rem,
   so the user's text-size preference scales them; each size belongs to one role. */
@font-face {
  font-family: 'Oswald';
  font-style: normal;
  font-weight: 200 598;
  font-display: swap;
  src: url('../../../fonts/Oswald.ttf') format('truetype');
}

@font-face {
  font-family: 'Oswald';
  font-style: normal;
  font-weight: 600 700;
  font-display: swap;
  src: url('../../../fonts/Oswald.ttf') format('truetype');
}

@font-face {
  font-family: 'Mona Sans';
  font-style: normal;
  font-weight: 200 598;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('../../../fonts/MonaSans.ttf') format('truetype');
}

@font-face {
  font-family: 'Mona Sans';
  font-style: normal;
  font-weight: 600 900;
  font-stretch: 75% 125%;
  font-display: swap;
  src: url('../../../fonts/MonaSans.ttf') format('truetype');
}

:root[data-shell='portal'] {
  /* A font the person chose in Appearance (\`--dt-font-chosen\`, themes/context.tsx) leads both faces:
     it is there for readability, so it is not left to the theme's stack behind the brand's. */
  /* H1, panel, dialog and drawer titles, the wordmark. */
  --portal-font-display: var(--dt-font-chosen, 'Oswald'), var(--portal-font-cjk,) var(--dt-font-sans);
  /* Every other line of UI. */
  --portal-font-body: var(--dt-font-chosen, 'Mona Sans'), var(--portal-font-cjk,) var(--dt-font-sans);
  /* Raw data only: code, paths, ids, slugs and backend output, where columns and glyph shapes carry
     meaning. The theme's mono, the bundled JetBrains Mono standing in for Aeonik Fono. */
  --portal-font-mono: var(--dt-font-mono);
  /* Signal text drawn in the mono face (Figma's Nous/Uppercase and Nous/Metadata: tags, statuses,
     eyebrows, keycaps, captions, status-bar chips, an agent's own words). It is read, not parsed,
     so a chosen font leads it too; without one it is the mono face Figma draws. */
  --portal-font-signal: var(--dt-font-chosen, var(--dt-font-mono)), var(--portal-font-cjk,) var(--dt-font-mono);

  /* The loading screen's headline (HADESK-464): Oswald Regular, 34px at a wide window, down to 30
     at a narrow one, on the display tracking step. */
  --portal-type-loading-headline-size: clamp(30px, 3.2vw, 34px);
  --portal-tracking-loading-headline: -1px;
  /* Page H1, agent name (1036:7378). */
  --portal-type-display-xl-size: 2.5rem;
  /* Panel title, sub-page H2, dialog and drawer title (1036:7476, 1038:7797). */
  --portal-type-display-lg-size: 1.875rem;
  /* Messaging platform drawer title (HADESK-411, Figma 2937:10668: Oswald Light 36/44). */
  --portal-type-display-md-size: 2.25rem;
  /* Global nav brand mark (HADESK-265 / Figma 2659:20401: Oswald Light 20/24, -1%). */
  --portal-type-display-sm-size: 1.25rem;
  /* Section heading, stat value (1036:7481). */
  --portal-type-section-size: 0.875rem;
  /* Row label, button, tab, input value (label 500, body 400); a dialog's body, its field labels and
     its lists (design review 2026-11-17: 14px body in the redesign). */
  --portal-type-body-size: 0.875rem;
  /* Nav row, sidebar row, menu item, description. Figma draws 13px (1036:7410); the designer asked
     for 14 after seeing it in the app (2026-11-13). */
  --portal-type-ui-size: 0.875rem;
  /* Timestamps, row meta, the composer's model row (906:19738). */
  --portal-type-meta-size: 0.75rem;
  /* Nav counts, tags, the "You" label (1036:7434). */
  --portal-type-micro-size: 0.75rem;
  /* The notifications tray's title and card title (HADESK-1076): Oswald Regular 28/32 over Mona
     Sans 16/22. The rest of the tray rides the 14px body and 12px meta steps. */
  --portal-type-tray-title-size: 1.75rem;
  --portal-type-tray-card-title-size: 1rem;
  /* Keycaps (1038:7401): one step under micro, so ⌘ N sits inside its 20px cap. */
  --portal-type-keycap-size: 0.6875rem;
  /* The simplified composer's own two steps (HADESK-378, Yuna's prototype): the editor is 15/22, the
     queued line and the sub-row's pills ride the prototype's 13. */
  --portal-type-composer-size: 0.9375rem;
  --portal-type-composer-line: 1.375rem;
  --portal-type-compact-size: 0.8125rem;
  /* UPPERCASE group labels, table headers, stat labels, menu labels (1036:7408). */
  --portal-type-caption-size: 0.75rem;
  /* UPPERCASE DEFAULT / RUNNING / EMPTY chips (1036:7318). */
  --portal-type-chip-size: 0.75rem;
  /* The smallest text a field may use on a coarse pointer in the browser: iOS Safari zooms into any
     focused field under 16px (px, not rem: the zoom rule reads CSS pixels). */
  --portal-type-field-touch-min: 16px;

  /* Global Settings (16292:16447): the H1 at Figma's display tracking (Oswald ExtraLight); row labels
     in the 14px body; descriptions in Mona Sans (the mono face is for raw data only). */
  --portal-settings-h1-line: 3rem;
  --portal-settings-h1-tracking: var(--portal-tracking-title);
  --portal-settings-row-label-size: 0.875rem;
  --portal-settings-row-label-line: 1.4;
  /* Section heads: Nous/Compact SemiBold on a 20px line, at the UI step (Figma's 13 drawn at 14). */
  --portal-settings-section-line: 1.25rem;
  --portal-settings-meta-font: var(--portal-font-body);

  /* Weights (HADESK-332): Oswald display headers stay Regular 400; Mona Sans shifts up one step
     (400 -> 500, 500 -> 600, 600/700 unchanged) for legibility on dark surfaces. */
  --portal-weight-display: 400;
  --portal-weight-light: 300;
  --portal-weight-regular: 500;
  --portal-weight-medium: 600;
  --portal-weight-semibold: 600;
  --font-weight-normal: 500;
  --font-weight-medium: 600;

  /* Tracking per role: display headers take -1px (HADESK-332), small UI opens up,
     captions and chips open most. */
  --portal-tracking-title: -1px;
  --portal-tracking-overview: -1px;
  --portal-tracking-display: -1px;
  --portal-tracking-ui: 0.01em;
  --portal-tracking-chip: 0.04em;
  --portal-tracking-caption: 0.06em;
}
`,pr=/^(#{1,6})\s+(.*?)\s*$/;function mr(e){return e.trim().replace(/^\|/,``).replace(/\|$/,``).split(/(?<!\\)\|/).map(e=>e.trim().replace(/\\\|/g,`|`))}var hr=e=>e.every(e=>/^:?-{3,}:?$/.test(e));function gr(e){let t=[],n=[],r=[],i=()=>{if(n.length&&t.push({kind:`paragraph`,text:n.join(` `)}),r.length){let[e,...n]=r;t.push({kind:`table`,table:{head:e,rows:n.filter(e=>!hr(e))}})}n=[],r=[]};for(let t of e){let e=t.trim();e?e.startsWith(`|`)?(n.length&&i(),r.push(mr(e))):(r.length&&i(),n.push(e)):i()}return i(),t}function _r(e,t){let n=e.split(`
`),r=n.findIndex(e=>pr.exec(e)?.[2]===t);if(r<0)return null;let i=pr.exec(n[r])[1].length,a=n.findIndex((e,t)=>t>r&&(pr.exec(e)?.[1].length??1/0)<=i);return gr(n.slice(r+1,a<0?void 0:a))}function vr(e){return e.split(/(`[^`]+`)/).filter(Boolean).map(e=>e.startsWith("`")&&e.endsWith("`")?{code:!0,text:e.slice(1,-1)}:{code:!1,text:e})}var yr=Object.fromEntries(Object.entries(Object.assign({"../tokens/bridge.css":tr,"../tokens/cjk.css":nr,"../tokens/color.css":rr,"../tokens/index.css":ir,"../tokens/layers.css":ar,"../tokens/motion.css":or,"../tokens/raw.css":sr,"../tokens/shape.css":cr,"../tokens/sidebar.css":lr,"../tokens/space.css":ur,"../tokens/tailwind.css":dr,"../tokens/type.css":fr})).map(([e,t])=>[e.replace(/^.*\/([\w-]+)\.css$/,`$1`),t])),br=null;function xr(){return br??=zt(()=>import(`./DESIGN-CD_Yt_HQ.js`).then(e=>_r(e.default,`Still to unify`)??[]),[],import.meta.url),br}var Sr=`Ag`,Cr=`ABC 123`,wr=(e,t)=>CSS.supports(e,t),Tr={color:()=>(0,Q.jsx)(`span`,{className:`ds-swatch`,"data-swatch":``}),duration:()=>(0,Q.jsx)(Er,{}),easing:()=>(0,Q.jsx)(Er,{}),font:()=>(0,Q.jsx)(`span`,{className:`ds-font-sample`,children:Sr}),layer:()=>null,length:()=>(0,Q.jsx)(`span`,{className:`ds-length-bar`}),radius:()=>(0,Q.jsx)(`span`,{className:`ds-radius-sample`}),shadow:()=>(0,Q.jsx)(`span`,{className:`ds-shadow-sample`}),tracking:()=>(0,Q.jsx)(`span`,{className:`ds-tracking-sample`,children:Cr}),"type-size":()=>(0,Q.jsx)(`span`,{className:`ds-type-sample`,children:Sr}),value:()=>null};function Er(){let e=(0,J.c)(1),t;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=(0,Q.jsx)(`span`,{className:`ds-motion-track`,children:(0,Q.jsx)(`span`,{className:`ds-motion-dot`})}),e[0]=t):t=e[0],t}function Dr(e,t,n){let r=(0,J.c)(7),[i,a]=(0,Y.useState)(null),o;r[0]!==t||r[1]!==e?(o=()=>{let n=requestAnimationFrame(()=>{let n=e.current,r=n?getComputedStyle(n).getPropertyValue(t).replace(/\s+/g,` `).trim():``;a(r?{value:r,kind:Zt(t,r,wr)}:null)});return()=>cancelAnimationFrame(n)},r[0]=t,r[1]=e,r[2]=o):o=r[2];let s;return r[3]!==t||r[4]!==e||r[5]!==n?(s=[t,e,n],r[3]=t,r[4]=e,r[5]=n,r[6]=s):s=r[6],(0,Y.useEffect)(o,s),i}function Or(e,t,n){let r=(0,J.c)(7),[i,a]=(0,Y.useState)(``),o;r[0]!==e||r[1]!==t?.kind?(o=()=>{let n=t?.kind===`color`?e.current?.querySelector(`[data-swatch]`):null;a(n?Qt(getComputedStyle(n).backgroundColor):``)},r[0]=e,r[1]=t?.kind,r[2]=o):o=r[2];let s;return r[3]!==e||r[4]!==t||r[5]!==n?(s=[e,t,n],r[3]=e,r[4]=t,r[5]=n,r[6]=s):s=r[6],(0,Y.useEffect)(o,s),i}function kr(e,t){let{base:n,dark:r,light:i}=e.values,a=r??n;return[...i&&i!==a?[`${t.dark}: ${a??`—`}`,`${t.light}: ${i}`]:[a??i??``],...e.overrides.map(e=>`${e.condition}: ${e.value}`)]}function Ar(e){let t=(0,J.c)(35),{copy:n,revision:r,token:i}=e,a=(0,Y.useRef)(null),o=Dr(a,i.name,r),s=Or(a,o,r),c=o?.kind??`value`,l=i.name,u=`var(${i.name})`,d;t[0]===u?d=t[1]:(d={"--ds-specimen":u},t[0]=u,t[1]=d);let f=d,p;t[2]===c?p=t[3]:(p=Tr[c](),t[2]=c,t[3]=p);let m;t[4]===p?m=t[5]:(m=(0,Q.jsx)(`span`,{"aria-hidden":!0,className:`ds-token-specimen`,children:p}),t[4]=p,t[5]=m);let h;t[6]!==n||t[7]!==i.name?(h=n.copyName(i.name),t[6]=n,t[7]=i.name,t[8]=h):h=t[8];let g;t[9]!==h||t[10]!==i.name?(g=(0,Q.jsx)(_,{appearance:`inline`,className:`ds-token-name`,label:h,text:i.name,children:i.name}),t[9]=h,t[10]=i.name,t[11]=g):g=t[11];let v;t[12]===i.note?v=t[13]:(v=i.note&&(0,Q.jsx)(`p`,{className:`ds-token-note`,children:i.note}),t[12]=i.note,t[13]=v);let y;if(t[14]!==s||t[15]!==n||t[16]!==o?.value||t[17]!==i){let e;t[19]!==s||t[20]!==o?.value?(e=e=>e!==s&&e!==o?.value,t[19]=s,t[20]=o?.value,t[21]=e):e=t[21],y=kr(i,n).filter(e).map(jr),t[14]=s,t[15]=n,t[16]=o?.value,t[17]=i,t[18]=y}else y=t[18];let b;t[22]!==y||t[23]!==g||t[24]!==v?(b=(0,Q.jsxs)(`div`,{className:`ds-token-main`,children:[g,v,y]}),t[22]=y,t[23]=g,t[24]=v,t[25]=b):b=t[25];let x=s||o?.value,S;t[26]===x?S=t[27]:(S=(0,Q.jsx)(`code`,{className:`ds-token-value`,children:x}),t[26]=x,t[27]=S);let C;return t[28]!==c||t[29]!==b||t[30]!==S||t[31]!==f||t[32]!==m||t[33]!==i.name?(C=(0,Q.jsxs)(`div`,{className:`ds-token`,"data-kind":c,"data-token":l,ref:a,style:f,children:[m,b,S]}),t[28]=c,t[29]=b,t[30]=S,t[31]=f,t[32]=m,t[33]=i.name,t[34]=C):C=t[34],C}function jr(e,t){return(0,Q.jsx)(`code`,{className:`ds-token-defined`,children:e},`${t}:${e}`)}function Mr(){let{renderedMode:e,themeName:t}=Rt();return`${e}:${t}:${Nt(It)}:${Nt(Bt)}`}var Nr=e=>`ds-tokens-${e}`,Pr=(e,t)=>e.families[t]??`${t}.css`;function Fr(e){let t=(0,J.c)(9),{copy:n,families:r}=e,i=Mr(),a;if(t[0]!==n||t[1]!==r||t[2]!==i){let e;t[4]!==n||t[5]!==i?(e=e=>(0,Q.jsxs)(`section`,{"aria-labelledby":`${Nr(e.file)}-title`,className:`ds-family`,id:Nr(e.file),children:[(0,Q.jsxs)(`header`,{className:`ds-family-head`,children:[(0,Q.jsx)(`h3`,{id:`${Nr(e.file)}-title`,children:Pr(n,e.file)}),(0,Q.jsx)(`span`,{className:`ds-meta`,children:n.tokenCount(e.tokens.length)}),(0,Q.jsxs)(`code`,{className:`ds-source`,children:[`src/app/redesign/tokens/`,e.file,`.css`]}),e.about&&(0,Q.jsx)(`p`,{className:`ds-about`,children:e.about})]}),(0,Q.jsx)(`div`,{className:`ds-token-list`,children:e.tokens.map(e=>(0,Q.jsx)(Ar,{copy:n,revision:i,token:e},e.name))})]},e.file),t[4]=n,t[5]=i,t[6]=e):e=t[6],a=r.map(e),t[0]=n,t[1]=r,t[2]=i,t[3]=a}else a=t[3];let o;return t[7]===a?o=t[8]:(o=(0,Q.jsx)(Q.Fragment,{children:a}),t[7]=a,t[8]=o),o}function Ir(e){let t=(0,J.c)(4),{text:n}=e,r;t[0]===n?r=t[1]:(r=vr(n).map(Lr),t[0]=n,t[1]=r);let i;return t[2]===r?i=t[3]:(i=(0,Q.jsx)(Q.Fragment,{children:r}),t[2]=r,t[3]=i),i}function Lr(e,t){return e.code?(0,Q.jsx)(`code`,{children:e.text},t):(0,Q.jsx)(`span`,{children:e.text},t)}function Rr(e){let t=(0,J.c)(13),{block:n}=e;if(n.kind===`paragraph`){let e;return t[0]===n.text?e=t[1]:(e=(0,Q.jsx)(`p`,{className:`ds-about`,children:(0,Q.jsx)(Ir,{text:n.text})}),t[0]=n.text,t[1]=e),e}let r;t[2]===n.table.head?r=t[3]:(r=n.table.head.map(Vr),t[2]=n.table.head,t[3]=r);let i;t[4]===r?i=t[5]:(i=(0,Q.jsx)(`thead`,{children:(0,Q.jsx)(`tr`,{children:r})}),t[4]=r,t[5]=i);let a;t[6]===n.table.rows?a=t[7]:(a=n.table.rows.map(zr),t[6]=n.table.rows,t[7]=a);let o;t[8]===a?o=t[9]:(o=(0,Q.jsx)(`tbody`,{children:a}),t[8]=a,t[9]=o);let s;return t[10]!==i||t[11]!==o?(s=(0,Q.jsx)(`div`,{className:`ds-table-scroll`,children:(0,Q.jsxs)(`table`,{className:`ds-table`,children:[i,o]})}),t[10]=i,t[11]=o,t[12]=s):s=t[12],s}function zr(e){return(0,Q.jsx)(`tr`,{children:e.map(Br)},e[0])}function Br(e,t){return(0,Q.jsx)(`td`,{children:(0,Q.jsx)(Ir,{text:e})},t)}function Vr(e){return(0,Q.jsx)(`th`,{scope:`col`,children:(0,Q.jsx)(Ir,{text:e})},e)}function Hr(e){let t=(0,J.c)(4),{blocks:n}=e,r;t[0]===n?r=t[1]:(r=n.map(Ur),t[0]=n,t[1]=r);let i;return t[2]===r?i=t[3]:(i=(0,Q.jsx)(Q.Fragment,{children:r}),t[2]=r,t[3]=i),i}function Ur(e,t){return(0,Q.jsx)(Rr,{block:e},t)}var Wr=Yt(yr),Gr=`ds-still-to-unify`,Kr=`ds-content-system`;function qr(e){return[{caption:e.tokens,rows:Wr.map(t=>({id:Nr(t.file),label:Pr(e,t.file)}))},{caption:e.components,rows:[...$t.map(t=>({id:Wn(t),label:e.groups[t]})),{id:Gn,label:e.notShown}]},{rows:[{id:Kr,label:e.contentSystem}]},{rows:[{id:Gr,label:e.stillToUnify}]}]}function Jr(e,t){let n=(0,J.c)(8),[r,i]=(0,Y.useState)(t[0]??``),a;n[0]===t?a=n[1]:(a=t.join(` `),n[0]=t,n[1]=a);let o=a,s;n[2]!==o||n[3]!==e.current?(s=()=>{let t=e.current;if(!t)return;let n=new Set,r=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting?n.add(t.target.id):n.delete(t.target.id);let t=o.split(` `).filter(e=>n.has(e)).at(-1);t&&i(t)},{root:t,rootMargin:`0px 0px -66% 0px`});for(let e of o.split(` `)){let t=document.getElementById(e);t&&r.observe(t)}return()=>r.disconnect()},n[2]=o,n[3]=e.current,n[4]=s):s=n[4];let c;return n[5]!==o||n[6]!==e?(c=[o,e],n[5]=o,n[6]=e,n[7]=c):c=n[7],(0,Y.useEffect)(s,c),r}function Yr(){let e=(0,J.c)(64),t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=[],e[0]=t):t=e[0];let[n,r]=(0,Y.useState)(t),i,a;e[1]===Symbol.for(`react.memo_cache_sentinel`)?(i=()=>{let e=!0;return xr().then(t=>{e&&r(t)}),()=>{e=!1}},a=[],e[1]=i,e[2]=a):(i=e[1],a=e[2]),(0,Y.useEffect)(i,a);let u=ee(),d=(0,Y.useRef)(null),f=qr(u),p=Jr(d,f.flatMap(Zr)),m=Xr,g=u.title,_=o,v=u.contents,y=s,b;e[3]===p?b=e[4]:(b=e=>(0,Q.jsxs)(`div`,{className:`ds-nav-group`,children:[e.caption&&(0,Q.jsx)(c,{children:e.caption}),e.rows.map(e=>(0,Q.jsx)(l,{current:e.id===p,onClick:()=>m(e.id),children:e.label},e.id))]},e.rows[0].id),e[3]=p,e[4]=b);let x=f.map(b),S;e[5]!==y||e[6]!==x?(S=(0,Q.jsx)(y,{children:x}),e[5]=y,e[6]=x,e[7]=S):S=e[7];let C;e[8]!==_||e[9]!==u.contents||e[10]!==S?(C=(0,Q.jsx)(_,{title:v,children:S}),e[8]=_,e[9]=u.contents,e[10]=S,e[11]=C):C=e[11];let w;e[12]!==u.description||e[13]!==u.title?(w=(0,Q.jsx)(h,{description:u.description,title:u.title}),e[12]=u.description,e[13]=u.title,e[14]=w):w=e[14];let T;e[15]===u?T=e[16]:(T=(0,Q.jsx)(er,{copy:u}),e[15]=u,e[16]=T);let E;e[17]===u.tokens?E=e[18]:(E=(0,Q.jsx)(`h2`,{className:`ds-part-title`,children:u.tokens}),e[17]=u.tokens,e[18]=E);let D;e[19]===u.tokensIntro?D=e[20]:(D=(0,Q.jsx)(`p`,{className:`ds-about`,children:u.tokensIntro}),e[19]=u.tokensIntro,e[20]=D);let O;e[21]===u?O=e[22]:(O=(0,Q.jsx)(Fr,{copy:u,families:Wr}),e[21]=u,e[22]=O);let k;e[23]===u.components?k=e[24]:(k=(0,Q.jsx)(`h2`,{className:`ds-part-title`,children:u.components}),e[23]=u.components,e[24]=k);let A;e[25]===u.componentsIntro?A=e[26]:(A=(0,Q.jsx)(`p`,{className:`ds-about`,children:u.componentsIntro}),e[25]=u.componentsIntro,e[26]=A);let j;e[27]===u?j=e[28]:(j=(0,Q.jsx)(Yn,{copy:u}),e[27]=u,e[28]=j);let M;e[29]===u.contentSystem?M=e[30]:(M=(0,Q.jsx)(`h2`,{className:`ds-part-title`,id:`${Kr}-title`,children:u.contentSystem}),e[29]=u.contentSystem,e[30]=M);let N;e[31]===u.contentSystemIntro?N=e[32]:(N=(0,Q.jsx)(`p`,{className:`ds-about`,children:u.contentSystemIntro}),e[31]=u.contentSystemIntro,e[32]=N);let P;e[33]===Symbol.for(`react.memo_cache_sentinel`)?(P=(0,Q.jsx)($n,{}),e[33]=P):P=e[33];let F;e[34]!==M||e[35]!==N?(F=(0,Q.jsxs)(`section`,{"aria-labelledby":`${Kr}-title`,className:`ds-family`,id:Kr,children:[M,N,P]}),e[34]=M,e[35]=N,e[36]=F):F=e[36];let I;e[37]===u.stillToUnify?I=e[38]:(I=(0,Q.jsx)(`h2`,{className:`ds-part-title`,id:`${Gr}-title`,children:u.stillToUnify}),e[37]=u.stillToUnify,e[38]=I);let L;e[39]===u.stillToUnifyIntro?L=e[40]:(L=(0,Q.jsx)(`p`,{className:`ds-about`,children:u.stillToUnifyIntro}),e[39]=u.stillToUnifyIntro,e[40]=L);let R;e[41]===n?R=e[42]:(R=(0,Q.jsx)(Hr,{blocks:n}),e[41]=n,e[42]=R);let z;e[43]!==I||e[44]!==L||e[45]!==R?(z=(0,Q.jsxs)(`section`,{"aria-labelledby":`${Gr}-title`,className:`ds-family`,id:Gr,children:[I,L,R]}),e[43]=I,e[44]=L,e[45]=R,e[46]=z):z=e[46];let B;e[47]!==T||e[48]!==E||e[49]!==D||e[50]!==O||e[51]!==k||e[52]!==A||e[53]!==j||e[54]!==F||e[55]!==z?(B=(0,Q.jsxs)(`div`,{className:`ds-body`,children:[T,E,D,O,k,A,j,F,z]}),e[47]=T,e[48]=E,e[49]=D,e[50]=O,e[51]=k,e[52]=A,e[53]=j,e[54]=F,e[55]=z,e[56]=B):B=e[56];let V;e[57]!==w||e[58]!==B?(V=(0,Q.jsxs)(`div`,{className:`ds-stage page-stage`,"data-scrolls":``,ref:d,children:[w,B]}),e[57]=w,e[58]=B,e[59]=V):V=e[59];let H;return e[60]!==u.title||e[61]!==C||e[62]!==V?(H=(0,Q.jsxs)(`section`,{"aria-label":g,className:`ds-page`,"data-page-surface":``,children:[C,V]}),e[60]=u.title,e[61]=C,e[62]=V,e[63]=H):H=e[63],H}function Xr(e){document.getElementById(e)?.scrollIntoView({block:`start`}),u()}function Zr(e){return e.rows.map(Qr)}function Qr(e){return e.id}function $r(){return a()?(0,Q.jsx)(Yr,{}):(0,Q.jsx)(i,{replace:!0,to:`/`})}export{$r as DesignSystemView};