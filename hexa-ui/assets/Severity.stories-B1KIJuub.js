import{R as e,Y as s,S as c,aB as r,I as l}from"./iframe-CQjx8IA3.js";import{w as E}from"./withMeta-Ja_xMgSg.js";import{a as T,s as O}from"./helpers-BytZKRkB.js";import{S as m}from"./Severity-CdqMIR4K.js";import"./preload-helper-Dp1pzeXC.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./_baseGetTag-Vd11opVv.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./Tag-DYsScH5h.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./useThemedComponent-DJQmvhUZ.js";import"./useTranslation-Dw53Ppw7.js";const j={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0},_="Severity",x="Компонент для установки статуса.",D="Его можно использовать для установления статуса сущностям внутри приложения.",z={dod:j,component:_,description:x,usage:D},n=()=>e.createElement(e.Fragment,null,e.createElement(s,{type:"H4"},"Examples"),e.createElement(s,{type:"H5"},"Базовый"),e.createElement(c,{gap:8,direction:"vertical",align:"flex-start"},e.createElement(s,null,"Medium"),e.createElement(c,{gap:4,direction:"horizontal",align:"flex-start"},Object.keys(r.criticalitystatuses).map(t=>e.createElement(m,{key:t,mode:t,size:"medium"},t))),e.createElement(s,null,"Small"),e.createElement(c,{gap:4,direction:"horizontal",align:"flex-start"},Object.keys(r.criticalitystatuses).map(t=>e.createElement(m,{key:t,mode:t,size:"small"},t)))));try{n.displayName="SeverityDocs",n.__docgenInfo={description:"",displayName:"SeverityDocs",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/severity/stories/SeverityDocs.tsx",methods:[],props:{},tags:{}}}catch{}const he={title:"Other/Severity",component:m,argTypes:{...O(["theme","icon"])},args:{testId:"severity-test-id",klId:"severity-kl-id"},parameters:{badges:[l.stable,l.missingDesign],docs:{page:E(z,n)}}},o={render:t=>e.createElement(c,{gap:4,direction:"horizontal"},Object.keys(r.criticalitystatuses).map((p,f)=>e.createElement(m,{...t,key:f,icon:t.icon,mode:p},p))),argTypes:{mode:{options:Object.keys(r.criticalitystatuses),control:!1}}},i={argTypes:{mode:{options:Object.keys(r.criticalitystatuses),...T("positive")}}},a={args:{children:"Severity"},argTypes:{mode:{options:Object.keys(r.criticalitystatuses)}}},ve=["Basic","L18n","Interactive"];var y,d,u;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: (args: SeverityProps) => <Space gap={4} direction="horizontal">
      {Object.keys(themeColors.criticalitystatuses).map((status, i) => <Severity {...args} key={i} icon={args.icon} mode={status as SeverityProps['mode']}>{status}</Severity>)}
    </Space>,
  argTypes: {
    mode: {
      options: Object.keys(themeColors.criticalitystatuses),
      control: false
    }
  }
}`,...(u=(d=o.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var g,S,k;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  argTypes: {
    mode: {
      options: Object.keys(themeColors.criticalitystatuses),
      ...sbSetDefaultValue('positive')
    }
  }
}`,...(k=(S=i.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var h,v,b;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    children: 'Severity'
  },
  argTypes: {
    mode: {
      options: Object.keys(themeColors.criticalitystatuses)
    }
  }
}`,...(b=(v=a.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{o as Basic,a as Interactive,i as L18n,ve as __namedExportsOrder,he as default};
