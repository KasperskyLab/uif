import{I as r,r as c,R as e}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{g as p,c as d}from"./propPresentation-ECMQlxR4.js";import{B as b}from"./Button-5gj0zGCY.js";import{S as g}from"./Sidebar-DdPzy85h.js";import{S as l}from"./Submenu-DeapGFJV.js";import{m as S}from"./mocks-D46F_pBV.js";import{s as f}from"./SubmenuStories.module-CYe7W_R8.js";const O={collapseOnTextClick:!0,truncateText:!1},m={truncateText:{control:"boolean",description:"Сокращать длинный текст с многоточием"},collapseOnTextClick:{control:"boolean",description:"Раскрывать и сворачивать вложенные пункты по клику на текст"}},y={title:"Hexa UI Components/Submenu",component:l,tags:["!autodocs","skip-visual"],includeStories:["Playground"],argTypes:d(m),args:O,parameters:{badges:[r.stable,r.reviewedByDesign]}},t={name:"Playground",parameters:{controls:{include:p(m),sort:"none"}},render:u=>{const[i,n]=c.useState(!1);return e.createElement(e.Fragment,null,e.createElement(b,{onClick:()=>n(!0)},"Open"),e.createElement(g,{className:f.submenuWrapper,title:"Sidebar",visible:i,onClose:()=>n(!1)},e.createElement(l,{...u,items:S})))}},C=["Playground"];var s,o,a;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(submenuPropPresentation),
      sort: 'none'
    }
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onClick={() => setIsOpen(true)}>Open</Button>
        <Sidebar className={styles.submenuWrapper} title="Sidebar" visible={isOpen} onClose={() => setIsOpen(false)}>
          <SubmenuComponent {...args} items={mockedItems} />
        </Sidebar>
      </>;
  }
}`,...(a=(o=t.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,Playground:t,__namedExportsOrder:C,default:y},Symbol.toStringTag,{value:"Module"}));export{B as S};
