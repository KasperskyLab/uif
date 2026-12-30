import{w as P}from"./withDesignControls-D75KR-0g.js";import{S as n,T as W}from"./Warnings-Ba15p0f_.js";import{r as v}from"./StoryComponents-CCf-MyEL.js";import{R as e,a as F,P as u,S as k,x as D}from"./iframe-CQjx8IA3.js";import{B as a,b as M,a as O,c as V}from"./Badge-CRZNSrTb.js";import{b as R}from"./Badge.stories-na9fAGSF.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./withMeta-Ja_xMgSg.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./resolveDesignControls-CFhBuB_d.js";import"./typesHelpers-tpz7Of7L.js";const We={title:"Hexa UI Components/Badge/Stories",component:a,tags:["!autodocs"],...P({meta:R})},s={render:t=>v(M.map(o=>({label:o,content:e.createElement(a,{...t,size:"medium",mode:o})})),!0,"medium"),argTypes:{mode:{control:!1},size:{control:!1}}},m={render:t=>e.createElement("div",{style:{width:"100%"}},e.createElement(F,{closable:!1,mode:"info",style:{marginBottom:16}},e.createElement(u,null,"The large size is only available for the following two modes: ",e.createElement(n,null,"neutralTransparent"),",",e.createElement(n,null,"criticalTransparent"),". For all other modes, use medium."),e.createElement(u,null,"Размер large доступен только для двух модов: ",e.createElement(n,null,"neutralTransparent"),",",e.createElement(n,null,"criticalTransparent"),". Для всех остальных модов используйте medium.")),v(O.map(o=>({label:o,content:e.createElement(k,{gap:16},o==="medium"?M.map(r=>e.createElement(a,{...t,key:r,text:t.text||r,size:"medium",mode:r})):V.map(r=>e.createElement(a,{...t,key:r,text:t.text||r,size:"large",mode:r})))})))),argTypes:{mode:{control:!1},size:{control:!1}}},i={args:{text:"Badge text"}},l={render:t=>e.createElement("div",{style:{width:"100%"}},e.createElement(W,null),e.createElement(D,{text:t.tooltip},e.createElement("span",null,e.createElement(a,{...t})))),argTypes:{tooltip:{control:"text"}},args:{tooltip:"Tooltip"},parameters:{controls:{exclude:/(title)/}}},p={args:{count:10,overflowCount:9}},Fe=["Mode","Size","WithText","WithTooltip","WithOverflow"];var d,c,g;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: BadgeProps) => renderVariants(badgeModes.map(mode => ({
    label: mode,
    content: <BadgeComponent {...args} size="medium" mode={mode} />
  })), true, 'medium'),
  argTypes: {
    mode: {
      control: false
    },
    size: {
      control: false
    }
  }
}`,...(g=(c=s.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var T,S,y;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: (args: BadgeProps) => <div style={{
    width: '100%'
  }}>
      <SectionMessage closable={false} mode="info" style={{
      marginBottom: 16
    }}>
        <P>
          The large size is only available for the following two modes: <StyledTag>neutralTransparent</StyledTag>,
          <StyledTag>criticalTransparent</StyledTag>. For all other modes, use medium.
        </P>
        <P>
          Размер large доступен только для двух модов: <StyledTag>neutralTransparent</StyledTag>,
          <StyledTag>criticalTransparent</StyledTag>. Для всех остальных модов используйте medium.
        </P>
      </SectionMessage>
      {renderVariants(badgeSizes.map(size => ({
      label: size,
      content: <Space gap={16}>
              {size === 'medium' ? badgeModes.map(mode => <BadgeComponent {...args} key={mode} text={args.text || mode} size="medium" mode={mode} />) : badgeTransparentModes.map(mode => <BadgeComponent {...args} key={mode} text={args.text || mode} size="large" mode={mode} />)}
            </Space>
    })), true)}
    </div>,
  argTypes: {
    mode: {
      control: false
    },
    size: {
      control: false
    }
  }
}`,...(y=(S=m.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var f,E,x;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    text: 'Badge text'
  }
}`,...(x=(E=i.parameters)==null?void 0:E.docs)==null?void 0:x.source}}};var B,b,z;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: (args: BadgeStoryProps) => <div style={{
    width: '100%'
  }}>
      <TooltipCompositionWarning />
      <Tooltip text={args.tooltip}>
        <span><BadgeComponent {...args} /></span>
      </Tooltip>
    </div>,
  argTypes: {
    tooltip: {
      control: 'text'
    }
  },
  args: {
    tooltip: 'Tooltip'
  },
  parameters: {
    controls: {
      exclude: /(title)/
    }
  }
}`,...(z=(b=l.parameters)==null?void 0:b.docs)==null?void 0:z.source}}};var h,C,w;p.parameters={...p.parameters,docs:{...(h=p.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    count: 10,
    overflowCount: 9
  }
}`,...(w=(C=p.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};export{s as Mode,m as Size,p as WithOverflow,i as WithText,l as WithTooltip,Fe as __namedExportsOrder,We as default};
