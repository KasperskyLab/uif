import{I as s,r as l,R as t}from"./iframe-CQjx8IA3.js";import{a as b}from"./StoryComponents-CCf-MyEL.js";import{B as f}from"./Button-5gj0zGCY.js";import{T as w}from"./Textbox-CiSXJj2M.js";import{o as E}from"./Placeholder-DQjZSD9i.js";import{M as x}from"./meta-DZKYBjFY.js";import{T as a}from"./TagReductionGroup-BVePS7UN.js";import"./preload-helper-Dp1pzeXC.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./InputPassword-BFxa2OxO.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./StatusOkSolid-DJzDR_X2.js";import"./useTranslation-Dw53Ppw7.js";import"./IconResolver-CpDxnNWD.js";import"./useImmutableRef-BIXcctB8.js";import"./useResizeObserver-D7Kzed-Y.js";const Rt={title:"Hexa UI Components/Tag/Stories/Reduction",tags:["!autodocs"],component:a,argTypes:{},args:{items:[{label:"Восточно-Сибирская жд"},{label:"Забайкальская жд"},{label:"Северо-Кавказская жд"},{label:"Московская окружная жд"},{label:"Южно-Уральская жд"},{label:"Октябрьская жд"}],isMultiline:!1,reductionTag:{size:"medium",outlined:!1}},parameters:{badges:[s.stable,s.reviewedByDesign],design:x.pixsoView},decorators:[(r,e)=>t.createElement("div",{style:{width:400}},t.createElement(r,{...e}))]},o={render:({items:r,...e})=>{const[n,g]=l.useState(r),[m,p]=l.useState(""),T=()=>{m!==""&&(g(i=>[...i,{label:m}]),p(""))};return t.createElement(b,null,t.createElement(w,{value:m,onChange:p}),t.createElement(f,{onClick:T},"Добавить тег"),t.createElement(a,{items:n,...e}),t.createElement(a,{items:n.map(i=>({...i,icon:t.createElement(E,null)})),...e}))}},St=["ReductionGroup"];var u,c,d;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
  }
}`,...(d=(c=o.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as ReductionGroup,St as __namedExportsOrder,Rt as default};
