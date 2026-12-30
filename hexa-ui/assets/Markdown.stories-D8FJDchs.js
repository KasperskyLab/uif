import{I as a}from"./iframe-CQjx8IA3.js";import{w as b}from"./withMeta-Ja_xMgSg.js";import{s as f}from"./helpers-BytZKRkB.js";import{M}from"./Markdown-ClKFB-bt.js";import"./preload-helper-Dp1pzeXC.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./_getNative-DasEbu43.js";import"./isObject--vsEa_js.js";import"./_baseAssignValue-FHd3r43K.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./shouldForwardProp-Cdy-RLhZ.js";const _={designTokens:!0,useThemedHook:!1,unitTests:!1,screenshotTests:!1,migration:!1,apiTable:!1,storybook:!0,inBuilder:"Используется под названием «Markdown»"},D="Markdown",T="Компонент для отображения маркдаун-разметки",v="",x="",y={dod:_,component:D,description:T,usage:v,designLink:x},s={common:`# Заголовок первого уровня

## Заголовок второго уровня

### Заголовок третьего уровня

#### Заголовок четвертого уровня

##### Заголовок пятого уровня

###### Заголовок шестого уровня

Абзацы создаются с помощью пустой строки.

*Курсив* или _Курсив_

**Жирный** или __Жирный__

***Жирный курсив*** или ___Жирный курсив___

- Неупорядоченный список
  - Подпункт
    - Подподпункт

1. Упорядоченный список
   1. Подпункт
      1. Подподпункт

\`Код в строке\`

\`\`\`javascript
// Код в блоке
function helloWorld() {
    console.log("Hello, world!");
}
\`\`\`

~~Strikethrough~~

[Internal link](#/internal-hash-tag)

[External link](http://www.kaspersky.com)
`,table:`
| id | Vale | Description                                                                                                                                               | Site                                                  |
|----|------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| 1  | Cat  | GFM Markdown table syntax is quite simple. It does not allow row or cell spanning as well as putting multi-line text in a cell.                           | [Lorem ipsum Cat](http://www.kaspersky.com) |
| 2  | Dog  | Adjust text alignment and table borders using the options from the menu and using the toolbar buttons -- formatting is applied to all the selected cells. | [Lorem ipsum Dog](http://www.kaspersky.com) |
`,list:`
- George Washington
* John Adams
+ Thomas Jefferson
`,quote:"> Text that is a quote"},nt={title:"Other/Markdown",component:M,argTypes:{...f(["theme","as","forwardedAs"])},args:{testId:"markdown-test-id",klId:"markdown-kl-id"},parameters:{badges:[a.stable,a.missingDesign],docs:{page:b(y)}}},t={args:{value:s.common}},o={args:{value:s.table}},e={args:{value:s.list}},r={args:{value:s.quote}},mt=["Basic","MDTable","MDList","MDQuote"];var i,n,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    value: mdVariants.common
  }
}`,...(m=(n=t.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var p,l,c;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    value: mdVariants.table
  }
}`,...(c=(l=o.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var d,u,g;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    value: mdVariants.list
  }
}`,...(g=(u=e.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var w,k,h;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    value: mdVariants.quote
  }
}`,...(h=(k=r.parameters)==null?void 0:k.docs)==null?void 0:h.source}}};export{t as Basic,e as MDList,r as MDQuote,o as MDTable,mt as __namedExportsOrder,nt as default};
