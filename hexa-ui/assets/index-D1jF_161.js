import{aK as O,aD as E,R as s}from"./iframe-CQjx8IA3.js";var a={exports:{}},o={};/** @license React v17.0.2
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x;function b(){if(x)return o;x=1,O();var e=E(),t=60103;if(o.Fragment=60107,typeof Symbol=="function"&&Symbol.for){var m=Symbol.for;t=m("react.element"),o.Fragment=m("react.fragment")}var v=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y=Object.prototype.hasOwnProperty,C={key:!0,ref:!0,__self:!0,__source:!0};function l(u,r,_){var n,i={},f=null,p=null;_!==void 0&&(f=""+_),r.key!==void 0&&(f=""+r.key),r.ref!==void 0&&(p=r.ref);for(n in r)y.call(r,n)&&!C.hasOwnProperty(n)&&(i[n]=r[n]);if(u&&u.defaultProps)for(n in r=u.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return{$$typeof:t,type:u,key:f,ref:p,props:i,_owner:v.current}}return o.jsx=l,o.jsxs=l,o}var R;function j(){return R||(R=1,a.exports=b()),a.exports}var D=j();const c={},d=s.createContext(c);function q(e){const t=s.useContext(d);return s.useMemo(function(){return typeof e=="function"?e(t):{...t,...e}},[t,e])}function S(e){let t;return e.disableParentContext?t=typeof e.components=="function"?e.components(c):e.components||c:t=q(e.components),s.createElement(d.Provider,{value:t},e.children)}export{S as M,D as j,q as u};
