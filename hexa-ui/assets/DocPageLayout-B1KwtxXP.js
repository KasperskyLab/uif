import{R as d,j as M,r as p,E as J,T as Q,aV as Z,O as ee,aW as te,N as ne,z as oe,aB as T,H as U,aX as ae}from"./iframe-CQjx8IA3.js";import{h as re}from"./blocks-J8dKYMtf.js";import{T as se}from"./TextReducer-B_Ah0P-K.js";import{c as ce,d as ie,e as le,f as de}from"./SubComponents-lU3_fb8u.js";import{u as ue}from"./useTheme-BEKHOijb.js";const pe="_anchorLink_ychui_1",he="_content_ychui_5",me="_navigation_ychui_10",ge="_items_ychui_27",fe="_item_ychui_27",ye="_selected_ychui_45",be="_elementAfter_ychui_55",v={anchorLink:pe,content:he,navigation:me,items:ge,item:fe,selected:ye,elementAfter:be};function V(e){return e.flatMap(t=>[t,...t.children?V(t.children):[]])}function $(e){let t=e.parentElement;for(;t;){const n=getComputedStyle(t);if(/(auto|scroll)/.test(n.overflow+n.overflowY+n.overflowX))return t;t=t.parentElement}return document.documentElement}function ve(e,t){return t===document.documentElement?e.getBoundingClientRect().top+window.scrollY:e.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop}function xe(e,t=24,n="smooth"){const o=document.getElementById(e);if(!o)return;const a=$(o);if(a===document.documentElement){const c=window.scrollY+o.getBoundingClientRect().top-t;window.scrollTo({top:c,behavior:n});return}const s=a.scrollTop+o.getBoundingClientRect().top-a.getBoundingClientRect().top-t;a.scrollTo({top:s,behavior:n})}function ke(e){return e===document.documentElement?{"--nav-offset-top":"24px","--nav-max-height":"calc(100vh - 24px)"}:{"--nav-offset-top":0,"--nav-max-height":`${e.clientHeight-parseFloat(getComputedStyle(e).paddingTop)}px`}}const O=24;function A({item:e,level:t,onClick:n,selected:o}){return d.createElement(ce,{className:M(v.item,o&&v.selected),"data-section":e.id,leftOffset:8+t*20,onClick:n,onKeyDown:a=>a.key==="Enter"?n():void 0,selected:o,tabIndex:0},d.createElement(ie,null,d.createElement(le,{type:"BTR4"},d.createElement(se,{lineClamp:2},e.label))),e.elementAfter&&d.createElement(de,{className:v.elementAfter},e.elementAfter))}function L({items:e,style:t,title:n}){var h;const[o,a]=p.useState((h=e[0])==null?void 0:h.id),[s,c]=p.useState({}),f=p.useRef(null),m=p.useRef(!1);if(p.useEffect(()=>{if(!e.length)return;const r=$(f.current),i=r===document.documentElement?window:r,l=()=>{var B;const g=r.clientHeight,k=r.scrollHeight,R=r.scrollTop,j=R+g>=k-64,x=V(e);let b="";if(j&&x.length>0)b=x[x.length-1].id;else{const S=R+O;b=(B=x[0])==null?void 0:B.id;for(const w of x){const E=document.getElementById(w.id);if(!E)continue;if(ve(E,r)<=S)b=w.id;else break}}a(S=>{var w,E,N;return S!==b&&!m.current&&(b===x[0].id?(w=f.current)==null||w.scrollTo({top:0,behavior:"smooth"}):(N=(E=f.current)==null?void 0:E.querySelector(`[data-section="${b}"]`))==null||N.scrollIntoView({behavior:"smooth",block:"nearest"})),b})},u=()=>{m.current=!1};return i.addEventListener("scroll",l),i.addEventListener("scrollend",u),l(),c(ke(r)),()=>{i.removeEventListener("scroll",l),i.removeEventListener("scrollend",u)}},[e]),!e.length)return null;function y(r,i=0){return d.createElement(d.Fragment,{key:r.id},d.createElement(A,{item:r,level:i,onClick:()=>{m.current=!0,xe(r.id,O)},selected:r.id===o}),r.children&&r.children.map(l=>y(l,i+1)))}return d.createElement(J,{getPopupContainer:r=>r.parentElement},d.createElement("nav",{ref:f,className:v.navigation,style:{...t,...s}},n&&d.createElement(Q,{type:"BTM3"},n),d.createElement("div",{className:v.items},e.map(r=>y(r)))))}function I({children:e,className:t,items:n,title:o,...a}){return d.createElement("div",{...a,className:M(v.anchorLink,t)},d.createElement("div",{className:v.content},e),d.createElement(L,{items:n,title:o}))}try{A.displayName="NavigationItem",A.__docgenInfo={description:"",displayName:"NavigationItem",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/anchor-navigation/AnchorNavigation.tsx",methods:[],props:{item:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"item",required:!0,tags:{},type:{name:"AnchorItem"}},level:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"level",required:!0,tags:{},type:{name:"number"}},selected:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"selected",required:!0,tags:{},type:{name:"boolean"}},onClick:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"onClick",required:!0,tags:{},type:{name:"() => void"}}},tags:{}}}catch{}try{L.displayName="Navigation",L.__docgenInfo={description:"",displayName:"Navigation",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/anchor-navigation/AnchorNavigation.tsx",methods:[],props:{items:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"items",required:!0,tags:{},type:{name:"AnchorItem[]"}},title:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"Navigation panel title",name:"title",required:!1,tags:{},type:{name:"string"}},style:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"style",required:!1,tags:{},type:{name:"CSSProperties"}}},tags:{}}}catch{}try{I.displayName="AnchorNavigation",I.__docgenInfo={description:"",displayName:"AnchorNavigation",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/anchor-navigation/AnchorNavigation.tsx",methods:[],props:{items:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"items",required:!0,tags:{},type:{name:"AnchorItem[]"}},title:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"Navigation panel title",name:"title",required:!1,tags:{},type:{name:"string"}},style:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"style",required:!1,tags:{},type:{name:"CSSProperties"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"Page content",name:"children",required:!0,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/anchor-navigation/types.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const we="h3, h4, h5, h6",G="h2, h3, h4, h5, h6",Ee=".docs-story, .hexa-docs-editor, .skip-toc, .docblock-argstable",Te=e=>e.trim().toLowerCase().replace(/[^a-z0-9\u0400-\u04ff\s-]/gi,"").replace(/\s+/g,"-").replace(/-+/g,"-"),K=e=>!!e.closest(Ee),F=(e,t)=>{let n=e.id;if(!n){const o=Number(e.tagName.slice(1)),a=(e.textContent||"").trim(),s=Te(a)||`section-${o}`;n=s;let c=2;for(;t.has(n);)n=`${s}-${c}`,c+=1;e.id=n}return t.add(n),n},_e=e=>{const t=e.querySelectorAll(we),n=new Set;return Array.from(t).filter(o=>!K(o)).map(o=>{const a=Number(o.tagName.slice(1)),s=(o.textContent||"").trim();return s?{id:F(o,n),text:s,depth:a}:null}).filter(o=>o!==null)},Se=24,W=e=>{var t;(t=document.querySelector(`.hexa-docs-content [id$="-tab-${CSS.escape(e)}"]`))==null||t.click()},Ne=(e,t="smooth")=>{const n=document.getElementById(decodeURIComponent(e));if(!n)return!1;const o=n.closest(".ant-tabs-tabpane");if(o&&!o.classList.contains("ant-tabs-tabpane-active"))return!1;const a=$(n),s=Se;if(a===document.documentElement){const c=window.scrollY+n.getBoundingClientRect().top-s;window.scrollTo({top:c,behavior:t})}else{const c=a.scrollTop+n.getBoundingClientRect().top-a.getBoundingClientRect().top-s;a.scrollTo({top:c,behavior:t})}return!0},Ce=(e,t,n=40,o=100,a="auto")=>{t&&W(t);let s=0;const c=()=>{Ne(e,a)||s>=n||(s+=1,window.setTimeout(c,o))};c()},Ae=(e,t)=>{if(t){Ce(t,e);return}e&&W(e)},Le="/iframe.html",z=e=>e.pathname.endsWith(Le),H=e=>{const t=new URL(e.href);if(!z(e))return t;const n=t.searchParams.get("id");if(!n)return t;const a=(t.searchParams.get("viewMode")??"story")==="docs"?`/docs/${n}`:`/story/${n}`,s=new URL(`${t.origin}/`);return s.searchParams.set("path",a),s},Ie=()=>{try{if(window.parent!==window&&window.parent.location.origin===window.location.origin){const e=H(window.parent.location);if(!z(window.parent.location))return e}}catch{}return H(window.location)},$e=e=>{let t=e.replace(/^#/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{};const n=t.indexOf("/");return n===-1?{sectionId:t}:{tabKey:t.slice(0,n),sectionId:t.slice(n+1)||void 0}},De=(e,t)=>{const n=Ie();return n.hash=t?`${t}/${e}`:e,n.toString()},Re=()=>{try{if(window.parent!==window&&window.parent.location.origin===window.location.origin)return window.parent.location.hash||window.location.hash}catch{}return window.location.hash},_="hexa-docs-heading-anchor",Y="hexa-docs-heading-row",D="hexa-docs-heading-link",Be=2e3,Oe=150,He='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M8.0436 2.4231c1.528-1.528 4.0055-1.528 5.5335 0s1.528 4.0055 0 5.5335l-1.71 1.71a.65.65 0 1 1-.9192-.9193l1.71-1.71c1.0203-1.0203 1.0203-2.6746 0-3.695s-2.6747-1.0203-3.695 0l-1.729 1.729a.65.65 0 0 1-.9192-.9193zm2.1419 3.3916a.65.65 0 0 1 0 .9193l-3.4512 3.4512a.65.65 0 1 1-.9192-.9192l3.4512-3.4513a.65.65 0 0 1 .9192 0M5.0627 7.2425a.65.65 0 1 0-.9192-.9192L2.4234 8.0434c-1.528 1.528-1.528 4.0054 0 5.5334s4.0054 1.5281 5.5334.0001l1.7106-1.7107a.65.65 0 1 0-.9192-.9192l-1.7106 1.7106c-1.0204 1.0204-2.6747 1.0204-3.695 0s-1.0203-2.6746 0-3.695z"/></svg>',C=(e,t)=>{e.classList.toggle("hexa-docs-heading-link--copied",t),e.setAttribute("aria-label",t?"Ссылка скопирована":"Скопировать ссылку на раздел")},Pe=async e=>{var n;if((n=navigator.clipboard)!=null&&n.writeText)try{await navigator.clipboard.writeText(e);return}catch{}const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();try{if(!document.execCommand("copy"))throw new Error("execCommand copy failed")}finally{document.body.removeChild(t)}},P=e=>{const t=document.createElement("button");return t.type="button",t.className=D,t.setAttribute("data-heading-id",e),t.setAttribute("aria-label","Скопировать ссылку на раздел"),t.innerHTML=He,t},qe=e=>(e==null?void 0:e.classList.contains(_))===!0||(e==null?void 0:e.classList.contains(Y))===!0,Me=(e,t)=>{var c,f;let n=e.parentElement;qe(n)?n.className=_:(n=document.createElement("div"),n.className=_,e.replaceWith(n),n.append(e,P(t)));const o=n.querySelector(`.${D}`)??(()=>{const m=P(t);return n.append(m),m})();o.getAttribute("data-heading-id")!==t&&o.setAttribute("data-heading-id",t);const a=e.closest(".ant-tabs-tabpane"),s=(f=(c=a==null?void 0:a.getAttribute("aria-labelledby"))==null?void 0:c.match(/-tab-(.+)$/))==null?void 0:f[1];return s?o.setAttribute("data-tab-key",s):o.removeAttribute("data-tab-key"),o.nextElementSibling!==e&&n.insertBefore(o,e),o},Ue=e=>{const t=new Set;e.querySelectorAll(G).forEach(n=>{if(K(n))return;const o=F(n,t);Me(n,o)})},Ve=e=>{e.querySelectorAll(`.${_}, .${Y}`).forEach(t=>{const n=t.querySelector(G);n?t.replaceWith(n):t.remove()})},Ge=e=>{p.useEffect(()=>{var r;const t=e.current;if(!t)return;const n=new WeakMap,o=async(i,l)=>{try{const u=l.getAttribute("data-tab-key")||void 0;await Pe(De(i,u)),C(l,!0);const g=n.get(l);g!==void 0&&clearTimeout(g),n.set(l,setTimeout(()=>{C(l,!1)},Be))}catch{C(l,!1)}},a=i=>{const l=i.target;if(!(l instanceof Element))return;const u=l.closest(`.${D}`);if(!u||!t.contains(u))return;const g=u.getAttribute("data-heading-id");g&&(i.preventDefault(),i.stopPropagation(),o(g,u))},s=()=>{const{tabKey:i,sectionId:l}=$e(Re());Ae(i,l)};let c;const f=()=>{c!==void 0&&clearTimeout(c),c=setTimeout(()=>{y()},Oe)},m=new MutationObserver(f),y=()=>{m.disconnect(),Ue(t),m.observe(t,{childList:!0,subtree:!0})};t.addEventListener("click",a),y(),s();const h=()=>s();window.addEventListener("hashchange",h);try{(r=window.parent)==null||r.addEventListener("hashchange",h)}catch{}return()=>{var i;m.disconnect(),c!==void 0&&clearTimeout(c),t.removeEventListener("click",a),window.removeEventListener("hashchange",h);try{(i=window.parent)==null||i.removeEventListener("hashchange",h)}catch{}Ve(t)}},[e])},Ke=["/story/","/docs/"],Fe=e=>{try{const t=new URL(e,window.location.href).searchParams.get("path");if(!t)return null;const n=Ke.find(a=>t.startsWith(a));return n&&t.slice(n.length).split(/[?&#]/)[0]||null}catch{return null}},We=e=>{p.useEffect(()=>{const t=e.current;if(!t)return;const n=o=>{if(o.defaultPrevented||o.button!==0||o.metaKey||o.ctrlKey||o.shiftKey||o.altKey)return;const a=o.target;if(!(a instanceof Element))return;const s=a.closest("a");if(!s||!t.contains(s))return;const c=Fe(s.getAttribute("href")||"");c&&(o.preventDefault(),Z({storyId:c}))};return t.addEventListener("click",n),()=>{t.removeEventListener("click",n)}},[e])},{GLOBALS_UPDATED:q}=__STORYBOOK_MODULE_CORE_EVENTS__,ze=e=>{if(!e)return{};try{const[t]=e.componentStories();if(t)return e.getStoryContext(t).globals??{}}catch{}return{}},X=()=>{const e=p.useContext(re),[t,n]=p.useState(()=>ze(e));return p.useEffect(()=>{if(!(e!=null&&e.channel))return;const o=({globals:a})=>{n(a)};return e.channel.on(q,o),()=>{e.channel.off(q,o)}},[e]),t},Ye=e=>Object.values(ee).includes(e),Xe=e=>{const t=X().theme;return Ye(t)?t:e},je=()=>X().direction==="rtl"?"rtl":"ltr",Je=100,Qe=ae`
  html:has(.hexa-docs-content),
  body:has(.hexa-docs-content) {
    background: ${({$background:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) {
    padding: 0 !important;
    background: ${({$background:e})=>e} !important;
    color: ${({$color:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) > aside.sbdocs-toc--custom {
    display: none !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content),
  .sbdocs-wrapper:has(.hexa-docs-content) .sbdocs,
  .sbdocs-wrapper:has(.hexa-docs-content) .sbdocs.sbdocs-content {
    background: ${({$background:e})=>e} !important;
    color: ${({$color:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) .sbdocs.sbdocs-content {
    max-width: 1200px !important;
  }

  .hexa-docs-page {
    background: ${({$background:e})=>e};
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) {
    color: ${({$color:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) thead th {
    color: ${({$mutedColor:e})=>e} !important;
    border-bottom-color: ${({$border:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) tbody tr {
    border-top-color: ${({$border:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) tbody td {
    background: ${({$surface:e})=>e} !important;
    color: ${({$color:e})=>e} !important;
    border-bottom-color: ${({$border:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) tbody td:first-child {
    font-weight: 600;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) code {
    background: ${({$codeBg:e})=>e} !important;
    color: ${({$color:e})=>e} !important;
    border-color: ${({$border:e})=>e} !important;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) .hexa-docs-content p code {
    background: ${({$codeBg:e})=>e} !important;
    color: ${({$color:e})=>e} !important;
    border: 0.5px solid ${({$border:e})=>e} !important;
    border-radius: 4px;
    padding: 0px 4px;
    font-family: inherit;
    font-weight: 500;
    font-size: 13px;
    line-height: 20px;
    margin: 0px 1px;
  }

  .sbdocs-wrapper:has(.hexa-docs-content) :is(.docblock-argstable, .sb-argstableBlock) a {
    color: ${T.elements["accent-link"].dark} !important;
  }

  /* 28px кнопка + 8px зазор: padding расширяет hover-зону, margin компенсирует выравнивание текста */
  .hexa-docs-content .hexa-docs-heading-anchor {
    position: relative;
    padding-left: 36px;
    margin-left: -36px;
  }

  .hexa-docs-content .hexa-docs-heading-anchor > :is(h2, h3, h4, h5, h6) {
    margin: 0;
    scroll-margin-top: 80px;
  }

  .hexa-docs-content .hexa-docs-heading-link {
    position: absolute;
    top: 50%;
    left: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: ${({$mutedColor:e})=>e};
    cursor: pointer;
    opacity: 0;
    pointer-events: auto;
    transform: translateY(-50%);
    transition: opacity 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }

  .hexa-docs-content .hexa-docs-heading-anchor:hover .hexa-docs-heading-link,
  .hexa-docs-content .hexa-docs-heading-link:hover,
  .hexa-docs-content .hexa-docs-heading-link:focus-visible,
  .hexa-docs-content .hexa-docs-heading-link--copied {
    opacity: 1;
  }

  .hexa-docs-content .hexa-docs-heading-link:hover {
    background: ${({$surfaceAlt:e})=>e};
    color: ${({$color:e})=>e};
  }

  .hexa-docs-content .hexa-docs-heading-link--copied {
    color: ${T.elements["accent-link"].dark};
  }
`,Ze=U(I)`
  display: flex;
  align-items: flex-start;
  padding: 40px;
  min-height: 100vh;
  box-sizing: border-box;

  /* Storybook docs may set font-size on inner div wrappers; keep AnchorNavigation text on its own token size. */
  > nav [class*='rowText'] div,
  > nav [class*='rowText'] span {
    font-family: inherit;
    font-size: 12px; // костыльно, но работает без него тянет не те стили, нужно разобраться
    line-height: 16px;
  }

  > div:first-child {
    min-width: 0;
    max-width: 1200px;
  }

  > nav {
    margin-inline-start: 48px;
  }

  @media (max-width: 768px) {
    display: block;

    > div:first-child {
      padding-right: 0;
    }

    > nav {
      display: none;
    }
  }
`,et=U.div``,tt=e=>Array.from(e.querySelectorAll(".ant-tabs-tabpane-active")).find(t=>{var n;return!((n=t.parentElement)!=null&&n.closest(".ant-tabs-tabpane"))})??e,ct=({children:e,title:t})=>{const n=ue(),o=Xe(n.key),a=te(o),s=je(),c=p.useRef(null),[f,m]=p.useState([]);Ge(c),We(c),p.useEffect(()=>(document.body.setAttribute("dir",s),()=>{document.body.removeAttribute("dir")}),[s]),p.useEffect(()=>{const h=c.current;if(!h){m([]);return}let r;const i=()=>{const g=tt(h);m(_e(g))},l=()=>{r!==void 0&&clearTimeout(r),r=setTimeout(i,Je)};i();const u=new MutationObserver(l);return u.observe(h,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["class","id"]}),()=>{u.disconnect(),r!==void 0&&clearTimeout(r)}},[]);const y=p.useMemo(()=>{const h=[],r=[];return f.forEach(({id:i,text:l,depth:u})=>{const g={id:i,label:l,depth:u};for(;r.length>0&&r[r.length-1].depth>=u;)r.pop();const k=r[r.length-1];k?k.children=[...k.children||[],g]:h.push(g),r.push(g)}),h},[f]);return d.createElement(ne,{theme:o},d.createElement(Ze,{className:oe("hexa-docs-page",o),items:y,title:t},d.createElement(Qe,{$background:"var(--bg--neutral--level_0)",$color:"var(--fg--neutral--primary)",$surface:T.bg.alternative[a],$surfaceAlt:T.bg.alternative2[a],$border:T.elements["separator-bold-solid"][a],$mutedColor:"var(--fg--neutral--secondary)",$codeBg:"var(--bg--neutral--level_2)"}),d.createElement(et,{ref:c,className:"hexa-docs-content sb-unstyled"},e)))};export{I as A,ct as D,Re as g,$e as p};
