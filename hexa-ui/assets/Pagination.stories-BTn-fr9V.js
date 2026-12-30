import{I as a,r as s,R as n,H as w}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as z,g as C}from"./propPresentation-ECMQlxR4.js";import{P as p}from"./Pagination-n7W10_va.js";const x="",I={pixsoView:x},T={current:1,pageSize:25,total:500,disabled:!1,hideOnSinglePage:!1,showSizeChanger:!1,showLessItems:!0,jumper:!1,selected:25,showSelected:!0,cursor:!1,simple:!1,testId:"pagination-test-id",klId:"pagination-kl-id"},d={current:{control:{type:"number",min:1},description:"Номер текущей страницы"},pageSize:{control:{type:"number",min:1},description:"Количество элементов на странице"},total:{control:{type:"number",min:0},description:"Общее количество элементов"},disabled:{control:"boolean",description:"Отключает взаимодействие с пагинацией"},hideOnSinglePage:{control:"boolean",description:"Скрывает пагинацию, если доступна одна страница"},showSizeChanger:{control:"boolean",description:"Показывает выбор количества элементов на странице"},showLessItems:{control:"boolean",description:"Сокращает количество отображаемых номеров страниц"},jumper:{control:"boolean",description:"Показывает поле для перехода к странице по номеру"},selected:{control:{type:"number",min:0},description:"Количество выбранных элементов"},showSelected:{control:"boolean",description:"Показывает количество выбранных элементов в сводке"},cursor:{control:"boolean",description:"Ограничивает переход к последней странице в курсорной пагинации"},simple:{control:"boolean",description:"Скрывает сводку по количеству и выбранным элементам"}},_=w.div`
  width: 90vw;
  height: 50vh;
  display: flex;
  justify-content: center;
  align-items: end;
`,g={argTypes:z(d),args:T,parameters:{badges:[a.stable,a.reviewedByDesign],design:I.pixsoView},decorators:[(t,o)=>n.createElement(_,null,n.createElement(t,{...o}))]},j={title:"Hexa UI Components/Pagination",component:p,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["paginationStorySettings","PaginationTemplate"],...g},m=({current:t,pageSize:o,...u})=>{const[S,b]=s.useState(o),[P,h]=s.useState(t),r=(y,f)=>{h(y),b(Number(f))};return n.createElement(p,{...u,pageSize:S,current:P,onChange:r,onShowSizeChange:r})},e={render:m,parameters:{controls:{include:C(d),sort:"none"}}},v=["paginationStorySettings","PaginationTemplate","Playground"];var i,l,c;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: PaginationTemplate,
  parameters: {
    controls: {
      include: getControlsInclude(paginationPropPresentation),
      sort: 'none'
    }
  }
}`,...(c=(l=e.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,PaginationTemplate:m,Playground:e,__namedExportsOrder:v,default:j,paginationStorySettings:g},Symbol.toStringTag,{value:"Module"}));export{m as P,A as a,g as p};
