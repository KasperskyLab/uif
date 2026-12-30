import{C as p}from"./ConfigProvider-_Nj9Gd7f.js";import{I as m,r as G,R as e,S as N,an as S,H as k}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as B,g as V,c as h}from"./propPresentation-ECMQlxR4.js";import{I as P}from"./InputNumber-A1EHk-yb.js";import{s as D}from"./resolveDesignControls-CFhBuB_d.js";import{v as A}from"./typesHelpers-tpz7Of7L.js";const O="",_={pixsoView:O},g=(n,r={})=>B(D[n],r),w={placeholder:"Placeholder",disabled:!1,readOnly:!1,validationStatus:"default",integerOnly:!1,allowEmpty:!1,useGrouping:!1},C={validationStatus:{description:"Визуальный статус валидации поля",control:"select",options:[...A]},disabled:g("disabled"),readOnly:g("readOnly"),prefix:{description:"Префикс перед полем ввода",control:"text"},suffix:{description:"Суффикс после поля ввода",control:"text"},placeholder:{description:"Подсказка в пустом поле",control:"text"},integerOnly:{description:"Разрешить ввод только целых чисел",control:"boolean"},allowEmpty:{description:"Разрешить пустое значение в поле",control:"boolean"},useGrouping:{description:"Разделять разряды по правилам текущей локали. По умолчанию — false",control:"boolean"},keyboard:{description:"Включить управление через клавиатуру",control:"boolean"},step:{description:"Шаг - число, на которое увеличивается или уменьшается текущее значение",control:{type:"number",min:0}},min:{description:"Минимально допустимое значение",control:"number"},max:{description:"Максимально допустимое значение",control:"number"}},R=k.div`
  width: 300px;
`,l=S.createInstance();l.init({lng:"ru-ru",resources:{},initImmediate:!1});const c=S.createInstance();c.init({lng:"en-us",resources:{},initImmediate:!1});const x={argTypes:h(C),args:{...w,testId:"input-number-test-id",klId:"input-number-kl-id"},parameters:{badges:[m.stable,m.reviewedByDesign],design:_.pixsoView},decorators:[(n,r)=>e.createElement(R,null,e.createElement(n,{...r}))]},$={title:"Hexa UI Components/Inputs/InputNumber",component:P,tags:["!autodocs"],includeStories:["Playground","Grouping"],excludeStories:["inputNumberStorySettings"],...x},i=({value:n,onChange:r,...u})=>{const[s,a]=e.useState(n);return e.useEffect(()=>{a(n)},[n]),e.createElement(P,{...u,value:s,onChange:d=>{a(d),r==null||r(d)}})},t={name:"Playground",render:n=>e.createElement(i,{...n}),parameters:{controls:{include:V(C),sort:"none"}}},o={name:"Digit Grouping",render:function(r){const[u,s]=G.useState();return e.createElement(N,{gap:"grouped"},e.createElement("div",null,e.createElement("div",null,"Русская локаль — ru-ru"),e.createElement(p,{locale:"ru-ru",i18n:l},e.createElement(i,{...r,useGrouping:!0}))),e.createElement("div",null,e.createElement("div",null,"Английская локаль — en-us"),e.createElement(p,{locale:"en-us",i18n:c},e.createElement(i,{...r,useGrouping:!0}))),e.createElement("div",null,e.createElement("div",null,"Локаль из настроек Storybook"),e.createElement(i,{useGrouping:!0,onChange:a=>{s(a)}}),e.createElement("div",null,u===void 0?"Измените значение, чтобы увидеть результат onChange":`onChange: ${u} (тип: ${typeof u})`)))},args:{value:123456789e-2}},F=["ruI18n","enI18n","inputNumberStorySettings","Playground","Grouping"];var b,v,f;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <InputNumberPlayground {...args} />,
  parameters: {
    controls: {
      include: getControlsInclude(inputNumberPropPresentation),
      sort: 'none'
    }
  }
}`,...(f=(v=t.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var y,I,E;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Digit Grouping',
  render: function RenderGrouping(args) {
    const [callbackValue, setCallbackValue] = useState<number | string | undefined>();
    return <Space gap="grouped">
        <div>
          <div>Русская локаль — ru-ru</div>
          <ConfigProvider locale="ru-ru" i18n={ruI18n}>
            <InputNumberPlayground {...args} useGrouping />
          </ConfigProvider>
        </div>

        <div>
          <div>Английская локаль — en-us</div>
          <ConfigProvider locale="en-us" i18n={enI18n}>
            <InputNumberPlayground {...args} useGrouping />
          </ConfigProvider>
        </div>

        <div>
          <div>Локаль из настроек Storybook</div>
          <InputNumberPlayground useGrouping onChange={value => {
          setCallbackValue(value);
        }} />
          <div>
            {callbackValue === undefined ? 'Измените значение, чтобы увидеть результат onChange' : \`onChange: \${callbackValue} (тип: \${typeof callbackValue})\`}
          </div>
        </div>
      </Space>;
  },
  args: {
    value: 1234567.89
  }
}`,...(E=(I=o.parameters)==null?void 0:I.docs)==null?void 0:E.source}}};const q=Object.freeze(Object.defineProperty({__proto__:null,Grouping:o,Playground:t,__namedExportsOrder:F,default:$,enI18n:c,inputNumberStorySettings:x,ruI18n:l},Symbol.toStringTag,{value:"Module"}));export{q as I};
