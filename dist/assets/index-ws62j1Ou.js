(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Ov={exports:{}},zc={},kv={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rl=Symbol.for("react.element"),ay=Symbol.for("react.portal"),ly=Symbol.for("react.fragment"),uy=Symbol.for("react.strict_mode"),cy=Symbol.for("react.profiler"),hy=Symbol.for("react.provider"),fy=Symbol.for("react.context"),dy=Symbol.for("react.forward_ref"),py=Symbol.for("react.suspense"),my=Symbol.for("react.memo"),gy=Symbol.for("react.lazy"),J0=Symbol.iterator;function vy(t){return t===null||typeof t!="object"?null:(t=J0&&t[J0]||t["@@iterator"],typeof t=="function"?t:null)}var zv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Bv=Object.assign,Hv={};function Qo(t,e,n){this.props=t,this.context=e,this.refs=Hv,this.updater=n||zv}Qo.prototype.isReactComponent={};Qo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Qo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Gv(){}Gv.prototype=Qo.prototype;function _p(t,e,n){this.props=t,this.context=e,this.refs=Hv,this.updater=n||zv}var xp=_p.prototype=new Gv;xp.constructor=_p;Bv(xp,Qo.prototype);xp.isPureReactComponent=!0;var Q0=Array.isArray,Vv=Object.prototype.hasOwnProperty,yp={current:null},Wv={key:!0,ref:!0,__self:!0,__source:!0};function Xv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Vv.call(e,i)&&!Wv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Rl,type:t,key:s,ref:o,props:r,_owner:yp.current}}function _y(t,e){return{$$typeof:Rl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Mp(t){return typeof t=="object"&&t!==null&&t.$$typeof===Rl}function xy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var j0=/\/+/g;function uh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?xy(""+t.key):e.toString(36)}function Nu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Rl:case ay:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+uh(o,0):i,Q0(r)?(n="",t!=null&&(n=t.replace(j0,"$&/")+"/"),Nu(r,e,n,"",function(u){return u})):r!=null&&(Mp(r)&&(r=_y(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(j0,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Q0(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+uh(s,a);o+=Nu(s,e,n,l,r)}else if(l=vy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+uh(s,a++),o+=Nu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Fl(t,e,n){if(t==null)return t;var i=[],r=0;return Nu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function yy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ni={current:null},Du={transition:null},My={ReactCurrentDispatcher:ni,ReactCurrentBatchConfig:Du,ReactCurrentOwner:yp};function Yv(){throw Error("act(...) is not supported in production builds of React.")}mt.Children={map:Fl,forEach:function(t,e,n){Fl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Fl(t,function(){e++}),e},toArray:function(t){return Fl(t,function(e){return e})||[]},only:function(t){if(!Mp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};mt.Component=Qo;mt.Fragment=ly;mt.Profiler=cy;mt.PureComponent=_p;mt.StrictMode=uy;mt.Suspense=py;mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=My;mt.act=Yv;mt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Bv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=yp.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Vv.call(e,l)&&!Wv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Rl,type:t.type,key:r,ref:s,props:i,_owner:o}};mt.createContext=function(t){return t={$$typeof:fy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hy,_context:t},t.Consumer=t};mt.createElement=Xv;mt.createFactory=function(t){var e=Xv.bind(null,t);return e.type=t,e};mt.createRef=function(){return{current:null}};mt.forwardRef=function(t){return{$$typeof:dy,render:t}};mt.isValidElement=Mp;mt.lazy=function(t){return{$$typeof:gy,_payload:{_status:-1,_result:t},_init:yy}};mt.memo=function(t,e){return{$$typeof:my,type:t,compare:e===void 0?null:e}};mt.startTransition=function(t){var e=Du.transition;Du.transition={};try{t()}finally{Du.transition=e}};mt.unstable_act=Yv;mt.useCallback=function(t,e){return ni.current.useCallback(t,e)};mt.useContext=function(t){return ni.current.useContext(t)};mt.useDebugValue=function(){};mt.useDeferredValue=function(t){return ni.current.useDeferredValue(t)};mt.useEffect=function(t,e){return ni.current.useEffect(t,e)};mt.useId=function(){return ni.current.useId()};mt.useImperativeHandle=function(t,e,n){return ni.current.useImperativeHandle(t,e,n)};mt.useInsertionEffect=function(t,e){return ni.current.useInsertionEffect(t,e)};mt.useLayoutEffect=function(t,e){return ni.current.useLayoutEffect(t,e)};mt.useMemo=function(t,e){return ni.current.useMemo(t,e)};mt.useReducer=function(t,e,n){return ni.current.useReducer(t,e,n)};mt.useRef=function(t){return ni.current.useRef(t)};mt.useState=function(t){return ni.current.useState(t)};mt.useSyncExternalStore=function(t,e,n){return ni.current.useSyncExternalStore(t,e,n)};mt.useTransition=function(){return ni.current.useTransition()};mt.version="18.3.1";kv.exports=mt;var La=kv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sy=La,wy=Symbol.for("react.element"),Ey=Symbol.for("react.fragment"),Ty=Object.prototype.hasOwnProperty,Ay=Sy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,by={key:!0,ref:!0,__self:!0,__source:!0};function qv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ty.call(e,i)&&!by.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:wy,type:t,key:s,ref:o,props:r,_owner:Ay.current}}zc.Fragment=Ey;zc.jsx=qv;zc.jsxs=qv;Ov.exports=zc;var $v=Ov.exports;const Uu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ry="arcade-sdk",Cy="arcade-host",Kv=2,Af=/^[a-z][a-z0-9-]{1,23}$/,Zv=4096;let Fu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Uu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},em=!1,bf=new Set,Rf="",Cf=null,Ia=!1,Pf=null,Ma=!1,Ou="",Sa=null;function Cs(t){window.parent!==window&&window.parent.postMessage({ns:Ry,v:Kv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Cy||e.v!==Kv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(bf=new Set(e.owned.filter(n=>typeof n=="string"&&Af.test(n))),typeof e.saved=="string"&&e.saved.length<=Zv&&(Rf=e.saved),Ma=e.store===!0,Ou=typeof e.coin=="string"&&Af.test(e.coin)?e.coin:"",Sa==null||Sa(),Sa=null):e.type==="continue"&&Ia&&Cf?(Ia=!1,Cf()):e.type==="pause"&&Pf&&Pf())});function Py(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Sa=()=>{window.clearTimeout(n),e()},Cs({type:"hello"})})}const Ln={ready(){em||(em=!0,Cs({type:"ready"}))},gameplayStart(){Ia=!1,Cs({type:"gameplayStart"})},gameOver(t,e){Ia=!e,Cs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Fu=t},owns(t){return bf.has(t)},setOwnedForPreview(t){bf=new Set(t.filter(e=>Af.test(e)))},onContinue(t){Cf=t},onPause(t){Pf=t},hasStore(){return Ma},hasContinue(){return Ma&&Ou!==""},openStore(){Ma&&Cs({type:"store"})},offerContinue(){Ma&&Ou&&Ia&&Cs({type:"store",item:Ou})},loadSaved(){return Rf},save(t){t.length>Zv||(Rf=t,Cs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Fu,stats:{...Fu.stats},camera:[...Fu.camera]}),writable:!1,configurable:!1});var Jv={exports:{}},Si={},Qv={exports:{}},jv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,V){var Y=z.length;z.push(V);e:for(;0<Y;){var $=Y-1>>>1,fe=z[$];if(0<r(fe,V))z[$]=V,z[Y]=fe,Y=$;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var V=z[0],Y=z.pop();if(Y!==V){z[0]=Y;e:for(var $=0,fe=z.length,Ce=fe>>>1;$<Ce;){var Q=2*($+1)-1,ve=z[Q],Pe=Q+1,me=z[Pe];if(0>r(ve,Y))Pe<fe&&0>r(me,ve)?(z[$]=me,z[Pe]=Y,$=Pe):(z[$]=ve,z[Q]=Y,$=Q);else if(Pe<fe&&0>r(me,Y))z[$]=me,z[Pe]=Y,$=Pe;else break e}}return V}function r(z,V){var Y=z.sortIndex-V.sortIndex;return Y!==0?Y:z.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,m=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(z){for(var V=n(u);V!==null;){if(V.callback===null)i(u);else if(V.startTime<=z)i(u),V.sortIndex=V.expirationTime,e(l,V);else break;V=n(u)}}function y(z){if(M=!1,x(z),!m)if(n(l)!==null)m=!0,q(w);else{var V=n(u);V!==null&&U(y,V.startTime-z)}}function w(z,V){m=!1,M&&(M=!1,f(S),S=-1),p=!0;var Y=d;try{for(x(V),h=n(l);h!==null&&(!(h.expirationTime>V)||z&&!R());){var $=h.callback;if(typeof $=="function"){h.callback=null,d=h.priorityLevel;var fe=$(h.expirationTime<=V);V=t.unstable_now(),typeof fe=="function"?h.callback=fe:h===n(l)&&i(l),x(V)}else i(l);h=n(l)}if(h!==null)var Ce=!0;else{var Q=n(u);Q!==null&&U(y,Q.startTime-V),Ce=!1}return Ce}finally{h=null,d=Y,p=!1}}var E=!1,_=null,S=-1,C=5,b=-1;function R(){return!(t.unstable_now()-b<C)}function O(){if(_!==null){var z=t.unstable_now();b=z;var V=!0;try{V=_(!0,z)}finally{V?D():(E=!1,_=null)}}else E=!1}var D;if(typeof g=="function")D=function(){g(O)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,B=L.port2;L.port1.onmessage=O,D=function(){B.postMessage(null)}}else D=function(){v(O,0)};function q(z){_=z,E||(E=!0,D())}function U(z,V){S=v(function(){z(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,q(w))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(z){switch(d){case 1:case 2:case 3:var V=3;break;default:V=d}var Y=d;d=V;try{return z()}finally{d=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,V){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Y=d;d=z;try{return V()}finally{d=Y}},t.unstable_scheduleCallback=function(z,V,Y){var $=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?$+Y:$):Y=$,z){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=Y+fe,z={id:c++,callback:V,priorityLevel:z,startTime:Y,expirationTime:fe,sortIndex:-1},Y>$?(z.sortIndex=Y,e(u,z),n(l)===null&&z===n(u)&&(M?(f(S),S=-1):M=!0,U(y,Y-$))):(z.sortIndex=fe,e(l,z),m||p||(m=!0,q(w))),z},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(z){var V=d;return function(){var Y=d;d=V;try{return z.apply(this,arguments)}finally{d=Y}}}})(jv);Qv.exports=jv;var Ly=Qv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iy=La,yi=Ly;function Ee(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var e_=new Set,Za={};function qs(t,e){ko(t,e),ko(t+"Capture",e)}function ko(t,e){for(Za[t]=e,t=0;t<e.length;t++)e_.add(e[t])}var Rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=Object.prototype.hasOwnProperty,Ny=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,tm={},nm={};function Dy(t){return Lf.call(nm,t)?!0:Lf.call(tm,t)?!1:Ny.test(t)?nm[t]=!0:(tm[t]=!0,!1)}function Uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Fy(t,e,n,i){if(e===null||typeof e>"u"||Uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ii(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var bn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){bn[t]=new ii(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];bn[e]=new ii(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){bn[t]=new ii(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){bn[t]=new ii(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){bn[t]=new ii(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){bn[t]=new ii(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){bn[t]=new ii(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){bn[t]=new ii(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){bn[t]=new ii(t,5,!1,t.toLowerCase(),null,!1,!1)});var Sp=/[\-:]([a-z])/g;function wp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Sp,wp);bn[e]=new ii(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Sp,wp);bn[e]=new ii(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Sp,wp);bn[e]=new ii(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){bn[t]=new ii(t,1,!1,t.toLowerCase(),null,!1,!1)});bn.xlinkHref=new ii("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){bn[t]=new ii(t,1,!1,t.toLowerCase(),null,!0,!0)});function Ep(t,e,n,i){var r=bn.hasOwnProperty(e)?bn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Fy(e,n,r,i)&&(n=null),i||r===null?Dy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Dr=Iy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ol=Symbol.for("react.element"),po=Symbol.for("react.portal"),mo=Symbol.for("react.fragment"),Tp=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),t_=Symbol.for("react.provider"),n_=Symbol.for("react.context"),Ap=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Df=Symbol.for("react.suspense_list"),bp=Symbol.for("react.memo"),Yr=Symbol.for("react.lazy"),i_=Symbol.for("react.offscreen"),im=Symbol.iterator;function sa(t){return t===null||typeof t!="object"?null:(t=im&&t[im]||t["@@iterator"],typeof t=="function"?t:null)}var Jt=Object.assign,ch;function wa(t){if(ch===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ch=e&&e[1]||""}return`
`+ch+t}var hh=!1;function fh(t,e){if(!t||hh)return"";hh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{hh=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?wa(t):""}function Oy(t){switch(t.tag){case 5:return wa(t.type);case 16:return wa("Lazy");case 13:return wa("Suspense");case 19:return wa("SuspenseList");case 0:case 2:case 15:return t=fh(t.type,!1),t;case 11:return t=fh(t.type.render,!1),t;case 1:return t=fh(t.type,!0),t;default:return""}}function Uf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case mo:return"Fragment";case po:return"Portal";case If:return"Profiler";case Tp:return"StrictMode";case Nf:return"Suspense";case Df:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case n_:return(t.displayName||"Context")+".Consumer";case t_:return(t._context.displayName||"Context")+".Provider";case Ap:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case bp:return e=t.displayName||null,e!==null?e:Uf(t.type)||"Memo";case Yr:e=t._payload,t=t._init;try{return Uf(t(e))}catch{}}return null}function ky(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uf(e);case 8:return e===Tp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ms(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function r_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function zy(t){var e=r_(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function kl(t){t._valueTracker||(t._valueTracker=zy(t))}function s_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=r_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function nc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ff(t,e){var n=e.checked;return Jt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function rm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=ms(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function o_(t,e){e=e.checked,e!=null&&Ep(t,"checked",e,!1)}function Of(t,e){o_(t,e);var n=ms(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?kf(t,e.type,n):e.hasOwnProperty("defaultValue")&&kf(t,e.type,ms(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function sm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function kf(t,e,n){(e!=="number"||nc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ea=Array.isArray;function Po(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+ms(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function zf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return Jt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function om(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ee(92));if(Ea(n)){if(1<n.length)throw Error(Ee(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:ms(n)}}function a_(t,e){var n=ms(e.value),i=ms(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function am(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function l_(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?l_(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var zl,u_=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(zl=zl||document.createElement("div"),zl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ja(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Na={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},By=["Webkit","ms","Moz","O"];Object.keys(Na).forEach(function(t){By.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Na[e]=Na[t]})});function c_(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Na.hasOwnProperty(t)&&Na[t]?(""+e).trim():e+"px"}function h_(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=c_(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Hy=Jt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hf(t,e){if(e){if(Hy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function Gf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vf=null;function Rp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Wf=null,Lo=null,Io=null;function lm(t){if(t=Ll(t)){if(typeof Wf!="function")throw Error(Ee(280));var e=t.stateNode;e&&(e=Wc(e),Wf(t.stateNode,t.type,e))}}function f_(t){Lo?Io?Io.push(t):Io=[t]:Lo=t}function d_(){if(Lo){var t=Lo,e=Io;if(Io=Lo=null,lm(t),e)for(t=0;t<e.length;t++)lm(e[t])}}function p_(t,e){return t(e)}function m_(){}var dh=!1;function g_(t,e,n){if(dh)return t(e,n);dh=!0;try{return p_(t,e,n)}finally{dh=!1,(Lo!==null||Io!==null)&&(m_(),d_())}}function Qa(t,e){var n=t.stateNode;if(n===null)return null;var i=Wc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ee(231,e,typeof n));return n}var Xf=!1;if(Rr)try{var oa={};Object.defineProperty(oa,"passive",{get:function(){Xf=!0}}),window.addEventListener("test",oa,oa),window.removeEventListener("test",oa,oa)}catch{Xf=!1}function Gy(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var Da=!1,ic=null,rc=!1,Yf=null,Vy={onError:function(t){Da=!0,ic=t}};function Wy(t,e,n,i,r,s,o,a,l){Da=!1,ic=null,Gy.apply(Vy,arguments)}function Xy(t,e,n,i,r,s,o,a,l){if(Wy.apply(this,arguments),Da){if(Da){var u=ic;Da=!1,ic=null}else throw Error(Ee(198));rc||(rc=!0,Yf=u)}}function $s(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function v_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function um(t){if($s(t)!==t)throw Error(Ee(188))}function Yy(t){var e=t.alternate;if(!e){if(e=$s(t),e===null)throw Error(Ee(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return um(r),t;if(s===i)return um(r),e;s=s.sibling}throw Error(Ee(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Ee(189))}}if(n.alternate!==i)throw Error(Ee(190))}if(n.tag!==3)throw Error(Ee(188));return n.stateNode.current===n?t:e}function __(t){return t=Yy(t),t!==null?x_(t):null}function x_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=x_(t);if(e!==null)return e;t=t.sibling}return null}var y_=yi.unstable_scheduleCallback,cm=yi.unstable_cancelCallback,qy=yi.unstable_shouldYield,$y=yi.unstable_requestPaint,en=yi.unstable_now,Ky=yi.unstable_getCurrentPriorityLevel,Cp=yi.unstable_ImmediatePriority,M_=yi.unstable_UserBlockingPriority,sc=yi.unstable_NormalPriority,Zy=yi.unstable_LowPriority,S_=yi.unstable_IdlePriority,Bc=null,or=null;function Jy(t){if(or&&typeof or.onCommitFiberRoot=="function")try{or.onCommitFiberRoot(Bc,t,void 0,(t.current.flags&128)===128)}catch{}}var $i=Math.clz32?Math.clz32:eM,Qy=Math.log,jy=Math.LN2;function eM(t){return t>>>=0,t===0?32:31-(Qy(t)/jy|0)|0}var Bl=64,Hl=4194304;function Ta(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function oc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ta(a):(s&=o,s!==0&&(i=Ta(s)))}else o=n&~r,o!==0?i=Ta(o):s!==0&&(i=Ta(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-$i(e),r=1<<n,i|=t[n],e&=~r;return i}function tM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-$i(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=tM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function qf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function w_(){var t=Bl;return Bl<<=1,!(Bl&4194240)&&(Bl=64),t}function ph(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Cl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-$i(e),t[e]=n}function iM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-$i(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Pp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-$i(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Lt=0;function E_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var T_,Lp,A_,b_,R_,$f=!1,Gl=[],os=null,as=null,ls=null,ja=new Map,el=new Map,Qr=[],rM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hm(t,e){switch(t){case"focusin":case"focusout":os=null;break;case"dragenter":case"dragleave":as=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":ja.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function aa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ll(e),e!==null&&Lp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function sM(t,e,n,i,r){switch(e){case"focusin":return os=aa(os,t,e,n,i,r),!0;case"dragenter":return as=aa(as,t,e,n,i,r),!0;case"mouseover":return ls=aa(ls,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ja.set(s,aa(ja.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,el.set(s,aa(el.get(s)||null,t,e,n,i,r)),!0}return!1}function C_(t){var e=Is(t.target);if(e!==null){var n=$s(e);if(n!==null){if(e=n.tag,e===13){if(e=v_(n),e!==null){t.blockedOn=e,R_(t.priority,function(){A_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Kf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Vf=i,n.target.dispatchEvent(i),Vf=null}else return e=Ll(n),e!==null&&Lp(e),t.blockedOn=n,!1;e.shift()}return!0}function fm(t,e,n){ku(t)&&n.delete(e)}function oM(){$f=!1,os!==null&&ku(os)&&(os=null),as!==null&&ku(as)&&(as=null),ls!==null&&ku(ls)&&(ls=null),ja.forEach(fm),el.forEach(fm)}function la(t,e){t.blockedOn===e&&(t.blockedOn=null,$f||($f=!0,yi.unstable_scheduleCallback(yi.unstable_NormalPriority,oM)))}function tl(t){function e(r){return la(r,t)}if(0<Gl.length){la(Gl[0],t);for(var n=1;n<Gl.length;n++){var i=Gl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(os!==null&&la(os,t),as!==null&&la(as,t),ls!==null&&la(ls,t),ja.forEach(e),el.forEach(e),n=0;n<Qr.length;n++)i=Qr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Qr.length&&(n=Qr[0],n.blockedOn===null);)C_(n),n.blockedOn===null&&Qr.shift()}var No=Dr.ReactCurrentBatchConfig,ac=!0;function aM(t,e,n,i){var r=Lt,s=No.transition;No.transition=null;try{Lt=1,Ip(t,e,n,i)}finally{Lt=r,No.transition=s}}function lM(t,e,n,i){var r=Lt,s=No.transition;No.transition=null;try{Lt=4,Ip(t,e,n,i)}finally{Lt=r,No.transition=s}}function Ip(t,e,n,i){if(ac){var r=Kf(t,e,n,i);if(r===null)Eh(t,e,i,lc,n),hm(t,i);else if(sM(r,t,e,n,i))i.stopPropagation();else if(hm(t,i),e&4&&-1<rM.indexOf(t)){for(;r!==null;){var s=Ll(r);if(s!==null&&T_(s),s=Kf(t,e,n,i),s===null&&Eh(t,e,i,lc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Eh(t,e,i,null,n)}}var lc=null;function Kf(t,e,n,i){if(lc=null,t=Rp(i),t=Is(t),t!==null)if(e=$s(t),e===null)t=null;else if(n=e.tag,n===13){if(t=v_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return lc=t,null}function P_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ky()){case Cp:return 1;case M_:return 4;case sc:case Zy:return 16;case S_:return 536870912;default:return 16}default:return 16}}var ts=null,Np=null,zu=null;function L_(){if(zu)return zu;var t,e=Np,n=e.length,i,r="value"in ts?ts.value:ts.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return zu=r.slice(t,1<i?1-i:void 0)}function Bu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Vl(){return!0}function dm(){return!1}function wi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Vl:dm,this.isPropagationStopped=dm,this}return Jt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),e}var jo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dp=wi(jo),Pl=Jt({},jo,{view:0,detail:0}),uM=wi(Pl),mh,gh,ua,Hc=Jt({},Pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Up,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ua&&(ua&&t.type==="mousemove"?(mh=t.screenX-ua.screenX,gh=t.screenY-ua.screenY):gh=mh=0,ua=t),mh)},movementY:function(t){return"movementY"in t?t.movementY:gh}}),pm=wi(Hc),cM=Jt({},Hc,{dataTransfer:0}),hM=wi(cM),fM=Jt({},Pl,{relatedTarget:0}),vh=wi(fM),dM=Jt({},jo,{animationName:0,elapsedTime:0,pseudoElement:0}),pM=wi(dM),mM=Jt({},jo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gM=wi(mM),vM=Jt({},jo,{data:0}),mm=wi(vM),_M={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=yM[t])?!!e[t]:!1}function Up(){return MM}var SM=Jt({},Pl,{key:function(t){if(t.key){var e=_M[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Bu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Up,charCode:function(t){return t.type==="keypress"?Bu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wM=wi(SM),EM=Jt({},Hc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=wi(EM),TM=Jt({},Pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Up}),AM=wi(TM),bM=Jt({},jo,{propertyName:0,elapsedTime:0,pseudoElement:0}),RM=wi(bM),CM=Jt({},Hc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),PM=wi(CM),LM=[9,13,27,32],Fp=Rr&&"CompositionEvent"in window,Ua=null;Rr&&"documentMode"in document&&(Ua=document.documentMode);var IM=Rr&&"TextEvent"in window&&!Ua,I_=Rr&&(!Fp||Ua&&8<Ua&&11>=Ua),vm=" ",_m=!1;function N_(t,e){switch(t){case"keyup":return LM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function D_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var go=!1;function NM(t,e){switch(t){case"compositionend":return D_(e);case"keypress":return e.which!==32?null:(_m=!0,vm);case"textInput":return t=e.data,t===vm&&_m?null:t;default:return null}}function DM(t,e){if(go)return t==="compositionend"||!Fp&&N_(t,e)?(t=L_(),zu=Np=ts=null,go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return I_&&e.locale!=="ko"?null:e.data;default:return null}}var UM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!UM[t.type]:e==="textarea"}function U_(t,e,n,i){f_(i),e=uc(e,"onChange"),0<e.length&&(n=new Dp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Fa=null,nl=null;function FM(t){Y_(t,0)}function Gc(t){var e=xo(t);if(s_(e))return t}function OM(t,e){if(t==="change")return e}var F_=!1;if(Rr){var _h;if(Rr){var xh="oninput"in document;if(!xh){var ym=document.createElement("div");ym.setAttribute("oninput","return;"),xh=typeof ym.oninput=="function"}_h=xh}else _h=!1;F_=_h&&(!document.documentMode||9<document.documentMode)}function Mm(){Fa&&(Fa.detachEvent("onpropertychange",O_),nl=Fa=null)}function O_(t){if(t.propertyName==="value"&&Gc(nl)){var e=[];U_(e,nl,t,Rp(t)),g_(FM,e)}}function kM(t,e,n){t==="focusin"?(Mm(),Fa=e,nl=n,Fa.attachEvent("onpropertychange",O_)):t==="focusout"&&Mm()}function zM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gc(nl)}function BM(t,e){if(t==="click")return Gc(e)}function HM(t,e){if(t==="input"||t==="change")return Gc(e)}function GM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Zi=typeof Object.is=="function"?Object.is:GM;function il(t,e){if(Zi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Lf.call(e,r)||!Zi(t[r],e[r]))return!1}return!0}function Sm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wm(t,e){var n=Sm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Sm(n)}}function k_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?k_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function z_(){for(var t=window,e=nc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=nc(t.document)}return e}function Op(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function VM(t){var e=z_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&k_(n.ownerDocument.documentElement,n)){if(i!==null&&Op(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=wm(n,s);var o=wm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var WM=Rr&&"documentMode"in document&&11>=document.documentMode,vo=null,Zf=null,Oa=null,Jf=!1;function Em(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jf||vo==null||vo!==nc(i)||(i=vo,"selectionStart"in i&&Op(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Oa&&il(Oa,i)||(Oa=i,i=uc(Zf,"onSelect"),0<i.length&&(e=new Dp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=vo)))}function Wl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var _o={animationend:Wl("Animation","AnimationEnd"),animationiteration:Wl("Animation","AnimationIteration"),animationstart:Wl("Animation","AnimationStart"),transitionend:Wl("Transition","TransitionEnd")},yh={},B_={};Rr&&(B_=document.createElement("div").style,"AnimationEvent"in window||(delete _o.animationend.animation,delete _o.animationiteration.animation,delete _o.animationstart.animation),"TransitionEvent"in window||delete _o.transitionend.transition);function Vc(t){if(yh[t])return yh[t];if(!_o[t])return t;var e=_o[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in B_)return yh[t]=e[n];return t}var H_=Vc("animationend"),G_=Vc("animationiteration"),V_=Vc("animationstart"),W_=Vc("transitionend"),X_=new Map,Tm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _s(t,e){X_.set(t,e),qs(e,[t])}for(var Mh=0;Mh<Tm.length;Mh++){var Sh=Tm[Mh],XM=Sh.toLowerCase(),YM=Sh[0].toUpperCase()+Sh.slice(1);_s(XM,"on"+YM)}_s(H_,"onAnimationEnd");_s(G_,"onAnimationIteration");_s(V_,"onAnimationStart");_s("dblclick","onDoubleClick");_s("focusin","onFocus");_s("focusout","onBlur");_s(W_,"onTransitionEnd");ko("onMouseEnter",["mouseout","mouseover"]);ko("onMouseLeave",["mouseout","mouseover"]);ko("onPointerEnter",["pointerout","pointerover"]);ko("onPointerLeave",["pointerout","pointerover"]);qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Aa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Aa));function Am(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Xy(i,e,void 0,t),t.currentTarget=null}function Y_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Am(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Am(r,a,u),s=l}}}if(rc)throw t=Yf,rc=!1,Yf=null,t}function zt(t,e){var n=e[nd];n===void 0&&(n=e[nd]=new Set);var i=t+"__bubble";n.has(i)||(q_(e,t,2,!1),n.add(i))}function wh(t,e,n){var i=0;e&&(i|=4),q_(n,t,i,e)}var Xl="_reactListening"+Math.random().toString(36).slice(2);function rl(t){if(!t[Xl]){t[Xl]=!0,e_.forEach(function(n){n!=="selectionchange"&&(qM.has(n)||wh(n,!1,t),wh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Xl]||(e[Xl]=!0,wh("selectionchange",!1,e))}}function q_(t,e,n,i){switch(P_(e)){case 1:var r=aM;break;case 4:r=lM;break;default:r=Ip}n=r.bind(null,e,n,t),r=void 0,!Xf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Eh(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Is(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}g_(function(){var u=s,c=Rp(n),h=[];e:{var d=X_.get(t);if(d!==void 0){var p=Dp,m=t;switch(t){case"keypress":if(Bu(n)===0)break e;case"keydown":case"keyup":p=wM;break;case"focusin":m="focus",p=vh;break;case"focusout":m="blur",p=vh;break;case"beforeblur":case"afterblur":p=vh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=hM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=AM;break;case H_:case G_:case V_:p=pM;break;case W_:p=RM;break;case"scroll":p=uM;break;case"wheel":p=PM;break;case"copy":case"cut":case"paste":p=gM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=gm}var M=(e&4)!==0,v=!M&&t==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var g=u,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,f!==null&&(y=Qa(g,f),y!=null&&M.push(sl(g,y,x)))),v)break;g=g.return}0<M.length&&(d=new p(d,m,null,n,c),h.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Vf&&(m=n.relatedTarget||n.fromElement)&&(Is(m)||m[Cr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?Is(m):null,m!==null&&(v=$s(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(M=pm,y="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=gm,y="onPointerLeave",f="onPointerEnter",g="pointer"),v=p==null?d:xo(p),x=m==null?d:xo(m),d=new M(y,g+"leave",p,n,c),d.target=v,d.relatedTarget=x,y=null,Is(c)===u&&(M=new M(f,g+"enter",m,n,c),M.target=x,M.relatedTarget=v,y=M),v=y,p&&m)t:{for(M=p,f=m,g=0,x=M;x;x=Js(x))g++;for(x=0,y=f;y;y=Js(y))x++;for(;0<g-x;)M=Js(M),g--;for(;0<x-g;)f=Js(f),x--;for(;g--;){if(M===f||f!==null&&M===f.alternate)break t;M=Js(M),f=Js(f)}M=null}else M=null;p!==null&&bm(h,d,p,M,!1),m!==null&&v!==null&&bm(h,v,m,M,!0)}}e:{if(d=u?xo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=OM;else if(xm(d))if(F_)w=HM;else{w=zM;var E=kM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=BM);if(w&&(w=w(t,u))){U_(h,w,n,c);break e}E&&E(t,d,u),t==="focusout"&&(E=d._wrapperState)&&E.controlled&&d.type==="number"&&kf(d,"number",d.value)}switch(E=u?xo(u):window,t){case"focusin":(xm(E)||E.contentEditable==="true")&&(vo=E,Zf=u,Oa=null);break;case"focusout":Oa=Zf=vo=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,Em(h,n,c);break;case"selectionchange":if(WM)break;case"keydown":case"keyup":Em(h,n,c)}var _;if(Fp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else go?N_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(I_&&n.locale!=="ko"&&(go||S!=="onCompositionStart"?S==="onCompositionEnd"&&go&&(_=L_()):(ts=c,Np="value"in ts?ts.value:ts.textContent,go=!0)),E=uc(u,S),0<E.length&&(S=new mm(S,t,null,n,c),h.push({event:S,listeners:E}),_?S.data=_:(_=D_(n),_!==null&&(S.data=_)))),(_=IM?NM(t,n):DM(t,n))&&(u=uc(u,"onBeforeInput"),0<u.length&&(c=new mm("onBeforeInput","beforeinput",null,n,c),h.push({event:c,listeners:u}),c.data=_))}Y_(h,e)})}function sl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function uc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Qa(t,n),s!=null&&i.unshift(sl(t,s,r)),s=Qa(t,e),s!=null&&i.push(sl(t,s,r))),t=t.return}return i}function Js(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function bm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Qa(n,s),l!=null&&o.unshift(sl(n,l,a))):r||(l=Qa(n,s),l!=null&&o.push(sl(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var $M=/\r\n?/g,KM=/\u0000|\uFFFD/g;function Rm(t){return(typeof t=="string"?t:""+t).replace($M,`
`).replace(KM,"")}function Yl(t,e,n){if(e=Rm(e),Rm(t)!==e&&n)throw Error(Ee(425))}function cc(){}var Qf=null,jf=null;function ed(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,ZM=typeof clearTimeout=="function"?clearTimeout:void 0,Cm=typeof Promise=="function"?Promise:void 0,JM=typeof queueMicrotask=="function"?queueMicrotask:typeof Cm<"u"?function(t){return Cm.resolve(null).then(t).catch(QM)}:td;function QM(t){setTimeout(function(){throw t})}function Th(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),tl(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);tl(e)}function us(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Pm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ea=Math.random().toString(36).slice(2),rr="__reactFiber$"+ea,ol="__reactProps$"+ea,Cr="__reactContainer$"+ea,nd="__reactEvents$"+ea,jM="__reactListeners$"+ea,eS="__reactHandles$"+ea;function Is(t){var e=t[rr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Cr]||n[rr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Pm(t);t!==null;){if(n=t[rr])return n;t=Pm(t)}return e}t=n,n=t.parentNode}return null}function Ll(t){return t=t[rr]||t[Cr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ee(33))}function Wc(t){return t[ol]||null}var id=[],yo=-1;function xs(t){return{current:t}}function Ht(t){0>yo||(t.current=id[yo],id[yo]=null,yo--)}function Ot(t,e){yo++,id[yo]=t.current,t.current=e}var gs={},zn=xs(gs),li=xs(!1),zs=gs;function zo(t,e){var n=t.type.contextTypes;if(!n)return gs;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ui(t){return t=t.childContextTypes,t!=null}function hc(){Ht(li),Ht(zn)}function Lm(t,e,n){if(zn.current!==gs)throw Error(Ee(168));Ot(zn,e),Ot(li,n)}function $_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,ky(t)||"Unknown",r));return Jt({},n,i)}function fc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||gs,zs=zn.current,Ot(zn,t),Ot(li,li.current),!0}function Im(t,e,n){var i=t.stateNode;if(!i)throw Error(Ee(169));n?(t=$_(t,e,zs),i.__reactInternalMemoizedMergedChildContext=t,Ht(li),Ht(zn),Ot(zn,t)):Ht(li),Ot(li,n)}var yr=null,Xc=!1,Ah=!1;function K_(t){yr===null?yr=[t]:yr.push(t)}function tS(t){Xc=!0,K_(t)}function ys(){if(!Ah&&yr!==null){Ah=!0;var t=0,e=Lt;try{var n=yr;for(Lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}yr=null,Xc=!1}catch(r){throw yr!==null&&(yr=yr.slice(t+1)),y_(Cp,ys),r}finally{Lt=e,Ah=!1}}return null}var Mo=[],So=0,dc=null,pc=0,Ri=[],Ci=0,Bs=null,Mr=1,Sr="";function Ps(t,e){Mo[So++]=pc,Mo[So++]=dc,dc=t,pc=e}function Z_(t,e,n){Ri[Ci++]=Mr,Ri[Ci++]=Sr,Ri[Ci++]=Bs,Bs=t;var i=Mr;t=Sr;var r=32-$i(i)-1;i&=~(1<<r),n+=1;var s=32-$i(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Mr=1<<32-$i(e)+r|n<<r|i,Sr=s+t}else Mr=1<<s|n<<r|i,Sr=t}function kp(t){t.return!==null&&(Ps(t,1),Z_(t,1,0))}function zp(t){for(;t===dc;)dc=Mo[--So],Mo[So]=null,pc=Mo[--So],Mo[So]=null;for(;t===Bs;)Bs=Ri[--Ci],Ri[Ci]=null,Sr=Ri[--Ci],Ri[Ci]=null,Mr=Ri[--Ci],Ri[Ci]=null}var _i=null,vi=null,Vt=!1,Vi=null;function J_(t,e){var n=Pi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Nm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,_i=t,vi=us(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,_i=t,vi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Bs!==null?{id:Mr,overflow:Sr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Pi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,_i=t,vi=null,!0):!1;default:return!1}}function rd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function sd(t){if(Vt){var e=vi;if(e){var n=e;if(!Nm(t,e)){if(rd(t))throw Error(Ee(418));e=us(n.nextSibling);var i=_i;e&&Nm(t,e)?J_(i,n):(t.flags=t.flags&-4097|2,Vt=!1,_i=t)}}else{if(rd(t))throw Error(Ee(418));t.flags=t.flags&-4097|2,Vt=!1,_i=t}}}function Dm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;_i=t}function ql(t){if(t!==_i)return!1;if(!Vt)return Dm(t),Vt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ed(t.type,t.memoizedProps)),e&&(e=vi)){if(rd(t))throw Q_(),Error(Ee(418));for(;e;)J_(t,e),e=us(e.nextSibling)}if(Dm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ee(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){vi=us(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}vi=null}}else vi=_i?us(t.stateNode.nextSibling):null;return!0}function Q_(){for(var t=vi;t;)t=us(t.nextSibling)}function Bo(){vi=_i=null,Vt=!1}function Bp(t){Vi===null?Vi=[t]:Vi.push(t)}var nS=Dr.ReactCurrentBatchConfig;function ca(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ee(309));var i=n.stateNode}if(!i)throw Error(Ee(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ee(284));if(!n._owner)throw Error(Ee(290,t))}return t}function $l(t,e){throw t=Object.prototype.toString.call(e),Error(Ee(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Um(t){var e=t._init;return e(t._payload)}function j_(t){function e(f,g){if(t){var x=f.deletions;x===null?(f.deletions=[g],f.flags|=16):x.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function r(f,g){return f=ds(f,g),f.index=0,f.sibling=null,f}function s(f,g,x){return f.index=x,t?(x=f.alternate,x!==null?(x=x.index,x<g?(f.flags|=2,g):x):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,g,x,y){return g===null||g.tag!==6?(g=Nh(x,f.mode,y),g.return=f,g):(g=r(g,x),g.return=f,g)}function l(f,g,x,y){var w=x.type;return w===mo?c(f,g,x.props.children,y,x.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Yr&&Um(w)===g.type)?(y=r(g,x.props),y.ref=ca(f,g,x),y.return=f,y):(y=qu(x.type,x.key,x.props,null,f.mode,y),y.ref=ca(f,g,x),y.return=f,y)}function u(f,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Dh(x,f.mode,y),g.return=f,g):(g=r(g,x.children||[]),g.return=f,g)}function c(f,g,x,y,w){return g===null||g.tag!==7?(g=Fs(x,f.mode,y,w),g.return=f,g):(g=r(g,x),g.return=f,g)}function h(f,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Nh(""+g,f.mode,x),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ol:return x=qu(g.type,g.key,g.props,null,f.mode,x),x.ref=ca(f,null,g),x.return=f,x;case po:return g=Dh(g,f.mode,x),g.return=f,g;case Yr:var y=g._init;return h(f,y(g._payload),x)}if(Ea(g)||sa(g))return g=Fs(g,f.mode,x,null),g.return=f,g;$l(f,g)}return null}function d(f,g,x,y){var w=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(f,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:return x.key===w?l(f,g,x,y):null;case po:return x.key===w?u(f,g,x,y):null;case Yr:return w=x._init,d(f,g,w(x._payload),y)}if(Ea(x)||sa(x))return w!==null?null:c(f,g,x,y,null);$l(f,x)}return null}function p(f,g,x,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(x)||null,a(g,f,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ol:return f=f.get(y.key===null?x:y.key)||null,l(g,f,y,w);case po:return f=f.get(y.key===null?x:y.key)||null,u(g,f,y,w);case Yr:var E=y._init;return p(f,g,x,E(y._payload),w)}if(Ea(y)||sa(y))return f=f.get(x)||null,c(g,f,y,w,null);$l(g,y)}return null}function m(f,g,x,y){for(var w=null,E=null,_=g,S=g=0,C=null;_!==null&&S<x.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var b=d(f,_,x[S],y);if(b===null){_===null&&(_=C);break}t&&_&&b.alternate===null&&e(f,_),g=s(b,g,S),E===null?w=b:E.sibling=b,E=b,_=C}if(S===x.length)return n(f,_),Vt&&Ps(f,S),w;if(_===null){for(;S<x.length;S++)_=h(f,x[S],y),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return Vt&&Ps(f,S),w}for(_=i(f,_);S<x.length;S++)C=p(_,f,S,x[S],y),C!==null&&(t&&C.alternate!==null&&_.delete(C.key===null?S:C.key),g=s(C,g,S),E===null?w=C:E.sibling=C,E=C);return t&&_.forEach(function(R){return e(f,R)}),Vt&&Ps(f,S),w}function M(f,g,x,y){var w=sa(x);if(typeof w!="function")throw Error(Ee(150));if(x=w.call(x),x==null)throw Error(Ee(151));for(var E=w=null,_=g,S=g=0,C=null,b=x.next();_!==null&&!b.done;S++,b=x.next()){_.index>S?(C=_,_=null):C=_.sibling;var R=d(f,_,b.value,y);if(R===null){_===null&&(_=C);break}t&&_&&R.alternate===null&&e(f,_),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R,_=C}if(b.done)return n(f,_),Vt&&Ps(f,S),w;if(_===null){for(;!b.done;S++,b=x.next())b=h(f,b.value,y),b!==null&&(g=s(b,g,S),E===null?w=b:E.sibling=b,E=b);return Vt&&Ps(f,S),w}for(_=i(f,_);!b.done;S++,b=x.next())b=p(_,f,S,b.value,y),b!==null&&(t&&b.alternate!==null&&_.delete(b.key===null?S:b.key),g=s(b,g,S),E===null?w=b:E.sibling=b,E=b);return t&&_.forEach(function(O){return e(f,O)}),Vt&&Ps(f,S),w}function v(f,g,x,y){if(typeof x=="object"&&x!==null&&x.type===mo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:e:{for(var w=x.key,E=g;E!==null;){if(E.key===w){if(w=x.type,w===mo){if(E.tag===7){n(f,E.sibling),g=r(E,x.props.children),g.return=f,f=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Yr&&Um(w)===E.type){n(f,E.sibling),g=r(E,x.props),g.ref=ca(f,E,x),g.return=f,f=g;break e}n(f,E);break}else e(f,E);E=E.sibling}x.type===mo?(g=Fs(x.props.children,f.mode,y,x.key),g.return=f,f=g):(y=qu(x.type,x.key,x.props,null,f.mode,y),y.ref=ca(f,g,x),y.return=f,f=y)}return o(f);case po:e:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(f,g.sibling),g=r(g,x.children||[]),g.return=f,f=g;break e}else{n(f,g);break}else e(f,g);g=g.sibling}g=Dh(x,f.mode,y),g.return=f,f=g}return o(f);case Yr:return E=x._init,v(f,g,E(x._payload),y)}if(Ea(x))return m(f,g,x,y);if(sa(x))return M(f,g,x,y);$l(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(f,g.sibling),g=r(g,x),g.return=f,f=g):(n(f,g),g=Nh(x,f.mode,y),g.return=f,f=g),o(f)):n(f,g)}return v}var Ho=j_(!0),ex=j_(!1),mc=xs(null),gc=null,wo=null,Hp=null;function Gp(){Hp=wo=gc=null}function Vp(t){var e=mc.current;Ht(mc),t._currentValue=e}function od(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Do(t,e){gc=t,Hp=wo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(oi=!0),t.firstContext=null)}function Ii(t){var e=t._currentValue;if(Hp!==t)if(t={context:t,memoizedValue:e,next:null},wo===null){if(gc===null)throw Error(Ee(308));wo=t,gc.dependencies={lanes:0,firstContext:t}}else wo=wo.next=t;return e}var Ns=null;function Wp(t){Ns===null?Ns=[t]:Ns.push(t)}function tx(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Wp(e)):(n.next=r.next,r.next=n),e.interleaved=n,Pr(t,i)}function Pr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var qr=!1;function Xp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function cs(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,wt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Pr(t,n)}return r=i.interleaved,r===null?(e.next=e,Wp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Pr(t,n)}function Hu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Pp(t,n)}}function Fm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function vc(t,e,n,i){var r=t.updateQueue;qr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,M=a;switch(d=e,p=n,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(p,h,d);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,d=typeof m=="function"?m.call(p,h,d):m,d==null)break e;h=Jt({},h,d);break e;case 2:qr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Gs|=o,t.lanes=o,t.memoizedState=h}}function Om(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var Il={},ar=xs(Il),al=xs(Il),ll=xs(Il);function Ds(t){if(t===Il)throw Error(Ee(174));return t}function Yp(t,e){switch(Ot(ll,e),Ot(al,t),Ot(ar,Il),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Bf(e,t)}Ht(ar),Ot(ar,e)}function Go(){Ht(ar),Ht(al),Ht(ll)}function ix(t){Ds(ll.current);var e=Ds(ar.current),n=Bf(e,t.type);e!==n&&(Ot(al,t),Ot(ar,n))}function qp(t){al.current===t&&(Ht(ar),Ht(al))}var qt=xs(0);function _c(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var bh=[];function $p(){for(var t=0;t<bh.length;t++)bh[t]._workInProgressVersionPrimary=null;bh.length=0}var Gu=Dr.ReactCurrentDispatcher,Rh=Dr.ReactCurrentBatchConfig,Hs=0,Zt=null,un=null,xn=null,xc=!1,ka=!1,ul=0,iS=0;function In(){throw Error(Ee(321))}function Kp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Zi(t[n],e[n]))return!1;return!0}function Zp(t,e,n,i,r,s){if(Hs=s,Zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Gu.current=t===null||t.memoizedState===null?aS:lS,t=n(i,r),ka){s=0;do{if(ka=!1,ul=0,25<=s)throw Error(Ee(301));s+=1,xn=un=null,e.updateQueue=null,Gu.current=uS,t=n(i,r)}while(ka)}if(Gu.current=yc,e=un!==null&&un.next!==null,Hs=0,xn=un=Zt=null,xc=!1,e)throw Error(Ee(300));return t}function Jp(){var t=ul!==0;return ul=0,t}function tr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Zt.memoizedState=xn=t:xn=xn.next=t,xn}function Ni(){if(un===null){var t=Zt.alternate;t=t!==null?t.memoizedState:null}else t=un.next;var e=xn===null?Zt.memoizedState:xn.next;if(e!==null)xn=e,un=t;else{if(t===null)throw Error(Ee(310));un=t,t={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},xn===null?Zt.memoizedState=xn=t:xn=xn.next=t}return xn}function cl(t,e){return typeof e=="function"?e(t):e}function Ch(t){var e=Ni(),n=e.queue;if(n===null)throw Error(Ee(311));n.lastRenderedReducer=t;var i=un,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Hs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Zt.lanes|=c,Gs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Zi(i,e.memoizedState)||(oi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Zt.lanes|=s,Gs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ph(t){var e=Ni(),n=e.queue;if(n===null)throw Error(Ee(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Zi(s,e.memoizedState)||(oi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function rx(){}function sx(t,e){var n=Zt,i=Ni(),r=e(),s=!Zi(i.memoizedState,r);if(s&&(i.memoizedState=r,oi=!0),i=i.queue,Qp(lx.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||xn!==null&&xn.memoizedState.tag&1){if(n.flags|=2048,hl(9,ax.bind(null,n,i,r,e),void 0,null),yn===null)throw Error(Ee(349));Hs&30||ox(n,e,r)}return r}function ox(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Zt.updateQueue,e===null?(e={lastEffect:null,stores:null},Zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ax(t,e,n,i){e.value=n,e.getSnapshot=i,ux(e)&&cx(t)}function lx(t,e,n){return n(function(){ux(e)&&cx(t)})}function ux(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Zi(t,n)}catch{return!0}}function cx(t){var e=Pr(t,1);e!==null&&Ki(e,t,1,-1)}function km(t){var e=tr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:t},e.queue=t,t=t.dispatch=oS.bind(null,Zt,t),[e.memoizedState,t]}function hl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Zt.updateQueue,e===null?(e={lastEffect:null,stores:null},Zt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function hx(){return Ni().memoizedState}function Vu(t,e,n,i){var r=tr();Zt.flags|=t,r.memoizedState=hl(1|e,n,void 0,i===void 0?null:i)}function Yc(t,e,n,i){var r=Ni();i=i===void 0?null:i;var s=void 0;if(un!==null){var o=un.memoizedState;if(s=o.destroy,i!==null&&Kp(i,o.deps)){r.memoizedState=hl(e,n,s,i);return}}Zt.flags|=t,r.memoizedState=hl(1|e,n,s,i)}function zm(t,e){return Vu(8390656,8,t,e)}function Qp(t,e){return Yc(2048,8,t,e)}function fx(t,e){return Yc(4,2,t,e)}function dx(t,e){return Yc(4,4,t,e)}function px(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function mx(t,e,n){return n=n!=null?n.concat([t]):null,Yc(4,4,px.bind(null,e,t),n)}function jp(){}function gx(t,e){var n=Ni();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function vx(t,e){var n=Ni();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function _x(t,e,n){return Hs&21?(Zi(n,e)||(n=w_(),Zt.lanes|=n,Gs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,oi=!0),t.memoizedState=n)}function rS(t,e){var n=Lt;Lt=n!==0&&4>n?n:4,t(!0);var i=Rh.transition;Rh.transition={};try{t(!1),e()}finally{Lt=n,Rh.transition=i}}function xx(){return Ni().memoizedState}function sS(t,e,n){var i=fs(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},yx(t))Mx(e,n);else if(n=tx(t,e,n,i),n!==null){var r=Jn();Ki(n,t,i,r),Sx(n,e,i)}}function oS(t,e,n){var i=fs(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(yx(t))Mx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Zi(a,o)){var l=e.interleaved;l===null?(r.next=r,Wp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=tx(t,e,r,i),n!==null&&(r=Jn(),Ki(n,t,i,r),Sx(n,e,i))}}function yx(t){var e=t.alternate;return t===Zt||e!==null&&e===Zt}function Mx(t,e){ka=xc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Sx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Pp(t,n)}}var yc={readContext:Ii,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},aS={readContext:Ii,useCallback:function(t,e){return tr().memoizedState=[t,e===void 0?null:e],t},useContext:Ii,useEffect:zm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Vu(4194308,4,px.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Vu(4194308,4,t,e)},useInsertionEffect:function(t,e){return Vu(4,2,t,e)},useMemo:function(t,e){var n=tr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=tr();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=sS.bind(null,Zt,t),[i.memoizedState,t]},useRef:function(t){var e=tr();return t={current:t},e.memoizedState=t},useState:km,useDebugValue:jp,useDeferredValue:function(t){return tr().memoizedState=t},useTransition:function(){var t=km(!1),e=t[0];return t=rS.bind(null,t[1]),tr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Zt,r=tr();if(Vt){if(n===void 0)throw Error(Ee(407));n=n()}else{if(n=e(),yn===null)throw Error(Ee(349));Hs&30||ox(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,zm(lx.bind(null,i,s,t),[t]),i.flags|=2048,hl(9,ax.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=tr(),e=yn.identifierPrefix;if(Vt){var n=Sr,i=Mr;n=(i&~(1<<32-$i(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ul++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=iS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},lS={readContext:Ii,useCallback:gx,useContext:Ii,useEffect:Qp,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:dx,useMemo:vx,useReducer:Ch,useRef:hx,useState:function(){return Ch(cl)},useDebugValue:jp,useDeferredValue:function(t){var e=Ni();return _x(e,un.memoizedState,t)},useTransition:function(){var t=Ch(cl)[0],e=Ni().memoizedState;return[t,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1},uS={readContext:Ii,useCallback:gx,useContext:Ii,useEffect:Qp,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:dx,useMemo:vx,useReducer:Ph,useRef:hx,useState:function(){return Ph(cl)},useDebugValue:jp,useDeferredValue:function(t){var e=Ni();return un===null?e.memoizedState=t:_x(e,un.memoizedState,t)},useTransition:function(){var t=Ph(cl)[0],e=Ni().memoizedState;return[t,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1};function zi(t,e){if(t&&t.defaultProps){e=Jt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ad(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Jt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var qc={isMounted:function(t){return(t=t._reactInternals)?$s(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Jn(),r=fs(t),s=Tr(i,r);s.payload=e,n!=null&&(s.callback=n),e=cs(t,s,r),e!==null&&(Ki(e,t,r,i),Hu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Jn(),r=fs(t),s=Tr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=cs(t,s,r),e!==null&&(Ki(e,t,r,i),Hu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Jn(),i=fs(t),r=Tr(n,i);r.tag=2,e!=null&&(r.callback=e),e=cs(t,r,i),e!==null&&(Ki(e,t,i,n),Hu(e,t,i))}};function Bm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!il(n,i)||!il(r,s):!0}function wx(t,e,n){var i=!1,r=gs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ii(s):(r=ui(e)?zs:zn.current,i=e.contextTypes,s=(i=i!=null)?zo(t,r):gs),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=qc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Hm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&qc.enqueueReplaceState(e,e.state,null)}function ld(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Xp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ii(s):(s=ui(e)?zs:zn.current,r.context=zo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ad(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&qc.enqueueReplaceState(r,r.state,null),vc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Vo(t,e){try{var n="",i=e;do n+=Oy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Lh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ud(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cS=typeof WeakMap=="function"?WeakMap:Map;function Ex(t,e,n){n=Tr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Sc||(Sc=!0,xd=i),ud(t,e)},n}function Tx(t,e,n){n=Tr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ud(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ud(t,e),typeof i!="function"&&(hs===null?hs=new Set([this]):hs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Gm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new cS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ES.bind(null,t,e,n),e.then(t,t))}function Vm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Wm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Tr(-1,1),e.tag=2,cs(n,e,1))),n.lanes|=1),t)}var hS=Dr.ReactCurrentOwner,oi=!1;function Xn(t,e,n,i){e.child=t===null?ex(e,null,n,i):Ho(e,t.child,n,i)}function Xm(t,e,n,i,r){n=n.render;var s=e.ref;return Do(e,r),i=Zp(t,e,n,i,s,r),n=Jp(),t!==null&&!oi?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Lr(t,e,r)):(Vt&&n&&kp(e),e.flags|=1,Xn(t,e,i,r),e.child)}function Ym(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!a0(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Ax(t,e,s,i,r)):(t=qu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:il,n(o,i)&&t.ref===e.ref)return Lr(t,e,r)}return e.flags|=1,t=ds(s,i),t.ref=e.ref,t.return=e,e.child=t}function Ax(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(il(s,i)&&t.ref===e.ref)if(oi=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(oi=!0);else return e.lanes=t.lanes,Lr(t,e,r)}return cd(t,e,n,i,r)}function bx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(To,di),di|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ot(To,di),di|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ot(To,di),di|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ot(To,di),di|=i;return Xn(t,e,r,n),e.child}function Rx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function cd(t,e,n,i,r){var s=ui(n)?zs:zn.current;return s=zo(e,s),Do(e,r),n=Zp(t,e,n,i,s,r),i=Jp(),t!==null&&!oi?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Lr(t,e,r)):(Vt&&i&&kp(e),e.flags|=1,Xn(t,e,n,r),e.child)}function qm(t,e,n,i,r){if(ui(n)){var s=!0;fc(e)}else s=!1;if(Do(e,r),e.stateNode===null)Wu(t,e),wx(e,n,i),ld(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ii(u):(u=ui(n)?zs:zn.current,u=zo(e,u));var c=n.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Hm(e,o,i,u),qr=!1;var d=e.memoizedState;o.state=d,vc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||li.current||qr?(typeof c=="function"&&(ad(e,n,c,i),l=e.memoizedState),(a=qr||Bm(e,n,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,nx(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:zi(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ii(l):(l=ui(n)?zs:zn.current,l=zo(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&Hm(e,o,i,l),qr=!1,d=e.memoizedState,o.state=d,vc(e,i,o,r);var m=e.memoizedState;a!==h||d!==m||li.current||qr?(typeof p=="function"&&(ad(e,n,p,i),m=e.memoizedState),(u=qr||Bm(e,n,u,i,d,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return hd(t,e,n,i,s,r)}function hd(t,e,n,i,r,s){Rx(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Im(e,n,!1),Lr(t,e,s);i=e.stateNode,hS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Ho(e,t.child,null,s),e.child=Ho(e,null,a,s)):Xn(t,e,a,s),e.memoizedState=i.state,r&&Im(e,n,!0),e.child}function Cx(t){var e=t.stateNode;e.pendingContext?Lm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Lm(t,e.context,!1),Yp(t,e.containerInfo)}function $m(t,e,n,i,r){return Bo(),Bp(r),e.flags|=256,Xn(t,e,n,i),e.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function dd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Px(t,e,n){var i=e.pendingProps,r=qt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ot(qt,r&1),t===null)return sd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Zc(o,i,0,null),t=Fs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=dd(n),e.memoizedState=fd,t):e0(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return fS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ds(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ds(a,s):(s=Fs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?dd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=fd,i}return s=t.child,t=s.sibling,i=ds(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function e0(t,e){return e=Zc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Kl(t,e,n,i){return i!==null&&Bp(i),Ho(e,t.child,null,n),t=e0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function fS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Lh(Error(Ee(422))),Kl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Zc({mode:"visible",children:i.children},r,0,null),s=Fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ho(e,t.child,null,o),e.child.memoizedState=dd(o),e.memoizedState=fd,s);if(!(e.mode&1))return Kl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ee(419)),i=Lh(s,i,void 0),Kl(t,e,o,i)}if(a=(o&t.childLanes)!==0,oi||a){if(i=yn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Pr(t,r),Ki(i,t,r,-1))}return o0(),i=Lh(Error(Ee(421))),Kl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=TS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,vi=us(r.nextSibling),_i=e,Vt=!0,Vi=null,t!==null&&(Ri[Ci++]=Mr,Ri[Ci++]=Sr,Ri[Ci++]=Bs,Mr=t.id,Sr=t.overflow,Bs=e),e=e0(e,i.children),e.flags|=4096,e)}function Km(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),od(t.return,e,n)}function Ih(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Lx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Xn(t,e,i.children,n),i=qt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Km(t,n,e);else if(t.tag===19)Km(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ot(qt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&_c(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ih(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&_c(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ih(e,!0,n,null,s);break;case"together":Ih(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Wu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Lr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Gs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Ee(153));if(e.child!==null){for(t=e.child,n=ds(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ds(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function dS(t,e,n){switch(e.tag){case 3:Cx(e),Bo();break;case 5:ix(e);break;case 1:ui(e.type)&&fc(e);break;case 4:Yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ot(mc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ot(qt,qt.current&1),e.flags|=128,null):n&e.child.childLanes?Px(t,e,n):(Ot(qt,qt.current&1),t=Lr(t,e,n),t!==null?t.sibling:null);Ot(qt,qt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Lx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ot(qt,qt.current),i)break;return null;case 22:case 23:return e.lanes=0,bx(t,e,n)}return Lr(t,e,n)}var Ix,pd,Nx,Dx;Ix=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};pd=function(){};Nx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Ds(ar.current);var s=null;switch(n){case"input":r=Ff(t,r),i=Ff(t,i),s=[];break;case"select":r=Jt({},r,{value:void 0}),i=Jt({},i,{value:void 0}),s=[];break;case"textarea":r=zf(t,r),i=zf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=cc)}Hf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Za.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Za.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&zt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Dx=function(t,e,n,i){n!==i&&(e.flags|=4)};function ha(t,e){if(!Vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function pS(t,e,n){var i=e.pendingProps;switch(zp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(e),null;case 1:return ui(e.type)&&hc(),Nn(e),null;case 3:return i=e.stateNode,Go(),Ht(li),Ht(zn),$p(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ql(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Vi!==null&&(Sd(Vi),Vi=null))),pd(t,e),Nn(e),null;case 5:qp(e);var r=Ds(ll.current);if(n=e.type,t!==null&&e.stateNode!=null)Nx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return Nn(e),null}if(t=Ds(ar.current),ql(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[rr]=e,i[ol]=s,t=(e.mode&1)!==0,n){case"dialog":zt("cancel",i),zt("close",i);break;case"iframe":case"object":case"embed":zt("load",i);break;case"video":case"audio":for(r=0;r<Aa.length;r++)zt(Aa[r],i);break;case"source":zt("error",i);break;case"img":case"image":case"link":zt("error",i),zt("load",i);break;case"details":zt("toggle",i);break;case"input":rm(i,s),zt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},zt("invalid",i);break;case"textarea":om(i,s),zt("invalid",i)}Hf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Yl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Yl(i.textContent,a,t),r=["children",""+a]):Za.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&zt("scroll",i)}switch(n){case"input":kl(i),sm(i,s,!0);break;case"textarea":kl(i),am(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=cc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=l_(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[rr]=e,t[ol]=i,Ix(t,e,!1,!1),e.stateNode=t;e:{switch(o=Gf(n,i),n){case"dialog":zt("cancel",t),zt("close",t),r=i;break;case"iframe":case"object":case"embed":zt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Aa.length;r++)zt(Aa[r],t);r=i;break;case"source":zt("error",t),r=i;break;case"img":case"image":case"link":zt("error",t),zt("load",t),r=i;break;case"details":zt("toggle",t),r=i;break;case"input":rm(t,i),r=Ff(t,i),zt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Jt({},i,{value:void 0}),zt("invalid",t);break;case"textarea":om(t,i),r=zf(t,i),zt("invalid",t);break;default:r=i}Hf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?h_(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&u_(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ja(t,l):typeof l=="number"&&Ja(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Za.hasOwnProperty(s)?l!=null&&s==="onScroll"&&zt("scroll",t):l!=null&&Ep(t,s,l,o))}switch(n){case"input":kl(t),sm(t,i,!1);break;case"textarea":kl(t),am(t);break;case"option":i.value!=null&&t.setAttribute("value",""+ms(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Po(t,!!i.multiple,s,!1):i.defaultValue!=null&&Po(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=cc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Nn(e),null;case 6:if(t&&e.stateNode!=null)Dx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(n=Ds(ll.current),Ds(ar.current),ql(e)){if(i=e.stateNode,n=e.memoizedProps,i[rr]=e,(s=i.nodeValue!==n)&&(t=_i,t!==null))switch(t.tag){case 3:Yl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Yl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[rr]=e,e.stateNode=i}return Nn(e),null;case 13:if(Ht(qt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Vt&&vi!==null&&e.mode&1&&!(e.flags&128))Q_(),Bo(),e.flags|=98560,s=!1;else if(s=ql(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[rr]=e}else Bo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Nn(e),s=!1}else Vi!==null&&(Sd(Vi),Vi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||qt.current&1?fn===0&&(fn=3):o0())),e.updateQueue!==null&&(e.flags|=4),Nn(e),null);case 4:return Go(),pd(t,e),t===null&&rl(e.stateNode.containerInfo),Nn(e),null;case 10:return Vp(e.type._context),Nn(e),null;case 17:return ui(e.type)&&hc(),Nn(e),null;case 19:if(Ht(qt),s=e.memoizedState,s===null)return Nn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ha(s,!1);else{if(fn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=_c(t),o!==null){for(e.flags|=128,ha(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ot(qt,qt.current&1|2),e.child}t=t.sibling}s.tail!==null&&en()>Wo&&(e.flags|=128,i=!0,ha(s,!1),e.lanes=4194304)}else{if(!i)if(t=_c(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ha(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Vt)return Nn(e),null}else 2*en()-s.renderingStartTime>Wo&&n!==1073741824&&(e.flags|=128,i=!0,ha(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=en(),e.sibling=null,n=qt.current,Ot(qt,i?n&1|2:n&1),e):(Nn(e),null);case 22:case 23:return s0(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?di&1073741824&&(Nn(e),e.subtreeFlags&6&&(e.flags|=8192)):Nn(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function mS(t,e){switch(zp(e),e.tag){case 1:return ui(e.type)&&hc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Go(),Ht(li),Ht(zn),$p(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return qp(e),null;case 13:if(Ht(qt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));Bo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ht(qt),null;case 4:return Go(),null;case 10:return Vp(e.type._context),null;case 22:case 23:return s0(),null;case 24:return null;default:return null}}var Zl=!1,Fn=!1,gS=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Eo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){jt(t,e,i)}else n.current=null}function md(t,e,n){try{n()}catch(i){jt(t,e,i)}}var Zm=!1;function vS(t,e){if(Qf=ac,t=z_(),Op(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(jf={focusedElem:t,selectionRange:n},ac=!1,Be=e;Be!==null;)if(e=Be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Be=t;else for(;Be!==null;){e=Be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,v=m.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:zi(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(y){jt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}return m=Zm,Zm=!1,m}function za(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&md(e,n,s)}r=r.next}while(r!==i)}}function $c(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function gd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Ux(t){var e=t.alternate;e!==null&&(t.alternate=null,Ux(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[rr],delete e[ol],delete e[nd],delete e[jM],delete e[eS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Fx(t){return t.tag===5||t.tag===3||t.tag===4}function Jm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Fx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=cc));else if(i!==4&&(t=t.child,t!==null))for(vd(t,e,n),t=t.sibling;t!==null;)vd(t,e,n),t=t.sibling}function _d(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(_d(t,e,n),t=t.sibling;t!==null;)_d(t,e,n),t=t.sibling}var wn=null,Hi=!1;function Or(t,e,n){for(n=n.child;n!==null;)Ox(t,e,n),n=n.sibling}function Ox(t,e,n){if(or&&typeof or.onCommitFiberUnmount=="function")try{or.onCommitFiberUnmount(Bc,n)}catch{}switch(n.tag){case 5:Fn||Eo(n,e);case 6:var i=wn,r=Hi;wn=null,Or(t,e,n),wn=i,Hi=r,wn!==null&&(Hi?(t=wn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):wn.removeChild(n.stateNode));break;case 18:wn!==null&&(Hi?(t=wn,n=n.stateNode,t.nodeType===8?Th(t.parentNode,n):t.nodeType===1&&Th(t,n),tl(t)):Th(wn,n.stateNode));break;case 4:i=wn,r=Hi,wn=n.stateNode.containerInfo,Hi=!0,Or(t,e,n),wn=i,Hi=r;break;case 0:case 11:case 14:case 15:if(!Fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&md(n,e,o),r=r.next}while(r!==i)}Or(t,e,n);break;case 1:if(!Fn&&(Eo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){jt(n,e,a)}Or(t,e,n);break;case 21:Or(t,e,n);break;case 22:n.mode&1?(Fn=(i=Fn)||n.memoizedState!==null,Or(t,e,n),Fn=i):Or(t,e,n);break;default:Or(t,e,n)}}function Qm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new gS),e.forEach(function(i){var r=AS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ui(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:wn=a.stateNode,Hi=!1;break e;case 3:wn=a.stateNode.containerInfo,Hi=!0;break e;case 4:wn=a.stateNode.containerInfo,Hi=!0;break e}a=a.return}if(wn===null)throw Error(Ee(160));Ox(s,o,r),wn=null,Hi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){jt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)kx(e,t),e=e.sibling}function kx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ui(e,t),Qi(t),i&4){try{za(3,t,t.return),$c(3,t)}catch(M){jt(t,t.return,M)}try{za(5,t,t.return)}catch(M){jt(t,t.return,M)}}break;case 1:Ui(e,t),Qi(t),i&512&&n!==null&&Eo(n,n.return);break;case 5:if(Ui(e,t),Qi(t),i&512&&n!==null&&Eo(n,n.return),t.flags&32){var r=t.stateNode;try{Ja(r,"")}catch(M){jt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&o_(r,s),Gf(a,o);var u=Gf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?h_(r,h):c==="dangerouslySetInnerHTML"?u_(r,h):c==="children"?Ja(r,h):Ep(r,c,h,u)}switch(a){case"input":Of(r,s);break;case"textarea":a_(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Po(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Po(r,!!s.multiple,s.defaultValue,!0):Po(r,!!s.multiple,s.multiple?[]:"",!1))}r[ol]=s}catch(M){jt(t,t.return,M)}}break;case 6:if(Ui(e,t),Qi(t),i&4){if(t.stateNode===null)throw Error(Ee(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){jt(t,t.return,M)}}break;case 3:if(Ui(e,t),Qi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{tl(e.containerInfo)}catch(M){jt(t,t.return,M)}break;case 4:Ui(e,t),Qi(t);break;case 13:Ui(e,t),Qi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(i0=en())),i&4&&Qm(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(Fn=(u=Fn)||c,Ui(e,t),Fn=u):Ui(e,t),Qi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Be=t,c=t.child;c!==null;){for(h=Be=c;Be!==null;){switch(d=Be,p=d.child,d.tag){case 0:case 11:case 14:case 15:za(4,d,d.return);break;case 1:Eo(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){jt(i,n,M)}}break;case 5:Eo(d,d.return);break;case 22:if(d.memoizedState!==null){eg(h);continue}}p!==null?(p.return=d,Be=p):eg(h)}c=c.sibling}e:for(c=null,h=t;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=c_("display",o))}catch(M){jt(t,t.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){jt(t,t.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ui(e,t),Qi(t),i&4&&Qm(t);break;case 21:break;default:Ui(e,t),Qi(t)}}function Qi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Fx(n)){var i=n;break e}n=n.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ja(r,""),i.flags&=-33);var s=Jm(t);_d(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Jm(t);vd(t,a,o);break;default:throw Error(Ee(161))}}catch(l){jt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function _S(t,e,n){Be=t,zx(t)}function zx(t,e,n){for(var i=(t.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Zl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Fn;a=Zl;var u=Fn;if(Zl=o,(Fn=l)&&!u)for(Be=r;Be!==null;)o=Be,l=o.child,o.tag===22&&o.memoizedState!==null?tg(r):l!==null?(l.return=o,Be=l):tg(r);for(;s!==null;)Be=s,zx(s),s=s.sibling;Be=r,Zl=a,Fn=u}jm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):jm(t)}}function jm(t){for(;Be!==null;){var e=Be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Fn||$c(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:zi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Om(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Om(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&tl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}Fn||e.flags&512&&gd(e)}catch(d){jt(e,e.return,d)}}if(e===t){Be=null;break}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}}function eg(t){for(;Be!==null;){var e=Be;if(e===t){Be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Be=n;break}Be=e.return}}function tg(t){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{$c(4,e)}catch(l){jt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){jt(e,r,l)}}var s=e.return;try{gd(e)}catch(l){jt(e,s,l)}break;case 5:var o=e.return;try{gd(e)}catch(l){jt(e,o,l)}}}catch(l){jt(e,e.return,l)}if(e===t){Be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Be=a;break}Be=e.return}}var xS=Math.ceil,Mc=Dr.ReactCurrentDispatcher,t0=Dr.ReactCurrentOwner,Li=Dr.ReactCurrentBatchConfig,wt=0,yn=null,an=null,An=0,di=0,To=xs(0),fn=0,fl=null,Gs=0,Kc=0,n0=0,Ba=null,si=null,i0=0,Wo=1/0,_r=null,Sc=!1,xd=null,hs=null,Jl=!1,ns=null,wc=0,Ha=0,yd=null,Xu=-1,Yu=0;function Jn(){return wt&6?en():Xu!==-1?Xu:Xu=en()}function fs(t){return t.mode&1?wt&2&&An!==0?An&-An:nS.transition!==null?(Yu===0&&(Yu=w_()),Yu):(t=Lt,t!==0||(t=window.event,t=t===void 0?16:P_(t.type)),t):1}function Ki(t,e,n,i){if(50<Ha)throw Ha=0,yd=null,Error(Ee(185));Cl(t,n,i),(!(wt&2)||t!==yn)&&(t===yn&&(!(wt&2)&&(Kc|=n),fn===4&&jr(t,An)),ci(t,i),n===1&&wt===0&&!(e.mode&1)&&(Wo=en()+500,Xc&&ys()))}function ci(t,e){var n=t.callbackNode;nM(t,e);var i=oc(t,t===yn?An:0);if(i===0)n!==null&&cm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&cm(n),e===1)t.tag===0?tS(ng.bind(null,t)):K_(ng.bind(null,t)),JM(function(){!(wt&6)&&ys()}),n=null;else{switch(E_(i)){case 1:n=Cp;break;case 4:n=M_;break;case 16:n=sc;break;case 536870912:n=S_;break;default:n=sc}n=qx(n,Bx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Bx(t,e){if(Xu=-1,Yu=0,wt&6)throw Error(Ee(327));var n=t.callbackNode;if(Uo()&&t.callbackNode!==n)return null;var i=oc(t,t===yn?An:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Ec(t,i);else{e=i;var r=wt;wt|=2;var s=Gx();(yn!==t||An!==e)&&(_r=null,Wo=en()+500,Us(t,e));do try{SS();break}catch(a){Hx(t,a)}while(!0);Gp(),Mc.current=s,wt=r,an!==null?e=0:(yn=null,An=0,e=fn)}if(e!==0){if(e===2&&(r=qf(t),r!==0&&(i=r,e=Md(t,r))),e===1)throw n=fl,Us(t,0),jr(t,i),ci(t,en()),n;if(e===6)jr(t,i);else{if(r=t.current.alternate,!(i&30)&&!yS(r)&&(e=Ec(t,i),e===2&&(s=qf(t),s!==0&&(i=s,e=Md(t,s))),e===1))throw n=fl,Us(t,0),jr(t,i),ci(t,en()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:Ls(t,si,_r);break;case 3:if(jr(t,i),(i&130023424)===i&&(e=i0+500-en(),10<e)){if(oc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Jn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=td(Ls.bind(null,t,si,_r),e);break}Ls(t,si,_r);break;case 4:if(jr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-$i(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=en()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*xS(i/1960))-i,10<i){t.timeoutHandle=td(Ls.bind(null,t,si,_r),i);break}Ls(t,si,_r);break;case 5:Ls(t,si,_r);break;default:throw Error(Ee(329))}}}return ci(t,en()),t.callbackNode===n?Bx.bind(null,t):null}function Md(t,e){var n=Ba;return t.current.memoizedState.isDehydrated&&(Us(t,e).flags|=256),t=Ec(t,e),t!==2&&(e=si,si=n,e!==null&&Sd(e)),t}function Sd(t){si===null?si=t:si.push.apply(si,t)}function yS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Zi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function jr(t,e){for(e&=~n0,e&=~Kc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-$i(e),i=1<<n;t[n]=-1,e&=~i}}function ng(t){if(wt&6)throw Error(Ee(327));Uo();var e=oc(t,0);if(!(e&1))return ci(t,en()),null;var n=Ec(t,e);if(t.tag!==0&&n===2){var i=qf(t);i!==0&&(e=i,n=Md(t,i))}if(n===1)throw n=fl,Us(t,0),jr(t,e),ci(t,en()),n;if(n===6)throw Error(Ee(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ls(t,si,_r),ci(t,en()),null}function r0(t,e){var n=wt;wt|=1;try{return t(e)}finally{wt=n,wt===0&&(Wo=en()+500,Xc&&ys())}}function Vs(t){ns!==null&&ns.tag===0&&!(wt&6)&&Uo();var e=wt;wt|=1;var n=Li.transition,i=Lt;try{if(Li.transition=null,Lt=1,t)return t()}finally{Lt=i,Li.transition=n,wt=e,!(wt&6)&&ys()}}function s0(){di=To.current,Ht(To)}function Us(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,ZM(n)),an!==null)for(n=an.return;n!==null;){var i=n;switch(zp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&hc();break;case 3:Go(),Ht(li),Ht(zn),$p();break;case 5:qp(i);break;case 4:Go();break;case 13:Ht(qt);break;case 19:Ht(qt);break;case 10:Vp(i.type._context);break;case 22:case 23:s0()}n=n.return}if(yn=t,an=t=ds(t.current,null),An=di=e,fn=0,fl=null,n0=Kc=Gs=0,si=Ba=null,Ns!==null){for(e=0;e<Ns.length;e++)if(n=Ns[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Ns=null}return t}function Hx(t,e){do{var n=an;try{if(Gp(),Gu.current=yc,xc){for(var i=Zt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}xc=!1}if(Hs=0,xn=un=Zt=null,ka=!1,ul=0,t0.current=null,n===null||n.return===null){fn=1,fl=e,an=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=An,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Vm(o);if(p!==null){p.flags&=-257,Wm(p,o,a,s,e),p.mode&1&&Gm(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){Gm(s,u,e),o0();break e}l=Error(Ee(426))}}else if(Vt&&a.mode&1){var v=Vm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Wm(v,o,a,s,e),Bp(Vo(l,a));break e}}s=l=Vo(l,a),fn!==4&&(fn=2),Ba===null?Ba=[s]:Ba.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Ex(s,l,e);Fm(s,f);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(hs===null||!hs.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Tx(s,a,e);Fm(s,y);break e}}s=s.return}while(s!==null)}Wx(n)}catch(w){e=w,an===n&&n!==null&&(an=n=n.return);continue}break}while(!0)}function Gx(){var t=Mc.current;return Mc.current=yc,t===null?yc:t}function o0(){(fn===0||fn===3||fn===2)&&(fn=4),yn===null||!(Gs&268435455)&&!(Kc&268435455)||jr(yn,An)}function Ec(t,e){var n=wt;wt|=2;var i=Gx();(yn!==t||An!==e)&&(_r=null,Us(t,e));do try{MS();break}catch(r){Hx(t,r)}while(!0);if(Gp(),wt=n,Mc.current=i,an!==null)throw Error(Ee(261));return yn=null,An=0,fn}function MS(){for(;an!==null;)Vx(an)}function SS(){for(;an!==null&&!qy();)Vx(an)}function Vx(t){var e=Yx(t.alternate,t,di);t.memoizedProps=t.pendingProps,e===null?Wx(t):an=e,t0.current=null}function Wx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=mS(n,e),n!==null){n.flags&=32767,an=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{fn=6,an=null;return}}else if(n=pS(n,e,di),n!==null){an=n;return}if(e=e.sibling,e!==null){an=e;return}an=e=t}while(e!==null);fn===0&&(fn=5)}function Ls(t,e,n){var i=Lt,r=Li.transition;try{Li.transition=null,Lt=1,wS(t,e,n,i)}finally{Li.transition=r,Lt=i}return null}function wS(t,e,n,i){do Uo();while(ns!==null);if(wt&6)throw Error(Ee(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ee(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(iM(t,s),t===yn&&(an=yn=null,An=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Jl||(Jl=!0,qx(sc,function(){return Uo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Li.transition,Li.transition=null;var o=Lt;Lt=1;var a=wt;wt|=4,t0.current=null,vS(t,n),kx(n,t),VM(jf),ac=!!Qf,jf=Qf=null,t.current=n,_S(n),$y(),wt=a,Lt=o,Li.transition=s}else t.current=n;if(Jl&&(Jl=!1,ns=t,wc=r),s=t.pendingLanes,s===0&&(hs=null),Jy(n.stateNode),ci(t,en()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Sc)throw Sc=!1,t=xd,xd=null,t;return wc&1&&t.tag!==0&&Uo(),s=t.pendingLanes,s&1?t===yd?Ha++:(Ha=0,yd=t):Ha=0,ys(),null}function Uo(){if(ns!==null){var t=E_(wc),e=Li.transition,n=Lt;try{if(Li.transition=null,Lt=16>t?16:t,ns===null)var i=!1;else{if(t=ns,ns=null,wc=0,wt&6)throw Error(Ee(331));var r=wt;for(wt|=4,Be=t.current;Be!==null;){var s=Be,o=s.child;if(Be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Be=u;Be!==null;){var c=Be;switch(c.tag){case 0:case 11:case 15:za(8,c,s)}var h=c.child;if(h!==null)h.return=c,Be=h;else for(;Be!==null;){c=Be;var d=c.sibling,p=c.return;if(Ux(c),c===u){Be=null;break}if(d!==null){d.return=p,Be=d;break}Be=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Be=o;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:za(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Be=f;break e}Be=s.return}}var g=t.current;for(Be=g;Be!==null;){o=Be;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Be=x;else e:for(o=g;Be!==null;){if(a=Be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:$c(9,a)}}catch(w){jt(a,a.return,w)}if(a===o){Be=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Be=y;break e}Be=a.return}}if(wt=r,ys(),or&&typeof or.onPostCommitFiberRoot=="function")try{or.onPostCommitFiberRoot(Bc,t)}catch{}i=!0}return i}finally{Lt=n,Li.transition=e}}return!1}function ig(t,e,n){e=Vo(n,e),e=Ex(t,e,1),t=cs(t,e,1),e=Jn(),t!==null&&(Cl(t,1,e),ci(t,e))}function jt(t,e,n){if(t.tag===3)ig(t,t,n);else for(;e!==null;){if(e.tag===3){ig(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(hs===null||!hs.has(i))){t=Vo(n,t),t=Tx(e,t,1),e=cs(e,t,1),t=Jn(),e!==null&&(Cl(e,1,t),ci(e,t));break}}e=e.return}}function ES(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Jn(),t.pingedLanes|=t.suspendedLanes&n,yn===t&&(An&n)===n&&(fn===4||fn===3&&(An&130023424)===An&&500>en()-i0?Us(t,0):n0|=n),ci(t,e)}function Xx(t,e){e===0&&(t.mode&1?(e=Hl,Hl<<=1,!(Hl&130023424)&&(Hl=4194304)):e=1);var n=Jn();t=Pr(t,e),t!==null&&(Cl(t,e,n),ci(t,n))}function TS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Xx(t,n)}function AS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),Xx(t,n)}var Yx;Yx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||li.current)oi=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return oi=!1,dS(t,e,n);oi=!!(t.flags&131072)}else oi=!1,Vt&&e.flags&1048576&&Z_(e,pc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Wu(t,e),t=e.pendingProps;var r=zo(e,zn.current);Do(e,n),r=Zp(null,e,i,t,r,n);var s=Jp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ui(i)?(s=!0,fc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Xp(e),r.updater=qc,e.stateNode=r,r._reactInternals=e,ld(e,i,t,n),e=hd(null,e,i,!0,s,n)):(e.tag=0,Vt&&s&&kp(e),Xn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Wu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=RS(i),t=zi(i,t),r){case 0:e=cd(null,e,i,t,n);break e;case 1:e=qm(null,e,i,t,n);break e;case 11:e=Xm(null,e,i,t,n);break e;case 14:e=Ym(null,e,i,zi(i.type,t),n);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),cd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),qm(t,e,i,r,n);case 3:e:{if(Cx(e),t===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,nx(t,e),vc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Vo(Error(Ee(423)),e),e=$m(t,e,i,n,r);break e}else if(i!==r){r=Vo(Error(Ee(424)),e),e=$m(t,e,i,n,r);break e}else for(vi=us(e.stateNode.containerInfo.firstChild),_i=e,Vt=!0,Vi=null,n=ex(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Bo(),i===r){e=Lr(t,e,n);break e}Xn(t,e,i,n)}e=e.child}return e;case 5:return ix(e),t===null&&sd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,ed(i,r)?o=null:s!==null&&ed(i,s)&&(e.flags|=32),Rx(t,e),Xn(t,e,o,n),e.child;case 6:return t===null&&sd(e),null;case 13:return Px(t,e,n);case 4:return Yp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ho(e,null,i,n):Xn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Xm(t,e,i,r,n);case 7:return Xn(t,e,e.pendingProps,n),e.child;case 8:return Xn(t,e,e.pendingProps.children,n),e.child;case 12:return Xn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ot(mc,i._currentValue),i._currentValue=o,s!==null)if(Zi(s.value,o)){if(s.children===r.children&&!li.current){e=Lr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Tr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),od(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ee(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),od(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Xn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Do(e,n),r=Ii(r),i=i(r),e.flags|=1,Xn(t,e,i,n),e.child;case 14:return i=e.type,r=zi(i,e.pendingProps),r=zi(i.type,r),Ym(t,e,i,r,n);case 15:return Ax(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Wu(t,e),e.tag=1,ui(i)?(t=!0,fc(e)):t=!1,Do(e,n),wx(e,i,r),ld(e,i,r,n),hd(null,e,i,!0,t,n);case 19:return Lx(t,e,n);case 22:return bx(t,e,n)}throw Error(Ee(156,e.tag))};function qx(t,e){return y_(t,e)}function bS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(t,e,n,i){return new bS(t,e,n,i)}function a0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function RS(t){if(typeof t=="function")return a0(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ap)return 11;if(t===bp)return 14}return 2}function ds(t,e){var n=t.alternate;return n===null?(n=Pi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function qu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")a0(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case mo:return Fs(n.children,r,s,e);case Tp:o=8,r|=8;break;case If:return t=Pi(12,n,e,r|2),t.elementType=If,t.lanes=s,t;case Nf:return t=Pi(13,n,e,r),t.elementType=Nf,t.lanes=s,t;case Df:return t=Pi(19,n,e,r),t.elementType=Df,t.lanes=s,t;case i_:return Zc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case t_:o=10;break e;case n_:o=9;break e;case Ap:o=11;break e;case bp:o=14;break e;case Yr:o=16,i=null;break e}throw Error(Ee(130,t==null?t:typeof t,""))}return e=Pi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Fs(t,e,n,i){return t=Pi(7,t,i,e),t.lanes=n,t}function Zc(t,e,n,i){return t=Pi(22,t,i,e),t.elementType=i_,t.lanes=n,t.stateNode={isHidden:!1},t}function Nh(t,e,n){return t=Pi(6,t,null,e),t.lanes=n,t}function Dh(t,e,n){return e=Pi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function CS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ph(0),this.expirationTimes=ph(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ph(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function l0(t,e,n,i,r,s,o,a,l){return t=new CS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Pi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xp(s),t}function PS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:po,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function $x(t){if(!t)return gs;t=t._reactInternals;e:{if($s(t)!==t||t.tag!==1)throw Error(Ee(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ui(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(t.tag===1){var n=t.type;if(ui(n))return $_(t,n,e)}return e}function Kx(t,e,n,i,r,s,o,a,l){return t=l0(n,i,!0,t,r,s,o,a,l),t.context=$x(null),n=t.current,i=Jn(),r=fs(n),s=Tr(i,r),s.callback=e??null,cs(n,s,r),t.current.lanes=r,Cl(t,r,i),ci(t,i),t}function Jc(t,e,n,i){var r=e.current,s=Jn(),o=fs(r);return n=$x(n),e.context===null?e.context=n:e.pendingContext=n,e=Tr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=cs(r,e,o),t!==null&&(Ki(t,r,o,s),Hu(t,r,o)),o}function Tc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function rg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function u0(t,e){rg(t,e),(t=t.alternate)&&rg(t,e)}function LS(){return null}var Zx=typeof reportError=="function"?reportError:function(t){console.error(t)};function c0(t){this._internalRoot=t}Qc.prototype.render=c0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ee(409));Jc(t,e,null,null)};Qc.prototype.unmount=c0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Vs(function(){Jc(null,t,null,null)}),e[Cr]=null}};function Qc(t){this._internalRoot=t}Qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=b_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Qr.length&&e!==0&&e<Qr[n].priority;n++);Qr.splice(n,0,t),n===0&&C_(t)}};function h0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function jc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function sg(){}function IS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Tc(o);s.call(u)}}var o=Kx(e,i,t,0,null,!1,!1,"",sg);return t._reactRootContainer=o,t[Cr]=o.current,rl(t.nodeType===8?t.parentNode:t),Vs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Tc(l);a.call(u)}}var l=l0(t,0,!1,null,null,!1,!1,"",sg);return t._reactRootContainer=l,t[Cr]=l.current,rl(t.nodeType===8?t.parentNode:t),Vs(function(){Jc(e,l,n,i)}),l}function eh(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Tc(o);a.call(l)}}Jc(e,o,t,r)}else o=IS(n,e,t,r,i);return Tc(o)}T_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ta(e.pendingLanes);n!==0&&(Pp(e,n|1),ci(e,en()),!(wt&6)&&(Wo=en()+500,ys()))}break;case 13:Vs(function(){var i=Pr(t,1);if(i!==null){var r=Jn();Ki(i,t,1,r)}}),u0(t,1)}};Lp=function(t){if(t.tag===13){var e=Pr(t,134217728);if(e!==null){var n=Jn();Ki(e,t,134217728,n)}u0(t,134217728)}};A_=function(t){if(t.tag===13){var e=fs(t),n=Pr(t,e);if(n!==null){var i=Jn();Ki(n,t,e,i)}u0(t,e)}};b_=function(){return Lt};R_=function(t,e){var n=Lt;try{return Lt=t,e()}finally{Lt=n}};Wf=function(t,e,n){switch(e){case"input":if(Of(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Wc(i);if(!r)throw Error(Ee(90));s_(i),Of(i,r)}}}break;case"textarea":a_(t,n);break;case"select":e=n.value,e!=null&&Po(t,!!n.multiple,e,!1)}};p_=r0;m_=Vs;var NS={usingClientEntryPoint:!1,Events:[Ll,xo,Wc,f_,d_,r0]},fa={findFiberByHostInstance:Is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:fa.bundleType,version:fa.version,rendererPackageName:fa.rendererPackageName,rendererConfig:fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=__(t),t===null?null:t.stateNode},findFiberByHostInstance:fa.findFiberByHostInstance||LS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{Bc=Ql.inject(DS),or=Ql}catch{}}Si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NS;Si.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h0(e))throw Error(Ee(200));return PS(t,e,null,n)};Si.createRoot=function(t,e){if(!h0(t))throw Error(Ee(299));var n=!1,i="",r=Zx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=l0(t,1,!1,null,null,n,!1,i,r),t[Cr]=e.current,rl(t.nodeType===8?t.parentNode:t),new c0(e)};Si.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ee(188)):(t=Object.keys(t).join(","),Error(Ee(268,t)));return t=__(e),t=t===null?null:t.stateNode,t};Si.flushSync=function(t){return Vs(t)};Si.hydrate=function(t,e,n){if(!jc(e))throw Error(Ee(200));return eh(null,t,e,!0,n)};Si.hydrateRoot=function(t,e,n){if(!h0(t))throw Error(Ee(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Zx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Kx(e,null,t,1,n??null,r,!1,s,o),t[Cr]=e.current,rl(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Qc(e)};Si.render=function(t,e,n){if(!jc(e))throw Error(Ee(200));return eh(null,t,e,!1,n)};Si.unmountComponentAtNode=function(t){if(!jc(t))throw Error(Ee(40));return t._reactRootContainer?(Vs(function(){eh(null,null,t,!1,function(){t._reactRootContainer=null,t[Cr]=null})}),!0):!1};Si.unstable_batchedUpdates=r0;Si.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!jc(n))throw Error(Ee(200));if(t==null||t._reactInternals===void 0)throw Error(Ee(38));return eh(t,e,n,!1,i)};Si.version="18.3.1-next-f1338f8080-20240426";function Jx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jx)}catch(t){console.error(t)}}Jx(),Jv.exports=Si;var US=Jv.exports,Qx,og=US;Qx=og.createRoot,og.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const f0="187",FS=0,ag=1,OS=2,$u=1,jx=2,ba=3,Ws=0,Qn=1,qn=2,Os=0,Ga=1,dl=2,lg=3,ug=4,kS=5,fo=100,zS=101,BS=102,HS=103,GS=104,VS=200,WS=201,XS=202,YS=203,e1=204,t1=205,qS=206,$S=207,KS=208,ZS=209,JS=210,QS=211,jS=212,ew=213,tw=214,wd=0,Ed=1,Td=2,pl=3,Ad=4,bd=5,Rd=6,Cd=7,th=0,nw=1,iw=2,Ar=0,d0=1,p0=2,m0=3,nh=4,g0=5,v0=6,_0=7,n1=300,Xo=301,ml=302,Uh=303,Fh=304,gl=1e3,wr=1001,Pd=1002,Tn=1003,rw=1004,jl=1005,ai=1006,Oh=1007,is=1008,gi=1009,i1=1010,r1=1011,vl=1012,x0=1013,ur=1014,Yi=1015,jn=1016,y0=1017,M0=1018,Yo=1020,s1=35902,o1=35899,a1=1021,l1=1022,sr=1023,vs=1026,rs=1027,S0=1028,w0=1029,Xs=1030,E0=1031,T0=1033,Ku=33776,Zu=33777,Ju=33778,Qu=33779,Ld=35840,Id=35841,Nd=35842,Dd=35843,Ud=36196,Fd=37492,Od=37496,kd=37488,zd=37489,Ac=37490,Bd=37491,Hd=37808,Gd=37809,Vd=37810,Wd=37811,Xd=37812,Yd=37813,qd=37814,$d=37815,Kd=37816,Zd=37817,Jd=37818,Qd=37819,jd=37820,ep=37821,tp=36492,np=36494,ip=36495,rp=36283,sp=36284,bc=36285,op=36286,sw=3200,qo=0,ow=1,es="",hn="srgb",Rc="srgb-linear",Cc="linear",Ct="srgb",kh=7680,aw=519,lw=512,uw=513,cw=514,u1=515,hw=516,fw=517,c1=518,h1=519,dw=35044,zh=35048,cg="300 es",qi=2e3,_l=2001;function pw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Pc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mw(){const t=Pc("canvas");return t.style.display="block",t}const hg={};function fg(...t){const e="THREE."+t.shift();console.log(e,...t)}function f1(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=f1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Tt(...t){t=f1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ju(...t){const e=t.join(" ");e in hg||(hg[e]=!0,tt(...t))}function gw(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const vw={[wd]:wd,[Td]:Rd,[Ad]:Ad,[pl]:bd,[Ed]:Ed,[Rd]:Td,[Cd]:Cd,[bd]:pl};class Ks{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dg=1234567;const Va=Math.PI/180,xl=180/Math.PI;function Zs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[t&255]+Dn[t>>8&255]+Dn[t>>16&255]+Dn[t>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ct(t,e,n){return Math.max(e,Math.min(n,t))}function A0(t,e){return(t%e+e)%e}function _w(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function xw(t,e,n){return t!==e?(n-t)/(e-t):0}function Wa(t,e,n){return(1-n)*t+n*e}function yw(t,e,n,i){return Wa(t,e,1-Math.exp(-n*i))}function Mw(t,e=1){return e-Math.abs(A0(t,e*2)-e)}function Sw(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function ww(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Ew(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Tw(t,e){return t+Math.random()*(e-t)}function Aw(t){return t*(.5-Math.random())}function bw(t){t!==void 0&&(dg=t);let e=dg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rw(t){return t*Va}function Cw(t){return t*xl}function Pw(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Lw(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function d1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Iw(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":t.set(a*c,l*h,l*d,a*u);break;case"YZY":t.set(l*d,a*c,l*h,a*u);break;case"ZXZ":t.set(l*h,l*d,a*c,a*u);break;case"XZX":t.set(a*c,l*m,l*p,a*u);break;case"YXY":t.set(l*p,a*c,l*m,a*u);break;case"ZYZ":t.set(l*m,l*p,a*c,a*u);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function b0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function p1(t,e){if(e.constructor===Float32Array)return t;const n=b0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function m1(t,e){if(e.constructor===Float32Array)return t;const n=b0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const ih={DEG2RAD:Va,RAD2DEG:xl,generateUUID:Zs,clamp:ct,euclideanModulo:A0,mapLinear:_w,inverseLerp:xw,lerp:Wa,damp:yw,pingpong:Mw,smoothstep:Sw,smootherstep:ww,randInt:Ew,randFloat:Tw,randFloatSpread:Aw,seededRandom:bw,degToRad:Rw,radToDeg:Cw,isPowerOfTwo:Pw,ceilPowerOfTwo:Lw,floorPowerOfTwo:d1,setQuaternionFromProperEuler:Iw,normalize:m1,denormalize:p1},W0=class W0{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};W0.prototype.isVector2=!0;let he=W0;class Kn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==d||u!==p||c!==m){let v=l*d+u*p+c*m+h*M;v<0&&(d=-d,p=-p,m=-m,M=-M,v=-v);let f=1-a;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);f=Math.sin(f*g)/x,a=Math.sin(a*g)/x,l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+M*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+M*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[n]=a*m+c*h+l*p-u*d,e[n+1]=l*m+c*d+u*h-a*p,e[n+2]=u*m+c*p+a*d-l*h,e[n+3]=c*m-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"YXZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"ZXY":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"ZYX":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"YZX":this._x=d*c*h+u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h-d*p*m;break;case"XZY":this._x=d*c*h-u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h+d*p*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],h=n[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const X0=class X0{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(pg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(pg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};X0.prototype.isVector3=!0;let F=X0;const Bh=new F,pg=new Kn,Y0=class Y0{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],m=i[8],M=r[0],v=r[3],f=r[6],g=r[1],x=r[4],y=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*M+a*g+l*w,s[3]=o*v+a*x+l*E,s[6]=o*f+a*y+l*_,s[1]=u*M+c*g+h*w,s[4]=u*v+c*x+h*E,s[7]=u*f+c*y+h*_,s[2]=d*M+p*g+m*w,s[5]=d*v+p*x+m*E,s[8]=d*f+p*y+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,m=n*h+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(c*n-r*l)*M,e[5]=(r*s-a*n)*M,e[6]=p*M,e[7]=(i*l-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return ju("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,n)),this}rotate(e){return ju("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,n){return ju("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Y0.prototype.isMatrix3=!0;let rt=Y0;const Hh=new rt,mg=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gg=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nw(){const t={enabled:!0,workingColorSpace:Rc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(r.r=Fo(r.r),r.g=Fo(r.g),r.b=Fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===es?Cc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Rc]:{primaries:e,whitePoint:i,transfer:Cc,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),t}const _t=Nw();function br(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Fo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Qs;class Dw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=Pc("canvas")),Qs.width=e.width,Qs.height=e.height;const r=Qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Pc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=br(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(br(n[i]/255)*255):n[i]=br(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uw=0;class R0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gh(r[o].image)):s.push(Gh(r[o]))}else s=Gh(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Gh(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Dw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let Fw=0;const Vh=new F;class kn extends Ks{constructor(e=kn.DEFAULT_IMAGE,n=kn.DEFAULT_MAPPING,i=wr,r=wr,s=ai,o=is,a=sr,l=gi,u=kn.DEFAULT_ANISOTROPY,c=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=Zs(),this.name="",this.source=new R0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==n1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case Pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case Pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=n1;kn.DEFAULT_ANISOTROPY=1;const q0=class q0{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],m=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+M)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,y=(p+1)/2,w=(f+1)/2,E=(c+d)/4,_=(h+M)/4,S=(m+v)/4;return x>y&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(h-M)*(h-M)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-M)/g,this.z=(d-c)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this.w=ct(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this.w=ct(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};q0.prototype.isVector4=!0;let Wt=q0;class Ow extends Ks{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new R0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Ow{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class g1 extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kw extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Oc=class Oc{constructor(e,n,i,r,s,o,a,l,u,c,h,d,p,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,h,d,p,m,M,v)}set(e,n,i,r,s,o,a,l,u,c,h,d,p,m,M,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,m=a*c,M=a*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=p+m*u,n[5]=d-M*u,n[9]=-a*l,n[2]=M-d*u,n[6]=m+p*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,m=u*c,M=u*h;n[0]=d+M*a,n[4]=m*a-p,n[8]=o*u,n[1]=o*h,n[5]=o*c,n[9]=-a,n[2]=p*a-m,n[6]=M+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,m=u*c,M=u*h;n[0]=d-M*a,n[4]=-o*h,n[8]=m+p*a,n[1]=p+m*a,n[5]=o*c,n[9]=M-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,m=a*c,M=a*h;n[0]=l*c,n[4]=m*u-p,n[8]=d*u+M,n[1]=l*h,n[5]=M*u+d,n[9]=p*u-m,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,m=a*l,M=a*u;n[0]=l*c,n[4]=M-d*h,n[8]=m*h+p,n[1]=h,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=p*h+m,n[10]=d-M*h}else if(e.order==="XZY"){const d=o*l,p=o*u,m=a*l,M=a*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=d*h+M,n[5]=o*c,n[9]=p*h-m,n[2]=m*h-p,n[6]=a*c,n[10]=M*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zw,e,Bw)}lookAt(e,n,i){const r=this.elements;return hi.subVectors(e,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),kr.crossVectors(i,hi),kr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),kr.crossVectors(i,hi)),kr.normalize(),eu.crossVectors(hi,kr),r[0]=kr.x,r[4]=eu.x,r[8]=hi.x,r[1]=kr.y,r[5]=eu.y,r[9]=hi.y,r[2]=kr.z,r[6]=eu.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],m=i[2],M=i[6],v=i[10],f=i[14],g=i[3],x=i[7],y=i[11],w=i[15],E=r[0],_=r[4],S=r[8],C=r[12],b=r[1],R=r[5],O=r[9],D=r[13],L=r[2],B=r[6],q=r[10],U=r[14],z=r[3],V=r[7],Y=r[11],$=r[15];return s[0]=o*E+a*b+l*L+u*z,s[4]=o*_+a*R+l*B+u*V,s[8]=o*S+a*O+l*q+u*Y,s[12]=o*C+a*D+l*U+u*$,s[1]=c*E+h*b+d*L+p*z,s[5]=c*_+h*R+d*B+p*V,s[9]=c*S+h*O+d*q+p*Y,s[13]=c*C+h*D+d*U+p*$,s[2]=m*E+M*b+v*L+f*z,s[6]=m*_+M*R+v*B+f*V,s[10]=m*S+M*O+v*q+f*Y,s[14]=m*C+M*D+v*U+f*$,s[3]=g*E+x*b+y*L+w*z,s[7]=g*_+x*R+y*B+w*V,s[11]=g*S+x*O+y*q+w*Y,s[15]=g*C+x*D+y*U+w*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],m=e[3],M=e[7],v=e[11],f=e[15],g=l*p-u*d,x=a*p-u*h,y=a*d-l*h,w=o*p-u*c,E=o*d-l*c,_=o*h-a*c;return n*(M*g-v*x+f*y)-i*(m*g-v*w+f*E)+r*(m*x-M*w+f*_)-s*(m*y-M*E+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],m=e[12],M=e[13],v=e[14],f=e[15],g=n*a-i*o,x=n*l-r*o,y=n*u-s*o,w=i*l-r*a,E=i*u-s*a,_=r*u-s*l,S=c*M-h*m,C=c*v-d*m,b=c*f-p*m,R=h*v-d*M,O=h*f-p*M,D=d*f-p*v,L=g*D-x*O+y*R+w*b-E*C+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(a*D-l*O+u*R)*B,e[1]=(r*O-i*D-s*R)*B,e[2]=(M*_-v*E+f*w)*B,e[3]=(d*E-h*_-p*w)*B,e[4]=(l*b-o*D-u*C)*B,e[5]=(n*D-r*b+s*C)*B,e[6]=(v*y-m*_-f*x)*B,e[7]=(c*_-d*y+p*x)*B,e[8]=(o*O-a*b+u*S)*B,e[9]=(i*b-n*O-s*S)*B,e[10]=(m*E-M*y+f*g)*B,e[11]=(h*y-c*E-p*g)*B,e[12]=(a*C-o*R-l*S)*B,e[13]=(n*R-i*C+r*S)*B,e[14]=(M*x-m*w-v*g)*B,e[15]=(c*w-h*x+d*g)*B,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,m=s*h,M=o*c,v=o*h,f=a*h,g=l*u,x=l*c,y=l*h,w=i.x,E=i.y,_=i.z;return r[0]=(1-(M+f))*w,r[1]=(p+y)*w,r[2]=(m-x)*w,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(d+f))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+x)*_,r[9]=(v-g)*_,r[10]=(1-(d+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=js.set(r[0],r[1],r[2]).length();const a=js.set(r[4],r[5],r[6]).length(),l=js.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);const u=1/o,c=1/a,h=1/l;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,n.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=qi,l=!1){const u=this.elements,c=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===qi)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===_l)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=qi,l=!1){const u=this.elements,c=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===qi)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===_l)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Oc.prototype.isMatrix4=!0;let xt=Oc;const js=new F,Fi=new xt,zw=new F(0,0,0),Bw=new F(1,1,1),kr=new F,eu=new F,hi=new F,vg=new xt,_g=new Kn;class ti{constructor(e=0,n=0,i=0,r=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return _g.setFromEuler(this),this.setFromQuaternion(_g,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class v1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hw=0;const xg=new F,eo=new Kn,fr=new xt,tu=new F,da=new F,Gw=new F,Vw=new Kn,yg=new F(1,0,0),Mg=new F(0,1,0),Sg=new F(0,0,1),wg={type:"added"},Ww={type:"removed"},to={type:"childadded",child:null},Wh={type:"childremoved",child:null};class dn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new F,n=new ti,i=new Kn,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new rt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new v1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return eo.setFromAxisAngle(e,n),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,n){return eo.setFromAxisAngle(e,n),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(yg,e)}rotateY(e){return this.rotateOnAxis(Mg,e)}rotateZ(e){return this.rotateOnAxis(Sg,e)}translateOnAxis(e,n){return xg.copy(e).applyQuaternion(this.quaternion),this.position.add(xg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(yg,e)}translateY(e){return this.translateOnAxis(Mg,e)}translateZ(e){return this.translateOnAxis(Sg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?tu.copy(e):tu.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(da,tu,this.up):fr.lookAt(tu,da,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(fr),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wg),to.child=e,this.dispatchEvent(to),to.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ww),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wg),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Gw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Vw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new F(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xw={type:"move"};class Xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&d>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const _1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},nu={h:0,s:0,l:0};function Yh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class be{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=A0(e,1),n=ct(n,0,1),i=ct(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Yh(o,s,e+1/3),this.g=Yh(o,s,e),this.b=Yh(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=hn){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=hn){const i=_1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return _t.workingToColorSpace(Un.copy(this),e),Math.round(ct(Un.r*255,0,255))*65536+Math.round(ct(Un.g*255,0,255))*256+Math.round(ct(Un.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(Un.copy(this),n);const i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(Un.copy(this),n),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=hn){_t.workingToColorSpace(Un.copy(this),e);const n=Un.r,i=Un.g,r=Un.b;return e!==hn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+n,zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(zr),e.getHSL(nu);const i=Wa(zr.h,nu.h,n),r=Wa(zr.s,nu.s,n),s=Wa(zr.l,nu.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new be;be.NAMES=_1;class C0{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=n}clone(){return new C0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class P0 extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Oi=new F,dr=new F,qh=new F,pr=new F,no=new F,io=new F,Eg=new F,$h=new F,Kh=new F,Zh=new F,Jh=new Wt,Qh=new Wt,jh=new Wt;class Wi{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Oi.subVectors(e,n),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Oi.subVectors(r,n),dr.subVectors(i,n),qh.subVectors(e,n);const o=Oi.dot(Oi),a=Oi.dot(dr),l=Oi.dot(qh),u=dr.dot(dr),c=dr.dot(qh),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,m=(o*c-a*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(o,pr.y),l.addScaledVector(a,pr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Jh.setScalar(0),Qh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jh,s.x),o.addScaledVector(Qh,s.y),o.addScaledVector(jh,s.z),o}static isFrontFacing(e,n,i,r){return Oi.subVectors(i,n),dr.subVectors(e,n),Oi.cross(dr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Oi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Wi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;no.subVectors(r,i),io.subVectors(s,i),$h.subVectors(e,i);const l=no.dot($h),u=io.dot($h);if(l<=0&&u<=0)return n.copy(i);Kh.subVectors(e,r);const c=no.dot(Kh),h=io.dot(Kh);if(c>=0&&h<=c)return n.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(no,o);Zh.subVectors(e,s);const p=no.dot(Zh),m=io.dot(Zh);if(m>=0&&p<=m)return n.copy(s);const M=p*u-l*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),n.copy(i).addScaledVector(io,a);const v=c*m-p*h;if(v<=0&&h-c>=0&&p-m>=0)return Eg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),n.copy(r).addScaledVector(Eg,a);const f=1/(v+M+d);return o=M*f,a=d*f,n.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ms{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ki.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ki.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ki.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),iu.copy(i.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),ru.subVectors(this.max,pa),ro.subVectors(e.a,pa),so.subVectors(e.b,pa),oo.subVectors(e.c,pa),Br.subVectors(so,ro),Hr.subVectors(oo,so),Es.subVectors(ro,oo);let n=[0,-Br.z,Br.y,0,-Hr.z,Hr.y,0,-Es.z,Es.y,Br.z,0,-Br.x,Hr.z,0,-Hr.x,Es.z,0,-Es.x,-Br.y,Br.x,0,-Hr.y,Hr.x,0,-Es.y,Es.x,0];return!ef(n,ro,so,oo,ru)||(n=[1,0,0,0,1,0,0,0,1],!ef(n,ro,so,oo,ru))?!1:(su.crossVectors(Br,Hr),n=[su.x,su.y,su.z],ef(n,ro,so,oo,ru))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mr=[new F,new F,new F,new F,new F,new F,new F,new F],ki=new F,iu=new Ms,ro=new F,so=new F,oo=new F,Br=new F,Hr=new F,Es=new F,pa=new F,ru=new F,su=new F,Ts=new F;function ef(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Ts.fromArray(t,s);const a=r.x*Math.abs(Ts.x)+r.y*Math.abs(Ts.y)+r.z*Math.abs(Ts.z),l=e.dot(Ts),u=n.dot(Ts),c=i.dot(Ts);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const rn=new F,ou=new he;let Yw=0;class pn extends Ks{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=dw,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?b0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ou.fromBufferAttribute(this,n),ou.applyMatrix3(e),this.setXY(n,ou.x,ou.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix3(e),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix4(e),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyNormalMatrix(e),this.setXYZ(n,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.transformDirection(e),this.setXYZ(n,rn.x,rn.y,rn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):p1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):m1(e,this.array)}}class x1 extends pn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class y1 extends pn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class pt extends pn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const qw=new Ms,ma=new F,tf=new F;class ta{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):qw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);const n=ma.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(tf)),this.expandByPoint(ma.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $w=0;const Ai=new xt,nf=new dn,ao=new F,fi=new Ms,ga=new Ms,_n=new F;class ln extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$w++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pw(e)?y1:x1)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,n,i){return Ai.makeTranslation(e,n,i),this.applyMatrix4(Ai),this}scale(e,n,i){return Ai.makeScale(e,n,i),this.applyMatrix4(Ai),this}lookAt(e){return nf.lookAt(e),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(fi.min,ga.min),fi.expandByPoint(_n),_n.addVectors(fi.max,ga.max),fi.expandByPoint(_n)):(fi.expandByPoint(ga.min),fi.expandByPoint(ga.max))}fi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)_n.fromBufferAttribute(a,u),l&&(ao.fromBufferAttribute(e,u),_n.add(ao)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;const c=new F,h=new F,d=new F,p=new he,m=new he,M=new he,v=new F,f=new F;function g(C,b,R){u[C]=u[b]=u[R]=1,c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,R),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,R),h.sub(c),d.sub(c),m.sub(p),M.sub(p);const O=1/(m.x*M.y-M.x*m.y);isFinite(O)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(O),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(O),a[C].add(v),a[b].add(v),a[R].add(v),l[C].add(f),l[b].add(f),l[R].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,b=x.length;C<b;++C){const R=x[C],O=R.start,D=R.count;for(let L=O,B=O+D;L<B;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new F,w=new F,E=new F,_=new F;function S(C){E.fromBufferAttribute(r,C),_.copy(E);const b=a[C];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);const O=w.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,b=i.count;C<b;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new pn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,u=new F,c=new F,h=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)_n.fromBufferAttribute(e,n),_n.normalize(),e.setXYZ(n,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,m=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)d[m++]=u[p++]}return new pn(d,c,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ln,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new F,Kw=new F,Zw=new rt;class $r{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=rf.subVectors(i,n).cross(Kw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(rf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Zw.getNormalMatrix(e),r=this.coplanarPoint(rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jw=0;class Ur extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jw++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Ga,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=e1,this.blendDst=t1,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kh,this.stencilZFail=kh,this.stencilZPass=kh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $r().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const gr=new F,sf=new F,au=new F,lu=new F;class M1{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=gr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,n),gr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){sf.copy(e).add(n).multiplyScalar(.5),au.copy(n).sub(e).normalize(),lu.copy(this.origin).sub(sf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(au),a=lu.dot(this.direction),l=-lu.dot(au),u=lu.lengthSq(),c=Math.abs(1-o*o);let h,d,p,m;if(c>0)if(h=o*l-a,d=o*a-l,m=s*c,h>=0)if(d>=-m)if(d<=m){const M=1/c;h*=M,d*=M,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(sf).addScaledVector(au,d),p}intersectSphere(e,n){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);const i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,m=n.x-o.x,M=n.y-o.y,v=n.z-o.z,f=i.x-o.x,g=i.y-o.y,x=i.z-o.z,y=Math.abs(l),w=Math.abs(u),E=Math.abs(c);let _,S,C,b,R,O,D,L,B,q,U,z;if(y>=w&&y>=E?(C=l,O=h,B=m,z=f,l>=0?(_=u,S=c,b=d,R=p,D=M,L=v,q=g,U=x):(_=c,S=u,b=p,R=d,D=v,L=M,q=x,U=g)):w>=E?(C=u,O=d,B=M,z=g,u>=0?(_=c,S=l,b=p,R=h,D=v,L=m,q=x,U=f):(_=l,S=c,b=h,R=p,D=m,L=v,q=f,U=x)):(C=c,O=p,B=v,z=x,c>=0?(_=l,S=u,b=h,R=d,D=m,L=M,q=f,U=g):(_=u,S=l,b=d,R=h,D=M,L=m,q=g,U=f)),C===0)return null;const V=_/C,Y=S/C,$=1/C,fe=b-V*O,Ce=R-Y*O,Q=D-V*B,ve=L-Y*B,Pe=q-V*z,me=U-Y*z,Se=Pe*ve-me*Q,ke=fe*me-Ce*Pe,ft=Q*Ce-ve*fe;if(r){if(Se<0||ke<0||ft<0)return null}else if((Se<0||ke<0||ft<0)&&(Se>0||ke>0||ft>0))return null;const He=Se+ke+ft;if(He===0)return null;const $e=$*(Se*O+ke*B+ft*z);return(He>0?$e<0:$e>0)?null:this.at($e/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class na extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tg=new xt,As=new M1,uu=new ta,Ag=new F,cu=new F,hu=new F,fu=new F,of=new F,du=new F,bg=new F,pu=new F;class ut extends dn{constructor(e=new ln,n=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){du.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(of.fromBufferAttribute(h,e),o?du.addScaledVector(of,c):du.addScaledVector(of.sub(n),c))}n.add(du)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uu.copy(i.boundingSphere),uu.applyMatrix4(s),As.copy(e.ray).recast(e.near),!(uu.containsPoint(As.origin)===!1&&(As.intersectSphere(uu,Ag)===null||As.origin.distanceToSquared(Ag)>(e.far-e.near)**2))&&(Tg.copy(s).invert(),As.copy(e.ray).applyMatrix4(Tg),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,As)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=d.length;m<M;m++){const v=d[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,w=x;y<w;y+=3){const E=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);r=mu(this,f,e,i,u,c,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=m,f=M;v<f;v+=3){const g=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=mu(this,o,e,i,u,c,h,g,x,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=d.length;m<M;m++){const v=d[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,w=x;y<w;y+=3){const E=y,_=y+1,S=y+2;r=mu(this,f,e,i,u,c,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=m,f=M;v<f;v+=3){const g=v,x=v+1,y=v+2;r=mu(this,o,e,i,u,c,h,g,x,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function Qw(t,e,n,i,r,s,o,a){let l;if(e.side===Qn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ws,a),l===null)return null;pu.copy(a),pu.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(pu);return u<n.near||u>n.far?null:{distance:u,point:pu.clone(),object:t}}function mu(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,cu),t.getVertexPosition(l,hu),t.getVertexPosition(u,fu);const c=Qw(t,e,n,i,cu,hu,fu,bg);if(c){const h=new F;Wi.getBarycoord(bg,cu,hu,fu,h),r&&(c.uv=Wi.getInterpolatedAttribute(r,a,l,u,h,new he)),s&&(c.uv1=Wi.getInterpolatedAttribute(s,a,l,u,h,new he)),o&&(c.normal=Wi.getInterpolatedAttribute(o,a,l,u,h,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new F,materialIndex:0};Wi.getNormal(cu,hu,fu,d.normal),c.face=d,c.barycoord=h}return c}class S1 extends kn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=Tn,c=Tn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rg extends pn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const lo=new xt,Cg=new xt,gu=[],Pg=new Ms,jw=new xt,va=new ut,_a=new ta;class Oo extends ut{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Rg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,lo),Pg.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(Pg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ta),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,lo),_a.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(_a)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lo),Cg.multiplyMatrices(i,lo),va.matrixWorld=Cg,va.raycast(e,gu);for(let o=0,a=gu.length;o<a;o++){const l=gu[o];l.instanceId=s,l.object=this,n.push(l)}gu.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Rg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new S1(new Float32Array(r*this.count),r,this.count,S0,Yi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bs=new ta,eE=new he(.5,.5),vu=new F;class yl{constructor(e=new $r,n=new $r,i=new $r,r=new $r,s=new $r,o=new $r){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=qi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],M=s[9],v=s[10],f=s[11],g=s[12],x=s[13],y=s[14],w=s[15];if(r[0].setComponents(u-o,p-c,f-m,w-g).normalize(),r[1].setComponents(u+o,p+c,f+m,w+g).normalize(),r[2].setComponents(u+a,p+h,f+M,w+x).normalize(),r[3].setComponents(u-a,p-h,f-M,w-x).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(u-l,p-d,f-v,w-y).normalize();else if(r[4].setComponents(u-l,p-d,f-v,w-y).normalize(),n===qi)r[5].setComponents(u+l,p+d,f+v,w+y).normalize();else if(n===_l)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);const n=eE.distanceTo(e.center);return bs.radius=.7071067811865476+n,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(vu.x=r.normal.x>0?e.max.x:e.min.x,vu.y=r.normal.y>0?e.max.y:e.min.y,vu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lg=new xt;class L0{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Lg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new yl),i[r].setFromProjectionMatrix(Lg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new yl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new L0().copy(this)}}class tE extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ig=new xt,ap=new M1,_u=new ta,xu=new F;class nE extends dn{constructor(e=new ln,n=new tE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_u.copy(i.boundingSphere),_u.applyMatrix4(r),_u.radius+=s,e.ray.intersectsSphere(_u)===!1)return;Ig.copy(r).invert(),ap.copy(e.ray).applyMatrix4(Ig);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,M=p;m<M;m++){const v=u.getX(m);xu.fromBufferAttribute(h,v),Ng(xu,v,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,M=p;m<M;m++)xu.fromBufferAttribute(h,m),Ng(xu,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ng(t,e,n,i,r,s,o){const a=ap.distanceSqToPoint(t);if(a<n){const l=new F;ap.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class w1 extends kn{constructor(e=[],n=Xo,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rh extends kn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $o extends kn{constructor(e,n,i=ur,r,s,o,a=Tn,l=Tn,u,c=vs,h=1){if(c!==vs&&c!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new R0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class E1 extends $o{constructor(e,n=ur,i=Xo,r,s,o=Tn,a=Tn,l,u=vs){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class T1 extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nt extends ln{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2));function m(M,v,f,g,x,y,w,E,_,S,C){const b=y/_,R=w/S,O=y/2,D=w/2,L=E/2,B=_+1,q=S+1;let U=0,z=0;const V=new F;for(let Y=0;Y<q;Y++){const $=Y*R-D;for(let fe=0;fe<B;fe++){const Ce=fe*b-O;V[M]=Ce*g,V[v]=$*x,V[f]=L,u.push(V.x,V.y,V.z),V[M]=0,V[v]=0,V[f]=E>0?1:-1,c.push(V.x,V.y,V.z),h.push(fe/_),h.push(1-Y/S),U+=1}}for(let Y=0;Y<S;Y++)for(let $=0;$<_;$++){const fe=d+$+B*Y,Ce=d+$+B*(Y+1),Q=d+($+1)+B*(Y+1),ve=d+($+1)+B*Y;l.push(fe,Ce,ve),l.push(Ce,Q,ve),z+=6}a.addGroup(p,z,C),p+=z,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xa extends ln{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=n/2,h=Math.PI/2*e,d=n,p=2*h+d,m=i*2+s,M=r+1,v=new F,f=new F;for(let g=0;g<=m;g++){let x=0,y=0,w=0,E=0;if(g<=i){const C=g/i,b=C*Math.PI/2;y=-c-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),x=C*h}else if(g<=i+s){const C=(g-i)/s;y=-c+C*n,w=e,E=0,x=h+C*d}else{const C=(g-i-s)/i,b=C*Math.PI/2;y=c+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),x=h+d+C*h}const _=Math.max(0,Math.min(1,x/p));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let C=0;C<=r;C++){const b=C/r,R=b*Math.PI*2,O=Math.sin(R),D=Math.cos(R);f.x=-w*D,f.y=y,f.z=w*O,a.push(f.x,f.y,f.z),v.set(-w*D,E,w*O),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+S,_)}if(g>0){const C=(g-1)*M;for(let b=0;b<r;b++){const R=C+b,O=C+b+1,D=g*M+b,L=g*M+b+1;o.push(R,O,D),o.push(O,L,D)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ml extends ln{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new F,c=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=i+h/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mt extends ln{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let m=0;const M=[],v=i/2;let f=0;g(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2));function g(){const y=new F,w=new F;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const C=[],b=S/s,R=b*(n-e)+e;for(let O=0;O<=r;O++){const D=O/r,L=D*l+a,B=Math.sin(L),q=Math.cos(L);w.x=R*B,w.y=-b*i+v,w.z=R*q,h.push(w.x,w.y,w.z),y.set(B,_,q).normalize(),d.push(y.x,y.y,y.z),p.push(D,1-b),C.push(m++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const b=M[C][S],R=M[C+1][S],O=M[C+1][S+1],D=M[C][S+1];(e>0||C!==0)&&(c.push(b,R,D),E+=3),(n>0||C!==s-1)&&(c.push(R,O,D),E+=3)}u.addGroup(f,E,0),f+=E}function x(y){const w=m,E=new he,_=new F;let S=0;const C=y===!0?e:n,b=y===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,v*b,0),d.push(0,b,0),p.push(.5,.5),m++;const R=m;for(let O=0;O<=r;O++){const L=O/r*l+a,B=Math.cos(L),q=Math.sin(L);_.x=C*q,_.y=v*b,_.z=C*B,h.push(_.x,_.y,_.z),d.push(0,b,0),E.x=B*.5+.5,E.y=q*.5*b+.5,p.push(E.x,E.y),m++}for(let O=0;O<r;O++){const D=w+O,L=R+O;y===!0?c.push(L,L+1,D):c.push(L+1,L,D),S+=3}u.addGroup(f,S,y===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ir extends Mt{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ir(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class I0 extends ln{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new F,y=new F,w=new F;for(let E=0;E<n.length;E+=3)p(n[E+0],x),p(n[E+1],y),p(n[E+2],w),l(x,y,w,g)}function l(g,x,y,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const C=g.clone().lerp(y,S/E),b=x.clone().lerp(y,S/E),R=E-S;for(let O=0;O<=R;O++)O===0&&S===E?_[S][O]=C:_[S][O]=C.clone().lerp(b,O/R)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){const b=Math.floor(C/2);C%2===0?(d(_[S][b+1]),d(_[S+1][b]),d(_[S][b])):(d(_[S][b+1]),d(_[S+1][b+1]),d(_[S+1][b]))}}function u(g){const x=new F;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function c(){const g=new F;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=v(g)/2/Math.PI+.5,w=f(g)/Math.PI+.5;o.push(y,1-w)}m(),h()}function h(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],w=o[g+4],E=Math.max(x,y,w),_=Math.min(x,y,w);E>.9&&_<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const g=new F,x=new F,y=new F,w=new F,E=new he,_=new he,S=new he;for(let C=0,b=0;C<s.length;C+=9,b+=6){g.set(s[C+0],s[C+1],s[C+2]),x.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(g).add(x).add(y).divideScalar(3);const R=v(w);M(E,b+0,g,R),M(_,b+2,x,R),M(S,b+4,y,R)}}function M(g,x,y,w){w<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new I0(e.vertices,e.indices,e.radius,e.detail)}}class cr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new he:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new F,r=[],s=[],o=[],a=new F,l=new xt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ct(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(ct(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class N0 extends cr{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new he){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class iE extends N0{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function D0(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const Dg=new F,Ug=new F,af=new D0,lf=new D0,uf=new D0;class rE extends cr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new F){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Ug.subVectors(r[0],r[1]).add(r[0]),u=Ug);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Dg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Dg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(c),p);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),af.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,m,M,v),lf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,m,M,v),uf.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,m,M,v)}else this.curveType==="catmullrom"&&(af.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),lf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),uf.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(af.calc(l),lf.calc(l),uf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fg(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function sE(t,e){const n=1-t;return n*n*e}function oE(t,e){return 2*(1-t)*t*e}function aE(t,e){return t*t*e}function Ya(t,e,n,i){return sE(t,e)+oE(t,n)+aE(t,i)}function lE(t,e){const n=1-t;return n*n*n*e}function uE(t,e){const n=1-t;return 3*n*n*t*e}function cE(t,e){return 3*(1-t)*t*t*e}function hE(t,e){return t*t*t*e}function qa(t,e,n,i,r){return lE(t,e)+uE(t,n)+cE(t,i)+hE(t,r)}class A1 extends cr{constructor(e=new he,n=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new he){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fE extends cr{constructor(e=new F,n=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new F){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y),qa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class b1 extends cr{constructor(e=new he,n=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new he){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new he){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dE extends cr{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class R1 extends cr{constructor(e=new he,n=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new he){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pE extends cr{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y),Ya(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C1 extends cr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new he){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Fg(a,l.x,u.x,c.x,h.x),Fg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new he().fromArray(r))}return this}}var lp=Object.freeze({__proto__:null,ArcCurve:iE,CatmullRomCurve3:rE,CubicBezierCurve:A1,CubicBezierCurve3:fE,EllipseCurve:N0,LineCurve:b1,LineCurve3:dE,QuadraticBezierCurve:R1,QuadraticBezierCurve3:pE,SplineCurve:C1});class mE extends cr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lp[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(n.push(c),i=c)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new lp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class up extends mE{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new b1(this.currentPoint.clone(),new he(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new R1(this.currentPoint.clone(),new he(e,n),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new A1(this.currentPoint.clone(),new he(e,n),new he(i,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new C1(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,n+c,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const u=new N0(e,n,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class U0 extends up{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new up().fromJSON(r))}return this}}function gE(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=P1(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=ME(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let c=a,h=l;for(let d=n;d<r;d+=n){const p=t[d],m=t[d+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Sl(s,o,n,a,l,u,0),o}function P1(t,e,n,i,r){let s;if(r===IE(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=Og(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=Og(o/i|0,t[o],t[o+1],s);return s&&Ko(s,s.next)&&(El(s),s=s.next),s}function Ys(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ko(n,n.next)||Kt(n.prev,n,n.next)===0)){if(El(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Sl(t,e,n,i,r,s,o){if(!t)return;!o&&s&&AE(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,u=t.next;if(s?_E(t,i,r,s):vE(t)){e.push(l.i,t.i,u.i),El(t),t=u.next,a=u.next;continue}if(t=u,t===a){o?o===1?(t=xE(Ys(t),e),Sl(t,e,n,i,r,s,2)):o===2&&yE(t,e,n,i,r,s):Sl(Ys(t),e,n,i,r,s,1);break}}}function vE(t){const e=t.prev,n=t,i=t.next;if(Kt(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=d&&m.y>=h&&m.y<=p&&Ra(r,a,s,l,o,u,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _E(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Kt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),m=Math.min(c,h,d),M=Math.max(a,l,u),v=Math.max(c,h,d),f=cp(p,m,e,n,i),g=cp(M,v,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=f&&y&&y.z<=g;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Ra(a,c,l,h,u,d,x.x,x.y)&&Kt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Ra(a,c,l,h,u,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Ra(a,c,l,h,u,d,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Ra(a,c,l,h,u,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xE(t,e){let n=t;do{const i=n.prev,r=n.next.next;!Ko(i,r)&&I1(i,n,n.next,r)&&wl(i,r)&&wl(r,i)&&(e.push(i.i,n.i,r.i),El(n),El(n.next),n=t=r),n=n.next}while(n!==t);return Ys(n)}function yE(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&CE(o,a)){let l=N1(o,a);o=Ys(o,o.next),l=Ys(l,l.next),Sl(o,e,n,i,r,s,0),Sl(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function ME(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,u=P1(t,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(RE(u))}r.sort(SE);for(let s=0;s<r.length;s++)n=wE(r[s],n);return n}function SE(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function wE(t,e){const n=EE(t,e);if(!n)return e;const i=N1(n,t);return Ys(i,i.next),Ys(n,n.next)}function EE(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(Ko(t,n))return n;do{if(Ko(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>s&&(s=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&L1(r<u?i:s,r,l,u,r<u?s:i,r,n.x,n.y)){const h=Math.abs(r-n.y)/(i-n.x);wl(n,t)&&(h<c||h===c&&(n.x>o.x||n.x===o.x&&TE(o,n)))&&(o=n,c=h)}n=n.next}while(n!==a);return o}function TE(t,e){return Kt(t.prev,t,e.prev)<0&&Kt(e.next,t,t.next)<0}function AE(t,e,n,i){let r=t;do r.z===0&&(r.z=cp(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,bE(r)}function bE(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<n&&(a++,o=o.nextZ,!!o);u++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function cp(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function RE(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function L1(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function Ra(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&L1(t,e,n,i,r,s,o,a)}function CE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!PE(t,e)&&(wl(t,e)&&wl(e,t)&&LE(t,e)&&(Kt(t.prev,t,e.prev)||Kt(t,e.prev,e))||Ko(t,e)&&Kt(t.prev,t,t.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ko(t,e){return t.x===e.x&&t.y===e.y}function I1(t,e,n,i){const r=Mu(Kt(t,e,n)),s=Mu(Kt(t,e,i)),o=Mu(Kt(n,i,t)),a=Mu(Kt(n,i,e));return!!(r!==s&&o!==a||r===0&&yu(t,n,e)||s===0&&yu(t,i,e)||o===0&&yu(n,t,i)||a===0&&yu(n,e,i))}function yu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Mu(t){return t>0?1:t<0?-1:0}function PE(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&I1(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function wl(t,e){return Kt(t.prev,t,t.next)<0?Kt(t,e,t.next)>=0&&Kt(t,t.prev,e)>=0:Kt(t,e,t.prev)<0||Kt(t,t.next,e)<0}function LE(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function N1(t,e){const n=hp(t.i,t.x,t.y),i=hp(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Og(t,e,n,i){const r=hp(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function El(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function hp(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function IE(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class NE{static triangulate(e,n,i=2){return gE(e,n,i)}}class Ao{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ao.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];kg(e),zg(i,e);let o=e.length;n.forEach(kg);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,zg(i,n[l]);const a=NE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function kg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function zg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class sh extends ln{constructor(e=new U0([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=n.curveSegments!==void 0?n.curveSegments:12,c=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:p-.1,M=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3;const f=n.extrudePath,g=n.UVGenerator!==void 0?n.UVGenerator:DE;let x,y=!1,w,E,_,S;if(f){x=f.getSpacedPoints(c),y=!0,d=!1;const le=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,le),E=new F,_=new F,S=new F}d||(v=0,p=0,m=0,M=0);const C=a.extractPoints(u);let b=C.shape;const R=C.holes;if(!Ao.isClockWise(b)){b=b.reverse();for(let le=0,ge=R.length;le<ge;le++){const Te=R[le];Ao.isClockWise(Te)&&(R[le]=Te.reverse())}}function D(le){const Te=10000000000000001e-36;let ue=le[0];for(let we=1;we<=le.length;we++){const Ze=we%le.length,ze=le[Ze],et=ze.x-ue.x,je=ze.y-ue.y,Je=et*et+je*je,H=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ue.x),Math.abs(ue.y)),bt=Te*H*H;if(Je<=bt){le.splice(Ze,1),we--;continue}ue=ze}}D(b),R.forEach(D);const L=R.length,B=b;for(let le=0;le<L;le++){const ge=R[le];b=b.concat(ge)}function q(le,ge,Te){return ge||Tt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ge,Te)}const U=b.length;function z(le,ge,Te){let ue,we,Ze;const ze=le.x-ge.x,et=le.y-ge.y,je=Te.x-le.x,Je=Te.y-le.y,H=ze*ze+et*et,bt=ze*Je-et*je;if(Math.abs(bt)>Number.EPSILON){const Qe=Math.sqrt(H),ot=Math.sqrt(je*je+Je*Je),Ae=ge.x-et/Qe,nt=ge.y+ze/Qe,Ne=Te.x-Je/ot,Ye=Te.y+je/ot,P=((Ne-Ae)*Je-(Ye-nt)*je)/(ze*Je-et*je);ue=Ae+ze*P-le.x,we=nt+et*P-le.y;const T=ue*ue+we*we;if(T<=2)return new he(ue,we);Ze=Math.sqrt(T/2)}else{let Qe=!1;ze>Number.EPSILON?je>Number.EPSILON&&(Qe=!0):ze<-Number.EPSILON?je<-Number.EPSILON&&(Qe=!0):Math.sign(et)===Math.sign(Je)&&(Qe=!0),Qe?(ue=-et,we=ze,Ze=Math.sqrt(H)):(ue=ze,we=et,Ze=Math.sqrt(H/2))}return new he(ue/Ze,we/Ze)}const V=[];for(let le=0,ge=B.length,Te=ge-1,ue=le+1;le<ge;le++,Te++,ue++)Te===ge&&(Te=0),ue===ge&&(ue=0),V[le]=z(B[le],B[Te],B[ue]);const Y=[];let $,fe=V.concat();for(let le=0,ge=L;le<ge;le++){const Te=R[le];$=[];for(let ue=0,we=Te.length,Ze=we-1,ze=ue+1;ue<we;ue++,Ze++,ze++)Ze===we&&(Ze=0),ze===we&&(ze=0),$[ue]=z(Te[ue],Te[Ze],Te[ze]);Y.push($),fe=fe.concat($)}let Ce;if(v===0)Ce=Ao.triangulateShape(B,R);else{const le=[],ge=[];for(let Te=0;Te<v;Te++){const ue=Te/v,we=p*Math.cos(ue*Math.PI/2),Ze=m*Math.sin(ue*Math.PI/2)+M;for(let ze=0,et=B.length;ze<et;ze++){const je=q(B[ze],V[ze],Ze);ke(je.x,je.y,-we),ue===0&&le.push(je)}for(let ze=0,et=L;ze<et;ze++){const je=R[ze];$=Y[ze];const Je=[];for(let H=0,bt=je.length;H<bt;H++){const Qe=q(je[H],$[H],Ze);ke(Qe.x,Qe.y,-we),ue===0&&Je.push(Qe)}ue===0&&ge.push(Je)}}Ce=Ao.triangulateShape(le,ge)}const Q=Ce.length,ve=m+M;for(let le=0;le<U;le++){const ge=d?q(b[le],fe[le],ve):b[le];y?(_.copy(w.normals[0]).multiplyScalar(ge.x),E.copy(w.binormals[0]).multiplyScalar(ge.y),S.copy(x[0]).add(_).add(E),ke(S.x,S.y,S.z)):ke(ge.x,ge.y,0)}for(let le=1;le<=c;le++)for(let ge=0;ge<U;ge++){const Te=d?q(b[ge],fe[ge],ve):b[ge];y?(_.copy(w.normals[le]).multiplyScalar(Te.x),E.copy(w.binormals[le]).multiplyScalar(Te.y),S.copy(x[le]).add(_).add(E),ke(S.x,S.y,S.z)):ke(Te.x,Te.y,h/c*le)}for(let le=v-1;le>=0;le--){const ge=le/v,Te=p*Math.cos(ge*Math.PI/2),ue=m*Math.sin(ge*Math.PI/2)+M;for(let we=0,Ze=B.length;we<Ze;we++){const ze=q(B[we],V[we],ue);ke(ze.x,ze.y,h+Te)}for(let we=0,Ze=R.length;we<Ze;we++){const ze=R[we];$=Y[we];for(let et=0,je=ze.length;et<je;et++){const Je=q(ze[et],$[et],ue);y?ke(Je.x,Je.y+x[c-1].y,x[c-1].x+Te):ke(Je.x,Je.y,h+Te)}}}Pe(),me();function Pe(){const le=r.length/3;if(d){let ge=0,Te=U*ge;for(let ue=0;ue<Q;ue++){const we=Ce[ue];ft(we[2]+Te,we[1]+Te,we[0]+Te)}ge=c+v*2,Te=U*ge;for(let ue=0;ue<Q;ue++){const we=Ce[ue];ft(we[0]+Te,we[1]+Te,we[2]+Te)}}else{for(let ge=0;ge<Q;ge++){const Te=Ce[ge];ft(Te[2],Te[1],Te[0])}for(let ge=0;ge<Q;ge++){const Te=Ce[ge];ft(Te[0]+U*c,Te[1]+U*c,Te[2]+U*c)}}i.addGroup(le,r.length/3-le,0)}function me(){const le=r.length/3;let ge=0;Se(B,ge),ge+=B.length;for(let Te=0,ue=R.length;Te<ue;Te++){const we=R[Te];Se(we,ge),ge+=we.length}i.addGroup(le,r.length/3-le,1)}function Se(le,ge){let Te=le.length;for(;--Te>=0;){const ue=Te;let we=Te-1;we<0&&(we=le.length-1);for(let Ze=0,ze=c+v*2;Ze<ze;Ze++){const et=U*Ze,je=U*(Ze+1),Je=ge+ue+et,H=ge+we+et,bt=ge+we+je,Qe=ge+ue+je;He(Je,H,bt,Qe)}}}function ke(le,ge,Te){l.push(le),l.push(ge),l.push(Te)}function ft(le,ge,Te){$e(le),$e(ge),$e(Te);const ue=r.length/3,we=g.generateTopUV(i,r,ue-3,ue-2,ue-1);Ke(we[0]),Ke(we[1]),Ke(we[2])}function He(le,ge,Te,ue){$e(le),$e(ge),$e(ue),$e(ge),$e(Te),$e(ue);const we=r.length/3,Ze=g.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);Ke(Ze[0]),Ke(Ze[1]),Ke(Ze[3]),Ke(Ze[1]),Ke(Ze[2]),Ke(Ze[3])}function $e(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function Ke(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return UE(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new lp[r.type]().fromJSON(r)),new sh(i,e.options)}}const DE={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new he(s,o),new he(a,l),new he(u,c)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],m=e[r*3+2],M=e[s*3],v=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new he(o,1-l),new he(u,1-h),new he(d,1-m),new he(M,1-f)]:[new he(a,1-l),new he(c,1-h),new he(p,1-m),new he(v,1-f)]}};function UE(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class Nr extends I0{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Nr(e.radius,e.detail)}}class Nl extends ln{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ct(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/n,h=new F,d=new he,p=new F,m=new F,M=new F;let v=0,f=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-v,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-v,p.z=f*0,m.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(m)}for(let g=0;g<=n;g++){const x=i+g*c*r,y=Math.sin(x),w=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),d.x=g/n,d.y=E/(e.length-1),a.push(d.x,d.y);const _=l[3*E+0]*y,S=l[3*E+1],C=l[3*E+0]*w;u.push(_,S,C)}}for(let g=0;g<n;g++)for(let x=0;x<e.length-1;x++){const y=x+g*e.length,w=y,E=y+e.length,_=y+e.length+1,S=y+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.points,e.segments,e.phiStart,e.phiLength)}}class On extends ln{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=n/l,p=[],m=[],M=[],v=[];for(let f=0;f<c;f++){const g=f*d-o;for(let x=0;x<u;x++){const y=x*h-s;m.push(y,-g,0),M.push(0,0,1),v.push(x/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){const x=g+u*f,y=g+u*(f+1),w=g+1+u*(f+1),E=g+1+u*f;p.push(x,y,E),p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}class F0 extends ln{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const d=(n-e)/r,p=new F,m=new he;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const f=s+v/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,c.push(m.x,m.y)}h+=d}for(let M=0;M<r;M++){const v=M*(i+1);for(let f=0;f<i;f++){const g=f+v,x=g,y=g+i+1,w=g+i+2,E=g+1;a.push(x,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new F0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gt extends ln{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new F,d=new F,p=[],m=[],M=[],v=[];for(let f=0;f<=i;f++){const g=[],x=f/i,y=o+x*a,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let _=0;f===0&&o===0?_=.5/n:f===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const C=S/n,b=r+C*s;h.x=-E*Math.cos(b),h.y=w,h.z=E*Math.sin(b),m.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),v.push(C+_,1-x),g.push(u++)}c.push(g)}for(let f=0;f<i;f++)for(let g=0;g<n;g++){const x=c[f][g+1],y=c[f][g],w=c[f+1][g],E=c[f+1][g+1];(f!==0||o>0)&&p.push(x,y,E),(f!==i-1||l<Math.PI)&&p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $a extends ln{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new F,p=new F,m=new F;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const g=f/r*s;p.x=(e+n*Math.cos(v))*Math.cos(g),p.y=(e+n*Math.cos(v))*Math.sin(g),p.z=n*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),h.push(f/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(f,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Zo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Bg(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Bg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Vn(t){const e={};for(let n=0;n<t.length;n++){const i=Zo(t[n]);for(const r in i)e[r]=i[r]}return e}function Bg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function FE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function D1(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const Tl={clone:Zo,merge:Vn};var OE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OE,this.fragmentShader=kE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zo(e.uniforms),this.uniformsGroups=FE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(r.value);break;case"v2":this.uniforms[i].value=new he().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class U1 extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $t extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zE extends Ur{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hg extends Ur{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class BE extends Ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class HE extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class GE extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oh extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class F1 extends oh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const cf=new xt,Gg=new F,Vg=new F;class O1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Gg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gg),Vg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Vg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===_l||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Su=new F,wu=new Kn,ji=new F;class k1 extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Su,wu,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,wu,ji.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Su,wu,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,wu,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new F,Wg=new he,Xg=new he;class mi extends k1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,n){return this.getViewBounds(e,Wg,Xg),n.subVectors(Xg,Wg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Va*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class VE extends O1{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}}class Yg extends oh{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new VE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class O0 extends k1{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class WE extends O1{constructor(){super(new O0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fp extends oh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new WE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const uo=-90,co=1;class dp extends dn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new mi(uo,co,e,n);r.layers=this.layers,this.add(r);const s=new mi(uo,co,e,n);s.layers=this.layers,this.add(s);const o=new mi(uo,co,e,n);o.layers=this.layers,this.add(o);const a=new mi(uo,co,e,n);a.layers=this.layers,this.add(a);const l=new mi(uo,co,e,n);l.layers=this.layers,this.add(l);const u=new mi(uo,co,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(h,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class XE extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class YE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function qE(){this._document.hidden===!1&&this.reset()}function qg(t,e,n,i){const r=$E(i);switch(n){case a1:return t*e;case S0:return t*e/r.components*r.byteLength;case w0:return t*e/r.components*r.byteLength;case Xs:return t*e*2/r.components*r.byteLength;case E0:return t*e*2/r.components*r.byteLength;case l1:return t*e*3/r.components*r.byteLength;case sr:return t*e*4/r.components*r.byteLength;case T0:return t*e*4/r.components*r.byteLength;case Ku:case Zu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ju:case Qu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Id:case Dd:return Math.max(t,16)*Math.max(e,8)/4;case Ld:case Nd:return Math.max(t,8)*Math.max(e,8)/2;case Ud:case Fd:case kd:case zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Od:case Ac:case Bd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case qd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ep:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case tp:case np:case ip:return Math.ceil(t/4)*Math.ceil(e/4)*16;case rp:case sp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case bc:case op:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $E(t){switch(t){case gi:case i1:return{byteLength:1,components:1};case vl:case r1:case jn:return{byteLength:2,components:1};case y0:case M0:return{byteLength:2,components:4};case ur:case x0:case Yi:return{byteLength:4,components:1};case s1:case o1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:f0}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=f0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function z1(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function KE(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){const m=h[d],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++d,h[d]=M)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){const M=h[p];t.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var ZE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,QE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,s2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,x2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T2="gl_FragColor = linearToOutputTexel( gl_FragColor );",A2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,R2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,P2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,I2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,H2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,K2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_T=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ST=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ET=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,TT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,IT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,NT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,DT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,UT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,OT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,VT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,WT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$T=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_A=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,EA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:ZE,alphahash_pars_fragment:JE,alphamap_fragment:QE,alphamap_pars_fragment:jE,alphatest_fragment:e2,alphatest_pars_fragment:t2,aomap_fragment:n2,aomap_pars_fragment:i2,batching_pars_vertex:r2,batching_vertex:s2,begin_vertex:o2,beginnormal_vertex:a2,bsdfs:l2,iridescence_fragment:u2,bumpmap_pars_fragment:c2,clipping_planes_fragment:h2,clipping_planes_pars_fragment:f2,clipping_planes_pars_vertex:d2,clipping_planes_vertex:p2,color_fragment:m2,color_pars_fragment:g2,color_pars_vertex:v2,color_vertex:_2,common:x2,defaultnormal_vertex:y2,displacementmap_pars_vertex:M2,displacementmap_vertex:S2,emissivemap_fragment:w2,emissivemap_pars_fragment:E2,colorspace_fragment:T2,colorspace_pars_fragment:A2,envmap_fragment:b2,envmap_common_pars_fragment:R2,envmap_pars_fragment:C2,envmap_pars_vertex:P2,envmap_physical_pars_fragment:H2,envmap_vertex:L2,fog_vertex:I2,fog_pars_vertex:N2,fog_fragment:D2,fog_pars_fragment:U2,gradientmap_pars_fragment:F2,lightmap_pars_fragment:O2,lights_lambert_fragment:k2,lights_lambert_pars_fragment:z2,lights_pars_begin:B2,lights_toon_fragment:G2,lights_toon_pars_fragment:V2,lights_phong_fragment:W2,lights_phong_pars_fragment:X2,lights_physical_fragment:Y2,lights_physical_pars_fragment:q2,lights_fragment_begin:$2,lights_fragment_maps:K2,lights_fragment_end:Z2,lightprobes_pars_fragment:J2,logdepthbuf_fragment:Q2,logdepthbuf_pars_fragment:j2,logdepthbuf_pars_vertex:eT,logdepthbuf_vertex:tT,map_fragment:nT,map_pars_fragment:iT,map_particle_fragment:rT,map_particle_pars_fragment:sT,metalnessmap_fragment:oT,metalnessmap_pars_fragment:aT,morphinstance_vertex:lT,morphcolor_vertex:uT,morphnormal_vertex:cT,morphtarget_pars_vertex:hT,morphtarget_vertex:fT,normal_fragment_begin:dT,normal_fragment_maps:pT,normal_pars_fragment:mT,normal_pars_vertex:gT,normal_vertex:vT,normalmap_pars_fragment:_T,clearcoat_normal_fragment_begin:xT,clearcoat_normal_fragment_maps:yT,clearcoat_pars_fragment:MT,iridescence_pars_fragment:ST,opaque_fragment:wT,packing:ET,premultiplied_alpha_fragment:TT,project_vertex:AT,dithering_fragment:bT,dithering_pars_fragment:RT,roughnessmap_fragment:CT,roughnessmap_pars_fragment:PT,shadowmap_pars_fragment:LT,shadowmap_pars_vertex:IT,shadowmap_vertex:NT,shadowmask_pars_fragment:DT,skinbase_vertex:UT,skinning_pars_vertex:FT,skinning_vertex:OT,skinnormal_vertex:kT,specularmap_fragment:zT,specularmap_pars_fragment:BT,tonemapping_fragment:HT,tonemapping_pars_fragment:GT,transmission_fragment:VT,transmission_pars_fragment:WT,uv_pars_fragment:XT,uv_pars_vertex:YT,uv_vertex:qT,worldpos_vertex:$T,background_vert:KT,background_frag:ZT,backgroundCube_vert:JT,backgroundCube_frag:QT,cube_vert:jT,cube_frag:eA,depth_vert:tA,depth_frag:nA,distance_vert:iA,distance_frag:rA,equirect_vert:sA,equirect_frag:oA,linedashed_vert:aA,linedashed_frag:lA,meshbasic_vert:uA,meshbasic_frag:cA,meshlambert_vert:hA,meshlambert_frag:fA,meshmatcap_vert:dA,meshmatcap_frag:pA,meshnormal_vert:mA,meshnormal_frag:gA,meshphong_vert:vA,meshphong_frag:_A,meshphysical_vert:xA,meshphysical_frag:yA,meshtoon_vert:MA,meshtoon_frag:SA,points_vert:wA,points_frag:EA,shadow_vert:TA,shadow_frag:AA,sprite_vert:bA,sprite_frag:RA},Ue={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},nr={basic:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Vn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Vn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new be(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Vn([Ue.points,Ue.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Vn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Vn([Ue.common,Ue.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Vn([Ue.sprite,Ue.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Vn([Ue.common,Ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Vn([Ue.lights,Ue.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};nr.physical={uniforms:Vn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Eu={r:0,b:0,g:0},CA=new xt,B1=new rt;B1.set(-1,0,0,0,1,0,0,0,1);function PA(t,e,n,i,r,s){const o=new be(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(g){let x=!1;const y=p(g);y===null?v(o,a):y&&y.isColor&&(v(y,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,x){const y=p(x);y&&y.isCubeTexture?(u===void 0&&(u=new ut(new Nt(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Zo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(CA.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(B1),u.material.toneMapped=_t.getTransfer(y.colorSpace)!==Ct,(c!==y||h!==y.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ut(new On(2,2),new Zn({name:"BackgroundMaterial",uniforms:Zo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=_t.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,x){g.getRGB(Eu,D1(t)),n.buffers.color.setClear(Eu.r,Eu.g,Eu.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:M,dispose:f}}function LA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(R,O,D,L,B){let q=!1;const U=h(R,L,D,O);s!==U&&(s=U,u(s.object)),q=p(R,L,D,B),q&&m(R,L,D,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(R,O,D,L),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function c(R){return t.deleteVertexArray(R)}function h(R,O,D,L){const B=L.wireframe===!0;let q=i[O.id];q===void 0&&(q={},i[O.id]=q);const U=R.isInstancedMesh===!0?R.id:0;let z=q[U];z===void 0&&(z={},q[U]=z);let V=z[D.id];V===void 0&&(V={},z[D.id]=V);let Y=V[B];return Y===void 0&&(Y=d(l()),V[B]=Y),Y}function d(R){const O=[],D=[],L=[];for(let B=0;B<n;B++)O[B]=0,D[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,O,D,L){const B=s.attributes,q=O.attributes;let U=0;const z=D.getAttributes();for(const V in z)if(z[V].location>=0){const $=B[V];let fe=q[V];if(fe===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),$===void 0||$.attribute!==fe||fe&&$.data!==fe.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function m(R,O,D,L){const B={},q=O.attributes;let U=0;const z=D.getAttributes();for(const V in z)if(z[V].location>=0){let $=q[V];$===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const fe={};fe.attribute=$,$&&$.data&&(fe.data=$.data),B[V]=fe,U++}s.attributes=B,s.attributesNum=U,s.index=L}function M(){const R=s.newAttributes;for(let O=0,D=R.length;O<D;O++)R[O]=0}function v(R){f(R,0)}function f(R,O){const D=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;D[R]=1,L[R]===0&&(t.enableVertexAttribArray(R),L[R]=1),B[R]!==O&&(t.vertexAttribDivisor(R,O),B[R]=O)}function g(){const R=s.newAttributes,O=s.enabledAttributes;for(let D=0,L=O.length;D<L;D++)O[D]!==R[D]&&(t.disableVertexAttribArray(D),O[D]=0)}function x(R,O,D,L,B,q,U){U===!0?t.vertexAttribIPointer(R,O,D,B,q):t.vertexAttribPointer(R,O,D,L,B,q)}function y(R,O,D,L){M();const B=L.attributes,q=D.getAttributes(),U=O.defaultAttributeValues;for(const z in q){const V=q[z];if(V.location>=0){let Y=B[z];if(Y===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){const $=Y.normalized,fe=Y.itemSize,Ce=e.get(Y);if(Ce===void 0)continue;const Q=Ce.buffer,ve=Ce.type,Pe=Ce.bytesPerElement,me=ve===t.INT||ve===t.UNSIGNED_INT||Y.gpuType===x0;if(Y.isInterleavedBufferAttribute){const Se=Y.data,ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ft=Y.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let He=0;He<V.locationSize;He++)f(V.location+He,Se.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let He=0;He<V.locationSize;He++)v(V.location+He);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let He=0;He<V.locationSize;He++)x(V.location+He,fe/V.locationSize,ve,$,ke*Pe,(ft+fe/V.locationSize*He)*Pe,me)}else{if(Y.isInstancedBufferAttribute){for(let Se=0;Se<V.locationSize;Se++)f(V.location+Se,Y.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<V.locationSize;Se++)v(V.location+Se);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Se=0;Se<V.locationSize;Se++)x(V.location+Se,fe/V.locationSize,ve,$,fe*Pe,fe/V.locationSize*Se*Pe,me)}}else if(U!==void 0){const $=U[z];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(V.location,$);break;case 3:t.vertexAttrib3fv(V.location,$);break;case 4:t.vertexAttrib4fv(V.location,$);break;default:t.vertexAttrib1fv(V.location,$)}}}}g()}function w(){C();for(const R in i){const O=i[R];for(const D in O){const L=O[D];for(const B in L){const q=L[B];for(const U in q)c(q[U].object),delete q[U];delete L[B]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;const O=i[R.id];for(const D in O){const L=O[D];for(const B in L){const q=L[B];for(const U in q)c(q[U].object),delete q[U];delete L[B]}}delete i[R.id]}function _(R){for(const O in i){const D=i[O];for(const L in D){const B=D[L];if(B[R.id]===void 0)continue;const q=B[R.id];for(const U in q)c(q[U].object),delete q[U];delete B[R.id]}}}function S(R){for(const O in i){const D=i[O],L=R.isInstancedMesh===!0?R.id:0,B=D[L];if(B!==void 0){for(const q in B){const U=B[q];for(const z in U)c(U[z].object),delete U[z];delete B[q]}delete D[L],Object.keys(D).length===0&&delete i[O]}}}function C(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function IA(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function NA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==sr&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gi&&_!==Yi&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(tt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:E}}function DA(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new $r,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,p){const m=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,f=t.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,x=g*4;let y=f.clippingState||null;l.value=y,y=c(m,d,x,p);for(let w=0;w!==x;++w)y[w]=n[w];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,m){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,m!==!0||v===null){const f=p+M*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,y=p;x!==M;++x,y+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class k0 extends ei{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new w1(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Nt(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:Os});s.uniforms.tEquirect.value=n;const o=new ut(r,s),a=n.minFilter;return n.minFilter===is&&(n.minFilter=ai),new dp(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const $g=256,UA=3,FA=20,H1=256,G1=16,OA=3,kA=new F,zA=new be;class Al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dp(1,10,null),this._boxMesh=new ut(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=kA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(zA));const v=new dp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max($g,d1(e))}_fromTexture(e,n){e.mapping===Xo||e.mapping===ml?this._setSize(e.image.length===0?$g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Kg(e,!1,!1),i=Math.log2(e)-UA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Xo||e.mapping===ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BA(),this._integrationMaterial=HA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/G1);for(let o=0;o<=i;o++){const a=Al.lodToRoughness(o,i);if(o>i-OA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(H1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=GA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Kg(t,e,n){return new k0(t,{minFilter:is,generateMipmaps:e,type:jn,colorSpace:Rc,depthBuffer:n})}function Dl(t,e,n){return new Zn({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:n,side:Qn,blending:Os,depthTest:!1,depthWrite:!1})}function BA(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function HA(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function GA(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Zg(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jg(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Uh||p===Fh)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const M=new k0(m.height);return M.fromEquirectangularTexture(t,d),e.set(d,M),d.addEventListener("dispose",u),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===Uh||p===Fh,M=p===Xo||p===ml;if(m||M){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Al(t)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Al(t)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,p){return p===Uh?d.mapping=Xo:p===Fh&&(d.mapping=ml),d}function l(d){let p=0;const m=6;for(let M=0;M<m;M++)d[M]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function WA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ju("WebGLRenderer: "+i+" extension not supported."),r}}}function XA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function c(m){const M=m.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function h(m){const M=m.index,v=m.attributes.position;let f=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?y1:x1,y=new x(Math.ceil(g/3)*6,1),w=y.array;if(M!==null){const _=M.array;f=M.version;for(let S=0,C=0;S<g;S+=3){const b=_[S+0],R=_[S+1],O=_[S+2];w[C++]=b,w[C++]=R,w[C++]=R,w[C++]=O,w[C++]=O,w[C++]=b}}else{f=v.version;for(let _=0,S=0;_<g;_+=3){const C=_+0,b=_+1,R=_+2;w[S++]=C,w[S++]=b,w[S++]=b,w[S++]=R,w[S++]=R,w[S++]=C}}y.version=f;const E=s.get(m);E&&e.remove(E),s.set(m,y)}function d(m){const M=s.get(m);if(M){const v=m.index;v!==null&&M.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function YA(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*o),n.update(d,i,1)}function u(h,d,p){p!==0&&(t.drawElementsInstanced(i,d,s,h*o,p),n.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let M=0;for(let v=0;v<p;v++)M+=d[v];n.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function qA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:Tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function $A(t,e,n){const i=new WeakMap,r=new Wt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let w=a.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),S=new g1(_,w,E,h);S.type=Yi,S.needsUpdate=!0;const C=y*4;for(let R=0;R<h;R++){const O=f[R],D=g[R],L=x[R],B=w*E*4*R;for(let q=0;q<O.count;q++){const U=q*C;m===!0&&(r.fromBufferAttribute(O,q),_[B+U+0]=r.x,_[B+U+1]=r.y,_[B+U+2]=r.z,_[B+U+3]=0),M===!0&&(r.fromBufferAttribute(D,q),_[B+U+4]=r.x,_[B+U+5]=r.y,_[B+U+6]=r.z,_[B+U+7]=0),v===!0&&(r.fromBufferAttribute(L,q),_[B+U+8]=r.x,_[B+U+9]=r.y,_[B+U+10]=r.z,_[B+U+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new he(w,E)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function KA(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const ZA={[d0]:"LINEAR_TONE_MAPPING",[p0]:"REINHARD_TONE_MAPPING",[m0]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[v0]:"AGX_TONE_MAPPING",[_0]:"NEUTRAL_TONE_MAPPING",[g0]:"CUSTOM_TONE_MAPPING"};function JA(t,e,n,i,r,s){const o=new ei(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new ln;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new U1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ut(c,h),p=new O0(-1,1,1,-1,0,1);let m=null,M=null,v=!1,f,g=null,x=[],y=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,y=x.length>0&&x[0].isRenderPass===!0;const E=o.width,_=o.height;x.length>0&&a===null&&(a=new ei(E,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new ei(E,_,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new $o(E,_),s===!0&&(u.format=rs,u.type=Yo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const b=x[C];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(w,E){if(v||w.toneMapping===Ar&&x.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Ar,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=f,v=!0;let _=o,S=a;for(let C=0;C<x.length;C++){const b=x[C];b.enabled!==!1&&(b.render(w,S,_,E),b.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==w.outputColorSpace||M!==w.toneMapping){m=w.outputColorSpace,M=w.toneMapping,h.defines={},_t.getTransfer(m)===Ct&&(h.defines.SRGB_TRANSFER="");const C=ZA[M];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(d,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const V1=new kn,W1=new $o(1,1),X1=new E1(1),Y1=new g1,q1=new kw,$1=new w1,Qg=[],jg=[],ev=new Float32Array(16),tv=new Float32Array(9),nv=new Float32Array(4);function ia(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Qg[r];if(s===void 0&&(s=new Float32Array(r),Qg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function mn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function gn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ah(t,e){let n=jg[e];n===void 0&&(n=new Int32Array(e),jg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function QA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function jA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2fv(this.addr,e),gn(n,e)}}function e3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(mn(n,e))return;t.uniform3fv(this.addr,e),gn(n,e)}}function t3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4fv(this.addr,e),gn(n,e)}}function n3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;nv.set(i),t.uniformMatrix2fv(this.addr,!1,nv),gn(n,i)}}function i3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;tv.set(i),t.uniformMatrix3fv(this.addr,!1,tv),gn(n,i)}}function r3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;ev.set(i),t.uniformMatrix4fv(this.addr,!1,ev),gn(n,i)}}function s3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function o3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2iv(this.addr,e),gn(n,e)}}function a3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(mn(n,e))return;t.uniform3iv(this.addr,e),gn(n,e)}}function l3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4iv(this.addr,e),gn(n,e)}}function u3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function c3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2uiv(this.addr,e),gn(n,e)}}function h3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(mn(n,e))return;t.uniform3uiv(this.addr,e),gn(n,e)}}function f3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4uiv(this.addr,e),gn(n,e)}}function lh(t){return t.version===0&&(t.compareFunction=h1,t.needsUpdate=!0),t}function d3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=lh(W1):s=V1,n.setTexture2D(e||s,r)}function p3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||q1,r)}function m3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=lh(X1):s=$1,n.setTextureCube(e||s,r)}function g3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Y1,r)}function v3(t){switch(t){case 5126:return QA;case 35664:return jA;case 35665:return e3;case 35666:return t3;case 35674:return n3;case 35675:return i3;case 35676:return r3;case 5124:case 35670:return s3;case 35667:case 35671:return o3;case 35668:case 35672:return a3;case 35669:case 35673:return l3;case 5125:return u3;case 36294:return c3;case 36295:return h3;case 36296:return f3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function _3(t,e){t.uniform1fv(this.addr,e)}function x3(t,e){const n=ia(e,this.size,2);t.uniform2fv(this.addr,n)}function y3(t,e){const n=ia(e,this.size,3);t.uniform3fv(this.addr,n)}function M3(t,e){const n=ia(e,this.size,4);t.uniform4fv(this.addr,n)}function S3(t,e){const n=ia(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function w3(t,e){const n=ia(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function E3(t,e){const n=ia(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function T3(t,e){t.uniform1iv(this.addr,e)}function A3(t,e){t.uniform2iv(this.addr,e)}function b3(t,e){t.uniform3iv(this.addr,e)}function R3(t,e){t.uniform4iv(this.addr,e)}function C3(t,e){t.uniform1uiv(this.addr,e)}function P3(t,e){t.uniform2uiv(this.addr,e)}function L3(t,e){t.uniform3uiv(this.addr,e)}function I3(t,e){t.uniform4uiv(this.addr,e)}function N3(t,e,n){const i=this.cache,r=e.length,s=ah(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=lh(W1):o=V1;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function D3(t,e,n){const i=this.cache,r=e.length,s=ah(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||q1,s[o])}function U3(t,e,n){const i=this.cache,r=e.length,s=ah(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=lh(X1):o=$1;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function F3(t,e,n){const i=this.cache,r=e.length,s=ah(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Y1,s[o])}function O3(t){switch(t){case 5126:return _3;case 35664:return x3;case 35665:return y3;case 35666:return M3;case 35674:return S3;case 35675:return w3;case 35676:return E3;case 5124:case 35670:return T3;case 35667:case 35671:return A3;case 35668:case 35672:return b3;case 35669:case 35673:return R3;case 5125:return C3;case 36294:return P3;case 36295:return L3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return D3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return F3}}class k3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=v3(n.type)}}class z3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=O3(n.type)}}class B3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const hf=/(\w+)(\])?(\[|\.)?/g;function iv(t,e){t.seq.push(e),t.map[e.id]=e}function H3(t,e,n){const i=t.name,r=i.length;for(hf.lastIndex=0;;){const s=hf.exec(i),o=hf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){iv(n,u===void 0?new k3(a,t,e):new z3(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new B3(a),iv(n,h)),n=h}}}class ec{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);H3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function rv(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const G3=37297;let V3=0;function W3(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const sv=new rt;function X3(t){_t._getMatrix(sv,_t.workingColorSpace,t);const e=`mat3( ${sv.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case Cc:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ov(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+W3(t.getShaderSource(e),a)}else return s}function Y3(t,e){const n=X3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const q3={[d0]:"Linear",[p0]:"Reinhard",[m0]:"Cineon",[nh]:"ACESFilmic",[v0]:"AgX",[_0]:"Neutral",[g0]:"Custom"};function $3(t,e){const n=q3[e];return n===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Tu=new F;function K3(){_t.getLuminanceCoefficients(Tu);const t=Tu.x.toFixed(4),e=Tu.y.toFixed(4),n=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function J3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Q3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ca(t){return t!==""}function av(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pp(t){return t.replace(j3,eb)}function eb(t,e){const n=at[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pp(n)}const tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uv(t){return t.replace(tb,nb)}function nb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cv(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ib={[$u]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function rb(t){return ib[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sb={[ml]:"ENVMAP_MODE_REFRACTION"};function ob(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":sb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ab={[th]:"ENVMAP_BLENDING_MULTIPLY",[nw]:"ENVMAP_BLENDING_MIX",[iw]:"ENVMAP_BLENDING_ADD"};function lb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":ab[t.combine]||"ENVMAP_BLENDING_NONE"}function ub(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=rb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ob(n),h=lb(n),d=Z3(n),p=J3(s),m=r.createProgram();let M,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ca).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ca).join(`
`),v.length>0&&(v+=`
`)):(M=[cv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),v=[cv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ar?"#define TONE_MAPPING":"",n.toneMapping!==Ar?at.tonemapping_pars_fragment:"",n.toneMapping!==Ar?$3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Y3("linearToOutputTexel",n.outputColorSpace),K3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ca).join(`
`)),o=pp(o),o=av(o,n),o=lv(o,n),a=pp(a),a=av(a,n),a=lv(a,n),o=uv(o),a=uv(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===cg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===cg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+M+o,x=f+v+a,y=rv(r,r.VERTEX_SHADER,g),w=rv(r,r.FRAGMENT_SHADER,x);r.attachShader(m,y),r.attachShader(m,w),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(b){if(t.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(w)||"",L=R.trim(),B=O.trim(),q=D.trim();let U=!0,z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,y,w);else{const V=ov(r,y,"vertex"),Y=ov(r,w,"fragment");Tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+V+`
`+Y)}else L!==""?tt("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(z=!1);z&&(b.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:M},fragmentShader:{log:q,prefix:v}})}r.deleteShader(y),r.deleteShader(w),_=new ec(r,m),S=Q3(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,G3)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=V3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}let cb=0;class hb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new fb(e),n.set(e,i)),i}}class fb{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}}function db(t){return t===Xs||t===Ac||t===bc}function pb(t,e,n,i,r,s){const o=new v1,a=new hb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,b,R,O){const D=b.fog,L=R.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||B,q),z=d[_.type];let V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=Y!==void 0?Y.length:0;let fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let Ce,Q,ve,Pe;if(z){const xe=nr[z];Ce=xe.vertexShader,Q=xe.fragmentShader}else{Ce=_.vertexShader,Q=_.fragmentShader;const xe=a.getVertexShaderStage(_),it=a.getFragmentShaderStage(_);a.update(_,xe,it),ve=xe.id,Pe=it.id}const me=t.getRenderTarget(),Se=t.state.buffers.depth.getReversed(),ke=R.isInstancedMesh===!0,ft=R.isBatchedMesh===!0,He=!!_.map,$e=!!_.matcap,Ke=!!U,le=Ke&&U.isPMREMTexture===!0,ge=!!_.aoMap,Te=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,Ze=!!_.displacementMap,ze=!!_.emissiveMap,et=!!_.metalnessMap,je=!!_.roughnessMap,Je=_.anisotropy>0,H=_.clearcoat>0,bt=_.diffuseRoughness>0,Qe=_.dispersion>0,ot=_.retroreflectivity>0,Ae=_.iridescence>0,nt=_.sheen>0,Ne=_.transmission>0,Ye=Je&&!!_.anisotropyMap,P=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,K=H&&!!_.clearcoatRoughnessMap,ce=bt&&!!_.diffuseRoughnessMap,ae=Ae&&!!_.iridescenceMap,ye=Ae&&!!_.iridescenceThicknessMap,Me=nt&&!!_.sheenColorMap,se=nt&&!!_.sheenRoughnessMap,oe=!!_.specularMap,_e=!!_.specularColorMap,k=!!_.specularIntensityMap,ne=Ne&&!!_.transmissionMap,I=Ne&&!!_.thicknessMap,Z=!!_.gradientMap,j=!!_.alphaMap,N=_.alphaTest>0,G=!!_.alphaHash,ie=!!_.extensions;let X=Ar;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(X=t.toneMapping);const de=le?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Oe={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:Q,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ft,batchingColor:ft&&R._colorsTexture!==null,instancing:ke,instancingColor:ke&&R.instanceColor!==null,instancingMorph:ke&&R.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:$e,envMap:Ke,envMapMode:Ke&&U.mapping,envMapPMREM:le,envMapMaxLod:le?de.length-1:null,envMapSize:le?de[0].width:null,aoMap:ge,lightMap:Te,bumpMap:ue,normalMap:we,displacementMap:Ze,emissiveMap:ze,normalMapObjectSpace:we&&_.normalMapType===ow,normalMapTangentSpace:we&&_.normalMapType===qo,packedNormalMap:we&&_.normalMapType===qo&&db(_.normalMap.format),metalnessMap:et,roughnessMap:je,anisotropy:Je,anisotropyMap:Ye,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:bt,diffuseRoughnessMap:ce,dispersion:Qe,retroreflection:ot,iridescence:Ae,iridescenceMap:ae,iridescenceThicknessMap:ye,sheen:nt,sheenColorMap:Me,sheenRoughnessMap:se,specularMap:oe,specularColorMap:_e,specularIntensityMap:k,transmission:Ne,transmissionMap:ne,thicknessMap:I,gradientMap:Z,opaque:_.transparent===!1&&_.blending===Ga&&_.alphaToCoverage===!1,alphaMap:j,alphaTest:N,alphaHash:G,combine:_.combine,mapUv:He&&p(_.map.channel),aoMapUv:ge&&p(_.aoMap.channel),lightMapUv:Te&&p(_.lightMap.channel),bumpMapUv:ue&&p(_.bumpMap.channel),normalMapUv:we&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:et&&p(_.metalnessMap.channel),roughnessMapUv:je&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:oe&&p(_.specularMap.channel),specularColorMapUv:_e&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:ne&&p(_.transmissionMap.channel),thicknessMapUv:I&&p(_.thicknessMap.channel),alphaMapUv:j&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||Je),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(He||j),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:X,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Ct,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qn,flipSided:_.side===Qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),f(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=d[_.type];let C;if(S){const b=nr[S];C=Tl.clone(b.uniforms)}else C=_.uniforms;return C}function x(_,S){let C=c.get(S);return C!==void 0?++C.usedTimes:(C=new ub(t,S,_,r),u.push(C),c.set(S,C)),C}function y(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:E}}function mb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function gb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function hv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function fv(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,M,v,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=m,g.materialVariant=o(d),g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function l(d,p,m,M,v,f,g){g.reversedDepth===!0&&(v=-v);const x=a(d,p,m,M,v,f);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):n.push(x)}function u(d,p,m,M,v,f){const g=a(d,p,m,M,v,f);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function c(d,p){n.length>1&&n.sort(d||gb),i.length>1&&i.sort(p||hv),r.length>1&&r.sort(p||hv)}function h(){for(let d=e,p=t.length;d<p;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function vb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new fv,t.set(i,[o])):r>=s.length?(o=new fv,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function _b(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new be};break;case"SpotLight":n={position:new F,direction:new F,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new be,groundColor:new be};break;case"RectAreaLight":n={color:new be,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function xb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let yb=0;function Mb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Sb(t){const e=new _b,n=xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new F);const r=new F,s=new xt,o=new xt;function a(u){let c=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,M=0,v=0,f=0,g=0,x=0,y=0,w=0,E=0,_=0,S=0,C=0,b=0;u.sort(Mb);for(let O=0,D=u.length;O<D;O++){const L=u[O],B=L.color,q=L.intensity,U=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xs?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=B.r*q,h+=B.g*q,d+=B.b*q;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],q);b++}else if(L.isSunLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,$=n.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=z;const fe=Y.getViewportCount();for(let Ce=0;Ce<fe;Ce++)i.sunShadowMatrix[M+Ce]=Y.getMatrix(Ce),i.sunShadowCascade[M+Ce]=Y._cascadeData[Ce];M+=fe,m++}i.sun[p]=V,p++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,$=n.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[v]=$,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=L.shadow.matrix,w++}i.directional[v]=V,v++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(B).multiplyScalar(q),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[g]=V;const Y=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,Y.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[g]=Y.matrix,L.castShadow){const $=n.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=z,_++}g++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(B).multiplyScalar(q),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=V,x++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const Y=L.shadow,$=n.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=L.shadow.matrix,E++}i.point[f]=V,f++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(q),V.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[y]=V,y++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==f||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=f,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,R.sunLength=p,R.directionalLength=v,R.pointLength=f,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=b,i.version=yb++)}function l(u,c){let h=0,d=0,p=0,m=0,M=0,v=0;const f=c.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const y=u[g];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),h++}else if(y.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(y.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),m++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function dv(t){const e=new Sb(t),n=[],i=[],r=[];function s(h){c.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function wb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new dv(t),e.set(r,[a])):s>=o.length?(a=new dv(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ab=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],bb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],pv=new xt,xa=new F,ff=new F;function Rb(t,e,n){let i=new yl;const r=new he,s=new he,o=new Wt,a=new HE,l=new GE,u={},c=n.maxTextureSize,h={[Ws]:Qn,[Qn]:Ws,[qn]:qn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Eb,fragmentShader:Tb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new ln;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ut(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let f=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===jx&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$u);const C=t.getRenderTarget(),b=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=f!==this.type;D&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){const q=E[L],U=q.shadow;if(U===void 0){tt("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const z=U.getFrameExtents();r.multiply(z),s.copy(U.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,U.mapSize.y=s.y));const V=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ba){if(q.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ei(r.x,r.y,{format:Xs,type:jn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new $o(r.x,r.y,Yi),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=vs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn}else q.isPointLight?(U.map=new k0(r.x),U.map.depthTexture=new E1(r.x,ur)):(U.map=new ei(r.x,r.y),U.map.depthTexture=new $o(r.x,r.y,ur)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=vs,this.type===$u?(U.map.depthTexture.compareFunction=V?c1:u1,U.map.depthTexture.minFilter=ai,U.map.depthTexture.magFilter=ai):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,S);const $=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let fe=0;fe<Y;fe++){const Ce=U.getCamera(fe);if(q.isPointLight){const Q=U.camera,ve=U.matrix,Pe=q.distance||Q.far;Pe!==Q.far&&(Q.far=Pe,Q.updateProjectionMatrix()),xa.setFromMatrixPosition(q.matrixWorld),Q.position.copy(xa),ff.copy(Q.position),ff.add(Ab[fe]),Q.up.copy(bb[fe]),Q.lookAt(ff),Q.updateMatrixWorld(),ve.makeTranslation(-xa.x,-xa.y,-xa.z),pv.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(pv,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,fe),t.clear();else{fe===0&&(t.setRenderTarget(U.map),t.clear());const Q=U.getViewport(fe);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),O.viewport(o)}i=U.getFrustum(fe),y(_,S,Ce,q,$,this.type)}U.isPointLightShadow!==!0&&this.type===ba&&g(U,S),U.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(C,b,R)};function g(E,_){const S=e.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(r.x,r.y,{format:Xs,type:jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,d,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,p,M,null)}function x(E,_,S,C){let b=null;const R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=b.uuid,D=_.uuid;let L=u[O];L===void 0&&(L={},u[O]=L);let B=L[D];B===void 0&&(B=b.clone(),L[D]=B,_.addEventListener("dispose",w)),b=B}if(b.visible=_.visible,b.wireframe=_.wireframe,C===ba?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=t.properties.get(b);O.light=S}return b}function y(E,_,S,C,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===ba)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const L=e.update(E),B=E.material;if(Array.isArray(B)){const q=L.groups;for(let U=0,z=q.length;U<z;U++){const V=q[U],Y=B[V.materialIndex];if(Y&&Y.visible){const $=x(E,Y,C,R);E.onBeforeShadow(t,E,_,S,L,$,V),t.renderBufferDirect(S,null,L,$,E,V),E.onAfterShadow(t,E,_,S,L,$,V)}}}else if(B.visible){const q=x(E,B,C,R);E.onBeforeShadow(t,E,_,S,L,q,null),t.renderBufferDirect(S,null,L,q,E,null),E.onAfterShadow(t,E,_,S,L,q,null)}}const D=E.children;for(let L=0,B=D.length;L<B;L++)y(D[L],_,S,C,b,R)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const C=u[S],b=E.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function Cb(t,e){function n(){let k=!1;const ne=new Wt;let I=null;const Z=new Wt(0,0,0,0);return{setMask:function(j){I!==j&&!k&&(t.colorMask(j,j,j,j),I=j)},setLocked:function(j){k=j},setClear:function(j,N,G,ie,X){X===!0&&(j*=ie,N*=ie,G*=ie),ne.set(j,N,G,ie),Z.equals(ne)===!1&&(t.clearColor(j,N,G,ie),Z.copy(ne))},reset:function(){k=!1,I=null,Z.set(-1,0,0,0)}}}function i(){let k=!1,ne=!1,I=null,Z=null,j=null;return{setReversed:function(N){if(ne!==N){const G=e.get("EXT_clip_control");N?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),ne=N;const ie=j;j=null,this.setClear(ie)}},getReversed:function(){return ne},setTest:function(N){N?Se(t.DEPTH_TEST):ke(t.DEPTH_TEST)},setMask:function(N){I!==N&&!k&&(t.depthMask(N),I=N)},setFunc:function(N){if(ne&&(N=vw[N]),Z!==N){switch(N){case wd:t.depthFunc(t.NEVER);break;case Ed:t.depthFunc(t.ALWAYS);break;case Td:t.depthFunc(t.LESS);break;case pl:t.depthFunc(t.LEQUAL);break;case Ad:t.depthFunc(t.EQUAL);break;case bd:t.depthFunc(t.GEQUAL);break;case Rd:t.depthFunc(t.GREATER);break;case Cd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Z=N}},setLocked:function(N){k=N},setClear:function(N){j!==N&&(j=N,ne&&(N=1-N),t.clearDepth(N))},reset:function(){k=!1,I=null,Z=null,j=null,ne=!1}}}function r(){let k=!1,ne=null,I=null,Z=null,j=null,N=null,G=null,ie=null,X=null;return{setTest:function(de){k||(de?Se(t.STENCIL_TEST):ke(t.STENCIL_TEST))},setMask:function(de){ne!==de&&!k&&(t.stencilMask(de),ne=de)},setFunc:function(de,Oe,xe){(I!==de||Z!==Oe||j!==xe)&&(t.stencilFunc(de,Oe,xe),I=de,Z=Oe,j=xe)},setOp:function(de,Oe,xe){(N!==de||G!==Oe||ie!==xe)&&(t.stencilOp(de,Oe,xe),N=de,G=Oe,ie=xe)},setLocked:function(de){k=de},setClear:function(de){X!==de&&(t.clearStencil(de),X=de)},reset:function(){k=!1,ne=null,I=null,Z=null,j=null,N=null,G=null,ie=null,X=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,m=[],M=null,v=!1,f=null,g=null,x=null,y=null,w=null,E=null,_=null,S=new be(0,0,0),C=0,b=!1,R=null,O=null,D=null,L=null,B=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=z>=2);let Y=null,$={};const fe=t.getParameter(t.SCISSOR_BOX),Ce=t.getParameter(t.VIEWPORT),Q=new Wt().fromArray(fe),ve=new Wt().fromArray(Ce);function Pe(k,ne,I,Z){const j=new Uint8Array(4),N=t.createTexture();t.bindTexture(k,N),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let G=0;G<I;G++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,Z,0,t.RGBA,t.UNSIGNED_BYTE,j):t.texImage2D(ne+G,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,j);return N}const me={};me[t.TEXTURE_2D]=Pe(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=Pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=Pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=Pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(t.DEPTH_TEST),o.setFunc(pl),ue(!1),we(ag),Se(t.CULL_FACE),ge(Os);function Se(k){c[k]!==!0&&(t.enable(k),c[k]=!0)}function ke(k){c[k]!==!1&&(t.disable(k),c[k]=!1)}function ft(k,ne){return d[k]!==ne?(t.bindFramebuffer(k,ne),d[k]=ne,k===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ne),k===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ne),!0):!1}function He(k,ne){let I=m,Z=!1;if(k){I=p.get(ne),I===void 0&&(I=[],p.set(ne,I));const j=k.textures;if(I.length!==j.length||I[0]!==t.COLOR_ATTACHMENT0){for(let N=0,G=j.length;N<G;N++)I[N]=t.COLOR_ATTACHMENT0+N;I.length=j.length,Z=!0}}else I[0]!==t.BACK&&(I[0]=t.BACK,Z=!0);Z&&t.drawBuffers(I)}function $e(k){return M!==k?(t.useProgram(k),M=k,!0):!1}const Ke={[fo]:t.FUNC_ADD,[zS]:t.FUNC_SUBTRACT,[BS]:t.FUNC_REVERSE_SUBTRACT};Ke[HS]=t.MIN,Ke[GS]=t.MAX;const le={[VS]:t.ZERO,[WS]:t.ONE,[XS]:t.SRC_COLOR,[e1]:t.SRC_ALPHA,[JS]:t.SRC_ALPHA_SATURATE,[KS]:t.DST_COLOR,[qS]:t.DST_ALPHA,[YS]:t.ONE_MINUS_SRC_COLOR,[t1]:t.ONE_MINUS_SRC_ALPHA,[ZS]:t.ONE_MINUS_DST_COLOR,[$S]:t.ONE_MINUS_DST_ALPHA,[QS]:t.CONSTANT_COLOR,[jS]:t.ONE_MINUS_CONSTANT_COLOR,[ew]:t.CONSTANT_ALPHA,[tw]:t.ONE_MINUS_CONSTANT_ALPHA};function ge(k,ne,I,Z,j,N,G,ie,X,de){if(k===Os){v===!0&&(ke(t.BLEND),v=!1);return}if(v===!1&&(Se(t.BLEND),v=!0),k!==kS){if(k!==f||de!==b){if((g!==fo||w!==fo)&&(t.blendEquation(t.FUNC_ADD),g=fo,w=fo),de)switch(k){case Ga:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dl:t.blendFunc(t.ONE,t.ONE);break;case lg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ug:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Tt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ga:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case lg:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ug:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",k);break}x=null,y=null,E=null,_=null,S.set(0,0,0),C=0,f=k,b=de}return}j=j||ne,N=N||I,G=G||Z,(ne!==g||j!==w)&&(t.blendEquationSeparate(Ke[ne],Ke[j]),g=ne,w=j),(I!==x||Z!==y||N!==E||G!==_)&&(t.blendFuncSeparate(le[I],le[Z],le[N],le[G]),x=I,y=Z,E=N,_=G),(ie.equals(S)===!1||X!==C)&&(t.blendColor(ie.r,ie.g,ie.b,X),S.copy(ie),C=X),f=k,b=!1}function Te(k,ne){k.side===qn?ke(t.CULL_FACE):Se(t.CULL_FACE);let I=k.side===Qn;ne&&(I=!I),ue(I),k.blending===Ga&&k.transparent===!1?ge(Os):ge(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Z=k.stencilWrite;a.setTest(Z),Z&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ze(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Se(t.SAMPLE_ALPHA_TO_COVERAGE):ke(t.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){R!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),R=k)}function we(k){k!==FS?(Se(t.CULL_FACE),k!==O&&(k===ag?t.cullFace(t.BACK):k===OS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ke(t.CULL_FACE),O=k}function Ze(k){k!==D&&(U&&t.lineWidth(k),D=k)}function ze(k,ne,I){k?(Se(t.POLYGON_OFFSET_FILL),(L!==ne||B!==I)&&(L=ne,B=I,o.getReversed()&&(ne=-ne,I=-I),t.polygonOffset(ne,I))):ke(t.POLYGON_OFFSET_FILL)}function et(k){k?Se(t.SCISSOR_TEST):ke(t.SCISSOR_TEST)}function je(k){k===void 0&&(k=t.TEXTURE0+q-1),Y!==k&&(t.activeTexture(k),Y=k)}function Je(k,ne,I){I===void 0&&(Y===null?I=t.TEXTURE0+q-1:I=Y);let Z=$[I];Z===void 0&&(Z={type:void 0,texture:void 0},$[I]=Z),(Z.type!==k||Z.texture!==ne)&&(Y!==I&&(t.activeTexture(I),Y=I),t.bindTexture(k,ne||me[k]),Z.type=k,Z.texture=ne)}function H(){const k=$[Y];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function bt(){try{t.compressedTexImage2D(...arguments)}catch(k){Tt("WebGLState:",k)}}function Qe(){try{t.compressedTexImage3D(...arguments)}catch(k){Tt("WebGLState:",k)}}function ot(){try{t.texSubImage2D(...arguments)}catch(k){Tt("WebGLState:",k)}}function Ae(){try{t.texSubImage3D(...arguments)}catch(k){Tt("WebGLState:",k)}}function nt(){try{t.compressedTexSubImage2D(...arguments)}catch(k){Tt("WebGLState:",k)}}function Ne(){try{t.compressedTexSubImage3D(...arguments)}catch(k){Tt("WebGLState:",k)}}function Ye(){try{t.texStorage2D(...arguments)}catch(k){Tt("WebGLState:",k)}}function P(){try{t.texStorage3D(...arguments)}catch(k){Tt("WebGLState:",k)}}function T(){try{t.texImage2D(...arguments)}catch(k){Tt("WebGLState:",k)}}function K(){try{t.texImage3D(...arguments)}catch(k){Tt("WebGLState:",k)}}function ce(k){return h[k]!==void 0?h[k]:t.getParameter(k)}function ae(k,ne){h[k]!==ne&&(t.pixelStorei(k,ne),h[k]=ne)}function ye(k){Q.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function Me(k){ve.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),ve.copy(k))}function se(k,ne){let I=u.get(ne);I===void 0&&(I=new WeakMap,u.set(ne,I));let Z=I.get(k);Z===void 0&&(Z=t.getUniformBlockIndex(ne,k.name),t.uniformBlockBinding(ne,Z,Z),I.set(k,Z))}function oe(k,ne,I){const j=u.get(ne).get(k);l[j]!==I&&(t.bindBufferBase(t.UNIFORM_BUFFER,j,I),l[j]=I)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},h={},Y=null,$={},d={},l={},p=new WeakMap,m=[],M=null,v=!1,f=null,g=null,x=null,y=null,w=null,E=null,_=null,S=new be(0,0,0),C=0,b=!1,R=null,O=null,D=null,L=null,B=null,Q.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:ke,bindFramebuffer:ft,drawBuffers:He,useProgram:$e,setBlending:ge,setMaterial:Te,setFlipSided:ue,setCullFace:we,setLineWidth:Ze,setPolygonOffset:ze,setScissorTest:et,activeTexture:je,bindTexture:Je,unbindTexture:H,compressedTexImage2D:bt,compressedTexImage3D:Qe,texImage2D:T,texImage3D:K,pixelStorei:ae,getParameter:ce,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:Ye,texStorage3D:P,texSubImage2D:ot,texSubImage3D:Ae,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ne,scissor:ye,viewport:Me,reset:_e}}function Pb(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,c=new WeakMap,h=new Set;let d;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(P=>m.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return v?new OffscreenCanvas(P,T):Pc("canvas")}function g(P,T,K){let ce=1;const ae=Ye(P);if((ae.width>K||ae.height>K)&&(ce=K/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ye=Math.floor(ce*ae.width),Me=Math.floor(ce*ae.height);d===void 0&&(d=f(ye,Me));const se=T?f(ye,Me):d;return se.width=ye,se.height=Me,se.getContext("2d").drawImage(P,0,0,ye,Me),tt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ye+"x"+Me+")."),se}else return"data"in P&&tt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){t.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(P,T,K,ce,ae,ye=!1){if(P!==null){if(t[P]!==void 0)return t[P];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===t.RED&&(K===t.FLOAT&&(se=t.R32F),K===t.HALF_FLOAT&&(se=t.R16F),K===t.UNSIGNED_BYTE&&(se=t.R8),K===t.UNSIGNED_SHORT&&Me&&(se=Me.R16_EXT),K===t.SHORT&&Me&&(se=Me.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(se=t.R8UI),K===t.UNSIGNED_SHORT&&(se=t.R16UI),K===t.UNSIGNED_INT&&(se=t.R32UI),K===t.BYTE&&(se=t.R8I),K===t.SHORT&&(se=t.R16I),K===t.INT&&(se=t.R32I)),T===t.RG&&(K===t.FLOAT&&(se=t.RG32F),K===t.HALF_FLOAT&&(se=t.RG16F),K===t.UNSIGNED_BYTE&&(se=t.RG8),K===t.UNSIGNED_SHORT&&Me&&(se=Me.RG16_EXT),K===t.SHORT&&Me&&(se=Me.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(se=t.RG8UI),K===t.UNSIGNED_SHORT&&(se=t.RG16UI),K===t.UNSIGNED_INT&&(se=t.RG32UI),K===t.BYTE&&(se=t.RG8I),K===t.SHORT&&(se=t.RG16I),K===t.INT&&(se=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(se=t.RGB8UI),K===t.UNSIGNED_SHORT&&(se=t.RGB16UI),K===t.UNSIGNED_INT&&(se=t.RGB32UI),K===t.BYTE&&(se=t.RGB8I),K===t.SHORT&&(se=t.RGB16I),K===t.INT&&(se=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),K===t.UNSIGNED_INT&&(se=t.RGBA32UI),K===t.BYTE&&(se=t.RGBA8I),K===t.SHORT&&(se=t.RGBA16I),K===t.INT&&(se=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&Me&&(se=Me.RGB16_EXT),K===t.SHORT&&Me&&(se=Me.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),T===t.RGBA){const oe=ye?Cc:_t.getTransfer(ae);K===t.FLOAT&&(se=t.RGBA32F),K===t.HALF_FLOAT&&(se=t.RGBA16F),K===t.UNSIGNED_BYTE&&(se=oe===Ct?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&Me&&(se=Me.RGBA16_EXT),K===t.SHORT&&Me&&(se=Me.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(P,T){let K;return P?T===null||T===ur||T===Yo?K=t.DEPTH24_STENCIL8:T===Yi?K=t.DEPTH32F_STENCIL8:T===vl&&(K=t.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ur||T===Yo?K=t.DEPTH_COMPONENT24:T===Yi?K=t.DEPTH_COMPONENT32F:T===vl&&(K=t.DEPTH_COMPONENT16),K}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==ai?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);i.get(P).__ref=T,m.add(T),M.register(P,T,T)}function b(P){const T=i.get(P).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function R(P){D(P.target)}function O(P){L(P.target)}function D(P){P.removeEventListener("dispose",R),b(P),q(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",O),b(P),z(P)}function B(){for(const P of m){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):D(T))}m.clear(),h.clear()}function q(P){const T=i.get(P);if(T.__webglInit===void 0)return;const K=P.source,ce=p.get(K);if(ce){const ae=ce[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(P),Object.keys(ce).length===0&&p.delete(K)}i.remove(P)}function U(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const K=P.source,ce=p.get(K);delete ce[T.__cacheKey],o.memory.textures--}function z(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&D(K),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let ye=0;ye<T.__webglFramebuffer[ae].length;ye++)t.deleteFramebuffer(T.__webglFramebuffer[ae][ye]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=P.textures;for(let ae=0,ye=ce.length;ae<ye;ae++){const Me=i.get(ce[ae]);Me.__webglTexture&&(t.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ce[ae])}i.remove(P)}let V=0;function Y(){V=0}function $(){return V}function fe(P){V=P}function Ce(){const P=V;return P>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,P}function Q(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ve(P,T){const K=i.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const ce=P.image;if(ce===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(K,P,T);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function Pe(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Te(K,P,T);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function me(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Te(K,P,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function Se(P,T){const K=i.get(P);if(P.version>0&&K.__version!==P.version){ue(K,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const ke={[gl]:t.REPEAT,[wr]:t.CLAMP_TO_EDGE,[Pd]:t.MIRRORED_REPEAT},ft={[Tn]:t.NEAREST,[rw]:t.NEAREST_MIPMAP_NEAREST,[jl]:t.NEAREST_MIPMAP_LINEAR,[ai]:t.LINEAR,[Oh]:t.LINEAR_MIPMAP_NEAREST,[is]:t.LINEAR_MIPMAP_LINEAR},He={[lw]:t.NEVER,[h1]:t.ALWAYS,[uw]:t.LESS,[u1]:t.LEQUAL,[cw]:t.EQUAL,[c1]:t.GEQUAL,[hw]:t.GREATER,[fw]:t.NOTEQUAL};function $e(P,T){if(T.type===Yi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ai||T.magFilter===Oh||T.magFilter===jl||T.magFilter===is||T.minFilter===ai||T.minFilter===Oh||T.minFilter===jl||T.minFilter===is)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,ke[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,ke[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,ke[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,ft[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==jl&&T.minFilter!==is||T.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),C(T));const ce=T.source;let ae=p.get(ce);ae===void 0&&(ae={},p.set(ce,ae));const ye=Q(T);if(ye!==P.__cacheKey){ae[ye]===void 0&&(ae[ye]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ae[ye].usedTimes++;const Me=ae[P.__cacheKey];Me!==void 0&&(ae[P.__cacheKey].usedTimes--,Me.usedTimes===0&&U(T)),P.__cacheKey=ye,P.__webglTexture=ae[ye].texture}return K}function le(P,T,K){return Math.floor(Math.floor(P/K)/T)}function ge(P,T,K,ce){const ye=P.updateRanges;if(ye.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,ce,T.data);else{ye.sort((k,ne)=>k.start-ne.start);let Me=0;for(let k=1;k<ye.length;k++){const ne=ye[Me],I=ye[k],Z=ne.start+ne.count,j=le(I.start,T.width,4),N=le(ne.start,T.width,4);I.start<=Z+1&&j===N&&le(I.start+I.count-1,T.width,4)===j?ne.count=Math.max(ne.count,I.start+I.count-ne.start):(++Me,ye[Me]=I)}ye.length=Me+1;const se=n.getParameter(t.UNPACK_ROW_LENGTH),oe=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let k=0,ne=ye.length;k<ne;k++){const I=ye[k],Z=Math.floor(I.start/4),j=Math.ceil(I.count/4),N=Z%T.width,G=Math.floor(Z/T.width),ie=j,X=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,N),n.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,N,G,ie,X,K,ce,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,se),n.pixelStorei(t.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function Te(P,T,K){let ce=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=t.TEXTURE_3D);const ae=Ke(P,T),ye=T.source;n.bindTexture(ce,P.__webglTexture,t.TEXTURE0+K);const Me=i.get(ye);if(ye.version!==Me.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const X=_t.getPrimaries(_t.workingColorSpace),de=T.colorSpace===es?null:_t.getPrimaries(T.colorSpace),Oe=T.colorSpace===es||X===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=g(T.image,!1,r.maxTextureSize);oe=Ne(T,oe);const _e=s.convert(T.format,T.colorSpace),k=s.convert(T.type);let ne=E(T.internalFormat,_e,k,T.normalized,T.colorSpace,T.isVideoTexture);$e(ce,T);let I;const Z=T.mipmaps,j=T.isVideoTexture!==!0,N=Me.__version===void 0||ae===!0,G=ye.dataReady,ie=S(T,oe);if(T.isDepthTexture)ne=_(T.format===rs,T.type),N&&(j?n.texStorage2D(t.TEXTURE_2D,1,ne,oe.width,oe.height):n.texImage2D(t.TEXTURE_2D,0,ne,oe.width,oe.height,0,_e,k,null));else if(T.isDataTexture)if(Z.length>0){j&&N&&n.texStorage2D(t.TEXTURE_2D,ie,ne,Z[0].width,Z[0].height);for(let X=0,de=Z.length;X<de;X++)I=Z[X],j?G&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,I.width,I.height,_e,k,I.data):n.texImage2D(t.TEXTURE_2D,X,ne,I.width,I.height,0,_e,k,I.data);T.generateMipmaps=!1}else j?(N&&n.texStorage2D(t.TEXTURE_2D,ie,ne,oe.width,oe.height),G&&ge(T,oe,_e,k)):n.texImage2D(t.TEXTURE_2D,0,ne,oe.width,oe.height,0,_e,k,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&N&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ie,ne,Z[0].width,Z[0].height,oe.depth);for(let X=0,de=Z.length;X<de;X++)if(I=Z[X],T.format!==sr)if(_e!==null)if(j){if(G)if(T.layerUpdates.size>0){const Oe=qg(I.width,I.height,T.format,T.type);for(const xe of T.layerUpdates){const it=I.data.subarray(xe*Oe/I.data.BYTES_PER_ELEMENT,(xe+1)*Oe/I.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,xe,I.width,I.height,1,_e,it)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,0,I.width,I.height,oe.depth,_e,I.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,X,ne,I.width,I.height,oe.depth,0,I.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?G&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,0,I.width,I.height,oe.depth,_e,k,I.data):n.texImage3D(t.TEXTURE_2D_ARRAY,X,ne,I.width,I.height,oe.depth,0,_e,k,I.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&N&&n.texStorage2D(t.TEXTURE_2D,ie,ne,Z[0].width,Z[0].height);for(let X=0,de=Z.length;X<de;X++)I=Z[X],T.format!==sr?_e!==null?j?G&&n.compressedTexSubImage2D(t.TEXTURE_2D,X,0,0,I.width,I.height,_e,I.data):n.compressedTexImage2D(t.TEXTURE_2D,X,ne,I.width,I.height,0,I.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?G&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,I.width,I.height,_e,k,I.data):n.texImage2D(t.TEXTURE_2D,X,ne,I.width,I.height,0,_e,k,I.data)}else if(T.isDataArrayTexture)if(j){if(N&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ie,ne,oe.width,oe.height,oe.depth),G)if(T.layerUpdates.size>0){const X=qg(oe.width,oe.height,T.format,T.type);for(const de of T.layerUpdates){const Oe=oe.data.subarray(de*X/oe.data.BYTES_PER_ELEMENT,(de+1)*X/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,oe.width,oe.height,1,_e,k,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,k,oe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ne,oe.width,oe.height,oe.depth,0,_e,k,oe.data);else if(T.isData3DTexture)j?(N&&n.texStorage3D(t.TEXTURE_3D,ie,ne,oe.width,oe.height,oe.depth),G&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,k,oe.data)):n.texImage3D(t.TEXTURE_3D,0,ne,oe.width,oe.height,oe.depth,0,_e,k,oe.data);else if(T.isFramebufferTexture){if(N)if(j)n.texStorage2D(t.TEXTURE_2D,ie,ne,oe.width,oe.height);else{let X=oe.width,de=oe.height;for(let Oe=0;Oe<ie;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,ne,X,de,0,_e,k,null),X>>=1,de>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const X=t.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),oe.parentNode!==X){X.appendChild(oe),h.add(T),X.onpaint=de=>{const Oe=de.changedElements;for(const xe of h)Oe.includes(xe.image)&&(xe.needsUpdate=!0)},X.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,oe);else{const Oe=t.RGBA,xe=t.RGBA,it=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,xe,it,oe)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Z.length>0){if(j&&N){const X=Ye(Z[0]);n.texStorage2D(t.TEXTURE_2D,ie,ne,X.width,X.height)}for(let X=0,de=Z.length;X<de;X++)I=Z[X],j?G&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,_e,k,I):n.texImage2D(t.TEXTURE_2D,X,ne,_e,k,I);T.generateMipmaps=!1}else if(j){if(N){const X=Ye(oe);n.texStorage2D(t.TEXTURE_2D,ie,ne,X.width,X.height)}G&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,k,oe)}else n.texImage2D(t.TEXTURE_2D,0,ne,_e,k,oe);x(T)&&T.mipmapsAutoUpdate===!0&&y(ce),Me.__version=ye.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,K){if(T.image.length!==6)return;const ce=Ke(P,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+K);const ye=i.get(ae);if(ae.version!==ye.__version||ce===!0){n.activeTexture(t.TEXTURE0+K);const Me=_t.getPrimaries(_t.workingColorSpace),se=T.colorSpace===es?null:_t.getPrimaries(T.colorSpace),oe=T.colorSpace===es||Me===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let xe=0;xe<6;xe++)!_e&&!k?ne[xe]=g(T.image[xe],!0,r.maxCubemapSize):ne[xe]=k?T.image[xe].image:T.image[xe],ne[xe]=Ne(T,ne[xe]);const I=ne[0],Z=s.convert(T.format,T.colorSpace),j=s.convert(T.type);let N=E(T.internalFormat,Z,j,T.normalized,T.colorSpace);const G=T.isVideoTexture!==!0,ie=ye.__version===void 0||ce===!0,X=ae.dataReady;let de=S(T,I);$e(t.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(N=_(T.format===rs,T.type),ie)if(G)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,N,I.width,I.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,N,I.width,I.height,0,Z,j,null)}else if(_e){G&&ie&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,N,I.width,I.height);for(let xe=0;xe<6;xe++){Oe=ne[xe].mipmaps;for(let it=0;it<Oe.length;it++){const Et=Oe[it];T.format!==sr?Z!==null?G?X&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Et.width,Et.height,Z,Et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,N,Et.width,Et.height,0,Et.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Et.width,Et.height,Z,j,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,N,Et.width,Et.height,0,Z,j,Et.data)}}}else{if(Oe=T.mipmaps,G&&ie){Oe.length>0&&de++;const xe=Ye(ne[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,N,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(k){G?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne[xe].width,ne[xe].height,Z,j,ne[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,N,ne[xe].width,ne[xe].height,0,Z,j,ne[xe].data);for(let it=0;it<Oe.length;it++){const Dt=Oe[it].image[xe].image;G?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Dt.width,Dt.height,Z,j,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,N,Dt.width,Dt.height,0,Z,j,Dt.data)}}else{G?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Z,j,ne[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,N,Z,j,ne[xe]);for(let it=0;it<Oe.length;it++){const Et=Oe[it];G?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Z,j,Et.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,N,Z,j,Et.image[xe])}}}x(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),ye.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function we(P,T,K,ce,ae,ye){const Me=s.convert(K.format,K.colorSpace),se=s.convert(K.type),oe=E(K.internalFormat,Me,se,K.normalized,K.colorSpace),_e=i.get(T),k=i.get(K);if(k.__renderTarget=T,!_e.__hasExternalTextures){const ne=Math.max(1,T.width>>ye),I=Math.max(1,T.height>>ye);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,ye,oe,ne,I,T.depth,0,Me,se,null):n.texImage2D(ae,ye,oe,ne,I,0,Me,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,ae,k.__webglTexture,0,ot(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,ae,k.__webglTexture,ye),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(P,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const ce=T.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,ye=_(T.stencilBuffer,ae),Me=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(T),ye,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(T),ye,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ye,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,P)}else{const ce=T.textures;for(let ae=0;ae<ce.length;ae++){const ye=ce[ae],Me=s.convert(ye.format,ye.colorSpace),se=s.convert(ye.type),oe=E(ye.internalFormat,Me,se,ye.normalized,ye.colorSpace);Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(T),oe,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(T),oe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,oe,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ze(P,T,K){const ce=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const ye=ce?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),ce?Se(T.depthTexture,0):ve(T.depthTexture,0);const Me=ae.__webglTexture,se=ot(T),oe=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,_e=T.depthTexture.format===rs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===vs)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,oe,Me,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,_e,oe,Me,0);else if(T.depthTexture.format===rs)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,oe,Me,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,_e,oe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(P){const T=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ce=0;ce<6;ce++)ze(T.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],P,0):ze(T.__webglFramebuffer,P,0);else if(K){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=t.createRenderbuffer(),Ze(T.__webglDepthbuffer[ce],P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,ye),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Ze(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ye),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ye)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function je(P,T,K){const ce=i.get(P);T!==void 0&&we(ce.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&et(P)}function Je(P){const T=P.texture,K=i.get(P),ce=i.get(T);P.addEventListener("dispose",O),C(P);const ae=P.textures,ye=P.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=T.version,o.memory.textures++),ye){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let oe=0;oe<T.mipmaps.length;oe++)K.__webglFramebuffer[se][oe]=t.createFramebuffer()}else K.__webglFramebuffer[se]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[se]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(Me)for(let se=0,oe=ae.length;se<oe;se++){const _e=i.get(ae[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){const oe=ae[se];K.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[se]);const _e=s.convert(oe.format,oe.colorSpace),k=s.convert(oe.type),ne=E(oe.internalFormat,_e,k,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),I=ot(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,I,ne,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,K.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),Ze(K.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ye){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),$e(t.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)we(K.__webglFramebuffer[se][oe],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else we(K.__webglFramebuffer[se],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Me){for(let se=0,oe=ae.length;se<oe;se++){const _e=ae[se],k=i.get(_e);let ne=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,k.__webglTexture),$e(ne,_e),we(K.__webglFramebuffer,P,_e,t.COLOR_ATTACHMENT0+se,ne,0),x(_e)&&y(ne)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,ce.__webglTexture),$e(se,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)we(K.__webglFramebuffer[oe],P,T,t.COLOR_ATTACHMENT0,se,oe);else we(K.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,se,0);x(T)?y(se):T.mipmaps.length>0&&t.texParameteri(se,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&et(P)}function H(P){const T=P.textures;for(let K=0,ce=T.length;K<ce;K++){const ae=T[K];if(x(ae)&&ae.mipmapsAutoUpdate===!0){const ye=w(P),Me=i.get(ae).__webglTexture;n.bindTexture(ye,Me),y(ye),n.unbindTexture()}}}const bt=[];function Qe(P){if(P.samples>0){if(Ae(P)===!1){const T=P.textures,K=P.width,ce=P.height;let ae=t.COLOR_BUFFER_BIT;const ye=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=i.get(P),se=T.length>1;if(se)for(let _e=0;_e<T.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const k=i.get(T[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,k,0)}t.blitFramebuffer(0,0,K,ce,0,0,K,ce,ae,t.NEAREST),l===!0&&(bt.length=0,bt.push(t.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(ye),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<T.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const k=i.get(T[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,k,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ot(P){return Math.min(r.maxSamples,P.samples)}function Ae(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nt(P){const T=o.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Ne(P,T){const K=P.colorSpace,ce=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Rc&&K!==es&&(_t.getTransfer(K)===Ct?(ce!==sr||ae!==gi)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",K)),T}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ce,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Pe,this.setTexture3D=me,this.setTextureCube=Se,this.rebindTextures=je,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=B}function Lb(t,e){function n(i,r=es){let s;const o=_t.getTransfer(r);if(i===gi)return t.UNSIGNED_BYTE;if(i===y0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===M0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===s1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===o1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===i1)return t.BYTE;if(i===r1)return t.SHORT;if(i===vl)return t.UNSIGNED_SHORT;if(i===x0)return t.INT;if(i===ur)return t.UNSIGNED_INT;if(i===Yi)return t.FLOAT;if(i===jn)return t.HALF_FLOAT;if(i===a1)return t.ALPHA;if(i===l1)return t.RGB;if(i===sr)return t.RGBA;if(i===vs)return t.DEPTH_COMPONENT;if(i===rs)return t.DEPTH_STENCIL;if(i===S0)return t.RED;if(i===w0)return t.RED_INTEGER;if(i===Xs)return t.RG;if(i===E0)return t.RG_INTEGER;if(i===T0)return t.RGBA_INTEGER;if(i===Ku||i===Zu||i===Ju||i===Qu)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ku)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ju)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ku)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ju)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ld||i===Id||i===Nd||i===Dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Ac||i===Bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ud||i===Fd)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Od)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kd)return s.COMPRESSED_R11_EAC;if(i===zd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ac)return s.COMPRESSED_RG11_EAC;if(i===Bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ep)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tp||i===np||i===ip)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===tp)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===np)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ip)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===sp||i===bc||i===op)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===op)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Db{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new T1(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Zn({vertexShader:Ib,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ut(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ub extends Ks{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",v=new Db,f={},g=n.getContextAttributes();let x=null,y=null;const w=[],E=[],_=new he;let S=null,C=null;const b=new mi;b.viewport=new Wt;const R=new mi;R.viewport=new Wt;const O=[b,R],D=new XE;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=w[Q];return ve===void 0&&(ve=new Xh,w[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=w[Q];return ve===void 0&&(ve=new Xh,w[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=w[Q];return ve===void 0&&(ve=new Xh,w[Q]=ve),ve.getHandSpace()};function q(Q){const ve=E.indexOf(Q.inputSource);if(ve===-1)return;const Pe=w[ve];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,u||o),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let Q=0;Q<w.length;Q++){const ve=E[Q];ve!==null&&(E[Q]=null,w[Q].disconnect(ve))}L=null,B=null,v.reset();for(const Q in f)delete f[Q];if(e.setRenderTarget(x),p=null,d=null,h=null,r=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,me=null,Se=null;g.depth&&(Se=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Pe=g.stencil?rs:vs,me=g.stencil?Yo:ur);const ke={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ke),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ei(d.textureWidth,d.textureHeight,{format:sr,type:gi,depthTexture:new $o(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,Pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ei(p.framebufferWidth,p.framebufferHeight,{format:sr,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(Q){for(let ve=0;ve<Q.removed.length;ve++){const Pe=Q.removed[ve],me=E.indexOf(Pe);me>=0&&(E[me]=null,w[me].disconnect(Pe))}for(let ve=0;ve<Q.added.length;ve++){const Pe=Q.added[ve];let me=E.indexOf(Pe);if(me===-1){for(let ke=0;ke<w.length;ke++)if(ke>=E.length){E.push(Pe),me=ke;break}else if(E[ke]===null){E[ke]=Pe,me=ke;break}if(me===-1)break}const Se=w[me];Se&&Se.connect(Pe)}}function V(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ve=Q.near,Pe=Q.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),D.near=R.near=b.near=ve,D.far=R.far=b.far=Pe,(L!==D.near||B!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,B=D.far),D.layers.mask=Q.layers.mask|6,b.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const me=Q.parent,Se=D.cameras;V(D,me);for(let ke=0;ke<Se.length;ke++)V(Se[ke],me);D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),Y(Q,D,me)};function Y(Q,ve,Pe){Pe===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(Pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=xl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(Q){return f[Q]};let $=null;function fe(Q,ve){if(c=ve.getViewerPose(u||o),m=ve,c!==null){const Pe=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let me=!1;Pe.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let He=0;He<Pe.length;He++){const $e=Pe[He];let Ke=null;if(p!==null)Ke=p.getViewport($e);else{const ge=h.getViewSubImage(d,$e);Ke=ge.viewport,He===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let le=O[He];le===void 0&&(le=new mi,le.layers.enable(He),le.viewport=new Wt,O[He]=le),le.matrix.fromArray($e.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray($e.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),He===0&&(D.matrix.copy(le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(le)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const He=h.getDepthInformation(Pe[0]);He&&He.isValid&&He.texture&&v.init(He,r.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let He=0;He<Pe.length;He++){const $e=Pe[He].camera;if($e){let Ke=f[$e];Ke||(Ke=new T1,f[$e]=Ke);const le=h.getCameraImage($e);Ke.sourceTexture=le}}}}for(let Pe=0;Pe<w.length;Pe++){const me=E[Pe],Se=w[Pe];me!==null&&Se!==void 0&&Se.update(me,ve,u||o)}$&&$(Q,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}const Ce=new z1;Ce.setAnimationLoop(fe),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}}const Fb=new xt,K1=new rt;K1.set(-1,0,0,0,1,0,0,0,1);function Ob(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,D1(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,g,x,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),m(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,g,x):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Qn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Qn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),x=g.envMap,y=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(K1),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,g,x){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=x*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function kb(t,e,n,i){let r={},s={};function o(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,x){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(u(g),s[g.id]=E)}function l(g){const x=t.createBuffer(),y=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],y=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,_=y.length;E<_;E++){const S=y[E];if(Array.isArray(S))for(let C=0,b=S.length;C<b;C++)c(S[C],E,C,w);else c(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(g,x,y,w){if(d(g,x,y,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const b=_[C],R=M(b,!0);h(b,g.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,g.__data)}}function h(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function d(g,x,y,w){const E=g.value,_=x+"_"+y;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let C=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(C=!0);return C}return p(E,w,_)}function p(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const w=x[y];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let y=0;const w=16;for(let _=0,S=x.length;_<S;_++){const C=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,R=C.length;b<R;b++){const O=C[b],D=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(x[_])||Array.isArray(O.value);let B=y;for(let U=0,z=D.length;U<z;U++){const V=D[U],Y=M(V,L),$=y%w,fe=$%Y.boundary,Ce=$+fe;y+=fe,Ce!==0&&w-Ce<Y.storage&&(y+=w-Ce),U===0&&(B=y),y+=Y.storage}const q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}const E=y%w;return E>0&&(y+=w-E),g.__size=y,g.__cache={},this}function M(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const x=g.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:f}}const zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let er=null;function Bb(){return er===null&&(er=new S1(zb,16,16,Xs,jn),er.name="DFG_LUT",er.minFilter=ai,er.magFilter=ai,er.wrapS=wr,er.wrapT=wr,er.generateMipmaps=!1,er.needsUpdate=!0),er}class Hb{constructor(e={}){const{canvas:n=mw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=gi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,v=new Set([T0,E0,w0]),f=new Set([gi,ur,vl,Yo,y0,M0]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let R=!1,O=null,D=null,L=null,B=null;this._outputColorSpace=hn;let q=0,U=0,z=null,V=-1,Y=null;const $=new Wt,fe=new Wt;let Ce=null;const Q=new be(0);let ve=0,Pe=n.width,me=n.height,Se=1,ke=null,ft=null;const He=new Wt(0,0,Pe,me),$e=new Wt(0,0,Pe,me);let Ke=!1;const le=new yl,ge=new L0;let Te=!1,ue=!1;const we=new xt,Ze=new F,ze=new Wt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Je(){return z===null?Se:1}let H=i;function bt(A,W){return n.getContext(A,W)}let Qe,ot,Ae,nt,Ne,Ye,P,T,K,ce,ae,ye,Me,se,oe,_e,k,ne,I,Z,j,N,G;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${f0}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",xe,!1),H===null){const W="webgl2";if(H=bt(W,A),H===null)throw bt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),Tt("WebGLRenderer: "+A.message),A}function ie(){Qe=new WA(H),Qe.init(),j=new Lb(H,Qe),ot=new NA(H,Qe,e,j),Ae=new Cb(H,Qe),ot.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),D=H.createFramebuffer(),L=H.createFramebuffer(),B=H.createFramebuffer(),nt=new qA(H),Ne=new mb,Ye=new Pb(H,Qe,Ae,Ne,ot,j,nt),P=new VA(b),T=new KE(H),N=new LA(H,T),K=new XA(H,T,nt,N),ce=new KA(H,K,T,N,nt),ne=new $A(H,ot,Ye),oe=new DA(Ne),ae=new pb(b,P,Qe,ot,N,oe),ye=new Ob(b,Ne),Me=new vb,se=new wb(Qe),k=new PA(b,P,Ae,ce,m,l),_e=new Rb(b,ce,ot),G=new kb(H,nt,ot,Ae),I=new IA(H,Qe,nt),Z=new YA(H,Qe,nt),nt.programs=ae.programs,b.capabilities=ot,b.extensions=Qe,b.properties=Ne,b.renderLists=Me,b.shadowMap=_e,b.state=Ae,b.info=nt}M!==gi&&(C=new JA(M,n.width,n.height,a,r,s));const X=new Ub(b,H);this.xr=X,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(Pe,me,!1))},this.getSize=function(A){return A.set(Pe,me)},this.setSize=function(A,W,te=!0){if(X.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=A,me=W,n.width=Math.floor(A*Se),n.height=Math.floor(W*Se),te===!0&&(n.style.width=A+"px",n.style.height=W+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Pe*Se,me*Se).floor()},this.setDrawingBufferSize=function(A,W,te){Pe=A,me=W,Se=te,n.width=Math.floor(A*te),n.height=Math.floor(W*te),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(M===gi){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,W,te,J){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,W,te,J),Ae.viewport($.copy(He).multiplyScalar(Je()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,W,te,J){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,W,te,J),Ae.scissor(fe.copy($e).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){Ae.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,te=!0){let J=0;if(A){let ee=!1;if(z!==null){const Ie=z.texture.format;ee=v.has(Ie)}if(ee){const Ie=z.texture.type,Ge=f.has(Ie),Le=k.getClearColor(),Fe=k.getClearAlpha(),qe=Le.r,st=Le.g,gt=Le.b;Ge?(g[0]=qe,g[1]=st,g[2]=gt,g[3]=Fe,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=qe,x[1]=st,x[2]=gt,x[3]=Fe,H.clearBufferiv(H.COLOR,0,x))}else J|=H.COLOR_BUFFER_BIT}W&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),k.dispose(),Me.dispose(),se.dispose(),Ye.dispose(),Ne.dispose(),P.dispose(),ce.dispose(),K.dispose(),N.dispose(),G.dispose(),ae.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ji),X.removeEventListener("sessionend",re),pe.stop()};function de(A){A.preventDefault(),fg("WebGLRenderer: Context Lost."),R=!0}function Oe(){fg("WebGLRenderer: Context Restored."),R=!1;const A=nt.autoReset,W=_e.enabled,te=_e.autoUpdate,J=_e.needsUpdate,ee=_e.type;ie(),nt.autoReset=A,_e.enabled=W,_e.autoUpdate=te,_e.needsUpdate=J,_e.type=ee}function xe(A){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){const W=A.target;W.removeEventListener("dispose",it),Et(W)}function Et(A){Dt(A),Ne.remove(A)}function Dt(A){const W=Ne.get(A).programs;W!==void 0&&(W.forEach(function(te){ae.releaseProgram(te)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,te,J,ee,Ie){W===null&&(W=et);const Ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Le=ry(A,W,te,J,ee);Ae.setMaterial(J,Ge);let Fe=te.index,qe=1;if(J.wireframe===!0){if(Fe=K.getWireframeAttribute(te),Fe===void 0)return;qe=2}const st=te.drawRange,gt=te.attributes.position;let Ve=st.start*qe,vt=(st.start+st.count)*qe;Ie!==null&&(Ve=Math.max(Ve,Ie.start*qe),vt=Math.min(vt,(Ie.start+Ie.count)*qe)),Fe!==null?(Ve=Math.max(Ve,0),vt=Math.min(vt,Fe.count)):gt!=null&&(Ve=Math.max(Ve,0),vt=Math.min(vt,gt.count));const nn=vt-Ve;if(nn<0||nn===1/0)return;N.setup(ee,J,Le,te,Fe);let Ft,It=I;if(Fe!==null&&(Ft=T.get(Fe),It=Z,It.setIndex(Ft)),ee.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*Je()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(ee.isLine){let Cn=J.linewidth;Cn===void 0&&(Cn=1),Ae.setLineWidth(Cn*Je()),ee.isLineSegments?It.setMode(H.LINES):ee.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else ee.isPoints?It.setMode(H.POINTS):ee.isSprite&&It.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))It.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Cn=ee._multiDrawStarts,We=ee._multiDrawCounts,Bn=ee._multiDrawCount,At=Fe?T.get(Fe).bytesPerElement:1,Ss=Ne.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<Bn;Pn++)Ss.setValue(H,"_gl_DrawID",Pn),It.render(Cn[Pn]/At,We[Pn])}else if(ee.isInstancedMesh)It.renderInstances(Ve,nn,ee.count);else if(te.isInstancedBufferGeometry){const Cn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,We=Math.min(te.instanceCount,Cn);It.renderInstances(Ve,nn,We)}else It.render(Ve,nn)};function Qt(A,W,te,J){O!==null&&A.isNodeMaterial&&O.setObject(J,A),Te===!0&&oe.setState(A,te,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=Qn,A.needsUpdate=!0,Ti(A,W,J),A.side=Ws,A.needsUpdate=!0,Ti(A,W,J),A.side=qn):Ti(A,W,J)}this.compile=function(A,W,te=null){te===null&&(te=A),O!==null&&O.renderStart(A,W,te),E=se.get(te),E.init(W),S.push(E),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),A!==te&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,Te=oe.init(this.clippingPlanes,ue),Te===!0&&oe.setGlobalState(this.clippingPlanes,W),O!==null&&_e.render(E.state.shadowsArray,te,W);const J=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){const Le=Ie[Ge];Qt(Le,te,W,ee),J.add(Le)}else Qt(Ie,te,W,ee),J.add(Ie)}),E=S.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(A,W,te=null){const J=this.compile(A,W,te);return new Promise(ee=>{function Ie(){if(J.forEach(function(Ge){const Fe=Ne.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&J.delete(Ge)}),J.size===0){ee(A);return}setTimeout(Ie,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Mn=null;function Rn(A){Mn&&Mn(A)}function Ji(){pe.stop()}function re(){pe.start()}const pe=new z1;pe.setAnimationLoop(Rn),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(A){Mn=A,X.setAnimationLoop(A),A===null?pe.stop():pe.start()},X.addEventListener("sessionstart",Ji),X.addEventListener("sessionend",re),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(A,W);const te=X.enabled===!0&&X.isPresenting===!0,J=C!==null&&(z===null||te)&&C.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(W),W=X.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,W,z),E=se.get(A,S.length),E.init(W),E.state.textureUnits=Ye.getTextureUnits(),S.push(E),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ge.setFromArrayCamera(W):le.setFromProjectionMatrix(we,qi,W.reversedDepth),ue=this.localClippingEnabled,Te=oe.init(this.clippingPlanes,ue),w=Me.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const Ge=b.xr.getDepthSensingMesh();Ge!==null&&Re(Ge,W,-1/0,b.sortObjects)}Re(A,W,0,b.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(ke,ft),je=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,je&&k.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&oe.beginShadows();const ee=E.state.shadowsArray;if(_e.render(ee,A,W),Te===!0&&oe.endShadows(),(J&&C.hasRenderPass())===!1){const Ge=w.opaque,Le=w.transmissive;if(E.setupLights(),W.isArrayCamera){const Fe=W.cameras;if(Le.length>0)for(let qe=0,st=Fe.length;qe<st;qe++){const gt=Fe[qe];lt(Ge,Le,A,gt)}je&&k.render(A);for(let qe=0,st=Fe.length;qe<st;qe++){const gt=Fe[qe];Xe(w,A,gt,gt.viewport)}}else Le.length>0&&lt(Ge,Le,A,W),je&&k.render(A),Xe(w,A,W)}z!==null&&U===0&&(Ye.updateMultisampleRenderTarget(z),Ye.updateRenderTargetMipmap(z)),J&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,W),N.resetDefaultState(),V=-1,Y=null,S.pop(),S.length>0?(E=S[S.length-1],Ye.setTextureUnits(E.state.textureUnits),Te===!0&&oe.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function Re(A,W,te,J){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ge=W.isArrayCamera?ge:le;if(!A.frustumCulled||A.intersectsFrustum(Ge)){J&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const Le=ce.update(A),Fe=A.material;Fe.visible&&w.push(A,Le,Fe,te,ze.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=W.isArrayCamera?ge:le;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Le=ce.update(A),Fe=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ze.copy(Le.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Fe)){const qe=Le.groups;for(let st=0,gt=qe.length;st<gt;st++){const Ve=qe[st],vt=Fe[Ve.materialIndex];vt&&vt.visible&&w.push(A,Le,vt,te,ze.z,Ve,W)}}else Fe.visible&&w.push(A,Le,Fe,te,ze.z,null,W)}}}const Ie=A.children;for(let Ge=0,Le=Ie.length;Ge<Le;Ge++)Re(Ie[Ge],W,te,J)}function Xe(A,W,te,J){const{opaque:ee,transmissive:Ie,transparent:Ge}=A;E.setupLightsView(te),Te===!0&&oe.setGlobalState(b.clippingPlanes,te),J&&Ae.viewport($.copy(J)),ee.length>0&&Ut(ee,W,te),Ie.length>0&&Ut(Ie,W,te),Ge.length>0&&Ut(Ge,W,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function lt(A,W,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const Ve=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new ei(1,1,{generateMipmaps:!0,type:Ve?jn:gi,minFilter:is,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const Ie=E.state.transmissionRenderTarget[J.id],Ge=J.viewport||$;Ie.setSize(Ge.z*b.transmissionResolutionScale,Ge.w*b.transmissionResolutionScale);const Le=b.getRenderTarget(),Fe=b.getActiveCubeFace(),qe=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(Q),ve=b.getClearAlpha(),ve<1&&b.setClearColor(16777215,.5),b.clear(),je&&k.render(te);const st=b.toneMapping;b.toneMapping=Ar;const gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),Te===!0&&oe.setGlobalState(b.clippingPlanes,J),Ut(A,te,J),Ye.updateMultisampleRenderTarget(Ie),Ye.updateRenderTargetMipmap(Ie),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let vt=0,nn=W.length;vt<nn;vt++){const Ft=W[vt],{object:It,geometry:Cn,material:We,group:Bn}=Ft;if(We.side===qn&&It.layers.test(J.layers)){const At=We.side;We.side=Qn,We.needsUpdate=!0,tn(It,te,J,Cn,We,Bn),We.side=At,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ye.updateMultisampleRenderTarget(Ie),Ye.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Le,Fe,qe),b.setClearColor(Q,ve),gt!==void 0&&(J.viewport=gt),b.toneMapping=st}function Ut(A,W,te){const J=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ie=A.length;ee<Ie;ee++){const Ge=A[ee],{object:Le,geometry:Fe,group:qe}=Ge;let st=Ge.material;st.allowOverride===!0&&J!==null&&(st=J),Le.layers.test(te.layers)&&tn(Le,W,te,Fe,st,qe)}}function tn(A,W,te,J,ee,Ie){O!==null&&ee.isNodeMaterial&&O.setObject(A,ee),A.onBeforeRender(b,W,te,J,ee,Ie),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(b,W,te,J,A,Ie),ee.transparent===!0&&ee.side===qn&&ee.forceSinglePass===!1?(ee.side=Qn,ee.needsUpdate=!0,b.renderBufferDirect(te,W,J,ee,A,Ie),ee.side=Ws,ee.needsUpdate=!0,b.renderBufferDirect(te,W,J,ee,A,Ie),ee.side=qn):b.renderBufferDirect(te,W,J,ee,A,Ie),A.onAfterRender(b,W,te,J,ee,Ie)}function Ei(A){let W=0;for(const te of A)te.texture!==null&&W++;return W}function Ti(A,W,te){W.isScene!==!0&&(W=et);const J=Ne.get(A),ee=E.state.lights,Ie=E.state.shadowsArray,Ge=ee.state.version,Le=ae.getParameters(A,ee.state,Ie,W,te,E.state.lightProbeGridArray),Fe=ae.getProgramCacheKey(Le);let qe=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;const st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=P.get(A.envMap||J.environment,st),J.envMapRotation=J.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",it),qe=new Map,J.programs=qe,J.programVariants=new Map);let gt=qe.get(Fe);if(gt!==void 0){if(J.currentProgram===gt&&J.lightsStateVersion===Ge)return $0(A,Le),gt}else Le.uniforms=ae.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,te,Le),A.onBeforeCompile(Le,b),gt=ae.acquireProgram(Le,Fe),qe.set(Fe,gt),J.uniforms=Le.uniforms;const Ve=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),$0(A,Le),J.needsLights=oy(A),J.lightsStateVersion=Ge,J.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.sunLights.value=ee.state.sun,Ve.sunLightShadows.value=ee.state.sunShadow,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ve.sunShadowCascade.value=ee.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=Ei(E.state.lightProbeGridArray),J.currentProgram=gt,J.uniformsList=null,gt}function ri(A,W,te,J,ee){const Ie=Ne.get(A),Ge=Ie.currentProgram.id+","+J+","+ee;let Le=Ie.programVariants.get(Ge);return Le===void 0?(Le=Ti(A,W,te),Ie.programVariants.set(Ge,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=J,Ie.toneMapping=ee),Le}function kt(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=ec.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function $0(A,W){const te=Ne.get(A);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function ry(A,W,te,J,ee){W.isScene!==!0&&(W=et),Ye.resetTextureUnits();const Ie=W.fog,Ge=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Le=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:_t.workingColorSpace,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,qe=P.get(J.envMap||Ge,Fe),st=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,gt=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,nn=!!te.morphAttributes.color;let Ft=Ar;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ft=b.toneMapping);const It=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Cn=It!==void 0?It.length:0,We=Ne.get(J),Bn=E.state.lights;if(Te===!0&&(ue===!0||A!==Y)){const Xt=A===Y&&J.id===V;oe.setState(J,A,Xt)}let At=!1,Ss=!1;J.version===We.__version?We.needsLights&&We.lightsStateVersion!==Bn.state.version||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==qe||J.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==gt||We.morphTargets!==Ve||We.morphNormals!==vt||We.morphColors!==nn||We.morphTargetsCount!==Cn||We.numLightProbeGrids!==Ei(E.state.lightProbeGridArray)?At=!0:(We.outputColorSpace!==Le||We.toneMapping!==Ft)&&(Ss=!0):(At=!0,We.__version=J.version);let Pn=We.currentProgram;(At===!0||Ss===!0)&&(Pn=Ss===!0?ri(J,W,ee,Le,Ft):Ti(J,W,ee),O&&J.isNodeMaterial&&O.onUpdateProgram(J,Pn,We));let Ul=!1,Fr=!1,ws=!1;const yt=Pn.getUniforms(),Sn=We.uniforms;if(Ae.useProgram(Pn.program)&&(Ul=!0,Fr=!0,ws=!0),J.id!==V&&(V=J.id,Fr=!0),Ul||Y!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(H,"projectionMatrix",A.projectionMatrix),yt.setValue(H,"viewMatrix",A.matrixWorldInverse);const vn=yt.map.cameraPosition;vn!==void 0&&vn.setValue(H,Ze.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&yt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&yt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Fr=!0,ws=!0)}if(We.needsLights&&(Bn.state.sunShadowMap.length>0&&yt.setValue(H,"sunShadowMap",Bn.state.sunShadowMap,Ye),Bn.state.directionalShadowMap.length>0&&yt.setValue(H,"directionalShadowMap",Bn.state.directionalShadowMap,Ye),Bn.state.spotShadowMap.length>0&&yt.setValue(H,"spotShadowMap",Bn.state.spotShadowMap,Ye),Bn.state.pointShadowMap.length>0&&yt.setValue(H,"pointShadowMap",Bn.state.pointShadowMap,Ye)),ee.isSkinnedMesh){yt.setOptional(H,ee,"bindMatrix"),yt.setOptional(H,ee,"bindMatrixInverse");const Xt=ee.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),yt.setValue(H,"boneTexture",Xt.boneTexture,Ye))}ee.isBatchedMesh&&(yt.setOptional(H,ee,"batchingTexture"),yt.setValue(H,"batchingTexture",ee._matricesTexture,Ye),yt.setOptional(H,ee,"batchingIdTexture"),yt.setValue(H,"batchingIdTexture",ee._indirectTexture,Ye),yt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&yt.setValue(H,"batchingColorTexture",ee._colorsTexture,Ye));const Di=te.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&ne.update(ee,te,Pn),(Fr||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,yt.setValue(H,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Sn.envMapIntensity.value=W.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Bb()),Fr){if(yt.setValue(H,"toneMappingExposure",b.toneMappingExposure),We.needsLights&&sy(Sn,ws),Ie&&J.fog===!0&&ye.refreshFogUniforms(Sn,Ie),ye.refreshMaterialUniforms(Sn,J,Se,me,E.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){const Xt=y;let vn=0;for(const hr of E.state.lightProbeGridArray)hr.texture!==null&&(Xt.textures[vn]=hr.texture,Xt.min[vn]=hr.boundingBox.min,Xt.max[vn]=hr.boundingBox.max,Xt.resolution[vn]=hr.resolution,vn++);for(const hr in Xt)Xt[hr].length=vn;Sn.probesSH.value=Xt.textures,Sn.probesMin.value=Xt.min,Sn.probesMax.value=Xt.max,Sn.probesResolution.value=Xt.resolution}ec.upload(H,kt(We),Sn,Ye)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ec.upload(H,kt(We),Sn,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&yt.setValue(H,"center",ee.center),yt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),yt.setValue(H,"normalMatrix",ee.normalMatrix),yt.setValue(H,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){const Xt=J.uniformsGroups;for(let vn=0,hr=Xt.length;vn<hr;vn++){const Z0=Xt[vn];G.update(Z0,Pn),G.bind(Z0,Pn)}}return Pn}function sy(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function oy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,W,te){const J=Ne.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ne.get(A.texture).__webglTexture=W,Ne.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const te=Ne.get(A);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,te=0){z=A,q=W,U=te;let J=null,ee=!1,Ie=!1;if(A){const Le=Ne.get(A);if(Le.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(H.FRAMEBUFFER,Le.__webglFramebuffer),$.copy(A.viewport),fe.copy(A.scissor),Ce=A.scissorTest,Ae.viewport($),Ae.scissor(fe),Ae.setScissorTest(Ce),V=-1;return}else if(Le.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(Le.__hasExternalTextures)Ye.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const st=A.depthTexture;if(Le.__boundDepthTexture!==st){if(st!==null&&Ne.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const qe=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?J=qe[W][te]:J=qe[W],ee=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?J=Ne.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?J=qe[te]:J=qe,$.copy(A.viewport),fe.copy(A.scissor),Ce=A.scissorTest}else $.copy(He).multiplyScalar(Se).floor(),fe.copy($e).multiplyScalar(Se).floor(),Ce=Ke;if(te!==0&&(J=D),Ae.bindFramebuffer(H.FRAMEBUFFER,J)&&Ae.drawBuffers(A,J),Ae.viewport($),Ae.scissor(fe),Ae.setScissorTest(Ce),ee){const Le=Ne.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,te)}else if(Ie){const Le=W;for(let Fe=0;Fe<A.textures.length;Fe++){const qe=Ne.get(A.textures[Fe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Fe,qe.__webglTexture,te,Le)}}else if(A!==null&&te!==0){const Le=Ne.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Le.__webglTexture,te)}V=-1};function K0(A){const W=Ne.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=ot.textureFormatReadable(A.format),W.__typeReadable=ot.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,te,J,ee,Ie,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ae.bindFramebuffer(H.FRAMEBUFFER,Fe);try{const qe=A.textures[Le],st=qe.format,gt=qe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);const Ve=K0(qe);if(Ve.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-J&&te>=0&&te<=A.height-ee&&H.readPixels(W,te,J,ee,j.convert(st),j.convert(gt),Ie)}finally{const qe=z!==null?Ne.get(z).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,W,te,J,ee,Ie,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(W>=0&&W<=A.width-J&&te>=0&&te<=A.height-ee){Ae.bindFramebuffer(H.FRAMEBUFFER,Fe);const qe=A.textures[Le],st=qe.format,gt=qe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);const Ve=K0(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(W,te,J,ee,j.convert(st),j.convert(gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const nn=z!==null?Ne.get(z).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,nn);const Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gw(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(vt),H.deleteSync(Ft),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,te=0){const J=Math.pow(2,-te),ee=Math.floor(A.image.width*J),Ie=Math.floor(A.image.height*J),Ge=W!==null?W.x:0,Le=W!==null?W.y:0;Ye.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Ge,Le,ee,Ie),Ae.unbindTexture()},this.copyTextureToTexture=function(A,W,te=null,J=null,ee=0,Ie=0){let Ge,Le,Fe,qe,st,gt,Ve,vt,nn;const Ft=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(te!==null)Ge=te.max.x-te.min.x,Le=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,qe=te.min.x,st=te.min.y,gt=te.isBox3?te.min.z:0;else{const yt=Math.pow(2,-ee);Ge=Math.floor(Ft.width*yt),Le=Math.floor(Ft.height*yt),A.isDataArrayTexture?Fe=Ft.depth:A.isData3DTexture?Fe=Math.floor(Ft.depth*yt):Fe=1,qe=0,st=0,gt=0}J!==null?(Ve=J.x,vt=J.y,nn=J.z):(Ve=0,vt=0,nn=0);const It=j.convert(W.format),Cn=j.convert(W.type);let We;W.isData3DTexture?(Ye.setTexture3D(W,0),We=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ye.setTexture2DArray(W,0),We=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D(W,0),We=H.TEXTURE_2D),Ae.activeTexture(H.TEXTURE0),Ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),Ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ae.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const Bn=Ae.getParameter(H.UNPACK_ROW_LENGTH),At=Ae.getParameter(H.UNPACK_IMAGE_HEIGHT),Ss=Ae.getParameter(H.UNPACK_SKIP_PIXELS),Pn=Ae.getParameter(H.UNPACK_SKIP_ROWS),Ul=Ae.getParameter(H.UNPACK_SKIP_IMAGES);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,Ft.width),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft.height),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,st),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,gt);const Fr=A.isDataArrayTexture||A.isData3DTexture,ws=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const yt=Ne.get(A),Sn=Ne.get(W),Di=Ne.get(yt.__renderTarget),Xt=Ne.get(Sn.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,Di.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let vn=0;vn<Fe;vn++)Fr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.get(A).__webglTexture,ee,gt+vn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.get(W).__webglTexture,Ie,nn+vn)),H.blitFramebuffer(qe,st,qe+Ge,st+Le,Ve,vt,Ve+Ge,vt+Le,H.DEPTH_BUFFER_BIT,H.NEAREST);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Ne.has(A)){const yt=Ne.get(A),Sn=Ne.get(W);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,L),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let Di=0;Di<Fe;Di++)Fr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yt.__webglTexture,ee,gt+Di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,ee),ws?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Sn.__webglTexture,Ie,nn+Di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Sn.__webglTexture,Ie),ee!==0?H.blitFramebuffer(qe,st,qe+Ge,st+Le,Ve,vt,Ve+Ge,vt+Le,H.COLOR_BUFFER_BIT,H.NEAREST):ws?H.copyTexSubImage3D(We,Ie,Ve,vt,nn+Di,qe,st,Ge,Le):H.copyTexSubImage2D(We,Ie,Ve,vt,qe,st,Ge,Le);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ws?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(We,Ie,Ve,vt,nn,Ge,Le,Fe,It,Cn,Ft.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(We,Ie,Ve,vt,nn,Ge,Le,Fe,It,Ft.data):H.texSubImage3D(We,Ie,Ve,vt,nn,Ge,Le,Fe,It,Cn,Ft):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Ve,vt,Ge,Le,It,Cn,Ft.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Ve,vt,Ft.width,Ft.height,It,Ft.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Ve,vt,Ge,Le,It,Cn,Ft);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,Bn),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,At),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Ss),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,Pn),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,Ul),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&H.generateMipmap(We),Ae.unbindTexture()},this.initRenderTarget=function(A){Ne.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){q=0,U=0,z=null,Ae.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}}const Gb=["summer","autumn","winter"],Vr=(t,e)=>({name:t,color:new be(e)}),Er=[Vr("Titanium white",16250090),Vr("Cadmium yellow",16765471),Vr("Yellow ochre",13209390),Vr("Bright red",14826018),Vr("Crimson",10690634),Vr("Phthalo blue",2057144),Vr("Sap green",5012010),Vr("Van Dyke brown",5978658)];class Vb{constructor(){this.amounts=Er.map(()=>0),this.color=new be(15327176)}get empty(){return this.count===0}get count(){return this.amounts.filter(e=>e>.05).length}add(e){const n=this.amounts.reduce((i,r)=>i+r,0);if(n>3)for(let i=0;i<this.amounts.length;i+=1)this.amounts[i]*=3/n;this.amounts[e]+=1,this.blend()}wash(){this.amounts.fill(0),this.blend()}blend(){let e=0,n=0,i=0,r=0;if(this.amounts.forEach((s,o)=>{const a=Er[o].color;e+=s,n+=s*Math.log(a.r+.02),i+=s*Math.log(a.g+.02),r+=s*Math.log(a.b+.02)}),e===0){this.color.set(15327176);return}this.color.setRGB(Math.max(0,Math.exp(n/e)-.02),Math.max(0,Math.exp(i/e)-.02),Math.max(0,Math.exp(r/e)-.02))}names(){const e=this.amounts.map((n,i)=>({amount:n,name:Er[i].name})).filter(n=>n.amount>.05);return e.sort((n,i)=>i.amount-n.amount),e.length===0?"Clean brush":e.length===1?e[0].name:e.length===2?`${e[0].name} and ${e[1].name.toLowerCase()}`:`A mix of ${e.length} paints`}}const vr=(...t)=>t.map(e=>new be(e)),Hn=t=>new be(t),bl={summer:{grass:Hn(7312448),grassDry:Hn(11052627),far:Hn(6261333),shore:Hn(12035450),water:Hn(4027281),fir:vr(3894076,3104581,4880954),leaf:vr(8102458,6263872,9678922),flower:vr(15910205,15262964,14247578,9073880)},autumn:{grass:Hn(10128194),grassDry:Hn(12622412),far:Hn(9075272),shore:Hn(11573874),water:Hn(3827328),fir:vr(4154432,5073468,3495743),leaf:vr(14189612,12865578,14725178),flower:vr(13136943,14202442,10115740)},winter:{grass:Hn(15002094),grassDry:Hn(13620952),far:Hn(12767192),shore:Hn(13489884),water:Hn(8364984),fir:vr(5601386,4614754,6982264),leaf:vr(12101004,12891292,11049098),flower:vr(15331062,13162734,15255764)}};function Z1(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new ln;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const h=t[c];let d=0,p=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(n){let c=0;const h=[];for(let d=0;d<t.length;++d){const p=t[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=t[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=mv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][d]);const m=mv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function mv(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new pn(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const h=l/n;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<n;m++){const M=c.getComponent(d,m);a.setComponent(d+h,m,M)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}function Wb(t,e=1e-4){e=Math.max(e,Number.EPSILON);const n={},i=t.getIndex(),r=t.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(t.attributes),l=[],u=new Map,c=[],h=["getX","getY","getZ","getW"],d=e*.5,p=Math.log10(1/e),m=Math.pow(10,p),M=d*m;for(let f=0;f<s;f++){const g=i?i.getX(f):f;let x="";for(let y=0,w=a.length;y<w;y++){const E=a[y],_=t.getAttribute(E),S=_.itemSize;for(let C=0;C<S;C++)x+=`${Math.trunc(_[h[C]](g)*m+M)},`}x in n?c.push(n[x]):(l.push(g),n[x]=o,c.push(o),o++)}const v=t.clone();for(const f in t.attributes)v.setAttribute(f,gv(t.attributes[f],l,u));for(const f in t.morphAttributes)v.morphAttributes[f]=t.morphAttributes[f].map(g=>gv(g,l,u));return v.setIndex(c),v}function gv(t,e,n=new Map){const i=t.isInterleavedBufferAttribute,r=i?t.data:t,s=i?r.stride:t.itemSize;let o=i?n.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let u=0;u<e.length;u++)for(let c=0;c<s;c++)l[u*s+c]=r.array[e[u]*s+c];o=i?new r.constructor(l,s,r.meshPerAttribute):new t.constructor(l,t.itemSize,t.normalized,t.meshPerAttribute),o.setUsage(r.usage),i&&n.set(r,o)}const a=i?new t.constructor(o,t.itemSize,t.offset,t.normalized):o;return a.name=t.name,i||(a.gpuType=t.gpuType),a}function Mi(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const ht=(t,e,n)=>Math.max(e,Math.min(n,t)),En=(t,e,n)=>t+(e-t)*n,cn=(t,e,n)=>{const i=ht((n-t)/(e-t),0,1);return i*i*(3-2*i)};function Au(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Yn(t,e){const n=Math.floor(t),i=Math.floor(e),r=t-n,s=e-i,o=r*r*(3-2*r),a=s*s*(3-2*s);return En(En(Au(n,i),Au(n+1,i),o),En(Au(n,i+1),Au(n+1,i+1),o),a)}function Gi(t,e,n){let i=0,r=.5,s=0;for(let o=0;o<n;o+=1)i+=Yn(t,e)*r,s+=r,r*=.5,t=t*2.03+17.1,e=e*2.03+9.7;return i/s}function Lc(t,e=1,n=1){const i=t.getRGB({r:0,g:0,b:0},hn),r=s=>Math.round(ht(s*e,0,1)*255);return`rgba(${r(i.r)},${r(i.g)},${r(i.b)},${n.toFixed(3)})`}function on(t,e,n=0,i=1){const r=new be(e),s=Mi(i),o=t.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l+=1){const u=1+(s()-.5)*n;a[l*3]=r.r*u,a[l*3+1]=r.g*u,a[l*3+2]=r.b*u}return t.setAttribute("color",new pn(a,3)),t}function xi(t){const e=t.map(n=>{const i=n.index?n.toNonIndexed():n;return i.attributes.color||on(i,16777215),i});return Z1(e,!1)}function J1(t){t.deleteAttribute("normal");const e=Wb(t,1e-4);return e.computeVertexNormals(),e}function lr(t,e,n,i){const r=J1(t),s=r.attributes.position,o=new F;for(let a=0;a<s.count;a+=1){o.set(s.getX(a),s.getY(a),s.getZ(a));const l=Yn(o.x*n+i*3.1+o.y*n*.7,o.z*n+i*1.7-o.y*n*.6)-.5;o.multiplyScalar(1+l*e),s.setXYZ(a,o.x,o.y,o.z)}return r.computeVertexNormals(),r}class Ic{constructor(){this.piles=new Map}add(e,n,i=0,r=0,s=0,o=0,a=0,l=0,u=16777215,c=0){const h=n.index?n.toNonIndexed():n.clone();h.attributes.color||on(h,u,c,Math.round(Math.abs(i*31+r*57+s*91)*10)+1),h.applyMatrix4(new xt().makeRotationFromEuler(new ti(o,a,l)).setPosition(i,r,s));const d=this.piles.get(e);d?d.push(h):this.piles.set(e,[h])}box(e,n,i,r,s,o,a,l=16777215,u=0,c=0,h=0){const d=new Nt(n,i,r);Xb(d,n,i,r),this.add(e,d,s,o,a,u,c,h,l)}build(e,n=!0){const i=[];for(const[r,s]of this.piles){const o=new ut(Z1(s,!1),r);o.castShadow=n,o.receiveShadow=!0,e.add(o),i.push(o)}return i}}function Xb(t,e,n,i){const r=t.attributes.uv,s=[[i,n],[i,n],[e,i],[e,i],[e,n],[e,n]];for(let o=0;o<6;o+=1){const[a,l]=s[o];for(let u=0;u<4;u+=1){const c=o*4+u,h=r.getX(c)*a+o*.37,d=r.getY(c)*l+o*.21;a>=l?r.setXY(c,h,d):r.setXY(c,d,h)}}}const Rt={x:5,z:4,wall:3.1,ridge:4.9},sn={left:-3,right:2.6,bottom:.7,top:2.95},Bt={left:3.3,right:4.45,top:2.2},ks=-6.4,Pa=1.62,Bi={x:.4,z:-.95},bo=1.2,Ro=.8,Kr=.436,bi=new F(Bi.x,.88,-2.14),pi=new F(.6,1.85,3.8),St={x:-5,z:-56,rx:25,rz:12.5,level:-6.1};function ps(t,e){const n=Math.atan2(e-St.z,t-St.x),i=1+Math.sin(n*3+1)*.07+Math.sin(n*5)*.05;return 1-Math.hypot((t-St.x)/St.rx,(e-St.z)/St.rz)/i}function $n(t,e){const n=-e,i=cn(9,44,n);let r=-.5-i*5.4;const s=Math.max(0,n-76);r+=s*.125*cn(76,130,n)+(Gi(t*.016+4,e*.016,3)-.42)*26*cn(84,190,n);const o=Math.max(0,Math.abs(t)-26-i*10);r+=o*.17*cn(0,30,o),r+=(Yn(t*.09,e*.09)-.5)*1.1*cn(8,22,Math.hypot(t,e+2)),n<-6&&(r+=(-6-n)*.09),r-=cn(225,300,n)*30;const a=ps(t,e);if(a>-.35){const l=cn(-.35,.02,a);r=r*(1-l)+(St.level+.15)*l-cn(0,.3,a)*1.4}return r}function df(t,e){if(e>ks&&Math.abs(t)<5.3)return 0;const n=$n(t,e);return e>ks-1.5&&Math.abs(t)<5.3?Math.max(n,n*ht((ks-e)/1.5,0,1)):n}const Wn=new F(Bi.x,Pa,Bi.z),Nc=Math.tan(ih.degToRad(19)),Q1=Nc*(bo/Ro),Dc=ih.degToRad(3.5),j1=new F(0,Math.sin(Dc),-Math.cos(Dc)),ey=new F(0,Math.cos(Dc),Math.sin(Dc));function ty(t,e,n){return n.copy(j1).addScaledVector(ey,(1-2*e)*Nc).setX((2*t-1)*Q1).normalize()}const bu=new F;function vv(t){bu.copy(t).sub(Wn);const e=Math.max(1,bu.dot(j1));return{u:.5+bu.x/e/Q1/2,v:.5-bu.dot(ey)/e/Nc/2,scale:1/(2*e*Nc)}}const ir=new F;function ny(t,e,n){ty(t,e,ir);const i=Math.hypot(ir.x,ir.z),r=ir.x/i,s=ir.z/i,o=ir.y/i;let a=9;for(let c=9;c<240;c+=.5+c*.022){if(Wn.y+o*c<=$n(Wn.x+r*c,Wn.z+s*c)){let h=a,d=c;for(let p=0;p<7;p+=1){const m=(h+d)/2;Wn.y+o*m<=$n(Wn.x+r*m,Wn.z+s*m)?d=m:h=m}return n.set(Wn.x+r*d,0,Wn.z+s*d),n.y=$n(n.x,n.z),{sky:!1,distance:d}}a=c}let l=-9,u=150;for(let c=90;c<225;c+=5){const h=($n(Wn.x+r*c,Wn.z+s*c)-Wn.y)/c;h>l&&(l=h,u=c)}return n.set(Wn.x+r*u,0,Wn.z+s*u),n.y=$n(n.x,n.z),{sky:!0,distance:u}}function _v(t,e,n,i){return ty(t,e,ir),i.copy(Wn).addScaledVector(ir,n/Math.hypot(ir.x,ir.z))}function Yb(t,e){for(const r of e){const s=t.x-r.x,o=t.z-r.z,a=Math.hypot(s,o),l=r.r+.25;a<l&&a>1e-4&&(t.x=r.x+s/a*l,t.z=r.z+o/a*l)}const n=ps(t.x,t.z);if(n>.02){const r=t.x-St.x,s=t.z-St.z,o=1+n*.5;t.x=St.x+r*o,t.z=St.z+s*o}const i=t.x>Bt.left+.22&&t.x<Bt.right-.22;t.z>-4.02?(t.x=ht(t.x,-5+.45,Rt.x-.45),t.z=Math.min(t.z,Rt.z-.5),(!i||t.x>Bt.right||t.x<Bt.left)&&(t.z=Math.max(t.z,-4+.45)),t.z<-4+.45&&(t.x=ht(t.x,Bt.left+.24,Bt.right-.24))):(t.z>-4.45&&(i?t.x=ht(t.x,Bt.left+.24,Bt.right-.24):t.z=-4.45),t.x=ht(t.x,-42,42),t.z=Math.max(t.z,-104))}function Wr(t,e,n,i,r=!0){const s=t.canvas2d(e,e),o=s.getContext("2d",{willReadFrequently:!0}),a=o.createImageData(e,e);for(let u=0;u<e;u+=1)for(let c=0;c<e;c+=1){const[h,d,p]=n(c/e,u/e),m=(u*e+c)*4;a.data[m]=ht(h,0,1)*255,a.data[m+1]=ht(d,0,1)*255,a.data[m+2]=ht(p,0,1)*255,a.data[m+3]=255}o.putImageData(a,0,0);const l=new rh(s);return r&&(l.wrapS=gl,l.wrapT=gl),i&&(l.colorSpace=hn),l.anisotropy=8,l}const Xr=(t,e,n)=>{const i=ht((e-.8)*5,0,1),r=ht((n-.8)*5,0,1),s=t(e,n)*(1-i)+t(e-1,n)*i,o=t(e,n-1)*(1-i)+t(e-1,n-1)*i;return s*(1-r)+o*r};function qb(t){const e=(p,m)=>{const M=Gi(p*3+5,m*9,3);return .74+Math.abs(Math.sin((m*9+M*2.2)*Math.PI))*.13+(Yn(p*9,m*90)-.5)*.12},n=Wr(t,256,(p,m)=>{const M=Xr(e,p,m);return[M,M*.97,M*.93]},!0),i=Wr(t,512,(p,m)=>{const M=Math.floor(m*6),v=m*6-M,f=M*.37%1,g=(p+f)%1,x=Math.min(v,1-v)<.025||Math.min(g,1-g)<.004?.4:1,y=.8+Yn(M*7.3,3)*.32,w=Xr((E,_)=>e(E+M*.31,_*1.3+M),p,m)*y*x;return[w,w*.96,w*.9]},!0),r=Wr(t,256,(p,m)=>{const M=.62+Xr((v,f)=>Gi(v*5,f*22,3),p,m)*.46;return[M,M*.97,M*.94]},!0),s=Wr(t,256,(p,m)=>{let M=9,v=9,f=0;for(let y=-1;y<6;y+=1)for(let w=-1;w<6;w+=1){const E=(w+5)%5,_=(y+5)%5,S=(w+.2+Yn(E*9.1,_*5.3)*.7)/5,C=(y+.2+Yn(E*3.7+20,_*8.9)*.7)/5,b=Math.hypot((p-S)*1,(m-C)*1.35);b<M?(v=M,M=b,f=E*7+_):b<v&&(v=b)}const x=(.36+ht((v-M)*28,0,1)*.4)*(.85+Yn(f*3.3,1)*.3)+(Xr((y,w)=>Gi(y*14,w*14,3),p,m)-.5)*.22;return[x,x*.98,x*.95]},!0),o=Wr(t,128,(p,m)=>{const v=.82+Math.sin(p*128*Math.PI*.5)*Math.sin(m*128*Math.PI*.5)*.12+(Yn(p*40,m*40)-.5)*.1;return[v,v,v]},!1),a=Wr(t,256,(p,m)=>{const M=.45+Xr((v,f)=>Gi(v*26,f*26,3),p,m)*.8;return[M,M,M]},!0),l=Wr(t,512,(p,m)=>{const M=Xr((g,x)=>Gi(g*6,x*6,3),p,m),v=Xr((g,x)=>Gi(g*60,x*60,2),p,m),f=.68+M*.2+v*.2;return[f,f,f*.96]},!0),u=Wr(t,256,(p,m)=>{const M=.6+Xr((v,f)=>Gi(v*6,f*24,3),p,m)*.5;return[M,M,M]},!1),c=(p,m)=>{const M=t.canvas2d(p,p),v=M.getContext("2d",{willReadFrequently:!0}),f=v.createRadialGradient(p/2,p/2,0,p/2,p/2,p/2);for(const[x,y]of m)f.addColorStop(x,y);v.fillStyle=f,v.fillRect(0,0,p,p);const g=new rh(M);return g.colorSpace=hn,g},h=c(64,[[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,0.55)"],[1,"rgba(255,255,255,0)"]]),d=c(64,[[0,"rgba(0,0,0,0.6)"],[.5,"rgba(0,0,0,0.38)"],[1,"rgba(0,0,0,0)"]]);return{wood:n,planks:i,bark:r,stone:s,cloth:o,fleck:a,ground:l,water:u,glow:h,patch:d}}function $b(t){const e=t.canvas2d(512,512),n=e.getContext("2d",{willReadFrequently:!0});["#7a2f2a","#c9a15a","#35505c","#d8c59a","#8a3b30","#466a5e","#c9a15a","#5c2a2c"].forEach((o,a)=>{n.fillStyle=o,n.beginPath(),n.arc(256,256,252-a*31,0,Math.PI*2),n.fill()});const r=Mi(5);for(let o=6;o<252;o+=7){const a=Math.floor(o*.7);for(let l=0;l<a;l+=1){const u=l/a*Math.PI*2+o%14*.02;n.strokeStyle=r()<.5?"rgba(255,240,210,0.16)":"rgba(20,10,8,0.2)",n.lineWidth=2.4,n.beginPath(),n.arc(256,256,o,u,u+4/o),n.stroke()}}const s=new rh(e);return s.colorSpace=hn,s.anisotropy=8,s}const Xi=[{kind:"fir",brush:"Fan brush",paints:"Fir trees",head:"fan",most:90},{kind:"leaf",brush:"Round brush",paints:"Leafy trees",head:"round",most:80},{kind:"cloud",brush:"Blending brush",paints:"Clouds",head:"flat",most:30},{kind:"mountain",brush:"Palette knife",paints:"Mountains",head:"knife",most:16},{kind:"cabin",brush:"Flat brush",paints:"Little cabins",head:"flat",most:14},{kind:"flower",brush:"Fine brush",paints:"Wildflowers",head:"fine",most:70}],Co=Xi.map(t=>t.kind),xv=236,z0=-4,yv=170,Kb={fir:5.6,leaf:4.8,cloud:1,mountain:1,cabin:3.1,flower:2.1},Mv=new be(16777215);function Zb(t,e,n){const i=bl[e],r=s=>s[Math.floor(n*s.length)%s.length].clone();return t==="fir"?r(i.fir):t==="leaf"?r(i.leaf):t==="flower"?r(i.flower):t==="cloud"?new be(16775922):t==="cabin"?new be(9067062):new be(8689325)}function Uc(t,e,n,i,r,s){const o=Mi(i*7919+13),a=o(),l=r?r.clone():Zb(t,s,o());r&&t==="cloud"&&l.lerp(Mv,.5),r&&t==="mountain"&&l.lerp(Mv,.14),r&&(t==="fir"||t==="leaf")&&l.multiplyScalar(.92+o()*.16);const u=new F;let c=Kb[t]*(.85+a*.32),h=0,d=!1,p=!1;if(t==="mountain")_v(e,Math.min(n,.5),xv,u),u.y=Math.max(u.y,20+a*6),c=u.y-z0,h=xv;else{const m=ny(e,n,u);h=m.distance,t==="cloud"&&(m.sky||h>130)?(_v(e,n,yv,u),c=13+a*9,h=yv):t==="cloud"?(p=!0,c=2.6+h*.055,u.y+=c*.3):(c*=ht(.46+h/55,.6,3.3),d=ps(u.x,u.z)>-.01,d&&(u.y=-5.75))}return{kind:t,u:e,v:n,seed:i,color:l,mixed:r!==null,pos:u,size:c,distance:h,island:d,mist:p}}const Zr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",pf=23,mp=3;function Jb(t,e){const n=[],i=t.slice(-pf*mp);for(let r=0;r<mp;r+=1){let s=Zr[e==="summer"?0:e==="autumn"?1:2];for(const o of i.slice(r*pf,(r+1)*pf)){const a=o.color.getRGB({r:0,g:0,b:0},hn),l=Math.round(ht(a.r,0,1)*15)*256+Math.round(ht(a.g,0,1)*15)*16+Math.round(ht(a.b,0,1)*15);s+=Zr[Co.indexOf(o.kind)*10+o.seed%10]+Zr[Math.round(ht(o.u,0,1)*63)]+Zr[Math.round(ht(o.v,0,1)*63)]+Zr[l>>6]+Zr[l&63]}n.push(s)}return n}function Qb(t){let e="summer";const n=[];for(const i of t){const r=Zr.indexOf(i.charAt(0));e=r===1?"autumn":r===2?"winter":"summer";for(let s=1;s+4<i.length;s+=5){const o=[0,1,2,3,4].map(c=>Zr.indexOf(i.charAt(s+c))),a=Co[Math.floor(o[0]/10)];if(!a||o.some(c=>c<0))continue;const l=Uc(a,o[1]/63,o[2]/63,o[0]%10+10*n.length,null,e),u=o[3]*64+o[4];l.color.setRGB((u>>8&15)/15,(u>>4&15)/15,(u&15)/15,hn),n.push(l)}}return{season:e,things:n}}const jb=13218954;function B0(t,e,n,i){const r=new Pt,s=Xi[t].head,o=(d,p)=>{const m=new ut(d,p);m.castShadow=!0,r.add(m)};if(s==="knife"){const d=new U0;return d.moveTo(0,0),d.quadraticCurveTo(.022,-.03,.016,-.1),d.lineTo(-.016,-.1),d.quadraticCurveTo(-.022,-.03,0,0),o(new sh(d,{depth:.0015,bevelEnabled:!1}),i),o(new Mt(.004,.005,.05,8).translate(0,-.12,0),n),o(new Mt(.011,.014,.12,12).translate(0,-.2,0),e),r}const a=s==="fan"?.25:s==="flat"?.42:1,l=s==="fan"?.042:s==="flat"?.028:s==="fine"?.007:.017,u=s==="fan"?.011:s==="flat"?.024:s==="fine"?.005:.013,c=s==="fine"?.03:.052,h=s==="round"||s==="fine"?l*.4:l;return o(new Mt(h,u,c,18,3).scale(1,1,a).translate(0,-c/2,0),i),o(new Mt(u*1.08,.0075,.045,16).scale(1,1,Math.max(.5,a)).translate(0,-c-.022,0),n),o(new Mt(.0075,.0042,.24,12).translate(0,-c-.165,0),e),r}function eR(t,e){const n=new Pt,i=I=>new $t(I),r=i({vertexColors:!0,map:e.wood,bumpMap:e.wood,bumpScale:.8,roughness:.78}),s=i({color:13803626,map:e.bark,bumpMap:e.bark,bumpScale:1.6,roughness:.86}),o=i({color:12619614,map:e.planks,bumpMap:e.planks,bumpScale:1.2,roughness:.62}),a=i({vertexColors:!0,map:e.stone,bumpMap:e.stone,bumpScale:3,roughness:.94}),l=i({color:12170408,map:e.fleck,bumpMap:e.fleck,bumpScale:.3,roughness:.34,metalness:.85}),u=i({color:2894378,map:e.fleck,bumpMap:e.fleck,bumpScale:1,roughness:.6,metalness:.6}),c=i({vertexColors:!0,map:e.cloth,bumpMap:e.cloth,bumpScale:1.5,roughness:.95}),h=new Ic,d=Mi(4),p=11040840,m=.155,M=Math.ceil(Rt.wall/(m*1.86)),v=(I,Z)=>{const j=new Mt(m*(.95+d()*.1),m*(.95+d()*.1),I,12,1),N=j.attributes.uv;for(let G=0;G<N.count;G+=1)N.setXY(G,N.getY(G)*I*.7+d()*.004,N.getX(G));return Z==="x"?j.rotateZ(Math.PI/2):j.rotateX(Math.PI/2)},f=(I,Z,j,N,G)=>{if(Z-I<.05)return;const ie=(I+Z)/2;G==="x"?h.add(s,v(Z-I,"x"),ie,j,N):h.add(s,v(Z-I,"z"),N,j,ie)};for(let I=0;I<M;I+=1){const Z=m+I*m*1.86,j=Rt.x+.12,N=Rt.z+.12;let G=-j-.3;Z>sn.bottom-.08&&Z<sn.top+.08&&(f(G,sn.left,Z,-N,"x"),G=sn.right),Z<Bt.top+.08&&(f(G,Bt.left,Z,-N,"x"),G=Bt.right),f(G,j+.3,Z,-N,"x"),f(-j-.3,j+.3,Z,N,"x"),f(-N-.3,N+.3,Z+m*.93,-j,"z"),f(-N-.3,N+.3,Z+m*.93,j,"z")}const g=M*m*1.86,x=Math.atan2(Rt.ridge-g,Rt.z+.2);for(let I=0;I<7;I+=1){const Z=g+m*.9+I*m*1.86,j=(Rt.z+.2)*(1-(Z-g)/(Rt.ridge-g))+.1;if(j>.2)for(const N of[-1,1])f(-j,j,Z,N*(Rt.x+.12),"z")}const y=Math.hypot(Rt.z+.9,(Rt.ridge-g)*((Rt.z+.9)/(Rt.z+.2)));for(const I of[-1,1]){const Z=new Nt(Rt.x*2+1.4,.12,y),j=Z.attributes.uv;for(let N=0;N<j.count;N+=1)j.setXY(N,j.getX(N)*7,j.getY(N)*4);h.add(o,Z,0,Rt.ridge+.12-Math.sin(x)*y*.5,I*Math.cos(x)*y*.5,I*x,0,0)}for(const I of[-3.4,0,3.4]){h.box(r,.2,.24,Rt.z*2,I,g-.02,0,10120260),h.box(r,.16,Rt.ridge-g-.1,.16,I,(Rt.ridge+g)/2,0,10120260);for(const Z of[-1,1])h.box(r,.16,.18,y*.93,I,Rt.ridge-.08-Math.sin(x)*y*.47,Z*Math.cos(x)*y*.47,10120260,Z*x)}h.box(r,Rt.x*2,.2,.2,0,Rt.ridge-.14,0,9068604);for(const I of[-1,1])h.box(r,.16,.34,Rt.z*2+.3,I*(Rt.x+.03),.15,0,p);h.box(r,Rt.x*2,.2,.12,0,.1,Rt.z-.02,p),h.box(r,Bt.left+Rt.x,.2,.12,(Bt.left-Rt.x)/2,.1,-4+.02,p);const w=new Nt(Rt.x*2+.4,.2,Rt.z*2+.4),E=w.attributes.uv;for(let I=0;I<E.count;I+=1)E.setXY(I,E.getX(I)*4.4,E.getY(I)*5);h.add(o,w,0,-.1,0);const _=new Nt(10.4,.16,2.3),S=_.attributes.uv;for(let I=0;I<S.count;I+=1)S.setXY(I,S.getX(I)*4,S.getY(I)*1.3);h.add(o,_,0,-.08,ks+1.15);for(const I of[-5,-2.5,0,2.5,5])h.add(s,new Mt(.1,.12,1,10),I,-.6,ks+.2);for(let I=0;I<3;I+=1)h.box(r,1.5,.08,.36,3.9,-.13-I*.15,ks-.2-I*.34,9266496);const C=sn.right-sn.left,b=(sn.right+sn.left)/2,R=sn.top-sn.bottom,O=(sn.top+sn.bottom)/2;h.box(r,C+.36,.09,.5,b,sn.bottom-.02,-3.98,p),h.box(r,C+.36,.16,.36,b,sn.top+.06,-4.04,p);for(const I of[sn.left-.05,sn.right+.05])h.box(r,.16,R+.1,.38,I,O,-4.04,p);for(const I of[sn.left+1.18,sn.right-.42])h.box(r,.05,R,.08,I,O,-4.1,p);h.box(r,C,.04,.07,b,sn.top-.36,-4.1,p);for(const I of[Bt.left-.04,Bt.right+.04])h.box(r,.13,Bt.top+.1,.4,I,Bt.top/2,-4.04,p);h.box(r,Bt.right-Bt.left+.3,.14,.4,(Bt.left+Bt.right)/2,Bt.top+.07,-4.04,p);for(let I=0;I<5;I+=1)h.box(r,.05,2.12,.21,Bt.right+.02,1.08,-4.4-I*.215,I%2?10120005:11172430);for(const I of[.5,1.7])h.box(r,.04,.12,1.05,Bt.right-.03,I,-4.83,7030057);h.add(l,new Gt(.035,12,8),Bt.right-.05,1.05,-5.25);const D=-5+.35,L=1.2;for(const I of[L-.8,L+.8])h.box(a,.8,1.25,.42,D,.62,I,12037536);h.box(a,.8,.4,2.02,D,1.42,L,12037536),h.box(a,.6,3.6,1.3,D-.08,3.2,L,11379606),h.box(a,.2,1.3,1.3,D-.36,.6,L,3814191),h.box(a,1.25,.1,2.2,D+.22,.05,L,10984848),h.box(r,.62,.11,2.3,D+.2,1.68,L,7030057);for(let I=0;I<3;I+=1)h.add(s,new Mt(.07,.075,.8,9).rotateX(Math.PI/2),D+.02+(I-1)*.13,.2+(I===1?.12:0),L+(I-1)*.03,0,(I-1)*.2);for(let I=0;I<9;I+=1)h.add(s,new Mt(.075,.08,.5,9).rotateZ(Math.PI/2),D+.05,.085+Math.floor(I/4)*.14,L+1.32+I%4*.155+Math.floor(I/4)*.07);const B=new F(D+.24,1.9,L+.75);[8207156,4151907,10978371,5531199,8018552,9062956].forEach((I,Z)=>h.box(c,.17,.2+Z%3*.025,.036,D+.22,1.84+Z%3*.012,L-.85+Z*.041,I,0)),h.add(u,new Mt(.075,.09,.05,16),B.x,1.76,B.z),h.add(u,new Mt(.05,.065,.02,16),B.x,2.03,B.z),h.add(u,new $a(.085,.006,6,18,Math.PI),B.x,2.03,B.z,0,Math.PI/2);const U=11041098,z=bi.x;for(const I of[-1,1])h.box(r,.05,1.3,.04,z+I*.36,.6,bi.z-.13,U,-.3,0,I*.12);h.box(r,.05,1.3,.04,z,.6,bi.z-.56,U,.35),h.box(r,1,.05,.12,z,bi.y-.4,bi.z+.17,U,-Kr),h.box(r,.72,.04,.03,z,.3,bi.z+.06,U);const V=(I,Z,j,N,G)=>{h.box(r,j,.045,N,I,G-.02,Z,11896146);for(const ie of[-1,1])for(const X of[-1,1])h.box(r,.045,G-.04,.045,I+ie*(j/2-.05),(G-.04)/2,Z+X*(N/2-.05),10120772);h.box(r,j-.1,.03,N-.1,I,G*.35,Z,10516042)};V(-.62,-1.86,.66,.62,.74),V(1.5,-1.86,.74,.66,.74);const Y=-2.02;h.box(r,.6,.07,.1,-.62,.78,Y,9068604);const $=new F(-.5,.86,-1.7);h.add(l,new Mt(.085,.08,.17,24,1,!0),$.x,.825,$.z),h.add(l,new $a(.086,.005,6,24).rotateX(Math.PI/2),$.x,.91,$.z),h.add(c,lr(new Gt(.11,16,10).scale(1.2,.18,.8),.5,14,3),-.8,.755,-1.7,0,.6,0,13222062);const fe=i({color:10465454,roughness:.12,map:e.fleck,bumpMap:e.water,bumpScale:.3}),Ce=new ut(new Ml(.082,24).rotateX(-Math.PI/2),fe);Ce.position.set($.x,.885,$.z),n.add(Ce);const Q=new U0;Q.absellipse(0,0,.33,.25,0,Math.PI*2,!1,0);const ve=new up;ve.absellipse(.2,-.14,.035,.028,0,Math.PI*2,!0,0),Q.holes.push(ve);const Pe=new sh(Q,{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:40}),me=new F(1.46,.79,-1.86);h.add(r,Pe,me.x,me.y-.02,me.z,-Math.PI/2+.12,0,0,12159573);const Se=Er.map((I,Z)=>{const j=En(Math.PI*1.06,-Math.PI*.06,Z/7);return new F(me.x+Math.cos(j)*.265,me.y+.012+Math.sin(j)*.022,me.z-Math.sin(j)*.18+.01)});Er.forEach((I,Z)=>{const j=new ut(lr(new Gt(.034,18,12),.9,40,Z+2).scale(1.05,.6,.95),i({color:I.color,roughness:.32,map:e.cloth,bumpMap:e.fleck,bumpScale:1}));j.position.copy(Se[Z]),j.castShadow=!0,n.add(j)});const ke=i({color:15327176,roughness:.34,map:e.cloth,bumpMap:e.fleck,bumpScale:1.5}),ft=[[0,.02,.085],[-.06,.05,.05],[.07,.055,.045]].map(([I,Z,j],N)=>{const G=new ut(lr(new Gt(1,18,10),.5,3,N+5),ke);return G.scale.set(j,.006,j*.7),G.position.set(me.x+I,me.y+.004-Z*.1,me.z+Z),G.visible=!1,n.add(G),G});V(4.35,-1.5,.75,1.15,.76);const He=new F(4.3,.86,-1.45);h.add(r,new Nl([new he(.001,.01),new he(.09,.012),new he(.15,.06),new he(.17,.11),new he(.158,.11),new he(.135,.06),new he(.001,.03)],28),He.x,.765,He.z,0,0,0,9067060),h.add(c,new Mt(.045,.038,.1,18),4.42,.81,-1.88,0,0,0,6127494);const $e=i({vertexColors:!0,roughness:.5,map:e.fleck,bumpMap:e.fleck,bumpScale:.6}),Ke=new Oo(H0(),$e,7);for(let I=0;I<7;I+=1){const Z=I*.9;Ke.setMatrixAt(I,new xt().compose(new F(He.x+(I?Math.cos(Z)*.07:0),He.y-(I?.02:-.012),He.z+(I?Math.sin(Z)*.07:0)),new Kn().setFromEuler(new ti(1.2,Z*2,.4)),new F(1,1,1)))}Ke.castShadow=!0,n.add(Ke);const le=-3.1,ge=2.6,Te=9067576;for(const I of[-1,1])h.add(r,new $a(.95,.025,6,20,.95).rotateZ(-Math.PI/2-.475).rotateY(Math.PI/2+.7),le+Math.cos(.7)*I*.26,.975,ge-Math.sin(.7)*I*.26,0,0,0,Te);const ue=(I,Z,j,N,G,ie,X=0)=>{const de=new Nt(I,Z,j).rotateX(X).translate(N,G,ie).rotateY(.7);h.add(r,de,le,0,ge,0,0,0,Te)};ue(.56,.05,.5,0,.46,0);for(const I of[-1,1])ue(.045,.44,.045,I*.25,.25,.2),ue(.045,1.02,.045,I*.25,.6,-.26,-.14),ue(.06,.035,.5,I*.28,.7,.02),ue(.04,.26,.04,I*.27,.58,.2);for(let I=0;I<5;I+=1)ue(.045,.58,.018,-.17+I*.085,.78,-.29,-.14);ue(.54,.09,.03,0,1.08,-.335,-.14),h.add(c,new Nt(.5,.07,.44).rotateY(.7),le,.51,ge,0,0,0,9059124);const we=new ut(new Ml(1.55,56).rotateX(-Math.PI/2),i({map:$b(t),bumpMap:e.cloth,bumpScale:3,roughness:.98}));we.scale.set(1.15,1,.9),we.position.set(-.6,.012,1.5),we.receiveShadow=!0,n.add(we),h.add(a,new Mt(.2,.15,.32,20),4.45,.16,3.3,0,0,0,11888970);const Ze=i({color:6130248,side:qn,map:e.fleck,bumpMap:e.fleck,bumpScale:1,roughness:.6});for(let I=0;I<15;I+=1){const Z=.5+d()*.5,j=new On(.13,Z,2,7).translate(0,Z/2,0),N=j.attributes.position;for(let G=0;G<N.count;G+=1){const ie=N.getY(G)/Z;N.setX(G,N.getX(G)*Math.sin(Math.min(1,ie*1.05+.1)*Math.PI)*1.2),N.setZ(G,ie*ie*Z*.7+Math.abs(N.getX(G))*.5),N.setY(G,N.getY(G)*(1-ie*.22))}j.computeVertexNormals(),h.add(Ze,j,4.45,.28,3.3,0,I*2.4,0)}const ze=(I,Z)=>{const j=new On(Z,2.5,26,4),N=j.attributes.position;for(let G=0;G<N.count;G+=1)N.setZ(G,Math.sin(N.getX(G)/Z*26)*.045);j.computeVertexNormals(),h.add(et,j,I,1.85,-3.72)},et=i({color:11028538,side:qn,map:e.cloth,bumpMap:e.cloth,bumpScale:2,roughness:.96});ze(-3.28,.5),ze(2.86,.42),h.add(u,new Mt(.016,.016,6.7,8).rotateZ(Math.PI/2),-.2,3.1,-3.72);const je=(I,Z,j)=>{const N=new Pt,G=new Ic,ie=I*.055;G.box(r,I+ie*2,ie,.05,0,Z/2+ie/2,0,j),G.box(r,I+ie*2,ie,.05,0,-Z/2-ie/2,0,j);for(const X of[-1,1])G.box(r,ie,Z,.05,X*(I/2+ie/2),0,0,j);return G.build(N),N},Je=[[-1.35,1.95],[2.55,1.95],[-3,2],[4,2]].map(([I,Z])=>{const j=je(1.02,.68,10120260),N=new ut(new On(1.02,.68),i({roughness:.6}));return j.add(N),j.position.set(I,Z,pi.z),j.rotation.y=Math.PI,j.visible=!1,n.add(j),{group:j,face:N}}),H=je(bo*1.2,Ro*1.2,11569738);H.position.copy(pi),H.rotation.y=Math.PI;const bt=new ut(new On(bo*1.2,Ro*1.2),i({color:9206366,map:e.cloth,bumpMap:e.cloth,bumpScale:1,roughness:1}));bt.position.z=-.02,H.add(bt),n.add(H),h.add(l,new Mt(.03,.03,.5,14).rotateZ(Math.PI/2),pi.x,2.62,pi.z-.24),h.add(l,new Mt(.008,.008,.3,8).rotateX(1.2),pi.x,2.62,pi.z-.1);const Qe=h.build(n);for(const I of Qe)(I.material===et||I.material===Ze)&&(I.castShadow=!0);const ot=new Pt,Ae=new ut(new Nt(bo,Ro,.03),i({color:15261903,map:e.cloth,bumpMap:e.cloth,bumpScale:1,roughness:.95}));Ae.castShadow=!0,Ae.receiveShadow=!0,Ae.position.z=-.017;const nt=new ut(new On(bo,Ro),i({roughness:.62}));nt.receiveShadow=!0,ot.add(Ae,nt),ot.position.copy(bi),ot.rotation.x=-Kr,n.add(ot);const Ne=i({color:jb,roughness:.9,map:e.cloth,bumpMap:e.cloth,bumpScale:2}),Ye=i({color:11893055,map:e.wood,bumpMap:e.wood,bumpScale:.6,roughness:.42}),P=Xi.map((I,Z)=>{const j=B0(Z,Ye,l,Ne);return j.position.set(-.62-.235+Z*.094,1.06,Y),j.rotation.x=-.06,n.add(j),j}),T=new F(D+.1,.45,L),K=new na({map:e.glow,color:16749632,transparent:!0,blending:dl,depthWrite:!1}),ce=[0,1,2,3,4,5].map(I=>{const Z=new ut(new On(1,1).rotateY(Math.PI/2),K);return Z.position.set(T.x+.05+I%2*.05,.4,L+(I-2.5)*.11),n.add(Z),Z}),ae=new Yg(16747325,8,8,1.6);ae.position.set(D+.75,.8,L);const ye=new Yg(16761466,0,11,1.4);ye.position.set(.4,2.7,.9),n.add(ae,ye);const Me=new ut(new Gt(.052,18,12).scale(1,2.1,1),i({color:16769712,map:e.cloth,emissive:16753984,emissiveIntensity:.05,roughness:.2,transparent:!0,opacity:.85}));Me.position.copy(B);const se=new ut(new Gt(.1,20,14),i({color:16771268,map:e.cloth,emissive:16756816,emissiveIntensity:.05,roughness:.3}));se.position.set(.4,2.72,.5);const oe=new ut(new Mt(.008,.008,1.9,6),u);oe.position.set(.4,3.75,.5);const _e=new ut(new Ir(.24,.16,28,1,!0),i({color:5597530,side:qn,map:e.fleck,bumpMap:e.fleck,bumpScale:.5,roughness:.4,metalness:.3}));_e.position.set(.4,2.86,.5),_e.castShadow=!0,n.add(Me,se,oe,_e);const k=new be(10465454),ne=k.clone();return{group:n,board:ot,face:nt,frame:H,gallery:Je,rack:P,pigments:Se,washAt:$,bowlAt:He,lampAt:B,fireAt:T,nuts:Ke,sillAt:new F(2.02,sn.bottom+.025,-3.93),solids:[{x:z,z:bi.z-.15,r:.62},{x:-.62,z:-1.9,r:.38},{x:1.5,z:-1.9,r:.42},{x:4.35,z:-1.5,r:.55},{x:D+.1,z:L-.5,r:.7},{x:D+.1,z:L+.5,r:.7},{x:D,z:L+1.6,r:.5},{x:le,z:ge,r:.5},{x:4.45,z:3.3,r:.35}],smear(I){for(const Z of ft)Z.visible=!I.empty;ke.color.copy(I.color),I.empty||ne.lerp(I.color,.12)},update(I,Z,j,N,G,ie){const X=ie?.35:1;ce.forEach((Oe,xe)=>{const it=Math.sin(Z*7*X+xe*2.1)*.5+Math.sin(Z*11.3*X+xe)*.5,Et=(.5+it*.1-Math.abs(xe-2.5)*.07)*(1+G*.7);Oe.scale.set(1,Et*1.5,.42+it*.04),Oe.position.y=.22+Et*.5}),ae.intensity=(7+Math.sin(Z*9*X)*.7+Math.sin(Z*14.7*X)*.5)*(1+j*.7+G);const de=Math.max(N,j*.9);ye.intensity=de*9,se.material.emissiveIntensity=.05+de*2.2,Me.material.emissiveIntensity=.05+de*2.4,ne.lerp(k,I*.01),fe.color.copy(ne)}}}function H0(){const t=new Nl([[.001,-.024],[.004,-.019],[.011,-.012],[.0135,0],[.013,.006],[.0165,.006],[.0165,.012],[.01,.019],[.003,.021],[.0025,.029],[.001,.029]].map(([s,o])=>new he(s,o)),14),e=t.attributes.position,n=new Float32Array(e.count*3),i=new be(12089914),r=new be(7031340);for(let s=0;s<e.count;s+=1){const o=e.getY(s)>.0055?r:i;n.set([o.r,o.g,o.b],s*3)}return t.setAttribute("color",new pn(n,3)),t.scale(1.3,1.3,1.3)}const tR=9,nR=3,iR=t=>t.kind==="mountain"?1:t.kind==="cloud"&&!t.mist?2:t.distance>115?4:t.distance>68?5:t.distance>40?6:t.distance>22?7:8,Ka=72,Fc=48;let mf=null;function rR(){if(mf)return mf;const t=[],e=new F;for(let n=0;n<Fc;n+=1)for(let i=0;i<Ka;i+=1){const r=ny((i+.5)/Ka,(n+.5)/Fc,e),s=r.sky?-1:ps(e.x,e.z);t.push({kind:r.sky?"sky":s>.02?"lake":s>-.08?"shore":"land",distance:r.distance,x:e.x,z:e.z})}return mf=t,t}function Yt(t,e,n,i,r,s,o,a,l,u){const c=Math.max(2,Math.min(7,Math.round(r/1.6))),h=Math.cos(s),d=Math.sin(s);t.lineCap="round";for(let p=0;p<c;p+=1){const m=((p+.5)/c-.5)*r,M=(u()-.5)*i*.18,v=i*(.82+u()*.3);t.strokeStyle=Lc(o,a*(.86+u()*.28),l*(.7+u()*.3)),t.lineWidth=r/c*(1+u()*.7),t.beginPath(),t.moveTo(e-d*m+h*M,n+h*m+d*M),t.lineTo(e-d*m+h*v,n+h*m+d*v),t.stroke()}}const Rs=new be(16053754),ya=new be(4863011),gf=new be(4864824),Sv=new be(16767370),sR=new be(5929530);class gp{constructor(e,n){this.things=[],this.layers=[],this.strokes=[],this.season="summer",this.dirty=!0,this.w=n,this.h=Math.round(n/1.5);const i=e.canvas2d(this.w,this.h);this.top=i.getContext("2d",{willReadFrequently:!0});for(let r=0;r<tR;r+=1)this.layers.push(e.canvas2d(this.w,this.h).getContext("2d",{willReadFrequently:!0}));this.texture=new rh(i),this.texture.colorSpace=hn,this.texture.anisotropy=8}clear(e){this.season=e,this.things.length=0,this.strokes=[];for(const n of this.layers)n.clearRect(0,0,this.w,this.h);this.wash(this.layers[0],this.layers[nR]),this.compose()}dab(e){this.things.push(e),this.strokes.push(...this.strokesFor(e))}fill(e){for(const n of e)this.dab(n);this.finish()}finish(){for(const e of this.strokes)e.draw(this.layers[e.layer]);this.strokes=[],this.compose()}update(e){if(this.strokes.length>0){const n=Math.max(1,Math.ceil(e*Math.max(80,this.strokes.length*3)));for(const i of this.strokes.splice(0,n))i.draw(this.layers[i.layer]);this.dirty=!0}this.dirty&&this.compose()}compose(){this.dirty=!1;for(const e of this.layers)this.top.drawImage(e.canvas,0,0);this.texture.needsUpdate=!0}wash(e,n){const i=bl[this.season],r=Mi(77),s=new be(15985884),o=this.season==="winter"?new be(12176348):new be(8042212),a=new be(16047296),l=new be;e.fillStyle=Lc(s),e.fillRect(0,0,this.w,this.h);const u=this.w/Ka,c=this.h/Fc;rR().forEach((h,d)=>{const p=d%Ka,m=Math.floor(d/Ka);h.kind==="sky"?l.copy(o).lerp(a,ht(m/Fc/.5,0,1)**1.6):h.kind==="lake"?l.copy(i.water).lerp(o,.45):h.kind==="shore"?l.copy(i.shore):l.copy(i.grass).lerp(i.grassDry,Gi(h.x*.07,h.z*.07,2)).lerp(i.far,ht(h.distance/170,0,1)).lerp(a,ht(h.distance/420,0,.45)),l.lerp(s,.14);const M=h.kind==="land"?(Yn(p*.3,m*.3)-.5)*.5:h.kind==="sky"?(r()-.5)*.9:0;Yt(h.kind==="sky"?e:n,p*u-u*.3,(m+.5)*c,u*1.7,c*1.5,M,l,1,.9,r)})}strokesFor(e){const n=[],i=iR(e),r=Mi(e.seed*131+7),s=vv(e.pos),o=s.u*this.w,a=s.v*this.h,l=s.scale*this.h*e.size,u=Math.max(1.1,this.w/620),c=m=>n.push({layer:i,draw:m}),h=ht((e.distance-60)/420,0,.32),d=e.color.clone().lerp(new be(14673126),h),p=d.clone().lerp(new be(16773832),.3);if(e.island){const m=l*.75;c(M=>{for(let v=0;v<5;v+=1)Yt(M,o-m*(1-v*.12),a+v*l*.035,m*2*(1-v*.12),l*.06,0,bl[this.season].grass,1-v*.1,.95,r)})}if(e.kind==="fir"){c(M=>Yt(M,o,a,l*.98,Math.max(u,l*.05),-Math.PI/2,ya,1,.95,r));const m=9;for(let M=0;M<m;M+=1){const v=M/(m-1),f=l*(.035+v*.27),g=a-l*(.99-v*.86);c(x=>{for(const y of[-1,1])for(let w=0;w<3;w+=1){const E=f*(.7+r()*.45),_=y<0&&w<2;Yt(x,o+y*E*.04,g+w*l*.026,E,Math.max(u,l*.05),y<0?Math.PI-.32-r()*.2:.32+r()*.2,_?p:d,_?1.02:.68+w*.08,.95,r)}this.season==="winter"&&!e.mixed&&Yt(x,o-f*.7,g+l*.02,f*.8,Math.max(u,l*.022),.1,Rs,1,.9,r)})}}else if(e.kind==="leaf"){c(m=>{Yt(m,o,a,l*.62,Math.max(u,l*.06),-Math.PI/2,ya,1.05,.95,r),Yt(m,o,a-l*.4,l*.3,Math.max(u,l*.03),-Math.PI/2-.6,ya,1,.9,r),Yt(m,o,a-l*.36,l*.3,Math.max(u,l*.03),-Math.PI/2+.6,ya,.9,.9,r)});for(let m=0;m<16;m+=1)c(M=>{for(let v=0;v<6;v+=1){const f=r()*Math.PI*2,g=Math.sqrt(r())*l*.36,x=Math.cos(f)*g,y=Math.sin(f)*g*.85,w=ht(.5-(x+y*1.3)/l,0,1)*(.4+m/16*.6);Yt(M,o+x,a-l*.66+y,l*.07,Math.max(u*1.4,l*.075),f+1.2,w>.42?p:d,.6+w*.66,.92,r)}})}else if(e.kind==="cloud"){const m=l*1.15,M=l*(e.mist?.3:.5),v=d.clone().lerp(new be(10465476),.45);for(let f=0;f<18;f+=1)c(g=>{for(let x=0;x<3;x+=1){const y=r()*Math.PI*2,w=Math.sqrt(r()),E=.6+.4*Math.sin((Math.cos(y)*w+e.seed)*4),_=Math.sin(y)*w*M*E-M*.2,S=_>M*.12;Yt(g,o+Math.cos(y)*w*m*.8,a+Math.min(_,M*.42),l*.22,l*.17,S?.05:y+1.5,S?v:d,S?1:1.04,e.mist?.3:.62,r)}})}else if(e.kind==="mountain"){const m=vv(new F(e.pos.x,z0+e.size*.12,e.pos.z)).v*this.h,M=Math.max(8,m-a),v=M*1.08,f=x=>(Yn(x*7+e.seed,e.seed*1.3)-.5)*v*.2,g=d.clone().lerp(Rs,.35);for(let x=0;x<26;x+=1){const y=x/25;c(w=>{const E=a+M*y,_=o+f(y)*y,S=v*Math.pow(y,.92)*(.9+Yn(y*9+e.seed,3)*.2)+1,C=M/25*1.9,b=.97-Math.max(0,y-.62)*1.6,R=y<.5+(r()-.5)*.14;if(Yt(w,_,E,S,C,.35,d,.62,b,r),Yt(w,_,E,S,C,Math.PI-.35,R?e.mixed?g:Rs:g,R?1:.86,b,r),R)for(let O=0;O<3;O+=1)Yt(w,_+S*(.12+r()*.6),E,S*.22,C*.5,.7,e.mixed?g:Rs,.86,b*.8,r)})}}else if(e.kind==="cabin"){const m=l*.62,M=l*.42;c(v=>{for(let f=0;f<6;f+=1)Yt(v,o-m*.6,a-(f+.5)*(M/6),m*.75,Math.max(u,M/5.4),0,d,.92+f%2*.12,1,r)}),c(v=>{for(let f=0;f<6;f+=1)Yt(v,o+m*.15,a-(f+.5)*(M/6),m*.5,Math.max(u,M/5.4),0,d,.62+f%2*.08,1,r)}),c(v=>{for(let f=0;f<7;f+=1)Yt(v,o-m*.72+f*m*.028,a-M*(1+f*.09),m*.98,Math.max(u,M*.12),0,this.season==="winter"?Rs:gf,1.15,1,r);for(let f=0;f<7;f+=1)Yt(v,o+m*.22-f*m*0,a-M*(1+f*.09),m*(.56-f*.06),Math.max(u,M*.12),0,this.season==="winter"?Rs:gf,.8,1,r)}),c(v=>{Yt(v,o-m*.36,a,M*.6,Math.max(u,m*.13),-Math.PI/2,ya,.8,1,r),Yt(v,o-m*.12,a-M*.5,m*.12,Math.max(u,M*.2),0,Sv,1,1,r),Yt(v,o+m*.34,a-M*.5,m*.1,Math.max(u,M*.2),0,Sv,.95,1,r),Yt(v,o+m*.05,a-M*1.5,M*.42,Math.max(u,m*.09),-Math.PI/2,gf,1.5,1,r)}),c(v=>{for(let f=0;f<5;f+=1)Yt(v,o+m*(.06+f*.05),a-M*(1.98+f*.22),m*.12,m*.1,-.9,Rs,1,.3-f*.04,r)})}else{const m=Math.round(ht(l*.9,9,46));for(let M=0;M<m;M+=1)c(v=>{const f=r()*Math.PI*2,g=Math.sqrt(r()),x=o+Math.cos(f)*g*l*.95,y=a+Math.sin(f)*g*l*.26,w=Math.max(2,l*.12);Yt(v,x,y,w,u,-Math.PI/2,sR,.9,.8,r),v.fillStyle=Lc(r()<.4?p:d,.9+r()*.25),v.beginPath(),v.ellipse(x,y-w,Math.max(1.3,l*.034),Math.max(1.1,l*.026),r(),0,Math.PI*2),v.fill()})}return n}}const ss=new F(-3.35,0,-2.75),vf=new F(-4.2,1.22,-3.32),_f=[["cloud",.24,.2],["mountain",.62,.17],["cloud",.8,.13],["mountain",.36,.28],["fir",.42,.56],["fir",.47,.57],["leaf",.6,.6],["fir",.52,.55],["leaf",.3,.6],["cabin",.7,.78],["fir",.86,.84],["flower",.55,.9],["fir",.94,.88],["leaf",.13,.82],["flower",.4,.93],["fir",.06,.92],["cloud",.5,.08],["leaf",.21,.88]];class oR{constructor(e,n){this.group=new Pt,this.upper=new Pt,this.head=new Pt,this.lids=[],this.armR=new Pt,this.foreR=new Pt,this.aim=new F,this.next=0,this.strokeIn=0,this.working=0,this.talking=0,this.look=0,this.nod=0,this.blink=2,this.season="summer",this.root=new Pt;const i=(R,O,D,L=1)=>new $t({color:R,roughness:O,map:D,bumpMap:D,bumpScale:L}),r=i(14262396,.62,n.cloth,.2),s=i(12177375,.9,n.cloth,.6),o=i(4019832,.93,n.cloth,.8),a=i(7030055,.98,n.fleck,2.5),l=i(5913126,.6,n.fleck,.6),u=i(11041098,.7,n.wood,1.5),c=new $t({color:13157044,roughness:.35,metalness:.8,map:n.fleck}),h=i(2759702,.3,n.cloth,0),d=i(16052198,.4,n.cloth,0);this.facing=Math.atan2(vf.x-ss.x,vf.z-ss.z),this.group.position.copy(ss),this.group.rotation.y=this.facing;const p=(R,O,D,L,B,q)=>{const U=new ut(O,D);return U.position.set(L,B,q),U.castShadow=!0,U.receiveShadow=!0,R.add(U),U},m=(R,O)=>new Xa(1,1,6,16).scale(R,O/3,R);for(const R of[-1,1])p(this.group,m(.088,.86),o,R*.105,.5,0),p(this.group,new Gt(.075,16,10).scale(.85,.62,1.7),l,R*.115,.045,.045);p(this.group,new Gt(.185,20,14).scale(1,.75,.72),o,0,.92,0),this.upper.position.y=.95,this.group.add(this.upper);const M=new Nl([[.001,0],[.165,0],[.18,.08],[.185,.2],[.205,.34],[.2,.43],[.14,.51],[.075,.545],[.001,.55]].map(([R,O])=>new he(R,O)),26).scale(1.08,1,.72);p(this.upper,M,s,0,0,0),p(this.upper,new Mt(.182,.182,.045,26).scale(1.06,1,.74),l,0,0,0),p(this.upper,new Nt(.05,.036,.012),c,0,0,.14),p(this.upper,new Mt(.055,.062,.12,16),r,0,.58,.005),p(this.upper,new Gt(.062,14,10).scale(.8,1.15,.4),r,0,.485,.115);for(const R of[-1,1])p(this.upper,new Nt(.085,.12,.012),s,R*.062,.515,.115).rotation.set(-.35,R*.35,R*.5);this.head.position.set(0,.66,.01),this.upper.add(this.head),p(this.head,new Gt(.1,24,18).scale(.94,1.2,1),r,0,.09,.02);const v=new Ic,f=Mi(17);for(let R=0;R<95;R+=1){const O=R*2.39996,D=1-R/94*1.5,L=Math.sqrt(Math.max(0,1-D*D)),B=Math.cos(O)*L,q=Math.sin(O)*L;q>.42&&D<.62||v.add(a,lr(new Nr(.05+f()*.016,2),.7,26,R),B*.148,.15+D*.142,q*.142-.016)}v.add(a,new Gt(.143,18,14),0,.15,-.03);for(let R=0;R<26;R+=1){const O=R/25,D=(O-.5)*2.5;v.add(a,lr(new Nr(.029+.008*Math.sin(O*Math.PI),1),.6,40,R+200),Math.sin(D)*.087,.012+(1-Math.cos(D))*.06-R%2*.02,.022+Math.cos(D)*.086)}for(const R of[-1,1])v.add(a,new Xa(.0125,.034,4,8).rotateZ(Math.PI/2+R*.24),R*.024,.054,.119),v.add(a,new Xa(.0065,.027,4,8).rotateZ(Math.PI/2-R*.12),R*.036,.139,.114);v.build(this.head),p(this.head,new Gt(.018,14,10).scale(.9,1.35,1.1),r,0,.085,.127),this.mouth=p(this.head,new Gt(.016,12,8).scale(1.2,.35,.5),h,0,.034,.119);for(const R of[-1,1]){p(this.head,new Gt(.0155,14,10).scale(1.05,.8,.55),d,R*.036,.113,.106),p(this.head,new Gt(.0078,12,8).scale(1,1,.5),h,R*.0355,.112,.1138);const O=p(this.head,new Gt(.0168,14,8,0,Math.PI*2,0,Math.PI/2).scale(1.06,.84,.66),r,R*.036,.113,.106);this.lids.push(O),p(this.head,new Gt(.02,12,8).scale(.45,.95,.75),r,R*.096,.085,.005)}const g=(R,O,D)=>{O.position.set(R*.205,.41,0),this.upper.add(O),p(O,m(.06,.32),s,0,-.14,0),D.position.set(0,-.28,0),O.add(D),p(D,m(.052,.16),s,0,-.045,0),p(D,m(.038,.2),r,0,-.16,0),p(D,lr(new Gt(.043,14,10).scale(.8,1.15,.7),.3,30,4),r,0,-.27,0)},x=new Pt,y=new Pt;g(1,x,y),x.rotation.set(-.25,0,.2),y.rotation.set(-1.35,0,-.35),g(-1,this.armR,this.foreR);const w=new Pt;w.position.set(.17,.2,.36),w.rotation.set(.22,.4,-.1),this.upper.add(w),p(w,new Mt(.2,.2,.012,32).scale(1.15,1,.8),u,0,0,0),[16250090,16765471,14826018,2057144,5012010,5978658,10690634].forEach((R,O)=>p(w,new Gt(.02,12,8).scale(1.1,.5,1),i(R,.35,n.cloth,.5),Math.cos(O*.6+2.2)*.17,.01,-Math.sin(O*.6+2.2)*.115));const E=B0(0,u,c,i(6982234,.8,n.cloth,1));E.scale.setScalar(1.25),E.position.set(0,-.44,.02),E.rotation.x=Math.PI,this.foreR.add(E);const _=new Ic;for(const R of[-1,1])_.box(u,.045,1.75,.04,R*.3,-.36,-.06,16777215,.06,0,R*.1);_.box(u,.045,1.5,.04,0,-.5,-.32,16777215,.36),_.box(u,.8,.045,.1,0,-.33,.02,16777215);const S=new Pt;S.position.copy(vf),S.rotation.y=this.facing+Math.PI,_.build(S),this.painting=new gp(e,384);const C=p(S,new Nt(.93,.62,.025),i(15261903,.95,n.cloth,1),0,0,.005);C.rotation.x=-.09;const b=p(C,new On(.93,.62),new $t({map:this.painting.texture,bumpMap:this.painting.texture,bumpScale:1,roughness:.6}),0,0,.014);b.castShadow=!1,this.root.add(this.group,S)}begin(e){this.season=e,this.painting.clear(e),this.next=0,this.strokeIn=6,this.talking=0}say(e){this.talking=e}smile(){this.nod=1}get speaking(){return this.talking>0}update(e,n,i,r,s){if(this.painting.update(e),this.talking=Math.max(0,this.talking-e),this.nod=Math.max(0,this.nod-e*.8),this.strokeIn-=e,this.next<_f.length&&this.strokeIn<0&&i*(_f.length+1.5)>this.next+.5){const[h,d,p]=_f[this.next];this.painting.dab(Uc(h,d,p,this.next+3,null,this.season)),this.next+=1,this.strokeIn=2.5,this.working=3.2}this.working=Math.max(0,this.working-e),this.aim.copy(r).sub(ss);let o=Math.atan2(this.aim.x,this.aim.z)-this.facing;o=(o%(Math.PI*2)+Math.PI*2)%(Math.PI*2);const a=this.talking>0?o:Math.sin(n*.35)*.12;this.look+=(a-this.look)*Math.min(1,e*2.6),this.group.rotation.y=this.facing+this.look*.86,this.head.rotation.y=this.look*.14,this.head.rotation.x=.06+Math.sin(this.nod*9)*this.nod*.16+Math.sin(n*1.7)*.012,this.head.rotation.z=Math.sin(n*.6)*.03,this.upper.rotation.z=Math.sin(n*.5)*.018,this.upper.position.y=.95+Math.sin(n*1.5)*.004;const l=this.talking>.4?.35+Math.abs(Math.sin(n*8.5)*Math.sin(n*3.1))*1.4:.5;this.mouth.scale.y=s?.7:l,this.blink-=e,this.blink<-.13&&(this.blink=2+Math.random()*4);for(const h of this.lids)h.rotation.x=this.blink<0?1.35:.22;const u=this.talking>0?0:Math.min(1,this.working),c=Math.sin(n*11)*.055*u;this.armR.rotation.set(-.35-u*.62+Math.sin(n*1.9)*.05*u,0,-.14+Math.sin(n*1.3)*.12*u),this.foreR.rotation.set(-1.25+u*.36+c,0,.18)}}const dt=(t,e,n,i,r,s,o,a,l=0)=>{const u=new Nr(t,3),c=l?lr(u,.12,2/t,l):J1(u);return on(c.scale(e,n,i).translate(r,s,o),a,.16,l+1)},xr=(t,e,n,i,r,s,o,a=0,l=0)=>on(new Mt(t,e,n,9).rotateX(a).rotateZ(l).translate(i,r,s),o,.1);function iy(t){return new $t({vertexColors:!0,roughness:.96,map:t.fleck,bumpMap:t.fleck,bumpScale:.5})}class aR{constructor(e,n){this.group=new Pt,this.body=new Pt,this.head=new Pt,this.tail=new Pt,this.eating=0,this.hop=0;const i=iy(e),r=11034668,s=15785152,o=(l,u)=>{const c=new ut(xi(u),i);return c.castShadow=!0,l.add(c),c};o(this.body,[dt(.06,.95,1.25,1,0,.075,0,r,3),dt(.045,.85,1.2,.6,0,.078,.032,s,4),dt(.036,.8,1.05,1.25,-.043,.04,.008,r,5),dt(.036,.8,1.05,1.25,.043,.04,.008,r,6),dt(.016,.9,.55,2,-.036,.009,.05,s),dt(.016,.9,.55,2,.036,.009,.05,s),xr(.0095,.012,.062,-.027,.105,.052,r,1.1),xr(.0095,.012,.062,.027,.105,.052,r,1.1)]),this.head.position.set(0,.162,.022),o(this.head,[dt(.041,.92,.95,1.08,0,0,0,r,7),dt(.022,1,.8,1.1,0,-.012,.036,s),dt(.0065,1.2,.9,.9,0,-.004,.06,3810336),dt(.0082,.7,1,1,-.031,.009,.026,1182730),dt(.0082,.7,1,1,.031,.009,.026,1182730),on(new Ir(.014,.042,8).rotateZ(.2).translate(-.022,.048,-.008),r),on(new Ir(.014,.042,8).rotateZ(-.2).translate(.022,.048,-.008),r)]);const a=[];for(let l=0;l<9;l+=1){const u=l/8;a.push(dt(.028+Math.sin(u*Math.PI*.85)*.026,.8,1,1,0,.02+u*.205,-.03-Math.sin(u*2.5)*.062-(u>.8?(u-.8)*.12:0),l%3?r:11561524,l+11))}this.tail.position.set(0,.012,-.04),o(this.tail,a),this.nut=new ut(H0(),i),this.nut.position.set(0,.118,.088),this.nut.visible=!1,this.body.add(this.head,this.tail,this.nut),this.group.add(this.body),this.group.position.copy(n),this.group.scale.setScalar(1.35)}feed(){this.eating=7,this.hop=1}reset(){this.eating=0,this.nut.visible=!1}update(e,n,i,r){this.eating=Math.max(0,this.eating-e),this.hop=Math.max(0,this.hop-e*1.6),this.nut.visible=this.eating>0,this.nut.scale.setScalar(Math.min(1,this.eating/5+.2));const s=i.x-this.group.position.x,o=i.z-this.group.position.z,a=Math.hypot(s,o)<3.2,l=this.eating>0||a?Math.atan2(s,o):.5+Math.sin(n*.23)*1.1,u=Math.atan2(Math.sin(l-this.group.rotation.y),Math.cos(l-this.group.rotation.y));this.group.rotation.y+=u*Math.min(1,e*3),this.body.position.y=Math.abs(Math.sin(this.hop*Math.PI*2))*this.hop*.09,this.head.rotation.x=this.eating>0&&!r?.2+Math.sin(n*19)*.05:Math.sin(n*.9)*.08-(a?.22:0),this.head.rotation.y=this.eating>0?0:Math.sin(n*.7)*.3,this.head.rotation.z=a&&this.eating<=0?Math.sin(n*.5)*.2:0,this.tail.rotation.x=Math.sin(n*2.2)*.06+(this.eating>0?Math.sin(n*9)*.05:0)}}const lR=[{name:"rabbits",line:"Look there, by the porch. Two rabbits came to say hello."},{name:"a deer",line:"Well now, a deer has come down to the water."},{name:"bluebirds",line:"Bluebirds. A sky likes to have somebody in it."},{name:"ducks",line:"Ducks on the lake. That is a fine thing to share an acorn for."}];class uR{constructor(e){this.group=new Pt,this.count=0,this.shown=[0,0,0,0];const n=iy(e),i=(u,c,h,d,p)=>{const m=new Pt,M=new ut(xi(u),n);return M.castShadow=!0,m.add(M),m.scale.setScalar(p),this.group.add(m),m.visible=!1,{root:m,legs:[],wings:[],x:c,z:h,seed:d}},r=u=>[dt(.13,.85,.95,1.3,0,.13,-.03,u,2),dt(.075,.9,1,1.1,0,.27,.12,u,3),dt(.045,1,1,1,0,.15,-.2,16052198),dt(.03,.62,3.1,.4,-.032,.4,.09,u),dt(.03,.62,3.1,.4,.032,.4,.09,u),dt(.05,.8,.5,1.7,-.07,.03,.05,u),dt(.05,.8,.5,1.7,.07,.03,.05,u),dt(.011,1,1,1,-.06,.29,.155,1380366),dt(.011,1,1,1,.06,.29,.155,1380366)],s=11041102,o=[dt(.3,.72,.8,1.55,0,.95,0,s,4),dt(.2,.7,.7,1.3,0,.88,.02,14204052,5),xr(.09,.14,.5,0,1.27,.5,s,.5),dt(.115,.8,.9,1.5,0,1.55,.68,s,6),dt(.05,1,.9,1,0,1.51,.85,3811874),dt(.07,.45,1.5,.5,-.13,1.66,.58,s),dt(.07,.45,1.5,.5,.13,1.66,.58,s),dt(.07,.8,1.1,.7,0,1.02,-.47,16052198),dt(.018,1,1,1,-.088,1.58,.74,1182987),dt(.018,1,1,1,.088,1.58,.74,1182987)];for(const u of[-.12,.12]){for(const c of[-.32,.32])o.push(xr(.05,.026,.82,u,.42,c,s));o.push(xr(.012,.018,.36,u*.8,1.84,.56,13481100,-.2,-u*3),xr(.008,.012,.2,u*1.55,1.93,.62,13481100,.7,0),xr(.008,.012,.18,u*1.75,2.06,.5,13481100,-.4,-u*2))}const a=u=>[dt(.17,.85,.62,1.45,0,.05,0,10127986,7),dt(.08,.7,.6,1.4,0,.13,-.24,5917758),xr(.035,.05,.17,0,.18,.17,15261904),dt(.075,.9,.95,1.05,0,.29,.2,u,8),dt(.035,.9,.4,1.7,0,.27,.3,14196794)],l=u=>{const c=i([dt(.1,.75,.75,1.5,0,0,0,4158144,9),dt(.075,.8,.7,1.2,0,-.03,.03,13665352),dt(.062,1,1,1,0,.05,.15,4158144),xr(.001,.014,.05,0,.045,.225,2761760,Math.PI/2),on(new Nt(.07,.01,.18).translate(0,.01,-.2),3365018)],0,0,u,1.7);for(const h of[-1,1]){const d=new ut(on(new Gt(.1,12,8).scale(1.9,.1,.85).translate(h*.19,0,0),3497887,.2),n);c.root.add(d),c.wings.push(d)}return c};this.packs=[[i(r(10126440),-1.6,-11.2,1,1.25),i(r(13483428),-.2,-12,2,1.1)],[i(o,9.5,-40.5,3,1.6)],[l(4),l(5),l(6),l(7),l(8)],[i(a(3107404),0,0,9,2.1),i(a(9071178),0,0,10,1.9),i(a(9071178),0,0,11,1.2)]]}get many(){return this.count}clear(){this.count=0,this.shown.fill(0);for(const e of this.packs)for(const n of e)n.root.visible=!1}invite(){return this.count>=this.packs.length?-1:(this.count+=1,this.count-1)}where(e,n){return this.packs[e][0].root.getWorldPosition(n)}update(e,n,i){this.packs.forEach((r,s)=>{const o=s<this.count;if(this.shown[s]=Math.min(1,this.shown[s]+(o?e*.7:0)),!o)return;const a=this.shown[s];r.forEach((l,u)=>{l.root.visible=!0;const c=s===2?1.7:s===0?1.2:s===1?1.6:u===2?1.25:2;if(l.root.scale.setScalar(c*a*a*(3-2*a)),s===0){const h=n*.16+l.seed*.43,d=h%1,p=Math.floor(h),m=d<.35?d/.35:1,M=E=>[l.x+Math.sin(E*2.3+l.seed)*1.9,l.z+Math.cos(E*1.7+l.seed)*1.3],[v,f]=M(p),[g,x]=M(p+1),y=v+(g-v)*m,w=f+(x-f)*m;l.root.position.set(y,$n(y,w)+(m<1&&!i?Math.abs(Math.sin(m*Math.PI*4))*.2:0),w),l.root.rotation.y=Math.atan2(g-v,x-f)}else if(s===1)l.root.position.set(l.x,$n(l.x,l.z)-.03,l.z),l.root.rotation.set(Math.max(0,Math.sin(n*.21))*.1,-1.9+Math.sin(n*.11)*.3,0);else if(s===2){const h=n*.32+u*.23,d=13+u*1.3;l.root.position.set(Math.cos(h)*d+1,4.6+Math.sin(h*2.3+u)*1.5+u*.35,-31+Math.sin(h)*d*.75),l.root.rotation.set(0,Math.atan2(-Math.sin(h),Math.cos(h)*.75),.25);const p=i?.2:Math.sin(n*13+u*1.7)*.75;l.wings[0].rotation.z=-p,l.wings[1].rotation.z=p}else{const h=n*.07-u*.14;l.root.position.set(St.x+Math.cos(h)*St.rx*.5,St.level+Math.sin(n*1.3+u)*.03,St.z+Math.sin(h)*St.rz*.5),l.root.rotation.set(0,Math.atan2(-Math.sin(h)*St.rx,Math.cos(h)*St.rz),Math.sin(n*1.1+u)*.04)}})})}}const tc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ra{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cR=new O0(-1,1,1,-1,0,1);class hR extends ln{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const fR=new hR;class G0{constructor(e){this._mesh=new ut(fR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dR extends ra{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tl.clone(e.uniforms),this.material=new Zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new G0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wv extends ra{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class pR extends ra{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class mR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new he);this._width=i.width,this._height=i.height,n=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dR(tc),this.copyPass.material.blending=Os,this.timer=new YE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wv!==void 0&&(o instanceof wv?i=!0:o instanceof pR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gR extends ra{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const vR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Jo extends ra{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(s,o,{type:jn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new ei(s,o,{type:jn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new ei(s,o,{type:jn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=vR;this.highPassUniforms=Tl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new he(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tl.clone(tc.uniforms),this.blendMaterial=new Zn({uniforms:this.copyUniforms,vertexShader:tc.vertexShader,fragmentShader:tc.fragmentShader,premultipliedAlpha:!0,blending:dl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new na,this._fsQuad=new G0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Jo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Jo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Jo.BlurDirectionX=new he(1,0);Jo.BlurDirectionY=new he(0,1);const Ru={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class _R extends ra{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tl.clone(Ru.uniforms),this.material=new U1({name:Ru.name,uniforms:this.uniforms,vertexShader:Ru.vertexShader,fragmentShader:Ru.fragmentShader}),this._fsQuad=new G0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===d0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===v0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===g0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function xR(t){const e=new P0,n=(l,u)=>new na({color:new be(l).multiplyScalar(u),side:qn}),i=new ut(new Nt(20,12,20),[n(9071180,.7),n(9071180,.7),n(13622506,1.2),n(6967862,.6),n(8020040,.7),n(11060444,1)]);i.geometry.scale(-1,1,1),e.add(i);const r=new ut(new On(11,6),n(14478591,5));r.position.set(0,1.5,-9.8),e.add(r);const s=new ut(new On(2.5,2).rotateY(Math.PI/2),n(16751184,5));s.position.set(-9.8,-3,2),e.add(s);const o=new Al(t.renderer),a=o.fromScene(e,.05).texture;return o.dispose(),a}function yR(t,e,n){let i=null;const r=new he;let s=0,o=0;return a=>{if(t.quality==="low"){a.render(e,n);return}if(a.getDrawingBufferSize(r),!i){const l=new ei(r.x,r.y,{type:jn,samples:t.quality==="high"?4:2});i=new mR(a,l),i.addPass(new gR(e,n)),i.addPass(new Jo(new he(r.x/2,r.y/2),.26,.6,1)),i.addPass(new _R)}(s!==r.x||o!==r.y)&&(s=r.x,o=r.y,i.setSize(s,o)),i.render()}}class MR{constructor(e,n){this.count=e,this.next=0,this.at=new Float32Array(e*3),this.look=new Float32Array(e*4),this.size=new Float32Array(e),this.speed=new Float32Array(e*3),this.life=new Float32Array(e),this.full=new Float32Array(e),this.base=new Float32Array(e),this.lift=new Float32Array(e);const i=new ln;i.setAttribute("position",new pn(this.at,3).setUsage(zh)),i.setAttribute("aLook",new pn(this.look,4).setUsage(zh)),i.setAttribute("aSize",new pn(this.size,1).setUsage(zh)),this.uniforms={uMap:{value:n},uScale:{value:500}};const r=new Zn({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:dl,vertexShader:`attribute vec4 aLook; attribute float aSize; uniform float uScale; varying vec4 vLook;
void main() { vLook = aLook; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aSize * uScale / max(0.2, -p.z); }`,fragmentShader:`uniform sampler2D uMap; varying vec4 vLook;
void main() { gl_FragColor = vec4(vLook.rgb, vLook.a * texture2D(uMap, gl_PointCoord).a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.points=new nE(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e,n,i,r,s,o,a,l,u,c,h,d=0){const p=this.next;this.next=(p+1)%this.count,this.at.set([e,n,i],p*3),this.speed.set([r,s,o],p*3),this.look.set([u,c,h,0],p*4),this.life[p]=a,this.full[p]=a,this.base[p]=l,this.lift[p]=d}burst(e,n,i,r,s,o,a){for(let l=0;l<r;l+=1){const u=Math.random()*Math.PI*2,c=(.3+Math.random()*.7)*s;this.emit(e,n,i,Math.cos(u)*c,Math.random()*s,Math.sin(u)*c,.8+Math.random()*.9,o*(.6+Math.random()*.8),.5+a.r,.45+a.g,.3+a.b,s*.1)}}update(e,n,i){this.uniforms.uScale.value=n/(2*Math.tan(ih.degToRad(i/2)));for(let r=0;r<this.count;r+=1){if(this.life[r]<=0){this.size[r]=0;continue}this.life[r]-=e;const s=Math.max(0,this.life[r]/this.full[r]),o=Math.max(0,1-e*1.1);for(let a=0;a<3;a+=1)this.speed[r*3+a]*=o,this.at[r*3+a]+=this.speed[r*3+a]*e;this.speed[r*3+1]+=this.lift[r]*e,this.look[r*4+3]=Math.min(1,(1-s)*6)*Math.min(1,s*2),this.size[r]=this.base[r]}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aLook.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0}}const Cu=1.5,SR=new be(16777215),kc=class kc{constructor(e,n,i){this.parts=e,this.cap=n,this.shape=i,this.grown=[],this.next=0,this.moving=!1,this.at=new F,this.scale=new F,this.spin=new Kn;for(const r of e)r.mesh.count=0,r.mesh.frustumCulled=!1}clear(){this.grown.length=0,this.next=0;for(const e of this.parts)e.mesh.count=0}add(e,n){const i=this.grown.length<this.cap?this.grown.length:this.next;this.next=(i+1)%this.cap,this.grown[i]={thing:e,age:n?Cu:0,turn:e.kind==="cabin"?(e.seed%7-3)*.16:e.kind==="cloud"?(e.seed%7-3)*.12:e.kind==="mountain"?e.seed%13*.48:e.seed*2.399%6.28,matrix:new xt};for(const r of this.parts)r.mesh.count=this.grown.length,r.mesh.setColorAt(i,r.tinted?e.color:SR),r.mesh.instanceColor&&(r.mesh.instanceColor.needsUpdate=!0);this.moving=!0}update(e,n,i,r){if(!(!this.moving&&r===0)){this.moving=!1,this.grown.forEach((s,o)=>{if(r===0&&s.age>Cu)return;s.age+=e,s.age<Cu&&(this.moving=!0);const a=ht(s.age/Cu,0,1),l=i?a*a*(3-2*a):1-Math.pow(1-a,3)*Math.cos(a*7);this.shape(s.thing,Math.max(.001,l),this.scale),this.at.copy(s.thing.pos),s.thing.kind==="mountain"&&(this.at.y=z0),s.thing.island&&(this.at.y-=.05),r>0&&(this.at.x+=Math.sin(n*.03+s.thing.seed)*r*(s.thing.mist?.15:1),this.at.y+=Math.sin(n*.11+s.thing.seed*2)*r*.05),this.spin.setFromAxisAngle(kc.axis,s.turn),s.matrix.compose(this.at,this.spin,this.scale);for(const u of this.parts)u.mesh.setMatrixAt(o,s.matrix)});for(const s of this.parts)s.mesh.instanceMatrix.needsUpdate=!0}}};kc.axis=new F(0,1,0);let Jr=kc;function Ev(t){const e=[],n=Mi(9),i=7;for(let r=0;r<i;r+=1){const s=r/(i-1),o=.3-s*.24,a=.3-s*.1,l=new Ir(o,a,14,3,!0),u=l.attributes.position,c=new Float32Array(u.count*3);for(let h=0;h<u.count;h+=1){const d=ht(.5-u.getY(h)/a,0,1),p=Math.atan2(u.getZ(h),u.getX(h)),m=Math.sin(p*7+r*2.1)*.5+.5,M=1+(m-.5)*.42*d+(n()-.5)*.08;u.setXYZ(h,u.getX(h)*M,u.getY(h)-d*d*(.05+m*.05),u.getZ(h)*M);const v=.52+m*.35*d+d*.22+s*.1,f=t&&d<.86?.75:0;c[h*3]=v*(1.02-f)+f*8,c[h*3+1]=v*(1.02-f)+f*4,c[h*3+2]=v*(.96-f)+f*5.2}l.setAttribute("color",new pn(c,3)),l.translate(0,.3+s*.6,0),l.rotateY(r*.7),l.computeVertexNormals(),e.push(l)}return xi(e)}function wR(){const t=[],e=Mi(21),n=[[0,.72,0,.26],[.2,.62,.05,.19],[-.19,.6,.08,.2],[.04,.58,-.2,.19],[-.05,.6,.21,.18],[.1,.86,-.04,.16],[-.12,.8,-.08,.17]];for(const[i,r,s,o]of n){const a=lr(new Nr(o,3),.75,11,Math.floor(e()*90)),l=a.attributes.position,u=new Float32Array(l.count*3);for(let c=0;c<l.count;c+=1){const h=.72+l.getY(c)/o*.24+(Yn(l.getX(c)*40,l.getZ(c)*40+l.getY(c)*30)-.5)*.4;u.set([h,h,h*.94],c*3)}a.setAttribute("color",new pn(u,3)),a.translate(i,r,s),t.push(a)}return xi(t)}function ER(){const t=[],e=Mi(33);for(let n=0;n<11;n+=1){const i=(n/10-.5)*1.7,r=(.2+(1-Math.abs(i))*.26)*(.8+e()*.4),s=lr(new Nr(r,3),.5,5,n*7);s.scale(1.15,.85,1),s.translate(i,r*.55+(e()-.5)*.08,(e()-.5)*.4);const o=s.attributes.position;for(let a=0;a<o.count;a+=1)o.getY(a)<0&&o.setY(a,o.getY(a)*.25);s.computeVertexNormals(),t.push(on(s,16777215))}return xi(t)}function TR(){const t=new Ir(1.08,1,72,34,!0);t.translate(0,.5,0);const e=t.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i),o=e.getZ(i),a=Math.atan2(o,r),l=1-s,u=1-Math.abs(Yn((Math.cos(a)+2)*4.2+s*1.4,(Math.sin(a)+2)*4.2)*2-1),c=Gi(r*13+40,o*13+s*9+40,3)-.5,h=1+(u-.5)*.5*Math.min(1,l*3)+c*.16;e.setXYZ(i,r*h,s+(i>72?c*.09*Math.min(1,l*5):0),o*h);const d=.52+(u-.5)*-.36+c*.3,p=s>d?1:0,m=.5+u*.3+c*.5,M=p?1.5+u*.2:m;n.set([M*(p?1.02:.98),M,M*1.04],i*3)}return t.setAttribute("color",new pn(n,3)),t.computeVertexNormals(),t}function AR(){const t=[];for(let i=0;i<7;i+=1){const r=.05+i*.075;for(const s of[-.33,.33])t.push(new Mt(.042,.042,1.06,7).rotateZ(Math.PI/2).translate(0,r,s));for(const s of[-.47,.47])t.push(new Mt(.042,.042,.76,7).rotateX(Math.PI/2).translate(s,r+.036,0))}t.push(new Nt(.92,.56,.64).translate(0,.28,0));for(const i of[-.46,.46]){const r=new Mt(.001,.42,.3,4,1).rotateY(Math.PI/4).scale(.06,1,1.12).translate(i,.7,0);t.push(r)}const e=[];for(const i of[-1,1]){e.push(on(new Nt(1.2,.045,.6).rotateX(i*.68).translate(0,.7,i*.22),6112828,.2));for(let r=0;r<3;r+=1)e.push(on(new Nt(1.22,.03,.02).rotateX(i*.68).translate(0,.84-r*.115,i*(.085+r*.145)),4403755))}e.push(on(new Nt(.15,.5,.15).translate(.28,.93,.05),9274488,.25)),e.push(on(new Nt(.17,.36,.03).translate(-.2,.19,.375),4861212)),e.push(on(new Nt(.42,.05,.2).translate(-.2,.015,.47),8149564));for(const i of[.15,.33])e.push(on(new Nt(.03,.2,.03).translate(i-.09,.3,.382),14273712));const n=[new Nt(.17,.17,.02).translate(.16,.3,.378),new Nt(.02,.17,.17).translate(.512,.3,0),new Nt(.02,.17,.17).translate(-.512,.3,0)];return{walls:xi(t),rest:xi(e),glass:xi(n)}}function bR(){const t=[],e=[],n=Mi(12);for(let i=0;i<34;i+=1){const r=n()*Math.PI*2,s=Math.sqrt(n()),o=.1+n()*.13,a=Math.cos(r)*s,l=Math.sin(r)*s;e.push(on(new Mt(.004,.007,o,4,1,!0).translate(a,o/2,l),6259776,.4,i+1)),e.push(on(new Ir(.018,o*.7,3,1,!0).rotateZ(.5).translate(a+.02,o*.3,l),7115848,.4,i+3));const u=new Ir(.036,.026,7,1).rotateX(Math.PI).rotateZ((n()-.5)*.7).translate(a,o,l);t.push(on(u,new be().setScalar(.8+n()*.4))),t.push(on(new Nr(.012,0).translate(a,o+.013,l),16771488))}return{heads:xi(t),stems:xi(e)}}class RR{constructor(e,n){this.group=new Pt,this.patchCount=0,this.moundCount=0,this.wind={value:0};const i=x=>{const y=new $t({vertexColors:!0,roughness:x,map:n.fleck,bumpMap:n.fleck,bumpScale:.7,side:qn});return y.onBeforeCompile=w=>{w.uniforms.uWind=this.wind,w.vertexShader=`uniform float uWind;
${w.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17) * 0.022 * position.y * position.y;
  transformed.x += sway;
  transformed.z += sway * 0.6 + sin(uWind * 3.1 + position.x * 9.0) * 0.004 * position.y;`)},y},r=new $t({color:7031860,roughness:.95,map:n.bark,bumpMap:n.bark,bumpScale:2}),s=(x,y,w,E,_)=>{const S=new Oo(x,y,w);return S.castShadow=E,S.receiveShadow=!0,this.group.add(S),{mesh:S,tinted:_}},o=(x,y,w)=>{w.setScalar(x.size*y)},a=i(.92),l=s(Ev(!1),a,90,!0,!0),u=s(Ev(!0),a,90,!0,!0);this.fir={summer:l.mesh,winter:u.mesh};const c=s(new Mt(.018,.034,.5,7).translate(0,.25,0),r,90,!0,!1),h=xi([new Mt(.022,.045,.6,8).translate(0,.3,0),new Mt(.01,.018,.3,6).translate(0,.15,0).rotateZ(.6).translate(0,.36,0),new Mt(.01,.018,.3,6).translate(0,.15,0).rotateZ(-.65).translate(0,.33,0)]);this.cloudMaterial=new $t({roughness:1,vertexColors:!0,map:n.fleck,bumpMap:n.fleck,bumpScale:.6,emissive:16777215,emissiveIntensity:.3,transparent:!0,opacity:.94});const d=new $t({vertexColors:!0,roughness:.9,map:n.fleck,bumpMap:n.fleck,bumpScale:2}),p=AR(),m=new $t({roughness:.88,map:n.wood,bumpMap:n.wood,bumpScale:1.5}),M=new $t({roughness:.85,vertexColors:!0,map:n.wood,bumpMap:n.wood,bumpScale:1.5});this.glass=new $t({color:2894374,roughness:.25,map:n.fleck,emissive:16756810,emissiveIntensity:.5});const v=bR(),f=i(.7);this.groves={fir:new Jr([l,u,c],90,(x,y,w)=>w.set(x.size*y*1.05,x.size*y,x.size*y*1.05)),leaf:new Jr([s(wR(),i(.85),80,!0,!0),s(h,r,80,!0,!1)],80,(x,y,w)=>w.set(x.size*y*1.12,x.size*y,x.size*y*1.12)),cloud:new Jr([s(ER(),this.cloudMaterial,30,!1,!0)],30,(x,y,w)=>w.set(x.size*y,x.size*y*(x.mist?.4:.72),x.size*y*.8)),mountain:new Jr([s(TR(),d,16,!1,!0)],16,(x,y,w)=>w.set(x.size*(.5+.5*y),x.size*y,x.size*(.5+.5*y)*.8)),cabin:new Jr([s(p.walls,m,14,!0,!0),s(p.rest,M,14,!0,!1),s(p.glass,this.glass,14,!1,!1)],14,o),flower:new Jr([s(v.heads,f,70,!1,!0),s(v.stems,f,70,!1,!1)],70,(x,y,w)=>w.set(x.size*y,x.size*y*1.15,x.size*y))};const g=new na({map:n.patch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.patches=new Oo(new On(1,1).rotateX(-Math.PI/2),g,220),this.patches.count=0,this.patches.frustumCulled=!1,this.group.add(this.patches),this.moundMaterial=new $t({color:16777215,roughness:1,map:n.ground,bumpMap:n.ground,bumpScale:3}),this.mounds=new Oo(lr(new Gt(1,20,10,0,Math.PI*2,0,Math.PI/2),.4,2,5),this.moundMaterial,40),this.mounds.count=0,this.mounds.receiveShadow=!0,this.mounds.frustumCulled=!1,this.group.add(this.mounds)}clear(e,n){this.fir.summer.visible=e!=="winter",this.fir.winter.visible=e==="winter";for(const i of[this.groves.fir,this.groves.leaf,this.groves.cloud,this.groves.mountain,this.groves.cabin,this.groves.flower])i.clear();this.patchCount=0,this.moundCount=0,this.patches.count=0,this.mounds.count=0,this.moundMaterial.color.copy(n)}add(e,n){this.groves[e.kind].add(e,n);const i=new xt;if(e.kind==="fir"||e.kind==="leaf"||e.kind==="cabin"){const s=new F($n(e.pos.x-.6,e.pos.z)-$n(e.pos.x+.6,e.pos.z),1.2,$n(e.pos.x,e.pos.z-.6)-$n(e.pos.x,e.pos.z+.6)).normalize();e.island&&s.set(0,1,0);const o=e.size*(e.kind==="cabin"?1.9:1.05);i.compose(new F(e.pos.x,e.pos.y+.07+e.distance*.0015,e.pos.z),new Kn().setFromUnitVectors(new F(0,1,0),s),new F(o,1,o));const a=this.patchCount%220;this.patchCount+=1,this.patches.setMatrixAt(a,i),this.patches.count=Math.min(220,this.patchCount),this.patches.instanceMatrix.needsUpdate=!0}if(e.island){const r=e.size*.85;i.compose(new F(e.pos.x,-6.35,e.pos.z),new Kn,new F(r,.62,r*.8));const s=this.moundCount%40;this.moundCount+=1,this.mounds.setMatrixAt(s,i),this.mounds.count=Math.min(40,this.moundCount),this.mounds.instanceMatrix.needsUpdate=!0}}solids(e){const n=[];for(const i of[this.groves.fir,this.groves.leaf,this.groves.cabin])for(const{thing:r}of i.grown)Math.abs(r.pos.x-e.x)<9&&Math.abs(r.pos.z-e.z)<9&&n.push({x:r.pos.x,z:r.pos.z,r:r.size*(r.kind==="cabin"?.56:.05)});return n}get cabins(){return this.groves.cabin.grown.map(e=>e.thing)}update(e,n,i,r,s){this.wind.value=n*(i?.4:1),this.glass.emissiveIntensity=.25+r*2.4,this.cloudMaterial.emissive.copy(s),this.groves.fir.update(e,n,i,0),this.groves.leaf.update(e,n,i,0),this.groves.cloud.update(e,n,i,i?1:5),this.groves.mountain.update(e,n,i,0),this.groves.cabin.update(e,n,i,0),this.groves.flower.update(e,n,i,0)}}class CR{constructor(e){this.group=new Pt,this.at=new F(.24,-.2,-.5),this.lean=new F(.3,-.75,.5),this.goal=new F,this.goalLean=new F,this.down=new F(0,-1,0),this.press=0,this.shaking=0,this.dip=0,this.clean=new be(13218954),this.tip=new $t({color:13218954,roughness:.6,map:e.cloth,bumpMap:e.cloth,bumpScale:2});const n=new $t({color:11893055,roughness:.4,map:e.wood,bumpMap:e.wood,bumpScale:.6}),i=new $t({color:12894130,roughness:.3,metalness:.85,map:e.fleck});this.brushes=Xi.map((r,s)=>{const o=B0(s,n,i,this.tip);return o.visible=s===0,this.group.add(o),o}),this.group.traverse(r=>{r.castShadow=!1})}hold(e){this.brushes.forEach((n,i)=>{n.visible=i===e}),this.dip=1}dab(){this.press=1}shake(){this.shaking=1}touch(){this.dip=1}update(e,n,i,r,s,o,a){this.press=Math.max(0,this.press-e*5),this.shaking=Math.max(0,this.shaking-e*1.7),this.dip=Math.max(0,this.dip-e*3.4),this.tip.color.lerp(r.empty?this.clean:r.color,Math.min(1,e*9));const l=Math.min(1,n.aspect/1.2);i?(this.goal.copy(i),n.worldToLocal(this.goal),this.goal.multiplyScalar(1-.045*(1-Math.sin(Math.min(1,this.press)*Math.PI))),this.goalLean.set(.42*En(.6,1,l),-.72,.62)):(this.goal.set(En(.1,.25,l),-.2+Math.sin(s*1.4)*.004,-.66),a||(this.goal.x+=Math.sin(s*7)*.007*o,this.goal.y-=Math.abs(Math.cos(s*7))*.009*o),this.goal.y-=Math.sin(this.dip*Math.PI)*.09,this.goal.z-=Math.sin(this.dip*Math.PI)*.16,this.goalLean.set(.3,-.85,.35)),this.shaking>0&&(this.goal.x+=Math.sin(s*46)*.045*this.shaking*(a?.25:1));const u=1-Math.exp(-e*(i?22:11));this.at.lerp(this.goal,u),this.lean.lerp(this.goalLean,u).normalize(),n.updateMatrixWorld(),this.group.position.copy(this.at),n.localToWorld(this.group.position),this.group.quaternion.setFromUnitVectors(this.down,this.lean).premultiply(n.quaternion)}}const xf='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',yf="#fbf4e4",PR="rgba(38, 26, 18, 0.72)",Tv="#f2b84b";function LR(t,e,n,i,r){if(t.beginPath(),e==="fir"){for(let s=0;s<3;s+=1){const o=i-r+s*r*.5,a=r*(.45+s*.2);t.moveTo(n,o),t.lineTo(n+a,o+r*.72),t.lineTo(n-a,o+r*.72),t.closePath()}t.rect(n-r*.1,i+r*.7,r*.2,r*.3)}else if(e==="leaf")t.arc(n,i-r*.4,r*.52,0,7),t.closePath(),t.moveTo(n,i),t.arc(n-r*.4,i-r*.05,r*.42,0,7),t.closePath(),t.moveTo(n,i),t.arc(n+r*.4,i-r*.05,r*.42,0,7),t.closePath(),t.rect(n-r*.1,i,r*.2,r);else if(e==="cloud")t.arc(n-r*.45,i+r*.15,r*.38,0,7),t.closePath(),t.arc(n+r*.05,i-r*.12,r*.52,0,7),t.closePath(),t.arc(n+r*.56,i+r*.18,r*.34,0,7),t.closePath(),t.rect(n-r*.45,i+r*.1,r,r*.42);else if(e==="mountain")t.moveTo(n-r,i+r*.75),t.lineTo(n-r*.15,i-r*.8),t.lineTo(n+r*.28,i),t.lineTo(n+r*.48,i-r*.28),t.lineTo(n+r,i+r*.75),t.closePath();else if(e==="cabin")t.moveTo(n-r*.95,i),t.lineTo(n,i-r*.85),t.lineTo(n+r*.95,i),t.closePath(),t.rect(n-r*.68,i,r*1.36,r*.75);else for(let s=0;s<5;s+=1){const o=s*1.2566-1.57;t.moveTo(n,i),t.arc(n+Math.cos(o)*r*.52,i+Math.sin(o)*r*.52,r*.36,0,7),t.closePath()}t.fill("nonzero")}function Mf(t,e,n,i,r,s){t.fillStyle=PR,t.beginPath(),t.roundRect(e,n,i,r,s),t.fill()}function IR(t,e,n){const i=[];let r="";for(const s of e.split(" ")){const o=r?`${r} ${s}`:s;t.measureText(o).width>n&&r?(i.push(r),r=s):r=o}return i.push(r),i}function NR(t){t.hud.canvas.getContext("2d").clearRect(0,0,t.hud.canvas.width,t.hud.canvas.height)}function DR(t,e){const n=t.hud.canvas,i=n.getContext("2d");i.clearRect(0,0,n.width,n.height);const r=t.hud.layout(),s=r.free,o=r.shape==="wide"?20:12,a=s.left+o,l=s.right-o,u=s.top+10,c=s.bottom-10;if(l-a<150||c-u<40)return;const h=Math.min(r.shape==="wide"?38:32,(l-a-12)/6),d=h*6+12,p=h+6,m=r.shape==="wide"?l-d:a;Mf(i,m,u,d,p,12),Xi.forEach((b,R)=>{const O=m+6+h*(R+.5),D=u+p/2,L=R===e.brush;L&&(i.fillStyle=Tv,i.beginPath(),i.roundRect(O-h/2+1,D-h/2+1,h-2,h-2,8),i.fill()),i.fillStyle=L?"#2a1c12":yf,i.globalAlpha=L?1:.82,LR(i,b.kind,O,D,h*.27),i.globalAlpha=1});let M=u+p;if(c-M>70){i.font=`600 14px ${xf}`,i.textBaseline="middle",i.textAlign="left";const b=Xi[e.brush].paints,R=e.load.names(),O=Math.min(l-a,Math.max(d,i.measureText(R).width+42,i.measureText(b).width+42)),D=r.shape==="wide"?l-O:a;Mf(i,D,M+6,O,46,12),i.fillStyle=Lc(e.load.color),i.beginPath(),i.arc(D+19,M+29,9,0,Math.PI*2),i.fill(),i.lineWidth=1.5,i.strokeStyle="rgba(251, 244, 228, 0.8)",i.stroke(),i.fillStyle=yf,i.fillText(b,D+36,M+20),i.font=`400 14px ${xf}`,i.fillText(R,D+36,M+38),M+=52}if(!e.prompt)return;const v=e.device==="touch"?"Paint or use":e.device==="gamepad"?"RT":"Click";i.font=`600 16px ${xf}`;const f=i.measureText(v).width+18,g=IR(i,e.prompt,Math.min(380,l-a-f-34)),x=Math.max(...g.map(b=>i.measureText(b).width)),y=f+x+34,w=20+g.length*21,E=r.shape==="wide"?r.width/2:(s.left+s.right)/2,_=Math.max(a,Math.min(l-y,E-y/2)),S=r.shape==="wide"||r.shape==="short"&&_>m+d+8,C=e.paintPrompt?S?u:M+8:Math.min(c-w,Math.max(S?u:M+8,r.height/2+(r.shape==="short"?24:84)));C<u||!S&&C<M||(Mf(i,_,C,y,w,14),i.fillStyle=Tv,i.beginPath(),i.roundRect(_+8,C+w/2-13,f,26,7),i.fill(),i.fillStyle="#2a1c12",i.textAlign="center",i.textBaseline="middle",i.fillText(v,_+8+f/2,C+w/2+1),i.textAlign="left",i.fillStyle=yf,g.forEach((b,R)=>i.fillText(b,_+f+20,C+10+21*(R+.5)+1)))}const UR=[[-12,-5,0,4,7,12,14],[-15,-8,-3,4,7,12,16],[-19,-7,0,5,9,12,16],[-17,-5,2,7,11,14,19],[-12,-1,2,7,11,14,19],[-10,-3,2,5,9,12,14]],Av=[0,1,2,3,0,4,2,5,3],bv=[[0,2,4,3,5,4,3,2],[0,3,2,4,1,5,3,4],[0,4,3,5,6,5,3,4],[0,2,3,5,4,3,1,2]];function FR(t){const{ctx:e,out:n}=t.audio,i=e.sampleRate,r=(D,L)=>{const B=e.createGain();return B.gain.value=D,B.connect(L),B},s=r(1.4,n),o=e.createConvolver(),a=e.createBuffer(2,Math.floor(i*1.9),i);for(let D=0;D<2;D+=1){const L=a.getChannelData(D);let B=0;for(let q=0;q<L.length;q+=1){const U=q/L.length;B+=(Math.random()*2-1-B)*(.75-U*.6),L[q]=B*Math.pow(1-U,3.4)}}o.buffer=a,o.connect(r(.5,s));const l=e.createBuffer(1,i*3,i),u=l.getChannelData(0);for(let D=0;D<u.length;D+=1)u[D]=Math.random()*2-1;const c=(D,L,B)=>{const q=e.createBufferSource();q.buffer=l,q.loop=!0;const U=e.createBiquadFilter();U.type=D,U.frequency.value=L,U.Q.value=B;const z=r(0,s);return q.connect(U).connect(z),q.start(0,Math.random()*2),{filter:U,level:z}},h=c("bandpass",380,.6),d=c("lowpass",260,.4),p=c("bandpass",620,.5),m=196,M=e.createBuffer(1,Math.floor(i*3),i);{const D=M.getChannelData(0),L=Math.round(i/m),B=new Float32Array(L);let q=0;for(let z=0;z<L;z+=1)q+=(Math.random()*2-1-q)*.42,B[z]=q;let U=0;for(let z=0;z<D.length;z+=1){const V=z%L,Y=B[V];D[z]=Y*Math.min(1,z/60),B[V]=(Y*.52+U*.48)*.9972,U=Y}}const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=2300;const f=r(0,s);v.connect(f),f.connect(o);const g=(D,L,B)=>{const q=e.createBufferSource();q.buffer=M,q.playbackRate.value=Math.pow(2,D/12)*(1+(Math.random()-.5)*.002);const U=e.createGain();U.gain.setValueAtTime(B,L),U.gain.setTargetAtTime(0,L+1.7,.5),q.connect(U).connect(v),q.start(L),q.stop(L+4)},x=(D,L,B,q,U,z,V=.01,Y=.4)=>{const $=e.currentTime+q,fe=e.createOscillator();fe.type=D,fe.frequency.setValueAtTime(L,$),fe.frequency.exponentialRampToValueAtTime(Math.max(20,B),$+U);const Ce=e.createGain();if(Ce.gain.setValueAtTime(1e-4,$),Ce.gain.exponentialRampToValueAtTime(z,$+V),Ce.gain.exponentialRampToValueAtTime(1e-4,$+U),fe.connect(Ce).connect(s),Y>0){const Q=r(Y,o);Ce.connect(Q)}fe.start($),fe.stop($+U+.05)},y=(D,L,B,q,U,z,V=.01,Y=.8)=>{const $=e.currentTime+q,fe=e.createBufferSource();fe.buffer=l;const Ce=e.createBiquadFilter();Ce.type=D,Ce.Q.value=Y,Ce.frequency.setValueAtTime(L,$),Ce.frequency.exponentialRampToValueAtTime(B,$+U);const Q=e.createGain();Q.gain.setValueAtTime(1e-4,$),Q.gain.exponentialRampToValueAtTime(z,$+V),Q.gain.exponentialRampToValueAtTime(1e-4,$+U),fe.connect(Ce).connect(Q).connect(s),fe.start($,Math.random()*2),fe.stop($+U+.05)},w=D=>m*Math.pow(2,D/12);let E=0,_=0,S=2,C=1,b=.3,R=0,O=0;return{play(D,L=.5){if(e.state!=="running")return;const B=Math.random(),q=[0,2,4,7,9,12,14,16];if(D==="dab")y("bandpass",1500+B*900,800,0,.11,.2,.012,.7),y("bandpass",2300,1200,.05,.12,.09,.02);else if(D==="knife")y("bandpass",2600,4200,0,.26,.13,.05,2.2),x("triangle",2100,1900,.02,.12,.012);else if(D==="grow"){const U=q[ht(Math.floor(L*8),0,7)];x("sine",w(12+U),w(12+U),.12,1.5,.05,.02,1.2),x("sine",w(24+U),w(24+U),.2,1,.018,.02,1.2)}else if(D==="mix")y("lowpass",700,300,0,.24,.3,.05),x("sine",230+L*260,170+L*200,.02,.17,.06);else if(D==="wash"){for(let U=0;U<5;U+=1)x("sine",420+Math.random()*500,760+Math.random()*700,U*.075,.1,.035,.012,.2);y("bandpass",700,1500,0,.5,.16,.08)}else if(D==="shake")for(let U=0;U<6;U+=1)y("bandpass",420,240,U*.066,.055,.3,.005,1.2);else if(D==="pick")x("triangle",640,520,0,.07,.07),x("triangle",900,760,.05,.06,.04);else if(D==="nut")x("triangle",520,760,0,.09,.09),x("sine",w(19),w(19),.08,.5,.05);else if(D==="feed"){for(let U=0;U<7;U+=1)x("triangle",1700+Math.random()*700,1300,U*.07+(U>3?.12:0),.045,.028,.006,.3);for(let U=0;U<6;U+=1)y("highpass",2500,2e3,.8+U*.13,.035,.05,.004)}else if(D==="friend")[0,4,7,12].forEach((U,z)=>g(12+U,e.currentTime+z*.11,.4));else if(D==="log")y("lowpass",500,120,0,.22,.6,.006),y("bandpass",900,300,.1,1.4,.2,.3,.4);else if(D==="lamp")y("highpass",1800,3600,0,.12,.1,.02),x("sine",300,330,.08,1.4,.05,.2);else if(D==="step")y("lowpass",300+B*90,110,0,.09,.2,.006);else if(D==="grass")y("bandpass",1300+B*500,800,0,.13,.055,.03,.6);else if(D==="hum"){const U=96+B*26;x("triangle",U,U*.9,0,.2,.05,.04,.4),y("bandpass",480+B*300,420,0,.17,.028,.04,5)}else D==="end"&&[0,4,7,12,16,19,24].forEach((U,z)=>g(U,e.currentTime+.2+z*.16,.5))},update(D,L){if(O+=D,e.state!=="running")return;const B=e.currentTime,q=.5+.5*Math.sin(O*.21)*Math.sin(O*.13+1);for(h.level.gain.setTargetAtTime((.018+q*.03)*(.5+L.outside),B,.4),h.filter.frequency.setTargetAtTime(300+q*300,B,.6),d.level.gain.setTargetAtTime(L.fire*.16,B,.3),p.level.gain.setTargetAtTime(L.lake*.05*(.6+.4*Math.sin(O*1.1)),B,.3),f.gain.setTargetAtTime((L.talking?.2:.3)*(1-L.outside*.25),B,.8),_<B&&(_=B+.15);_<B+.25;){const U=Math.floor(E/8),z=E%8,V=UR[Av[U%Av.length]],Y=bv[(U*7+Math.floor(U/4))%bv.length],$=U%8===7&&z>2,fe=z===0?1:(z%2===0?.78:.4)+L.painted*.22-L.dusk*.2;!$&&Math.random()<fe&&g(V[Y[z]],_+Math.random()*.014,z===0?.62:.3+Math.random()*.16),z===4&&Math.random()<.22&&g(V[4]+12,_+.02,.2),E+=1,_+=.36+L.dusk*.05}if(b-=D,b<0&&(b=.05+Math.random()*.5,L.fire>.05&&y("bandpass",1200+Math.random()*2500,900,0,.02+Math.random()*.03,.16*L.fire*Math.random()+.001,.002,1.5)),S-=D,S<0&&(S=1.6+Math.random()*5,L.dusk<.75)){const U=2300+Math.random()*1700,z=(.008+Math.random()*.012)*(.6+L.outside*.9),V=2+Math.floor(Math.random()*4);for(let Y=0;Y<V;Y+=1)x("sine",U*(1+Math.random()*.25),U*(.8+Math.random()*.4),Y*.13,.09,z,.015,1)}if(C-=D,C<0&&(C=.55+Math.random()*.7,L.dusk>.35))for(let U=0;U<4;U+=1)x("sine",4300,4350,U*.045,.03,.0075*L.dusk*(.7+L.outside*.6),.008,.2);R-=D,L.talking&&R<0&&(R=.17+Math.random()*.16,this.play("hum"))}}}const Pu=[{at:0,top:4887776,low:16767406,sun:16768170,power:2.5,sky:13229296,fill:1,fog:14670287},{at:.22,top:3114726,low:13625594,sun:16773590,power:3.3,sky:13952758,fill:1.15,fog:13623272},{at:.6,top:3112152,low:14740454,sun:16771520,power:3.2,sky:13820142,fill:1.1,fog:13884636},{at:.82,top:4486852,low:16304522,sun:16760944,power:2.9,sky:14207172,fill:.95,fog:15124128},{at:.95,top:4347279,low:16289106,sun:16747077,power:2.3,sky:11573940,fill:.75,fog:14260864},{at:1,top:3359087,low:15234638,sun:16740154,power:1.6,sky:9209512,fill:.62,fog:11040906}];class OR{constructor(e,n,i){this.group=new Pt,this.light={sun:new F(0,1,0),dusk:0,low:new be,cloud:new be},this.sky={uTop:{value:new be},uLow:{value:new be},uSun:{value:new F},uGlow:{value:new be}},this.wind={value:0},this.a=new be,this.b=new be;const r=new ut(new Gt(420,32,20),new Zn({uniforms:this.sky,side:Qn,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform vec3 uGlow; varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(-0.02, 0.5, h), 0.7));
  float s = max(0.0, dot(d, uSun));
  c += uGlow * (pow(s, 6.0) * 0.22 + pow(s, 60.0) * 0.4 + smoothstep(0.9992, 0.9996, s) * 6.0);
  gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));r.frustumCulled=!1,r.renderOrder=-1,this.group.add(r),this.fog=new C0(13688292,.0024),n.fog=this.fog,this.hemi=new F1(13689072,9075288,1),this.group.add(this.hemi),this.sun=new fp(16777215,3),this.sun.castShadow=!0;const s=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(s,s);const o=this.sun.shadow.camera;o.left=-30,o.right=30,o.top=30,o.bottom=-30,o.near=5,o.far=170,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.sun.target.position.set(0,0,-14),this.group.add(this.sun,this.sun.target);const a=150,l=170,u=new On(1,1,a,l),c=u.attributes.position,h=u.attributes.uv;for(let _=0;_<c.count;_+=1){const S=c.getX(_)*2,C=.5+c.getY(_),b=Math.sign(S)*(Math.abs(S)*60+Math.pow(Math.abs(S),3)*170),R=C<.16?En(90,4,C/.16):4-Math.pow((C-.16)/.84,1.7)*285;c.setXYZ(_,b,$n(b,R)-(Math.abs(b)<4.6&&R>-5.8&&R<3.6?.25:0),R),h.setXY(_,b/7,R/7)}u.setAttribute("color",new pn(new Float32Array(c.count*3),3)),u.computeVertexNormals(),this.ground=new ut(u,new $t({vertexColors:!0,roughness:.97,map:i.ground,bumpMap:i.ground,bumpScale:.5})),this.ground.receiveShadow=!0,this.group.add(this.ground),this.waterRelief=i.water,this.water=new $t({color:4027281,roughness:.36,metalness:0,map:i.water,bumpMap:i.water,bumpScale:.35,envMapIntensity:.4}),i.water.repeat.set(5,7);const d=new F0(.001,1,72,6).rotateX(-Math.PI/2),p=d.attributes.position;for(let _=0;_<p.count;_+=1){const S=Math.atan2(p.getZ(_),p.getX(_));let C=1.4;for(;C>.7&&ps(St.x+Math.cos(S)*St.rx*C,St.z+Math.sin(S)*St.rz*C)<-.07;)C-=.01;p.setXYZ(_,p.getX(_)*St.rx*C,0,p.getZ(_)*St.rz*C)}const m=new ut(d,this.water);m.position.set(St.x,St.level,St.z),m.receiveShadow=!0,this.group.add(m);const M=[],v=Mi(3);for(let _=0;_<7;_+=1){const S=.2+v()*.2,C=new On(.035,S,1,2).translate(0,S/2,0),b=C.attributes.position,R=new Float32Array(b.count*3);for(let O=0;O<b.count;O+=1){const D=b.getY(O)/S;b.setXYZ(O,b.getX(O)*(1-D*.8),b.getY(O),D*D*.09),R.fill(.62+D*.5,O*3,O*3+3)}C.setAttribute("color",new pn(R,3)),M.push(C.rotateY(v()*6.3).translate((v()-.5)*.22,0,(v()-.5)*.22))}const f=new $t({vertexColors:!0,roughness:.9,side:qn,map:i.fleck});f.onBeforeCompile=_=>{_.uniforms.uWind=this.wind,_.vertexShader=`uniform float uWind;
${_.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.8 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.12 * position.y;`)};const g=e.quality==="low"?1200:e.quality==="medium"?2600:4200;this.tufts=new Oo(xi(M),f,g);const x=new xt,y=new Kn;for(let _=0;_<g;_+=1){let S=0,C=0;for(let b=0;b<12;b+=1){const R=1+Math.pow(v(),1.6)*46;if(S=(v()-.5)*(18+R*1.5),C=ks-R,ps(S,C)<-.12&&!this.onPath(S,C)&&Yn(S*.4,C*.4)>.3)break}y.setFromAxisAngle(new F(0,1,0),v()*6.3),x.compose(new F(S,$n(S,C)-.02,C),y,new F().setScalar(.4+v()*.5)),this.tufts.setMatrixAt(_,x)}this.tufts.receiveShadow=!0,this.tufts.frustumCulled=!1,this.group.add(this.tufts);const w=[];for(let _=0;_<46;_+=1){const S=v()*Math.PI*2,C=_<30,b=C?St.x+Math.cos(S)*St.rx*(1.02+v()*.12):(v()-.5)*50,R=C?St.z+Math.sin(S)*St.rz*(1.02+v()*.12):-12-v()*26,O=.18+v()*v()*.75;w.push(on(new Nr(O,1).scale(1.2,.7,1).rotateY(v()*6).translate(b,$n(b,R)+O*.15,R),new be(10131342).multiplyScalar(.8+v()*.4),.2,_+1))}const E=new ut(xi(w),new $t({vertexColors:!0,roughness:.92,map:i.fleck,bumpMap:i.fleck,bumpScale:3}));E.castShadow=!0,E.receiveShadow=!0,this.group.add(E),this.setSeason("summer")}onPath(e,n){const i=-n-7;return i>-1&&i<36&&Math.abs(e-(3.9-i*.13+Math.sin(i*.22)*1.4))<.7}setSeason(e){const n=bl[e],i=this.ground.geometry.attributes.position,r=this.ground.geometry.attributes.color,s=new be(e==="winter"?13157050:10848866),o=e==="winter"?.93:1.25;for(let u=0;u<i.count;u+=1){const c=i.getX(u),h=i.getZ(u);this.a.copy(n.grass).lerp(n.grassDry,cn(.35,.7,Gi(c*.07,h*.07,2))),this.a.lerp(n.far,cn(60,170,-h));const d=ps(c,h);this.a.lerp(n.shore,cn(-.14,-.03,d));const p=-h-7;p>-1&&p<37&&this.a.lerp(s,1-cn(.35,1.1,Math.abs(c-(3.9-p*.13+Math.sin(p*.22)*1.4)))),this.a.multiplyScalar(o),r.setXYZ(u,this.a.r,this.a.g,this.a.b)}r.needsUpdate=!0,this.water.color.copy(n.water);const a=new be,l=Mi(8);for(let u=0;u<this.tufts.count;u+=1)this.tufts.setColorAt(u,a.copy(n.grass).lerp(n.grassDry,l()*.8).multiplyScalar(o));this.tufts.instanceColor&&(this.tufts.instanceColor.needsUpdate=!0)}setTime(e,n,i){let r=0;for(;r<Pu.length-2&&e>Pu[r+1].at;)r+=1;const s=Pu[r],o=Pu[r+1],a=ht((e-s.at)/(o.at-s.at),0,1),l=(d,p,m)=>d.set(p).lerp(this.b.set(m),a);l(this.sky.uTop.value,s.top,o.top),l(this.sky.uLow.value,s.low,o.low),l(this.sky.uGlow.value,s.sun,o.sun),l(this.fog.color,s.fog,o.fog),l(this.sun.color,s.sun,o.sun),l(this.hemi.color,s.sky,o.sky),this.sun.intensity=En(s.power,o.power,a),this.hemi.intensity=En(s.fill,o.fill,a),i.environmentIntensity=.55*this.hemi.intensity;const u=En(-.12,Math.PI+1.26,e),c=Math.max(.13,Math.sin(ht(e*.93+.13,0,1)*Math.PI)*.95),h=this.light.sun.set(Math.cos(u),c,Math.sin(u)).normalize();this.sky.uSun.value.copy(h),this.sun.position.copy(this.sun.target.position).addScaledVector(h,80),this.light.dusk=cn(.76,1,e),this.light.low.copy(this.sky.uLow.value),this.light.cloud.copy(this.sky.uLow.value).lerp(this.a.set(16777215),.35),this.wind.value=n,this.waterRelief.offset.set(n*.004,n*.009)}}const kR=["Come on in, the door is always open. There is a canvas on the easel with your name on it.","Good morning. I have been hoping you would stop by. Pick a brush and let us see what is out there today."],zR=["Welcome back, friend. Your paintings look right at home on that wall.","There you are. The valley has been resting, and it is all yours again today."],BR={fir:"There. A happy little fir tree, and now it really lives out there. Look up through the window.",leaf:"Tap in some leaves, let them fall where they like. A tree does not worry about being straight.",cloud:"Clouds are the freest thing there is. Give it a soft push and let it float.",mountain:"A mountain, just like that. You moved the whole earth and hardly spilled a drop.",cabin:"A little cabin. Somebody is going to be very glad to live there.",flower:"Wildflowers. Nobody planted those in rows, and that is the best part."},HR={fir:["Every tree likes a friend. Maybe that one does too.","Let the brush do the work. You just go along for the walk.","If that one leans a little, it is only listening to the wind."],leaf:["Light on this side, shade on that side. That is all a tree is.","That one has a good place for a nap under it."],cloud:["Any shape is a cloud shape. You cannot get it wrong.","Leave a bit of sky showing. It likes to be seen."],mountain:["Look how the snow finds its own way down.","Big things can be gentle too."],cabin:["I always wonder what is cooking in there.","A light in the window makes the whole valley warmer."],flower:["A dab here, a dab there. Bees will find them.","Small things carry a lot of the color in this world."]},GR=["There are no mistakes here. Only trees that have not told us where they want to stand.","Take all the time you like. The mountain is not going anywhere.","I like to just stand and look for a while. That counts as painting too.","You can walk right out that door and visit what you painted.","If you ever feel stuck, make one small dab. The next one will know what to do.","Hear that fire? That is the sound of nothing being wrong.","Some days want a lot of trees. Some days want one.","A quiet day is a good day. You are doing just fine.","Try a color you would not pick. The valley does not mind."],VR=["Oh, that is a pretty one. Nobody ever mixed exactly that before.","Two old colors, one new one. That is a good trade.","Do not stir it too much. Let a little of each show."],WR=["Wash it, and give it a good shake. That is the most fun part of the job.","Nice clean brush. A fresh start in about two seconds.","There it goes. All ready for the next idea."],XR=["Our little friend on the sill thanks you kindly.","Look at those cheeks. That is a happy squirrel.","You made somebody smile, and they weigh about as much as an apple."],Rv=["An acorn from a tree you painted. How about that.","Put it in your pocket. I know somebody who would love it."],Cv="You are standing in your own painting. Not many people get to do that.",YR=["Hello there. It is good to have company while I paint.","I am putting in a few trees of my own. We can compare notes at sunset.","You have a nice light hand. I noticed that.","Paint what makes you glad. That is the whole secret."],qR="Good and warm now. Thank you.",Pv="The light is going gold. This is my favorite part to paint in.",Lv="The sun is nearly down. One last dab, if there is one you have been saving.",$R="Evening it is. Let us watch the light come down together.",KR="That is a finished painting, friend. Let us hang it where everybody can see.",ZR="A quiet canvas for a quiet day. I think that is worth hanging up too.",JR={full:300,short:180,long:480},Sf=5,QR=9,Iv=3.4,ho=1.25,wf=.24;function jR(t){const e=new P0,n=new mi(62,16/9,.05,900);n.rotation.order="YXZ",e.add(n),e.environment=xR(t);const i=qb(t),r=new OR(t,e,i),s=new RR(t,i),o=eR(t,i),a=new oR(t,i),l=new aR(i,o.sillAt),u=new uR(i),c=new MR(t.quality==="low"?160:420,i.glow),h=new CR(i);e.add(r.group,s.group,o.group,a.root,l.group,u.group,c.points,h.group);const d=FR(t),p=yR(t,e,n),m=new gp(t,t.quality==="low"?720:960);o.face.material.map=m.texture,o.face.material.bumpMap=m.texture,o.face.material.bumpScale=.3,o.face.material.emissive.set(16777215),o.face.material.emissiveMap=m.texture,o.face.material.emissiveIntensity=wf;const M=new $t({vertexColors:!0,roughness:.45,map:i.fleck,bumpMap:i.fleck,bumpScale:.6}),v=new Oo(H0(),M,24);v.castShadow=!0,v.frustumCulled=!1,v.count=0,e.add(v);const f=[],g=new F(1.5,0,1.9),x=new F;let y=.34,w=-.05,E=Pa,_="title",S="summer",C=300,b=0,R=0,O=!1,D=0,L=0,B=0,q=.6,U=0;const z=new Vb;let V=1,Y=9,$=-1,fe=-1,Ce=0,Q=0,ve=0,Pe=0,me=0,Se=0,ke=0,ft=!1,He=!1;const $e={fir:0,leaf:0,cloud:0,mountain:0,cabin:0,flower:0};let Ke=0,le=24;const ge=new Set;let Te=0,ue=0,we=!1;const Ze=new Wt,ze=new F,et=new Kn,je=new F,Je=new F,H=new F,bt=new F,Qe=new F(0,Math.cos(Kr),-Math.sin(Kr)),ot=new F(0,Math.sin(Kr),Math.cos(Kr)),Ae=new he,nt=new dn,Ne=re=>{const pe=re.filter(Re=>!ge.has(Re));if(pe.length===0){for(const Re of re)ge.delete(Re);return re[(Te+=1)%re.length]}return pe[Math.floor(Math.random()*pe.length)]},Ye=re=>{const pe=2.6+re.length*.062;ge.add(re),t.hud.say(re,pe),a.say(pe-.8),Ke=-pe},P=(re,pe)=>{Ke>pe&&Ye(re)},T=()=>Co.reduce((re,pe)=>re+$e[pe],0),K=o.gallery.map(()=>({text:"",painting:null})),ce=()=>{K.forEach((re,pe)=>{const Re=[];for(let tn=0;tn<mp;tn+=1){const Ei=t.store.get(`painting${pe}${tn}`);typeof Ei=="string"&&Ei&&Re.push(Ei)}const Xe=Re.join("");if(!Xe||Xe===re.text)return;re.text=Xe,re.painting??(re.painting=new gp(t,360));const lt=Qb(Re);re.painting.clear(lt.season),re.painting.fill(lt.things);const Ut=o.gallery[pe];Ut.face.material.map=re.painting.texture,Ut.face.material.needsUpdate=!0,Ut.group.visible=!0})},ae=()=>{const re=t.store.get("days");return typeof re=="number"?re:0},ye=()=>{const re=ae()%o.gallery.length;m.things.length>0&&Jb(m.things,S).forEach((pe,Re)=>t.store.set(`painting${re}${Re}`,pe)),m.things.length>0&&t.store.set("days",ae()+1)},Me=re=>{U=re,h.hold(re),o.rack.forEach((pe,Re)=>{pe.visible=Re!==re})},se=()=>{v.count=f.length,f.forEach((re,pe)=>{const Re=Iv*ht((re.age-2)*2,.001,1),Xe=df(re.x,re.z)+.05*Iv*.5;v.setMatrixAt(pe,new xt().compose(Je.set(re.x,Xe,re.z),new Kn().setFromEuler(new ti(1.2,re.x*9,0)),H.set(Re,Re,Re)))}),v.instanceMatrix.needsUpdate=!0},oe=(re,pe,Re)=>{f.length>=24||ps(re,pe)>-.05||pe<-102||Math.abs(re)>41||f.push({x:re,z:pe,age:Re?0:9,tree:Re})},_e=(re,pe)=>{const Re=Xi[U];V+=1;const Xe=Uc(Re.kind,re,pe,V,z.empty?null:z.color,S);m.dab(Xe),s.add(Xe,!1),$e[Re.kind]+=1;const lt=$e[Re.kind]===1;Ce+=lt?60:10,Y=0,$=re,fe=pe,h.dab(),d.play(Re.head==="knife"?"knife":"dab"),d.play("grow",1-pe);const Ut=Math.max(1,Xe.distance/18),tn=Xe.kind==="mountain"?Xe.pos.y*.75:Xe.kind==="cloud"?Xe.pos.y:Xe.pos.y+Xe.size*.5;c.burst(Xe.pos.x,tn,Xe.pos.z,t.reducedMotion?6:16,1.3*Ut,.26*Ut,Xe.color),(Xe.kind==="leaf"||Xe.kind==="fir")&&!Xe.island&&Xe.distance<95&&V%2===0&&oe(Xe.pos.x+Math.sin(V*2.4)*Xe.size*.36,Xe.pos.z+Math.abs(Math.cos(V*2.4))*Xe.size*.36,!0),lt?P(BR[Re.kind],-2.5):$e[Re.kind]%4===0&&P(Ne(HR[Re.kind]),5)},k=()=>{if(Q<1){d.play("feed"),t.hud.say("The squirrel looks at your pockets. There is a bowl of acorns by the door.",5);return}Q-=1,Pe+=1,Ce+=25,l.feed(),h.touch(),d.play("feed"),c.burst(o.sillAt.x,o.sillAt.y+.3,o.sillAt.z,8,.4,.06,Er[1].color);const re=u.invite();re>=0?(Ce+=50,d.play("friend"),u.update(.05,R,t.reducedMotion),u.where(re,Je),c.burst(Je.x,Je.y+1,Je.z,14,2.4,.5,Er[1].color),Ye(lR[re].line)):P(Ne(XR),1)},ne=[];Xi.forEach((re,pe)=>{const Re=o.rack[pe].position.clone();Re.y-=.03,ne.push({at:Re,r:.045,reach:2.3,label:()=>pe===U?"":`Pick up the ${re.brush.toLowerCase()} for ${re.paints.toLowerCase()}`,act:()=>{pe!==U&&(Me(pe),ft=!0,d.play("pick"))}})}),Er.forEach((re,pe)=>{ne.push({at:o.pigments[pe],r:.045,reach:2.3,label:()=>z.empty?`Load the brush with ${re.name.toLowerCase()}`:`Mix in ${re.name.toLowerCase()}`,act:()=>{const Re=z.count;z.add(pe),o.smear(z),h.touch(),d.play("mix",pe/7),z.count>=2&&z.count>Re&&(me+=1,Ce+=5,me%3===1&&P(Ne(VR),2))}})}),ne.push({at:o.washAt,r:.09,reach:2.3,label:()=>z.empty?"Swish the clean brush":"Wash the brush",act:()=>{const re=z.color.clone(),pe=!z.empty;if(z.wash(),o.smear(z),h.shake(),d.play("wash"),d.play("shake"),!!pe){Se+=1,Ce+=2;for(let Re=0;Re<14;Re+=1)c.emit(o.washAt.x,o.washAt.y+.12,o.washAt.z,(Math.random()-.5)*1.3,.6+Math.random(),(Math.random()-.5)*1.3,.7,.022,re.r,re.g,re.b,-3.4);Se%3===1&&P(Ne(WR),1)}}}),ne.push({at:o.bowlAt,r:.17,reach:2.4,label:()=>Q>=Sf?"Your pockets are full of acorns":"Take an acorn",act:()=>{Q<Sf&&(Q+=1,h.touch(),d.play("nut"))}}),ne.push({at:l.group.position.clone().setY(l.group.position.y+.17),r:.24,reach:2.7,label:()=>Q>0?"Give the squirrel an acorn":"Say hello to the squirrel",act:k}),ne.push({at:o.fireAt,r:.42,reach:2.6,label:()=>L>.3?"":"Put a log on the fire",act:()=>{if(!(L>.3)){L=1,d.play("log");for(let re=0;re<18;re+=1)c.emit(o.fireAt.x+.1,.5,o.fireAt.z+(Math.random()-.5)*.5,Math.random()*.3,.8+Math.random()*1.2,(Math.random()-.5)*.4,1+Math.random(),.028,2,.9,.3,.3);P(qR,3)}}}),ne.push({at:o.lampAt,r:.15,reach:2.6,label:()=>O||b/C>.93?"":"Light the lamp and let the evening come",act:()=>{O||b/C>.93||(O=!0,d.play("lamp"),Ye($R))}}),ne.push({at:new F(ss.x,1.5,ss.z),r:.34,reach:2.9,label:()=>a.speaking?"":"Say hello to Bob",act:()=>{a.speaking||(a.smile(),Ye(Ne(YR)))}});const I=()=>{const re=je.dot(ot);if(re>-.1)return null;const pe=Je.copy(bi).sub(n.position).dot(ot)/re;if(pe<0||pe>2.7)return null;bt.copy(n.position).addScaledVector(je,pe),Je.copy(bt).sub(bi);const Re=.5+Je.x/bo,Xe=.5-Je.dot(Qe)/Ro;return Re<-.015||Re>1.015||Xe<-.015||Xe>1.015?null:{u:ht(Re,.012,.988),v:ht(Xe,.012,.988)}},Z=()=>{let re=null,pe=.05;for(const Re of ne){Je.copy(Re.at).sub(n.position);const Xe=Je.length();if(Xe>Re.reach+.3||Math.hypot(Je.x,Je.z)>Re.reach)continue;const lt=je.angleTo(Je)-Math.atan(Re.r/Xe);lt<pe&&(pe=lt,re=Re)}return re},j=()=>{const re=n.aspect>=1?62:ht(ih.radToDeg(2*Math.atan(.424/n.aspect)),62,82);Math.abs(n.fov-re)>.05&&(n.fov=re,n.updateProjectionMatrix())},N=()=>{if(ue>0)return;ue=.001,we=t.reducedMotion||g.z<-4||Math.hypot(g.x-Bi.x,g.z-Bi.z)>6.5;let re=y%(Math.PI*2);re>Math.PI&&(re-=Math.PI*2),re<-Math.PI&&(re+=Math.PI*2),y=re,Ze.set(g.x,g.z,y,w)},G=()=>g.z>-4.2?[...o.solids,{x:ss.x,z:ss.z,r:.34},{x:-4.2,z:-3.3,r:.5}]:s.solids(g),ie=(re,pe)=>{if(ue>0){const ri=ue;if(ue+=re/(we?.6:.85),we)t.renderer.toneMappingExposure=ho*ht(Math.abs(ue-.5)*2.2-.1,0,1),ri<.5&&ue>=.5&&(g.set(Bi.x,0,Bi.z),y=0,w=-.38,E=Pa);else{const kt=cn(0,1,ue);g.x=En(Ze.x,Bi.x,kt),g.z=En(Ze.y,Bi.z,kt),y=En(Ze.z,0,kt),w=En(Ze.w,-.38,kt)}x.set(0,0,0),ue>=1&&(ue=0,t.renderer.toneMappingExposure=ho);return}const Re=g.z<-4,Xe=Re?4.3:2.5,lt=Math.sin(y),Ut=Math.cos(y);H.set(pe.move.x*Ut-pe.move.y*lt,0,-pe.move.x*lt-pe.move.y*Ut).multiplyScalar(Xe),x.lerp(H,1-Math.exp(-re*9));const tn=g.x,Ei=g.z;g.addScaledVector(x,re),Yb(g,G());const Ti=Math.hypot(g.x-tn,g.z-Ei);B+=Ti,q-=Ti,q<0&&(q=Re?.95:.72,d.play(g.z<-6.4?"grass":"step"))},X=re=>O||re>.93?"Watch the sun go down":T()===0?Math.hypot(g.x-Bi.x,g.z-Bi.z)>1.1?"Walk up to your easel":"Dab a tree on the canvas":ft?z.empty&&me===0?"Load some paint from the palette":me===0?"Mix in a second color":Se===0?"Wash the brush when you like":Pe===0?Q>0?"Feed the squirrel on the sill":"Find an acorn for the squirrel":ke<6?"Walk out into your painting":"Paint whatever you like":"Try another brush",de=(re,pe)=>{R+=re;const Re=t.reducedMotion;r.setTime(pe,R,e);const Xe=r.light.dusk;if(L=Math.max(0,L-re*.12),o.update(re,R,Xe,O?1:0,L,Re),s.update(re,R,Re,Xe,r.light.cloud),m.update(re),a.update(re,R,pe,n.position,Re),l.update(re,R,n.position,Re),u.update(re,R,Re),!Re&&Xe<.7&&Math.random()<re*7&&c.emit(-2.5+Math.random()*5,.6+Math.random()*2,-3.6+Math.random()*4,.03,.02,.03,6,.012,.8,.7,.5),Xe>.3&&Math.random()<re*9*Xe&&c.emit((Math.random()-.5)*22,-.3+Math.random()*1.6,-8-Math.random()*16,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,4,.1,1.3,1.2,.35),Math.random()<re*3)for(const lt of s.cabins)Math.random()<.4&&c.emit(lt.pos.x+lt.size*.28,lt.pos.y+lt.size*1.2,lt.pos.z,.2,.5,0,5,lt.size*.3,.22,.22,.24,.06);t.renderer.getDrawingBufferSize(Ae),c.update(re,Ae.y,n.fov),d.update(re,{outside:_==="play"?cn(-3,-7,n.position.z):0,fire:1-cn(1.5,9,n.position.distanceTo(o.fireAt)),lake:1-cn(8,34,Math.hypot(n.position.x-St.x,n.position.z-St.z)),dusk:Xe,talking:a.speaking,painted:ht(T()/40,0,1)})},Oe=()=>{o.board.position.copy(bi),o.board.rotation.set(-Kr,0,0),o.board.scale.setScalar(1),o.face.material.color.setScalar(1),o.face.material.emissiveIntensity=wf},xe=new Kn().setFromEuler(new ti(0,Math.PI,0)),it=new Kn().setFromEuler(new ti(-Kr,0,0)),Et=(re,pe)=>{const Re=n.aspect<1;if(nt.position.set(pi.x+(Re?0:1.62)+Math.sin(pe*.17)*.06,1.68,pi.z-(Re?3.5:2.9)),nt.lookAt(pi.x+(Re?0:1.62),Re?1.35:1.72,pi.z),nt.rotateY(Math.PI),re>=1){n.position.copy(nt.position),n.quaternion.copy(nt.quaternion);return}n.position.lerpVectors(ze,nt.position,re),n.quaternion.slerpQuaternions(et,nt.quaternion,re)},Dt=()=>{_="hang",D=0,m.finish(),h.group.visible=!1,t.hud.crosshair(!1),t.hud.objective(""),NR(t),ze.copy(n.position),et.copy(n.quaternion),t.renderer.toneMappingExposure=ho,ue=0,Ye(m.things.length>0?KR:ZR),d.play("end")},Qt=()=>{ye(),_="rest";const re=T();let pe="fir";for(const lt of Co)$e[lt]>$e[pe]&&(pe=lt);const Re=Xi[Co.indexOf(pe)].paints,Xe=re===1?"1 thing":`${re} things`;t.end({won:!0,title:re>0?"Your painting is on the wall":"A quiet day by the window",reason:re>0?"The sun is down, the lamp is lit, and everything you painted is still standing out there in the valley.":"The sun is down and the lamp is lit. The valley will be there whenever you feel like painting it.",results:[{label:"Painted",value:re>0?Xe:"Open sky"},...re>0?[{label:"Most of all",value:Re}]:[],{label:"Colors mixed",value:String(me)},{label:"Acorns shared",value:String(Pe)},{label:"Friends in the valley",value:String(u.many)},{label:"Paintings so far",value:String(ae())}]})},Mn=()=>{[["mountain",.4,.2],["mountain",.72,.27],["cloud",.2,.18],["cloud",.86,.12],["fir",.3,.56],["fir",.36,.57],["fir",.62,.54],["leaf",.76,.6],["cabin",.68,.68],["fir",.9,.7],["leaf",.12,.66],["fir",.06,.78]].forEach(([pe,Re,Xe],lt)=>{const Ut=Uc(pe,Re,Xe,lt+40,null,S);m.dab(Ut),s.add(Ut,!0)}),m.finish()},Rn=()=>{m.clear(S),s.clear(S,bl[S].grass),r.setSeason(S),u.clear(),l.reset(),a.begin(S),f.length=0,Oe()};return Rn(),Mn(),ce(),h.group.visible=!1,Me(0),r.setTime(.3,0,e),t.renderer.toneMappingExposure=ho,{scene:e,camera:n,render:p,resize:j,start(re){S=Gb.find(pe=>pe===re.season)??"summer",C=JR[re.day]??300,ce(),Rn(),_="play",b=0,O=!1,D=0,L=0,B=0,z.wash(),o.smear(z),Me(0),V=Math.floor(Math.random()*900)+1,Y=9,Ce=0,Q=0,ve=0,Pe=0,me=0,Se=0,ke=0,ft=!1;for(const pe of Co)$e[pe]=0;for(const[pe,Re]of[[3.1,-9.4],[5.6,-12.5],[1.6,-15]])oe(pe,Re,!1);g.set(1.5,0,1.9),x.set(0,0,0),y=.3,w=-.08,E=Pa,ue=0,t.renderer.toneMappingExposure=ho,h.group.visible=!0,t.hud.crosshair(!0),ge.clear(),le=26,Ye(Ne(ae()>0?zR:kR))},update(re,pe){if(_==="hang"){D+=re;const ri=t.reducedMotion?1:cn(0,1,D/4),kt=t.reducedMotion?1:cn(0,1,(D-1)/4.5);o.board.position.lerpVectors(bi,H.set(pi.x,pi.y,pi.z-.02),kt),o.board.position.y+=Math.sin(kt*Math.PI)*.55,o.board.quaternion.slerpQuaternions(it,xe,kt),o.board.scale.setScalar(En(1,1.2,kt)),o.face.material.emissiveIntensity=En(wf,.04,kt),o.face.material.color.setScalar(En(1,.7,kt)),Et(ri,R),Ke+=re,de(re,1),D>QR&&Qt();return}b=Math.min(C,b+re*(O?Math.max(1,C/14):1));const Re=b/C;Ke+=re,Y+=re;for(const ri of f)ri.age+=re;ie(re,pe);const Xe=He?.62:1;ue===0&&(y-=pe.look.x*Xe,w=ht(w+pe.look.y*Xe,-1.25,1.2)),E+=(df(g.x,g.z)+Pa-E)*Math.min(1,re*10);const lt=Math.hypot(x.x,x.z),Ut=t.reducedMotion?0:Math.sin(B*4.4)*.018*Math.min(1,lt/2);n.position.set(g.x,E+Ut,g.z),n.rotation.set(w,y,0),n.updateMatrixWorld(),n.getWorldDirection(je),pe.pressed("jump")&&N(),pe.pressed("secondary")&&(Me((U+1)%Xi.length),ft=!0,d.play("pick"));const tn=I();He=tn!==null;const Ei=tn?null:Z();let Ti="";if(tn){Ti=T()<3?`Dab ${Xi[U].paints.toLowerCase()} here`:"";const ri=pe.pressed("primary")||pe.pressed("use"),kt=(pe.held("primary")||pe.held("use"))&&Y>.26&&Math.hypot((tn.u-$)*1.5,tn.v-fe)>.06;(ri||kt)&&_e(tn.u,tn.v)}else Ei&&(Ti=Ei.label(),(pe.pressed("primary")||pe.pressed("use"))&&Ei.act());if(g.z<-5){for(let ri=f.length-1;ri>=0;ri-=1){const kt=f[ri];kt.age<2.5||Q>=Sf||Math.hypot(kt.x-g.x,kt.z-g.z)>1.15||(f.splice(ri,1),Q+=1,ve+=1,Ce+=10,d.play("nut"),c.burst(kt.x,df(kt.x,kt.z)+.15,kt.z,7,.7,.06,Er[1].color),(ve===1||ve%4===0)&&P(kt.tree?Rv[0]:Rv[1],1))}ke+=re,ke>7&&T()>0&&!ge.has(Cv)&&P(Cv,2)}se(),Re>.66&&!ge.has(Pv)?P(Pv,3):Re>.9&&!O&&!ge.has(Lv)?P(Lv,1):Ke>le&&(Ye(Ne(GR)),le=24+Math.random()*16),h.update(re,n,tn?bt.addScaledVector(ot,.004):null,z,R,Math.min(1,lt/2.5),t.reducedMotion),de(re,Re),t.hud.objective(X(Re)),t.hud.meter("day","Daylight",1-Re),t.hud.counter("painted","Painted",String(T())),t.hud.counter("acorns","Acorns",String(Q)),DR(t,{brush:U,load:z,prompt:Ti,paintPrompt:tn!==null,device:pe.device}),Re>=1&&Dt()},idle(re){if((_==="play"||_==="hang")&&(_="title",h.group.visible=!1,t.renderer.toneMappingExposure=ho,D>0&&Oe()),_==="rest"){Et(1,R),de(re,1);return}const pe=t.reducedMotion?0:R*.09;n.position.set(3.1+Math.sin(pe)*.35,1.72,2.7),nt.position.copy(n.position),nt.lookAt(-7.4+Math.sin(pe*.7)*.4,1.25,-4),nt.rotateY(Math.PI),n.quaternion.copy(nt.quaternion),de(re,b>0?b/C:.3)},snapshot(){return{score:Ce,progress:ht(_==="hang"||_==="rest"?1:b/C,0,1),health:1,stats:{painted:T(),firs:$e.fir,leafyTrees:$e.leaf,clouds:$e.cloud,mountains:$e.mountain,cabins:$e.cabin,flowers:$e.flower,brush:U,paintsOnBrush:z.count,colorsMixed:me,washes:Se,acornsCarried:Q,acornsFound:ve,squirrelFed:Pe,friends:u.many,metresWalked:Math.round(B),secondsOutside:Math.round(ke)}}}}}const eC={title:"Happy Little Trees",tagline:"Paint a valley with Bob Ross",briefing:"Dab trees, clouds and mountains on your canvas, and they appear outside the big window. There are no mistakes. At sunset your painting goes up on the wall.",theme:{accent:"#f2b84b",ink:"#fbf4e4",surface:"#2a1c12"},actions:{primary:"Paint or use",secondary:"Brush",jump:"Easel"},options:[{id:"season",label:"Season",choices:[{id:"summer",label:"Summer"},{id:"autumn",label:"Fall"},{id:"winter",label:"Winter"}]},{id:"day",label:"Day",choices:[{id:"full",label:"5 min"},{id:"short",label:"3 min"},{id:"long",label:"8 min"}]}],setup:jR},tC=["primary","secondary","jump","dash","use"],Nv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Dv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Lu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},nC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,iC=.16;class rC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Ef);this.stickVector={x:s/a*(l/Ef),y:-o/a*(l/Ef)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of n)Lu[m]&&a.add(Lu[m]);for(const m of this.tapped)Lu[m]&&a.add(Lu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const M=w=>Math.abs(m.axes[w]??0)>iC?m.axes[w]:0,v=M(0),f=M(1),g=M(2),x=M(3);let y=v!==0||f!==0||g!==0||x!==0;i+=v,r-=f,s+=g*2.6*e,o-=x*1.8*e;for(const[w,E]of Object.entries(nC))(d=m.buttons[Number(w)])!=null&&d.pressed&&(a.add(E),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const sC=[],Tf={items:sC},Uv=Tf==null?void 0:Tf.items,V0=(Array.isArray(Uv)?Uv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),oC=new Set(V0.map(t=>t.id)),Fv=V0.some(t=>t.kind==="coin"),Iu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},aC={low:1,medium:1.5,high:2},lC={low:1e6,medium:16e5,high:16e5},vp=new Set,Gn=t=>(t&&vp.size<4e3&&vp.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...vp],writable:!1,configurable:!1});function De(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function uC(t,e){var j;await Py();let n={...Iu},i={},r=0;try{const N=JSON.parse(Ln.loadSaved()||"{}");if(N&&typeof N=="object"){const G=N.settings||{};n={volume:typeof G.volume=="number"?Math.min(1,Math.max(0,G.volume)):Iu.volume,sensitivity:typeof G.sensitivity=="number"?Math.min(3,Math.max(.2,G.sensitivity)):Iu.sensitivity,invertY:G.invertY===!0,quality:["low","medium","high"].includes(G.quality)?G.quality:Iu.quality,reducedMotion:typeof G.reducedMotion=="boolean"?G.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},N.store&&typeof N.store=="object"&&(i=N.store),typeof N.best=="number"&&Number.isFinite(N.best)&&(r=Math.max(0,Math.floor(N.best)))}}catch{}const s=()=>Ln.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=De("canvas",{id:"toki-view",tabindex:0}),c=De("canvas",{id:"toki-hud-canvas"}),h=De("div",{class:"toki-objective"}),d=De("div",{class:"toki-meters"}),p=De("div",{class:"toki-counters"}),m=De("div",{class:"toki-say",role:"status"}),M=De("div",{class:"toki-crosshair",hidden:!0}),v=De("div",{class:"toki-say-room"},[m]),f=De("div",{id:"toki-hud"},[h,d,p,v,M]),g=De("div",{class:"toki-safe"}),x=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),y=De("div",{class:"toki-touch-buttons",hidden:!0}),w=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>je()}),E=De("div",{id:"toki-screen",hidden:!0}),_=De("div",{id:"toki-shell"},[u,c,f,x,y,w,E,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new Hb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=jx,S.toneMapping=nh,S.info.autoReset=!1;let C=1,b=0,R=!1;const O=()=>{const N=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),G=Math.sqrt(lC[n.quality]/N),ie=Math.min(window.devicePixelRatio||1,aC[n.quality],G)*C;Math.abs(ie-S.getPixelRatio())>.01&&S.setPixelRatio(ie)};O();const D=new AudioContext,L=D.createGain(),B=D.createAnalyser();B.fftSize=512,L.gain.value=n.volume,L.connect(B),B.connect(D.destination);const q=new Float32Array(B.fftSize);let U=0;const z=new Map,V=new Map;let Y=0,$=null,fe=!1;const Ce=[],Q=()=>{const N=_.getBoundingClientRect(),G=e.clientWidth||1,ie=e.clientHeight||1,X=lt=>{const Ut=lt.getBoundingClientRect();return Ut.width<1||Ut.height<1?null:Object.freeze({left:Math.floor(Ut.left-N.left),top:Math.floor(Ut.top-N.top),right:Math.ceil(Ut.right-N.left),bottom:Math.ceil(Ut.bottom-N.top)})},de=window.getComputedStyle(g),Oe=lt=>Math.max(0,Math.round(parseFloat(lt)||0)),xe=Object.freeze({top:Oe(de.paddingTop),right:Oe(de.paddingRight),bottom:Oe(de.paddingBottom),left:Oe(de.paddingLeft)}),it=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Et=X(h),Dt=X(d),Qt=X(p),Mn=X(v),Rn=X(y),Ji=X(w);let re=xe.left,pe=xe.top,Re=G-xe.right,Xe=ie-xe.bottom;for(const lt of[Et,Ji,Qt,Dt,Mn])lt&&(lt.top+lt.bottom<ie?pe=Math.max(pe,lt.bottom):Xe=Math.min(Xe,lt.top));return Rn&&Rn.top<Xe&&Rn.bottom>pe&&((Rn.left-re)*(Xe-pe)>=(Re-re)*(Rn.top-pe)?Re=Math.min(Re,Rn.left):Xe=Rn.top),Re=Math.max(re,Re),Xe=Math.max(pe,Xe),Object.freeze({width:G,height:ie,shape:it==="upright"||it==="short"?it:"wide",touch:!w.hidden,inset:xe,objective:Et,meters:Dt,counters:Qt,say:Mn,actions:Rn,pause:Ji,free:Object.freeze({left:re,top:pe,right:Re,bottom:Xe})})},ve={layout(){return $??($=Q())},onLayout(N){typeof N=="function"&&Ce.length<8&&Ce.push(N)},objective(N){h.textContent!==N&&($=null),h.textContent=Gn(N),h.hidden=!N},meter(N,G,ie){let X=z.get(N);if(ie===null){X==null||X.row.remove(),z.delete(N),$=null;return}if(!X){$=null;const de=De("div",{class:"toki-meter-fill"}),Oe=De("div",{class:"toki-meter"},[De("span",{text:Gn(G)}),De("div",{class:"toki-meter-track"},[de])]);d.append(Oe),X={row:Oe,fill:de},z.set(N,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ie))*100)}%`},counter(N,G,ie){let X=V.get(N);if(ie===null){X==null||X.row.remove(),V.delete(N),$=null;return}if(!X){$=null;const de=De("strong"),Oe=De("div",{class:"toki-counter"},[De("span",{text:Gn(G)}),de]);p.append(Oe),X={row:Oe,value:de},V.set(N,X)}X.value.textContent!==ie&&((X.value.textContent||"").length!==ie.length&&($=null),X.value.textContent=Gn(ie))},say(N,G=4){m.textContent=Gn(N),m.hidden=!N,$=null,window.clearTimeout(Y),N&&(Y=window.setTimeout(()=>{m.hidden=!0,$=null},G*1e3))},crosshair(N){M.hidden=!N},canvas:c},Pe=()=>{var N;ve.objective("");for(const G of[...z.keys()])ve.meter(G,"",null);for(const G of[...V.keys()])ve.counter(G,"",null);ve.say(""),ve.crosshair(!1),(N=c.getContext("2d"))==null||N.clearRect(0,0,c.width,c.height)};let me=a?"preview":"title",Se=!1,ke={title:"",reason:"",results:[],newBest:!1};const ft=(N,G)=>typeof N=="string"||typeof N=="number"?String(N).replace(/\s+/g," ").trim().slice(0,G):"",He={renderer:S,audio:{ctx:D,out:L},hud:ve,owns:N=>oC.has(N)&&Ln.owns(N),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(N,G){const ie=document.createElement("canvas");return ie.width=Math.max(1,Math.min(4096,Math.floor(N))),ie.height=Math.max(1,Math.min(4096,Math.floor(G))),ie},end(N){if(me!=="playing")return;me="ended",Se=!!(N!=null&&N.won),Ke.releaseAll(),Te();const G=Math.max(0,Math.floor(ue.snapshot().score||0)),ie=(Array.isArray(N==null?void 0:N.results)?N.results:[]).slice(0,6).map(de=>({label:ft(de==null?void 0:de.label,24),value:ft(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),X=G>r;X&&(r=G,s()),ke={title:ft(N==null?void 0:N.title,40),reason:ft(N==null?void 0:N.reason,160),results:ie,newBest:X},Ln.gameOver(G,Se),ce("ended")},store:{get:N=>i[N],set(N,G){N.length>32||Object.keys(i).length>=16&&!(N in i)||(i[N]=typeof G=="string"?G.slice(0,120):G,s())}}};if(a){const N=(o.get("preview")||"").split(",").filter(Boolean);Ln.setOwnedForPreview(N),f.hidden=!0;const G=new P0;G.background=new be(1645345),G.add(new F1(14673663,2105898,1.1));const ie=new fp(16777215,2.4);ie.position.set(3,5,4),ie.castShadow=!0,G.add(ie);const X=new fp(10467327,1.2);X.position.set(-4,2,-3),G.add(X);const de=new ut(new Ml(1.6,48),new $t({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,G.add(de);const Oe=t.preview?t.preview(He,N):new Pt,xe=new Ms().setFromObject(Oe),it=xe.getSize(new F),Et=xe.getCenter(new F),Dt=1.5/Math.max(it.x,it.y,it.z,.001),Qt=new Pt;Oe.position.sub(Et),Qt.add(Oe),Qt.scale.setScalar(Dt),Qt.position.y=it.y*Dt/2+.02,G.add(Qt);const Mn=new mi(38,1,.1,50);Mn.position.set(2.1,1.5,2.6),Mn.lookAt(0,.7,0);const Rn=()=>{const pe=e.clientWidth||1,Re=e.clientHeight||1;S.setSize(pe,Re,!1),Mn.aspect=pe/Re,Mn.updateProjectionMatrix()};new ResizeObserver(Rn).observe(e),Rn();let Ji=0;const re=pe=>{l||(Qt.rotation.y=pe*6e-4),S.info.reset(),S.render(G,Mn),Ji+=1,Ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ji,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Uu,audioPeak:0,camera:[Mn.position.x,Mn.position.y,Mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ji===3&&Ln.ready(),window.requestAnimationFrame(re)};window.requestAnimationFrame(re);return}const $e=tC.filter(N=>typeof t.actions[N]=="string"),Ke=new rC({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{me==="playing"?je():me==="paused"&&Qe==="pause"&&Je()},onTouch:()=>{ot=!0,Ae()},onStick:N=>{x.hidden=!N,N&&(x.style.left=`${N.x}px`,x.style.top=`${N.y}px`,x.firstElementChild.style.transform=`translate(${N.dx}px, ${N.dy}px)`)}});for(const N of $e){const G=De("button",{type:"button",class:`toki-touch toki-touch-${N}`,text:Gn(t.actions[N])}),ie=X=>de=>{de.preventDefault(),Ke.setTouchAction(N,X)};G.addEventListener("pointerdown",ie(!0));for(const X of["pointerup","pointercancel","pointerleave"])G.addEventListener(X,ie(!1));y.append(G)}let le=!1;const ge=()=>{var N;if(Ke.device==="keyboard")try{const G=u.requestPointerLock();(N=G==null?void 0:G.catch)==null||N.call(G,()=>{})}catch{}},Te=()=>{document.pointerLockElement&&document.exitPointerLock(),le=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?le=!0:le&&me==="playing"&&(le=!1,je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&je()}),u.addEventListener("pointerdown",N=>{window.focus(),me==="playing"&&N.pointerType==="mouse"&&ge()});const ue=t.setup(He),we={};for(const N of t.options||[])we[N.id]=((j=N.choices[0])==null?void 0:j.id)??"";let Ze=0,ze=0;const et=()=>{Pe(),Ke.releaseAll(),ue.start({...we}),Ze=0,ze=0,U=0,me="playing",ce(null),D.resume(),Ln.gameplayStart(),ge(),R=!1,b=0},je=()=>{me==="playing"&&(me="paused",Ke.releaseAll(),Te(),D.suspend(),ce("pause"))},Je=()=>{me==="paused"&&(me="playing",ce(null),D.resume(),ge())},H=()=>{Pe(),me="title",D.resume(),ce("title")};Ln.onPause(()=>je()),Ln.onContinue(()=>{me!=="ended"||Se||!Fv||!ue.resume||(Ke.releaseAll(),ue.resume(),me="playing",ce(null),D.resume())}),window.addEventListener("keydown",N=>{N.code!=="Enter"||N.repeat||Qe!=="title"&&Qe!=="ended"&&Qe!=="pause"||(N.preventDefault(),Qe==="pause"?Je():et())});const bt=N=>{var G;N&&(window.parent===window||(G=navigator.userActivation)!=null&&G.hasBeenActive)&&N.focus({preventScroll:!0})};let Qe=null,ot=!1;function Ae(){const N=ot&&Qe===null;y.hidden===N&&($=null,fe=!0),y.hidden=!N,w.hidden=!N}let nt="title";const Ne=(N,G,ie,X=!1)=>De("button",{id:N,type:"button",class:X?"toki-button toki-primary":"toki-button",text:G,onclick:ie}),Ye=(N,G,ie,X)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:N}),De("div",{class:"toki-segmented",role:"group","aria-label":N},G.map(de=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(ie()===de.id),text:de.label,onclick:()=>{X(de.id),ce(Qe)}})))]),P=(N,G,ie,X,de,Oe)=>{const xe=De("input",{type:"range",min:G,max:ie,step:X,value:de,"aria-label":N,oninput:()=>{Oe(Number(xe.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:N}),xe])},T=(N,G,ie)=>{const X=De("input",{type:"checkbox","aria-label":N,oninput:()=>{ie(X.checked),s()}});return X.checked=G,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:N}),X])},K=()=>V0.length>0&&Ln.hasStore()?Ne("toki-store","Store",()=>Ln.openStore()):null;function ce(N){if(Qe=N,Ae(),E.hidden=N===null,E.dataset.screen=N??"",f.hidden=me!=="playing"&&me!=="paused",$=null,N===null){E.replaceChildren(),bt(u);return}let G;if(N==="title")G=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Gn(t.title)}),De("p",{class:"toki-tagline",text:Gn(t.tagline)}),De("p",{class:"toki-briefing",text:Gn(t.briefing)}),...(t.options||[]).map(ie=>Ye(Gn(ie.label),ie.choices.map(X=>({id:X.id,label:Gn(X.label)})),()=>we[ie.id],X=>{we[ie.id]=X})),De("div",{class:"toki-row"},[Ne("toki-play","Play",et,!0),K(),Ne("toki-settings","Settings",()=>{nt="title",ce("settings")}),Ne("toki-controls","Controls",()=>{nt="title",ce("controls")})])]);else if(N==="pause")G=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Ne("toki-resume","Resume",Je,!0),K(),Ne("toki-settings","Settings",()=>{nt="pause",ce("settings")}),Ne("toki-controls","Controls",()=>{nt="pause",ce("controls")}),Ne("toki-restart","Restart",et),Ne("toki-title","Quit to title",H)])]);else if(N==="ended"){const ie=Math.max(0,Math.floor(ue.snapshot().score||0)),X=de=>de.toLocaleString("en-US");G=De("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),De("h2",{text:Gn(ke.title)||(Se?"You made it":"Not this time")}),ke.reason?De("p",{class:"toki-briefing",text:Gn(ke.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:X(ie)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:ke.newBest?"New best":"Best"}),De("strong",{text:X(Math.max(r,ie))})])]),ke.results.length?De("dl",{class:"toki-results"},ke.results.flatMap(de=>[De("dt",{text:Gn(de.label)}),De("dd",{text:Gn(de.value)})])):null,De("div",{class:"toki-row"},[Ne("toki-again","Play again",et,!0),!Se&&Fv&&ue.resume&&Ln.hasContinue()?Ne("toki-continue","Continue",()=>Ln.offerContinue()):null,K(),Ne("toki-title","Title",H)])])}else if(N==="settings")G=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,ie=>{n.volume=ie,L.gain.value=ie}),P("Look sensitivity",.2,3,.1,n.sensitivity,ie=>{n.sensitivity=ie}),T("Invert look up and down",n.invertY,ie=>{n.invertY=ie}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ie=>{n.quality=ie,S.shadowMap.enabled=ie!=="low",C=1,R=!1,b=0,O(),s()}),T("Reduce motion",n.reducedMotion,ie=>{n.reducedMotion=ie}),De("div",{class:"toki-row"},[Ne("toki-back","Back",()=>ce(nt),!0)])]);else{const ie=[["Move",Nv[0][1],"Left stick"],["Look",Nv[1][1],"Right stick"],...$e.map(X=>[t.actions[X],Dv[X].keyboard,Dv[X].controller]),["Pause","Esc or P","Start"]];G=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},ie.map(([X,de,Oe])=>De("tr",{},[De("th",{text:X}),De("td",{text:de}),De("td",{text:Oe})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Ne("toki-back","Back",()=>ce(nt),!0)])])}E.replaceChildren(G),E.scrollTop=0,bt(G.querySelector(".toki-primary"))}const ae=()=>{var ie;const N=e.clientWidth||1,G=e.clientHeight||1;O(),S.setSize(N,G,!1),ue.camera.aspect=N/G,ue.camera.updateProjectionMatrix(),c.width=N,c.height=G,$=null,fe=!0,(ie=ue.resize)==null||ie.call(ue,N,G)};new ResizeObserver(ae).observe(e),ae();const ye=new F,Me=new F;let se=Uu;const oe=()=>{const N=ue.scene,G={...Uu,environment:N.environment!==null,fog:N.fog!==null,post:typeof ue.render=="function"};return N.traverseVisible(ie=>{if(ie instanceof oh){G.lights+=1,ie.castShadow&&(G.shadowLights+=1);return}if(!(ie instanceof ut))return;G.meshes+=1,ie.castShadow&&(G.casters+=1);const X=Array.isArray(ie.material)?ie.material[0]:ie.material;X&&(X instanceof $t?(G.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(G.textured+=1),(X.bumpMap||X.normalMap)&&(G.relief+=1),(G.environment||X.envMap)&&(G.reflecting+=1)):X instanceof BE||X instanceof zE||X instanceof Hg?(G.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(G.textured+=1),(X.bumpMap||X.normalMap)&&(G.relief+=1),!(X instanceof Hg)&&X.envMap&&(G.reflecting+=1)):X instanceof na?G.unlit+=1:G.custom+=1)}),G},_e=[];let k=performance.now(),ne=0,I=0;const Z=N=>{var Et;const G=(N-k)/1e3;k=N;const ie=Math.min(Math.max(G,0),1/20);if(I+=1,fe){fe=!1;const Dt=ve.layout();for(const Qt of Ce)Qt(Dt)}me==="playing"?(Ke.beginFrame(ie),ue.update(ie,Ke),Ze+=1,ze+=ie):(me==="title"||me==="ended")&&((Et=ue.idle)==null||Et.call(ue,ie)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const X=G>.25;me!=="paused"&&!X&&(_e.push(G),_e.length>90&&_e.shift());const de=_e.reduce((Dt,Qt)=>Dt+Qt,0)/Math.max(1,_e.length),Oe=de>0?1/de:0;if(I%6===0&&D.state==="running"){B.getFloatTimeDomainData(q);let Dt=0;for(let Qt=0;Qt<q.length;Qt+=1)Dt+=q[Qt]*q[Qt];U=Math.max(U,Math.sqrt(Dt/q.length))}if(X)ne=0;else if(me!=="paused"&&_e.length>=45&&!R){if(b>0)Oe<b*1.1&&(R=!0,C=1,O(),_e.length=0),b=0,ne=0;else if(ne=Oe<50?ne+G:0,ne>1.5&&C>.5){const Dt=C===1;Dt&&(b=Oe),C=Math.max(.5,C*(Dt?.7:.85)),O(),ne=0,_e.length=0}}(I===2||I%60===0)&&(se=oe());const xe=ue.snapshot();ue.camera.getWorldPosition(Me),ue.camera.getWorldDirection(ye);const it={phase:me,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:Ze,runSeconds:ze,fps:Oe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:se,audioPeak:U,camera:[Me.x,Me.y,Me.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:Ke.device};Ln.report(it),I===2&&Ln.ready(),window.requestAnimationFrame(Z)};ce("title"),window.requestAnimationFrame(Z)}function cC(){const t=La.useRef(null),e=La.useRef(!1);return La.useEffect(()=>{e.current||!t.current||(e.current=!0,uC(eC,t.current))},[]),$v.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Qx(document.getElementById("root")).render($v.jsx(cC,{}));
