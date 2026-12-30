import{a3 as T,I as r,R as d}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as E,g as _,b as g}from"./propPresentation-ECMQlxR4.js";import{w as y}from"./withMeta-Ja_xMgSg.js";import{a as b}from"./StoryComponents-CCf-MyEL.js";import{E as c}from"./ExpandableText-9HNyEQ-8.js";import{s as f}from"./resolveDesignControls-CFhBuB_d.js";const h={designTokens:!1,useThemedHook:!0,unitTests:!1,screenshotTests:!1,migration:!1,apiTable:!1,storybook:!0},P="ExpandableText",S="",k="",A="",B={dod:h,component:P,description:S,usage:k,designLink:A},C="Lorem ipsum dolor sit amet. Phasellus rutrum felis non ligula feugiat finibus. Aliquam a lorem at libero eleifend tristique et ut dolor. Integer tristique placerat mollis.",a=Array(8).fill(C).join(" "),o=Array(3).fill(a).join(`
`),s=`const expandableTextLong = ${JSON.stringify(a)}
const expandableTextWithBreaks = ${JSON.stringify(o)}
const expandableTextPreviewStyle = { minWidth: 100, maxWidth: 400 }
const ExpandableTextLineBreaksExample = () => {
  const [expanded, setExpanded] = React.useState(false)
  return (
    <div style={expandableTextPreviewStyle}>
      <ExpandableText
        onExpand={setExpanded}
        style={{ whiteSpace: expanded ? 'pre-wrap' : 'pre' }}
      >
        {expandableTextWithBreaks}
      </ExpandableText>
    </div>
  )
}`,p=`${s}
const ExpandableTextOnExpandExample = () => {
  const skipInitialReset = React.useRef(true)
  const handleExpand = (expanded) => {
    if (skipInitialReset.current && !expanded) {
      skipInitialReset.current = false
      return
    }
    alert('expanded: ' + expanded)
  }
  return (
    <div style={expandableTextPreviewStyle}>
      <ExpandableText onExpand={handleExpand}>{expandableTextLong}</ExpandableText>
    </div>
  )
}`;try{a.displayName="EXPANDABLE_TEXT_MOCK_BODY",a.__docgenInfo={description:"Длинный текст для Playground, Examples и документации",displayName:"EXPANDABLE_TEXT_MOCK_BODY",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/expandable-text/stories/expandableTextStoryData.tsx",methods:[],props:{},tags:{}}}catch{}try{o.displayName="EXPANDABLE_TEXT_MOCK_WITH_BREAKS",o.__docgenInfo={description:"Тот же текст с переносами строк — для примеров с многострочным отображением",displayName:"EXPANDABLE_TEXT_MOCK_WITH_BREAKS",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/expandable-text/stories/expandableTextStoryData.tsx",methods:[],props:{},tags:{}}}catch{}try{s.displayName="expandableTextLongExampleCode",s.__docgenInfo={description:"setupCode для react-live в ExpandableText.documentation.mdx",displayName:"expandableTextLongExampleCode",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/expandable-text/stories/expandableTextStoryData.tsx",methods:[],props:{},tags:{}}}catch{}try{p.displayName="expandableTextOnExpandExampleSetupCode",p.__docgenInfo={description:"setupCode для блока onExpand: игнорирует программный onExpand(false) при монтировании",displayName:"expandableTextOnExpandExampleSetupCode",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/expandable-text/stories/expandableTextStoryData.tsx",methods:[],props:{},tags:{}}}catch{}const R=["BTR2","BTR3","BTR4","BTR5","BTM2","BTM3","BTM4","BTM5","MTR3","MTR4"],O=Object.keys(T.text).filter(e=>e!=="link"),I=(e,n={})=>E(f[e],n),N={children:a,type:"BTR3",useGradient:!1},m={type:{description:"Типографический стиль текста",control:"select",options:[...R]},color:{description:"Цвет текста",control:"select",options:[...O]},useGradient:{description:"Режим обрезки с градиентным затуханием справа вместо многоточия",control:"boolean"},children:I("children",{description:"Содержимое блока: строка или произвольный React-узел (например, Link)."}),altText:{description:"Альтернативный текст для атрибута title при обрезке. Если не задан, используется строковое содержимое children",control:"text"}},u={argTypes:g(c,m),args:{...N,testId:"expandable-text-test-id",klId:"expandable-text-kl-id"},decorators:[(e,n)=>d.createElement(b,{style:{minWidth:"100px",maxWidth:"400px"}},d.createElement(e,{...n}))],parameters:{badges:[r.stable,r.missingDesign],docs:{page:y(B)}}},D={title:"Hexa UI Components/ExpandableText",component:c,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["expandableTextStorySettings"],...u},t={name:"Playground",parameters:{controls:{include:_(m),sort:"none"}}},L=["expandableTextStorySettings","Playground"];var l,i,x;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(expandableTextPropPresentation),
      sort: 'none'
    }
  }
}`,...(x=(i=t.parameters)==null?void 0:i.docs)==null?void 0:x.source}}};const j=Object.freeze(Object.defineProperty({__proto__:null,Playground:t,__namedExportsOrder:L,default:D,expandableTextStorySettings:u},Symbol.toStringTag,{value:"Module"}));export{j as E,p as a,s as e};
