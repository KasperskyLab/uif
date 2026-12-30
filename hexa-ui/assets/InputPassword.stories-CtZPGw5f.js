import{I as n,R as o,H as P}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as y,c as f,g as S}from"./propPresentation-ECMQlxR4.js";import{I as c}from"./InputPassword-BFxa2OxO.js";import{s as w}from"./resolveDesignControls-CFhBuB_d.js";import{v as I}from"./typesHelpers-tpz7Of7L.js";const b=(e,t={})=>y(w[e],t),v={placeholder:"Password",disabled:!1,readOnly:!1,validationStatus:"default",clearBeforeFirstChange:!1,showVisibilityIcon:!0,value:""},p={validationStatus:{description:"Визуальный статус валидации поля",control:"select",options:[...I]},disabled:b("disabled"),readOnly:{description:"Только чтение: поле не редактируется",control:"boolean"},clearBeforeFirstChange:{description:"Очищать значение при первом фокусе до первого изменения",control:"boolean"},showVisibilityIcon:{description:"Показывать иконку переключения видимости пароля",control:"boolean"},placeholder:{description:"Подсказка в пустом поле",control:"text"},value:{description:"Контролируемое значение поля",control:"text"}},x=P.div`
  width: 300px;
`,u={argTypes:f(p),args:{...v,testId:"input-password-test-id",klId:"input-password-kl-id"},parameters:{badges:[n.stable,n.reviewedByDesign],design:""},decorators:[(e,t)=>o.createElement(x,null,o.createElement(e,{...t}))]},h={title:"Hexa UI Components/Inputs/InputPassword",component:c,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["inputPasswordStorySettings"],...u},E=({value:e,onChange:t,...m})=>{const[g,s]=o.useState(e??"");return o.useEffect(()=>{s(e??"")},[e]),o.createElement(c,{...m,value:g,onChange:a=>{s(a),t==null||t(a)}})},r={name:"Playground",render:e=>o.createElement(E,{...e}),parameters:{controls:{include:S(p),sort:"none"}}},_=["inputPasswordStorySettings","Playground"];var d,i,l;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <InputPasswordPlayground {...args} />,
  parameters: {
    controls: {
      include: getControlsInclude(inputPasswordPropPresentation),
      sort: 'none'
    }
  }
}`,...(l=(i=r.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};const k=Object.freeze(Object.defineProperty({__proto__:null,Playground:r,__namedExportsOrder:_,default:h,inputPasswordStorySettings:u},Symbol.toStringTag,{value:"Module"}));export{k as I,u as i};
