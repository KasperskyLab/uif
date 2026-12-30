import{I as n,R as t}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{g as p,c as u}from"./propPresentation-ECMQlxR4.js";import{M as g,S as h,s as S}from"./common-CzQnYII_.js";import{S as i}from"./Scrollbar-BPbgDtF2.js";import{u as b}from"./useTheme-BEKHOijb.js";const y={autoHide:!1,children:"Scrollbar content"},c={children:{control:"text",description:"Содержимое прокручиваемой области"},autoHide:{control:"boolean",description:"Скрывать полосы прокрутки вне наведения и скролла"},autoHideTimeout:{control:"number",description:"Задержка перед скрытием в режиме autoHide, мс"},autoHideDuration:{control:"number",description:"Длительность анимации скрытия в режиме autoHide, мс"},autoHeight:{control:"boolean",description:"Подстраивать высоту контейнера по содержимому в пределах min/max"},autoHeightMin:{control:"text",description:"Минимальная высота контейнера при autoHeight"},autoHeightMax:{control:"text",description:"Максимальная высота контейнера при autoHeight"},thumbMinSize:{control:"number",description:"Минимальный размер ползунка в пикселях"},universal:{control:"boolean",description:"SSR-совместимый режим рендера"},theme:{control:"radio",description:"Тема оформления полосы прокрутки",options:["light","dark"]}},d={argTypes:u(c),args:y,parameters:{badges:[n.stable,n.reviewedByDesign],design:g.pixsoView}},H={title:"Hexa UI Components/Scrollbar",component:i,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["scrollbarStorySettings"],...d},e={name:"Playground",render:r=>{const o=b(),m=r.children?t.createElement("p",null,r.children):void 0;return t.createElement(h,{theme:o.key,className:S.paragraph600},t.createElement(i,{...r,theme:r.theme??o.key},m))},parameters:{controls:{include:p(c),sort:"none"}}},f=["scrollbarStorySettings","Playground"];var a,s,l;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Playground',
  render: (args: ScrollbarProps) => {
    const theme = useTheme();
    const children = args.children ? <p>{args.children}</p> : undefined;
    return <StoryWrapper theme={theme.key} className={styles.paragraph600}>
        <Scrollbar {...args} theme={args.theme ?? theme.key}>
          {children}
        </Scrollbar>
      </StoryWrapper>;
  },
  parameters: {
    controls: {
      include: getControlsInclude(scrollbarPropPresentation),
      sort: 'none'
    }
  }
}`,...(l=(s=e.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};const v=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:f,default:H,scrollbarStorySettings:d},Symbol.toStringTag,{value:"Module"}));export{v as S,d as s};
