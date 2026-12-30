import{F as B}from"./Field-BO-VwKc3.js";import{c}from"./CustomItem-CzajIZEg.js";import{N as F}from"./Notification-sdkZ3t18.js";import{r as u,R as o}from"./iframe-CQjx8IA3.js";import{I as m}from"./InputPassword-BFxa2OxO.js";import{i as x}from"./InputPassword.stories-CtZPGw5f.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./_baseGetTag-Vd11opVv.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./Help-BgvF5da2.js";import"./Menu-CpbHMU-p.js";import"./Sider-jj8B-d_6.js";import"./RightOutlined-gxGaU8nm.js";import"./ArrowRightMini-TpKHZ4Bk.js";import"./Submenu-DeapGFJV.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./NotificationService-3r0zuu8w.js";import"./generateId-BXJELych.js";import"./v4-BoP187Zn.js";import"./useGlobalStyles-DEUmoxMa.js";import"./Button-5gj0zGCY.js";import"./Dropdown-yU4zyNKg.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./ArrowRight-BEnXFxcs.js";import"./button-BAxTNN6U.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./IconResolver-CpDxnNWD.js";import"./Placeholder-DQjZSD9i.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";const h=[{message:"Пароль содержит от 8 до 256 символов.",validate:t=>t.length>=8&&t.length<=256},{message:`Пароль содержит символы как минимум трех групп из четырех:
- верхний регистр (A–Z);
- нижний регистр (a–z);
- цифры (0–9);
- специальные символы (@ # $ % ^ & * - _ ! + = [ ] { } | : ' , . ? / \\ \` ~ " ( ) );`,validate:t=>[/[A-Z]/.test(t),/[a-z]/.test(t),/[0-9]/.test(t),/[@#$%^&*\-_!+=[\]{}|:'",.?/\\`~"()]/.test(t)].filter(Boolean).length>=3},{message:'Пароль не содержит пробелов, символов Юникода или комбинаций "." и "@", расположенных рядом друг с другом.',validate:t=>!/[^\x20-\x7E]/.test(t)&&!t.includes(".@")&&!t.includes("@.")}],D=h.map(t=>({message:t.message,isValid:!1})),Jt={title:"Hexa UI Components/Inputs/InputPassword/Stories",component:m,tags:["!autodocs"],...x},s={render:t=>{const[e,a]=u.useState("");return o.createElement(m,{...t,value:e,onChange:a})}},i={render:t=>{const[e,a]=u.useState("kXp7*8$tE!R&2f"),[l,w]=u.useState(D);u.useEffect(()=>{w(h.map(r=>({message:r.message,isValid:r.validate?r.validate(e):!1})))},[e]);const p=u.useMemo(()=>l.every(r=>r.isValid),[l]),d=p?"success":"error";return o.createElement(B,{control:o.createElement(m,{...t,value:e,onChange:a,validationRules:l,validationStatus:d}),message:p?"Все требования к паролю выполнены":"Некорректный пароль",messageMode:d})},parameters:{design:""}},n={render:t=>{const[e,a]=u.useState("");return o.createElement(o.Fragment,null,o.createElement(F,null),o.createElement(m,{...t,value:e,onChange:a,actions:[{tooltip:"Скопировать",icon:"Copy",onClick:()=>c("Пароль скопирован!")},{tooltip:"Сгенерировать надежный пароль",icon:"Key",onClick:()=>c("Пароль сгенерирован!")}]}))}},Lt=["Basic","WithValidation","WithActions"];var g,v,E;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('');
    return <InputPassword {...args} value={value} onChange={setValue} />;
  }
}`,...(E=(v=s.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var V,f,C;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('kXp7*8$tE!R&2f');
    const [validationResult, setValidationResult] = useState(defaultInputPasswordValidationResult);
    useEffect(() => {
      setValidationResult(inputPasswordValidationRules.map(rule => ({
        message: rule.message,
        isValid: rule.validate ? rule.validate(value) : false
      })));
    }, [value]);
    const isValid = useMemo(() => validationResult.every(r => r.isValid), [validationResult]);
    const validationStatus = isValid ? 'success' : 'error';
    return <Field control={<InputPassword {...args} value={value} onChange={setValue} validationRules={validationResult} validationStatus={validationStatus} />} message={isValid ? 'Все требования к паролю выполнены' : 'Некорректный пароль'} messageMode={validationStatus} />;
  },
  parameters: {
    design: ''
  }
}`,...(C=(f=i.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var S,R,P;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args: TextboxPasswordProps) => {
    const [value, setValue] = useState('');
    return <>
        <Notification />
        <InputPassword {...args} value={value} onChange={setValue} actions={[{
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
}`,...(P=(R=n.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};export{s as Basic,n as WithActions,i as WithValidation,Lt as __namedExportsOrder,Jt as default};
