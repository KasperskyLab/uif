import{T as y}from"./Palette-CRYV-Xaz.js";import{F as M}from"./Field-BO-VwKc3.js";import{c as x}from"./CustomItem-CzajIZEg.js";import{N as _}from"./Notification-sdkZ3t18.js";import{c as H,R as o,r}from"./iframe-CQjx8IA3.js";import{M as I}from"./migrationInputPassword-Dz-v3gWC.js";import{T as c}from"./Textbox-CiSXJj2M.js";import{t as W}from"./Textbox.stories-iIC3QjzP.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./_baseGetTag-Vd11opVv.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./Help-BgvF5da2.js";import"./Menu-CpbHMU-p.js";import"./Sider-jj8B-d_6.js";import"./RightOutlined-gxGaU8nm.js";import"./ArrowRightMini-TpKHZ4Bk.js";import"./Submenu-DeapGFJV.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./NotificationService-3r0zuu8w.js";import"./generateId-BXJELych.js";import"./v4-BoP187Zn.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./button-BAxTNN6U.js";import"./useMergedState-CgUORPOz.js";import"./InputPassword-BFxa2OxO.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./ArrowRight-BEnXFxcs.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./IconResolver-CpDxnNWD.js";import"./Placeholder-DQjZSD9i.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";const k=[{message:"Пароль содержит от 8 до 256 символов.",validate:t=>t.length>=8&&t.length<=256},{message:`Пароль содержит символы как минимум трех групп из четырех:
- верхний регистр (A–Z);
- нижний регистр (a–z);
- цифры (0–9);
- специальные символы (@ # $ % ^ & * - _ ! + = [ ] { } | : ' , . ? / \\ \` ~ " ( ) );`,validate:t=>[/[A-Z]/.test(t),/[a-z]/.test(t),/[0-9]/.test(t),/[@#$%^&*\-_!+=[\]{}|:'",.?/\\`~"()]/.test(t)].filter(Boolean).length>=3},{message:'Пароль не содержит пробелов, символов Юникода или комбинаций "." и "@", расположенных рядом друг с другом.',validate:t=>!/[^\x20-\x7E]/.test(t)&&!t.includes(".@")&&!t.includes("@.")}],$=k.map(t=>({message:t.message,isValid:!1})),ge={title:"Hexa UI Components/Inputs/Textbox/Stories",component:c,tags:["!autodocs"],...W},i={args:{showClearButton:!1}},n={render:t=>{const[e,a]=r.useState("");return o.createElement(c.Password,{...t,value:e,onChange:s=>a(s)})}},m={render:t=>{const[e,a]=r.useState("kXp7*8$tE!R&2f"),[s,A]=r.useState($);r.useEffect(()=>{A(k.map(u=>({message:u.message,isValid:u.validate?u.validate(e):!1})))},[e]);const d=r.useMemo(()=>s.every(u=>u.isValid),[s]),g=d?"success":"error";return o.createElement(M,{control:o.createElement(c.Password,{...t,value:e,onChange:a,validationRules:s,validationStatus:g}),message:d?"Все требования к паролю выполнены":"Некорректный пароль",messageMode:g})},parameters:{design:I.pixsoView}},l={render:t=>{const[e,a]=r.useState("");return o.createElement(o.Fragment,null,o.createElement(_,null),o.createElement(c.Password,{...t,value:e,onChange:a,actions:[{tooltip:"Скопировать",icon:"Copy",onClick:()=>x("Пароль скопирован!")},{tooltip:"Сгенерировать надежный пароль",icon:"Key",onClick:()=>x("Пароль сгенерирован!")}]}))}},p={args:{source:H.input_text},render:t=>o.createElement(y,{...t})},xe=["Basic","PasswordTextbox","PasswordWithValidation","PasswordWithActions","ColorTokens"];var v,E,V;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    showClearButton: false
  }
}`,...(V=(E=i.parameters)==null?void 0:E.docs)==null?void 0:V.source}}};var f,C,P;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('');
    return <Textbox.Password {...args} value={value} onChange={nextValue => setValue(nextValue)} />;
  }
}`,...(P=(C=n.parameters)==null?void 0:C.docs)==null?void 0:P.source}}};var w,S,R;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('kXp7*8$tE!R&2f');
    const [validationResult, setValidationResult] = useState(defaultValidationResult);
    useEffect(() => {
      setValidationResult(validationRules.map(rule => ({
        message: rule.message,
        isValid: rule.validate ? rule.validate(value) : false
      })));
    }, [value]);
    const isValid = useMemo(() => validationResult.every(r => r.isValid), [validationResult]);
    const validationStatus = isValid ? 'success' : 'error';
    return <Field control={<Textbox.Password {...args} value={value} onChange={setValue} validationRules={validationResult} validationStatus={validationStatus} />} message={isValid ? 'Все требования к паролю выполнены' : 'Некорректный пароль'} messageMode={validationStatus} />;
  },
  parameters: {
    design: MigrationInputPasswordData.pixsoView
  }
}`,...(R=(S=m.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};var h,T,B;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('');
    return <>
        <Notification />
        <Textbox.Password {...args} value={value} onChange={setValue} actions={[{
        tooltip: 'Скопировать',
        icon: 'Copy',
        onClick: () => clickHandler('Пароль скопирован!')
      }, {
        tooltip: 'Сгенерировать надежный пароль',
        icon: 'Key',
        onClick: () => clickHandler('Пароль сгенерирован!')
      }]} />
      </>;
  }
}`,...(B=(T=l.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var D,F,b;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    source: componentColors.input_text
  },
  render: args => <ThemedPalette {...args} />
}`,...(b=(F=p.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};export{i as Basic,p as ColorTokens,n as PasswordTextbox,l as PasswordWithActions,m as PasswordWithValidation,xe as __namedExportsOrder,ge as default};
