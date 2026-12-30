import{u as o,j as n}from"./index-D1jF_161.js";import{M as c}from"./blocks-J8dKYMtf.js";import"./iframe-CQjx8IA3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-f68LiTJv.js";function t(s){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...o(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{title:"Docs/Архитектура компонентов"}),`
`,n.jsx(e.h1,{id:"архитектура-компонентов",children:"Архитектура компонентов"}),`
`,n.jsx(e.p,{children:"Все компоненты состоят из несколько структурных частей:"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"Component"})," + ",n.jsx(e.code,{children:"Component.styles.scss"})," + ",n.jsx(e.code,{children:"Types"})," = ",n.jsx(e.code,{children:"Component"})]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"Component"})," является основой компонента, содержит минимальное необходимое количество логики."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"Component Styles"})," - CSS стили компонента."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"Types"})," - типизация компонента."]}),`
`,n.jsx(e.h2,{id:"пример",children:"Пример"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`src
└───button
    │   index.ts
    │   Button.tsx          -> содержит компонент Button
    │   Button.module.scss  -> содержит стили
    │   types.ts            -> содержит типы для компонента (в том числе для пропов)
    └───stories
    │       ...             -> "стори" для сторибука и документация
    └───__tests__
            Button.test.tsx -> модульные тесты
`})})]})}function h(s={}){const{wrapper:e}={...o(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(t,{...s})}):t(s)}export{h as default};
