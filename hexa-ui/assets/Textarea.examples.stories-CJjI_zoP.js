import{r as E}from"./StoryComponents-CCf-MyEL.js";import{v as D}from"./typesHelpers-tpz7Of7L.js";import{r as m,R as O}from"./iframe-CQjx8IA3.js";import{T as w}from"./Textbox-CiSXJj2M.js";import{t as L}from"./Textarea.stories-D-393H8v.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./button-BAxTNN6U.js";import"./useMergedState-CgUORPOz.js";import"./InputPassword-BFxa2OxO.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./IconResolver-CpDxnNWD.js";import"./Placeholder-DQjZSD9i.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";const He={title:"Hexa UI Components/Textarea/Stories",component:w.Textarea,tags:["!autodocs"],...L},n="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",a=(e,t=n,r)=>O.createElement(w.Textarea,{...e,value:t,onChange:r}),s={render:e=>{const[t,r]=m.useState(n),[o,C]=m.useState("");return O.createElement("div",{style:{display:"flex",flexDirection:"column",gap:16,width:400}},a(e,t,p=>r(p)),a({...e,placeholder:"Empty textarea",rows:5},o,p=>C(p)))}},i={render:e=>{const[t,r]=m.useState(n);return E([{label:"default",content:a(e,t,o=>r(o))},{label:"readonly",content:a({...e,readOnly:!0},n)},{label:"disabled",content:a({...e,disabled:!0},n)}])},argTypes:{disabled:{control:!1,table:{disable:!0}},readOnly:{control:!1,table:{disable:!0}}},args:{disabled:!1,readOnly:!1}},u={render:e=>E(D.map(t=>({label:t,content:a({...e,validationStatus:t},n)})))},l={render:e=>{const[t,r]=m.useState("Текст в поле с ограничением.");return a({...e,showCount:!0,maxLength:100},t,o=>r(o))}},Ue=["Basic","State","ValidationStatus","WithCounter"];var d,c,x;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(textareaValue);
    const [emptyValue, setEmptyValue] = useState('');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      width: 400
    }}>
        {renderTextarea(args, value, v => setValue(v))}
        {renderTextarea({
        ...args,
        placeholder: 'Empty textarea',
        rows: 5
      }, emptyValue, v => setEmptyValue(v))}
      </div>;
  }
}`,...(x=(c=s.parameters)==null?void 0:c.docs)==null?void 0:x.source}}};var y,b,v;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(textareaValue);
    return renderVariants([{
      label: 'default',
      content: renderTextarea(args, value, v => setValue(v))
    }, {
      label: 'readonly',
      content: renderTextarea({
        ...args,
        readOnly: true
      }, textareaValue)
    }, {
      label: 'disabled',
      content: renderTextarea({
        ...args,
        disabled: true
      }, textareaValue)
    }], true);
  },
  argTypes: {
    disabled: {
      control: false,
      table: {
        disable: true
      }
    },
    readOnly: {
      control: false,
      table: {
        disable: true
      }
    }
  },
  args: {
    disabled: false,
    readOnly: false
  }
}`,...(v=(b=i.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var V,g,S;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: args => renderVariants(validationStatuses.map(status => ({
    label: status,
    content: renderTextarea({
      ...args,
      validationStatus: status
    }, textareaValue)
  })), true)
}`,...(S=(g=u.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var f,T,h;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('Текст в поле с ограничением.');
    return renderTextarea({
      ...args,
      showCount: true,
      maxLength: 100
    }, value, v => setValue(v));
  }
}`,...(h=(T=l.parameters)==null?void 0:T.docs)==null?void 0:h.source}}};export{s as Basic,i as State,u as ValidationStatus,l as WithCounter,Ue as __namedExportsOrder,He as default};
