import{R as e,H as c}from"./iframe-CQjx8IA3.js";import{F as m}from"./FormLabel-CbIm2vg-.js";import{D as d}from"./Divider-CdAcoZC7.js";const l=c.div`
  ${({verticalGap:t,horizontalGap:i,verticalWidth:r,horizontalWidth:a,vertical:n,justifyContent:o})=>`
    display: flex;
    gap: ${i}px;
    width: ${a};
    justify-content: ${o};

    ${n&&`
      gap: ${t}px;
      width: ${r};
      justify-content: start;
      align-items: flex-start;
      flex-direction: column;
    `}
  `}
`,x=t=>e.createElement(l,{vertical:!0,verticalGap:16,...t}),h=t=>e.createElement(l,{vertical:t.vertical,horizontalGap:24,verticalGap:32,...t}),v=t=>e.createElement(l,{vertical:t.vertical,horizontalGap:24,verticalGap:16,...t}),s=t=>e.createElement(l,{vertical:t.vertical,horizontalGap:16,verticalGap:8,verticalWidth:"100%",horizontalWidth:t.horizontalWidth||"100px",justifyContent:"end"},e.createElement(m,{mode:"secondary",style:{alignSelf:"center"}},t.label),e.createElement(d,{direction:t!=null&&t.vertical?"horizontal":"vertical"}));function z(t,i,r="small"){return e.createElement(h,{vertical:!0,horizontalWidth:"100%"},t.map(a=>e.createElement(v,{key:a.label,horizontalWidth:"100%"},e.createElement(s,{label:a.label,horizontalWidth:r==="medium"?"160px":"100px"}),a.content)))}export{v as S,x as a,h as b,z as r};
