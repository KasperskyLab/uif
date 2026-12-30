import{I as c,R as r,H as y}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as f,c as h,g as P}from"./propPresentation-ECMQlxR4.js";import{S as p}from"./Search-CRfputd_.js";import{s as b}from"./resolveDesignControls-CFhBuB_d.js";import{v as x}from"./typesHelpers-tpz7Of7L.js";const v="",E={pixsoView:v},I=(e,t={})=>f(b[e],t),_={disabled:!1,validationStatus:"default",placeholder:"Search...",value:""},u={disabled:I("disabled",{description:"Недоступное состояние поля поиска"}),validationStatus:{control:"select",description:"Визуальный статус валидации поля",options:[...x]},placeholder:{control:"text",description:"Подсказка в пустом поле"},value:{control:"text",description:"Контролируемое значение поля поиска"}},w=y.div`
  width: 300px;
`,m={argTypes:h(u),args:{..._,testId:"search-test-id",klId:"search-kl-id"},parameters:{badges:[c.stable,c.reviewedByDesign],design:E.pixsoView},decorators:[(e,t)=>r.createElement(w,null,r.createElement(e,{...t}))]},H={title:"Hexa UI Components/Search",component:p,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["searchStorySettings"],...m},O=({value:e,onChange:t,onClearClick:o,...S})=>{const[g,a]=r.useState(e??"");return r.useEffect(()=>{a(e??"")},[e]),r.createElement(p,{...S,value:g,onChange:n=>{a(n),t==null||t(n)},onClearClick:()=>{a(""),o==null||o()}})},s={name:"Playground",render:e=>r.createElement(O,{...e}),parameters:{controls:{include:P(u),sort:"none"}}},T=["searchStorySettings","Playground"];var d,i,l;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <SearchPlayground {...args} />,
  parameters: {
    controls: {
      include: getControlsInclude(searchPropPresentation),
      sort: 'none'
    }
  }
}`,...(l=(i=s.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};const z=Object.freeze(Object.defineProperty({__proto__:null,Playground:s,__namedExportsOrder:T,default:H,searchStorySettings:m},Symbol.toStringTag,{value:"Module"}));export{z as S,m as s};
