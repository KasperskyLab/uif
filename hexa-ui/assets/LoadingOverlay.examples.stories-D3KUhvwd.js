import{R as e,P as c}from"./iframe-CQjx8IA3.js";import{L as a}from"./LoadingOverlay-DM7xnEXd.js";import{l as g}from"./LoadingOverlay.stories-ihpr0-kc.js";import"./preload-helper-Dp1pzeXC.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./omit-DXgDXInf.js";import"./isObject--vsEa_js.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";import"./typesHelpers-tpz7Of7L.js";function y({children:r}){return e.createElement("div",{style:{border:"1px solid grey",height:300,padding:20,position:"relative",width:500}},r)}const U={title:"Hexa UI Components/LoadingOverlay/Stories",component:a,tags:["!autodocs"],...g},t={render:r=>e.createElement(y,null,e.createElement(a,{...r}),e.createElement(c,null,"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.")),name:"Loading Overlay"},n={render:r=>e.createElement("div",{style:{display:"flex",gap:24}},["medium","large"].map(o=>e.createElement(y,{key:o},e.createElement(a,{...r,size:o})))),argTypes:{size:{control:!1}}},j=["Basic","Size"];var i,s,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: args => <OverlayContainer>
      <LoadingOverlayComponent {...args} />
      <P>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
        standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
      </P>
    </OverlayContainer>,
  name: 'Loading Overlay'
}`,...(m=(s=t.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var p,d,l;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 24
  }}>
      {(['medium', 'large'] as const).map(size => <OverlayContainer key={size}>
          <LoadingOverlayComponent {...args} size={size} />
        </OverlayContainer>)}
    </div>,
  argTypes: {
    size: {
      control: false
    }
  }
}`,...(l=(d=n.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};export{t as Basic,n as Size,j as __namedExportsOrder,U as default};
