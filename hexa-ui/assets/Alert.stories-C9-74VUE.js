import{I as r,R as o,T as m}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{g,c as y}from"./propPresentation-ECMQlxR4.js";import{w as b}from"./withMeta-Ja_xMgSg.js";import{a as c,A as i}from"./Alert-B3JOf3OF.js";const T={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0,pixsoView:!0},f="Alert",h="",x="Alert — это компонент, который используется для отображения важных уведомлений или сообщений, относящихся ко всему продукту. Основное назначение компонента — привлечение внимания пользователя к критически важной информации, требующей его действия или осведомлённости. Эти уведомления отображаются на всех экранах продукта, располагаясь вверху контентной области страницы, чтобы быть видимыми независимо от того, на какой странице находится пользователь. Alert не пропадает с течением времени.",A="",S="",s={dod:T,component:f,description:h,usage:x,designLink:A,pixsoView:S},d={mode:{control:"select",description:"Семантический стиль компонента",options:[...c]},children:{control:"text",description:"Текст сообщения"},closable:{control:"boolean",description:"Показывать кнопку закрытия"},width:{control:"text",description:"Ширина компонента в px"}},w=g(d),u={args:{mode:"info",closable:!1,children:"You can swap «children»",testId:"alert-test-id",klId:"alert-kl-id"},argTypes:y(d),parameters:{badges:[r.stable,r.reviewedByDesign],docs:{page:b(s)},design:s.pixsoView}},P={title:"Hexa UI Components/Alert",component:i,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["alertModes","alertStorySettings"],...u},e={args:{mode:"success",closable:!0,children:"Текст сообщения",width:""},name:"Playground",parameters:{controls:{include:w,sort:"none"}},render:({children:t,...p})=>o.createElement(i,{...p},typeof t=="string"?o.createElement(m,{type:"BTR3"},t):t)},k=["alertModes","alertStorySettings","Playground"];var n,a,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    mode: 'success',
    closable: true,
    children: 'Текст сообщения',
    width: ''
  },
  name: 'Playground',
  parameters: {
    controls: {
      include: alertControlsOrder,
      sort: 'none'
    }
  },
  render: ({
    children,
    ...rest
  }: AlertProps) => <AlertComponent {...rest}>
      {typeof children === 'string' ? <Text type="BTR3">{children}</Text> : children}
    </AlertComponent>
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:k,alertModes:c,alertStorySettings:u,default:P},Symbol.toStringTag,{value:"Module"}));export{O as A,u as a};
