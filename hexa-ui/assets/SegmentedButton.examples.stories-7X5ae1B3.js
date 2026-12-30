import{T as F}from"./Palette-CRYV-Xaz.js";import{a as H}from"./StoryComponents-CCf-MyEL.js";import{M as D}from"./Modal-D-XTncG5.js";import{c as k,R as e,r as u,H as R}from"./iframe-CQjx8IA3.js";import{o as n}from"./Placeholder-DQjZSD9i.js";import{S as p}from"./SegmentedButton-BKbCkT7h.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./Sidebar-DdPzy85h.js";import"./Portal-D8wmne6B.js";import"./KeyCode-c5NdJp32.js";import"./useForceUpdate-gx4m1znX.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./pickAttrs-DnAQBe_Y.js";import"./StatusOkOutline-CUifMYGX.js";import"./generateId-BXJELych.js";const we={title:"Hexa UI Components/SegmentedButton/Stories",component:p,tags:["!autodocs"]},f=({value:t,type:s,...h})=>{const[o,r]=u.useState(t);return u.useEffect(()=>{r(t)},[s,t]),e.createElement(p,{...h,value:o,onChange:r,type:s})},a={render:f,args:{value:["beforeAfter"],items:[{text:"default",value:"default",testId:"testId",klId:"klId"},{text:"disabled",value:"disabled",disabled:!0},{text:"componentsBefore",value:"before",componentsBefore:[e.createElement(n,{key:"icon"})]},{text:"componentsAfter",value:"after",componentsAfter:[e.createElement(n,{key:"icon"})]},{text:"componentsBefore & componentsAfter",value:"beforeAfter",componentsBefore:[e.createElement(n,{key:"icon"})],componentsAfter:[e.createElement(n,{key:"icon"})]}]}},c={render:t=>e.createElement(H,null,e.createElement(p,{...t,type:"radio"})),args:{value:["checked1"],items:[{text:"checked",value:"checked1"},{text:"unchecked",value:"unchecked1"},{text:"checked",value:"checked2"},{text:"unchecked",value:"unchecked2"},{text:"checked",value:"checked3"}],disabled:!0}},V=R.div`
  width: 600px;
`,l={render:t=>e.createElement(V,null,e.createElement(f,{...t})),args:{isStretch:!0,value:["We"],items:["Mo","Tu","We","Th","Fr","Sa","Su"].map(t=>({text:t,value:t}))}},m={render:f,args:{value:["beforeAfter"],items:[{text:"And thou treble-dated crow That thy sable gender mak'st",value:"default",testId:"testId",klId:"klId",componentsBefore:[e.createElement(n,{key:"icon"})],componentsAfter:[e.createElement(n,{key:"icon"})]},{text:"With the breath thou giv'st and tak'st",value:"disabled",disabled:!0},{text:"'Mongst our mourners shalt thou go",value:"before",componentsBefore:[e.createElement(n,{key:"icon"})]},{text:"Here the anthem doth commence:",value:"after",componentsAfter:[e.createElement(n,{key:"icon"})]},{text:"Love and constancy is dead",value:"beforeAfter",componentsBefore:[e.createElement(n,{key:"icon"})],componentsAfter:[e.createElement(n,{key:"icon"})]}]}},d={render:t=>{const[s,h]=u.useState(t.value),[o,r]=u.useState(null),g=()=>r(null);return e.createElement(e.Fragment,null,e.createElement(p,{...t,value:s,onChange:r}),e.createElement(D,{visible:!!o,header:"Confirm selection change",content:"Are you sure you want to change the selection?",onCancel:g,actions:{FIRST_ACTION:{text:"OK",onClick:()=>{o&&h(o),g()}},SECOND_ACTION:{text:"Cancel",mode:"secondary",onClick:g}}}))},args:a.args},i={args:{source:{segmented_button:k.segmented_button,segmented_button_item:k.segmented_button_item}},render:t=>e.createElement(F,{...t})},Ne=["Basic","Disabled","Stretched","Overflow","PreventChangeValue","ColorTokens"];var v,b,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: ControllableSegmentedButton,
  args: {
    value: ['beforeAfter'],
    items: [{
      text: 'default',
      value: 'default',
      testId: 'testId',
      klId: 'klId'
    }, {
      text: 'disabled',
      value: 'disabled',
      disabled: true
    }, {
      text: 'componentsBefore',
      value: 'before',
      componentsBefore: [<Placeholder key="icon" />]
    }, {
      text: 'componentsAfter',
      value: 'after',
      componentsAfter: [<Placeholder key="icon" />]
    }, {
      text: 'componentsBefore & componentsAfter',
      value: 'beforeAfter',
      componentsBefore: [<Placeholder key="icon" />],
      componentsAfter: [<Placeholder key="icon" />]
    }]
  }
}`,...(x=(b=a.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var S,y,C;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args: SegmentedButtonProps) => <StoryColumn>
      <SegmentedButton {...args} type="radio" />
    </StoryColumn>,
  args: {
    value: ['checked1'],
    items: [{
      text: 'checked',
      value: 'checked1'
    }, {
      text: 'unchecked',
      value: 'unchecked1'
    }, {
      text: 'checked',
      value: 'checked2'
    }, {
      text: 'unchecked',
      value: 'unchecked2'
    }, {
      text: 'checked',
      value: 'checked3'
    }],
    disabled: true
  }
}`,...(C=(y=c.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var A,B,E;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: (args: SegmentedButtonProps) => <StyledContainer>
      <ControllableSegmentedButton {...args} />
    </StyledContainer>,
  args: {
    isStretch: true,
    value: ['We'],
    items: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(item => ({
      text: item,
      value: item
    }))
  }
}`,...(E=(B=l.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var I,P,_;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: ControllableSegmentedButton,
  args: {
    value: ['beforeAfter'],
    items: [{
      text: 'And thou treble-dated crow That thy sable gender mak\\'st',
      value: 'default',
      testId: 'testId',
      klId: 'klId',
      componentsBefore: [<Placeholder key="icon" />],
      componentsAfter: [<Placeholder key="icon" />]
    }, {
      text: 'With the breath thou giv\\'st and tak\\'st',
      value: 'disabled',
      disabled: true
    }, {
      text: '\\'Mongst our mourners shalt thou go',
      value: 'before',
      componentsBefore: [<Placeholder key="icon" />]
    }, {
      text: 'Here the anthem doth commence:',
      value: 'after',
      componentsAfter: [<Placeholder key="icon" />]
    }, {
      text: 'Love and constancy is dead',
      value: 'beforeAfter',
      componentsBefore: [<Placeholder key="icon" />],
      componentsAfter: [<Placeholder key="icon" />]
    }]
  }
}`,...(_=(P=m.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var T,M,O;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(args.value);
    const [pending, setPending] = useState<string[] | null>(null);
    const closeModal = () => setPending(null);
    return <>
        <SegmentedButton {...args} value={value} onChange={setPending} />
        <Modal visible={!!pending} header="Confirm selection change" content="Are you sure you want to change the selection?" onCancel={closeModal} actions={{
        FIRST_ACTION: {
          text: 'OK',
          onClick: () => {
            if (pending) setValue(pending);
            closeModal();
          }
        },
        SECOND_ACTION: {
          text: 'Cancel',
          mode: 'secondary',
          onClick: closeModal
        }
      }} />
      </>;
  },
  args: Basic.args
}`,...(O=(M=d.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var w,N,W;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    source: {
      segmented_button: componentColors.segmented_button,
      segmented_button_item: componentColors.segmented_button_item
    }
  },
  render: args => <ThemedPalette {...args} />
}`,...(W=(N=i.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};export{a as Basic,i as ColorTokens,c as Disabled,m as Overflow,d as PreventChangeValue,l as Stretched,Ne as __namedExportsOrder,we as default};
