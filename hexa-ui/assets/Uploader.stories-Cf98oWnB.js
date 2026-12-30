import{I as i,R as o,a as f,P as S}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as x,g as w}from"./propPresentation-ECMQlxR4.js";import{M as C}from"./meta-DPA9fCsy.js";import{U as m}from"./Uploader-3nnTX5N0.js";const P={description:"Максимум 8 файлов, общий размер до 320 МБ",maxCount:8,maxTotalSize:320*1024,size:"medium"},p={size:{control:"inline-radio",options:["small","medium"]},disabled:{control:"boolean"},manual:{control:"boolean"},maxCount:{control:{type:"number",min:1}},maxFileSize:{control:{type:"number",min:0}},maxTotalSize:{control:{type:"number",min:0}},showProgress:{control:"boolean"},truncateFileName:{control:"boolean"},fullHeight:{control:"boolean"},validationStatus:{control:"inline-radio",options:["default","error"]},description:{control:"text"},accept:{control:"text"},directory:{control:"boolean"}},g={argTypes:x(p),args:{...P,customRequest:h},parameters:{actions:{argTypesRegex:"^(on.*|action)"},badges:[i.stable,i.reviewedByDesign],design:C.pixsoView}},T={title:"Hexa UI Components/Uploader",component:m,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["uploaderStorySettings"],...g};function h({file:r,onError:n,onProgress:a,onSuccess:u}){let t=0,l=!1;async function y(){for(;;){if(await new Promise(b=>setTimeout(b,500)),l)return;if(t+=Math.floor(Math.random()*15),t>20&&r.name.includes("error")){n==null||n(new Error("Something goes wrong."));return}else if(t<100)a==null||a({percent:t});else{u==null||u({});return}}}return y(),{abort(){l=!0}}}const e={render:r=>o.createElement("div",{style:{width:"100%"}},o.createElement(f,{closable:!1,mode:"info"},o.createElement(S,null,'Вы можете сэмулировать ошибку загрузки, выбрав файл с подстрокой "error" в имени.')),o.createElement(m,{...r,style:{marginTop:16}})),parameters:{controls:{include:w(p),sort:"none"}}},E=["uploaderStorySettings","Playground"];var s,d,c;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: args => <div style={{
    width: '100%'
  }}>
      <SectionMessage closable={false} mode="info">
        <P>Вы можете сэмулировать ошибку загрузки, выбрав файл с подстрокой &quot;error&quot; в имени.</P>
      </SectionMessage>

      <Uploader {...args} style={{
      marginTop: 16
    }} />
    </div>,
  parameters: {
    controls: {
      include: getControlsInclude(uploaderPropPresentation),
      sort: 'none'
    }
  }
}`,...(c=(d=e.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:E,default:T,uploaderStorySettings:g},Symbol.toStringTag,{value:"Module"}));export{A as U,g as u};
