import{T as b}from"./Palette-CRYV-Xaz.js";import{c as P,Q as t,R as r,H as T}from"./iframe-CQjx8IA3.js";import{L as c}from"./Loader-BAKI06gn.js";import{l as $}from"./Loader.stories-Ca9aNwdu.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Big1WK8N.js";import"./omit-DXgDXInf.js";import"./isObject--vsEa_js.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";import"./typesHelpers-tpz7Of7L.js";const Z={title:"Hexa UI Components/Loader/Stories",component:c,tags:["!autodocs"],...$},s={},n={render:e=>r.createElement("div",{style:{height:"calc(100vh - 16 * 2px)"}},r.createElement(c,{...e})),args:{centered:!0}},M=T.div`
  display: flex;
  gap: 12px;
  align-items: center;
`,H=T.div`
  padding: 8px;
  border-radius: 8px;
  ${e=>{var o;return e.mode==="inverted"&&`background-color: ${(o=e.theme.colors)==null?void 0:o.bg["base-invert"]}`}}
`,d={render:e=>{const o=["default","inverted"];return r.createElement(M,null,o.map(a=>r.createElement(H,{key:a,mode:a},r.createElement(c,{...e,mode:a,tip:`${a} loader`}))))},args:{size:t.Large}},i={render:e=>{const o=[t.ExtraSmall,t.Small,t.Medium,t.Large,t.ExtraLarge];return r.createElement(M,null,o.map(a=>r.createElement(c,{key:a,...e,size:a})))},args:{tip:"Loader with Text"}},m={args:{source:P.loader},render:e=>r.createElement(b,{...e})},ee=["Basic","Centered","Modes","Sizes","ColorTokens"];var p,l,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(g=(l=s.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var u,L,S;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <div style={{
    height: 'calc(100vh - 16 * 2px)'
  }}>
      <Loader {...args} />
    </div>,
  args: {
    centered: true
  }
}`,...(S=(L=n.parameters)==null?void 0:L.docs)==null?void 0:S.source}}};var z,x,C;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: (args: LoaderProps) => {
    const modes: LoaderMode[] = ['default', 'inverted'];
    return <LoadersContainer>
        {modes.map(mode => {
        return <LoaderContainer key={mode} mode={mode}>
              <Loader {...args} mode={mode} tip={\`\${mode} loader\`} />
            </LoaderContainer>;
      })}
      </LoadersContainer>;
  },
  args: {
    size: Size.Large
  }
}`,...(C=(x=d.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var E,h,v;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (args: LoaderProps) => {
    const sizes: LoaderSize[] = [Size.ExtraSmall, Size.Small, Size.Medium, Size.Large, Size.ExtraLarge];
    return <LoadersContainer>
        {sizes.map(size => <Loader key={size} {...args} size={size} />)}
      </LoadersContainer>;
  },
  args: {
    tip: 'Loader with Text'
  }
}`,...(v=(h=i.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var f,y,k;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    source: componentColors.loader
  },
  render: args => <ThemedPalette {...args} />
}`,...(k=(y=m.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};export{s as Basic,n as Centered,m as ColorTokens,d as Modes,i as Sizes,ee as __namedExportsOrder,Z as default};
