import{w as I}from"./withDesignControls-D75KR-0g.js";import{T as q}from"./Tag-DYsScH5h.js";import{R as e,r as z,T as G}from"./iframe-CQjx8IA3.js";import{P as r,O as l,m as p,b as P,a as J,s as K}from"./PanelStoryLayout-CGNmzR05.js";import{P as t}from"./Panel-Cq7Es6n8.js";const Q=["small","medium","large"],W={component:t,title:"Hexa UI Components/Panel",...I({meta:K})},i={render:n=>e.createElement(r,null,e.createElement(l,null),e.createElement(t,{...n},p)),args:{initialSize:280},argTypes:{resizeHandle:{control:!1}}},o={render:n=>{const[a,f]=z.useState(!1);return e.createElement(r,null,e.createElement(t,{...n,onMinimize:h=>f(h)},e.createElement(P,{hidden:a})),e.createElement(l,null))},args:{minimizable:!0,initialSize:280,resizeHandle:"right"},argTypes:{resizeHandle:{control:!1}}},d={render:n=>e.createElement(r,null,e.createElement(l,null),e.createElement(t,{...n},p)),args:{sectionBottom:e.createElement(G,null,"Section bottom ReactNode")},argTypes:{resizeHandle:{control:!1}}},c={render:n=>e.createElement(r,null,e.createElement(l,null),e.createElement(t,{...n},p)),args:{elementAfter:e.createElement(q,null,"Tag after")},argTypes:{resizeHandle:{control:!1}}},m={render:n=>e.createElement(r,null,e.createElement(l,null),Q.map(a=>e.createElement(t,{...n,key:a,title:a.charAt(0).toUpperCase()+a.slice(1),titleSize:a},p))),args:{initialSize:150},argTypes:{title:{control:!1},titleSize:{control:!1},resizeHandle:{control:!1}}},u={render:n=>{const[a,f]=z.useState(!1),[h,N]=z.useState(!1),[V,D]=z.useState(!1);return e.createElement(r,null,e.createElement(t,{...n,resizeHandle:"right",title:"Left Panel",onMinimize:s=>f(s)},e.createElement(P,{hidden:a})),e.createElement(J,null,e.createElement(l,null),e.createElement(t,{...n,resizeHandle:"top",title:"Footer Panel",initialSize:150,onMinimize:s=>D(s)},e.createElement(P,{hidden:V}))),e.createElement(t,{...n,title:"Right Panel",onMinimize:s=>N(s)},e.createElement(P,{hidden:h})))},argTypes:{resizeHandle:{control:!1},initialSize:{control:!1},title:{control:!1}},args:{}},g={render:n=>e.createElement(r,null,e.createElement(l,null),e.createElement(t,{...n,padding:"medium"},p)),argTypes:{resizeHandle:{control:!1},padding:{control:!1}}},X=["SinglePanel","MinimizablePanel","SectionBottom","ElementAfterTitle","Headers","Variations","MediumPadding"];var S,H,T;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => {
    return <PanelsLayout>
        <OtherArea></OtherArea>
        <Panel {...args}>
          {mockText}
        </Panel>
      </PanelsLayout>;
  },
  args: {
    initialSize: 280
  },
  argTypes: {
    resizeHandle: {
      control: false
    }
  }
}`,...(T=(H=i.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var y,E,L;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => {
    const [hidden, setHidden] = useState(false);
    return <PanelsLayout>
        <Panel {...args} onMinimize={value => setHidden(value)}>
          <MinimizibleComponent hidden={hidden} />
        </Panel>
        <OtherArea></OtherArea>
      </PanelsLayout>;
  },
  args: {
    minimizable: true,
    initialSize: 280,
    resizeHandle: 'right'
  },
  argTypes: {
    resizeHandle: {
      control: false
    }
  }
}`,...(L=(E=o.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};var A,M,O;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: args => {
    return <PanelsLayout>
        <OtherArea></OtherArea>
        <Panel {...args}>
          {mockText}
        </Panel>
      </PanelsLayout>;
  },
  args: {
    sectionBottom: <Text>Section bottom ReactNode</Text>
  },
  argTypes: {
    resizeHandle: {
      control: false
    }
  }
}`,...(O=(M=d.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var b,x,C;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => {
    return <PanelsLayout>
        <OtherArea></OtherArea>
        <Panel {...args}>
          {mockText}
        </Panel>
      </PanelsLayout>;
  },
  args: {
    elementAfter: <Tag>Tag after</Tag>
  },
  argTypes: {
    resizeHandle: {
      control: false
    }
  }
}`,...(C=(x=c.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var R,v,k;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => {
    return <PanelsLayout>
        <OtherArea></OtherArea>
        {panelTitleSize.map(size => <Panel {...args} key={size} title={size.charAt(0).toUpperCase() + size.slice(1)} titleSize={size}>
            {mockText}
          </Panel>)}
      </PanelsLayout>;
  },
  args: {
    initialSize: 150
  },
  argTypes: {
    title: {
      control: false
    },
    titleSize: {
      control: false
    },
    resizeHandle: {
      control: false
    }
  }
}`,...(k=(v=m.parameters)==null?void 0:v.docs)==null?void 0:k.source}}};var F,_,B;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: args => {
    const [hiddenLeft, setHiddenLeft] = useState(false);
    const [hiddenRight, setHiddenRight] = useState(false);
    const [hiddenFooter, setHiddenFooter] = useState(false);
    return <PanelsLayout>
        <Panel {...args} resizeHandle="right" title="Left Panel" onMinimize={value => setHiddenLeft(value)}>
          <MinimizibleComponent hidden={hiddenLeft} />
        </Panel>
        <PanelsCol>
          <OtherArea></OtherArea>
          <Panel {...args} resizeHandle="top" title="Footer Panel" initialSize={150} onMinimize={value => setHiddenFooter(value)}>
            <MinimizibleComponent hidden={hiddenFooter} />
          </Panel>
        </PanelsCol>
        <Panel {...args} title="Right Panel" onMinimize={value => setHiddenRight(value)}>
          <MinimizibleComponent hidden={hiddenRight} />
        </Panel>
      </PanelsLayout>;
  },
  argTypes: {
    resizeHandle: {
      control: false
    },
    initialSize: {
      control: false
    },
    title: {
      control: false
    }
  },
  args: {}
}`,...(B=(_=u.parameters)==null?void 0:_.docs)==null?void 0:B.source}}};var U,j,w;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: args => <PanelsLayout>
      <OtherArea />
      <Panel {...args} padding="medium">
        {mockText}
      </Panel>
    </PanelsLayout>,
  argTypes: {
    resizeHandle: {
      control: false
    },
    padding: {
      control: false
    }
  }
}`,...(w=(j=g.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};const te=Object.freeze(Object.defineProperty({__proto__:null,ElementAfterTitle:c,Headers:m,MediumPadding:g,MinimizablePanel:o,SectionBottom:d,SinglePanel:i,Variations:u,__namedExportsOrder:X,default:W},Symbol.toStringTag,{value:"Module"}));export{te as P};
