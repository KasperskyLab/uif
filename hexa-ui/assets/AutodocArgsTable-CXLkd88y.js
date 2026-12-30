import{T as f,c as v,d as A,e as x,f as E}from"./blocks-J8dKYMtf.js";import{R as a,T as P,H as l,aE as p}from"./iframe-CQjx8IA3.js";import{v as w}from"./package-CfUo927x.js";import"./index-Yjv5NYgV.js";import{i as k,d as O}from"./propPresentation-ECMQlxR4.js";const y={PureArgsTable:A,ThemeProvider:f,ensure:x},S=v,_=""+new URL("Hexa_UI_Light-zgA0A8s7.svg",import.meta.url).href,h=S({base:"light",fontBase:"Kaspersky Sans",brandTitle:`${w}`,brandImage:_.toString()}),{PureArgsTable:H,ThemeProvider:$,ensure:j}=y,m=e=>{if(!e)return;const t=typeof e.summary=="string"?e.summary:e.summary!=null?String(e.summary):typeof e.name=="string"?e.name:void 0;return t?{summary:t}:void 0},L=e=>{const t=e.table;if(!t)return e;const r=m(t.type),o=m(t.defaultValue);return{...e,table:{...t,...r?{type:r}:{},...o?{defaultValue:o}:{}}}},T=l.div`
  ${({$withPixsoTitle:e})=>e&&`
    display: grid;
    gap: 8px;
    margin-top: 8px;
  `}

  &&& :is(.docblock-argstable, .sb-argstableBlock) {
    width: 100%;
    margin-top: 0;
    margin-bottom: 0;
    background-color: var(--bg--neutral--level_0);
    color: var(--fg--neutral--primary);
    border-color: var(--border--neutral--bold);

    thead th:first-of-type,
    tbody td:first-of-type {
      width: 20%;
    }

    thead th:nth-of-type(2),
    tbody td:nth-of-type(2) {
      width: 60%;
    }

    thead th:nth-of-type(3),
    tbody td:nth-of-type(3) {
      width: 20%;
    }

    th,
    td {
      background-color: var(--bg--neutral--level_0) !important;
      color: var(--fg--neutral--primary) !important;
      border-color: var(--border--neutral--medium) !important;
      border-right: 1px solid var(--border--neutral--medium) !important;
    }

    tbody > tr > td, thead > tr > th {
      padding: 10px !important;
    }

    code,
    tbody td:nth-child(2) > div span[class],
    tbody td:nth-child(3) > span[class] {
      background-color: var(--bg--neutral--level_2) !important;
      color: var(--fg--neutral--muted) !important;
    }

    thead th {
      border-top: 1px solid var(--border--neutral--medium) !important;
      border-bottom: 1px solid var(--border--neutral--medium) !important;

      &:first-child {
        border-left: 1px solid var(--border--neutral--medium) !important;
      }

      &:last-child {
        border-right: 1px solid var(--border--neutral--medium) !important;
      }
    }

    tbody {
      filter: none !important;
    }

    td table:has(strong) td {
      background-color: var(--bg--danger_subtle--enabled) !important;
      padding: 8px !important;
      border: 0 !important;
    }
  }
`,D=e=>Object.fromEntries(Object.entries(e).map(([t,r])=>[t,L({...r,name:r.name??t})])),b=({rows:e,sort:t="none"})=>a.createElement(H,{rows:D(e),sort:t,inTabPanel:!0}),u=({rows:e,sort:t="none",embedded:r=!1})=>{const o=k(e);return r?a.createElement(b,{rows:e,sort:t}):a.createElement($,{theme:j(h)},a.createElement(T,{className:"sb-unstyled",$withPixsoTitle:o},o&&a.createElement(P,{type:"H5"},"Properties в Pixso"),a.createElement(b,{rows:e,sort:t})))},{ThemeProvider:C,ensure:B}=y,I=l.div`
  margin-top: 32px;
`,g=l.div`
  display: grid;
  gap: 8px;
  width: 100%;

  > * {
    width: 100%;
  }
`,M=e=>{var t;return(e==null?void 0:e.type)!=="meta"?{}:((t=e.preparedMeta)==null?void 0:t.argTypes)||{}},N=(e,t)=>{var o,n,s;if((e==null?void 0:e.type)!=="meta")return{};const r=(s=(n=(o=e.preparedMeta)==null?void 0:o.parameters)==null?void 0:n.docs)==null?void 0:s.extractArgTypes;return typeof r!="function"?{}:r(t)||{}},z=e=>Object.assign({},...e),U=(e,t)=>{const r=Array.isArray(t)?t:[t];return z(r.map(o=>N(e,o)))},V=(e,t={})=>O(e,t),F=(e,t={})=>(Array.isArray(e)?e:[e]).reduce((o,n)=>{var c;const s=((c=n.__docgenInfo)==null?void 0:c.props)||{};return Object.entries(s).forEach(([i,d])=>{typeof d.description=="string"&&/^\s*@deprecated\b/i.test(d.description)&&(o[i]={...o[i],deprecated:!0})}),o},{...t}),Q=({sort:e="alpha",of:t,components:r,presentation:o})=>{const n=E(t??"meta"),s=r?U(n,r):M(n),c=r?F(r,o):o,{rows:i,deprecatedRows:d}=V(s,c);return a.createElement(C,{theme:B(h)},a.createElement(T,{className:"sb-unstyled"},Object.keys(i).length>0&&a.createElement(g,null,a.createElement(p,{type:"H5"},"Properties"),a.createElement(u,{embedded:!0,rows:i,sort:e})),Object.keys(d).length>0&&a.createElement(I,null,a.createElement(g,null,a.createElement(p,{type:"H5"},"Deprecated properties"),a.createElement(u,{embedded:!0,rows:d,sort:e})))))};export{Q as A,u as D};
