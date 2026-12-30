import{C as E}from"./Warnings-Ba15p0f_.js";import{R as e,r as S,S as C,H}from"./iframe-CQjx8IA3.js";import{o as I}from"./Placeholder-DQjZSD9i.js";import{H as s}from"./HorizontalNav-Byo4iAQi.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./preload-helper-Dp1pzeXC.js";const g=H.div`
  flex: 1;
  nav {
    width: 100%;
  }
`,t=[{label:"One",key:"one",componentsAfter:[e.createElement(I,{key:"placeholder-icon"}),e.createElement("span",{key:"badge",style:{fontSize:12,color:"var(--hexa-ui-color-control-neutral-default)"}},"9")]},{label:"Two",key:"two"},{label:"Three",key:"three"},{label:"Four",key:"four"},{label:"Five",key:"five"},{label:"Six",key:"six",disabled:!0},{label:"Seven Eleven",key:"sevenEleven"}],J={title:"Other/HorizontalNav/Stories",component:s,tags:["!autodocs"],parameters:{controls:{exclude:/(componentType|theme|klId)/}}},a={name:"HorizontalNav",render:r=>e.createElement(g,null,e.createElement(s,{...r,items:t})),args:{items:t}},o={render:r=>e.createElement(g,null,e.createElement(s,{...r,items:t,borderless:!0})),args:{borderless:!0,items:t},parameters:{controls:{exclude:/(borderless|componentType|theme|klId)/}}},n={name:"Controllable Active Key",render:r=>{const[K,k]=S.useState("two"),f=t.map(l=>({...l,selected:!1,onClick:()=>k(l.key)}));return e.createElement(C,{gap:"separated",direction:"vertical"},e.createElement(E,null),e.createElement(s,{...r,activeKey:K,items:f}))},args:{items:t,activeKey:"two"},parameters:{controls:{include:["activeKey"]}}},L=["HorizontalNavBasic","Borderless","ControllableActiveKey"];var c,i,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'HorizontalNav',
  render: args => <Wrapper>
      <HorizontalNavComponent {...args} items={baseItems} />
    </Wrapper>,
  args: {
    items: baseItems
  }
}`,...(m=(i=a.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,d,v;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <Wrapper>
      <HorizontalNavComponent {...args} items={baseItems} borderless />
    </Wrapper>,
  args: {
    borderless: true,
    items: baseItems
  },
  parameters: {
    controls: {
      exclude: /(borderless|componentType|theme|klId)/
    }
  }
}`,...(v=(d=o.parameters)==null?void 0:d.docs)==null?void 0:v.source}}};var u,y,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Controllable Active Key',
  render: args => {
    const [activeKey, setActiveKey] = useState('two');
    const items = baseItems.map(item => ({
      ...item,
      selected: false,
      onClick: () => setActiveKey(item.key)
    }));
    return <Space gap="separated" direction="vertical">
        <ControllableActiveKeyInfo />
        <HorizontalNavComponent {...args} activeKey={activeKey} items={items} />
      </Space>;
  },
  args: {
    items: baseItems,
    activeKey: 'two'
  },
  parameters: {
    controls: {
      include: ['activeKey']
    }
  }
}`,...(b=(y=n.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};export{o as Borderless,n as ControllableActiveKey,a as HorizontalNavBasic,L as __namedExportsOrder,J as default};
