import{r as x,R as o,I as l}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as p,g as f}from"./propPresentation-ECMQlxR4.js";import{a as _}from"./StoryComponents-CCf-MyEL.js";import{T as h,B as y}from"./basic-data-transfer.addon-CPg8Hxcr.js";const B=`\r

total 244684\r

drwxr-x--- 11 xdr  xdr         4096 Jul  8 12:36 .\r
drwxr-xr-x  3 root root        4096 Oct  8  2024 ..\r
drwxrwxr-x  3 xdr  xdr         4096 Apr 28 15:08 AST\r
drwxrwxr-x  2 xdr  xdr         4096 Apr  4 13:27 \x1B[01;34m.astconfig\x1B[0m\r
-rw-------  1 xdr  xdr       119234 Jul  8 12:36 .bash_history\r
-rw-r--r--  1 xdr  xdr          220 Mar 31  2024 .bash_logout\r
-rw-r--r--  1 xdr  xdr         3902 Oct  8  2024 .bashrc\r
drwx------  5 xdr  xdr         4096 Dec 19  2024 \x1B[01;34m.cache\x1B[0m\r
drwx------  4 xdr  xdr         4096 Dec 12  2024 \x1B[01;34m.config\x1B[0m\r

\x1B[?2004hANSI colors\r

\x1B[00;30m 0030 black\r
\x1B[00;31m 0031 red\r
\x1B[00;32m 0032 green\r
\x1B[00;33m 0033 yellow\r
\x1B[00;34m 0034 blue\r
\x1B[00;35m 0035 magenta\r
\x1B[00;36m 0036 cyan\r
\x1B[00;37m 0037 white\r
\x1B[00;90m 0090 brightBlack\r
\x1B[00;91m 0091 brightRed\r
\x1B[00;92m 0092 brightGreen\r
\x1B[00;93m 0093 brightYellow\r
\x1B[00;94m 0094 brightBlue\r
\x1B[00;95m 0095 brightMagenta\r
\x1B[00;96m 0096 brightCyan\r
\x1B[00;97m 0097 brightWhite\r
`;class w{constructor(){this._handlers={open:[],message:[],error:[],close:[]}}connect(){setTimeout(()=>{this._triggerEvent("open",new Event("open")),this._sendWelcomeMessage()},100)}_sendWelcomeMessage(){setTimeout(()=>{this._triggerMessage({method:"output",data:"\x1B[?2004hmock@dcdcdc-dcdcd-1:~$ "})},150)}send(e){const t=JSON.parse(e);let r=t.data;r==="\r"&&(r=B),t.method==="input"&&setTimeout(()=>{this._triggerMessage({method:"output",data:r})},50)}close(){this._triggerEvent("close",new CloseEvent("close")),this._handlers={open:[],message:[],error:[],close:[]}}_triggerEvent(e,t){if(e==="close")return this._handlers[e].forEach(r=>r(t));this._handlers[e].forEach(r=>r(t))}_triggerMessage(e){const t=new MessageEvent("message",{data:JSON.stringify(e)});this._handlers.message.forEach(r=>r(t))}addEventListener(e,t){e==="open"?this._handlers.open.push(t):e==="message"?this._handlers.message.push(t):e==="error"?this._handlers.error.push(t):e==="close"&&this._handlers.close.push(t)}removeEventListener(e,t){let r;if(e==="open")r=this._handlers.open;else if(e==="message")r=this._handlers.message;else if(e==="error")r=this._handlers.error;else if(e==="close")r=this._handlers.close;else return;const a=r.indexOf(t);a!==-1&&r.splice(a,1)}get readyState(){return WebSocket.OPEN}}class S extends y{constructor(){super(...arguments),this._onBinary=e=>{if(!this.checkSocketIsOpen())return;const t=new Uint8Array(e.length);for(let r=0;r<e.length;++r)t[r]=e.charCodeAt(r)&255;this._socket.send(JSON.stringify({method:"input",data:t}))},this.onData=e=>{this.checkSocketIsOpen()&&this._socket.send(JSON.stringify({method:"input",data:e}))},this.onSocketMessage=e=>{var t;try{const r=JSON.parse(e.data);r.method==="output"&&((t=this._terminal)==null||t.write(r.data))}catch(r){console.error("Error parsing message:",r)}}}activate(e){super.activate(e),this.registerHandler(e.onBinary(t=>this._onBinary(t)))}dispose(){}deactivate(){this._socket.close()}}const i=({width:s="1232px",height:e="1000px",showOutput:t=!1})=>{const r=x.useMemo(()=>{const a=new w;return a.connect(),t&&setTimeout(()=>{a.send(JSON.stringify({method:"input",data:"\r"}))},200),new S(a)},[t]);return o.createElement("div",{style:{width:s,height:e}},o.createElement(h,{dataTransferAddon:r}))};try{i.displayName="TerminalDemo",i.__docgenInfo={description:"",displayName:"TerminalDemo",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/terminal/stories/TerminalDemo.tsx",methods:[],props:{width:{defaultValue:{value:"1232px"},declarations:[{fileName:"kaspersky-hexa-ui/src/terminal/stories/TerminalDemo.tsx",name:"TypeLiteral"}],description:"",name:"width",required:!1,tags:{},type:{name:"string"}},height:{defaultValue:{value:"1000px"},declarations:[{fileName:"kaspersky-hexa-ui/src/terminal/stories/TerminalDemo.tsx",name:"TypeLiteral"}],description:"",name:"height",required:!1,tags:{},type:{name:"string"}},showOutput:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/terminal/stories/TerminalDemo.tsx",name:"TypeLiteral"}],description:"",name:"showOutput",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}const T="",k={pixsoView:T},b={},g={},u={argTypes:p(g),args:b,decorators:[(s,e)=>o.createElement(_,{style:{minWidth:"100px",maxWidth:"400px"}},o.createElement(s,{...e}))],parameters:{badges:[l.stable,l.reviewedByDesign],design:k.pixsoView}},E={title:"Hexa UI Components/Terminal",component:h,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["terminalStorySettings"],...u},n={render:()=>o.createElement(i,null),parameters:{controls:{include:f(g),sort:"none"}}},v=["terminalStorySettings","Playground"];var c,d,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <TerminalDemo />,
  parameters: {
    controls: {
      include: getControlsInclude(terminalPropPresentation),
      sort: 'none'
    }
  }
}`,...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};const C=Object.freeze(Object.defineProperty({__proto__:null,Playground:n,__namedExportsOrder:v,default:E,terminalStorySettings:u},Symbol.toStringTag,{value:"Module"}));export{i as T,C as a,u as t};
