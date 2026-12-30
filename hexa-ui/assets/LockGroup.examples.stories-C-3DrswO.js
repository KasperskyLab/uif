import{I as T,R as e,S as x,T as f}from"./iframe-CQjx8IA3.js";import{T as A}from"./Textbox-CiSXJj2M.js";import{P as B}from"./FormLabel-CbIm2vg-.js";import{T as m}from"./Tag-DYsScH5h.js";import{M as L}from"./meta-CIhoNxAS.js";import{L as a}from"./LockGroup-2Nrnyh-c.js";import"./preload-helper-Dp1pzeXC.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./SearchOutlined-B9y5DpTW.js";import"./button-BAxTNN6U.js";import"./wave-UOV-EV4B.js";import"./useMergedState-CgUORPOz.js";import"./InputPassword-BFxa2OxO.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./IconResolver-CpDxnNWD.js";import"./Placeholder-DQjZSD9i.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./StatusWarningSolid-n_fNvEFY.js";const D4={title:"Hexa UI Components/LockGroup/Stories",component:a,tags:["!autodocs"],parameters:{badges:[T.stable],design:L.pixsoView}},t={args:{title:"Заголовок",statusText:"Настройка доступна для редактирования",onLockChange:u=>alert(`Замок ${u?"закрыт":"открыт"}`)},render:u=>e.createElement(a,{...u},e.createElement(A,{value:"12345"}))},r={args:{title:"Заголовок",informationText:e.createElement(f,null,"Информационный текст с ",e.createElement("a",null,"ссылкой"))},render:u=>e.createElement(a,{...u})},o={args:{title:"Заголовок",titleElementAfter:e.createElement(x,{gap:"dependent"},e.createElement(m,null,"Windows"),e.createElement(m,null,"Mac"),e.createElement(B,{content:e.createElement(e.Fragment,null,"Некоторое содержимое")},e.createElement(m,null,"Linux (переопределено)")))},render:u=>e.createElement(a,{...u})},S4=["Basic","WithInformationText","ElementAfter"];var n,p,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    title: 'Заголовок',
    statusText: 'Настройка доступна для редактирования',
    onLockChange: checked => alert(\`Замок \${checked ? 'закрыт' : 'открыт'}\`)
  },
  render: args => <LockGroup {...args}>
      <Textbox value="12345" />
    </LockGroup>
}`,...(i=(p=t.parameters)==null?void 0:p.docs)==null?void 0:i.source}}};var s,c,l;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    title: 'Заголовок',
    informationText: <Text>Информационный текст с <a>ссылкой</a></Text>
  },
  render: args => <LockGroup {...args} />
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var E,g,d;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    title: 'Заголовок',
    titleElementAfter: <Space gap="dependent">
        <Tag>Windows</Tag>
        <Tag>Mac</Tag>
        <Popover content={<>Некоторое содержимое</>}>
          <Tag>Linux (переопределено)</Tag>
        </Popover>
      </Space>
  },
  render: args => <LockGroup {...args} />
}`,...(d=(g=o.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{t as Basic,o as ElementAfter,r as WithInformationText,S4 as __namedExportsOrder,D4 as default};
