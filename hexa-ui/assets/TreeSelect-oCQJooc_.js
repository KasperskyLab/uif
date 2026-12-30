import{W as On}from"./WithGlobalStyles-8jCKP6tF.js";import{be as Rn,g as Ne,k as B,aS as kt,r as n,q as pt,t as Ue,j as qe,s as me,aa as _n,_ as ae,aZ as Vn,bc as Ln,aR as Kn,w as Ft,bb as nn,aU as an,v as $n,b4 as Ut,ai as Fn,aj as An,ac as rn,al as Hn,H as Wn,h as jn,R as ot}from"./iframe-CQjx8IA3.js";import{s as zn,m as Bn,a as Un,C as Gn,E as Yn,b as qn}from"./Select-B13SIuN5.js";import{T as Xn}from"./Tag-DYsScH5h.js";import{a as Jn}from"./Tree-Dm6eZujc.js";import{u as Dt}from"./useMergedState-CgUORPOz.js";import{K as S}from"./KeyCode-c5NdJp32.js";import{T as Qn}from"./index-Dyhh9AHL.js";import{p as At}from"./pickAttrs-DnAQBe_Y.js";import{F as Zn}from"./isEqual-Dep5ODJr.js";import{o as on}from"./omit-DXgDXInf.js";import{L as ea}from"./List-Cw-5Mw6l.js";import{a as ta,c as na,b as _t,r as aa}from"./Tree-Cyb8Ctq9.js";import{a as ra,S as oa,d as ia}from"./index-Da6aHEGu.js";import{g as la}from"./iconUtil-DoPJgtlw.js";import{t as ua}from"./ArrowDownSolid-EjdtelV5.js";function Gt(e,t){var r=e.key,a;return"value"in e&&(a=e.value),r??(a!==void 0?a:"rc-index-key-".concat(t))}function ln(e,t){var r=e||{},a=r.label,i=r.value,o=r.options;return{label:a||(t?"children":"label"),value:i||"value",options:o||"options"}}function ca(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=t.fieldNames,a=t.childrenAsData,i=[],o=ln(r,!1),l=o.label,u=o.value,c=o.options;function v(s,f){s.forEach(function(d){var h=d[l];if(f||!(c in d)){var x=d[u];i.push({key:Gt(d,i.length),groupOption:f,data:d,label:h,value:x})}else{var g=h;g===void 0&&a&&(g=d.label),i.push({key:Gt(d,i.length),group:!0,data:d,label:g}),v(d[c],!0)}})}return v(e,!1),i}function Vt(e){var t=B({},e);return"props"in t||Object.defineProperty(t,"props",{get:function(){return kt(!1,"Return type is option instead of Option instance. Please read value directly instead of reading from `props`."),t}}),t}function sa(e,t){if(!t||!t.length)return null;var r=!1;function a(o,l){var u=Rn(l),c=u[0],v=u.slice(1);if(!c)return[o];var s=o.split(c);return r=r||s.length>1,s.reduce(function(f,d){return[].concat(Ne(f),Ne(a(d,v)))},[]).filter(function(f){return f})}var i=a(e,t);return r?i:null}var da=["prefixCls","disabled","visible","children","popupElement","containerWidth","animation","transitionName","dropdownStyle","dropdownClassName","direction","placement","dropdownMatchSelectWidth","dropdownRender","dropdownAlign","getPopupContainer","empty","getTriggerDOMNode","onPopupVisibleChange","onPopupMouseEnter"],fa=function(t){var r=t===!0?0:1;return{bottomLeft:{points:["tl","bl"],offset:[0,4],overflow:{adjustX:r,adjustY:1}},bottomRight:{points:["tr","br"],offset:[0,4],overflow:{adjustX:r,adjustY:1}},topLeft:{points:["bl","tl"],offset:[0,-4],overflow:{adjustX:r,adjustY:1}},topRight:{points:["br","tr"],offset:[0,-4],overflow:{adjustX:r,adjustY:1}}}},va=function(t,r){var a=t.prefixCls;t.disabled;var i=t.visible,o=t.children,l=t.popupElement,u=t.containerWidth,c=t.animation,v=t.transitionName,s=t.dropdownStyle,f=t.dropdownClassName,d=t.direction,h=d===void 0?"ltr":d,x=t.placement,g=t.dropdownMatchSelectWidth,$=t.dropdownRender,w=t.dropdownAlign,m=t.getPopupContainer,L=t.empty,K=t.getTriggerDOMNode,W=t.onPopupVisibleChange,ue=t.onPopupMouseEnter,U=pt(t,da),R="".concat(a,"-dropdown"),Z=l;$&&(Z=$(l));var J=n.useMemo(function(){return fa(g)},[g]),ee=c?"".concat(R,"-").concat(c):v,Q=n.useRef(null);n.useImperativeHandle(r,function(){return{getPopupElement:function(){return Q.current}}});var F=B({minWidth:u},s);return typeof g=="number"?F.width=g:g&&(F.width=u),n.createElement(Qn,Ue({},U,{showAction:W?["click"]:[],hideAction:W?["click"]:[],popupPlacement:x||(h==="rtl"?"bottomRight":"bottomLeft"),builtinPlacements:J,prefixCls:R,popupTransitionName:ee,popup:n.createElement("div",{ref:Q,onMouseEnter:ue},Z),popupAlign:w,popupVisible:i,getPopupContainer:m,popupClassName:qe(f,me({},"".concat(R,"-empty"),L)),popupStyle:F,getTriggerDOMNode:K,onPopupVisibleChange:W}),o)},un=n.forwardRef(va);un.displayName="SelectTrigger";var Mt=function(t){var r=t.className,a=t.customizeIcon,i=t.customizeIconProps,o=t.onMouseDown,l=t.onClick,u=t.children,c;return typeof a=="function"?c=a(i):c=a,n.createElement("span",{className:r,onMouseDown:function(s){s.preventDefault(),o&&o(s)},style:{userSelect:"none",WebkitUserSelect:"none"},unselectable:"on",onClick:l,"aria-hidden":!0},c!==void 0?c:n.createElement("span",{className:qe(r.split(/\s+/).map(function(v){return"".concat(v,"-icon")}))},u))},pa=function(t,r){var a,i,o=t.prefixCls,l=t.id,u=t.inputElement,c=t.disabled,v=t.tabIndex,s=t.autoFocus,f=t.autoComplete,d=t.editable,h=t.activeDescendantId,x=t.value,g=t.maxLength,$=t.onKeyDown,w=t.onMouseDown,m=t.onChange,L=t.onPaste,K=t.onCompositionStart,W=t.onCompositionEnd,ue=t.open,U=t.attrs,R=u||n.createElement("input",null),Z=R,J=Z.ref,ee=Z.props,Q=ee.onKeyDown,F=ee.onChange,re=ee.onMouseDown,I=ee.onCompositionStart,E=ee.onCompositionEnd,N=ee.style;return R=n.cloneElement(R,B(B(B({type:"search"},ee),{},{id:l,ref:_n(r,J),disabled:c,tabIndex:v,autoComplete:f||"off",autoFocus:s,className:qe("".concat(o,"-selection-search-input"),(a=R)===null||a===void 0||(i=a.props)===null||i===void 0?void 0:i.className),role:"combobox","aria-expanded":ue,"aria-haspopup":"listbox","aria-owns":"".concat(l,"_list"),"aria-autocomplete":"list","aria-controls":"".concat(l,"_list"),"aria-activedescendant":h},U),{},{value:d?x:"",maxLength:g,readOnly:!d,unselectable:d?null:"on",style:B(B({},N),{},{opacity:d?null:0}),onKeyDown:function(G){$(G),Q&&Q(G)},onMouseDown:function(G){w(G),re&&re(G)},onChange:function(G){m(G),F&&F(G)},onCompositionStart:function(G){K(G),I&&I(G)},onCompositionEnd:function(G){W(G),E&&E(G)},onPaste:L})),R},Ht=n.forwardRef(pa);Ht.displayName="Input";function cn(e){return Array.isArray(e)?e:e!==void 0?[e]:[]}var ma=typeof window<"u"&&window.document&&window.document.documentElement,ha=ma;function ga(e,t){ha?n.useLayoutEffect(e,t):n.useEffect(e,t)}var Yt=function(t){t.preventDefault(),t.stopPropagation()},ba=function(t){var r=t.id,a=t.prefixCls,i=t.values,o=t.open,l=t.searchValue,u=t.inputRef,c=t.placeholder,v=t.disabled,s=t.mode,f=t.showSearch,d=t.autoFocus,h=t.autoComplete,x=t.activeDescendantId,g=t.tabIndex,$=t.removeIcon,w=t.maxTagCount,m=t.maxTagTextLength,L=t.maxTagPlaceholder,K=L===void 0?function(q){return"+ ".concat(q.length," ...")}:L,W=t.tagRender,ue=t.onToggleOpen,U=t.onRemove,R=t.onInputChange,Z=t.onInputPaste,J=t.onInputKeyDown,ee=t.onInputMouseDown,Q=t.onInputCompositionStart,F=t.onInputCompositionEnd,re=n.useRef(null),I=n.useState(0),E=ae(I,2),N=E[0],H=E[1],G=n.useState(!1),ce=ae(G,2),se=ce[0],A=ce[1],p="".concat(a,"-selection"),T=o||s==="tags"?l:"",Y=s==="tags"||f&&(o||se);ga(function(){H(re.current.scrollWidth)},[T]);function k(q,oe,be,ye,ge){return n.createElement("span",{className:qe("".concat(p,"-item"),me({},"".concat(p,"-item-disabled"),be)),title:typeof q=="string"||typeof q=="number"?q.toString():void 0},n.createElement("span",{className:"".concat(p,"-item-content")},oe),ye&&n.createElement(Mt,{className:"".concat(p,"-item-remove"),onMouseDown:Yt,onClick:ge,customizeIcon:$},"×"))}function _(q,oe,be,ye,ge){var Re=function(M){Yt(M),ue(!o)};return n.createElement("span",{onMouseDown:Re},W({label:oe,value:q,disabled:be,closable:ye,onClose:ge}))}function te(q){var oe=q.disabled,be=q.label,ye=q.value,ge=!v&&!oe,Re=be;if(typeof m=="number"&&(typeof be=="string"||typeof be=="number")){var ie=String(Re);ie.length>m&&(Re="".concat(ie.slice(0,m),"..."))}var M=function(De){De&&De.stopPropagation(),U(q)};return typeof W=="function"?_(ye,Re,oe,ge,M):k(be,Re,oe,ge,M)}function de(q){var oe=typeof K=="function"?K(q):K;return k(oe,oe,!1)}var Te=n.createElement("div",{className:"".concat(p,"-search"),style:{width:N},onFocus:function(){A(!0)},onBlur:function(){A(!1)}},n.createElement(Ht,{ref:u,open:o,prefixCls:a,id:r,inputElement:null,disabled:v,autoFocus:d,autoComplete:h,editable:Y,activeDescendantId:x,value:T,onKeyDown:J,onMouseDown:ee,onChange:R,onPaste:Z,onCompositionStart:Q,onCompositionEnd:F,tabIndex:g,attrs:At(t,!0)}),n.createElement("span",{ref:re,className:"".concat(p,"-search-mirror"),"aria-hidden":!0},T," ")),Ie=n.createElement(Zn,{prefixCls:"".concat(p,"-overflow"),data:i,renderItem:te,renderRest:de,suffix:Te,itemKey:"key",maxCount:w});return n.createElement(n.Fragment,null,Ie,!i.length&&!T&&n.createElement("span",{className:"".concat(p,"-placeholder")},c))},ya=function(t){var r=t.inputElement,a=t.prefixCls,i=t.id,o=t.inputRef,l=t.disabled,u=t.autoFocus,c=t.autoComplete,v=t.activeDescendantId,s=t.mode,f=t.open,d=t.values,h=t.placeholder,x=t.tabIndex,g=t.showSearch,$=t.searchValue,w=t.activeValue,m=t.maxLength,L=t.onInputKeyDown,K=t.onInputMouseDown,W=t.onInputChange,ue=t.onInputPaste,U=t.onInputCompositionStart,R=t.onInputCompositionEnd,Z=n.useState(!1),J=ae(Z,2),ee=J[0],Q=J[1],F=s==="combobox",re=F||g,I=d[0],E=$||"";F&&w&&!ee&&(E=w),n.useEffect(function(){F&&Q(!1)},[F,w]);var N=s!=="combobox"&&!f&&!g?!1:!!E,H=I&&(typeof I.label=="string"||typeof I.label=="number")?I.label.toString():void 0,G=function(){if(I)return null;var se=N?{visibility:"hidden"}:void 0;return n.createElement("span",{className:"".concat(a,"-selection-placeholder"),style:se},h)};return n.createElement(n.Fragment,null,n.createElement("span",{className:"".concat(a,"-selection-search")},n.createElement(Ht,{ref:o,prefixCls:a,id:i,open:f,inputElement:r,disabled:l,autoFocus:u,autoComplete:c,editable:re,activeDescendantId:v,value:E,onKeyDown:L,onMouseDown:K,onChange:function(se){Q(!0),W(se)},onPaste:ue,onCompositionStart:U,onCompositionEnd:R,tabIndex:x,attrs:At(t,!0),maxLength:F?m:void 0})),!F&&I&&!N&&n.createElement("span",{className:"".concat(a,"-selection-item"),title:H},I.label),G())};function sn(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:250,t=n.useRef(null),r=n.useRef(null);n.useEffect(function(){return function(){window.clearTimeout(r.current)}},[]);function a(i){(i||t.current===null)&&(t.current=i),window.clearTimeout(r.current),r.current=window.setTimeout(function(){t.current=null},e)}return[function(){return t.current},a]}function Ca(e){return![S.ESC,S.SHIFT,S.BACKSPACE,S.TAB,S.WIN_KEY,S.ALT,S.META,S.WIN_KEY_RIGHT,S.CTRL,S.SEMICOLON,S.EQUALS,S.CAPS_LOCK,S.CONTEXT_MENU,S.F1,S.F2,S.F3,S.F4,S.F5,S.F6,S.F7,S.F8,S.F9,S.F10,S.F11,S.F12].includes(e)}var wa=function(t,r){var a=n.useRef(null),i=n.useRef(!1),o=t.prefixCls,l=t.open,u=t.mode,c=t.showSearch,v=t.tokenWithEnter,s=t.onSearch,f=t.onSearchSubmit,d=t.onToggleOpen,h=t.onInputKeyDown,x=t.domRef;n.useImperativeHandle(r,function(){return{focus:function(){a.current.focus()},blur:function(){a.current.blur()}}});var g=sn(0),$=ae(g,2),w=$[0],m=$[1],L=function(E){var N=E.which;(N===S.UP||N===S.DOWN)&&E.preventDefault(),h&&h(E),N===S.ENTER&&u==="tags"&&!i.current&&!l&&(f==null||f(E.target.value)),Ca(N)&&d(!0)},K=function(){m(!0)},W=n.useRef(null),ue=function(E){s(E,!0,i.current)!==!1&&d(!0)},U=function(){i.current=!0},R=function(E){i.current=!1,u!=="combobox"&&ue(E.target.value)},Z=function(E){var N=E.target.value;if(v&&W.current&&/[\r\n]/.test(W.current)){var H=W.current.replace(/[\r\n]+$/,"").replace(/\r\n/g," ").replace(/[\r\n]/g," ");N=N.replace(H,W.current)}W.current=null,ue(N)},J=function(E){var N=E.clipboardData,H=N.getData("text");W.current=H},ee=function(E){var N=E.target;if(N!==a.current){var H=document.body.style.msTouchAction!==void 0;H?setTimeout(function(){a.current.focus()}):a.current.focus()}},Q=function(E){var N=w();E.target!==a.current&&!N&&E.preventDefault(),(u!=="combobox"&&(!c||!N)||!l)&&(l&&s("",!0,!1),d())},F={inputRef:a,onInputKeyDown:L,onInputMouseDown:K,onInputChange:Z,onInputPaste:J,onInputCompositionStart:U,onInputCompositionEnd:R},re=u==="multiple"||u==="tags"?n.createElement(ba,Ue({},t,F)):n.createElement(ya,Ue({},t,F));return n.createElement("div",{ref:x,className:"".concat(o,"-selector"),onClick:ee,onMouseDown:Q},re)},dn=n.forwardRef(wa);dn.displayName="Selector";function Sa(e,t,r){var a=n.useRef(null);a.current={open:t,triggerOpen:r},n.useEffect(function(){function i(o){var l=o.target;l.shadowRoot&&o.composed&&(l=o.composedPath()[0]||l),a.current.open&&e().filter(function(u){return u}).every(function(u){return!u.contains(l)&&u!==l})&&a.current.triggerOpen(!1)}return window.addEventListener("mousedown",i),function(){return window.removeEventListener("mousedown",i)}},[])}function xa(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:10,t=n.useState(!1),r=ae(t,2),a=r[0],i=r[1],o=n.useRef(null),l=function(){window.clearTimeout(o.current)};n.useEffect(function(){return l},[]);var u=function(v,s){l(),o.current=window.setTimeout(function(){i(v),s&&s()},e)};return[a,u,l]}var fn=n.createContext(null);function vn(){return n.useContext(fn)}var Ia=["id","prefixCls","className","showSearch","tagRender","direction","omitDomProps","displayValues","onDisplayValuesChange","emptyOptions","notFoundContent","onClear","mode","disabled","loading","getInputElement","getRawInputElement","open","defaultOpen","onDropdownVisibleChange","activeValue","onActiveValueChange","activeDescendantId","searchValue","onSearch","onSearchSplit","tokenSeparators","allowClear","showArrow","inputIcon","clearIcon","OptionList","animation","transitionName","dropdownStyle","dropdownClassName","dropdownMatchSelectWidth","dropdownRender","dropdownAlign","placement","getPopupContainer","showAction","onFocus","onBlur","onKeyUp","onKeyDown","onMouseDown"],Ea=["value","onChange","removeIcon","placeholder","autoFocus","maxTagCount","maxTagTextLength","maxTagPlaceholder","choiceTransitionName","onInputKeyDown","onPopupScroll","tabIndex"];function Lt(e){return e==="tags"||e==="multiple"}var pn=n.forwardRef(function(e,t){var r,a,i=e.id,o=e.prefixCls,l=e.className,u=e.showSearch,c=e.tagRender,v=e.direction,s=e.omitDomProps,f=e.displayValues,d=e.onDisplayValuesChange,h=e.emptyOptions,x=e.notFoundContent,g=x===void 0?"Not Found":x,$=e.onClear,w=e.mode,m=e.disabled,L=e.loading,K=e.getInputElement,W=e.getRawInputElement,ue=e.open,U=e.defaultOpen,R=e.onDropdownVisibleChange,Z=e.activeValue,J=e.onActiveValueChange,ee=e.activeDescendantId,Q=e.searchValue,F=e.onSearch,re=e.onSearchSplit,I=e.tokenSeparators,E=e.allowClear,N=e.showArrow,H=e.inputIcon,G=e.clearIcon,ce=e.OptionList,se=e.animation,A=e.transitionName,p=e.dropdownStyle,T=e.dropdownClassName,Y=e.dropdownMatchSelectWidth,k=e.dropdownRender,_=e.dropdownAlign,te=e.placement,de=e.getPopupContainer,Te=e.showAction,Ie=Te===void 0?[]:Te,q=e.onFocus,oe=e.onBlur,be=e.onKeyUp,ye=e.onKeyDown,ge=e.onMouseDown,Re=pt(e,Ia),ie=Lt(w),M=(u!==void 0?u:ie)||w==="combobox",ne=B({},Re);Ea.forEach(function(O){delete ne[O]}),s==null||s.forEach(function(O){delete ne[O]});var De=n.useState(!1),Ke=ae(De,2),he=Ke[0],fe=Ke[1];n.useEffect(function(){fe(Vn())},[]);var Me=n.useRef(null),xe=n.useRef(null),Ce=n.useRef(null),Pe=n.useRef(null),$e=n.useRef(null),Ge=xa(),it=ae(Ge,3),Xe=it[0],tt=it[1],lt=it[2];n.useImperativeHandle(t,function(){var O,D;return{focus:(O=Pe.current)===null||O===void 0?void 0:O.focus,blur:(D=Pe.current)===null||D===void 0?void 0:D.blur,scrollTo:function(He){var ke;return(ke=$e.current)===null||ke===void 0?void 0:ke.scrollTo(He)}}});var We=n.useMemo(function(){var O;if(w!=="combobox")return Q;var D=(O=f[0])===null||O===void 0?void 0:O.value;return typeof D=="string"||typeof D=="number"?String(D):""},[Q,w,f]),ut=w==="combobox"&&typeof K=="function"&&K()||null,Je=typeof W=="function"&&W(),bt=Ln(xe,Je==null||(r=Je.props)===null||r===void 0?void 0:r.ref),yt=Dt(void 0,{defaultValue:U,value:ue}),ct=ae(yt,2),Fe=ct[0],rt=ct[1],we=Fe,Ct=!g&&h;(m||Ct&&we&&w==="combobox")&&(we=!1);var Qe=Ct?!1:we,Oe=n.useCallback(function(O){var D=O!==void 0?O:!we;we!==D&&!m&&(rt(D),R==null||R(D))},[m,we,rt,R]),C=n.useMemo(function(){return(I||[]).some(function(O){return[`
`,`\r
`].includes(O)})},[I]),y=function(D,Le,He){var ke=!0,Be=D;J==null||J(null);var et=He?null:sa(D,I);return w!=="combobox"&&et&&(Be="",re==null||re(et),Oe(!1),ke=!1),F&&We!==Be&&F(Be,{source:Le?"typing":"effect"}),ke},b=function(D){!D||!D.trim()||F(D,{source:"submit"})};n.useEffect(function(){!we&&!ie&&w!=="combobox"&&y("",!1,!1)},[we]),n.useEffect(function(){Fe&&m&&rt(!1),m&&tt(!1)},[m]);var V=sn(),ve=ae(V,2),le=ve[0],Ye=ve[1],je=function(D){var Le=le(),He=D.which;if(He===S.ENTER&&(w!=="combobox"&&D.preventDefault(),we||Oe(!0)),Ye(!!We),He===S.BACKSPACE&&!Le&&ie&&!We&&f.length){for(var ke=Ne(f),Be=null,et=ke.length-1;et>=0;et-=1){var It=ke[et];if(!It.disabled){ke.splice(et,1),Be=It;break}}Be&&d(ke,{type:"remove",values:[Be]})}for(var ft=arguments.length,wt=new Array(ft>1?ft-1:0),vt=1;vt<ft;vt++)wt[vt-1]=arguments[vt];if(we&&$e.current){var Bt;(Bt=$e.current).onKeyDown.apply(Bt,[D].concat(wt))}ye==null||ye.apply(void 0,[D].concat(wt))},Ve=function(D){for(var Le=arguments.length,He=new Array(Le>1?Le-1:0),ke=1;ke<Le;ke++)He[ke-1]=arguments[ke];if(we&&$e.current){var Be;(Be=$e.current).onKeyUp.apply(Be,[D].concat(He))}be==null||be.apply(void 0,[D].concat(He))},nt=function(D){var Le=f.filter(function(He){return He!==D});d(Le,{type:"remove",values:[D]})},mt=n.useRef(!1),j=function(){tt(!0),m||(q&&!mt.current&&q.apply(void 0,arguments),Ie.includes("focus")&&Oe(!0)),mt.current=!0},z=function(){tt(!1,function(){mt.current=!1,Oe(!1)}),!m&&(We&&(w==="tags"?F(We,{source:"submit"}):w==="multiple"&&F("",{source:"blur"})),oe&&oe.apply(void 0,arguments))},P=[];n.useEffect(function(){return function(){P.forEach(function(O){return clearTimeout(O)}),P.splice(0,P.length)}},[]);var X=function(D){var Le,He=D.target,ke=(Le=Ce.current)===null||Le===void 0?void 0:Le.getPopupElement();if(ke&&ke.contains(He)){var Be=setTimeout(function(){var wt=P.indexOf(Be);if(wt!==-1&&P.splice(wt,1),lt(),!he&&!ke.contains(document.activeElement)){var vt;(vt=Pe.current)===null||vt===void 0||vt.focus()}});P.push(Be)}for(var et=arguments.length,It=new Array(et>1?et-1:0),ft=1;ft<et;ft++)It[ft-1]=arguments[ft];ge==null||ge.apply(void 0,[D].concat(It))},Ae=n.useState(null),Ee=ae(Ae,2),pe=Ee[0],Se=Ee[1],_e=n.useState({}),st=ae(_e,2),xt=st[1];function ht(){xt({})}Kn(function(){if(Qe){var O,D=Math.ceil((O=Me.current)===null||O===void 0?void 0:O.offsetWidth);pe!==D&&!Number.isNaN(D)&&Se(D)}},[Qe]);var at;Je&&(at=function(D){Oe(D)}),Sa(function(){var O;return[Me.current,(O=Ce.current)===null||O===void 0?void 0:O.getPopupElement()]},Qe,Oe);var dt=n.useMemo(function(){return B(B({},e),{},{notFoundContent:g,open:we,triggerOpen:Qe,id:i,showSearch:M,multiple:ie,toggleOpen:Oe})},[e,g,Qe,we,i,M,ie,Oe]),gt=N!==void 0?N:L||!ie&&w!=="combobox",ze;gt&&(ze=n.createElement(Mt,{className:qe("".concat(o,"-arrow"),me({},"".concat(o,"-arrow-loading"),L)),customizeIcon:H,customizeIconProps:{loading:L,searchValue:We,open:we,focused:Xe,showSearch:M}}));var Ze,Tn=function(){$==null||$(),d([],{type:"clear",values:f}),y("",!1,!1)};!m&&E&&(f.length||We)&&(Ze=n.createElement(Mt,{className:"".concat(o,"-clear"),onMouseDown:Tn,customizeIcon:G},"×"));var Mn=n.createElement(ce,{ref:$e}),Pn=qe(o,l,(a={},me(a,"".concat(o,"-focused"),Xe),me(a,"".concat(o,"-multiple"),ie),me(a,"".concat(o,"-single"),!ie),me(a,"".concat(o,"-allow-clear"),E),me(a,"".concat(o,"-show-arrow"),gt),me(a,"".concat(o,"-disabled"),m),me(a,"".concat(o,"-loading"),L),me(a,"".concat(o,"-open"),we),me(a,"".concat(o,"-customize-input"),ut),me(a,"".concat(o,"-show-search"),M),a)),zt=n.createElement(un,{ref:Ce,disabled:m,prefixCls:o,visible:Qe,popupElement:Mn,containerWidth:pe,animation:se,transitionName:A,dropdownStyle:p,dropdownClassName:T,direction:v,dropdownMatchSelectWidth:Y,dropdownRender:k,dropdownAlign:_,placement:te,getPopupContainer:de,empty:h,getTriggerDOMNode:function(){return xe.current},onPopupVisibleChange:at,onPopupMouseEnter:ht},Je?n.cloneElement(Je,{ref:bt}):n.createElement(dn,Ue({},e,{domRef:xe,prefixCls:o,inputElement:ut,ref:Pe,id:i,showSearch:M,mode:w,activeDescendantId:ee,tagRender:c,values:f,open:we,onToggleOpen:Oe,activeValue:Z,searchValue:We,onSearch:y,onSearchSubmit:b,onRemove:nt,tokenWithEnter:C}))),Ot;return Je?Ot=zt:Ot=n.createElement("div",Ue({className:Pn},ne,{ref:Me,onMouseDown:X,onKeyDown:je,onKeyUp:Ve,onFocus:j,onBlur:z}),Xe&&!we&&n.createElement("span",{style:{width:0,height:0,display:"flex",overflow:"hidden",opacity:0},"aria-live":"polite"},"".concat(f.map(function(O){var D=O.label,Le=O.value;return["number","string"].includes(Ft(D))?D:Le}).join(", "))),zt,ze,Ze),n.createElement(fn.Provider,{value:dt},Ot)});function ka(){return/(mac\sos|macintosh)/i.test(navigator.appVersion)}var mn=n.createContext(null),Da=["disabled","title","children","style","className"];function qt(e){return typeof e=="string"||typeof e=="number"}var Na=function(t,r){var a=vn(),i=a.prefixCls,o=a.id,l=a.open,u=a.multiple,c=a.searchValue,v=a.toggleOpen,s=a.notFoundContent,f=a.onPopupScroll,d=n.useContext(mn),h=d.flattenOptions,x=d.onActiveValue,g=d.defaultActiveFirstOption,$=d.onSelect,w=d.menuItemSelectedIcon,m=d.rawValues,L=d.fieldNames,K=d.virtual,W=d.listHeight,ue=d.listItemHeight,U="".concat(i,"-item"),R=nn(function(){return h},[l,h],function(A,p){return p[0]&&A[1]!==p[1]}),Z=n.useRef(null),J=function(p){p.preventDefault()},ee=function(p){Z.current&&Z.current.scrollTo(p)},Q=function(p){for(var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,Y=R.length,k=0;k<Y;k+=1){var _=(p+k*T+Y)%Y,te=R[_],de=te.group,Te=te.data;if(!de&&!Te.disabled)return _}return-1},F=n.useState(function(){return Q(0)}),re=ae(F,2),I=re[0],E=re[1],N=function(p){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;E(p);var Y={source:T?"keyboard":"mouse"},k=R[p];if(!k){x(null,-1,Y);return}x(k.value,p,Y)};n.useEffect(function(){N(g!==!1?Q(0):-1)},[R.length,c]),n.useEffect(function(){var A=setTimeout(function(){if(!u&&l&&m.size===1){var T=Array.from(m)[0],Y=R.findIndex(function(k){var _=k.data;return _.value===T});Y!==-1&&(N(Y),ee(Y))}});if(l){var p;(p=Z.current)===null||p===void 0||p.scrollTo(void 0)}return function(){return clearTimeout(A)}},[l,c]);var H=function(p){p!==void 0&&$(p,{selected:!m.has(p)}),u||v(!1)};if(n.useImperativeHandle(r,function(){return{onKeyDown:function(p){var T=p.which,Y=p.ctrlKey;switch(T){case S.N:case S.P:case S.UP:case S.DOWN:{var k=0;if(T===S.UP?k=-1:T===S.DOWN?k=1:ka()&&Y&&(T===S.N?k=1:T===S.P&&(k=-1)),k!==0){var _=Q(I+k,k);ee(_),N(_,!0)}break}case S.ENTER:{var te=R[I];te&&!te.data.disabled?H(te.value):H(void 0),l&&p.preventDefault();break}case S.ESC:v(!1),l&&p.stopPropagation()}},onKeyUp:function(){},scrollTo:function(p){ee(p)}}}),R.length===0)return n.createElement("div",{role:"listbox",id:"".concat(o,"_list"),className:"".concat(U,"-empty"),onMouseDown:J},s);var G=Object.keys(L).map(function(A){return L[A]}),ce=function(p){return p.label},se=function(p){var T=R[p];if(!T)return null;var Y=T.data||{},k=Y.value,_=T.group,te=At(Y,!0),de=ce(T);return T?n.createElement("div",Ue({"aria-label":typeof de=="string"&&!_?de:null},te,{key:p,role:_?"presentation":"option",id:"".concat(o,"_list_").concat(p),"aria-selected":m.has(k)}),k):null};return n.createElement(n.Fragment,null,n.createElement("div",{role:"listbox",id:"".concat(o,"_list"),style:{height:0,width:0,overflow:"hidden"}},se(I-1),se(I),se(I+1)),n.createElement(ea,{itemKey:"key",ref:Z,data:R,height:W,itemHeight:ue,fullHeight:!1,onMouseDown:J,onScroll:f,virtual:K},function(A,p){var T,Y=A.group,k=A.groupOption,_=A.data,te=A.label,de=A.value,Te=_.key;if(Y){var Ie,q=(Ie=_.title)!==null&&Ie!==void 0?Ie:qt(te)&&te;return n.createElement("div",{className:qe(U,"".concat(U,"-group")),title:q},te!==void 0?te:Te)}var oe=_.disabled,be=_.title;_.children;var ye=_.style,ge=_.className,Re=pt(_,Da),ie=on(Re,G),M=m.has(de),ne="".concat(U,"-option"),De=qe(U,ne,ge,(T={},me(T,"".concat(ne,"-grouped"),k),me(T,"".concat(ne,"-active"),I===p&&!oe),me(T,"".concat(ne,"-disabled"),oe),me(T,"".concat(ne,"-selected"),M),T)),Ke=ce(A),he=!w||typeof w=="function"||M,fe=typeof Ke=="number"?Ke:Ke||de,Me=qt(fe)?fe.toString():void 0;return be!==void 0&&(Me=be),n.createElement("div",Ue({},ie,{"aria-selected":M,className:De,title:Me,onMouseMove:function(){I===p||oe||N(p)},onClick:function(){oe||H(de)},style:ye}),n.createElement("div",{className:"".concat(ne,"-content")},fe),n.isValidElement(w)||M,he&&n.createElement(Mt,{className:"".concat(U,"-option-state"),customizeIcon:w,customizeIconProps:{isSelected:M}},M?"✓":null))}))},hn=n.forwardRef(Na);hn.displayName="OptionList";var gn=function(){return null};gn.isSelectOption=!0;var bn=function(){return null};bn.isSelectOptGroup=!0;var Ta=["children","value"],Ma=["children"];function Pa(e){var t=e.key,r=e.props,a=r.children,i=r.value,o=pt(r,Ta);return B({key:t,value:i!==void 0?i:t,children:a},o)}function yn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return an(e).map(function(r,a){if(!n.isValidElement(r)||!r.type)return null;var i=r.type.isSelectOptGroup,o=r.key,l=r.props,u=l.children,c=pt(l,Ma);return t||!i?Pa(r):B(B({key:"__RC_SELECT_GRP__".concat(o===null?a:o,"__"),label:o},c),{},{options:yn(u)})}).filter(function(r){return r})}function Oa(e,t,r){return n.useMemo(function(){var a=e,i=!e;i&&(a=yn(t));var o=new Map,l=new Map;function u(c){for(var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,s=0;s<c.length;s+=1){var f=c[s];!f[r.options]||v?(o.set(f[r.value],f),l.set(f[r.label],f)):u(f[r.options],!0)}}return u(a),{options:a,valueOptions:o,labelOptions:l}},[e,t,r])}var Xt=0,Ra=$n();function _a(){var e;return Ra?(e=Xt,Xt+=1):e="TEST_OR_SSR",e}function Cn(e){var t=n.useState(),r=ae(t,2),a=r[0],i=r[1];return n.useEffect(function(){i("rc_select_".concat(_a()))},[]),e||a}function Jt(e){var t=n.useRef();t.current=e;var r=n.useCallback(function(){return t.current.apply(t,arguments)},[]);return r}function Rt(e,t){return cn(e).join("").toUpperCase().includes(t)}const Va=function(e,t,r,a,i){return n.useMemo(function(){if(!r||a===!1)return e;var o=t.options,l=t.label,u=t.value,c=[],v=typeof a=="function",s=r.toUpperCase(),f=v?a:function(h,x){return i?Rt(x[i],s):x[o]?Rt(x[l!=="children"?l:"label"],s):Rt(x[u],s)},d=v?function(h){return Vt(h)}:function(h){return h};return e.forEach(function(h){if(h[o]){var x=f(r,d(h));if(x)c.push(h);else{var g=h[o].filter(function($){return f(r,d($))});g.length&&c.push(B(B({},h),{},me({},o,g)))}return}f(r,d(h))&&c.push(h)}),c},[e,a,i,r,t])},La=function(e,t){var r=n.useRef({values:new Map,options:new Map}),a=n.useMemo(function(){var o=r.current,l=o.values,u=o.options,c=e.map(function(f){if(f.label===void 0){var d;return B(B({},f),{},{label:(d=l.get(f.value))===null||d===void 0?void 0:d.label})}return f}),v=new Map,s=new Map;return c.forEach(function(f){v.set(f.value,f),s.set(f.value,t.get(f.value)||u.get(f.value))}),r.current.values=v,r.current.options=s,c},[e,t]),i=n.useCallback(function(o){return t.get(o)||r.current.options.get(o)},[t]);return[a,i]};var Ka=["id","mode","prefixCls","backfill","fieldNames","inputValue","searchValue","onSearch","autoClearSearchValue","onSelect","onDeselect","dropdownMatchSelectWidth","filterOption","filterSort","optionFilterProp","optionLabelProp","options","children","defaultActiveFirstOption","menuItemSelectedIcon","virtual","listHeight","listItemHeight","value","defaultValue","labelInValue","onChange"],$a=["inputValue"];function Fa(e){return!e||Ft(e)!=="object"}var Aa=n.forwardRef(function(e,t){var r=e.id,a=e.mode,i=e.prefixCls,o=i===void 0?"rc-select":i,l=e.backfill,u=e.fieldNames,c=e.inputValue,v=e.searchValue,s=e.onSearch,f=e.autoClearSearchValue,d=f===void 0?!0:f,h=e.onSelect,x=e.onDeselect,g=e.dropdownMatchSelectWidth,$=g===void 0?!0:g,w=e.filterOption,m=e.filterSort,L=e.optionFilterProp,K=e.optionLabelProp,W=e.options,ue=e.children,U=e.defaultActiveFirstOption,R=e.menuItemSelectedIcon,Z=e.virtual,J=e.listHeight,ee=J===void 0?200:J,Q=e.listItemHeight,F=Q===void 0?20:Q,re=e.value,I=e.defaultValue,E=e.labelInValue,N=e.onChange,H=pt(e,Ka),G=Cn(r),ce=Lt(a),se=!!(!W&&ue),A=n.useMemo(function(){return w===void 0&&a==="combobox"?!1:w},[w,a]),p=n.useMemo(function(){return ln(u,se)},[JSON.stringify(u),se]),T=Dt("",{value:v!==void 0?v:c,postState:function(y){return y||""}}),Y=ae(T,2),k=Y[0],_=Y[1],te=Oa(W,ue,p),de=te.valueOptions,Te=te.labelOptions,Ie=te.options,q=n.useCallback(function(C){var y=cn(C);return y.map(function(b){var V,ve,le,Ye;if(Fa(b))V=b;else{var je;le=b.key,ve=b.label,V=(je=b.value)!==null&&je!==void 0?je:le}var Ve=de.get(V);if(Ve){var nt;ve===void 0&&(ve=Ve==null?void 0:Ve[K||p.label]),le===void 0&&(le=(nt=Ve==null?void 0:Ve.key)!==null&&nt!==void 0?nt:V),Ye=Ve==null?void 0:Ve.disabled}return{label:ve,value:V,key:le,disabled:Ye}})},[p,K,de]),oe=Dt(I,{value:re}),be=ae(oe,2),ye=be[0],ge=be[1],Re=n.useMemo(function(){var C,y=q(ye);return a==="combobox"&&!(!((C=y[0])===null||C===void 0)&&C.value)?[]:y},[ye,q,a]),ie=La(Re,de),M=ae(ie,2),ne=M[0],De=M[1],Ke=n.useMemo(function(){if(!a&&ne.length===1){var C=ne[0];if(C.value===null&&(C.label===null||C.label===void 0))return[]}return ne.map(function(y){var b;return B(B({},y),{},{label:(b=y.label)!==null&&b!==void 0?b:y.value})})},[a,ne]),he=n.useMemo(function(){return new Set(ne.map(function(C){return C.value}))},[ne]);n.useEffect(function(){if(a==="combobox"){var C,y=(C=ne[0])===null||C===void 0?void 0:C.value;y!=null&&_(String(y))}},[ne]);var fe=Jt(function(C,y){var b,V=y??C;return b={},me(b,p.value,C),me(b,p.label,V),b}),Me=n.useMemo(function(){if(a!=="tags")return Ie;var C=Ne(Ie),y=function(V){return de.has(V)};return Ne(ne).sort(function(b,V){return b.value<V.value?-1:1}).forEach(function(b){var V=b.value;y(V)||C.push(fe(V,b.label))}),C},[fe,Ie,de,ne,a]),xe=Va(Me,p,k,A,L),Ce=n.useMemo(function(){return a!=="tags"||!k||xe.some(function(C){return C[L||"value"]===k})?xe:[fe(k)].concat(Ne(xe))},[fe,L,a,xe,k]),Pe=n.useMemo(function(){return m?Ne(Ce).sort(function(C,y){return m(C,y)}):Ce},[Ce,m]),$e=n.useMemo(function(){return ca(Pe,{fieldNames:p,childrenAsData:se})},[Pe,p,se]),Ge=function(y){var b=q(y);if(ge(b),N&&(b.length!==ne.length||b.some(function(le,Ye){var je;return((je=ne[Ye])===null||je===void 0?void 0:je.value)!==(le==null?void 0:le.value)}))){var V=E?b:b.map(function(le){return le.value}),ve=b.map(function(le){return Vt(De(le.value))});N(ce?V:V[0],ce?ve:ve[0])}},it=n.useState(null),Xe=ae(it,2),tt=Xe[0],lt=Xe[1],We=n.useState(0),ut=ae(We,2),Je=ut[0],bt=ut[1],yt=U!==void 0?U:a!=="combobox",ct=n.useCallback(function(C,y){var b=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},V=b.source,ve=V===void 0?"keyboard":V;bt(y),l&&a==="combobox"&&C!==null&&ve==="keyboard"&&lt(String(C))},[l,a]),Fe=function(y,b){var V=function(){var P,X=De(y);return[E?{label:X==null?void 0:X[p.label],value:y,key:(P=X==null?void 0:X.key)!==null&&P!==void 0?P:y}:y,Vt(X)]};if(b&&h){var ve=V(),le=ae(ve,2),Ye=le[0],je=le[1];h(Ye,je)}else if(!b&&x){var Ve=V(),nt=ae(Ve,2),mt=nt[0],j=nt[1];x(mt,j)}},rt=Jt(function(C,y){var b,V=ce?y.selected:!0;V?b=ce?[].concat(Ne(ne),[C]):[C]:b=ne.filter(function(ve){return ve.value!==C}),Ge(b),Fe(C,V),a==="combobox"?lt(""):(!Lt||d)&&(_(""),lt(""))}),we=function(y,b){Ge(y),(b.type==="remove"||b.type==="clear")&&b.values.forEach(function(V){Fe(V.value,!1)})},Ct=function(y,b){if(_(y),lt(null),b.source==="submit"){var V=(y||"").trim();if(V){var ve=Array.from(new Set([].concat(Ne(he),[V])));Ge(ve),Fe(V,!0),_("")}return}b.source!=="blur"&&(a==="combobox"&&Ge(y),s==null||s(y))},Qe=function(y){var b=y;a!=="tags"&&(b=y.map(function(ve){var le=Te.get(ve);return le==null?void 0:le.value}).filter(function(ve){return ve!==void 0}));var V=Array.from(new Set([].concat(Ne(he),Ne(b))));Ge(V),V.forEach(function(ve){Fe(ve,!0)})},Oe=n.useMemo(function(){var C=Z!==!1&&$!==!1;return B(B({},te),{},{flattenOptions:$e,onActiveValue:ct,defaultActiveFirstOption:yt,onSelect:rt,menuItemSelectedIcon:R,rawValues:he,fieldNames:p,virtual:C,listHeight:ee,listItemHeight:F,childrenAsData:se})},[te,$e,ct,yt,rt,R,he,p,Z,$,ee,F,se]);return n.createElement(mn.Provider,{value:Oe},n.createElement(pn,Ue({},H,{id:G,prefixCls:o,ref:t,omitDomProps:$a,mode:a,displayValues:Ke,onDisplayValuesChange:we,searchValue:k,onSearch:Ct,onSearchSplit:Qe,dropdownMatchSelectWidth:$,OptionList:hn,emptyOptions:!$e.length,activeValue:tt,activeDescendantId:"".concat(G,"_list_").concat(Je)})))}),wn=Aa;wn.Option=gn;wn.OptGroup=bn;var Sn=n.createContext(null),xn=n.createContext(null);function Ha(e){return Array.isArray(e)?e:e!==void 0?[e]:[]}function Wa(e){var t=e||{},r=t.label,a=t.value,i=t.children,o=a||"value";return{_title:r?[r]:["title","label"],value:o,key:o,children:i||"children"}}function Kt(e){return!e||e.disabled||e.disableCheckbox||e.checkable===!1}function ja(e,t){var r=[];function a(i){i.forEach(function(o){r.push(o[t.value]);var l=o[t.children];l&&a(l)})}return a(e),r}function Qt(e){return e==null}var za={width:0,height:0,display:"flex",overflow:"hidden",opacity:0,border:0,padding:0,margin:0},Ba=function(t,r){var a=vn(),i=a.prefixCls,o=a.multiple,l=a.searchValue,u=a.toggleOpen,c=a.open,v=a.notFoundContent,s=n.useContext(xn),f=s.virtual,d=s.listHeight,h=s.listItemHeight,x=s.treeData,g=s.fieldNames,$=s.onSelect,w=s.dropdownMatchSelectWidth,m=n.useContext(Sn),L=m.checkable,K=m.checkedKeys,W=m.halfCheckedKeys,ue=m.treeExpandedKeys,U=m.treeDefaultExpandAll,R=m.treeDefaultExpandedKeys,Z=m.onTreeExpand,J=m.treeIcon,ee=m.showTreeIcon,Q=m.switcherIcon,F=m.treeLine,re=m.treeNodeFilterProp,I=m.loadData,E=m.treeLoadedKeys,N=m.treeMotion,H=m.onTreeLoad,G=m.keyEntities,ce=n.useRef(),se=nn(function(){return x},[c,x],function(he,fe){return fe[0]&&he[1]!==fe[1]}),A=n.useMemo(function(){return L?{checked:K,halfChecked:W}:null},[L,K,W]);n.useEffect(function(){if(c&&!o&&K.length){var he;(he=ce.current)===null||he===void 0||he.scrollTo({key:K[0]})}},[c]);var p=String(l).toLowerCase(),T=function(fe){return p?String(fe[re]).toLowerCase().includes(p):!1},Y=n.useState(R),k=ae(Y,2),_=k[0],te=k[1],de=n.useState(null),Te=ae(de,2),Ie=Te[0],q=Te[1],oe=n.useMemo(function(){return ue?Ne(ue):l?Ie:_},[_,Ie,ue,l]);n.useEffect(function(){l&&q(ja(x,g))},[l]);var be=function(fe){te(fe),q(fe),Z&&Z(fe)},ye=function(fe){fe.preventDefault()},ge=function(fe,Me){var xe=Me.node;L&&Kt(xe)||($(xe.key,{selected:!K.includes(xe.key)}),o||u(!1))},Re=n.useState(null),ie=ae(Re,2),M=ie[0],ne=ie[1],De=G[M];if(n.useImperativeHandle(r,function(){var he;return{scrollTo:(he=ce.current)===null||he===void 0?void 0:he.scrollTo,onKeyDown:function(Me){var xe,Ce=Me.which;switch(Ce){case S.UP:case S.DOWN:case S.LEFT:case S.RIGHT:(xe=ce.current)===null||xe===void 0||xe.onKeyDown(Me);break;case S.ENTER:{if(De){var Pe=(De==null?void 0:De.node)||{},$e=Pe.selectable,Ge=Pe.value;$e!==!1&&ge(null,{node:{key:M},selected:!K.includes(Ge)})}break}case S.ESC:u(!1)}},onKeyUp:function(){}}}),se.length===0)return n.createElement("div",{role:"listbox",className:"".concat(i,"-empty"),onMouseDown:ye},v);var Ke={fieldNames:g};return E&&(Ke.loadedKeys=E),oe&&(Ke.expandedKeys=oe),n.createElement("div",{onMouseDown:ye},De&&c&&n.createElement("span",{style:za,"aria-live":"assertive"},De.node.value),n.createElement(ta,Ue({ref:ce,focusable:!1,prefixCls:"".concat(i,"-tree"),treeData:se,height:d,itemHeight:h,virtual:f!==!1&&w!==!1,multiple:o,icon:J,showIcon:ee,switcherIcon:Q,showLine:F,loadData:l?null:I,motion:N,activeKey:M,checkable:L,checkStrictly:!0,checkedKeys:A,selectedKeys:L?[]:K,defaultExpandAll:U},Ke,{onActiveChange:ne,onSelect:ge,onCheck:ge,onExpand:be,onLoad:H,filterTreeNode:T})))},In=n.forwardRef(Ba);In.displayName="OptionList";var Wt=function(){return null},En="SHOW_ALL",jt="SHOW_PARENT",Pt="SHOW_CHILD";function Zt(e,t,r,a){var i=new Set(e);return t===Pt?e.filter(function(o){var l=r[o];return!(l&&l.children&&l.children.some(function(u){var c=u.node;return i.has(c[a.value])})&&l.children.every(function(u){var c=u.node;return Kt(c)||i.has(c[a.value])}))}):t===jt?e.filter(function(o){var l=r[o],u=l?l.parent:null;return!(u&&!Kt(u.node)&&i.has(u.key))}):e}var Ua=["children","value"];function kn(e){return an(e).map(function(t){if(!n.isValidElement(t)||!t.type)return null;var r=t.key,a=t.props,i=a.children,o=a.value,l=pt(a,Ua),u=B({key:r,value:o},l),c=kn(i);return c.length&&(u.children=c),u}).filter(function(t){return t})}function $t(e){if(!e)return e;var t=B({},e);return"props"in t||Object.defineProperty(t,"props",{get:function(){return kt(!1,"New `rc-tree-select` not support return node instance as argument anymore. Please consider to remove `props` access."),t}}),t}function Ga(e,t,r,a,i,o){var l=null,u=null;function c(){function v(s){var f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"0",d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return s.map(function(h,x){var g="".concat(f,"-").concat(x),$=h[o.value],w=r.includes($),m=v(h[o.children]||[],g,w),L=n.createElement(Wt,h,m.map(function(W){return W.node}));if(t===$&&(l=L),w){var K={pos:g,node:L,children:m};return d||u.push(K),K}return null}).filter(function(h){return h})}u||(u=[],v(a),u.sort(function(s,f){var d=s.node.props.value,h=f.node.props.value,x=r.indexOf(d),g=r.indexOf(h);return x-g}))}Object.defineProperty(e,"triggerNode",{get:function(){return kt(!1,"`triggerNode` is deprecated. Please consider decoupling data with node."),c(),l}}),Object.defineProperty(e,"allCheckedNodes",{get:function(){return kt(!1,"`allCheckedNodes` is deprecated. Please consider decoupling data with node."),c(),i?u:u.map(function(s){var f=s.node;return f})}})}function Ya(e,t){var r=t.id,a=t.pId,i=t.rootPId,o={},l=[],u=e.map(function(c){var v=B({},c),s=v[r];return o[s]=v,v.key=v.key||s,v});return u.forEach(function(c){var v=c[a],s=o[v];s&&(s.children=s.children||[],s.children.push(c)),(v===i||!s&&i===null)&&l.push(c)}),l}function qa(e,t,r){return n.useMemo(function(){return e?r?Ya(e,B({id:"id",pId:"pId",rootPId:null},r!==!0?r:{})):e:kn(t)},[t,r,e])}const Xa=function(e){var t=n.useRef({valueLabels:new Map});return n.useMemo(function(){var r=t.current.valueLabels,a=new Map,i=e.map(function(o){var l,u=o.value,c=(l=o.label)!==null&&l!==void 0?l:r.get(u);return a.set(u,c),B(B({},o),{},{label:c})});return t.current.valueLabels=a,[i]},[e])};function en(e){var t=n.useRef();t.current=e;var r=n.useCallback(function(){return t.current.apply(t,arguments)},[]);return r}const Ja=function(e,t){return n.useMemo(function(){var r=na(e,{fieldNames:t,initWrapper:function(i){return B(B({},i),{},{valueEntities:new Map})},processEntity:function(i,o){var l=i.node[t.value];o.valueEntities.set(l,i)}});return r},[e,t])},Qa=function(e,t,r,a){return n.useMemo(function(){var i=e.map(function(c){var v=c.value;return v}),o=t.map(function(c){var v=c.value;return v}),l=i.filter(function(c){return!a[c]});if(r){var u=_t(i,!0,a);i=u.checkedKeys,o=u.halfCheckedKeys}return[Array.from(new Set([].concat(Ne(l),Ne(i)))),o]},[e,t,r,a])},Za=function(e,t,r){var a=r.treeNodeFilterProp,i=r.filterTreeNode,o=r.fieldNames,l=o.children;return n.useMemo(function(){if(!t||i===!1)return e;var u;if(typeof i=="function")u=i;else{var c=t.toUpperCase();u=function(f,d){var h=d[a];return String(h).toUpperCase().includes(c)}}function v(s){var f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return s.map(function(d){var h=d[l],x=f||u(t,$t(d)),g=v(h||[],x);return x||g.length?B(B({},d),{},me({},l,g)):null}).filter(function(d){return d})}return v(e)},[e,t,l,a,i])};var er=["id","prefixCls","value","defaultValue","onChange","onSelect","onDeselect","searchValue","inputValue","onSearch","autoClearSearchValue","filterTreeNode","treeNodeFilterProp","showCheckedStrategy","treeNodeLabelProp","multiple","treeCheckable","treeCheckStrictly","labelInValue","fieldNames","treeDataSimpleMode","treeData","children","loadData","treeLoadedKeys","onTreeLoad","treeDefaultExpandAll","treeExpandedKeys","treeDefaultExpandedKeys","onTreeExpand","virtual","listHeight","listItemHeight","onDropdownVisibleChange","dropdownMatchSelectWidth","treeLine","treeIcon","showTreeIcon","switcherIcon","treeMotion"];function tr(e){return!e||Ft(e)!=="object"}var nr=n.forwardRef(function(e,t){var r=e.id,a=e.prefixCls,i=a===void 0?"rc-tree-select":a,o=e.value,l=e.defaultValue,u=e.onChange,c=e.onSelect,v=e.onDeselect,s=e.searchValue,f=e.inputValue,d=e.onSearch,h=e.autoClearSearchValue,x=h===void 0?!0:h,g=e.filterTreeNode,$=e.treeNodeFilterProp,w=$===void 0?"value":$,m=e.showCheckedStrategy,L=m===void 0?Pt:m,K=e.treeNodeLabelProp,W=e.multiple,ue=e.treeCheckable,U=e.treeCheckStrictly,R=e.labelInValue,Z=e.fieldNames,J=e.treeDataSimpleMode,ee=e.treeData,Q=e.children,F=e.loadData,re=e.treeLoadedKeys,I=e.onTreeLoad,E=e.treeDefaultExpandAll,N=e.treeExpandedKeys,H=e.treeDefaultExpandedKeys,G=e.onTreeExpand,ce=e.virtual,se=e.listHeight,A=se===void 0?200:se,p=e.listItemHeight,T=p===void 0?20:p,Y=e.onDropdownVisibleChange,k=e.dropdownMatchSelectWidth,_=k===void 0?!0:k,te=e.treeLine,de=e.treeIcon,Te=e.showTreeIcon,Ie=e.switcherIcon,q=e.treeMotion,oe=pt(e,er),be=Cn(r),ye=ue&&!U,ge=ue||U,Re=U||R,ie=ge||W,M=n.useMemo(function(){return Wa(Z)},[JSON.stringify(Z)]),ne=Dt("",{value:s!==void 0?s:f,postState:function(z){return z||""}}),De=ae(ne,2),Ke=De[0],he=De[1],fe=function(z){he(z),d==null||d(z)},Me=qa(ee,Q,J),xe=Ja(Me,M),Ce=xe.keyEntities,Pe=xe.valueEntities,$e=n.useCallback(function(j){var z=[],P=[];return j.forEach(function(X){Pe.has(X)?P.push(X):z.push(X)}),{missingRawValues:z,existRawValues:P}},[Pe]),Ge=Za(Me,Ke,{fieldNames:M,treeNodeFilterProp:w,filterTreeNode:g}),it=n.useCallback(function(j){if(j){if(K)return j[K];for(var z=M._title,P=0;P<z.length;P+=1){var X=j[z[P]];if(X!==void 0)return X}}},[M,K]),Xe=n.useCallback(function(j){var z=Ha(j);return z.map(function(P){return tr(P)?{value:P}:P})},[]),tt=n.useCallback(function(j){var z=Xe(j);return z.map(function(P){var X=P.label,Ae=P.value,Ee=P.halfChecked,pe,Se=Pe.get(Ae);if(Se){var _e;X=(_e=X)!==null&&_e!==void 0?_e:it(Se.node),pe=Se.node.disabled}return{label:X,value:Ae,halfChecked:Ee,disabled:pe}})},[Pe,it,Xe]),lt=Dt(l,{value:o}),We=ae(lt,2),ut=We[0],Je=We[1],bt=n.useMemo(function(){return Xe(ut)},[Xe,ut]),yt=n.useMemo(function(){var j=[],z=[];return bt.forEach(function(P){P.halfChecked?z.push(P):j.push(P)}),[j,z]},[bt]),ct=ae(yt,2),Fe=ct[0],rt=ct[1],we=n.useMemo(function(){return Fe.map(function(j){return j.value})},[Fe]),Ct=Qa(Fe,rt,ye,Ce),Qe=ae(Ct,2),Oe=Qe[0],C=Qe[1],y=n.useMemo(function(){var j=Zt(Oe,L,Ce,M),z=j.map(function(Ee){var pe,Se,_e;return(pe=(Se=Ce[Ee])===null||Se===void 0||(_e=Se.node)===null||_e===void 0?void 0:_e[M.value])!==null&&pe!==void 0?pe:Ee}),P=z.map(function(Ee){var pe=Fe.find(function(Se){return Se.value===Ee});return{value:Ee,label:pe==null?void 0:pe.label}}),X=tt(P),Ae=X[0];return!ie&&Ae&&Qt(Ae.value)&&Qt(Ae.label)?[]:X.map(function(Ee){var pe;return B(B({},Ee),{},{label:(pe=Ee.label)!==null&&pe!==void 0?pe:Ee.value})})},[M,ie,Oe,Fe,tt,L,Ce]),b=Xa(y),V=ae(b,1),ve=V[0],le=en(function(j,z,P){var X=tt(j);if(Je(X),x&&he(""),u){var Ae=j;if(ye){var Ee=Zt(j,L,Ce,M);Ae=Ee.map(function(ze){var Ze=Pe.get(ze);return Ze?Ze.node[M.value]:ze})}var pe=z||{triggerValue:void 0,selected:void 0},Se=pe.triggerValue,_e=pe.selected,st=Ae;if(U){var xt=rt.filter(function(ze){return!Ae.includes(ze.value)});st=[].concat(Ne(st),Ne(xt))}var ht=tt(st),at={preValue:Fe,triggerValue:Se},dt=!0;(U||P==="selection"&&!_e)&&(dt=!1),Ga(at,Se,j,Me,dt,M),ge?at.checked=_e:at.selected=_e;var gt=Re?ht:ht.map(function(ze){return ze.value});u(ie?gt:gt[0],Re?null:ht.map(function(ze){return ze.label}),at)}}),Ye=n.useCallback(function(j,z){var P,X=z.selected,Ae=z.source,Ee=Ce[j],pe=Ee==null?void 0:Ee.node,Se=(P=pe==null?void 0:pe[M.value])!==null&&P!==void 0?P:j;if(!ie)le([Se],{selected:!0,triggerValue:Se},"option");else{var _e=X?[].concat(Ne(we),[Se]):Oe.filter(function(Ze){return Ze!==Se});if(ye){var st=$e(_e),xt=st.missingRawValues,ht=st.existRawValues,at=ht.map(function(Ze){return Pe.get(Ze).key}),dt;if(X){var gt=_t(at,!0,Ce);dt=gt.checkedKeys}else{var ze=_t(at,{halfCheckedKeys:C},Ce);dt=ze.checkedKeys}_e=[].concat(Ne(xt),Ne(dt.map(function(Ze){return Ce[Ze].node[M.value]})))}le(_e,{selected:X,triggerValue:Se},Ae||"option")}X||!ie?c==null||c(Se,$t(pe)):v==null||v(Se,$t(pe))},[$e,Pe,Ce,M,ie,we,le,ye,c,v,Oe,C]),je=n.useCallback(function(j){if(Y){var z={};Object.defineProperty(z,"documentClickClose",{get:function(){return kt(!1,"Second param of `onDropdownVisibleChange` has been removed."),!1}}),Y(j,z)}},[Y]),Ve=en(function(j,z){var P=j.map(function(X){return X.value});if(z.type==="clear"){le(P,{},"selection");return}z.values.length&&Ye(z.values[0].value,{selected:!1,source:"selection"})}),nt=n.useMemo(function(){return{virtual:ce,dropdownMatchSelectWidth:_,listHeight:A,listItemHeight:T,treeData:Ge,fieldNames:M,onSelect:Ye}},[ce,_,A,T,Ge,M,Ye]),mt=n.useMemo(function(){return{checkable:ge,loadData:F,treeLoadedKeys:re,onTreeLoad:I,checkedKeys:Oe,halfCheckedKeys:C,treeDefaultExpandAll:E,treeExpandedKeys:N,treeDefaultExpandedKeys:H,onTreeExpand:G,treeIcon:de,treeMotion:q,showTreeIcon:Te,switcherIcon:Ie,treeLine:te,treeNodeFilterProp:w,keyEntities:Ce}},[ge,F,re,I,Oe,C,E,N,H,G,de,q,Te,Ie,te,w,Ce]);return n.createElement(xn.Provider,{value:nt},n.createElement(Sn.Provider,{value:mt},n.createElement(pn,Ue({ref:t},oe,{id:be,prefixCls:i,mode:ie?"multiple":void 0,displayValues:ve,onDisplayValuesChange:Ve,searchValue:Ke,onSearch:fe,OptionList:In,emptyOptions:!Me.length,onDropdownVisibleChange:je,dropdownMatchSelectWidth:_}))))}),Nt=nr;Nt.TreeNode=Wt;Nt.SHOW_ALL=En;Nt.SHOW_PARENT=jt;Nt.SHOW_CHILD=Pt;var ar=function(e,t){var r={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&t.indexOf(a)<0&&(r[a]=e[a]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,a=Object.getOwnPropertySymbols(e);i<a.length;i++)t.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(e,a[i])&&(r[a[i]]=e[a[i]]);return r},rr=function(t,r){var a,i=t.prefixCls,o=t.size,l=t.bordered,u=l===void 0?!0:l,c=t.className,v=t.treeCheckable,s=t.multiple,f=t.listHeight,d=f===void 0?256:f,h=t.listItemHeight,x=h===void 0?26:h,g=t.notFoundContent,$=t.switcherIcon,w=t.treeLine,m=t.getPopupContainer,L=t.dropdownClassName,K=t.treeIcon,W=K===void 0?!1:K,ue=t.transitionName,U=t.choiceTransitionName,R=U===void 0?"":U,Z=ar(t,["prefixCls","size","bordered","className","treeCheckable","multiple","listHeight","listItemHeight","notFoundContent","switcherIcon","treeLine","getPopupContainer","dropdownClassName","treeIcon","transitionName","choiceTransitionName"]),J=n.useContext(ra),ee=J.getPopupContainer,Q=J.getPrefixCls,F=J.renderEmpty,re=J.direction,I=J.virtual,E=J.dropdownMatchSelectWidth,N=n.useContext(oa);ia(s!==!1||!v,"TreeSelect","`multiple` will always be `true` when `treeCheckable` is true");var H=Q("select",i),G=Q("select-tree",i),ce=Q("tree-select",i),se=qe(L,"".concat(ce,"-dropdown"),me({},"".concat(ce,"-dropdown-rtl"),re==="rtl")),A=!!(v||s),p=la(Ue(Ue({},Z),{multiple:A,prefixCls:H})),T=p.suffixIcon,Y=p.removeIcon,k=p.clearIcon,_;g!==void 0?_=g:_=F("Select");var te=on(Z,["suffixIcon","itemIcon","removeIcon","clearIcon","switcherIcon"]),de=o||N,Te=qe(!i&&ce,(a={},me(a,"".concat(H,"-lg"),de==="large"),me(a,"".concat(H,"-sm"),de==="small"),me(a,"".concat(H,"-rtl"),re==="rtl"),me(a,"".concat(H,"-borderless"),!u),a),c),Ie=Q();return n.createElement(Nt,Ue({virtual:I,dropdownMatchSelectWidth:E},te,{ref:r,prefixCls:H,className:Te,listHeight:d,listItemHeight:x,treeCheckable:v&&n.createElement("span",{className:"".concat(H,"-tree-checkbox-inner")}),treeLine:!!w,inputIcon:T,multiple:s,removeIcon:Y,clearIcon:k,switcherIcon:function(oe){return aa(G,$,w,oe)},showTreeIcon:W,notFoundContent:_,getPopupContainer:m||ee,treeMotion:null,dropdownClassName:se,choiceTransitionName:Ut(Ie,"",R),transitionName:Ut(Ie,"slide-up",ue)}))},or=n.forwardRef(rr),Tt=or;Tt.TreeNode=Wt;Tt.SHOW_ALL=En;Tt.SHOW_PARENT=jt;Tt.SHOW_CHILD=Pt;const Et=e=>`linear-gradient(to right, rgba(0, 0, 0, 0) 0%, ${e} 75%);`,St=Fn(An.BTR3),ir=rn`
  && {
    background: none;
    border: none;
    border-radius: 8px;

    &&.ant-tree-block-node {
      width: 100%;

      .hexa-ui-tree-node-title > span:first-child {
        flex: 1;
      }
    }

    &.ant-tree-show-line {
      .anticon-file {
        opacity: 0;
      }

      .ant-tree-switcher-noop {
        position: relative;

        &:before {
          content: '';
          display: block;
          position: absolute;
          height: 1px;
          top: 11px;
          left: -2px;
          right: 6px;
          border-bottom: 1px solid var(--level--bg--line--enabled);
        }
      }

      .ant-tree-indent-unit:last-of-type {
          &:after {
            content: '';
            position: absolute;
            display: block;
            width: 7px;
            height: 1px;
            top: 11px;
            left: 9px;
            bottom: 0;
            background-color: var(--level--bg--line--enabled);
          }
        }
    }

    &.ant-tree-focused {
      background: transparent;
    }

    .ant-tree-drop-indicator {
      display: none;
    }
    
    .ant-tree-list .ant-tree-node-content-wrapper .ant-tree-title {
      font-family: ${St.fontFamily};
      font-size: ${St.fontSize};
      line-height: ${St.lineHeight};
      font-weight: ${St.fontWeight};
      font-style: ${St.fontStyle};
      letter-spacing: ${St.letterSpacing};
      flex: 1;
      display: flex;
    }

    .ant-tree-list .ant-tree-node-content-wrapper:hover,
    .ant-tree-list .ant-tree-node-selected {
      background-color: transparent;
    }

    .ant-tree-node-content-wrapper {
      padding-left: 3px;
      cursor: ${e=>e.disableNodeBg?"default":"pointer"};
      flex: 1;
      display: flex;
    }

    .ant-tree-checkbox + .ant-tree-node-content-wrapper {
      padding: 0;
      cursor: pointer;
    }

    .ant-tree-draggable-icon,
    .ant-tree-switcher-icon {
      opacity: 1;
      color: var(--action_button--icon--ghost--enabled);
    }

    .ant-tree-switcher {
      width: 16px;
      padding-right: 2px;
      background: none;
    }

    .ant-tree-switcher-loading-icon {
      display: none;
    }

    .ant-tree-list {
      .ant-tree-treenode {
        width: 100%;
      }
    }

    .ant-tree-list-holder-inner .ant-tree-treenode {
      gap: 2px;
    }

    .ant-tree-treenode {
      position: relative;
      padding: 2px;
      border-radius: 8px;
      border: 2px solid transparent;
      background: none;
      
      &:has(.ant-tree-drop-indicator) {
        &:after {
          height: 4px;
          display: block;
          content: '';
          background-color: var(--focus--stroke);
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
        }

        &.drag-over-gap-top:after {
          bottom: unset;
          top: -2px;
        }
      }

      &:not(.ant-tree-treenode-selected):not(.ant-tree-treenode-checkbox-checked) {
        .ant-tree-title {
          color: var(--tree--text--enabled);
        }

        ${e=>e.interactive&&`
          &:hover {
            background-color: var(--submenu_item--bg--hover);
          }

          &:active {
            background-color: var(--submenu_item--bg--active);
          }
        `}

        &.ant-tree-treenode-active {
          border-color: var(--focus--stroke);
          background: none;

          .ant-tree-node-content-wrapper {
            background: transparent;
          }
        }

        &.ant-tree-treenode-disabled {
          background: none;

          .ant-tree-iconEle,
          .ant-tree-title {
            color: var(--tree--text--disabled);
          }
        }
      }

      &.ant-tree-treenode-selected,
      &.ant-tree-treenode-checkbox-checked {
        .ant-tree-title {
          color: var(--tree--text--enabled);
        }

        &:hover .ant-tree-title {
          color: ${e=>e.disableNodeBg?"var(--tree--text--enabled)":"var(--tree--text--hover)"};
        }

        &:active .ant-tree-title {
          color: ${e=>e.disableNodeBg?"var(--tree--text--enabled)":"var(--tree--text--active)"};
        }

        &.ant-tree-treenode-active {
          border-color: var(--focus--stroke);
          background-color: transparent;

          .ant-tree-title {
            color: var(--tree--text--enabled);
          }

          .ant-tree-node-content-wrapper {
            background: transparent;
          }
        }

        &.ant-tree-treenode-disabled {
          &, &:hover, &:active {
            background-color: transparent;

            .ant-tree-iconEle,
            .ant-tree-title {
              color: var(--tree--text--disabled);
            }
          }
        }
      }

      &.ant-tree-treenode-checkbox-checked {
        background-color: var(--submenu_item--bg--enabled);
        .ant-tree-title, .ant-tree-iconEle > svg {
          color: var(--tree--text--enabled);
        }

        ${e=>e.interactive&&`
          &:hover {
            background-color: var(--submenu_item--bg--hover);
            .ant-tree-title, .ant-tree-iconEle > svg {
              color: var(--tree--text--hover);
            }
          }

          &:active {
            background-color: var(--submenu_item--bg--active);
            .ant-tree-title, .ant-tree-iconEle > svg {
              color: var(--tree--text--active);
            }
          }
        `}
      }

      &.ant-tree-treenode-selected {
        background-color: var(--submenu_item--bg--enabled_selected);
        .ant-tree-title, .ant-tree-iconEle > svg {
          color: var(--submenu_item--text--enabled_selected);
        }

        &:hover {
          background-color: var(--submenu_item--bg--hover_selected);
          .ant-tree-title, .ant-tree-iconEle > svg {
            color: var(--submenu_item--text--hover_selected);
          }
        }

        &:active {
          background-color: var(--submenu_item--bg--active_selected);
          .ant-tree-title, .ant-tree-iconEle > svg {
            color: var(--submenu_item--text--active_selected);
          }
        }
      }

      .ant-tree-indent {

        .ant-tree-indent-unit {
          width: 18px;

          &:before {
            top: -8px;
            right: 9px;
            bottom: -7px;
            border-color: var(--level--bg--line--enabled);
          }
        }

        .ant-tree-indent-unit.ant-tree-indent-unit-end {
          width: 18px;

          &:before {
            position: absolute;
            display: block;
            content: '';
            top: -8px;
            right: 9px;
            bottom: -7px;
            border-color: var(--level--bg--line--enabled);
          }
        }

        
      }

      & .ant-tree-indent {
        &:has(.ant-tree-indent-unit-end.ant-tree-indent-unit-start) {
         .ant-tree-indent-unit-end:not(.ant-tree-indent-unit-start):not(:last-child) {
            &:before {
              opacity: 0;
            }
          }
        }
      }

      &.ant-tree-treenode-leaf-last .ant-tree-indent {
        .ant-tree-indent-unit:not(.ant-tree-indent-unit-end:last-of-type).ant-tree-indent-unit-end {
          &:before {
            opacity: 0;
          }
        }

        &:has(.ant-tree-indent-unit-end + .ant-tree-indent-unit:not(.ant-tree-indent-unit-end)) {
          .ant-tree-indent-unit-end {
            &:before {
              opacity: 1;
            }
          }
        }

        
        .ant-tree-indent-unit-start ~ .ant-tree-indent-unit-end {
          &:before {
            opacity: 1;
          }
        }

        .ant-tree-indent-unit:last-child.ant-tree-indent-unit-end,
        .ant-tree-indent-unit:last-child.ant-tree-indent-unit-start:not(:first-child) {
          &:before {
            bottom: 12px;
          }
        }
      }

      &.dragging {
        background-color: transparent !important;

        .ant-tree-title {
          color: var(--tree--text--enabled);
        }

        & > * {
          opacity: 0;
        }

        &:after {
          display: none;
        }
      }

      &:not(.ant-tree-treenode-draggable) .ant-tree-draggable-icon {
        opacity: 0.5;
      }

      &[draggable="true"] {
        .ant-tree-indent-unit {
          &:before {
            top: -10px;
            right: 6px;
          }

          &:last-of-type {
            &:after {
              left: 12px;
            }
          }
        }

        .ant-tree-indent-unit.ant-tree-indent-unit-end {
          &:before {
            right: 6px;
          }
        }
      }

      .ant-tree-switcher-icon {
        transform: rotate(0) translateY(-1px);
        transition: transform 0.25s ease-in-out;
      }

      &.ant-tree-treenode-switcher-close {
        .ant-tree-switcher {
          .ant-tree-switcher-icon {
            transform: rotate(-90deg) translate(1px, 0);
          }
        }
      }

      .ant-tree-switcher-leaf-line {
        &:before {
          bottom: -2px;
          right: 8px;
          top: -8px;
          border-color: var(--level--bg--line--enabled);
        }

        &:after {
          display: none;
        }
      }

      &.ant-tree-treenode-leaf-last {
        .ant-tree-switcher-leaf-line {
          &:before {
            top: -8px !important;
            height: 23px !important;
          }
        }
      }

      &.ant-tree-treenode-checkbox-indeterminate .kl-v6-checkbox-icon-normal,
      &:not(.ant-tree-treenode-checkbox-indeterminate)
        .kl-v6-checkbox-icon-indeterminate {
        display: none;
      }

      .ant-radio-group {
        transform: translateY(2px);
      }

      .hexa-ui-tree-node-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        white-space: pre;

        & > span {
          margin-right: 4px;
        }

        .hexa-ui-tree-node-action {
          opacity: 0;
          position: sticky;
          right: -8px;
          padding: 4px 4px 4px 2px;
          transition: none;

          ::before {
            display: block;
            content: '';
            position: absolute;
            height: 100%;
            left: -8px;
            width: 10px;
          }
        }
      }

      &.ant-tree-treenode:hover .hexa-ui-tree-node-action {
        opacity: 1;
        background-color: var(--submenu_item--bg--hover);
        ::before {
          background: ${Et("var(--submenu_item--bg--hover)")};
        }
      }

      &.ant-tree-treenode:active .hexa-ui-tree-node-action {
        background-color: var(--submenu_item--bg--active);
        ::before {
          background: ${Et("var(--submenu_item--bg--active)")};
        }
      }

      &.ant-tree-treenode.ant-tree-treenode-selected .hexa-ui-tree-node-action {
        background-color: var(--submenu_item--bg--hover_selected);
        ::before {
          background: ${Et("var(--submenu_item--bg--hover_selected)")};
        }
      }

      &.ant-tree-treenode.ant-tree-treenode-selected:active .hexa-ui-tree-node-action {
        background-color: var(--submenu_item--bg--active_selected);
        ::before {
          background: ${Et("var(--submenu_item--bg--active_selected)")};
        }
      }

      &.ant-tree-treenode.ant-tree-treenode-disabled .hexa-ui-tree-node-action {
        background-color: var(--submenu_item--bg--enabled);
        ::before {
          background: ${Et("var(--submenu_item--bg--enabled)")};
        }
      }
    }

    .ant-tree-checkbox {
      margin: 0 0 0 -16px;
      padding: 0;
      transform: translate(19px, 2px);
      opacity: 0;
    }

    .ant-tree-iconEle:not(:empty) + .ant-tree-title {
      padding-left: 4px;
    }

    .ant-tree-node-content-wrapper .ant-tree-iconEle {
      width: 16px;
      height: 16px;

      > svg {
        margin: 4px 0 2px 0;
      }

      .ant-checkbox {
        top: 2px;
      }
    }

    .ant-checkbox-wrapper {
      & + .kl-v6-checkbox-icon-indeterminate {
        margin-left: 0;
      }
    }

    .ant-checkbox-checked::after {
      border: none;
    }
    
    .kl6-checkbox-wrapper {
      display: flex;
      flex-direction: column;
      padding-top: 3px;
      
      + .kl6-checkbox-wrapper {
        padding-top: 0;
      }
    }
  }
`;function Dn(e,t){return e.map(r=>{for(;typeof r=="function";)r=r(t);return r}).join("")}function lr(e){return Dn(zn,{cssConfig:e.cssConfig.select,validationStatus:e.validationStatus||"default"})}function ur(e){const t={checkable:!!e.treeCheckable,disableNodeBg:!0};return Dn(ir,t).replace(/ant-tree/g,"ant-select-tree")}const cr=rn`
  ${lr}
  ${ur}
  
  &&.has-non-empty-search > .ant-select-clear {
    right: 12px;
  }
  
  &.select-show-search .ant-select-arrow {
    transform: rotate(0);
  }
`,sr=e=>Hn(e,{componentName:"treeSelect",defaultValues:{}});function Nn(e){return e.map(t=>({...t,children:t.children&&Nn(t.children),icon:r=>ot.createElement(Jn,{...r,multiple:!0})}))}const dr=Wn(Tt).withConfig({shouldForwardProp:e=>!["cssConfig","validationStatus"].includes(e)})`${cr}`,fr=e=>{const{className:t,disabled:r,dropdownClassName:a,getPopupContainer:i,searchValue:o,testAttributes:l,treeCheckable:u,treeData:c,validationStatus:v="default",...s}=jn(sr(e)),f=ot.useMemo(()=>u&&c?Nn(c):c,[u,c]),[d,h]=n.useState(o??"");n.useEffect(()=>{h(o??"")},[o]);const x=g=>{var $;h(g),($=e.onSearch)==null||$.call(e,g)};return ot.createElement(dr,{className:qe(t,{"select-show-search":e.showSearch,"has-non-empty-search":e.showSearch&&d.length>0}),searchValue:o,onSearch:x,clearIcon:ot.createElement(qn,null),disabled:r,virtual:!1,dropdownClassName:qe("dropdown-custom",{"dropdown-loading":e.loading},a),getPopupContainer:i??(g=>g.parentElement),maxTagPlaceholder:Bn,notFoundContent:ot.createElement(Yn,null),suffixIcon:e.showSearch?d?null:ot.createElement(Un,null):ot.createElement(Gn,null),switcherIcon:ot.createElement(ua,null),tagRender:g=>ot.createElement(Xn,{...g,disabled:r}),treeCheckable:u,treeData:f,treeIcon:!0,validationStatus:v,...l,...s})},tn=On(fr);try{tn.displayName="TreeSelect",tn.__docgenInfo={description:"",displayName:"TreeSelect",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/tree-select/TreeSelect.tsx",methods:[],props:{testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/tree-select/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},validationStatus:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/tree-select/types.ts",name:"TypeLiteral"}],description:"Validation status",name:"validationStatus",required:!1,tags:{},type:{name:"enum",raw:'"default" | "error" | "success"',value:[{value:'"default"'},{value:'"error"'},{value:'"success"'}]}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{tn as T,Tt as a};
