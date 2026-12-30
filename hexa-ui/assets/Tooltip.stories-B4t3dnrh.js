import{I as e,x as l,R as o}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c,g as u}from"./propPresentation-ECMQlxR4.js";import{a as g}from"./StoryComponents-CCf-MyEL.js";import{B as d}from"./Button-5gj0zGCY.js";const m="",f={pixsoView:m},y=["top","left","right","bottom","topLeft","topRight","bottomLeft","bottomRight","leftTop","leftBottom","rightTop","rightBottom"],S=["hover","click","focus","contextMenu"],x={placement:"top",trigger:"hover",defaultAlign:!1,text:"Подсказка"},a={placement:{control:"select",description:"Расположение подсказки относительно элемента",options:y},trigger:{control:"select",description:"Действие, по которому открывается подсказка",options:[...S]},defaultAlign:{control:"boolean",description:"Использовать стандартное выравнивание базового компонента"},text:{control:"text",description:"Содержимое подсказки"}},i={argTypes:c(a),args:x,parameters:{badges:[e.stable,e.reviewedByDesign],design:f.pixsoView}},T={title:"Hexa UI Components/Tooltip",component:l,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["tooltipStorySettings"],...i},t={name:"Playground",parameters:{controls:{include:u(a),sort:"none"}},render:p=>o.createElement(g,{style:{paddingLeft:"200px"}},o.createElement(l,{...p},o.createElement(d,null,"Навести курсор")))},P=["tooltipStorySettings","Playground"];var n,r,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(tooltipPropPresentation),
      sort: 'none'
    }
  },
  render: (args: TooltipProps) => <StoryColumn style={{
    paddingLeft: '200px'
  }}>
      <Tooltip {...args}>
        <Button>Навести курсор</Button>
      </Tooltip>
    </StoryColumn>
}`,...(s=(r=t.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,Playground:t,__namedExportsOrder:P,default:T,tooltipStorySettings:i},Symbol.toStringTag,{value:"Module"}));export{A as T,i as t};
