import{u as o,j as s}from"./index-D1jF_161.js";import{M as e}from"./blocks-J8dKYMtf.js";import"./iframe-CQjx8IA3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-f68LiTJv.js";function r(t){const n={code:"code",h1:"h1",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...o(),...t.components};return s.jsxs(s.Fragment,{children:[s.jsx(e,{title:"Docs/Использование токенов"}),`
`,s.jsx(n.h1,{id:"дизайн-система",children:"Дизайн Система"}),`
`,s.jsxs(n.p,{children:["Для стилизации компонента используются ",s.jsx(n.strong,{children:"только CSS-переменные"}),"."]}),`
`,s.jsx(n.h3,{id:"использование-цветов-в-продукте",children:"Использование цветов в продукте"}),`
`,s.jsx(n.p,{children:"Для раскрашивания элементов в продукте есть 2 способа:"}),`
`,s.jsxs(n.ol,{children:[`
`,s.jsxs(n.li,{children:[s.jsx(n.strong,{children:"Предпочтительный"})," - использование css-переменных. Например, если на макете используется цвет ",s.jsx(n.strong,{children:"icon/status/status critical"}),", то в коде его можно вытащить через переменную ",s.jsx(n.strong,{children:"var(--icon--status--statuscritical)"}),"."]}),`
`,s.jsxs(n.li,{children:["Использование нужного токена цвета через прямой импорт из библиотеки ",s.jsx(n.code,{children:"@kaspersky/hexa-ui-core"}),":"]}),`
`]}),`
`,s.jsx(n.pre,{children:s.jsx(n.code,{className:"language-typescript",children:`import { productColors } from '@kaspersky/hexa-ui-core/colors/js'

const statusColor = productColors.status.statuscritical
`})})]})}function h(t={}){const{wrapper:n}={...o(),...t.components};return n?s.jsx(n,{...t,children:s.jsx(r,{...t})}):r(t)}export{h as default};
