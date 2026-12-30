import"./DocRulesBlock-BRDLeytq.js";import{g as d,c as p}from"./propPresentation-ECMQlxR4.js";import{I as n,R as e}from"./iframe-CQjx8IA3.js";import{T as t}from"./index-CN7Kufvi.js";const y="",u={pixsoView:y},g={autoDropdown:!1,leftLimit:4,sticky:void 0},i={autoDropdown:{control:"boolean",description:"Автоматически переносит не поместившиеся элементы левой части в меню"},leftLimit:{control:{type:"number",min:1,step:1},description:"Количество видимых элементов слева до появления меню"},sticky:{control:"number",description:"Вертикальное смещение закреплённой панели"}},m=[{type:"button",key:"filter",label:"Фильтры",onClick:()=>alert("Фильтры")},{type:"divider",key:"divider"},{type:"button",key:"export",label:"Экспорт",onClick:()=>alert("Экспорт")},{type:"button",key:"settings",label:"Настройки",onClick:()=>alert("Настройки")}],b=[{children:"Действие 1",onClick:()=>alert("Действие 1")},{children:"Действие 2",onClick:()=>alert("Действие 2")}],h=()=>[{type:"button",key:"1",label:"Кнопка 1",onClick:()=>alert("Кнопка 1")},{type:"dropdown",key:"2",label:"Кнопка 2",overlay:b},{type:"divider",key:"divider"},{type:"button",key:"4",label:"Кнопка 4",visible:!1},{type:"button",key:"5",label:"Кнопка 5",disabled:!0}],k=()=>[{type:"children",key:"search",children:e.createElement(t.Search,{placeholder:"Поиск"})},{type:"children",key:"settings",children:e.createElement(t.SettingsItem,{onClick:()=>alert("Настройки")})}],c={argTypes:p(i),args:g,parameters:{badges:[n.stable,n.reviewedByDesign],design:u.pixsoView},decorators:[o=>e.createElement("div",{style:{width:"90vw"}},e.createElement(o,null))]},S={title:"Hexa UI Components/Toolbar",component:t,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["toolbarStorySettings","getItemsLeft","getItemsRight"],...c},r={name:"Playground",render:o=>e.createElement(t,{...o,left:m,right:[{type:"children",key:"search",children:e.createElement(t.Search,{placeholder:"Поиск"})},{type:"children",key:"settings",children:e.createElement(t.SettingsItem,{onClick:()=>alert("Настройки")})}]}),parameters:{controls:{include:d(i),sort:"none"}}},f=["getItemsLeft","getItemsRight","toolbarStorySettings","Playground"];var l,a,s;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <Toolbar {...args} left={playgroundItems} right={[{
    type: 'children',
    key: 'search',
    children: <Toolbar.Search placeholder="Поиск" />
  }, {
    type: 'children',
    key: 'settings',
    children: <Toolbar.SettingsItem onClick={() => alert('Настройки')} />
  }]} />,
  parameters: {
    controls: {
      include: getControlsInclude(toolbarPropPresentation),
      sort: 'none'
    }
  }
}`,...(s=(a=r.parameters)==null?void 0:a.docs)==null?void 0:s.source}}};const E=Object.freeze(Object.defineProperty({__proto__:null,Playground:r,__namedExportsOrder:f,default:S,getItemsLeft:h,getItemsRight:k,toolbarStorySettings:c},Symbol.toStringTag,{value:"Module"}));export{E as T,h as a,k as g};
