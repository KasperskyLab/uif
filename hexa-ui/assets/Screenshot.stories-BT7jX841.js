import{R as r}from"./iframe-CQjx8IA3.js";import{W as o}from"./Wizard-BFtxk_35.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./Modal-D-XTncG5.js";import"./Sidebar-DdPzy85h.js";import"./Portal-D8wmne6B.js";import"./useForceUpdate-gx4m1znX.js";import"./TextWithTruncation-DoBMvCPi.js";import"./pickAttrs-DnAQBe_Y.js";import"./StatusOkOutline-CUifMYGX.js";import"./StatusOkSolid-BSTEsPDH.js";import"./useTranslation-Dw53Ppw7.js";const l=[{name:"Шаг 1",description:"Описание шага",render:()=>r.createElement(r.Fragment,null,"Содержимое первого шага")},{name:"Шаг 2",render:()=>r.createElement(r.Fragment,null,"Содержимое второго шага")},{name:"Шаг 3",render:()=>r.createElement(r.Fragment,null,"Содержимое третьего шага")}],tr={title:"Screenshot Tests/Wizard",component:o,tags:["!autodocs","!manifest"],parameters:{controls:{include:[]}}},e={args:{steps:l,modal:{title:"My title",visible:!0}},render:i=>r.createElement(o,{view:"modal",...i})},t={args:{steps:l,sidebar:{title:"Wizard in sidebar",visible:!0}},render:i=>r.createElement(o,{view:"sidebar",...i})},ir=["Modal","Sidebar"];var m,a,p;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    steps,
    modal: {
      title: 'My title',
      visible: true
    }
  },
  render: args => <WizardComponent view="modal" {...args} />
}`,...(p=(a=e.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};var n,s,d;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    steps,
    sidebar: {
      title: 'Wizard in sidebar',
      visible: true
    }
  },
  render: args => <WizardComponent view="sidebar" {...args} />
}`,...(d=(s=t.parameters)==null?void 0:s.docs)==null?void 0:d.source}}};export{e as Modal,t as Sidebar,ir as __namedExportsOrder,tr as default};
