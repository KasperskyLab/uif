import{r as u,R as t,O as w,V as A}from"./iframe-CQjx8IA3.js";import{N as i}from"./Notification-sdkZ3t18.js";import{n as l,o as n}from"./NotificationService-3r0zuu8w.js";import{C}from"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";import"./generateId-BXJELych.js";import"./v4-BoP187Zn.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";const q={title:"Screenshot Tests/Notification",component:i,tags:["!autodocs"]},B={title:"Go To",onClick:()=>{}},o=(r,e)=>{switch(r){case"info":n.info(e);break;case"success":n.success(e);break;case"warning":n.warning(e);break;case"error":n.error(e);break;case"ai":n.ai(e);break}},m=()=>{const r={description:"Body text",duration:0},e={description:"Body text",duration:0,actionButton:B};o("error",e),o("error",r),o("warning",e),o("warning",r),o("success",e),o("success",r),o("info",e),o("info",r),o("ai",r),o("ai",e)},a={render:()=>(u.useEffect(()=>{l(),m()},[]),t.createElement(i,null))},c={render:()=>(u.useEffect(()=>{l(),m()},[]),t.createElement(i,{noIcon:!0}))},s={render:()=>(u.useEffect(()=>{l(),m()},[]),t.createElement(C,{theme:w.Dark},t.createElement(A,null),t.createElement(i,null)))},f={render:()=>(u.useEffect(()=>{l(),m()},[]),t.createElement(C,{theme:w.Dark},t.createElement(A,null),t.createElement(i,{noIcon:!0})))},z=["DefaultLight","NoIconLight","DefaultDark","NoIconDark"];var p,d,g;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      notificationDestroy();
      openAllNotifications();
    }, []);
    return <Notification />;
  }
}`,...(g=(d=a.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var E,N,D;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      notificationDestroy();
      openAllNotifications();
    }, []);
    return <Notification noIcon />;
  }
}`,...(D=(N=c.parameters)==null?void 0:N.docs)==null?void 0:D.source}}};var h,k,y;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      notificationDestroy();
      openAllNotifications();
    }, []);
    return <ConfigProvider theme={ThemeKey.Dark}>
        <GlobalStyle />
        <Notification />
      </ConfigProvider>;
  }
}`,...(y=(k=s.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var b,I,S;f.parameters={...f.parameters,docs:{...(b=f.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => {
    useEffect(() => {
      notificationDestroy();
      openAllNotifications();
    }, []);
    return <ConfigProvider theme={ThemeKey.Dark}>
        <GlobalStyle />
        <Notification noIcon />
      </ConfigProvider>;
  }
}`,...(S=(I=f.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};export{s as DefaultDark,a as DefaultLight,f as NoIconDark,c as NoIconLight,z as __namedExportsOrder,q as default};
