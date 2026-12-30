import{I as e,R as r}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as u,g as w}from"./propPresentation-ECMQlxR4.js";import{w as y}from"./withMeta-Ja_xMgSg.js";import{D as i}from"./Dropdown-yU4zyNKg.js";import{a as b,d as v}from"./dropdownStoryFixtures-DmZP-0gP.js";const P={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!0,apiTable:!0,storybook:!0,designLink:!0,pixsoView:!0},S="Dropdown",f="В качестве основы используется Dropdown из библиотеки rc-dropdown.",h="Вспомогательный компонент отображения выпадающего списка с произвольным содержимым",k="",D="",n={dod:P,component:S,description:f,usage:h,designLink:k,pixsoView:D},x=["click","hover","contextMenu"],a={overlay:{control:"object",description:"Содержимое меню: массив объектов пунктов, JSX-элемент или функция, возвращающая JSX."},children:{control:"text",description:"Подпись кнопки-триггера в Playground."},trigger:{control:"select",description:"Событие, которое открывает меню.",options:[...x]},placement:{control:"select",description:"Позиция меню относительно триггера.",options:[...b]},disabled:{control:"boolean",description:"Отключает открытие меню и передаёт состояние disabled дочернему элементу."},loading:{control:"boolean",description:"Показывает Loader вместо пунктов меню, когда overlay передан массивом."},visible:{control:"boolean",description:"Управляет видимостью меню извне."},header:{control:"object",description:"Фиксированный блок в начале меню. Работает для overlay в виде массива."},footer:{control:"object",description:"Фиксированный блок в конце меню. Работает для overlay в виде массива."},selectedItemsKeys:{control:"object",description:"Ключи выделенных пунктов меню для корневого меню."},popupMaxHeight:{control:{type:"number",min:100,step:1},description:"Максимальная высота меню в пикселях."},usePortal:{control:"boolean",description:"Монтирует overlay в document.body."},theme:{control:"radio",description:"Тема оформления меню.",options:["light","dark"]}},c={overlay:v,disabled:!1,loading:!1,placement:"bottomLeft",testId:"dropdown-test-id",klId:"dropdown-kl-id"},l={argTypes:u(a),args:{...c,trigger:["click"]},parameters:{badges:[e.stable,e.reviewedByDesign],docs:{page:y(n)},design:n.pixsoView}},T={title:"Hexa UI Components/Dropdown",component:i,tags:["!autodocs","skip-visual"],includeStories:["Playground"],excludeStories:["dropdownStorySettings"],...l},o={name:"Playground",args:{...c,children:"Open dropdown",trigger:"click"},render:({children:p,trigger:g,...m})=>r.createElement("div",{style:{padding:"300px"}},r.createElement(i,{...m,trigger:[g]},p)),parameters:{controls:{include:w(a),sort:"none"}}},I=["dropdownStorySettings","Playground"];var t,s,d;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    ...dropdownBaseArgs,
    children: 'Open dropdown',
    trigger: 'click'
  },
  render: ({
    children,
    trigger,
    ...rest
  }: DropdownPlaygroundProps) => <div style={{
    padding: '300px'
  }}>
      <DropdownComponent {...rest} trigger={[trigger]}>
        {children}
      </DropdownComponent>
    </div>,
  parameters: {
    controls: {
      include: getControlsInclude(dropdownPropPresentation),
      sort: 'none'
    }
  }
}`,...(d=(s=o.parameters)==null?void 0:s.docs)==null?void 0:d.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,Playground:o,__namedExportsOrder:I,default:T,dropdownStorySettings:l},Symbol.toStringTag,{value:"Module"}));export{A as D,l as d};
