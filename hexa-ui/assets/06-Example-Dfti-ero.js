import{u as i,j as e}from"./index-D1jF_161.js";import{M as r}from"./blocks-J8dKYMtf.js";import"./iframe-CQjx8IA3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-f68LiTJv.js";function o(s){const n={code:"code",h1:"h1",h4:"h4",li:"li",ol:"ol",p:"p",pre:"pre",...i(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Docs/Шаблон документации компонентов"}),`
`,e.jsx(n.h1,{id:"шаблон-документации-компонентов",children:"Шаблон документации компонентов"}),`
`,e.jsxs(n.p,{children:["В документацию компонента необходимо добавить ",e.jsx(n.code,{children:"badge"}),"-ы:"]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"stable"}),": The component is used in real projects, no major known issues"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"deprecated"}),": The component is no longer supported"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"missingDesign"}),": The component doesn't have layout page in pixso"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"reviewedByDesign"}),": The component is reviewed by design team and no further actions are required"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"needsDesignReview"}),": The component is implemented, but needs to be reviewed by design team"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"dev"}),": It is neseccary to demonstrate some dev features, no need in design sync"]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"notProdReady"}),": This is experimental feature, not ready to use in production"]}),`
`]}),`
`]}),`
`,e.jsx(n.h4,{id:"пример",children:"Пример"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`...
import { withMeta } from '@helpers/hooks/MetaComponent/withMeta'
import { Alert } from './Alert'
import { AlertProps } from './types'
import { AlertDocs } from './docs'
import Meta from './meta.json'

export default {
  title: 'Hexa UI Components/Alert',
  component: Alert,
  parameters: {
    badges: [badges.stable, badges.needsDesignReview],
    docs: {
      page: withMeta(Meta)
    }
  }
}
...
`})})]})}function p(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}export{p as default};
