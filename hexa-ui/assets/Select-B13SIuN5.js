import{R as v,aJ as Kn,k as ce,aS as Hn,be as Bn,g as Re,r as n,q as ot,t as Ye,j as Pe,s as fe,aa as Wn,_ as me,aZ as Un,bc as zn,aR as jn,w as fn,bb as Gn,aU as Xn,v as Yn,H as We,ah as Jn,ai as mn,ax as vn,ac as Vt,W as Qn,T as Zn,A as gn,al as ea,h as Yt,S as ta,am as na}from"./iframe-CQjx8IA3.js";import{T as Jt}from"./TextReducer-B_Ah0P-K.js";import{u as aa}from"./useGlobalStyles-DEUmoxMa.js";import{L as hn}from"./Loader-BAKI06gn.js";import{T as yn}from"./Tag-DYsScH5h.js";import{r as oa}from"./index-Big1WK8N.js";import{u as Rt}from"./useMergedState-CgUORPOz.js";import{K as V}from"./KeyCode-c5NdJp32.js";import{T as ra}from"./index-Dyhh9AHL.js";import{p as $t}from"./pickAttrs-DnAQBe_Y.js";import{F as la}from"./isEqual-Dep5ODJr.js";import{o as ia}from"./omit-DXgDXInf.js";import{L as sa}from"./List-Cw-5Mw6l.js";import{C as Qt}from"./Checkbox-Do-DLq5U.js";import{E as Zt}from"./index-Da6aHEGu.js";import{o as ca}from"./StatusWarningOutline-DZBsQffr.js";import{I as ua}from"./IconSearch-Q8lDUbKO.js";import{r as da,u as pa}from"./v4-BoP187Zn.js";import{u as bn}from"./useTranslation-Dw53Ppw7.js";import{D as en}from"./Divider-CdAcoZC7.js";let tn,wt,xt=0,kt=0;function ft(e,t,o){let a=0;const r=new Array(16);e=e||{};let l=e.node||tn,i=e.clockseq!==void 0?e.clockseq:wt;if(l==null||i==null){const s=e.random||(e.rng||da)();l==null&&(l=tn=[s[0]|1,s[1],s[2],s[3],s[4],s[5]]),i==null&&(i=wt=(s[6]<<8|s[7])&16383)}let d=e.msecs!==void 0?e.msecs:Date.now(),p=e.nsecs!==void 0?e.nsecs:kt+1;const k=d-xt+(p-kt)/1e4;if(k<0&&e.clockseq===void 0&&(i=i+1&16383),(k<0||d>xt)&&e.nsecs===void 0&&(p=0),p>=1e4)throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");xt=d,kt=p,wt=i,d+=122192928e5;const m=((d&268435455)*1e4+p)%4294967296;r[a++]=m>>>24&255,r[a++]=m>>>16&255,r[a++]=m>>>8&255,r[a++]=m&255;const c=d/4294967296*1e4&268435455;r[a++]=c>>>8&255,r[a++]=c&255,r[a++]=c>>>24&15|16,r[a++]=c>>>16&255,r[a++]=i>>>8|128,r[a++]=i&255;for(let s=0;s<6;++s)r[a+s]=l[s];return t||pa(r)}function fa(e){return JSON.stringify(e).split("").reduce((o,a)=>(o<<5)-o+a.charCodeAt(0)|0,0)}function ma(e){return e.displayName||e.name||"Component"}function va(e,t,o,a){const r=ma(o),l=v.useMemo(()=>{const i=fa(e);return[r,i,void 0].filter(Boolean).join("-").replace(/[()]/g,"_")},[e,r,a]);return v.useEffect(()=>{try{if(!document.querySelector(`head > style.${l}`)){const i=document.createElement("style");i.className=l,i.textContent=t(e,l,a),document.head.appendChild(i)}}catch(i){console.error(`Hexa UI: failed to set styles for ${r}. The reason is: ${i}`)}},[l]),l}var St,nn;function ga(){if(nn)return St;nn=1;var e=oa(),t=1/0,o=17976931348623157e292;function a(r){if(!r)return r===0?r:0;if(r=e(r),r===t||r===-t){var l=r<0?-1:1;return l*o}return r===r?r:0}return St=a,St}var Ct,an;function ha(){if(an)return Ct;an=1;var e=ga();function t(o){var a=e(o),r=a%1;return a===a?r?a-r:a:0}return Ct=t,Ct}var Et,on;function ya(){if(on)return Et;on=1;var e=ha(),t="Expected a function";function o(a,r){var l;if(typeof r!="function")throw new TypeError(t);return a=e(a),function(){return--a>0&&(l=r.apply(this,arguments)),a<=1&&(r=void 0),l}}return Et=o,Et}var It,rn;function ba(){if(rn)return It;rn=1;var e=ya();function t(o){return e(2,o)}return It=t,It}var wa=ba();const xa=Kn(wa);function ln(e,t){var o=e.key,a;return"value"in e&&(a=e.value),o??(a!==void 0?a:"rc-index-key-".concat(t))}function wn(e,t){var o=e||{},a=o.label,r=o.value,l=o.options;return{label:a||(t?"children":"label"),value:r||"value",options:l||"options"}}function ka(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},o=t.fieldNames,a=t.childrenAsData,r=[],l=wn(o,!1),i=l.label,d=l.value,p=l.options;function k(m,c){m.forEach(function(s){var f=s[i];if(c||!(p in s)){var y=s[d];r.push({key:ln(s,r.length),groupOption:c,data:s,label:f,value:y})}else{var g=f;g===void 0&&a&&(g=s.label),r.push({key:ln(s,r.length),group:!0,data:s,label:g}),k(s[p],!0)}})}return k(e,!1),r}function Pt(e){var t=ce({},e);return"props"in t||Object.defineProperty(t,"props",{get:function(){return Hn(!1,"Return type is option instead of Option instance. Please read value directly instead of reading from `props`."),t}}),t}function Sa(e,t){if(!t||!t.length)return null;var o=!1;function a(l,i){var d=Bn(i),p=d[0],k=d.slice(1);if(!p)return[l];var m=l.split(p);return o=o||m.length>1,m.reduce(function(c,s){return[].concat(Re(c),Re(a(s,k)))},[]).filter(function(c){return c})}var r=a(e,t);return o?r:null}var Ca=["prefixCls","disabled","visible","children","popupElement","containerWidth","animation","transitionName","dropdownStyle","dropdownClassName","direction","placement","dropdownMatchSelectWidth","dropdownRender","dropdownAlign","getPopupContainer","empty","getTriggerDOMNode","onPopupVisibleChange","onPopupMouseEnter"],Ea=function(t){var o=t===!0?0:1;return{bottomLeft:{points:["tl","bl"],offset:[0,4],overflow:{adjustX:o,adjustY:1}},bottomRight:{points:["tr","br"],offset:[0,4],overflow:{adjustX:o,adjustY:1}},topLeft:{points:["bl","tl"],offset:[0,-4],overflow:{adjustX:o,adjustY:1}},topRight:{points:["br","tr"],offset:[0,-4],overflow:{adjustX:o,adjustY:1}}}},Ia=function(t,o){var a=t.prefixCls;t.disabled;var r=t.visible,l=t.children,i=t.popupElement,d=t.containerWidth,p=t.animation,k=t.transitionName,m=t.dropdownStyle,c=t.dropdownClassName,s=t.direction,f=s===void 0?"ltr":s,y=t.placement,g=t.dropdownMatchSelectWidth,H=t.dropdownRender,u=t.dropdownAlign,C=t.getPopupContainer,P=t.empty,j=t.getTriggerDOMNode,A=t.onPopupVisibleChange,re=t.onPopupMouseEnter,ue=ot(t,Ca),M="".concat(a,"-dropdown"),K=i;H&&(K=H(i));var G=n.useMemo(function(){return Ea(g)},[g]),U=p?"".concat(M,"-").concat(p):k,Q=n.useRef(null);n.useImperativeHandle(o,function(){return{getPopupElement:function(){return Q.current}}});var $=ce({minWidth:d},m);return typeof g=="number"?$.width=g:g&&($.width=d),n.createElement(ra,Ye({},ue,{showAction:A?["click"]:[],hideAction:A?["click"]:[],popupPlacement:y||(f==="rtl"?"bottomRight":"bottomLeft"),builtinPlacements:G,prefixCls:M,popupTransitionName:U,popup:n.createElement("div",{ref:Q,onMouseEnter:re},K),popupAlign:u,popupVisible:r,getPopupContainer:C,popupClassName:Pe(c,fe({},"".concat(M,"-empty"),P)),popupStyle:$,getTriggerDOMNode:j,onPopupVisibleChange:A}),l)},xn=n.forwardRef(Ia);xn.displayName="SelectTrigger";var mt=function(t){var o=t.className,a=t.customizeIcon,r=t.customizeIconProps,l=t.onMouseDown,i=t.onClick,d=t.children,p;return typeof a=="function"?p=a(r):p=a,n.createElement("span",{className:o,onMouseDown:function(m){m.preventDefault(),l&&l(m)},style:{userSelect:"none",WebkitUserSelect:"none"},unselectable:"on",onClick:i,"aria-hidden":!0},p!==void 0?p:n.createElement("span",{className:Pe(o.split(/\s+/).map(function(k){return"".concat(k,"-icon")}))},d))},Na=function(t,o){var a,r,l=t.prefixCls,i=t.id,d=t.inputElement,p=t.disabled,k=t.tabIndex,m=t.autoFocus,c=t.autoComplete,s=t.editable,f=t.activeDescendantId,y=t.value,g=t.maxLength,H=t.onKeyDown,u=t.onMouseDown,C=t.onChange,P=t.onPaste,j=t.onCompositionStart,A=t.onCompositionEnd,re=t.open,ue=t.attrs,M=d||n.createElement("input",null),K=M,G=K.ref,U=K.props,Q=U.onKeyDown,$=U.onChange,le=U.onMouseDown,w=U.onCompositionStart,E=U.onCompositionEnd,q=U.style;return M=n.cloneElement(M,ce(ce(ce({type:"search"},U),{},{id:i,ref:Wn(o,G),disabled:p,tabIndex:k,autoComplete:c||"off",autoFocus:m,className:Pe("".concat(l,"-selection-search-input"),(a=M)===null||a===void 0||(r=a.props)===null||r===void 0?void 0:r.className),role:"combobox","aria-expanded":re,"aria-haspopup":"listbox","aria-owns":"".concat(i,"_list"),"aria-autocomplete":"list","aria-controls":"".concat(i,"_list"),"aria-activedescendant":f},ue),{},{value:s?y:"",maxLength:g,readOnly:!s,unselectable:s?null:"on",style:ce(ce({},q),{},{opacity:s?null:0}),onKeyDown:function(X){H(X),Q&&Q(X)},onMouseDown:function(X){u(X),le&&le(X)},onChange:function(X){C(X),$&&$(X)},onCompositionStart:function(X){j(X),w&&w(X)},onCompositionEnd:function(X){A(X),E&&E(X)},onPaste:P})),M},qt=n.forwardRef(Na);qt.displayName="Input";function kn(e){return Array.isArray(e)?e:e!==void 0?[e]:[]}var Ta=typeof window<"u"&&window.document&&window.document.documentElement,La=Ta;function Va(e,t){La?n.useLayoutEffect(e,t):n.useEffect(e,t)}var sn=function(t){t.preventDefault(),t.stopPropagation()},Ra=function(t){var o=t.id,a=t.prefixCls,r=t.values,l=t.open,i=t.searchValue,d=t.inputRef,p=t.placeholder,k=t.disabled,m=t.mode,c=t.showSearch,s=t.autoFocus,f=t.autoComplete,y=t.activeDescendantId,g=t.tabIndex,H=t.removeIcon,u=t.maxTagCount,C=t.maxTagTextLength,P=t.maxTagPlaceholder,j=P===void 0?function(B){return"+ ".concat(B.length," ...")}:P,A=t.tagRender,re=t.onToggleOpen,ue=t.onRemove,M=t.onInputChange,K=t.onInputPaste,G=t.onInputKeyDown,U=t.onInputMouseDown,Q=t.onInputCompositionStart,$=t.onInputCompositionEnd,le=n.useRef(null),w=n.useState(0),E=me(w,2),q=E[0],Z=E[1],X=n.useState(!1),he=me(X,2),ye=he[0],Me=he[1],Y="".concat(a,"-selection"),_=l||m==="tags"?i:"",h=m==="tags"||c&&(l||ye);Va(function(){Z(le.current.scrollWidth)},[_]);function R(B,z,ae,se,de){return n.createElement("span",{className:Pe("".concat(Y,"-item"),fe({},"".concat(Y,"-item-disabled"),ae)),title:typeof B=="string"||typeof B=="number"?B.toString():void 0},n.createElement("span",{className:"".concat(Y,"-item-content")},z),se&&n.createElement(mt,{className:"".concat(Y,"-item-remove"),onMouseDown:sn,onClick:de,customizeIcon:H},"×"))}function J(B,z,ae,se,de){var Se=function(we){sn(we),re(!l)};return n.createElement("span",{onMouseDown:Se},A({label:z,value:B,disabled:ae,closable:se,onClose:de}))}function F(B){var z=B.disabled,ae=B.label,se=B.value,de=!k&&!z,Se=ae;if(typeof C=="number"&&(typeof ae=="string"||typeof ae=="number")){var ve=String(Se);ve.length>C&&(Se="".concat(ve.slice(0,C),"..."))}var we=function(xe){xe&&xe.stopPropagation(),ue(B)};return typeof A=="function"?J(se,Se,z,de,we):R(ae,Se,z,de,we)}function I(B){var z=typeof j=="function"?j(B):j;return R(z,z,!1)}var ee=n.createElement("div",{className:"".concat(Y,"-search"),style:{width:q},onFocus:function(){Me(!0)},onBlur:function(){Me(!1)}},n.createElement(qt,{ref:d,open:l,prefixCls:a,id:o,inputElement:null,disabled:k,autoFocus:s,autoComplete:f,editable:h,activeDescendantId:y,value:_,onKeyDown:G,onMouseDown:U,onChange:M,onPaste:K,onCompositionStart:Q,onCompositionEnd:$,tabIndex:g,attrs:$t(t,!0)}),n.createElement("span",{ref:le,className:"".concat(Y,"-search-mirror"),"aria-hidden":!0},_," ")),be=n.createElement(la,{prefixCls:"".concat(Y,"-overflow"),data:r,renderItem:F,renderRest:I,suffix:ee,itemKey:"key",maxCount:u});return n.createElement(n.Fragment,null,be,!r.length&&!_&&n.createElement("span",{className:"".concat(Y,"-placeholder")},p))},Pa=function(t){var o=t.inputElement,a=t.prefixCls,r=t.id,l=t.inputRef,i=t.disabled,d=t.autoFocus,p=t.autoComplete,k=t.activeDescendantId,m=t.mode,c=t.open,s=t.values,f=t.placeholder,y=t.tabIndex,g=t.showSearch,H=t.searchValue,u=t.activeValue,C=t.maxLength,P=t.onInputKeyDown,j=t.onInputMouseDown,A=t.onInputChange,re=t.onInputPaste,ue=t.onInputCompositionStart,M=t.onInputCompositionEnd,K=n.useState(!1),G=me(K,2),U=G[0],Q=G[1],$=m==="combobox",le=$||g,w=s[0],E=H||"";$&&u&&!U&&(E=u),n.useEffect(function(){$&&Q(!1)},[$,u]);var q=m!=="combobox"&&!c&&!g?!1:!!E,Z=w&&(typeof w.label=="string"||typeof w.label=="number")?w.label.toString():void 0,X=function(){if(w)return null;var ye=q?{visibility:"hidden"}:void 0;return n.createElement("span",{className:"".concat(a,"-selection-placeholder"),style:ye},f)};return n.createElement(n.Fragment,null,n.createElement("span",{className:"".concat(a,"-selection-search")},n.createElement(qt,{ref:l,prefixCls:a,id:r,open:c,inputElement:o,disabled:i,autoFocus:d,autoComplete:p,editable:le,activeDescendantId:k,value:E,onKeyDown:P,onMouseDown:j,onChange:function(ye){Q(!0),A(ye)},onPaste:re,onCompositionStart:ue,onCompositionEnd:M,tabIndex:y,attrs:$t(t,!0),maxLength:$?C:void 0})),!$&&w&&!q&&n.createElement("span",{className:"".concat(a,"-selection-item"),title:Z},w.label),X())};function Sn(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:250,t=n.useRef(null),o=n.useRef(null);n.useEffect(function(){return function(){window.clearTimeout(o.current)}},[]);function a(r){(r||t.current===null)&&(t.current=r),window.clearTimeout(o.current),o.current=window.setTimeout(function(){t.current=null},e)}return[function(){return t.current},a]}function Ma(e){return![V.ESC,V.SHIFT,V.BACKSPACE,V.TAB,V.WIN_KEY,V.ALT,V.META,V.WIN_KEY_RIGHT,V.CTRL,V.SEMICOLON,V.EQUALS,V.CAPS_LOCK,V.CONTEXT_MENU,V.F1,V.F2,V.F3,V.F4,V.F5,V.F6,V.F7,V.F8,V.F9,V.F10,V.F11,V.F12].includes(e)}var Da=function(t,o){var a=n.useRef(null),r=n.useRef(!1),l=t.prefixCls,i=t.open,d=t.mode,p=t.showSearch,k=t.tokenWithEnter,m=t.onSearch,c=t.onSearchSubmit,s=t.onToggleOpen,f=t.onInputKeyDown,y=t.domRef;n.useImperativeHandle(o,function(){return{focus:function(){a.current.focus()},blur:function(){a.current.blur()}}});var g=Sn(0),H=me(g,2),u=H[0],C=H[1],P=function(E){var q=E.which;(q===V.UP||q===V.DOWN)&&E.preventDefault(),f&&f(E),q===V.ENTER&&d==="tags"&&!r.current&&!i&&(c==null||c(E.target.value)),Ma(q)&&s(!0)},j=function(){C(!0)},A=n.useRef(null),re=function(E){m(E,!0,r.current)!==!1&&s(!0)},ue=function(){r.current=!0},M=function(E){r.current=!1,d!=="combobox"&&re(E.target.value)},K=function(E){var q=E.target.value;if(k&&A.current&&/[\r\n]/.test(A.current)){var Z=A.current.replace(/[\r\n]+$/,"").replace(/\r\n/g," ").replace(/[\r\n]/g," ");q=q.replace(Z,A.current)}A.current=null,re(q)},G=function(E){var q=E.clipboardData,Z=q.getData("text");A.current=Z},U=function(E){var q=E.target;if(q!==a.current){var Z=document.body.style.msTouchAction!==void 0;Z?setTimeout(function(){a.current.focus()}):a.current.focus()}},Q=function(E){var q=u();E.target!==a.current&&!q&&E.preventDefault(),(d!=="combobox"&&(!p||!q)||!i)&&(i&&m("",!0,!1),s())},$={inputRef:a,onInputKeyDown:P,onInputMouseDown:j,onInputChange:K,onInputPaste:G,onInputCompositionStart:ue,onInputCompositionEnd:M},le=d==="multiple"||d==="tags"?n.createElement(Ra,Ye({},t,$)):n.createElement(Pa,Ye({},t,$));return n.createElement("div",{ref:y,className:"".concat(l,"-selector"),onClick:U,onMouseDown:Q},le)},Cn=n.forwardRef(Da);Cn.displayName="Selector";function Oa(e,t,o){var a=n.useRef(null);a.current={open:t,triggerOpen:o},n.useEffect(function(){function r(l){var i=l.target;i.shadowRoot&&l.composed&&(i=l.composedPath()[0]||i),a.current.open&&e().filter(function(d){return d}).every(function(d){return!d.contains(i)&&d!==i})&&a.current.triggerOpen(!1)}return window.addEventListener("mousedown",r),function(){return window.removeEventListener("mousedown",r)}},[])}function _a(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:10,t=n.useState(!1),o=me(t,2),a=o[0],r=o[1],l=n.useRef(null),i=function(){window.clearTimeout(l.current)};n.useEffect(function(){return i},[]);var d=function(k,m){i(),l.current=window.setTimeout(function(){r(k),m&&m()},e)};return[a,d,i]}var En=n.createContext(null);function Fa(){return n.useContext(En)}var $a=["id","prefixCls","className","showSearch","tagRender","direction","omitDomProps","displayValues","onDisplayValuesChange","emptyOptions","notFoundContent","onClear","mode","disabled","loading","getInputElement","getRawInputElement","open","defaultOpen","onDropdownVisibleChange","activeValue","onActiveValueChange","activeDescendantId","searchValue","onSearch","onSearchSplit","tokenSeparators","allowClear","showArrow","inputIcon","clearIcon","OptionList","animation","transitionName","dropdownStyle","dropdownClassName","dropdownMatchSelectWidth","dropdownRender","dropdownAlign","placement","getPopupContainer","showAction","onFocus","onBlur","onKeyUp","onKeyDown","onMouseDown"],qa=["value","onChange","removeIcon","placeholder","autoFocus","maxTagCount","maxTagTextLength","maxTagPlaceholder","choiceTransitionName","onInputKeyDown","onPopupScroll","tabIndex"];function Mt(e){return e==="tags"||e==="multiple"}var Aa=n.forwardRef(function(e,t){var o,a,r=e.id,l=e.prefixCls,i=e.className,d=e.showSearch,p=e.tagRender,k=e.direction,m=e.omitDomProps,c=e.displayValues,s=e.onDisplayValuesChange,f=e.emptyOptions,y=e.notFoundContent,g=y===void 0?"Not Found":y,H=e.onClear,u=e.mode,C=e.disabled,P=e.loading,j=e.getInputElement,A=e.getRawInputElement,re=e.open,ue=e.defaultOpen,M=e.onDropdownVisibleChange,K=e.activeValue,G=e.onActiveValueChange,U=e.activeDescendantId,Q=e.searchValue,$=e.onSearch,le=e.onSearchSplit,w=e.tokenSeparators,E=e.allowClear,q=e.showArrow,Z=e.inputIcon,X=e.clearIcon,he=e.OptionList,ye=e.animation,Me=e.transitionName,Y=e.dropdownStyle,_=e.dropdownClassName,h=e.dropdownMatchSelectWidth,R=e.dropdownRender,J=e.dropdownAlign,F=e.placement,I=e.getPopupContainer,ee=e.showAction,be=ee===void 0?[]:ee,B=e.onFocus,z=e.onBlur,ae=e.onKeyUp,se=e.onKeyDown,de=e.onMouseDown,Se=ot(e,$a),ve=Mt(u),we=(d!==void 0?d:ve)||u==="combobox",oe=ce({},Se);qa.forEach(function(L){delete oe[L]}),m==null||m.forEach(function(L){delete oe[L]});var xe=n.useState(!1),Ne=me(xe,2),Te=Ne[0],Ve=Ne[1];n.useEffect(function(){Ve(Un())},[]);var Ae=n.useRef(null),Ce=n.useRef(null),S=n.useRef(null),W=n.useRef(null),te=n.useRef(null),De=_a(),Ke=me(De,3),Ze=Ke[0],rt=Ke[1],et=Ke[2];n.useImperativeHandle(t,function(){var L,T;return{focus:(L=W.current)===null||L===void 0?void 0:L.focus,blur:(T=W.current)===null||T===void 0?void 0:T.blur,scrollTo:function(Ie){var pe;return(pe=te.current)===null||pe===void 0?void 0:pe.scrollTo(Ie)}}});var $e=n.useMemo(function(){var L;if(u!=="combobox")return Q;var T=(L=c[0])===null||L===void 0?void 0:L.value;return typeof T=="string"||typeof T=="number"?String(T):""},[Q,u,c]),lt=u==="combobox"&&typeof j=="function"&&j()||null,He=typeof A=="function"&&A(),ht=zn(Ce,He==null||(o=He.props)===null||o===void 0?void 0:o.ref),dt=Rt(void 0,{defaultValue:ue,value:re}),it=me(dt,2),Je=it[0],tt=it[1],ge=Je,pt=!g&&f;(C||pt&&ge&&u==="combobox")&&(ge=!1);var Ue=pt?!1:ge,Oe=n.useCallback(function(L){var T=L!==void 0?L:!ge;ge!==T&&!C&&(tt(T),M==null||M(T))},[C,ge,tt,M]),N=n.useMemo(function(){return(w||[]).some(function(L){return[`
`,`\r
`].includes(L)})},[w]),x=function(T,ke,Ie){var pe=!0,Le=T;G==null||G(null);var Fe=Ie?null:Sa(T,w);return u!=="combobox"&&Fe&&(Le="",le==null||le(Fe),Oe(!1),pe=!1),$&&$e!==Le&&$(Le,{source:ke?"typing":"effect"}),pe},b=function(T){!T||!T.trim()||$(T,{source:"submit"})};n.useEffect(function(){!ge&&!ve&&u!=="combobox"&&x("",!1,!1)},[ge]),n.useEffect(function(){Je&&C&&tt(!1),C&&rt(!1)},[C]);var D=Sn(),ne=me(D,2),ie=ne[0],ze=ne[1],_e=function(T){var ke=ie(),Ie=T.which;if(Ie===V.ENTER&&(u!=="combobox"&&T.preventDefault(),ge||Oe(!0)),ze(!!$e),Ie===V.BACKSPACE&&!ke&&ve&&!$e&&c.length){for(var pe=Re(c),Le=null,Fe=pe.length-1;Fe>=0;Fe-=1){var ct=pe[Fe];if(!ct.disabled){pe.splice(Fe,1),Le=ct;break}}Le&&s(pe,{type:"remove",values:[Le]})}for(var Ge=arguments.length,nt=new Array(Ge>1?Ge-1:0),Xe=1;Xe<Ge;Xe++)nt[Xe-1]=arguments[Xe];if(ge&&te.current){var Xt;(Xt=te.current).onKeyDown.apply(Xt,[T].concat(nt))}se==null||se.apply(void 0,[T].concat(nt))},Ee=function(T){for(var ke=arguments.length,Ie=new Array(ke>1?ke-1:0),pe=1;pe<ke;pe++)Ie[pe-1]=arguments[pe];if(ge&&te.current){var Le;(Le=te.current).onKeyUp.apply(Le,[T].concat(Ie))}ae==null||ae.apply(void 0,[T].concat(Ie))},je=function(T){var ke=c.filter(function(Ie){return Ie!==T});s(ke,{type:"remove",values:[T]})},st=n.useRef(!1),yt=function(){rt(!0),C||(B&&!st.current&&B.apply(void 0,arguments),be.includes("focus")&&Oe(!0)),st.current=!0},Kt=function(){rt(!1,function(){st.current=!1,Oe(!1)}),!C&&($e&&(u==="tags"?$($e,{source:"submit"}):u==="multiple"&&$("",{source:"blur"})),z&&z.apply(void 0,arguments))},qe=[];n.useEffect(function(){return function(){qe.forEach(function(L){return clearTimeout(L)}),qe.splice(0,qe.length)}},[]);var Be=function(T){var ke,Ie=T.target,pe=(ke=S.current)===null||ke===void 0?void 0:ke.getPopupElement();if(pe&&pe.contains(Ie)){var Le=setTimeout(function(){var nt=qe.indexOf(Le);if(nt!==-1&&qe.splice(nt,1),et(),!Te&&!pe.contains(document.activeElement)){var Xe;(Xe=W.current)===null||Xe===void 0||Xe.focus()}});qe.push(Le)}for(var Fe=arguments.length,ct=new Array(Fe>1?Fe-1:0),Ge=1;Ge<Fe;Ge++)ct[Ge-1]=arguments[Ge];de==null||de.apply(void 0,[T].concat(ct))},Rn=n.useState(null),Ht=me(Rn,2),Bt=Ht[0],Pn=Ht[1],Mn=n.useState({}),Dn=me(Mn,2),On=Dn[1];function _n(){On({})}jn(function(){if(Ue){var L,T=Math.ceil((L=Ae.current)===null||L===void 0?void 0:L.offsetWidth);Bt!==T&&!Number.isNaN(T)&&Pn(T)}},[Ue]);var Wt;He&&(Wt=function(T){Oe(T)}),Oa(function(){var L;return[Ae.current,(L=S.current)===null||L===void 0?void 0:L.getPopupElement()]},Ue,Oe);var Fn=n.useMemo(function(){return ce(ce({},e),{},{notFoundContent:g,open:ge,triggerOpen:Ue,id:r,showSearch:we,multiple:ve,toggleOpen:Oe})},[e,g,Ue,ge,r,we,ve,Oe]),Ut=q!==void 0?q:P||!ve&&u!=="combobox",zt;Ut&&(zt=n.createElement(mt,{className:Pe("".concat(l,"-arrow"),fe({},"".concat(l,"-arrow-loading"),P)),customizeIcon:Z,customizeIconProps:{loading:P,searchValue:$e,open:ge,focused:Ze,showSearch:we}}));var jt,$n=function(){H==null||H(),s([],{type:"clear",values:c}),x("",!1,!1)};!C&&E&&(c.length||$e)&&(jt=n.createElement(mt,{className:"".concat(l,"-clear"),onMouseDown:$n,customizeIcon:X},"×"));var qn=n.createElement(he,{ref:te}),An=Pe(l,i,(a={},fe(a,"".concat(l,"-focused"),Ze),fe(a,"".concat(l,"-multiple"),ve),fe(a,"".concat(l,"-single"),!ve),fe(a,"".concat(l,"-allow-clear"),E),fe(a,"".concat(l,"-show-arrow"),Ut),fe(a,"".concat(l,"-disabled"),C),fe(a,"".concat(l,"-loading"),P),fe(a,"".concat(l,"-open"),ge),fe(a,"".concat(l,"-customize-input"),lt),fe(a,"".concat(l,"-show-search"),we),a)),Gt=n.createElement(xn,{ref:S,disabled:C,prefixCls:l,visible:Ue,popupElement:qn,containerWidth:Bt,animation:ye,transitionName:Me,dropdownStyle:Y,dropdownClassName:_,direction:k,dropdownMatchSelectWidth:h,dropdownRender:R,dropdownAlign:J,placement:F,getPopupContainer:I,empty:f,getTriggerDOMNode:function(){return Ce.current},onPopupVisibleChange:Wt,onPopupMouseEnter:_n},He?n.cloneElement(He,{ref:ht}):n.createElement(Cn,Ye({},e,{domRef:Ce,prefixCls:l,inputElement:lt,ref:W,id:r,showSearch:we,mode:u,activeDescendantId:U,tagRender:p,values:c,open:ge,onToggleOpen:Oe,activeValue:K,searchValue:$e,onSearch:x,onSearchSubmit:b,onRemove:je,tokenWithEnter:N}))),bt;return He?bt=Gt:bt=n.createElement("div",Ye({className:An},oe,{ref:Ae,onMouseDown:Be,onKeyDown:_e,onKeyUp:Ee,onFocus:yt,onBlur:Kt}),Ze&&!ge&&n.createElement("span",{style:{width:0,height:0,display:"flex",overflow:"hidden",opacity:0},"aria-live":"polite"},"".concat(c.map(function(L){var T=L.label,ke=L.value;return["number","string"].includes(fn(T))?T:ke}).join(", "))),Gt,zt,jt),n.createElement(En.Provider,{value:Fn},bt)});function Ka(){return/(mac\sos|macintosh)/i.test(navigator.appVersion)}var In=n.createContext(null),Ha=["disabled","title","children","style","className"];function cn(e){return typeof e=="string"||typeof e=="number"}var Ba=function(t,o){var a=Fa(),r=a.prefixCls,l=a.id,i=a.open,d=a.multiple,p=a.mode,k=a.searchValue,m=a.toggleOpen,c=a.notFoundContent,s=a.onPopupScroll,f=n.useContext(In),y=f.flattenOptions,g=f.onActiveValue,H=f.defaultActiveFirstOption,u=f.onSelect,C=f.menuItemSelectedIcon,P=f.rawValues,j=f.fieldNames,A=f.virtual,re=f.listHeight,ue=f.listItemHeight,M="".concat(r,"-item"),K=Gn(function(){return y},[i,y],function(_,h){return h[0]&&_[1]!==h[1]}),G=n.useRef(null),U=function(h){h.preventDefault()},Q=function(h){G.current&&G.current.scrollTo(typeof h=="number"?{index:h}:h)},$=function(h){for(var R=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,J=K.length,F=0;F<J;F+=1){var I=(h+F*R+J)%J,ee=K[I],be=ee.group,B=ee.data;if(!be&&!B.disabled)return I}return-1},le=n.useState(function(){return $(0)}),w=me(le,2),E=w[0],q=w[1],Z=function(h){var R=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;q(h);var J={source:R?"keyboard":"mouse"},F=K[h];if(!F){g(null,-1,J);return}g(F.value,h,J)};n.useEffect(function(){Z(H!==!1?$(0):-1)},[K.length,k]);var X=n.useCallback(function(_){return P.has(_)&&p!=="combobox"},[p,Re(P).toString()]);n.useEffect(function(){var _=setTimeout(function(){if(!d&&i&&P.size===1){var R=Array.from(P)[0],J=K.findIndex(function(F){var I=F.data;return I.value===R});J!==-1&&(Z(J),Q(J))}});if(i){var h;(h=G.current)===null||h===void 0||h.scrollTo(void 0)}return function(){return clearTimeout(_)}},[i,k]);var he=function(h){h!==void 0&&u(h,{selected:!P.has(h)}),d||m(!1)};if(n.useImperativeHandle(o,function(){return{onKeyDown:function(h){var R=h.which,J=h.ctrlKey;switch(R){case V.N:case V.P:case V.UP:case V.DOWN:{var F=0;if(R===V.UP?F=-1:R===V.DOWN?F=1:Ka()&&J&&(R===V.N?F=1:R===V.P&&(F=-1)),F!==0){var I=$(E+F,F);Q(I),Z(I,!0)}break}case V.ENTER:{var ee=K[E];ee&&!ee.data.disabled?he(ee.value):he(void 0),i&&h.preventDefault();break}case V.ESC:m(!1),i&&h.stopPropagation()}},onKeyUp:function(){},scrollTo:function(h){Q(h)}}}),K.length===0)return n.createElement("div",{role:"listbox",id:"".concat(l,"_list"),className:"".concat(M,"-empty"),onMouseDown:U},c);var ye=Object.keys(j).map(function(_){return j[_]}),Me=function(h){return h.label},Y=function(h){var R=K[h];if(!R)return null;var J=R.data||{},F=J.value,I=R.group,ee=$t(J,!0),be=Me(R);return R?n.createElement("div",Ye({"aria-label":typeof be=="string"&&!I?be:null},ee,{key:h,role:I?"presentation":"option",id:"".concat(l,"_list_").concat(h),"aria-selected":X(F)}),F):null};return n.createElement(n.Fragment,null,n.createElement("div",{role:"listbox",id:"".concat(l,"_list"),style:{height:0,width:0,overflow:"hidden"}},Y(E-1),Y(E),Y(E+1)),n.createElement(sa,{itemKey:"key",ref:G,data:K,height:re,itemHeight:ue,fullHeight:!1,onMouseDown:U,onScroll:s,virtual:A},function(_,h){var R,J=_.group,F=_.groupOption,I=_.data,ee=_.label,be=_.value,B=I.key;if(J){var z,ae=(z=I.title)!==null&&z!==void 0?z:cn(ee)&&ee;return n.createElement("div",{className:Pe(M,"".concat(M,"-group")),title:ae},ee!==void 0?ee:B)}var se=I.disabled,de=I.title;I.children;var Se=I.style,ve=I.className,we=ot(I,Ha),oe=ia(we,ye),xe=X(be),Ne="".concat(M,"-option"),Te=Pe(M,Ne,ve,(R={},fe(R,"".concat(Ne,"-grouped"),F),fe(R,"".concat(Ne,"-active"),E===h&&!se),fe(R,"".concat(Ne,"-disabled"),se),fe(R,"".concat(Ne,"-selected"),xe),R)),Ve=Me(_),Ae=!C||typeof C=="function"||xe,Ce=typeof Ve=="number"?Ve:Ve||be,S=cn(Ce)?Ce.toString():void 0;return de!==void 0&&(S=de),n.createElement("div",Ye({},oe,{"aria-selected":xe,className:Te,title:S,onMouseMove:function(){E===h||se||Z(h)},onClick:function(){se||he(be)},style:Se}),n.createElement("div",{className:"".concat(Ne,"-content")},Ce),n.isValidElement(C)||xe,Ae&&n.createElement(mt,{className:"".concat(M,"-option-state"),customizeIcon:C,customizeIconProps:{isSelected:xe}},xe?"✓":null))}))},Nn=n.forwardRef(Ba);Nn.displayName="OptionList";var ut=function(){return null};ut.isSelectOption=!0;var gt=function(){return null};gt.isSelectOptGroup=!0;var Wa=["children","value"],Ua=["children"];function za(e){var t=e.key,o=e.props,a=o.children,r=o.value,l=ot(o,Wa);return ce({key:t,value:r!==void 0?r:t,children:a},l)}function Tn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return Xn(e).map(function(o,a){if(!n.isValidElement(o)||!o.type)return null;var r=o.type.isSelectOptGroup,l=o.key,i=o.props,d=i.children,p=ot(i,Ua);return t||!r?za(o):ce(ce({key:"__RC_SELECT_GRP__".concat(l===null?a:l,"__"),label:l},p),{},{options:Tn(d)})}).filter(function(o){return o})}function ja(e,t,o,a,r){return n.useMemo(function(){var l=e,i=!e;i&&(l=Tn(t));var d=new Map,p=new Map,k=function(s,f,y){y&&typeof y=="string"&&s.set(f[y],f)};function m(c){for(var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,f=0;f<c.length;f+=1){var y=c[f];!y[o.options]||s?(d.set(y[o.value],y),k(p,y,o.label),k(p,y,a),k(p,y,r)):m(y[o.options],!0)}}return m(l),{options:l,valueOptions:d,labelOptions:p}},[e,t,o,a,r])}var un=0,Ga=Yn();function Xa(){var e;return Ga?(e=un,un+=1):e="TEST_OR_SSR",e}function Ya(e){var t=n.useState(),o=me(t,2),a=o[0],r=o[1];return n.useEffect(function(){r("rc_select_".concat(Xa()))},[]),e||a}function dn(e){var t=n.useRef();t.current=e;var o=n.useCallback(function(){return t.current.apply(t,arguments)},[]);return o}function Nt(e,t){return kn(e).join("").toUpperCase().includes(t)}const Ja=function(e,t,o,a,r){return n.useMemo(function(){if(!o||a===!1)return e;var l=t.options,i=t.label,d=t.value,p=[],k=typeof a=="function",m=o.toUpperCase(),c=k?a:function(f,y){return r?Nt(y[r],m):y[l]?Nt(y[i!=="children"?i:"label"],m):Nt(y[d],m)},s=k?function(f){return Pt(f)}:function(f){return f};return e.forEach(function(f){if(f[l]){var y=c(o,s(f));if(y)p.push(f);else{var g=f[l].filter(function(H){return c(o,s(H))});g.length&&p.push(ce(ce({},f),{},fe({},l,g)))}return}c(o,s(f))&&p.push(f)}),p},[e,a,r,o,t])},Qa=function(e,t){var o=n.useRef({values:new Map,options:new Map}),a=n.useMemo(function(){var l=o.current,i=l.values,d=l.options,p=e.map(function(c){if(c.label===void 0){var s;return ce(ce({},c),{},{label:(s=i.get(c.value))===null||s===void 0?void 0:s.label})}return c}),k=new Map,m=new Map;return p.forEach(function(c){k.set(c.value,c),m.set(c.value,t.get(c.value)||d.get(c.value))}),o.current.values=k,o.current.options=m,p},[e,t]),r=n.useCallback(function(l){return t.get(l)||o.current.options.get(l)},[t]);return[a,r]};var Za=["id","mode","prefixCls","backfill","fieldNames","inputValue","searchValue","onSearch","autoClearSearchValue","onSelect","onDeselect","dropdownMatchSelectWidth","filterOption","filterSort","optionFilterProp","optionLabelProp","options","children","defaultActiveFirstOption","menuItemSelectedIcon","virtual","listHeight","listItemHeight","value","defaultValue","labelInValue","onChange"],eo=["inputValue"];function to(e){return!e||fn(e)!=="object"}var no=n.forwardRef(function(e,t){var o=e.id,a=e.mode,r=e.prefixCls,l=r===void 0?"rc-select":r,i=e.backfill,d=e.fieldNames,p=e.inputValue,k=e.searchValue,m=e.onSearch,c=e.autoClearSearchValue,s=c===void 0?!0:c,f=e.onSelect,y=e.onDeselect,g=e.dropdownMatchSelectWidth,H=g===void 0?!0:g,u=e.filterOption,C=e.filterSort,P=e.optionFilterProp,j=e.optionLabelProp,A=e.options,re=e.children,ue=e.defaultActiveFirstOption,M=e.menuItemSelectedIcon,K=e.virtual,G=e.listHeight,U=G===void 0?200:G,Q=e.listItemHeight,$=Q===void 0?20:Q,le=e.value,w=e.defaultValue,E=e.labelInValue,q=e.onChange,Z=ot(e,Za),X=Ya(o),he=Mt(a),ye=!!(!A&&re),Me=n.useMemo(function(){return u===void 0&&a==="combobox"?!1:u},[u,a]),Y=n.useMemo(function(){return wn(d,ye)},[JSON.stringify(d),ye]),_=Rt("",{value:k!==void 0?k:p,postState:function(x){return x||""}}),h=me(_,2),R=h[0],J=h[1],F=ja(A,re,Y,P,j),I=F.valueOptions,ee=F.labelOptions,be=F.options,B=n.useCallback(function(N){var x=kn(N);return x.map(function(b){var D,ne,ie,ze;if(to(b))D=b;else{var _e;ie=b.key,ne=b.label,D=(_e=b.value)!==null&&_e!==void 0?_e:ie}var Ee=I.get(D);if(Ee){var je;ne===void 0&&(ne=Ee==null?void 0:Ee[j||Y.label]),ie===void 0&&(ie=(je=Ee==null?void 0:Ee.key)!==null&&je!==void 0?je:D),ze=Ee==null?void 0:Ee.disabled}return{label:ne,value:D,key:ie,disabled:ze}})},[Y,j,I]),z=Rt(w,{value:le}),ae=me(z,2),se=ae[0],de=ae[1],Se=n.useMemo(function(){var N,x=B(se);return a==="combobox"&&!(!((N=x[0])===null||N===void 0)&&N.value)?[]:x},[se,B,a]),ve=Qa(Se,I),we=me(ve,2),oe=we[0],xe=we[1],Ne=n.useMemo(function(){if(!a&&oe.length===1){var N=oe[0];if(N.value===null&&(N.label===null||N.label===void 0))return[]}return oe.map(function(x){var b;return ce(ce({},x),{},{label:(b=x.label)!==null&&b!==void 0?b:x.value})})},[a,oe]),Te=n.useMemo(function(){return new Set(oe.map(function(N){return N.value}))},[oe]);n.useEffect(function(){if(a==="combobox"){var N,x=(N=oe[0])===null||N===void 0?void 0:N.value;x!=null&&J(String(x))}},[oe]);var Ve=dn(function(N,x){var b,D=x??N;return b={},fe(b,Y.value,N),fe(b,Y.label,D),b}),Ae=n.useMemo(function(){if(a!=="tags")return be;var N=Re(be),x=function(D){return I.has(D)};return Re(oe).sort(function(b,D){return b.value<D.value?-1:1}).forEach(function(b){var D=b.value;x(D)||N.push(Ve(D,b.label))}),N},[Ve,be,I,oe,a]),Ce=Ja(Ae,Y,R,Me,P),S=n.useMemo(function(){return a!=="tags"||!R||Ce.some(function(N){return N[P||"value"]===R})?Ce:[Ve(R)].concat(Re(Ce))},[Ve,P,a,Ce,R]),W=n.useMemo(function(){return C?Re(S).sort(function(N,x){return C(N,x)}):S},[S,C]),te=n.useMemo(function(){return ka(W,{fieldNames:Y,childrenAsData:ye})},[W,Y,ye]),De=function(x){var b=B(x);if(de(b),q&&(b.length!==oe.length||b.some(function(ie,ze){var _e;return((_e=oe[ze])===null||_e===void 0?void 0:_e.value)!==(ie==null?void 0:ie.value)}))){var D=E?b:b.map(function(ie){return ie.value}),ne=b.map(function(ie){return Pt(xe(ie.value))});q(he?D:D[0],he?ne:ne[0])}},Ke=n.useState(null),Ze=me(Ke,2),rt=Ze[0],et=Ze[1],$e=n.useState(0),lt=me($e,2),He=lt[0],ht=lt[1],dt=ue!==void 0?ue:a!=="combobox",it=n.useCallback(function(N,x){var b=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},D=b.source,ne=D===void 0?"keyboard":D;ht(x),i&&a==="combobox"&&N!==null&&ne==="keyboard"&&et(String(N))},[i,a]),Je=function(x,b){var D=function(){var qe,Be=xe(x);return[E?{label:Be==null?void 0:Be[Y.label],value:x,key:(qe=Be==null?void 0:Be.key)!==null&&qe!==void 0?qe:x}:x,Pt(Be)]};if(b&&f){var ne=D(),ie=me(ne,2),ze=ie[0],_e=ie[1];f(ze,_e)}else if(!b&&y){var Ee=D(),je=me(Ee,2),st=je[0],yt=je[1];y(st,yt)}},tt=dn(function(N,x){var b,D=he?x.selected:!0;D?b=he?[].concat(Re(oe),[N]):[N]:b=oe.filter(function(ne){return ne.value!==N}),De(b),Je(N,D),a==="combobox"?et(""):(!Mt||s)&&(J(""),et(""))}),ge=function(x,b){De(x),(b.type==="remove"||b.type==="clear")&&b.values.forEach(function(D){Je(D.value,!1)})},pt=function(x,b){if(J(x),et(null),b.source==="submit"){var D=(x||"").trim();if(D){var ne=Array.from(new Set([].concat(Re(Te),[D])));De(ne),Je(D,!0),J("")}return}b.source!=="blur"&&(a==="combobox"&&De(x),m==null||m(x))},Ue=function(x){var b=x;a!=="tags"&&(b=x.map(function(ne){var ie=ee.get(ne);return ie==null?void 0:ie.value}).filter(function(ne){return ne!==void 0}));var D=Array.from(new Set([].concat(Re(Te),Re(b))));De(D),D.forEach(function(ne){Je(ne,!0)})},Oe=n.useMemo(function(){var N=K!==!1&&H!==!1;return ce(ce({},F),{},{flattenOptions:te,onActiveValue:it,defaultActiveFirstOption:dt,onSelect:tt,menuItemSelectedIcon:M,rawValues:Te,fieldNames:Y,virtual:N,listHeight:U,listItemHeight:$,childrenAsData:ye})},[F,te,it,dt,tt,M,Te,Y,K,H,U,$,ye]);return n.createElement(In.Provider,{value:Oe},n.createElement(Aa,Ye({},Z,{id:X,prefixCls:l,ref:t,omitDomProps:eo,mode:a,displayValues:Ne,onDisplayValuesChange:ge,searchValue:R,onSearch:pt,onSearchSplit:Ue,dropdownMatchSelectWidth:H,OptionList:Nn,emptyOptions:!te.length,activeValue:rt,activeDescendantId:"".concat(X,"_list_").concat(He)})))}),At=no;At.Option=ut;At.OptGroup=gt;const O=Jn(),Qe=mn(vn.BTR3);function Tt(e){return e.replace(/"/g,'\\"').replace(/\n/g,"\\A")}const ao=We.div`
  width: 100%;
`,oo=We.div`
  width: 100%;
`,ro=Vt`
  width: 100%;

  .ant-select-selector {
    font-family: ${Qe.fontFamily};
    font-size: ${Qe.fontSize};
    line-height: ${Qe.lineHeight};
    font-weight: ${Qe.fontWeight};
    font-style: ${Qe.fontStyle};
    letter-spacing: ${Qe.letterSpacing};

    .ant-select-selection-overflow {
      padding: 3px 0;

      .ant-select-selection-overflow-item {
        display: flex;
        align-items: center;
        min-height: 24px;
    
        &.ant-select-selection-overflow-item-suffix {
          bottom: 0;
          top: 0;
        }
        &:not(.ant-select-selection-overflow-item-rest) > span {
          margin-right: unset;
          margin-inline-end: 4px;
        }
      }

      .ant-tag {
        margin-right: unset;
        margin-inline-end: 0;
      }
    }

    > .ant-select-selection-search > .ant-select-selection-search-input {
      height: 100%;
    }
  }

  &.ant-select-single {
    .ant-select-selector {
      padding: unset;
      padding-block: 6px;
      padding-inline: 12px 36px;
    }

    &.ant-select-show-arrow {
      .ant-select-selection-placeholder,
      .ant-select-selection-item {
        padding-right: unset;
        padding-inline-end: 0;
      }
    }
  }

  &.ant-select-multiple {
    .ant-select-selector {
      padding: unset;
      padding-block: 0;
      padding-inline: 12px 64px;

      .ant-select-selection-search {
        margin-top: 0;
        margin-bottom: 0;
        margin-inline-start: 0;
        line-height: 20px;
      }
    }

    &.ant-select-focused,
    &.ant-select-open {
      .ant-select-selector {
        border: none;
        box-shadow: ${O("focus.boxShadow")};
        background-color: ${O("enabled.background")};
      }
    }
  }

  // color states
  &&:not(.ant-select-customize-input) {
    // enabled
    &:not(.ant-select-disabled) {
      .ant-select-selector {
        background-color: ${O("enabled.background")};
        border: 1px solid ${O("enabled.border")};
      }

      .ant-select-selection-search-input {
        color: ${O("enabled.color")};
      }

      .ant-select-selection-item {
        color: ${O("enabled.color")};
        opacity: 1;
      }

      .ant-select-selection-placeholder {
        color: ${O("enabled.placeholder.color")};
      }

      .select-chevron,
      .ant-select-arrow {
        color: ${O("enabled.color")};
      }

      .ant-select-clear {
        background-color: ${O("enabled.background")};
      }

      // validation status
      ${e=>`
      &:not(.ant-select-focused) .ant-select-selector {
        border-color: ${O(`${e.validationStatus}.border`)(e)};
      }`}

      // focused
      &.ant-select-focused .ant-select-selector {
        box-shadow: ${O("focus.boxShadow")};
        background-color: ${O("enabled.background")};
      }

      // open
      &.ant-select-open .ant-select-selector {
        box-shadow: ${O("focus.boxShadow")};
        background-color: ${O("enabled.background")};
      }

      // hover
      &:not(.ant-select-focused):hover .ant-select-selector {
        border-color: ${O("hover.border")};
      }
    }

    // disabled
    &.ant-select-disabled {
      .ant-select-selector {
        background-color: ${O("disabled.background")};
        border: 1px solid ${O("disabled.border")};

        .ant-select-selection-item {
          color: ${O("disabled.color")};
        }
      }

      .ant-select-selection-placeholder {
        color: ${O("disabled.placeholder.color")};
      }
    }

    &.kl6-select-readonly {
      .ant-select-selector {
        cursor: auto;
        
        .ant-select-selection-item {
          color: ${O("readonly.color")};
        }
        input {
          cursor: auto;
        }
      }

      .ant-select-selection-placeholder {
        color: ${O("readonly.color")};
      }
    }

    .select-chevron {
      color: ${O("disabled.color")};
    }
  }

  .ant-select-selector {
    border-radius: 8px !important;

    > .ant-select-selection-placeholder {
      opacity: 1;
      line-height: 20px;
    }

    > .ant-select-selection-item {
      display: inline-block;
      line-height: 20px;
    }
  }

  &.ant-select-open .ant-select-arrow {
    transform: rotate(0.5turn);
  }

  > .ant-select-arrow {
    width: 16px;
    height: 16px;
    right: unset;
    inset-inline-end: 12px;
    margin-top: 0;
    transform: none;
    top: 8px;
  }

  > .ant-select-clear {
    opacity: 1;
    right: unset;
    inset-inline-end: 32px;
    top: 8px;
    bottom: 1px;
    width: 16px;
    height: 16px;
    border-radius: 8px;
    margin-top: 0;
  }

  .dropdown-custom { // duplicate for TreeSelect
    background-color: ${O("enabled.dropdown.background")};
    border-radius: 4px;
    box-shadow: ${O("enabled.dropdown.boxShadow")};

    &.dropdown-loading {
      min-height: 64px;
    }
  }

  .ant-select-selection-overflow-item-rest .ant-select-selection-item {
    background: none;
    border: none;
    margin: 0;
    padding: 0;
  }
`,lo=Vt`
  .ant-select-item-option {
    color: ${O("enabled.option.color")};
    position: relative;
    padding-inline-end: 12px;

    .ant-select-item-option-state {
      display: none;
    }

    .ant-select-item-option-content {
      display: flex;
      align-items: center;

      .dropdown-v6-multi-checkbox {
        margin-inline-end: 5px;
      }
    }

    .ant-select-item-option-content > span {
      max-width: 100%;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis
    }

    .ant-select-item-option-content .dropdown-v6-multi-checkbox + span {
      max-width: calc(100% - 23px);
    }

    &:focus-visible {
      background-color: ${O("hover.option.background")};
      outline: none;
    }

    .ant-checkbox {
      top: 2px;
    }
  }

  .ant-select-item-option-grouped {
    padding-left: unset;
    padding-inline-start: 12px;
  }

  .rc-virtual-list {
    & ::-webkit-scrollbar {
      -webkit-appearance: none;
      height: 8px;
      width: 8px;
      background-color: var(--scrollbar--bg--enabled);
      border-radius: 4px;

      &:hover {
        background-color: var(--scrollbar--bg--hover);
      }

      &:active {
        background-color: var(--scrollbar--bg--active);
      }
    }

    & ::-webkit-scrollbar-thumb {
      border-radius: 4px;
      background-color: var(--scrollbar--bar--enabled);

      &:hover {
        background-color: var(--scrollbar--bar--hover);
      }

      &:active {
        background-color: var(--scrollbar--bar--active);
      }
    }
  }

  .ant-select-item-option-selected:not(.ant-select-item-option-disabled), .ant-select-item-option[data-selected="true"] {
    background-color: ${O("selected.option.background")};
    color: ${O("selected.option.color")};
    font-weight: ${Qe.fontWeight};
  }

  .ant-select-item-option-active:not(.ant-select-item-option-disabled):not(.ant-select-item-option-selected):not([data-selected="true"]) {
    &, &:hover {
      background-color: ${O("hover.option.background")};
    }
  }

  .ant-select-item-option-selected {
    color: ${O("hover.option.color")};
    background-color: ${O("selected.option.background")};
  }

  .ant-select-item-option-disabled {
    color: ${O("disabled.option.color")};
  }

  .ant-select-item-group {
    padding: 10px 12px 6px 12px;
    color: ${O("enabled.placeholder.color")};
    ${mn(vn.BTM4)}
  }

  ${e=>e.isMultiSelect&&Vt`
    .ant-select-item:not([label]) {
      &:not(.ant-select-item-option-selected) {
        background: ${O("selected.option.background")};
      }
      
      .ant-select-item-option-content {
        &, &:before {
          color: ${O("selected.option.color")};
        }
      }
      
      &:not(.ant-select-item-option-selected) .ant-select-item-option-content:before {
        content: "${Tt(e.t("select.tags.addPrefix"))}";
      }
      
      &.ant-select-item-option-selected .ant-select-item-option-content:before {
        content: "${Tt(e.t("select.tags.removePrefix"))}";
      }

      .ant-select-item-option-content:after {
        content: "${Tt(e.t("select.tags.addRemovePostfix"))}";
      }
    }
  `}
`,io=We.div.withConfig({shouldForwardProp:e=>!["cssConfig","isMultiSelect","t"].includes(e)})`
  ${lo}
`;function so(e,t){return`
  .${t} {
    background-color: ${e.enabled.dropdown.background};
    border-radius: 4px;
    box-shadow: ${e.enabled.dropdown.boxShadow};
  }
  
  .${t}.dropdown-loading {
    min-height: 64px;
  }
  `}const co=We.div`
  display: flex;
  color: ${O("enabled.loadingError.color")};

  > svg {
    margin-top: 2px;
    margin-inline-end: 4px;
  }

  > div {
    flex: 1;
  }
`,uo=We.span`
  color: ${O("enabled.option.description")};
`,po=We.div`
  display: flex;
  width: 100%;
`,fo=We.div`
  display: flex;
  flex-direction: column;

  ${e=>e.reservedSpace?`width: calc(100% - ${e.reservedSpace}px)`:"width: 100%"}
`,vt=e=>typeof e!="object"&&typeof e!="number"?{label:e,value:ft(),key:ft()}:e,pn=(e,t,o)=>e==null||!t||o!=="tags"?e:Array.isArray(e)?e.map(vt):[vt(e)],mo=(e,t)=>{if(Array.isArray(t)){let o=t[t.length-1];return typeof o!="object"&&typeof o!="number"&&(o={label:o,value:ft(),key:ft()}),[...e,o]}return t},vo=(e,t)=>{if(Array.isArray(t)&&Array.isArray(e)){const o=[...e];if(t.length===0)return[];const a=o.findIndex((r,l)=>typeof r=="object"?t[l]!==(r==null?void 0:r.value):t[l]!==r);return o.splice(a,1),o}return t},Dt=e=>{for(;e;){if(e instanceof Element&&(window.getComputedStyle(e).overflowY==="auto"||window.getComputedStyle(e).overflowY==="scroll"||window.getComputedStyle(e).overflowX==="auto"||window.getComputedStyle(e).overflowX==="scroll"))return e;e=e.parentNode}return null},go=()=>{const{t:e}=bn();return v.createElement(Zt,{image:Zt.PRESENTED_IMAGE_SIMPLE,description:v.createElement(Zn,{type:"BTR3"},e("select.empty")),className:"ant-empty-small","data-testid":"select-no-data","kl-id":"empty-data"})},ho=()=>v.createElement(Qn,{testId:"select-chevron-icon",klId:"down-icon"}),jo=()=>v.createElement(ua,{testId:"select-search-icon",klId:"search-icon"}),yo=()=>v.createElement(gn,{mode:"filled",testId:"select-clear-search-icon",klId:"clear-icon"});function Ot({onLoad:e}){return n.useEffect(()=>{e()},[e]),v.createElement(hn,{centered:!0,testId:"select-option-loading-more"})}function _t({cssConfig:e,children:t}){return v.createElement(co,{cssConfig:e},v.createElement(ca,null),v.createElement("div",null,t))}const Ft=We(({className:e})=>v.createElement("div",{className:Pe("dropdown-v6-multi-checkbox",e)},v.createElement(Qt,{className:"dropdown-v6-multi-checkbox-unchecked",checked:!1}),v.createElement(Qt,{className:"dropdown-v6-multi-checkbox-checked",checked:!0})))`
  width: 18px;
  height: 22px;
  display: inline-flex;

  .ant-checkbox-wrapper + .ant-checkbox-wrapper {
    margin-left: unset;
    margin-inline-start: 0;
  }

  .ant-checkbox {
    top: 4px;
  }

  .ant-select-item-option.ant-select-item-option-selected & .dropdown-v6-multi-checkbox-unchecked,
  .ant-select-item-option:not(.ant-select-item-option-selected) & .dropdown-v6-multi-checkbox-checked {
    display: none;
  }
`;try{Ot.displayName="LoadingTrigger",Ot.__docgenInfo={description:"",displayName:"LoadingTrigger",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/helpers.tsx",methods:[],props:{onLoad:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingTriggerProps"}],description:"",name:"onLoad",parent:{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingTriggerProps"},required:!0,tags:{},type:{name:"() => void"}}},tags:{}}}catch{}try{_t.displayName="LoadingErrorContent",_t.__docgenInfo={description:"",displayName:"LoadingErrorContent",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/helpers.tsx",methods:[],props:{cssConfig:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingErrorContentProps"}],description:"",name:"cssConfig",parent:{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingErrorContentProps"},required:!0,tags:{},type:{name:"SelectColorConfig"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingErrorContentProps"}],description:"",name:"children",parent:{fileName:"kaspersky-hexa-ui/src/select/helpers.tsx",name:"LoadingErrorContentProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{vt.displayName="createUniqueSelectElementFromLabel",vt.__docgenInfo={description:"",displayName:"createUniqueSelectElementFromLabel",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/helpers.tsx",methods:[],props:{key:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"key",required:!1,tags:{},type:{name:"string"}},value:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"value",required:!0,tags:{},type:{name:"RawValue"}},label:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"label",required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{Dt.displayName="findScrollableParent",Dt.__docgenInfo={description:"",displayName:"findScrollableParent",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/helpers.tsx",methods:[],props:{},tags:{}}}catch{}try{Ft.displayName="MultiSelectCheckBox",Ft.__docgenInfo={description:"",displayName:"MultiSelectCheckBox",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/helpers.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}const bo="_option_3alo0_1",wo="_optionAction_3alo0_1",xo="_optionActions_3alo0_5",Lt={option:bo,optionAction:wo,optionActions:xo},ko=e=>ea({...e,mode:void 0},{componentName:"select",defaultValues:{}}),So=16,Co=22,Eo=We(At).withConfig({shouldForwardProp:e=>!["cssConfig","validationStatus"].includes(e)})`${ro}`,Io=e=>v.createElement(yn,{size:"small"},`+ ${e.length} ...`),Ln=e=>typeof e=="string"||typeof e=="number"?String(e):v.isValidElement(e)&&e.props.children?v.Children.toArray(e.props.children).map(Ln).join(""):"",at=n.forwardRef((e,t)=>{const{children:o,hasMore:a,onLoadMore:r,options:l,cssConfig:i,value:d,...p}=Yt(ko(e)),k=e.mode,m=n.useMemo(()=>xa(()=>{r==null||r()}),[r]),c=e.mode==="multiple"||e.mode==="tags";function s(y){var j,A,re;const{testAttributes:g,highlightAsActive:H,...u}=Yt(y);if(u.options)return v.createElement(gt,{key:u.value,label:u.label,...g},u.options.map(s));const C=(j=u.actions)!=null&&j.length?u.actions.length*So+u.actions.length*4:0,P=(c?Co:0)+C;return v.createElement(ut,{...g,...u,key:u.value,"data-value":u.value,label:typeof u.label=="string"?u.label.trim():u.label,"data-label":u.dataLabel??Ln(u.label).trim(),role:"option","data-selected":k==="combobox"?u.value===d:void 0,className:Pe(Lt.option,{"ant-select-item-option-active ant-select-item-option-selected":H})},v.createElement(po,null,c&&v.createElement(Ft,null),v.createElement(fo,{reservedSpace:P},v.createElement(Jt,null,u.label),u.description&&v.createElement(uo,{cssConfig:i},v.createElement(Jt,null,u.description)))),(A=u.actions)!=null&&A.length?v.createElement(ta,{gap:"dependent",className:Lt.optionActions,wrap:"nowrap"},(re=u.actions)==null?void 0:re.map(({key:ue,icon:M,onClick:K},G)=>v.createElement(gn,{key:ue??G,icon:M,className:Lt.optionAction,onClick:U=>{U.stopPropagation(),K()}}))):null)}const f=n.useCallback((y,g)=>{const H=g&&String(g).trim().toLocaleLowerCase();if(!H||!l)return null;const u=l.find(P=>String(P.value).toLocaleLowerCase()===H.toLocaleLowerCase()),C=String(g).trim();return C&&!u?s({label:`${y("select.useCustomPrefix")}${C}${y("select.useCustomPostfix")}`,value:C,highlightAsActive:!0}):null},[l,s]);return v.createElement(Vn,{...p,ref:t,mode:e.mode,cssConfig:i,value:d,renderCustomOption:f},o||(l==null?void 0:l.map(s)),a&&v.createElement(ut,{key:"loading-more-option",disabled:!0},v.createElement(Ot,{onLoad:m})))}),Vn=n.forwardRef(({allowNonUniqueValues:e,autoClearSearchValue:t=!0,autoFocus:o=!1,children:a,className:r,closeOnParentScroll:l,cssConfig:i,defaultValue:d,disabled:p=!1,dropdownClassName:k,dropdownMaxHeight:m,filterOption:c,getPopupContainer:s,loading:f=!1,loadingError:y,mode:g,notFoundContent:H,onChange:u,onDropdownVisibleChange:C,onSearch:P,onClear:j,open:A,optionFilterProp:re="label",optionLabelProp:ue="label",placement:M="bottomLeft",readOnly:K,renderDropdown:G,renderFooter:U,renderHeader:Q,showArrow:$=!0,showSearch:le=!1,testAttributes:w,usePortal:E,validationStatus:q="default",value:Z,virtual:X=!1,renderCustomOption:he,...ye},Me)=>{aa();const Y=va(i,so,at),_=na(),{t:h}=bn(),[R,J]=n.useState(()=>pn(d,e,g)),F=n.useMemo(()=>pn(Z,e,g),[Z]),I=F!==void 0?F:R,ee=g==="multiple"||g==="tags",[be,B]=n.useState(!!A),z=n.useRef(null),ae=n.useCallback(S=>{var W;(W=S==null?void 0:S.target)!=null&&W.closest(".dropdown-custom")||l&&(z!=null&&z.current)&&B(!1)},[l,z]),[se,de]=n.useState(""),Se=S=>{t||S!==""?(de(S),P==null||P(S)):P==null||P(se)},ve=()=>{de(""),j==null||j()},we=S=>{le&&!t&&S.code==="Backspace"&&se.length===1&&ve()},oe=()=>{t&&de("")},xe=n.useCallback((S,W)=>{let te=S;e&&Array.isArray(te)&&(Array.isArray(I)&&I.length<te.length?te=mo(I,S):te=vo(I,S)),J(te),t&&de(""),u==null||u(te,W)},[u,I,e,t]);n.useEffect(()=>{if(!l)return;const S=Dt(z==null?void 0:z.current);if(S instanceof Element)return S.addEventListener("scroll",ae),S.addEventListener("wheel",ae),()=>{S.removeEventListener("wheel",ae),S.removeEventListener("scroll",ae)}},[l,A,z,ae]);const Ne=n.useCallback(S=>{const W=w!=null&&w["data-testid"]?`${w==null?void 0:w["data-testid"]}-select-dropdown`:"select-dropdown",te=w!=null&&w["kl-id"]?`${w==null?void 0:w["kl-id"]}-select-dropdown`:"select-dropdown";return v.createElement(io,{cssConfig:i,"data-testid":W,"kl-id":te,isMultiSelect:ee,t:h},f?v.createElement(hn,{centered:!0,testId:"select-loader",klId:"loader"}):v.createElement(v.Fragment,null,Q&&v.createElement(v.Fragment,null,Q(),v.createElement(en,{mode:"light"})),G?G(S):S,U&&v.createElement(v.Fragment,null,v.createElement(en,{mode:"light"}),U())))},[U,Q,f,i,ee,G,w]),Te=n.useRef(null),Ve=n.useCallback(S=>{if(S&&Te.current){const W=Array.isArray(I);if(!I||W&&!I.length)Te.current.scrollTo(0);else if(W){const te=[...I].sort((De,Ke)=>Ke-De).pop();Te.current.scrollTo(te??0)}}if(C==null||C(S),l){B(S);return}},[l,C,I]),Ae=y&&v.createElement(_t,{cssConfig:i},y),Ce=n.useCallback((S,W)=>{if(c&&typeof c=="function")return c(S,W);const te=S.trim().toLowerCase(),De=String((W==null?void 0:W.label)??(W==null?void 0:W.children)??"").toLowerCase(),Ke=String((W==null?void 0:W.value)??"").toLowerCase();return De.includes(te)||Ke.includes(te)},[c]);return v.createElement(ao,{ref:Me},v.createElement(oo,{ref:z},v.createElement(Eo,{ref:Te,allowClear:ee,"aria-disabled":p,autoClearSearchValue:t,autoFocus:o,className:Pe(r,{"kl6-select-readonly":K}),clearIcon:v.createElement(yo,null),cssConfig:i,"data-validationstatus":q,"data-value":I,defaultActiveFirstOption:g==="combobox"?!0:void 0,disabled:p||K,dropdownAlign:{offset:[0,M!=null&&M.includes("top")?-8:8]},dropdownClassName:Pe("dropdown-custom",k,Y,{"dropdown-loading":f}),dropdownRender:Ne,filterOption:g==="combobox"?Ce:c,getPopupContainer:s??_.getPopupContainer??(S=>E??_.usePortal?document.body:S.parentElement),listHeight:m??256,loading:f,maxTagPlaceholder:Io,menuItemSelectedIcon:null,mode:g,notFoundContent:Ae||H||v.createElement(go,null),onBlurCapture:oe,onChange:xe,onDropdownVisibleChange:Ve,onSearch:Se,onClear:ve,onKeyDown:we,open:l?be:A,optionFilterProp:re,optionLabelProp:g==="combobox"?void 0:ue,placement:M,prefixCls:"ant-select",searchValue:se,showArrow:le||$,showSearch:le,inputIcon:v.createElement(ho,null),tagRender:S=>v.createElement(yn,{...S,disabled:p,readOnly:K,size:"small"}),transitionName:"ant-slide-up",validationStatus:q,value:I,virtual:X,...ye,...w},y?null:v.createElement(v.Fragment,null,g==="combobox"&&he?he(h,I):null,a))))});Vn.displayName="SelectView";at.displayName="Select";at.Option=ut;at.OptGroup=gt;try{at.displayName="Select",at.__docgenInfo={description:"",displayName:"Select",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/select/Select.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},renderFooter:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Footer renderer",name:"renderFooter",required:!1,tags:{},type:{name:"(() => Element)"}},renderHeader:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Header renderer",name:"renderHeader",required:!1,tags:{},type:{name:"(() => Element)"}},renderDropdown:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Entire dropdown renderer. This prop is directly passing to Antd Select",name:"renderDropdown",required:!1,tags:{},type:{name:"((menu: ReactElement<any, string | JSXElementConstructor<any>>) => ReactElement<any, string | JSXElementConstructor<any>>)"}},id:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"id",required:!1,tags:{},type:{name:"string"}},mode:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Set mode of Select",name:"mode",required:!1,tags:{},type:{name:"enum",raw:'"combobox" | "multiple" | "tags"',value:[{value:'"combobox"'},{value:'"multiple"'},{value:'"tags"'}]}},allowClear:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Show clear button",name:"allowClear",required:!1,tags:{},type:{name:"boolean"}},autoClearSearchValue:{defaultValue:{value:"true"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Whether the current search will be cleared on selecting an item. Only applies when mode is set to multiple or tags",name:"autoClearSearchValue",required:!1,tags:{},type:{name:"boolean"}},autoFocus:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Get focus by default",name:"autoFocus",required:!1,tags:{},type:{name:"boolean"}},defaultValue:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Initial selected option",name:"defaultValue",required:!1,tags:{},type:{name:"LabelValue | LabelValue[]"}},disabled:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Whether disabled select",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},readOnly:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Is readonly",name:"readOnly",required:!1,tags:{},type:{name:"boolean"}},validationStatus:{defaultValue:{value:"default"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Validation status",name:"validationStatus",required:!1,tags:{},type:{name:"enum",raw:'"default" | "error" | "success"',value:[{value:'"default"'},{value:'"error"'},{value:'"success"'}]}},dropdownClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"The class name of dropdown menu",name:"dropdownClassName",required:!1,tags:{},type:{name:"string"}},dropdownMaxHeight:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"dropdownMaxHeight",required:!1,tags:{},type:{name:"number"}},filterOption:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:`If true, filter options by input, if function,
filter options against it. The function will receive two arguments,
inputValue and option, if the function returns true, the option will be included in the filtered set;
Otherwise, it will be excluded. By default filtered with label and inputValue.`,name:"filterOption",required:!1,tags:{},type:{name:"boolean | ((input: string, option: OptionProp) => boolean)"}},filterSort:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Sort function for search options sorting, see Array.sort's compareFunction",name:"filterSort",required:!1,tags:{},type:{name:"((optionA: OptionProp, optionB: OptionProp) => number)"}},getPopupContainer:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Parent Node which the selector should be rendered to",name:"getPopupContainer",required:!1,tags:{},type:{name:"((node: HTMLElement) => HTMLElement)"}},closeOnParentScroll:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"If set to true, the select container will close when the parent scrollable element is scrolled",name:"closeOnParentScroll",required:!1,tags:{},type:{name:"boolean"}},loading:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Indicate loading state",name:"loading",required:!1,tags:{},type:{name:"boolean"}},loadingError:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Loading error content showing in the dropdown. Overrides notFoundContent, options and notFoundContent props",name:"loadingError",required:!1,tags:{},type:{name:"string | ReactElement<any, string | JSXElementConstructor<any>>"}},maxTagCount:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Max tag count to show. responsive will cost render performance",name:"maxTagCount",required:!1,tags:{},type:{name:'number | "responsive"'}},maxTagPlaceholder:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Placeholder for not showing tags",name:"maxTagPlaceholder",required:!1,tags:{},type:{name:"ReactNode | ((omittedValues: DisplayValueType[]) => ReactNode)"}},maxTagTextLength:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Max tag text length to show",name:"maxTagTextLength",required:!1,tags:{},type:{name:"number"}},notFoundContent:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Specify content to show when no result matches",name:"notFoundContent",required:!1,tags:{},type:{name:"ReactNode"}},open:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Controlled open state of dropdown",name:"open",required:!1,tags:{},type:{name:"boolean"}},optionFilterProp:{defaultValue:{value:"label"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Which prop value of option will be used for filter if filterOption is true. If options is set, it should be set to label",name:"optionFilterProp",required:!1,tags:{},type:{name:"string"}},optionLabelProp:{defaultValue:{value:"label"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Which prop value of option will render as content of select",name:"optionLabelProp",required:!1,tags:{},type:{name:"string"}},options:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Select options. Will get better perf than jsx definition",name:"options",required:!1,tags:{},type:{name:"OptionType[]"}},placeholder:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Placeholder of select",name:"placeholder",required:!1,tags:{},type:{name:"ReactNode"}},placement:{defaultValue:{value:"bottomLeft"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"The position where the selection box pops up",name:"placement",required:!1,tags:{},type:{name:"enum",raw:'"topLeft" | "topRight" | "bottomLeft" | "bottomRight"',value:[{value:'"topLeft"'},{value:'"topRight"'},{value:'"bottomLeft"'},{value:'"bottomRight"'}]}},searchValue:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:'The current input "search" text',name:"searchValue",required:!1,tags:{},type:{name:"string"}},showArrow:{defaultValue:{value:"true"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Whether to show the drop-down arrow",name:"showArrow",required:!1,tags:{},type:{name:"boolean"}},showSearch:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Whether select is searchable",name:"showSearch",required:!1,tags:{},type:{name:"boolean"}},tokenSeparators:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:'Separator used to tokenize, only applies when mode="tags"',name:"tokenSeparators",required:!1,tags:{},type:{name:"string[]"}},allowNonUniqueValues:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:`Allowed add non unique values in tag mode. In this mode the original value lies in title field.
Value of any element have LabeledValue type even if you give it a set of rings
['aa', 'aa'] => [{label: 'aa', value: {uniqueId}, {label: 'aa', value: {uniqueId2}}]`,name:"allowNonUniqueValues",required:!1,tags:{},type:{name:"boolean"}},value:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Current selected option (considered as a immutable array)",name:"value",required:!1,tags:{},type:{name:"LabelValue | LabelValue[]"}},virtual:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Disable virtual scroll when set to false",name:"virtual",required:!1,tags:{},type:{name:"boolean"}},hasMore:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Show spinner at the end of options",name:"hasMore",required:!1,tags:{},type:{name:"boolean"}},onLoadMore:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:`Called when the user scrolls to the end of options. Using with *hasMore* prop
Note: Does not work if the *virtual* prop is false
Note 2: Trigger the function only once. Make sure it properly cached with useCallback`,name:"onLoadMore",required:!1,tags:{},type:{name:"(() => void)"}},onBlur:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when blur",name:"onBlur",required:!1,tags:{},type:{name:"FocusEventHandler"}},onChange:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when select an option or input value change",name:"onChange",required:!1,tags:{},type:{name:"((value: any, option: OptionProp | OptionProp[]) => void)"}},onClear:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when clear",name:"onClear",required:!1,tags:{},type:{name:"(() => void)"}},onDeselect:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:`Called when an option is deselected, param is the selected option's value.
Only called for multiple or tags, effective in multiple or tags mode only`,name:"onDeselect",required:!1,tags:{},type:{name:"((value: SelectValue, option: OptionProp | OptionProp[]) => void)"}},onDropdownVisibleChange:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when dropdown opens",name:"onDropdownVisibleChange",required:!1,tags:{},type:{name:"((open: boolean) => void)"}},onFocus:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when focused",name:"onFocus",required:!1,tags:{},type:{name:"FocusEventHandler"}},onInputKeyDown:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when key is pressed",name:"onInputKeyDown",required:!1,tags:{},type:{name:"(() => void)"}},onMouseEnter:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when mouse enter",name:"onMouseEnter",required:!1,tags:{},type:{name:"(() => void)"}},onMouseLeave:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when mouse leaves",name:"onMouseLeave",required:!1,tags:{},type:{name:"(() => void)"}},onPopupScroll:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when dropdown scrolls",name:"onPopupScroll",required:!1,tags:{},type:{name:"(() => void)"}},onSearch:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Callback function that is fired when input changed",name:"onSearch",required:!1,tags:{},type:{name:"((value: string) => void)"}},onSelect:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Called when an option is selected, the params are option's value (or key) and option instance",name:"onSelect",required:!1,tags:{},type:{name:"((value: SelectValue, option: OptionProp | OptionProp[]) => void)"}},labelInValue:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Whether to embed label in value, turn the format of value from string to { value: string, label: ReactNode }",name:"labelInValue",required:!1,tags:{},type:{name:"boolean"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Custom class name",name:"className",required:!1,tags:{},type:{name:"string"}},style:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"",name:"style",required:!1,tags:{},type:{name:"CSSProperties"}},tagRender:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Customize tag render, only applies when mode is set to multiple or tags",name:"tagRender",required:!1,tags:{},type:{name:"((props: CustomTagProps) => ReactElement<any, string | JSXElementConstructor<any>>)"}},dropdownStyle:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"The style of dropdown menu",name:"dropdownStyle",required:!1,tags:{},type:{name:"CSSProperties"}},usePortal:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"Shorthand getPopupContainer={() => document.body}",name:"usePortal",required:!1,tags:{},type:{name:"boolean"}},renderCustomOption:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/select/types.ts",name:"TypeLiteral"}],description:"used for combobox custom option",name:"renderCustomOption",required:!1,tags:{},type:{name:"((t: (key: string) => string, value: string) => ReactNode)"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{ho as C,go as E,Ft as M,at as S,jo as a,yo as b,Io as m,ro as s};
