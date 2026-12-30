import{I as g,R as t,S as H,r as b,T as N,H as V}from"./iframe-CQjx8IA3.js";import{S as D}from"./StatesMatrix-DCXeUI5V.js";import{a as U}from"./StoryComponents-CCf-MyEL.js";import{B as _}from"./Button-5gj0zGCY.js";import{T as j}from"./Textbox-CiSXJj2M.js";import{o as G}from"./Placeholder-DQjZSD9i.js";import{M as q}from"./meta-DZKYBjFY.js";import{t as J,T as r}from"./Tag-DYsScH5h.js";import{T}from"./TagReductionGroup-BVePS7UN.js";import"./preload-helper-Dp1pzeXC.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./FormLabel-CbIm2vg-.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./InputPassword-BFxa2OxO.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./IconResolver-CpDxnNWD.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./useImmutableRef-BIXcctB8.js";import"./useResizeObserver-D7Kzed-Y.js";const nt={title:"Hexa UI Components/Tag/Stories",component:r,tags:["!autodocs"],parameters:{badges:[g.stable,g.reviewedByDesign],design:q.pixsoView}},K=[{key:"default",label:"Default"},{key:"hover",label:"Hover"},{key:"active",label:"Active"},{key:"disabled",label:"Disabled",disabled:!0},{key:"readonly",label:"ReadOnly",readOnly:!0}],L=[{key:"filled",label:"Filled",mode:"emerald",interactive:!0},{key:"outlined",label:"Outlined",mode:"emerald",outlined:!0,interactive:!0},{key:"icon",label:"Icon",mode:"emerald",icon:!0,interactive:!0},{key:"closable",label:"Closable",mode:"emerald",closable:!0,interactive:!0}],Q=(e,o)=>t.createElement(r,{mode:o.mode,size:o.size,outlined:o.outlined,icon:o.icon?t.createElement(G,null):void 0,closable:o.closable,interactive:o.interactive,disabled:e.disabled,readOnly:e.readOnly},o.label),W=[{key:"filled",label:"Filled",outlined:!1},{key:"outlined",label:"Outlined",outlined:!0}],X=["neutral","purple","grey","marina","red","marengo","emerald","orange","yellow","violet","grass","ai"],Y=X.map(e=>({key:`color-${e}`,label:`${e.charAt(0).toUpperCase()+e.slice(1)}`,mode:e})),Z=(e,o)=>t.createElement(r,{mode:o.mode,outlined:e.outlined},o.label),a={parameters:{controls:{include:[]}},render:()=>t.createElement(D,{rows:K,columns:L,renderCell:Q})},n={parameters:{controls:{include:[]}},render:()=>t.createElement(D,{rows:W,columns:Y,renderCell:Z})},s={render:e=>t.createElement(H,{gap:4,direction:"horizontal"},t.createElement(r,{...e},`I'm a ${e.mode} tag`),t.createElement(r,{...e,onClose:()=>alert("outlined tag"),outlined:!0},`I'm a ${e.mode} outlined tag`)),args:{mode:"neutral"},argTypes:{mode:{options:J,control:{type:"select"}}}},l={args:{children:"This is a looooong long looooong long looooong long tag content that should be truncated on maxChars prop.",onClick:()=>alert("tag!"),closable:!0,onClose:()=>alert("Max chars tag"),size:"medium",truncation:{maxChars:30,tooltipPosition:"bottom",truncationSymbol:"..."}}},ee=V.div`
  width: 30%;
  padding: 20px;
`,i={render:e=>t.createElement("div",{style:{width:"100%"}},t.createElement(N,null,"Try to change (↔️) browser width and look at tag reaction"),t.createElement(ee,null,t.createElement(r,{...e},e.children))),args:{children:"Some medium size and responsive tag",size:"medium",isResponsive:!0}},u={render:({items:e,...o})=>{const[c,P]=b.useState(e),[m,p]=b.useState(""),$=()=>{m!==""&&(P(d=>[...d,{label:m}]),p(""))};return t.createElement(U,null,t.createElement(j,{value:m,onChange:p}),t.createElement(_,{onClick:$},"Добавить тег"),t.createElement(T,{items:c,...o}),t.createElement(T,{items:c.map(d=>({...d,icon:t.createElement(G,null)})),...o}))},args:{items:[{label:"Восточно-Сибирская жд"},{label:"Забайкальская жд"},{label:"Северо-Кавказская жд"},{label:"Московская окружная жд"},{label:"Южно-Уральская жд"},{label:"Октябрьская жд"}],isMultiline:!1,reductionTag:{size:"medium",outlined:!1}},decorators:[(e,o)=>t.createElement("div",{style:{width:400}},t.createElement(e,{...o}))]},st=["States","ModeVariants","Basic","MaxCharsTag","ResponsiveTag","ReductionGroup"];var C,h,y;a.parameters={...a.parameters,docs:{...(C=a.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: []
    }
  },
  render: () => <StatesMatrix rows={stateRows} columns={variantColumns} renderCell={renderStateCell} />
}`,...(y=(h=a.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var E,S,v;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: []
    }
  },
  render: () => <StatesMatrix rows={colorRows} columns={colorColumns} renderCell={renderColorStateCell} />
}`,...(v=(S=n.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var w,x,f;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: (args: TagProps) => <Space gap={4} direction="horizontal">
      <Tag {...args}>
        {\`I'm a \${args.mode} tag\`}
      </Tag>
      <Tag {...args} onClose={() => alert('outlined tag')} outlined>
        {\`I'm a \${args.mode} outlined tag\`}
      </Tag>
    </Space>,
  args: {
    mode: 'neutral'
  },
  argTypes: {
    mode: {
      options: tagModes,
      control: {
        type: 'select'
      }
    }
  }
}`,...(f=(x=s.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var k,A,R;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    children: 'This is a looooong long looooong long looooong long tag content that should be truncated on maxChars prop.',
    onClick: () => alert('tag!'),
    closable: true,
    onClose: () => alert('Max chars tag'),
    size: 'medium',
    truncation: {
      maxChars: 30,
      tooltipPosition: 'bottom',
      truncationSymbol: '...'
    }
  }
}`,...(R=(A=l.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var M,I,z;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: (args: TagProps) => {
    return <div style={{
      width: '100%'
    }}>
        <Text>Try to change (↔️) browser width and look at tag reaction</Text>
        <Container>
          <Tag {...args}>
            {args.children}
          </Tag>
        </Container>
      </div>;
  },
  args: {
    children: 'Some medium size and responsive tag',
    size: 'medium',
    isResponsive: true
  }
}`,...(z=(I=i.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var F,O,B;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: ({
    items,
    ...rest
  }: TagReductionGroupProps) => {
    const [tagItems, setTagItems] = useState(items);
    const [newTag, setNewTag] = useState('');
    const handleOnTagAdd = () => {
      if (newTag !== '') {
        setTagItems(prev => [...prev, {
          label: newTag
        }]);
        setNewTag('');
      }
    };
    return <StoryColumn>
        <Textbox value={newTag} onChange={setNewTag} />
        <Button onClick={handleOnTagAdd}>Добавить тег</Button>
        <TagReductionGroup items={tagItems} {...rest} />
        <TagReductionGroup items={tagItems.map(item => ({
        ...item,
        icon: <Placeholder />
      }))} {...rest} />
      </StoryColumn>;
  },
  args: {
    items: [{
      label: 'Восточно-Сибирская жд'
    }, {
      label: 'Забайкальская жд'
    }, {
      label: 'Северо-Кавказская жд'
    }, {
      label: 'Московская окружная жд'
    }, {
      label: 'Южно-Уральская жд'
    }, {
      label: 'Октябрьская жд'
    }],
    isMultiline: false,
    reductionTag: {
      size: 'medium',
      outlined: false
    }
  },
  decorators: [(Story, context) => <div style={{
    width: 400
  }}><Story {...context} /></div>]
}`,...(B=(O=u.parameters)==null?void 0:O.docs)==null?void 0:B.source}}};export{s as Basic,l as MaxCharsTag,n as ModeVariants,u as ReductionGroup,i as ResponsiveTag,a as States,st as __namedExportsOrder,nt as default};
