import{R as e,b as F,ac as oe,G as pe,ao as de,T as me,r as g,h as ce,j as w,A as B,aI as ue,H as he}from"./iframe-CQjx8IA3.js";const fe=e.forwardRef((a,l)=>e.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,fill:"none",viewBox:"0 0 16 16",ref:l,...a},e.createElement("path",{fill:F(a.color)||a.color||"currentColor",fillRule:"evenodd",d:"M11.3982 1.45c1.7397 0 3.15 1.4102 3.15 3.15v6.8c0 1.7396-1.4103 3.1499-3.15 3.1499H4.6019c-1.7397 0-3.15-1.4103-3.15-3.1499V4.6c0-1.7398 1.4103-3.15 3.15-3.15zM7.0008 13.2499v-10.5h4.3974c1.0217 0 1.85.8284 1.85 1.85V11.4c0 1.0217-.8283 1.8499-1.85 1.8499z"}))),X=e.memo(e.forwardRef((a,l)=>{const{klId:o,testId:m,...c}=a;return e.createElement(fe,{"kl-id":o,"data-testid":m,ref:l,...c})}));X.displayName="HidePanelLeft";const ge=e.forwardRef((a,l)=>e.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,fill:"none",viewBox:"0 0 16 16",ref:l,...a},e.createElement("path",{fill:F(a.color)||a.color||"currentColor",fillRule:"evenodd",d:"M14.5481 4.6c0-1.7398-1.4103-3.15-3.15-3.15H4.6019c-1.7397 0-3.15 1.4102-3.15 3.15v6.8c0 1.7396 1.4103 3.1499 3.15 3.1499h6.7962c1.7397 0 3.15-1.4103 3.15-3.1499zM5.7008 2.75h-1.099c-1.0216 0-1.85.8282-1.85 1.85v6.8c0 1.0217.8284 1.8499 1.85 1.8499h1.099zm1.3 10.4999h4.3973c1.0218 0 1.85-.8282 1.85-1.8499V4.6c0-1.0218-.8282-1.85-1.85-1.85H7.0008z"}))),Y=e.memo(e.forwardRef((a,l)=>{const{klId:o,testId:m,...c}=a;return e.createElement(ge,{"kl-id":o,"data-testid":m,ref:l,...c})}));Y.displayName="ShowPanelLeft";const ye=oe`
  --panel-padding: var(--spacing--padding_xl);

  width: var(--panel-size, 280px);
  min-width: 200px;
  max-width: 80%;
  position: relative;
  background-color: var(--panel--bg--enabled);
  overflow: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: var(--spacing--gap_section);
  padding: var(--panel-padding) 0;
  
  &.panel-hidden {
    display: none;
  }

  .hexa-ui-panel-minimize {
    &.minimize-right {
      transform: rotate(180deg);
    }
    &.minimize-top {
      transform: rotate(90deg);
    }
    &.minimize-bottom {
      transform: rotate(-90deg);
    }
  }

  .panel-minimized.panel-parent &,
  &.panel-minimized {
    --panel-size: 64px;
    min-width: 64px;
    transition: width ease 200ms;

    .hexa-ui-panel-header-title {
      display: none;
    }

    .hexa-ui-panel-container {
      overflow-x: hidden;
      word-break: break-word;
    }
  }
  
  &.panel-medium {
    --panel-padding: var(--spacing--padding_l);
  }

  &.panel-horizontal {
    width: auto;
    height: var(--panel-size, 180px);
    overflow-x: auto;
    overflow-y: hidden;
  }

  &.panel-resizable {
    > .hexa-ui-panel-handle {
      cursor: col-resize;

      &:before,
      &:after {
        display: block;
      }

      &:hover {
        &:after,
        &:before {
          background-color: var(--panel--border--hover);
        }
      }
    }

    &.panel-horizontal {
      > .hexa-ui-panel-handle {
        cursor: row-resize;
      }
    }
  }

  &.panel-horizontal {
    max-width: unset;
    min-height: 135px;
    max-height: 80%;

    &.panel-minimized {
      min-height: 64px;
    }
  }

  &.panel-parent {
    padding: 0;

    > .hexa-ui-panel-handle {
      z-index: 2;
    }

    > .hexa-ui-panel-container {
      padding: 0;
      margin: 0;
      scrollbar-gutter: auto;
      justify-content: stretch;
      flex-direction: column;

      > .hexa-ui-panel {
        width: auto;
        max-width: unset;
        min-height: 24px;
        max-height: 90%;

        &.panel-not-resizable {
          flex: auto;

          .hexa-ui-panel-handle {
            display: none;
          }
        }
      }
    }

    &.panel-horizontal {
      > .hexa-ui-panel-container {
        flex-direction: row;

        > .hexa-ui-panel {
          width: var(--panel-size, 280px);
          min-width: 200px;
          max-width: 80%;
        }
      }
    }
  }

  .hexa-ui-panel-handle {
    position: absolute;
    display: flex;
    left: 0;
    top: 0;
    bottom: 0;
    width: 7px;
    align-items: center;
    user-select: none;
    z-index: 1;
    transform: translate(0);
    

    &:before {
      content: '';
      width: 1px;
      background-color: var(--panel--border--enabled);
      align-self: normal;
    }

    &:after {
      position: fixed;
      content: '';
      display: none;
      width: 3px;
      height: 40px;
      border-radius: 6px;
      background-color: var(--panel--border--enabled);
      translate: -1px 0;
    }

    &.handle-right {
      left: auto;
      right: 0;
      flex-direction: row-reverse;

      &:after {
        translate: 1px 0;
      }
    }

    &.handle-top,
    &.handle-bottom {
      left: 0;
      right: 0;
      top: 0;
      width: auto;
      height: 8px;
      flex-direction: column;

      &:before {
        width: auto;
        height: 1px;
      }

      &:after {
        width: 40px;
        height: 3px;
        translate: 0 -1px;
      }
    }

    &.handle-bottom {
      top: auto;
      bottom: 0;
      flex-direction: column-reverse;

      &:after {
        translate: 0 1px;
      }
    }
  }

  .hexa-ui-panel-header,
  .hexa-ui-panel-parent-header {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 0 var(--panel-padding);
    gap: 8px;

    &:empty {
      display: none;
    }

    .hexa-ui-panel-header-title {
      margin-inline-end: auto;
    }
  }

  .hexa-ui-panel-header {
    .panel-parent.panel-minimizable & {
      margin-inline-end: 24px;
    }
  }

  .hexa-ui-panel-parent-header {
    position: absolute;
    z-index: 1;
    inset: 24px 0 auto 0;
  }

  .hexa-ui-panel-container {
    flex: 1 1 0;
    display: flex;
    overflow: auto;
    padding: 0 8px 0 var(--panel-padding);
    margin-right: 8px;
    scrollbar-gutter: stable;

    &::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: var(--scrollbar--bar--enabled);
      border-radius: 6px;
    }
  }

  .hexa-ui-panel-bottom {
    padding: 0 var(--panel-padding);
  }
`,xe={small:me,medium:de,large:pe},I=({text:a,size:l="large"})=>{const o=xe[l];return e.createElement(o,null,a)};try{I.displayName="PanelTitle",I.__docgenInfo={description:"",displayName:"PanelTitle",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/panel/PanelTitle.tsx",methods:[],props:{text:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"",name:"text",required:!1,tags:{},type:{name:"string"}},size:{defaultValue:{value:"large"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"",name:"size",required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}}},tags:{}}}catch{}const ke=he.div`
  ${ye}
`,i={HORIZONTAL:"horizontal",VERTICAL:"vertical"},U=64,ve=280,be=180,ze=200,we=150,j=({children:a,className:l,testId:o,klId:m,componentType:c,resizeHandle:n="left",resizable:N=!1,closable:G=!0,minimizable:y=!1,minimized:W,onMinimize:p,onClose:T,open:P=!0,title:V,titleSize:J="large",sectionBottom:R,elementAfter:_,initialSize:E,padding:K="large",parentLayout:u,onResize:L})=>{const[Q,q]=g.useState(!P),[x,H]=g.useState(!!W),{testAttributes:A}=ce({testId:o,klId:m,componentType:c}),d=g.useRef(null),h=(t,s)=>{var r;(r=d.current)==null||r.style.setProperty(t,s)},S=t=>{var s;return(s=d.current)==null?void 0:s.style.getPropertyValue(t).trim()},k=["left","right"].includes(n)?i.VERTICAL:i.HORIZONTAL,C=()=>{var r;const t=k===i.HORIZONTAL?be:ve,s=S("--panel-size-memo");h("--panel-size",s||`${E||t}px`),(r=d.current)==null||r.style.removeProperty("--panel-size-memo")},ee=()=>{h("--panel-size-memo",S("--panel-size")),h("--panel-size",`${U}px`)};g.useEffect(()=>{q(!P)},[P]),g.useEffect(()=>{E&&C()},[E]);const ae=()=>{q(!0),T==null||T()},M=t=>{p==null||p(t),H(t)},te=()=>{H(t=>(p==null||p(!t),t?C():ee(),!t))},le=t=>{if(!d.current)return;const s={x:t.clientX,y:t.clientY},r=window.getComputedStyle(d.current),ne=parseInt(r.width,10),ie=parseInt(r.height,10),se=["right","bottom"].includes(n)?1:-1;let v=x;const D=({event:f,orientation:re=i.VERTICAL})=>{const b=re===i.VERTICAL?{track:f.clientX-s.x,threshold:ze,size:ne}:{track:f.clientY-s.y,threshold:we,size:ie},z=b.size+b.track*se;L==null||L(z),z>=b.threshold&&(v&&M(!1),v=!1,h("--panel-size",`${z}px`)),y&&z<b.threshold&&(!v&&M(!0),v=!0,h("--panel-size",`${U}px`))},Z=f=>{k===i.VERTICAL&&D({event:f,orientation:i.VERTICAL}),k===i.HORIZONTAL&&D({event:f,orientation:i.HORIZONTAL})},$=()=>{document.removeEventListener("mousemove",Z),document.removeEventListener("mouseup",$)};N&&(document.addEventListener("mousemove",Z),document.addEventListener("mouseup",$))},O=()=>e.createElement(B,{className:w("hexa-ui-panel-minimize",{"minimize-right":n==="left"},{"minimize-left":n==="right"},{"minimize-bottom":n==="top"},{"minimize-top":n==="bottom"}),icon:x?e.createElement(Y,null):e.createElement(X,null),onClick:te});return e.createElement(ke,{className:w("hexa-ui-panel",l,{"panel-horizontal":k===i.HORIZONTAL},{"panel-resizable":N},{"panel-not-resizable":!N},{"panel-minimizable":y},{"panel-minimized":x},{"panel-hidden":Q},{"panel-medium":K==="medium"},{"panel-parent":u}),ref:d,...A},e.createElement("div",{className:w("hexa-ui-panel-handle",{"handle-left":n==="left"},{"handle-right":n==="right"},{"handle-top":n==="top"},{"handle-bottom":n==="bottom"}),onMouseDown:le}),!u&&e.createElement("div",{className:"hexa-ui-panel-header"},V&&e.createElement("div",{className:"hexa-ui-panel-header-title"},e.createElement(I,{text:V,size:J})),_&&e.createElement("div",{className:"hexa-ui-panel-header-after"},_),y&&O(),G&&!x&&!u&&e.createElement(B,{className:"hexa-ui-panel-close",size:"large",onClick:ae})),u&&e.createElement("div",{className:"hexa-ui-panel-parent-header"},y&&O()),e.createElement("div",{className:w("hexa-ui-panel-container"),...ue("body",A)},a),R&&!u&&e.createElement("div",{className:"hexa-ui-panel-bottom"},R))};try{j.displayName="Panel",j.__docgenInfo={description:"",displayName:"Panel",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/panel/Panel.tsx",methods:[],props:{children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel body content",name:"children",required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Css class",name:"className",required:!1,tags:{},type:{name:"string"}},resizeHandle:{defaultValue:{value:"left"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Resize control position",name:"resizeHandle",required:!1,tags:{},type:{name:"enum",raw:'"left" | "right" | "top" | "bottom"',value:[{value:'"left"'},{value:'"right"'},{value:'"top"'},{value:'"bottom"'}]}},resizable:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel is resizable",name:"resizable",required:!1,tags:{},type:{name:"boolean"}},closable:{defaultValue:{value:"true"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel is closable",name:"closable",required:!1,tags:{},type:{name:"boolean"}},minimizable:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel is minimizable",name:"minimizable",required:!1,tags:{},type:{name:"boolean"}},minimized:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel is minimized",name:"minimized",required:!1,tags:{},type:{name:"boolean"}},onMinimize:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel minimized callback",name:"onMinimize",required:!1,tags:{},type:{name:"((minimized: boolean) => void)"}},onClose:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Callback on close",name:"onClose",required:!1,tags:{},type:{name:"(() => void)"}},open:{defaultValue:{value:"true"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel is open",name:"open",required:!1,tags:{},type:{name:"boolean"}},title:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel title text",name:"title",required:!1,tags:{},type:{name:"string"}},titleSize:{defaultValue:{value:"large"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel title size",name:"titleSize",required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},sectionBottom:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel section bottom with ReactNode",name:"sectionBottom",required:!1,tags:{},type:{name:"ReactNode"}},elementAfter:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel element after title with ReactNode",name:"elementAfter",required:!1,tags:{},type:{name:"ReactNode"}},initialSize:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Initial panel size",name:"initialSize",required:!1,tags:{},type:{name:"number"}},padding:{defaultValue:{value:"large"},declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Initial padding size",name:"padding",required:!1,tags:{},type:{name:"enum",raw:'"medium" | "large"',value:[{value:'"medium"'},{value:'"large"'}]}},parentLayout:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"Panel layout for children panels",name:"parentLayout",required:!1,tags:{},type:{name:"boolean"}},onResize:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/panel/types.ts",name:"TypeLiteral"}],description:"A callback when resizing the panel",name:"onResize",required:!1,tags:{},type:{name:"((panelSize: number) => void)"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{j as P,X as a,Y as o};
