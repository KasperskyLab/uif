import{I as n,R as r,H as x}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as S,c as y,g as f}from"./propPresentation-ECMQlxR4.js";import{T as c}from"./Textbox-CiSXJj2M.js";import{s as P}from"./resolveDesignControls-CFhBuB_d.js";import{v as b}from"./typesHelpers-tpz7Of7L.js";const T=(e,t={})=>S(P[e],t),v={disabled:!1,readOnly:!1,validationStatus:"default",placeholder:"Placeholder",rows:3,maxLength:1024,showCount:!1,value:""},p={disabled:T("disabled",{description:"Отключённое поле: ввод недоступен"}),readOnly:{control:"boolean",description:"Режим только для чтения: значение отображается, но не редактируется"},validationStatus:{control:"select",description:"Визуальный статус валидации поля",options:[...b]},placeholder:{control:"text",description:"Подсказка в пустом поле"},rows:{control:"number",description:"Количество видимых строк поля"},maxLength:{control:"number",description:"Максимальное количество символов"},showCount:{control:"boolean",description:"Показывать счётчик символов под полем"},value:{control:"text",description:"Контролируемое значение поля"}},I=x.div`
  width: 400px;
`,h="",u={argTypes:y(p),args:{...v,testId:"textarea-test-id",klId:"textarea-kl-id"},parameters:{badges:[n.stable,n.reviewedByDesign],design:h},decorators:[(e,t)=>r.createElement(I,null,r.createElement(e,{...t}))]},E={title:"Hexa UI Components/Textarea",component:c.Textarea,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["textareaStorySettings"],...u},_=({value:e,onChange:t,...m})=>{const[g,a]=r.useState(e);return r.useEffect(()=>{a(e)},[e]),r.createElement(c.Textarea,{...m,value:g,onChange:s=>{a(s),t==null||t(s)}})},o={name:"Playground",render:e=>r.createElement(_,{...e}),parameters:{controls:{include:f(p),sort:"none"}}},O=["textareaStorySettings","Playground"];var l,d,i;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <TextareaPlayground {...args} />,
  parameters: {
    controls: {
      include: getControlsInclude(textareaPropPresentation),
      sort: 'none'
    }
  }
}`,...(i=(d=o.parameters)==null?void 0:d.docs)==null?void 0:i.source}}};const L=Object.freeze(Object.defineProperty({__proto__:null,Playground:o,__namedExportsOrder:O,default:E,textareaStorySettings:u},Symbol.toStringTag,{value:"Module"}));export{L as T,u as t};
