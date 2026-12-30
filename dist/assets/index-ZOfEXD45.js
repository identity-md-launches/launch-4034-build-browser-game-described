(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var V1={exports:{}},ph={},W1={exports:{}},Rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gl=Symbol.for("react.element"),pM=Symbol.for("react.portal"),mM=Symbol.for("react.fragment"),gM=Symbol.for("react.strict_mode"),vM=Symbol.for("react.profiler"),_M=Symbol.for("react.provider"),xM=Symbol.for("react.context"),yM=Symbol.for("react.forward_ref"),MM=Symbol.for("react.suspense"),SM=Symbol.for("react.memo"),wM=Symbol.for("react.lazy"),Um=Symbol.iterator;function EM(n){return n===null||typeof n!="object"?null:(n=Um&&n[Um]||n["@@iterator"],typeof n=="function"?n:null)}var X1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y1=Object.assign,q1={};function ua(n,e,t){this.props=n,this.context=e,this.refs=q1,this.updater=t||X1}ua.prototype.isReactComponent={};ua.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ua.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function $1(){}$1.prototype=ua.prototype;function i0(n,e,t){this.props=n,this.context=e,this.refs=q1,this.updater=t||X1}var r0=i0.prototype=new $1;r0.constructor=i0;Y1(r0,ua.prototype);r0.isPureReactComponent=!0;var Fm=Array.isArray,K1=Object.prototype.hasOwnProperty,s0={current:null},Z1={key:!0,ref:!0,__self:!0,__source:!0};function J1(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)K1.call(e,i)&&!Z1.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Gl,type:n,key:s,ref:o,props:r,_owner:s0.current}}function TM(n,e){return{$$typeof:Gl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function o0(n){return typeof n=="object"&&n!==null&&n.$$typeof===Gl}function bM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Om=/\/+/g;function Gh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?bM(""+n.key):e.toString(36)}function rc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Gl:case pM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Gh(o,0):i,Fm(r)?(t="",n!=null&&(t=n.replace(Om,"$&/")+"/"),rc(r,e,t,"",function(u){return u})):r!=null&&(o0(r)&&(r=TM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Om,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Fm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Gh(s,a);o+=rc(s,e,t,l,r)}else if(l=EM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Gh(s,a++),o+=rc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function tu(n,e,t){if(n==null)return n;var i=[],r=0;return rc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function AM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var oi={current:null},sc={transition:null},RM={ReactCurrentDispatcher:oi,ReactCurrentBatchConfig:sc,ReactCurrentOwner:s0};function Q1(){throw Error("act(...) is not supported in production builds of React.")}Rt.Children={map:tu,forEach:function(n,e,t){tu(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return tu(n,function(){e++}),e},toArray:function(n){return tu(n,function(e){return e})||[]},only:function(n){if(!o0(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Rt.Component=ua;Rt.Fragment=mM;Rt.Profiler=vM;Rt.PureComponent=i0;Rt.StrictMode=gM;Rt.Suspense=MM;Rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RM;Rt.act=Q1;Rt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Y1({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=s0.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)K1.call(e,l)&&!Z1.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Gl,type:n.type,key:r,ref:s,props:i,_owner:o}};Rt.createContext=function(n){return n={$$typeof:xM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:_M,_context:n},n.Consumer=n};Rt.createElement=J1;Rt.createFactory=function(n){var e=J1.bind(null,n);return e.type=n,e};Rt.createRef=function(){return{current:null}};Rt.forwardRef=function(n){return{$$typeof:yM,render:n}};Rt.isValidElement=o0;Rt.lazy=function(n){return{$$typeof:wM,_payload:{_status:-1,_result:n},_init:AM}};Rt.memo=function(n,e){return{$$typeof:SM,type:n,compare:e===void 0?null:e}};Rt.startTransition=function(n){var e=sc.transition;sc.transition={};try{n()}finally{sc.transition=e}};Rt.unstable_act=Q1;Rt.useCallback=function(n,e){return oi.current.useCallback(n,e)};Rt.useContext=function(n){return oi.current.useContext(n)};Rt.useDebugValue=function(){};Rt.useDeferredValue=function(n){return oi.current.useDeferredValue(n)};Rt.useEffect=function(n,e){return oi.current.useEffect(n,e)};Rt.useId=function(){return oi.current.useId()};Rt.useImperativeHandle=function(n,e,t){return oi.current.useImperativeHandle(n,e,t)};Rt.useInsertionEffect=function(n,e){return oi.current.useInsertionEffect(n,e)};Rt.useLayoutEffect=function(n,e){return oi.current.useLayoutEffect(n,e)};Rt.useMemo=function(n,e){return oi.current.useMemo(n,e)};Rt.useReducer=function(n,e,t){return oi.current.useReducer(n,e,t)};Rt.useRef=function(n){return oi.current.useRef(n)};Rt.useState=function(n){return oi.current.useState(n)};Rt.useSyncExternalStore=function(n,e,t){return oi.current.useSyncExternalStore(n,e,t)};Rt.useTransition=function(){return oi.current.useTransition()};Rt.version="18.3.1";W1.exports=Rt;var Wa=W1.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var CM=Wa,PM=Symbol.for("react.element"),LM=Symbol.for("react.fragment"),IM=Object.prototype.hasOwnProperty,NM=CM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,DM={key:!0,ref:!0,__self:!0,__source:!0};function j1(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)IM.call(e,i)&&!DM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:PM,type:n,key:s,ref:o,props:r,_owner:NM.current}}ph.Fragment=LM;ph.jsx=j1;ph.jsxs=j1;V1.exports=ph;var e_=V1.exports;const oc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},UM="arcade-sdk",FM="arcade-host",t_=2,ad=/^[a-z][a-z0-9-]{1,23}$/,n_=4096;let ac={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:oc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},km=!1,ld=new Set,ud="",cd=null,Xa=!1,hd=null,Da=!1,lc="",Ua=null;function Ls(n){window.parent!==window&&window.parent.postMessage({ns:UM,v:t_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==FM||e.v!==t_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(ld=new Set(e.owned.filter(t=>typeof t=="string"&&ad.test(t))),typeof e.saved=="string"&&e.saved.length<=n_&&(ud=e.saved),Da=e.store===!0,lc=typeof e.coin=="string"&&ad.test(e.coin)?e.coin:"",Ua==null||Ua(),Ua=null):e.type==="continue"&&Xa&&cd?(Xa=!1,cd()):e.type==="pause"&&hd&&hd())});function OM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ua=()=>{window.clearTimeout(t),e()},Ls({type:"hello"})})}const Bn={ready(){km||(km=!0,Ls({type:"ready"}))},gameplayStart(){Xa=!1,Ls({type:"gameplayStart"})},gameOver(n,e){Xa=!e,Ls({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){ac=n},owns(n){return ld.has(n)},setOwnedForPreview(n){ld=new Set(n.filter(e=>ad.test(e)))},onContinue(n){cd=n},onPause(n){hd=n},hasStore(){return Da},hasContinue(){return Da&&lc!==""},openStore(){Da&&Ls({type:"store"})},offerContinue(){Da&&lc&&Xa&&Ls({type:"store",item:lc})},loadSaved(){return ud},save(n){n.length>n_||(ud=n,Ls({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ac,stats:{...ac.stats},camera:[...ac.camera]}),writable:!1,configurable:!1});var i_={exports:{}},bi={},r_={exports:{}},s_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(N,k){var q=N.length;N.push(k);e:for(;0<q;){var $=q-1>>>1,ee=N[$];if(0<r(ee,k))N[$]=k,N[q]=ee,q=$;else break e}}function t(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var k=N[0],q=N.pop();if(q!==k){N[0]=q;e:for(var $=0,ee=N.length,De=ee>>>1;$<De;){var j=2*($+1)-1,Me=N[j],Oe=j+1,ge=N[Oe];if(0>r(Me,q))Oe<ee&&0>r(ge,Me)?(N[$]=ge,N[Oe]=q,$=Oe):(N[$]=Me,N[j]=q,$=j);else if(Oe<ee&&0>r(ge,q))N[$]=ge,N[Oe]=q,$=Oe;else break e}}return k}function r(N,k){var q=N.sortIndex-k.sortIndex;return q!==0?q:N.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(N){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=N)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function y(N){if(x=!1,M(N),!m)if(t(l)!==null)m=!0,Y(E);else{var k=t(u);k!==null&&H(y,k.startTime-N)}}function E(N,k){m=!1,x&&(x=!1,d(w),w=-1),p=!0;var q=f;try{for(M(k),h=t(l);h!==null&&(!(h.expirationTime>k)||N&&!R());){var $=h.callback;if(typeof $=="function"){h.callback=null,f=h.priorityLevel;var ee=$(h.expirationTime<=k);k=n.unstable_now(),typeof ee=="function"?h.callback=ee:h===t(l)&&i(l),M(k)}else i(l);h=t(l)}if(h!==null)var De=!0;else{var j=t(u);j!==null&&H(y,j.startTime-k),De=!1}return De}finally{h=null,f=q,p=!1}}var S=!1,_=null,w=-1,P=5,A=-1;function R(){return!(n.unstable_now()-A<P)}function D(){if(_!==null){var N=n.unstable_now();A=N;var k=!0;try{k=_(!0,N)}finally{k?G():(S=!1,_=null)}}else S=!1}var G;if(typeof v=="function")G=function(){v(D)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,F=C.port2;C.port1.onmessage=D,G=function(){F.postMessage(null)}}else G=function(){g(D,0)};function Y(N){_=N,S||(S=!0,G())}function H(N,k){w=g(function(){N(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(N){N.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,Y(E))},n.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<N?Math.floor(1e3/N):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(N){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var q=f;f=k;try{return N()}finally{f=q}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(N,k){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var q=f;f=N;try{return k()}finally{f=q}},n.unstable_scheduleCallback=function(N,k,q){var $=n.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?$+q:$):q=$,N){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=q+ee,N={id:c++,callback:k,priorityLevel:N,startTime:q,expirationTime:ee,sortIndex:-1},q>$?(N.sortIndex=q,e(u,N),t(l)===null&&N===t(u)&&(x?(d(w),w=-1):x=!0,H(y,q-$))):(N.sortIndex=ee,e(l,N),m||p||(m=!0,Y(E))),N},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(N){var k=f;return function(){var q=f;f=k;try{return N.apply(this,arguments)}finally{f=q}}}})(s_);r_.exports=s_;var kM=r_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zM=Wa,Ti=kM;function Le(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var o_=new Set,ul={};function Js(n,e){$o(n,e),$o(n+"Capture",e)}function $o(n,e){for(ul[n]=e,n=0;n<e.length;n++)o_.add(e[n])}var Ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fd=Object.prototype.hasOwnProperty,BM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,zm={},Bm={};function HM(n){return fd.call(Bm,n)?!0:fd.call(zm,n)?!1:BM.test(n)?Bm[n]=!0:(zm[n]=!0,!1)}function GM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function VM(n,e,t,i){if(e===null||typeof e>"u"||GM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ai(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var kn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){kn[n]=new ai(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];kn[e]=new ai(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){kn[n]=new ai(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){kn[n]=new ai(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){kn[n]=new ai(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){kn[n]=new ai(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){kn[n]=new ai(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){kn[n]=new ai(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){kn[n]=new ai(n,5,!1,n.toLowerCase(),null,!1,!1)});var a0=/[\-:]([a-z])/g;function l0(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(a0,l0);kn[e]=new ai(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(a0,l0);kn[e]=new ai(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(a0,l0);kn[e]=new ai(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){kn[n]=new ai(n,1,!1,n.toLowerCase(),null,!1,!1)});kn.xlinkHref=new ai("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){kn[n]=new ai(n,1,!1,n.toLowerCase(),null,!0,!0)});function u0(n,e,t,i){var r=kn.hasOwnProperty(e)?kn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(VM(e,t,r,i)&&(t=null),i||r===null?HM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Br=zM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nu=Symbol.for("react.element"),wo=Symbol.for("react.portal"),Eo=Symbol.for("react.fragment"),c0=Symbol.for("react.strict_mode"),dd=Symbol.for("react.profiler"),a_=Symbol.for("react.provider"),l_=Symbol.for("react.context"),h0=Symbol.for("react.forward_ref"),pd=Symbol.for("react.suspense"),md=Symbol.for("react.suspense_list"),f0=Symbol.for("react.memo"),Jr=Symbol.for("react.lazy"),u_=Symbol.for("react.offscreen"),Hm=Symbol.iterator;function pa(n){return n===null||typeof n!="object"?null:(n=Hm&&n[Hm]||n["@@iterator"],typeof n=="function"?n:null)}var an=Object.assign,Vh;function Fa(n){if(Vh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Vh=e&&e[1]||""}return`
`+Vh+n}var Wh=!1;function Xh(n,e){if(!n||Wh)return"";Wh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Wh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Fa(n):""}function WM(n){switch(n.tag){case 5:return Fa(n.type);case 16:return Fa("Lazy");case 13:return Fa("Suspense");case 19:return Fa("SuspenseList");case 0:case 2:case 15:return n=Xh(n.type,!1),n;case 11:return n=Xh(n.type.render,!1),n;case 1:return n=Xh(n.type,!0),n;default:return""}}function gd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Eo:return"Fragment";case wo:return"Portal";case dd:return"Profiler";case c0:return"StrictMode";case pd:return"Suspense";case md:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case l_:return(n.displayName||"Context")+".Consumer";case a_:return(n._context.displayName||"Context")+".Provider";case h0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case f0:return e=n.displayName||null,e!==null?e:gd(n.type)||"Memo";case Jr:e=n._payload,n=n._init;try{return gd(n(e))}catch{}}return null}function XM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gd(e);case 8:return e===c0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function xs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function c_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function YM(n){var e=c_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function iu(n){n._valueTracker||(n._valueTracker=YM(n))}function h_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=c_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Cc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vd(n,e){var t=e.checked;return an({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Gm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=xs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function f_(n,e){e=e.checked,e!=null&&u0(n,"checked",e,!1)}function _d(n,e){f_(n,e);var t=xs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?xd(n,e.type,t):e.hasOwnProperty("defaultValue")&&xd(n,e.type,xs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Vm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function xd(n,e,t){(e!=="number"||Cc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Oa=Array.isArray;function Oo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+xs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function yd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Le(91));return an({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Wm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Le(92));if(Oa(t)){if(1<t.length)throw Error(Le(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:xs(t)}}function d_(n,e){var t=xs(e.value),i=xs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Xm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function p_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Md(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?p_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ru,m_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(ru=ru||document.createElement("div"),ru.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ru.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function cl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ya={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qM=["Webkit","ms","Moz","O"];Object.keys(Ya).forEach(function(n){qM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ya[e]=Ya[n]})});function g_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ya.hasOwnProperty(n)&&Ya[n]?(""+e).trim():e+"px"}function v_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=g_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var $M=an({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sd(n,e){if(e){if($M[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Le(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Le(62))}}function wd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ed=null;function d0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Td=null,ko=null,zo=null;function Ym(n){if(n=Xl(n)){if(typeof Td!="function")throw Error(Le(280));var e=n.stateNode;e&&(e=xh(e),Td(n.stateNode,n.type,e))}}function __(n){ko?zo?zo.push(n):zo=[n]:ko=n}function x_(){if(ko){var n=ko,e=zo;if(zo=ko=null,Ym(n),e)for(n=0;n<e.length;n++)Ym(e[n])}}function y_(n,e){return n(e)}function M_(){}var Yh=!1;function S_(n,e,t){if(Yh)return n(e,t);Yh=!0;try{return y_(n,e,t)}finally{Yh=!1,(ko!==null||zo!==null)&&(M_(),x_())}}function hl(n,e){var t=n.stateNode;if(t===null)return null;var i=xh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Le(231,e,typeof t));return t}var bd=!1;if(Ur)try{var ma={};Object.defineProperty(ma,"passive",{get:function(){bd=!0}}),window.addEventListener("test",ma,ma),window.removeEventListener("test",ma,ma)}catch{bd=!1}function KM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var qa=!1,Pc=null,Lc=!1,Ad=null,ZM={onError:function(n){qa=!0,Pc=n}};function JM(n,e,t,i,r,s,o,a,l){qa=!1,Pc=null,KM.apply(ZM,arguments)}function QM(n,e,t,i,r,s,o,a,l){if(JM.apply(this,arguments),qa){if(qa){var u=Pc;qa=!1,Pc=null}else throw Error(Le(198));Lc||(Lc=!0,Ad=u)}}function Qs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function w_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function qm(n){if(Qs(n)!==n)throw Error(Le(188))}function jM(n){var e=n.alternate;if(!e){if(e=Qs(n),e===null)throw Error(Le(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return qm(r),n;if(s===i)return qm(r),e;s=s.sibling}throw Error(Le(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Le(189))}}if(t.alternate!==i)throw Error(Le(190))}if(t.tag!==3)throw Error(Le(188));return t.stateNode.current===t?n:e}function E_(n){return n=jM(n),n!==null?T_(n):null}function T_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=T_(n);if(e!==null)return e;n=n.sibling}return null}var b_=Ti.unstable_scheduleCallback,$m=Ti.unstable_cancelCallback,eS=Ti.unstable_shouldYield,tS=Ti.unstable_requestPaint,cn=Ti.unstable_now,nS=Ti.unstable_getCurrentPriorityLevel,p0=Ti.unstable_ImmediatePriority,A_=Ti.unstable_UserBlockingPriority,Ic=Ti.unstable_NormalPriority,iS=Ti.unstable_LowPriority,R_=Ti.unstable_IdlePriority,mh=null,ur=null;function rS(n){if(ur&&typeof ur.onCommitFiberRoot=="function")try{ur.onCommitFiberRoot(mh,n,void 0,(n.current.flags&128)===128)}catch{}}var Ki=Math.clz32?Math.clz32:aS,sS=Math.log,oS=Math.LN2;function aS(n){return n>>>=0,n===0?32:31-(sS(n)/oS|0)|0}var su=64,ou=4194304;function ka(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Nc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ka(a):(s&=o,s!==0&&(i=ka(s)))}else o=t&~r,o!==0?i=ka(o):s!==0&&(i=ka(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ki(e),r=1<<t,i|=n[t],e&=~r;return i}function lS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ki(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=lS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Rd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function C_(){var n=su;return su<<=1,!(su&4194240)&&(su=64),n}function qh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Vl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ki(e),n[e]=t}function cS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ki(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function m0(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ki(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var zt=0;function P_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var L_,g0,I_,N_,D_,Cd=!1,au=[],cs=null,hs=null,fs=null,fl=new Map,dl=new Map,ns=[],hS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Km(n,e){switch(n){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":hs=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":fl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(e.pointerId)}}function ga(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Xl(e),e!==null&&g0(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function fS(n,e,t,i,r){switch(e){case"focusin":return cs=ga(cs,n,e,t,i,r),!0;case"dragenter":return hs=ga(hs,n,e,t,i,r),!0;case"mouseover":return fs=ga(fs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return fl.set(s,ga(fl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,dl.set(s,ga(dl.get(s)||null,n,e,t,i,r)),!0}return!1}function U_(n){var e=Ds(n.target);if(e!==null){var t=Qs(e);if(t!==null){if(e=t.tag,e===13){if(e=w_(t),e!==null){n.blockedOn=e,D_(n.priority,function(){I_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function uc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Pd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ed=i,t.target.dispatchEvent(i),Ed=null}else return e=Xl(t),e!==null&&g0(e),n.blockedOn=t,!1;e.shift()}return!0}function Zm(n,e,t){uc(n)&&t.delete(e)}function dS(){Cd=!1,cs!==null&&uc(cs)&&(cs=null),hs!==null&&uc(hs)&&(hs=null),fs!==null&&uc(fs)&&(fs=null),fl.forEach(Zm),dl.forEach(Zm)}function va(n,e){n.blockedOn===e&&(n.blockedOn=null,Cd||(Cd=!0,Ti.unstable_scheduleCallback(Ti.unstable_NormalPriority,dS)))}function pl(n){function e(r){return va(r,n)}if(0<au.length){va(au[0],n);for(var t=1;t<au.length;t++){var i=au[t];i.blockedOn===n&&(i.blockedOn=null)}}for(cs!==null&&va(cs,n),hs!==null&&va(hs,n),fs!==null&&va(fs,n),fl.forEach(e),dl.forEach(e),t=0;t<ns.length;t++)i=ns[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<ns.length&&(t=ns[0],t.blockedOn===null);)U_(t),t.blockedOn===null&&ns.shift()}var Bo=Br.ReactCurrentBatchConfig,Dc=!0;function pS(n,e,t,i){var r=zt,s=Bo.transition;Bo.transition=null;try{zt=1,v0(n,e,t,i)}finally{zt=r,Bo.transition=s}}function mS(n,e,t,i){var r=zt,s=Bo.transition;Bo.transition=null;try{zt=4,v0(n,e,t,i)}finally{zt=r,Bo.transition=s}}function v0(n,e,t,i){if(Dc){var r=Pd(n,e,t,i);if(r===null)rf(n,e,i,Uc,t),Km(n,i);else if(fS(r,n,e,t,i))i.stopPropagation();else if(Km(n,i),e&4&&-1<hS.indexOf(n)){for(;r!==null;){var s=Xl(r);if(s!==null&&L_(s),s=Pd(n,e,t,i),s===null&&rf(n,e,i,Uc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else rf(n,e,i,null,t)}}var Uc=null;function Pd(n,e,t,i){if(Uc=null,n=d0(i),n=Ds(n),n!==null)if(e=Qs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=w_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Uc=n,null}function F_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(nS()){case p0:return 1;case A_:return 4;case Ic:case iS:return 16;case R_:return 536870912;default:return 16}default:return 16}}var ss=null,_0=null,cc=null;function O_(){if(cc)return cc;var n,e=_0,t=e.length,i,r="value"in ss?ss.value:ss.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return cc=r.slice(n,1<i?1-i:void 0)}function hc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function lu(){return!0}function Jm(){return!1}function Ai(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?lu:Jm,this.isPropagationStopped=Jm,this}return an(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=lu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=lu)},persist:function(){},isPersistent:lu}),e}var ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},x0=Ai(ca),Wl=an({},ca,{view:0,detail:0}),gS=Ai(Wl),$h,Kh,_a,gh=an({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:y0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==_a&&(_a&&n.type==="mousemove"?($h=n.screenX-_a.screenX,Kh=n.screenY-_a.screenY):Kh=$h=0,_a=n),$h)},movementY:function(n){return"movementY"in n?n.movementY:Kh}}),Qm=Ai(gh),vS=an({},gh,{dataTransfer:0}),_S=Ai(vS),xS=an({},Wl,{relatedTarget:0}),Zh=Ai(xS),yS=an({},ca,{animationName:0,elapsedTime:0,pseudoElement:0}),MS=Ai(yS),SS=an({},ca,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),wS=Ai(SS),ES=an({},ca,{data:0}),jm=Ai(ES),TS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function RS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=AS[n])?!!e[n]:!1}function y0(){return RS}var CS=an({},Wl,{key:function(n){if(n.key){var e=TS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=hc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?bS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:y0,charCode:function(n){return n.type==="keypress"?hc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?hc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),PS=Ai(CS),LS=an({},gh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),eg=Ai(LS),IS=an({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:y0}),NS=Ai(IS),DS=an({},ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),US=Ai(DS),FS=an({},gh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),OS=Ai(FS),kS=[9,13,27,32],M0=Ur&&"CompositionEvent"in window,$a=null;Ur&&"documentMode"in document&&($a=document.documentMode);var zS=Ur&&"TextEvent"in window&&!$a,k_=Ur&&(!M0||$a&&8<$a&&11>=$a),tg=" ",ng=!1;function z_(n,e){switch(n){case"keyup":return kS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var To=!1;function BS(n,e){switch(n){case"compositionend":return B_(e);case"keypress":return e.which!==32?null:(ng=!0,tg);case"textInput":return n=e.data,n===tg&&ng?null:n;default:return null}}function HS(n,e){if(To)return n==="compositionend"||!M0&&z_(n,e)?(n=O_(),cc=_0=ss=null,To=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return k_&&e.locale!=="ko"?null:e.data;default:return null}}var GS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ig(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!GS[n.type]:e==="textarea"}function H_(n,e,t,i){__(i),e=Fc(e,"onChange"),0<e.length&&(t=new x0("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ka=null,ml=null;function VS(n){Q_(n,0)}function vh(n){var e=Ro(n);if(h_(e))return n}function WS(n,e){if(n==="change")return e}var G_=!1;if(Ur){var Jh;if(Ur){var Qh="oninput"in document;if(!Qh){var rg=document.createElement("div");rg.setAttribute("oninput","return;"),Qh=typeof rg.oninput=="function"}Jh=Qh}else Jh=!1;G_=Jh&&(!document.documentMode||9<document.documentMode)}function sg(){Ka&&(Ka.detachEvent("onpropertychange",V_),ml=Ka=null)}function V_(n){if(n.propertyName==="value"&&vh(ml)){var e=[];H_(e,ml,n,d0(n)),S_(VS,e)}}function XS(n,e,t){n==="focusin"?(sg(),Ka=e,ml=t,Ka.attachEvent("onpropertychange",V_)):n==="focusout"&&sg()}function YS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return vh(ml)}function qS(n,e){if(n==="click")return vh(e)}function $S(n,e){if(n==="input"||n==="change")return vh(e)}function KS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ji=typeof Object.is=="function"?Object.is:KS;function gl(n,e){if(Ji(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!fd.call(e,r)||!Ji(n[r],e[r]))return!1}return!0}function og(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ag(n,e){var t=og(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=og(t)}}function W_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?W_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function X_(){for(var n=window,e=Cc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Cc(n.document)}return e}function S0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function ZS(n){var e=X_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&W_(t.ownerDocument.documentElement,t)){if(i!==null&&S0(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=ag(t,s);var o=ag(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var JS=Ur&&"documentMode"in document&&11>=document.documentMode,bo=null,Ld=null,Za=null,Id=!1;function lg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Id||bo==null||bo!==Cc(i)||(i=bo,"selectionStart"in i&&S0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Za&&gl(Za,i)||(Za=i,i=Fc(Ld,"onSelect"),0<i.length&&(e=new x0("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=bo)))}function uu(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ao={animationend:uu("Animation","AnimationEnd"),animationiteration:uu("Animation","AnimationIteration"),animationstart:uu("Animation","AnimationStart"),transitionend:uu("Transition","TransitionEnd")},jh={},Y_={};Ur&&(Y_=document.createElement("div").style,"AnimationEvent"in window||(delete Ao.animationend.animation,delete Ao.animationiteration.animation,delete Ao.animationstart.animation),"TransitionEvent"in window||delete Ao.transitionend.transition);function _h(n){if(jh[n])return jh[n];if(!Ao[n])return n;var e=Ao[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Y_)return jh[n]=e[t];return n}var q_=_h("animationend"),$_=_h("animationiteration"),K_=_h("animationstart"),Z_=_h("transitionend"),J_=new Map,ug="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ss(n,e){J_.set(n,e),Js(e,[n])}for(var ef=0;ef<ug.length;ef++){var tf=ug[ef],QS=tf.toLowerCase(),jS=tf[0].toUpperCase()+tf.slice(1);Ss(QS,"on"+jS)}Ss(q_,"onAnimationEnd");Ss($_,"onAnimationIteration");Ss(K_,"onAnimationStart");Ss("dblclick","onDoubleClick");Ss("focusin","onFocus");Ss("focusout","onBlur");Ss(Z_,"onTransitionEnd");$o("onMouseEnter",["mouseout","mouseover"]);$o("onMouseLeave",["mouseout","mouseover"]);$o("onPointerEnter",["pointerout","pointerover"]);$o("onPointerLeave",["pointerout","pointerover"]);Js("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Js("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Js("onBeforeInput",["compositionend","keypress","textInput","paste"]);Js("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Js("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Js("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var za="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ew=new Set("cancel close invalid load scroll toggle".split(" ").concat(za));function cg(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,QM(i,e,void 0,n),n.currentTarget=null}function Q_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;cg(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;cg(r,a,u),s=l}}}if(Lc)throw n=Ad,Lc=!1,Ad=null,n}function Wt(n,e){var t=e[Od];t===void 0&&(t=e[Od]=new Set);var i=n+"__bubble";t.has(i)||(j_(e,n,2,!1),t.add(i))}function nf(n,e,t){var i=0;e&&(i|=4),j_(t,n,i,e)}var cu="_reactListening"+Math.random().toString(36).slice(2);function vl(n){if(!n[cu]){n[cu]=!0,o_.forEach(function(t){t!=="selectionchange"&&(ew.has(t)||nf(t,!1,n),nf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[cu]||(e[cu]=!0,nf("selectionchange",!1,e))}}function j_(n,e,t,i){switch(F_(e)){case 1:var r=pS;break;case 4:r=mS;break;default:r=v0}t=r.bind(null,e,t,n),r=void 0,!bd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function rf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ds(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}S_(function(){var u=s,c=d0(t),h=[];e:{var f=J_.get(n);if(f!==void 0){var p=x0,m=n;switch(n){case"keypress":if(hc(t)===0)break e;case"keydown":case"keyup":p=PS;break;case"focusin":m="focus",p=Zh;break;case"focusout":m="blur",p=Zh;break;case"beforeblur":case"afterblur":p=Zh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=_S;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=NS;break;case q_:case $_:case K_:p=MS;break;case Z_:p=US;break;case"scroll":p=gS;break;case"wheel":p=OS;break;case"copy":case"cut":case"paste":p=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=eg}var x=(e&4)!==0,g=!x&&n==="scroll",d=x?f!==null?f+"Capture":null:f;x=[];for(var v=u,M;v!==null;){M=v;var y=M.stateNode;if(M.tag===5&&y!==null&&(M=y,d!==null&&(y=hl(v,d),y!=null&&x.push(_l(v,y,M)))),g)break;v=v.return}0<x.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Ed&&(m=t.relatedTarget||t.fromElement)&&(Ds(m)||m[Fr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Ds(m):null,m!==null&&(g=Qs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(x=Qm,y="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=eg,y="onPointerLeave",d="onPointerEnter",v="pointer"),g=p==null?f:Ro(p),M=m==null?f:Ro(m),f=new x(y,v+"leave",p,t,c),f.target=g,f.relatedTarget=M,y=null,Ds(c)===u&&(x=new x(d,v+"enter",m,t,c),x.target=M,x.relatedTarget=g,y=x),g=y,p&&m)t:{for(x=p,d=m,v=0,M=x;M;M=no(M))v++;for(M=0,y=d;y;y=no(y))M++;for(;0<v-M;)x=no(x),v--;for(;0<M-v;)d=no(d),M--;for(;v--;){if(x===d||d!==null&&x===d.alternate)break t;x=no(x),d=no(d)}x=null}else x=null;p!==null&&hg(h,f,p,x,!1),m!==null&&g!==null&&hg(h,g,m,x,!0)}}e:{if(f=u?Ro(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=WS;else if(ig(f))if(G_)E=$S;else{E=YS;var S=XS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=qS);if(E&&(E=E(n,u))){H_(h,E,t,c);break e}S&&S(n,f,u),n==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&xd(f,"number",f.value)}switch(S=u?Ro(u):window,n){case"focusin":(ig(S)||S.contentEditable==="true")&&(bo=S,Ld=u,Za=null);break;case"focusout":Za=Ld=bo=null;break;case"mousedown":Id=!0;break;case"contextmenu":case"mouseup":case"dragend":Id=!1,lg(h,t,c);break;case"selectionchange":if(JS)break;case"keydown":case"keyup":lg(h,t,c)}var _;if(M0)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else To?z_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(k_&&t.locale!=="ko"&&(To||w!=="onCompositionStart"?w==="onCompositionEnd"&&To&&(_=O_()):(ss=c,_0="value"in ss?ss.value:ss.textContent,To=!0)),S=Fc(u,w),0<S.length&&(w=new jm(w,n,null,t,c),h.push({event:w,listeners:S}),_?w.data=_:(_=B_(t),_!==null&&(w.data=_)))),(_=zS?BS(n,t):HS(n,t))&&(u=Fc(u,"onBeforeInput"),0<u.length&&(c=new jm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}Q_(h,e)})}function _l(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Fc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=hl(n,t),s!=null&&i.unshift(_l(n,s,r)),s=hl(n,e),s!=null&&i.push(_l(n,s,r))),n=n.return}return i}function no(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function hg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=hl(t,s),l!=null&&o.unshift(_l(t,l,a))):r||(l=hl(t,s),l!=null&&o.push(_l(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var tw=/\r\n?/g,nw=/\u0000|\uFFFD/g;function fg(n){return(typeof n=="string"?n:""+n).replace(tw,`
`).replace(nw,"")}function hu(n,e,t){if(e=fg(e),fg(n)!==e&&t)throw Error(Le(425))}function Oc(){}var Nd=null,Dd=null;function Ud(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fd=typeof setTimeout=="function"?setTimeout:void 0,iw=typeof clearTimeout=="function"?clearTimeout:void 0,dg=typeof Promise=="function"?Promise:void 0,rw=typeof queueMicrotask=="function"?queueMicrotask:typeof dg<"u"?function(n){return dg.resolve(null).then(n).catch(sw)}:Fd;function sw(n){setTimeout(function(){throw n})}function sf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),pl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);pl(e)}function ds(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function pg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ha=Math.random().toString(36).slice(2),or="__reactFiber$"+ha,xl="__reactProps$"+ha,Fr="__reactContainer$"+ha,Od="__reactEvents$"+ha,ow="__reactListeners$"+ha,aw="__reactHandles$"+ha;function Ds(n){var e=n[or];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Fr]||t[or]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=pg(n);n!==null;){if(t=n[or])return t;n=pg(n)}return e}n=t,t=n.parentNode}return null}function Xl(n){return n=n[or]||n[Fr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ro(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Le(33))}function xh(n){return n[xl]||null}var kd=[],Co=-1;function ws(n){return{current:n}}function qt(n){0>Co||(n.current=kd[Co],kd[Co]=null,Co--)}function Vt(n,e){Co++,kd[Co]=n.current,n.current=e}var ys={},qn=ws(ys),hi=ws(!1),Vs=ys;function Ko(n,e){var t=n.type.contextTypes;if(!t)return ys;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function fi(n){return n=n.childContextTypes,n!=null}function kc(){qt(hi),qt(qn)}function mg(n,e,t){if(qn.current!==ys)throw Error(Le(168));Vt(qn,e),Vt(hi,t)}function ex(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Le(108,XM(n)||"Unknown",r));return an({},t,i)}function zc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ys,Vs=qn.current,Vt(qn,n),Vt(hi,hi.current),!0}function gg(n,e,t){var i=n.stateNode;if(!i)throw Error(Le(169));t?(n=ex(n,e,Vs),i.__reactInternalMemoizedMergedChildContext=n,qt(hi),qt(qn),Vt(qn,n)):qt(hi),Vt(hi,t)}var br=null,yh=!1,of=!1;function tx(n){br===null?br=[n]:br.push(n)}function lw(n){yh=!0,tx(n)}function Es(){if(!of&&br!==null){of=!0;var n=0,e=zt;try{var t=br;for(zt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}br=null,yh=!1}catch(r){throw br!==null&&(br=br.slice(n+1)),b_(p0,Es),r}finally{zt=e,of=!1}}return null}var Po=[],Lo=0,Bc=null,Hc=0,Pi=[],Li=0,Ws=null,Ar=1,Rr="";function Is(n,e){Po[Lo++]=Hc,Po[Lo++]=Bc,Bc=n,Hc=e}function nx(n,e,t){Pi[Li++]=Ar,Pi[Li++]=Rr,Pi[Li++]=Ws,Ws=n;var i=Ar;n=Rr;var r=32-Ki(i)-1;i&=~(1<<r),t+=1;var s=32-Ki(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ar=1<<32-Ki(e)+r|t<<r|i,Rr=s+n}else Ar=1<<s|t<<r|i,Rr=n}function w0(n){n.return!==null&&(Is(n,1),nx(n,1,0))}function E0(n){for(;n===Bc;)Bc=Po[--Lo],Po[Lo]=null,Hc=Po[--Lo],Po[Lo]=null;for(;n===Ws;)Ws=Pi[--Li],Pi[Li]=null,Rr=Pi[--Li],Pi[Li]=null,Ar=Pi[--Li],Pi[Li]=null}var wi=null,Si=null,Qt=!1,Yi=null;function ix(n,e){var t=Di(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function vg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,wi=n,Si=ds(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,wi=n,Si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ws!==null?{id:Ar,overflow:Rr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Di(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,wi=n,Si=null,!0):!1;default:return!1}}function zd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bd(n){if(Qt){var e=Si;if(e){var t=e;if(!vg(n,e)){if(zd(n))throw Error(Le(418));e=ds(t.nextSibling);var i=wi;e&&vg(n,e)?ix(i,t):(n.flags=n.flags&-4097|2,Qt=!1,wi=n)}}else{if(zd(n))throw Error(Le(418));n.flags=n.flags&-4097|2,Qt=!1,wi=n}}}function _g(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;wi=n}function fu(n){if(n!==wi)return!1;if(!Qt)return _g(n),Qt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ud(n.type,n.memoizedProps)),e&&(e=Si)){if(zd(n))throw rx(),Error(Le(418));for(;e;)ix(n,e),e=ds(e.nextSibling)}if(_g(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Le(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Si=ds(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Si=null}}else Si=wi?ds(n.stateNode.nextSibling):null;return!0}function rx(){for(var n=Si;n;)n=ds(n.nextSibling)}function Zo(){Si=wi=null,Qt=!1}function T0(n){Yi===null?Yi=[n]:Yi.push(n)}var uw=Br.ReactCurrentBatchConfig;function xa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Le(309));var i=t.stateNode}if(!i)throw Error(Le(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Le(284));if(!t._owner)throw Error(Le(290,n))}return n}function du(n,e){throw n=Object.prototype.toString.call(e),Error(Le(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function xg(n){var e=n._init;return e(n._payload)}function sx(n){function e(d,v){if(n){var M=d.deletions;M===null?(d.deletions=[v],d.flags|=16):M.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=vs(d,v),d.index=0,d.sibling=null,d}function s(d,v,M){return d.index=M,n?(M=d.alternate,M!==null?(M=M.index,M<v?(d.flags|=2,v):M):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,M,y){return v===null||v.tag!==6?(v=df(M,d.mode,y),v.return=d,v):(v=r(v,M),v.return=d,v)}function l(d,v,M,y){var E=M.type;return E===Eo?c(d,v,M.props.children,y,M.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Jr&&xg(E)===v.type)?(y=r(v,M.props),y.ref=xa(d,v,M),y.return=d,y):(y=_c(M.type,M.key,M.props,null,d.mode,y),y.ref=xa(d,v,M),y.return=d,y)}function u(d,v,M,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=pf(M,d.mode,y),v.return=d,v):(v=r(v,M.children||[]),v.return=d,v)}function c(d,v,M,y,E){return v===null||v.tag!==7?(v=ks(M,d.mode,y,E),v.return=d,v):(v=r(v,M),v.return=d,v)}function h(d,v,M){if(typeof v=="string"&&v!==""||typeof v=="number")return v=df(""+v,d.mode,M),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case nu:return M=_c(v.type,v.key,v.props,null,d.mode,M),M.ref=xa(d,null,v),M.return=d,M;case wo:return v=pf(v,d.mode,M),v.return=d,v;case Jr:var y=v._init;return h(d,y(v._payload),M)}if(Oa(v)||pa(v))return v=ks(v,d.mode,M,null),v.return=d,v;du(d,v)}return null}function f(d,v,M,y){var E=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:a(d,v,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case nu:return M.key===E?l(d,v,M,y):null;case wo:return M.key===E?u(d,v,M,y):null;case Jr:return E=M._init,f(d,v,E(M._payload),y)}if(Oa(M)||pa(M))return E!==null?null:c(d,v,M,y,null);du(d,M)}return null}function p(d,v,M,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(M)||null,a(v,d,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case nu:return d=d.get(y.key===null?M:y.key)||null,l(v,d,y,E);case wo:return d=d.get(y.key===null?M:y.key)||null,u(v,d,y,E);case Jr:var S=y._init;return p(d,v,M,S(y._payload),E)}if(Oa(y)||pa(y))return d=d.get(M)||null,c(v,d,y,E,null);du(v,y)}return null}function m(d,v,M,y){for(var E=null,S=null,_=v,w=v=0,P=null;_!==null&&w<M.length;w++){_.index>w?(P=_,_=null):P=_.sibling;var A=f(d,_,M[w],y);if(A===null){_===null&&(_=P);break}n&&_&&A.alternate===null&&e(d,_),v=s(A,v,w),S===null?E=A:S.sibling=A,S=A,_=P}if(w===M.length)return t(d,_),Qt&&Is(d,w),E;if(_===null){for(;w<M.length;w++)_=h(d,M[w],y),_!==null&&(v=s(_,v,w),S===null?E=_:S.sibling=_,S=_);return Qt&&Is(d,w),E}for(_=i(d,_);w<M.length;w++)P=p(_,d,w,M[w],y),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?w:P.key),v=s(P,v,w),S===null?E=P:S.sibling=P,S=P);return n&&_.forEach(function(R){return e(d,R)}),Qt&&Is(d,w),E}function x(d,v,M,y){var E=pa(M);if(typeof E!="function")throw Error(Le(150));if(M=E.call(M),M==null)throw Error(Le(151));for(var S=E=null,_=v,w=v=0,P=null,A=M.next();_!==null&&!A.done;w++,A=M.next()){_.index>w?(P=_,_=null):P=_.sibling;var R=f(d,_,A.value,y);if(R===null){_===null&&(_=P);break}n&&_&&R.alternate===null&&e(d,_),v=s(R,v,w),S===null?E=R:S.sibling=R,S=R,_=P}if(A.done)return t(d,_),Qt&&Is(d,w),E;if(_===null){for(;!A.done;w++,A=M.next())A=h(d,A.value,y),A!==null&&(v=s(A,v,w),S===null?E=A:S.sibling=A,S=A);return Qt&&Is(d,w),E}for(_=i(d,_);!A.done;w++,A=M.next())A=p(_,d,w,A.value,y),A!==null&&(n&&A.alternate!==null&&_.delete(A.key===null?w:A.key),v=s(A,v,w),S===null?E=A:S.sibling=A,S=A);return n&&_.forEach(function(D){return e(d,D)}),Qt&&Is(d,w),E}function g(d,v,M,y){if(typeof M=="object"&&M!==null&&M.type===Eo&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case nu:e:{for(var E=M.key,S=v;S!==null;){if(S.key===E){if(E=M.type,E===Eo){if(S.tag===7){t(d,S.sibling),v=r(S,M.props.children),v.return=d,d=v;break e}}else if(S.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Jr&&xg(E)===S.type){t(d,S.sibling),v=r(S,M.props),v.ref=xa(d,S,M),v.return=d,d=v;break e}t(d,S);break}else e(d,S);S=S.sibling}M.type===Eo?(v=ks(M.props.children,d.mode,y,M.key),v.return=d,d=v):(y=_c(M.type,M.key,M.props,null,d.mode,y),y.ref=xa(d,v,M),y.return=d,d=y)}return o(d);case wo:e:{for(S=M.key;v!==null;){if(v.key===S)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){t(d,v.sibling),v=r(v,M.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=pf(M,d.mode,y),v.return=d,d=v}return o(d);case Jr:return S=M._init,g(d,v,S(M._payload),y)}if(Oa(M))return m(d,v,M,y);if(pa(M))return x(d,v,M,y);du(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,M),v.return=d,d=v):(t(d,v),v=df(M,d.mode,y),v.return=d,d=v),o(d)):t(d,v)}return g}var Jo=sx(!0),ox=sx(!1),Gc=ws(null),Vc=null,Io=null,b0=null;function A0(){b0=Io=Vc=null}function R0(n){var e=Gc.current;qt(Gc),n._currentValue=e}function Hd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ho(n,e){Vc=n,b0=Io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ui=!0),n.firstContext=null)}function Fi(n){var e=n._currentValue;if(b0!==n)if(n={context:n,memoizedValue:e,next:null},Io===null){if(Vc===null)throw Error(Le(308));Io=n,Vc.dependencies={lanes:0,firstContext:n}}else Io=Io.next=n;return e}var Us=null;function C0(n){Us===null?Us=[n]:Us.push(n)}function ax(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,C0(e)):(t.next=r.next,r.next=t),e.interleaved=t,Or(n,i)}function Or(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Qr=!1;function P0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Lr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ps(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Nt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Or(n,t)}return r=i.interleaved,r===null?(e.next=e,C0(i)):(e.next=r.next,r.next=e),i.interleaved=e,Or(n,t)}function fc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,m0(n,t)}}function yg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Wc(n,e,t,i){var r=n.updateQueue;Qr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,p=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=an({},h,f);break e;case 2:Qr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ys|=o,n.lanes=o,n.memoizedState=h}}function Mg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Le(191,r));r.call(i)}}}var Yl={},cr=ws(Yl),yl=ws(Yl),Ml=ws(Yl);function Fs(n){if(n===Yl)throw Error(Le(174));return n}function L0(n,e){switch(Vt(Ml,e),Vt(yl,n),Vt(cr,Yl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Md(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Md(e,n)}qt(cr),Vt(cr,e)}function Qo(){qt(cr),qt(yl),qt(Ml)}function ux(n){Fs(Ml.current);var e=Fs(cr.current),t=Md(e,n.type);e!==t&&(Vt(yl,n),Vt(cr,t))}function I0(n){yl.current===n&&(qt(cr),qt(yl))}var nn=ws(0);function Xc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var af=[];function N0(){for(var n=0;n<af.length;n++)af[n]._workInProgressVersionPrimary=null;af.length=0}var dc=Br.ReactCurrentDispatcher,lf=Br.ReactCurrentBatchConfig,Xs=0,on=null,vn=null,bn=null,Yc=!1,Ja=!1,Sl=0,cw=0;function Hn(){throw Error(Le(321))}function D0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ji(n[t],e[t]))return!1;return!0}function U0(n,e,t,i,r,s){if(Xs=s,on=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,dc.current=n===null||n.memoizedState===null?pw:mw,n=t(i,r),Ja){s=0;do{if(Ja=!1,Sl=0,25<=s)throw Error(Le(301));s+=1,bn=vn=null,e.updateQueue=null,dc.current=gw,n=t(i,r)}while(Ja)}if(dc.current=qc,e=vn!==null&&vn.next!==null,Xs=0,bn=vn=on=null,Yc=!1,e)throw Error(Le(300));return n}function F0(){var n=Sl!==0;return Sl=0,n}function ir(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bn===null?on.memoizedState=bn=n:bn=bn.next=n,bn}function Oi(){if(vn===null){var n=on.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var e=bn===null?on.memoizedState:bn.next;if(e!==null)bn=e,vn=n;else{if(n===null)throw Error(Le(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},bn===null?on.memoizedState=bn=n:bn=bn.next=n}return bn}function wl(n,e){return typeof e=="function"?e(n):e}function uf(n){var e=Oi(),t=e.queue;if(t===null)throw Error(Le(311));t.lastRenderedReducer=n;var i=vn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Xs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,on.lanes|=c,Ys|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ji(i,e.memoizedState)||(ui=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,on.lanes|=s,Ys|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function cf(n){var e=Oi(),t=e.queue;if(t===null)throw Error(Le(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ji(s,e.memoizedState)||(ui=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function cx(){}function hx(n,e){var t=on,i=Oi(),r=e(),s=!Ji(i.memoizedState,r);if(s&&(i.memoizedState=r,ui=!0),i=i.queue,O0(px.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||bn!==null&&bn.memoizedState.tag&1){if(t.flags|=2048,El(9,dx.bind(null,t,i,r,e),void 0,null),Rn===null)throw Error(Le(349));Xs&30||fx(t,e,r)}return r}function fx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=on.updateQueue,e===null?(e={lastEffect:null,stores:null},on.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function dx(n,e,t,i){e.value=t,e.getSnapshot=i,mx(e)&&gx(n)}function px(n,e,t){return t(function(){mx(e)&&gx(n)})}function mx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ji(n,t)}catch{return!0}}function gx(n){var e=Or(n,1);e!==null&&Zi(e,n,1,-1)}function Sg(n){var e=ir();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:n},e.queue=n,n=n.dispatch=dw.bind(null,on,n),[e.memoizedState,n]}function El(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=on.updateQueue,e===null?(e={lastEffect:null,stores:null},on.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function vx(){return Oi().memoizedState}function pc(n,e,t,i){var r=ir();on.flags|=n,r.memoizedState=El(1|e,t,void 0,i===void 0?null:i)}function Mh(n,e,t,i){var r=Oi();i=i===void 0?null:i;var s=void 0;if(vn!==null){var o=vn.memoizedState;if(s=o.destroy,i!==null&&D0(i,o.deps)){r.memoizedState=El(e,t,s,i);return}}on.flags|=n,r.memoizedState=El(1|e,t,s,i)}function wg(n,e){return pc(8390656,8,n,e)}function O0(n,e){return Mh(2048,8,n,e)}function _x(n,e){return Mh(4,2,n,e)}function xx(n,e){return Mh(4,4,n,e)}function yx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Mx(n,e,t){return t=t!=null?t.concat([n]):null,Mh(4,4,yx.bind(null,e,n),t)}function k0(){}function Sx(n,e){var t=Oi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&D0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function wx(n,e){var t=Oi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&D0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Ex(n,e,t){return Xs&21?(Ji(t,e)||(t=C_(),on.lanes|=t,Ys|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ui=!0),n.memoizedState=t)}function hw(n,e){var t=zt;zt=t!==0&&4>t?t:4,n(!0);var i=lf.transition;lf.transition={};try{n(!1),e()}finally{zt=t,lf.transition=i}}function Tx(){return Oi().memoizedState}function fw(n,e,t){var i=gs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},bx(n))Ax(e,t);else if(t=ax(n,e,t,i),t!==null){var r=ni();Zi(t,n,i,r),Rx(t,e,i)}}function dw(n,e,t){var i=gs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(bx(n))Ax(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ji(a,o)){var l=e.interleaved;l===null?(r.next=r,C0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=ax(n,e,r,i),t!==null&&(r=ni(),Zi(t,n,i,r),Rx(t,e,i))}}function bx(n){var e=n.alternate;return n===on||e!==null&&e===on}function Ax(n,e){Ja=Yc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Rx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,m0(n,t)}}var qc={readContext:Fi,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},pw={readContext:Fi,useCallback:function(n,e){return ir().memoizedState=[n,e===void 0?null:e],n},useContext:Fi,useEffect:wg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,pc(4194308,4,yx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return pc(4194308,4,n,e)},useInsertionEffect:function(n,e){return pc(4,2,n,e)},useMemo:function(n,e){var t=ir();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ir();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=fw.bind(null,on,n),[i.memoizedState,n]},useRef:function(n){var e=ir();return n={current:n},e.memoizedState=n},useState:Sg,useDebugValue:k0,useDeferredValue:function(n){return ir().memoizedState=n},useTransition:function(){var n=Sg(!1),e=n[0];return n=hw.bind(null,n[1]),ir().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=on,r=ir();if(Qt){if(t===void 0)throw Error(Le(407));t=t()}else{if(t=e(),Rn===null)throw Error(Le(349));Xs&30||fx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,wg(px.bind(null,i,s,n),[n]),i.flags|=2048,El(9,dx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ir(),e=Rn.identifierPrefix;if(Qt){var t=Rr,i=Ar;t=(i&~(1<<32-Ki(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Sl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=cw++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},mw={readContext:Fi,useCallback:Sx,useContext:Fi,useEffect:O0,useImperativeHandle:Mx,useInsertionEffect:_x,useLayoutEffect:xx,useMemo:wx,useReducer:uf,useRef:vx,useState:function(){return uf(wl)},useDebugValue:k0,useDeferredValue:function(n){var e=Oi();return Ex(e,vn.memoizedState,n)},useTransition:function(){var n=uf(wl)[0],e=Oi().memoizedState;return[n,e]},useMutableSource:cx,useSyncExternalStore:hx,useId:Tx,unstable_isNewReconciler:!1},gw={readContext:Fi,useCallback:Sx,useContext:Fi,useEffect:O0,useImperativeHandle:Mx,useInsertionEffect:_x,useLayoutEffect:xx,useMemo:wx,useReducer:cf,useRef:vx,useState:function(){return cf(wl)},useDebugValue:k0,useDeferredValue:function(n){var e=Oi();return vn===null?e.memoizedState=n:Ex(e,vn.memoizedState,n)},useTransition:function(){var n=cf(wl)[0],e=Oi().memoizedState;return[n,e]},useMutableSource:cx,useSyncExternalStore:hx,useId:Tx,unstable_isNewReconciler:!1};function Vi(n,e){if(n&&n.defaultProps){e=an({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Gd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:an({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Sh={isMounted:function(n){return(n=n._reactInternals)?Qs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ni(),r=gs(n),s=Lr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ps(n,s,r),e!==null&&(Zi(e,n,r,i),fc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ni(),r=gs(n),s=Lr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ps(n,s,r),e!==null&&(Zi(e,n,r,i),fc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ni(),i=gs(n),r=Lr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ps(n,r,i),e!==null&&(Zi(e,n,i,t),fc(e,n,i))}};function Eg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!gl(t,i)||!gl(r,s):!0}function Cx(n,e,t){var i=!1,r=ys,s=e.contextType;return typeof s=="object"&&s!==null?s=Fi(s):(r=fi(e)?Vs:qn.current,i=e.contextTypes,s=(i=i!=null)?Ko(n,r):ys),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Sh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Tg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Sh.enqueueReplaceState(e,e.state,null)}function Vd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},P0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Fi(s):(s=fi(e)?Vs:qn.current,r.context=Ko(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Sh.enqueueReplaceState(r,r.state,null),Wc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function jo(n,e){try{var t="",i=e;do t+=WM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function hf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Wd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var vw=typeof WeakMap=="function"?WeakMap:Map;function Px(n,e,t){t=Lr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Kc||(Kc=!0,ep=i),Wd(n,e)},t}function Lx(n,e,t){t=Lr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Wd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Wd(n,e),typeof i!="function"&&(ms===null?ms=new Set([this]):ms.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function bg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new vw;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Lw.bind(null,n,e,t),e.then(n,n))}function Ag(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Rg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Lr(-1,1),e.tag=2,ps(t,e,1))),t.lanes|=1),n)}var _w=Br.ReactCurrentOwner,ui=!1;function ei(n,e,t,i){e.child=n===null?ox(e,null,t,i):Jo(e,n.child,t,i)}function Cg(n,e,t,i,r){t=t.render;var s=e.ref;return Ho(e,r),i=U0(n,e,t,i,s,r),t=F0(),n!==null&&!ui?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,kr(n,e,r)):(Qt&&t&&w0(e),e.flags|=1,ei(n,e,i,r),e.child)}function Pg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Y0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ix(n,e,s,i,r)):(n=_c(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:gl,t(o,i)&&n.ref===e.ref)return kr(n,e,r)}return e.flags|=1,n=vs(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ix(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(gl(s,i)&&n.ref===e.ref)if(ui=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ui=!0);else return e.lanes=n.lanes,kr(n,e,r)}return Xd(n,e,t,i,r)}function Nx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Do,_i),_i|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Vt(Do,_i),_i|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Vt(Do,_i),_i|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Vt(Do,_i),_i|=i;return ei(n,e,r,t),e.child}function Dx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Xd(n,e,t,i,r){var s=fi(t)?Vs:qn.current;return s=Ko(e,s),Ho(e,r),t=U0(n,e,t,i,s,r),i=F0(),n!==null&&!ui?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,kr(n,e,r)):(Qt&&i&&w0(e),e.flags|=1,ei(n,e,t,r),e.child)}function Lg(n,e,t,i,r){if(fi(t)){var s=!0;zc(e)}else s=!1;if(Ho(e,r),e.stateNode===null)mc(n,e),Cx(e,t,i),Vd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Fi(u):(u=fi(t)?Vs:qn.current,u=Ko(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Tg(e,o,i,u),Qr=!1;var f=e.memoizedState;o.state=f,Wc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||hi.current||Qr?(typeof c=="function"&&(Gd(e,t,c,i),l=e.memoizedState),(a=Qr||Eg(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,lx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Vi(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Fi(l):(l=fi(t)?Vs:qn.current,l=Ko(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Tg(e,o,i,l),Qr=!1,f=e.memoizedState,o.state=f,Wc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||hi.current||Qr?(typeof p=="function"&&(Gd(e,t,p,i),m=e.memoizedState),(u=Qr||Eg(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Yd(n,e,t,i,s,r)}function Yd(n,e,t,i,r,s){Dx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&gg(e,t,!1),kr(n,e,s);i=e.stateNode,_w.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Jo(e,n.child,null,s),e.child=Jo(e,null,a,s)):ei(n,e,a,s),e.memoizedState=i.state,r&&gg(e,t,!0),e.child}function Ux(n){var e=n.stateNode;e.pendingContext?mg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&mg(n,e.context,!1),L0(n,e.containerInfo)}function Ig(n,e,t,i,r){return Zo(),T0(r),e.flags|=256,ei(n,e,t,i),e.child}var qd={dehydrated:null,treeContext:null,retryLane:0};function $d(n){return{baseLanes:n,cachePool:null,transitions:null}}function Fx(n,e,t){var i=e.pendingProps,r=nn.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Vt(nn,r&1),n===null)return Bd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Th(o,i,0,null),n=ks(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$d(t),e.memoizedState=qd,n):z0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return xw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=vs(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=vs(a,s):(s=ks(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?$d(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=qd,i}return s=n.child,n=s.sibling,i=vs(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function z0(n,e){return e=Th({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function pu(n,e,t,i){return i!==null&&T0(i),Jo(e,n.child,null,t),n=z0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function xw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=hf(Error(Le(422))),pu(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Th({mode:"visible",children:i.children},r,0,null),s=ks(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Jo(e,n.child,null,o),e.child.memoizedState=$d(o),e.memoizedState=qd,s);if(!(e.mode&1))return pu(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Le(419)),i=hf(s,i,void 0),pu(n,e,o,i)}if(a=(o&n.childLanes)!==0,ui||a){if(i=Rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Or(n,r),Zi(i,n,r,-1))}return X0(),i=hf(Error(Le(421))),pu(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Iw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Si=ds(r.nextSibling),wi=e,Qt=!0,Yi=null,n!==null&&(Pi[Li++]=Ar,Pi[Li++]=Rr,Pi[Li++]=Ws,Ar=n.id,Rr=n.overflow,Ws=e),e=z0(e,i.children),e.flags|=4096,e)}function Ng(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Hd(n.return,e,t)}function ff(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Ox(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ei(n,e,i.children,t),i=nn.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ng(n,t,e);else if(n.tag===19)Ng(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Vt(nn,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Xc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ff(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Xc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ff(e,!0,t,null,s);break;case"together":ff(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function kr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ys|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Le(153));if(e.child!==null){for(n=e.child,t=vs(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=vs(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function yw(n,e,t){switch(e.tag){case 3:Ux(e),Zo();break;case 5:ux(e);break;case 1:fi(e.type)&&zc(e);break;case 4:L0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Vt(Gc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Vt(nn,nn.current&1),e.flags|=128,null):t&e.child.childLanes?Fx(n,e,t):(Vt(nn,nn.current&1),n=kr(n,e,t),n!==null?n.sibling:null);Vt(nn,nn.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ox(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Vt(nn,nn.current),i)break;return null;case 22:case 23:return e.lanes=0,Nx(n,e,t)}return kr(n,e,t)}var kx,Kd,zx,Bx;kx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Kd=function(){};zx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Fs(cr.current);var s=null;switch(t){case"input":r=vd(n,r),i=vd(n,i),s=[];break;case"select":r=an({},r,{value:void 0}),i=an({},i,{value:void 0}),s=[];break;case"textarea":r=yd(n,r),i=yd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Oc)}Sd(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ul.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ul.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Wt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Bx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ya(n,e){if(!Qt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Mw(n,e,t){var i=e.pendingProps;switch(E0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gn(e),null;case 1:return fi(e.type)&&kc(),Gn(e),null;case 3:return i=e.stateNode,Qo(),qt(hi),qt(qn),N0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(fu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yi!==null&&(ip(Yi),Yi=null))),Kd(n,e),Gn(e),null;case 5:I0(e);var r=Fs(Ml.current);if(t=e.type,n!==null&&e.stateNode!=null)zx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Le(166));return Gn(e),null}if(n=Fs(cr.current),fu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[or]=e,i[xl]=s,n=(e.mode&1)!==0,t){case"dialog":Wt("cancel",i),Wt("close",i);break;case"iframe":case"object":case"embed":Wt("load",i);break;case"video":case"audio":for(r=0;r<za.length;r++)Wt(za[r],i);break;case"source":Wt("error",i);break;case"img":case"image":case"link":Wt("error",i),Wt("load",i);break;case"details":Wt("toggle",i);break;case"input":Gm(i,s),Wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Wt("invalid",i);break;case"textarea":Wm(i,s),Wt("invalid",i)}Sd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&hu(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&hu(i.textContent,a,n),r=["children",""+a]):ul.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Wt("scroll",i)}switch(t){case"input":iu(i),Vm(i,s,!0);break;case"textarea":iu(i),Xm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Oc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=p_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[or]=e,n[xl]=i,kx(n,e,!1,!1),e.stateNode=n;e:{switch(o=wd(t,i),t){case"dialog":Wt("cancel",n),Wt("close",n),r=i;break;case"iframe":case"object":case"embed":Wt("load",n),r=i;break;case"video":case"audio":for(r=0;r<za.length;r++)Wt(za[r],n);r=i;break;case"source":Wt("error",n),r=i;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),r=i;break;case"details":Wt("toggle",n),r=i;break;case"input":Gm(n,i),r=vd(n,i),Wt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=an({},i,{value:void 0}),Wt("invalid",n);break;case"textarea":Wm(n,i),r=yd(n,i),Wt("invalid",n);break;default:r=i}Sd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?v_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&m_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&cl(n,l):typeof l=="number"&&cl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ul.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Wt("scroll",n):l!=null&&u0(n,s,l,o))}switch(t){case"input":iu(n),Vm(n,i,!1);break;case"textarea":iu(n),Xm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+xs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Oo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Oo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Oc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Gn(e),null;case 6:if(n&&e.stateNode!=null)Bx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Le(166));if(t=Fs(Ml.current),Fs(cr.current),fu(e)){if(i=e.stateNode,t=e.memoizedProps,i[or]=e,(s=i.nodeValue!==t)&&(n=wi,n!==null))switch(n.tag){case 3:hu(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&hu(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[or]=e,e.stateNode=i}return Gn(e),null;case 13:if(qt(nn),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Qt&&Si!==null&&e.mode&1&&!(e.flags&128))rx(),Zo(),e.flags|=98560,s=!1;else if(s=fu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Le(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Le(317));s[or]=e}else Zo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Gn(e),s=!1}else Yi!==null&&(ip(Yi),Yi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||nn.current&1?Mn===0&&(Mn=3):X0())),e.updateQueue!==null&&(e.flags|=4),Gn(e),null);case 4:return Qo(),Kd(n,e),n===null&&vl(e.stateNode.containerInfo),Gn(e),null;case 10:return R0(e.type._context),Gn(e),null;case 17:return fi(e.type)&&kc(),Gn(e),null;case 19:if(qt(nn),s=e.memoizedState,s===null)return Gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ya(s,!1);else{if(Mn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Xc(n),o!==null){for(e.flags|=128,ya(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Vt(nn,nn.current&1|2),e.child}n=n.sibling}s.tail!==null&&cn()>ea&&(e.flags|=128,i=!0,ya(s,!1),e.lanes=4194304)}else{if(!i)if(n=Xc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ya(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Qt)return Gn(e),null}else 2*cn()-s.renderingStartTime>ea&&t!==1073741824&&(e.flags|=128,i=!0,ya(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=cn(),e.sibling=null,t=nn.current,Vt(nn,i?t&1|2:t&1),e):(Gn(e),null);case 22:case 23:return W0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?_i&1073741824&&(Gn(e),e.subtreeFlags&6&&(e.flags|=8192)):Gn(e),null;case 24:return null;case 25:return null}throw Error(Le(156,e.tag))}function Sw(n,e){switch(E0(e),e.tag){case 1:return fi(e.type)&&kc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Qo(),qt(hi),qt(qn),N0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return I0(e),null;case 13:if(qt(nn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Le(340));Zo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return qt(nn),null;case 4:return Qo(),null;case 10:return R0(e.type._context),null;case 22:case 23:return W0(),null;case 24:return null;default:return null}}var mu=!1,Xn=!1,ww=typeof WeakSet=="function"?WeakSet:Set,Ze=null;function No(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){ln(n,e,i)}else t.current=null}function Zd(n,e,t){try{t()}catch(i){ln(n,e,i)}}var Dg=!1;function Ew(n,e){if(Nd=Dc,n=X_(),S0(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Dd={focusedElem:n,selectionRange:t},Dc=!1,Ze=e;Ze!==null;)if(e=Ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ze=n;else for(;Ze!==null;){e=Ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,g=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Vi(e.type,x),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Le(163))}}catch(y){ln(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Ze=n;break}Ze=e.return}return m=Dg,Dg=!1,m}function Qa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Zd(e,t,s)}r=r.next}while(r!==i)}}function wh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Jd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Hx(n){var e=n.alternate;e!==null&&(n.alternate=null,Hx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[or],delete e[xl],delete e[Od],delete e[ow],delete e[aw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Gx(n){return n.tag===5||n.tag===3||n.tag===4}function Ug(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Gx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Oc));else if(i!==4&&(n=n.child,n!==null))for(Qd(n,e,t),n=n.sibling;n!==null;)Qd(n,e,t),n=n.sibling}function jd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(jd(n,e,t),n=n.sibling;n!==null;)jd(n,e,t),n=n.sibling}var In=null,Wi=!1;function Gr(n,e,t){for(t=t.child;t!==null;)Vx(n,e,t),t=t.sibling}function Vx(n,e,t){if(ur&&typeof ur.onCommitFiberUnmount=="function")try{ur.onCommitFiberUnmount(mh,t)}catch{}switch(t.tag){case 5:Xn||No(t,e);case 6:var i=In,r=Wi;In=null,Gr(n,e,t),In=i,Wi=r,In!==null&&(Wi?(n=In,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):In.removeChild(t.stateNode));break;case 18:In!==null&&(Wi?(n=In,t=t.stateNode,n.nodeType===8?sf(n.parentNode,t):n.nodeType===1&&sf(n,t),pl(n)):sf(In,t.stateNode));break;case 4:i=In,r=Wi,In=t.stateNode.containerInfo,Wi=!0,Gr(n,e,t),In=i,Wi=r;break;case 0:case 11:case 14:case 15:if(!Xn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Zd(t,e,o),r=r.next}while(r!==i)}Gr(n,e,t);break;case 1:if(!Xn&&(No(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){ln(t,e,a)}Gr(n,e,t);break;case 21:Gr(n,e,t);break;case 22:t.mode&1?(Xn=(i=Xn)||t.memoizedState!==null,Gr(n,e,t),Xn=i):Gr(n,e,t);break;default:Gr(n,e,t)}}function Fg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new ww),e.forEach(function(i){var r=Nw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function zi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:In=a.stateNode,Wi=!1;break e;case 3:In=a.stateNode.containerInfo,Wi=!0;break e;case 4:In=a.stateNode.containerInfo,Wi=!0;break e}a=a.return}if(In===null)throw Error(Le(160));Vx(s,o,r),In=null,Wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){ln(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Wx(e,n),e=e.sibling}function Wx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(zi(e,n),er(n),i&4){try{Qa(3,n,n.return),wh(3,n)}catch(x){ln(n,n.return,x)}try{Qa(5,n,n.return)}catch(x){ln(n,n.return,x)}}break;case 1:zi(e,n),er(n),i&512&&t!==null&&No(t,t.return);break;case 5:if(zi(e,n),er(n),i&512&&t!==null&&No(t,t.return),n.flags&32){var r=n.stateNode;try{cl(r,"")}catch(x){ln(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&f_(r,s),wd(a,o);var u=wd(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?v_(r,h):c==="dangerouslySetInnerHTML"?m_(r,h):c==="children"?cl(r,h):u0(r,c,h,u)}switch(a){case"input":_d(r,s);break;case"textarea":d_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Oo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Oo(r,!!s.multiple,s.defaultValue,!0):Oo(r,!!s.multiple,s.multiple?[]:"",!1))}r[xl]=s}catch(x){ln(n,n.return,x)}}break;case 6:if(zi(e,n),er(n),i&4){if(n.stateNode===null)throw Error(Le(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){ln(n,n.return,x)}}break;case 3:if(zi(e,n),er(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{pl(e.containerInfo)}catch(x){ln(n,n.return,x)}break;case 4:zi(e,n),er(n);break;case 13:zi(e,n),er(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(G0=cn())),i&4&&Fg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Xn=(u=Xn)||c,zi(e,n),Xn=u):zi(e,n),er(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Ze=n,c=n.child;c!==null;){for(h=Ze=c;Ze!==null;){switch(f=Ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:Qa(4,f,f.return);break;case 1:No(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){ln(i,t,x)}}break;case 5:No(f,f.return);break;case 22:if(f.memoizedState!==null){kg(h);continue}}p!==null?(p.return=f,Ze=p):kg(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=g_("display",o))}catch(x){ln(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){ln(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:zi(e,n),er(n),i&4&&Fg(n);break;case 21:break;default:zi(e,n),er(n)}}function er(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Gx(t)){var i=t;break e}t=t.return}throw Error(Le(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(cl(r,""),i.flags&=-33);var s=Ug(n);jd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Ug(n);Qd(n,a,o);break;default:throw Error(Le(161))}}catch(l){ln(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Tw(n,e,t){Ze=n,Xx(n)}function Xx(n,e,t){for(var i=(n.mode&1)!==0;Ze!==null;){var r=Ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||mu;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Xn;a=mu;var u=Xn;if(mu=o,(Xn=l)&&!u)for(Ze=r;Ze!==null;)o=Ze,l=o.child,o.tag===22&&o.memoizedState!==null?zg(r):l!==null?(l.return=o,Ze=l):zg(r);for(;s!==null;)Ze=s,Xx(s),s=s.sibling;Ze=r,mu=a,Xn=u}Og(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ze=s):Og(n)}}function Og(n){for(;Ze!==null;){var e=Ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Xn||wh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Xn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Vi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Mg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Mg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&pl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Le(163))}Xn||e.flags&512&&Jd(e)}catch(f){ln(e,e.return,f)}}if(e===n){Ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ze=t;break}Ze=e.return}}function kg(n){for(;Ze!==null;){var e=Ze;if(e===n){Ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ze=t;break}Ze=e.return}}function zg(n){for(;Ze!==null;){var e=Ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{wh(4,e)}catch(l){ln(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){ln(e,r,l)}}var s=e.return;try{Jd(e)}catch(l){ln(e,s,l)}break;case 5:var o=e.return;try{Jd(e)}catch(l){ln(e,o,l)}}}catch(l){ln(e,e.return,l)}if(e===n){Ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ze=a;break}Ze=e.return}}var bw=Math.ceil,$c=Br.ReactCurrentDispatcher,B0=Br.ReactCurrentOwner,Ui=Br.ReactCurrentBatchConfig,Nt=0,Rn=null,mn=null,Fn=0,_i=0,Do=ws(0),Mn=0,Tl=null,Ys=0,Eh=0,H0=0,ja=null,li=null,G0=0,ea=1/0,wr=null,Kc=!1,ep=null,ms=null,gu=!1,os=null,Zc=0,el=0,tp=null,gc=-1,vc=0;function ni(){return Nt&6?cn():gc!==-1?gc:gc=cn()}function gs(n){return n.mode&1?Nt&2&&Fn!==0?Fn&-Fn:uw.transition!==null?(vc===0&&(vc=C_()),vc):(n=zt,n!==0||(n=window.event,n=n===void 0?16:F_(n.type)),n):1}function Zi(n,e,t,i){if(50<el)throw el=0,tp=null,Error(Le(185));Vl(n,t,i),(!(Nt&2)||n!==Rn)&&(n===Rn&&(!(Nt&2)&&(Eh|=t),Mn===4&&is(n,Fn)),di(n,i),t===1&&Nt===0&&!(e.mode&1)&&(ea=cn()+500,yh&&Es()))}function di(n,e){var t=n.callbackNode;uS(n,e);var i=Nc(n,n===Rn?Fn:0);if(i===0)t!==null&&$m(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&$m(t),e===1)n.tag===0?lw(Bg.bind(null,n)):tx(Bg.bind(null,n)),rw(function(){!(Nt&6)&&Es()}),t=null;else{switch(P_(i)){case 1:t=p0;break;case 4:t=A_;break;case 16:t=Ic;break;case 536870912:t=R_;break;default:t=Ic}t=jx(t,Yx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Yx(n,e){if(gc=-1,vc=0,Nt&6)throw Error(Le(327));var t=n.callbackNode;if(Go()&&n.callbackNode!==t)return null;var i=Nc(n,n===Rn?Fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Jc(n,i);else{e=i;var r=Nt;Nt|=2;var s=$x();(Rn!==n||Fn!==e)&&(wr=null,ea=cn()+500,Os(n,e));do try{Cw();break}catch(a){qx(n,a)}while(!0);A0(),$c.current=s,Nt=r,mn!==null?e=0:(Rn=null,Fn=0,e=Mn)}if(e!==0){if(e===2&&(r=Rd(n),r!==0&&(i=r,e=np(n,r))),e===1)throw t=Tl,Os(n,0),is(n,i),di(n,cn()),t;if(e===6)is(n,i);else{if(r=n.current.alternate,!(i&30)&&!Aw(r)&&(e=Jc(n,i),e===2&&(s=Rd(n),s!==0&&(i=s,e=np(n,s))),e===1))throw t=Tl,Os(n,0),is(n,i),di(n,cn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Le(345));case 2:Ns(n,li,wr);break;case 3:if(is(n,i),(i&130023424)===i&&(e=G0+500-cn(),10<e)){if(Nc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){ni(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Fd(Ns.bind(null,n,li,wr),e);break}Ns(n,li,wr);break;case 4:if(is(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ki(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=cn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*bw(i/1960))-i,10<i){n.timeoutHandle=Fd(Ns.bind(null,n,li,wr),i);break}Ns(n,li,wr);break;case 5:Ns(n,li,wr);break;default:throw Error(Le(329))}}}return di(n,cn()),n.callbackNode===t?Yx.bind(null,n):null}function np(n,e){var t=ja;return n.current.memoizedState.isDehydrated&&(Os(n,e).flags|=256),n=Jc(n,e),n!==2&&(e=li,li=t,e!==null&&ip(e)),n}function ip(n){li===null?li=n:li.push.apply(li,n)}function Aw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ji(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function is(n,e){for(e&=~H0,e&=~Eh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ki(e),i=1<<t;n[t]=-1,e&=~i}}function Bg(n){if(Nt&6)throw Error(Le(327));Go();var e=Nc(n,0);if(!(e&1))return di(n,cn()),null;var t=Jc(n,e);if(n.tag!==0&&t===2){var i=Rd(n);i!==0&&(e=i,t=np(n,i))}if(t===1)throw t=Tl,Os(n,0),is(n,e),di(n,cn()),t;if(t===6)throw Error(Le(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ns(n,li,wr),di(n,cn()),null}function V0(n,e){var t=Nt;Nt|=1;try{return n(e)}finally{Nt=t,Nt===0&&(ea=cn()+500,yh&&Es())}}function qs(n){os!==null&&os.tag===0&&!(Nt&6)&&Go();var e=Nt;Nt|=1;var t=Ui.transition,i=zt;try{if(Ui.transition=null,zt=1,n)return n()}finally{zt=i,Ui.transition=t,Nt=e,!(Nt&6)&&Es()}}function W0(){_i=Do.current,qt(Do)}function Os(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,iw(t)),mn!==null)for(t=mn.return;t!==null;){var i=t;switch(E0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&kc();break;case 3:Qo(),qt(hi),qt(qn),N0();break;case 5:I0(i);break;case 4:Qo();break;case 13:qt(nn);break;case 19:qt(nn);break;case 10:R0(i.type._context);break;case 22:case 23:W0()}t=t.return}if(Rn=n,mn=n=vs(n.current,null),Fn=_i=e,Mn=0,Tl=null,H0=Eh=Ys=0,li=ja=null,Us!==null){for(e=0;e<Us.length;e++)if(t=Us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Us=null}return n}function qx(n,e){do{var t=mn;try{if(A0(),dc.current=qc,Yc){for(var i=on.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Yc=!1}if(Xs=0,bn=vn=on=null,Ja=!1,Sl=0,B0.current=null,t===null||t.return===null){Mn=1,Tl=e,mn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Ag(o);if(p!==null){p.flags&=-257,Rg(p,o,a,s,e),p.mode&1&&bg(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){bg(s,u,e),X0();break e}l=Error(Le(426))}}else if(Qt&&a.mode&1){var g=Ag(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Rg(g,o,a,s,e),T0(jo(l,a));break e}}s=l=jo(l,a),Mn!==4&&(Mn=2),ja===null?ja=[s]:ja.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Px(s,l,e);yg(s,d);break e;case 1:a=l;var v=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(ms===null||!ms.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Lx(s,a,e);yg(s,y);break e}}s=s.return}while(s!==null)}Zx(t)}catch(E){e=E,mn===t&&t!==null&&(mn=t=t.return);continue}break}while(!0)}function $x(){var n=$c.current;return $c.current=qc,n===null?qc:n}function X0(){(Mn===0||Mn===3||Mn===2)&&(Mn=4),Rn===null||!(Ys&268435455)&&!(Eh&268435455)||is(Rn,Fn)}function Jc(n,e){var t=Nt;Nt|=2;var i=$x();(Rn!==n||Fn!==e)&&(wr=null,Os(n,e));do try{Rw();break}catch(r){qx(n,r)}while(!0);if(A0(),Nt=t,$c.current=i,mn!==null)throw Error(Le(261));return Rn=null,Fn=0,Mn}function Rw(){for(;mn!==null;)Kx(mn)}function Cw(){for(;mn!==null&&!eS();)Kx(mn)}function Kx(n){var e=Qx(n.alternate,n,_i);n.memoizedProps=n.pendingProps,e===null?Zx(n):mn=e,B0.current=null}function Zx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Sw(t,e),t!==null){t.flags&=32767,mn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Mn=6,mn=null;return}}else if(t=Mw(t,e,_i),t!==null){mn=t;return}if(e=e.sibling,e!==null){mn=e;return}mn=e=n}while(e!==null);Mn===0&&(Mn=5)}function Ns(n,e,t){var i=zt,r=Ui.transition;try{Ui.transition=null,zt=1,Pw(n,e,t,i)}finally{Ui.transition=r,zt=i}return null}function Pw(n,e,t,i){do Go();while(os!==null);if(Nt&6)throw Error(Le(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Le(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(cS(n,s),n===Rn&&(mn=Rn=null,Fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||gu||(gu=!0,jx(Ic,function(){return Go(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ui.transition,Ui.transition=null;var o=zt;zt=1;var a=Nt;Nt|=4,B0.current=null,Ew(n,t),Wx(t,n),ZS(Dd),Dc=!!Nd,Dd=Nd=null,n.current=t,Tw(t),tS(),Nt=a,zt=o,Ui.transition=s}else n.current=t;if(gu&&(gu=!1,os=n,Zc=r),s=n.pendingLanes,s===0&&(ms=null),rS(t.stateNode),di(n,cn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Kc)throw Kc=!1,n=ep,ep=null,n;return Zc&1&&n.tag!==0&&Go(),s=n.pendingLanes,s&1?n===tp?el++:(el=0,tp=n):el=0,Es(),null}function Go(){if(os!==null){var n=P_(Zc),e=Ui.transition,t=zt;try{if(Ui.transition=null,zt=16>n?16:n,os===null)var i=!1;else{if(n=os,os=null,Zc=0,Nt&6)throw Error(Le(331));var r=Nt;for(Nt|=4,Ze=n.current;Ze!==null;){var s=Ze,o=s.child;if(Ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ze=u;Ze!==null;){var c=Ze;switch(c.tag){case 0:case 11:case 15:Qa(8,c,s)}var h=c.child;if(h!==null)h.return=c,Ze=h;else for(;Ze!==null;){c=Ze;var f=c.sibling,p=c.return;if(Hx(c),c===u){Ze=null;break}if(f!==null){f.return=p,Ze=f;break}Ze=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}Ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ze=o;else e:for(;Ze!==null;){if(s=Ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Qa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ze=d;break e}Ze=s.return}}var v=n.current;for(Ze=v;Ze!==null;){o=Ze;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Ze=M;else e:for(o=v;Ze!==null;){if(a=Ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:wh(9,a)}}catch(E){ln(a,a.return,E)}if(a===o){Ze=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Ze=y;break e}Ze=a.return}}if(Nt=r,Es(),ur&&typeof ur.onPostCommitFiberRoot=="function")try{ur.onPostCommitFiberRoot(mh,n)}catch{}i=!0}return i}finally{zt=t,Ui.transition=e}}return!1}function Hg(n,e,t){e=jo(t,e),e=Px(n,e,1),n=ps(n,e,1),e=ni(),n!==null&&(Vl(n,1,e),di(n,e))}function ln(n,e,t){if(n.tag===3)Hg(n,n,t);else for(;e!==null;){if(e.tag===3){Hg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ms===null||!ms.has(i))){n=jo(t,n),n=Lx(e,n,1),e=ps(e,n,1),n=ni(),e!==null&&(Vl(e,1,n),di(e,n));break}}e=e.return}}function Lw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ni(),n.pingedLanes|=n.suspendedLanes&t,Rn===n&&(Fn&t)===t&&(Mn===4||Mn===3&&(Fn&130023424)===Fn&&500>cn()-G0?Os(n,0):H0|=t),di(n,e)}function Jx(n,e){e===0&&(n.mode&1?(e=ou,ou<<=1,!(ou&130023424)&&(ou=4194304)):e=1);var t=ni();n=Or(n,e),n!==null&&(Vl(n,e,t),di(n,t))}function Iw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Jx(n,t)}function Nw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Le(314))}i!==null&&i.delete(e),Jx(n,t)}var Qx;Qx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||hi.current)ui=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ui=!1,yw(n,e,t);ui=!!(n.flags&131072)}else ui=!1,Qt&&e.flags&1048576&&nx(e,Hc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mc(n,e),n=e.pendingProps;var r=Ko(e,qn.current);Ho(e,t),r=U0(null,e,i,n,r,t);var s=F0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fi(i)?(s=!0,zc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,P0(e),r.updater=Sh,e.stateNode=r,r._reactInternals=e,Vd(e,i,n,t),e=Yd(null,e,i,!0,s,t)):(e.tag=0,Qt&&s&&w0(e),ei(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(mc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Uw(i),n=Vi(i,n),r){case 0:e=Xd(null,e,i,n,t);break e;case 1:e=Lg(null,e,i,n,t);break e;case 11:e=Cg(null,e,i,n,t);break e;case 14:e=Pg(null,e,i,Vi(i.type,n),t);break e}throw Error(Le(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vi(i,r),Xd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vi(i,r),Lg(n,e,i,r,t);case 3:e:{if(Ux(e),n===null)throw Error(Le(387));i=e.pendingProps,s=e.memoizedState,r=s.element,lx(n,e),Wc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=jo(Error(Le(423)),e),e=Ig(n,e,i,t,r);break e}else if(i!==r){r=jo(Error(Le(424)),e),e=Ig(n,e,i,t,r);break e}else for(Si=ds(e.stateNode.containerInfo.firstChild),wi=e,Qt=!0,Yi=null,t=ox(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Zo(),i===r){e=kr(n,e,t);break e}ei(n,e,i,t)}e=e.child}return e;case 5:return ux(e),n===null&&Bd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ud(i,r)?o=null:s!==null&&Ud(i,s)&&(e.flags|=32),Dx(n,e),ei(n,e,o,t),e.child;case 6:return n===null&&Bd(e),null;case 13:return Fx(n,e,t);case 4:return L0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Jo(e,null,i,t):ei(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vi(i,r),Cg(n,e,i,r,t);case 7:return ei(n,e,e.pendingProps,t),e.child;case 8:return ei(n,e,e.pendingProps.children,t),e.child;case 12:return ei(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Vt(Gc,i._currentValue),i._currentValue=o,s!==null)if(Ji(s.value,o)){if(s.children===r.children&&!hi.current){e=kr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Lr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Hd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Le(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Hd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}ei(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ho(e,t),r=Fi(r),i=i(r),e.flags|=1,ei(n,e,i,t),e.child;case 14:return i=e.type,r=Vi(i,e.pendingProps),r=Vi(i.type,r),Pg(n,e,i,r,t);case 15:return Ix(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vi(i,r),mc(n,e),e.tag=1,fi(i)?(n=!0,zc(e)):n=!1,Ho(e,t),Cx(e,i,r),Vd(e,i,r,t),Yd(null,e,i,!0,n,t);case 19:return Ox(n,e,t);case 22:return Nx(n,e,t)}throw Error(Le(156,e.tag))};function jx(n,e){return b_(n,e)}function Dw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Di(n,e,t,i){return new Dw(n,e,t,i)}function Y0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Uw(n){if(typeof n=="function")return Y0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===h0)return 11;if(n===f0)return 14}return 2}function vs(n,e){var t=n.alternate;return t===null?(t=Di(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function _c(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Y0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Eo:return ks(t.children,r,s,e);case c0:o=8,r|=8;break;case dd:return n=Di(12,t,e,r|2),n.elementType=dd,n.lanes=s,n;case pd:return n=Di(13,t,e,r),n.elementType=pd,n.lanes=s,n;case md:return n=Di(19,t,e,r),n.elementType=md,n.lanes=s,n;case u_:return Th(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case a_:o=10;break e;case l_:o=9;break e;case h0:o=11;break e;case f0:o=14;break e;case Jr:o=16,i=null;break e}throw Error(Le(130,n==null?n:typeof n,""))}return e=Di(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ks(n,e,t,i){return n=Di(7,n,i,e),n.lanes=t,n}function Th(n,e,t,i){return n=Di(22,n,i,e),n.elementType=u_,n.lanes=t,n.stateNode={isHidden:!1},n}function df(n,e,t){return n=Di(6,n,null,e),n.lanes=t,n}function pf(n,e,t){return e=Di(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function Fw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qh(0),this.expirationTimes=qh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function q0(n,e,t,i,r,s,o,a,l){return n=new Fw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Di(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},P0(s),n}function Ow(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:wo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ey(n){if(!n)return ys;n=n._reactInternals;e:{if(Qs(n)!==n||n.tag!==1)throw Error(Le(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(fi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Le(171))}if(n.tag===1){var t=n.type;if(fi(t))return ex(n,t,e)}return e}function ty(n,e,t,i,r,s,o,a,l){return n=q0(t,i,!0,n,r,s,o,a,l),n.context=ey(null),t=n.current,i=ni(),r=gs(t),s=Lr(i,r),s.callback=e??null,ps(t,s,r),n.current.lanes=r,Vl(n,r,i),di(n,i),n}function bh(n,e,t,i){var r=e.current,s=ni(),o=gs(r);return t=ey(t),e.context===null?e.context=t:e.pendingContext=t,e=Lr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ps(r,e,o),n!==null&&(Zi(n,r,o,s),fc(n,r,o)),o}function Qc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Gg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function $0(n,e){Gg(n,e),(n=n.alternate)&&Gg(n,e)}function kw(){return null}var ny=typeof reportError=="function"?reportError:function(n){console.error(n)};function K0(n){this._internalRoot=n}Ah.prototype.render=K0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Le(409));bh(n,e,null,null)};Ah.prototype.unmount=K0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;qs(function(){bh(null,n,null,null)}),e[Fr]=null}};function Ah(n){this._internalRoot=n}Ah.prototype.unstable_scheduleHydration=function(n){if(n){var e=N_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<ns.length&&e!==0&&e<ns[t].priority;t++);ns.splice(t,0,n),t===0&&U_(n)}};function Z0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Rh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vg(){}function zw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Qc(o);s.call(u)}}var o=ty(e,i,n,0,null,!1,!1,"",Vg);return n._reactRootContainer=o,n[Fr]=o.current,vl(n.nodeType===8?n.parentNode:n),qs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Qc(l);a.call(u)}}var l=q0(n,0,!1,null,null,!1,!1,"",Vg);return n._reactRootContainer=l,n[Fr]=l.current,vl(n.nodeType===8?n.parentNode:n),qs(function(){bh(e,l,t,i)}),l}function Ch(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Qc(o);a.call(l)}}bh(e,o,n,r)}else o=zw(t,e,n,r,i);return Qc(o)}L_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ka(e.pendingLanes);t!==0&&(m0(e,t|1),di(e,cn()),!(Nt&6)&&(ea=cn()+500,Es()))}break;case 13:qs(function(){var i=Or(n,1);if(i!==null){var r=ni();Zi(i,n,1,r)}}),$0(n,1)}};g0=function(n){if(n.tag===13){var e=Or(n,134217728);if(e!==null){var t=ni();Zi(e,n,134217728,t)}$0(n,134217728)}};I_=function(n){if(n.tag===13){var e=gs(n),t=Or(n,e);if(t!==null){var i=ni();Zi(t,n,e,i)}$0(n,e)}};N_=function(){return zt};D_=function(n,e){var t=zt;try{return zt=n,e()}finally{zt=t}};Td=function(n,e,t){switch(e){case"input":if(_d(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=xh(i);if(!r)throw Error(Le(90));h_(i),_d(i,r)}}}break;case"textarea":d_(n,t);break;case"select":e=t.value,e!=null&&Oo(n,!!t.multiple,e,!1)}};y_=V0;M_=qs;var Bw={usingClientEntryPoint:!1,Events:[Xl,Ro,xh,__,x_,V0]},Ma={findFiberByHostInstance:Ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Hw={bundleType:Ma.bundleType,version:Ma.version,rendererPackageName:Ma.rendererPackageName,rendererConfig:Ma.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Br.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=E_(n),n===null?null:n.stateNode},findFiberByHostInstance:Ma.findFiberByHostInstance||kw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vu.isDisabled&&vu.supportsFiber)try{mh=vu.inject(Hw),ur=vu}catch{}}bi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bw;bi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Z0(e))throw Error(Le(200));return Ow(n,e,null,t)};bi.createRoot=function(n,e){if(!Z0(n))throw Error(Le(299));var t=!1,i="",r=ny;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=q0(n,1,!1,null,null,t,!1,i,r),n[Fr]=e.current,vl(n.nodeType===8?n.parentNode:n),new K0(e)};bi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Le(188)):(n=Object.keys(n).join(","),Error(Le(268,n)));return n=E_(e),n=n===null?null:n.stateNode,n};bi.flushSync=function(n){return qs(n)};bi.hydrate=function(n,e,t){if(!Rh(e))throw Error(Le(200));return Ch(null,n,e,!0,t)};bi.hydrateRoot=function(n,e,t){if(!Z0(n))throw Error(Le(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=ny;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=ty(e,null,n,1,t??null,r,!1,s,o),n[Fr]=e.current,vl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ah(e)};bi.render=function(n,e,t){if(!Rh(e))throw Error(Le(200));return Ch(null,n,e,!1,t)};bi.unmountComponentAtNode=function(n){if(!Rh(n))throw Error(Le(40));return n._reactRootContainer?(qs(function(){Ch(null,null,n,!1,function(){n._reactRootContainer=null,n[Fr]=null})}),!0):!1};bi.unstable_batchedUpdates=V0;bi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Rh(t))throw Error(Le(200));if(n==null||n._reactInternals===void 0)throw Error(Le(38));return Ch(n,e,t,!1,i)};bi.version="18.3.1-next-f1338f8080-20240426";function iy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iy)}catch(n){console.error(n)}}iy(),i_.exports=bi;var Gw=i_.exports,ry,Wg=Gw;ry=Wg.createRoot,Wg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const J0="187",Vw=0,Xg=1,Ww=2,xc=1,sy=2,Ba=3,$s=0,ii=1,yn=2,zs=0,tl=1,ta=2,Yg=3,qg=4,Xw=5,So=100,Yw=101,qw=102,$w=103,Kw=104,Zw=200,Jw=201,Qw=202,jw=203,oy=204,ay=205,e2=206,t2=207,n2=208,i2=209,r2=210,s2=211,o2=212,a2=213,l2=214,rp=0,sp=1,op=2,bl=3,ap=4,lp=5,up=6,cp=7,Ph=0,u2=1,c2=2,Ir=0,Q0=1,j0=2,em=3,Lh=4,tm=5,nm=6,im=7,ly=300,na=301,Al=302,mf=303,gf=304,Rl=1e3,Cr=1001,hp=1002,Dn=1003,h2=1004,_u=1005,ci=1006,vf=1007,as=1008,Mi=1009,uy=1010,cy=1011,Cl=1012,rm=1013,dr=1014,qi=1015,ri=1016,sm=1017,om=1018,ia=1020,hy=35902,fy=35899,dy=1021,py=1022,ar=1023,Ms=1026,ls=1027,am=1028,lm=1029,Ks=1030,um=1031,cm=1033,yc=33776,Mc=33777,Sc=33778,wc=33779,fp=35840,dp=35841,pp=35842,mp=35843,gp=36196,vp=37492,_p=37496,xp=37488,yp=37489,jc=37490,Mp=37491,Sp=37808,wp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,Pp=37816,Lp=37817,Ip=37818,Np=37819,Dp=37820,Up=37821,Fp=36492,Op=36494,kp=36495,zp=36283,Bp=36284,eh=36285,Hp=36286,f2=3200,ra=0,d2=1,rs="",_n="srgb",th="srgb-linear",nh="linear",Ot="srgb",_f=7680,p2=519,m2=512,g2=513,v2=514,my=515,_2=516,x2=517,gy=518,vy=519,_y=35044,xf=35048,$g="300 es",$i=2e3,Pl=2001;function y2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ih(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function M2(){const n=ih("canvas");return n.style.display="block",n}const Kg={};function rh(...n){const e="THREE."+n.shift();console.log(e,...n)}function xy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=xy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Lt(...n){n=xy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ec(...n){const e=n.join(" ");e in Kg||(Kg[e]=!0,lt(...n))}function S2(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const w2={[rp]:rp,[op]:up,[ap]:ap,[bl]:lp,[sp]:sp,[up]:op,[cp]:cp,[lp]:bl};class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zg=1234567;const nl=Math.PI/180,Ll=180/Math.PI;function Hr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function hm(n,e){return(n%e+e)%e}function E2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function T2(n,e,t){return n!==e?(t-n)/(e-n):0}function il(n,e,t){return(1-t)*n+t*e}function b2(n,e,t,i){return il(n,e,1-Math.exp(-t*i))}function A2(n,e=1){return e-Math.abs(hm(n,e*2)-e)}function R2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function C2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function P2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L2(n,e){return n+Math.random()*(e-n)}function I2(n){return n*(.5-Math.random())}function N2(n){n!==void 0&&(Zg=n);let e=Zg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D2(n){return n*nl}function U2(n){return n*Ll}function F2(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function O2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function k2(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*p,a*c,a*u);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fm(n,e){if(e.constructor===Float32Array)return n;const t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dm(n,e){if(e.constructor===Float32Array)return n;const t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Il={DEG2RAD:nl,RAD2DEG:Ll,generateUUID:Hr,clamp:yt,euclideanModulo:hm,mapLinear:E2,inverseLerp:T2,lerp:il,damp:b2,pingpong:A2,smoothstep:R2,smootherstep:C2,randInt:P2,randFloat:L2,randFloatSpread:I2,seededRandom:N2,degToRad:D2,radToDeg:U2,isPowerOfTwo:F2,ceilPowerOfTwo:O2,floorPowerOfTwo:yy,setQuaternionFromProperEuler:k2,normalize:dm,denormalize:fm},Pm=class Pm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pm.prototype.isVector2=!0;let de=Pm;class Un{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==p||c!==m){let g=l*f+u*p+c*m+h*x;g<0&&(f=-f,p=-p,m=-m,x=-x,g=-g);let d=1-a;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);d=Math.sin(d*v)/M,a=Math.sin(a*v)/M,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lm=class Lm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lm.prototype.isVector3=!0;let I=Lm;const yf=new I,Jg=new Un,Im=class Im{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],g=r[3],d=r[6],v=r[1],M=r[4],y=r[7],E=r[2],S=r[5],_=r[8];return s[0]=o*x+a*v+l*E,s[3]=o*g+a*M+l*S,s[6]=o*d+a*y+l*_,s[1]=u*x+c*v+h*E,s[4]=u*g+c*M+h*S,s[7]=u*d+c*y+h*_,s[2]=f*x+p*v+m*E,s[5]=f*g+p*M+m*S,s[8]=f*d+p*y+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ec("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return Ec("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return Ec("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Im.prototype.isMatrix3=!0;let ft=Im;const Mf=new ft,Qg=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jg=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z2(){const n={enabled:!0,workingColorSpace:th,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(r.r=Vo(r.r),r.g=Vo(r.g),r.b=Vo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rs?nh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[th]:{primaries:e,whitePoint:i,transfer:nh,toXYZ:Qg,fromXYZ:jg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:Qg,fromXYZ:jg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const Pt=z2();function Nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let io;class B2{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{io===void 0&&(io=ih("canvas")),io.width=e.width,io.height=e.height;const r=io.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=io}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ih("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nr(t[i]/255)*255):t[i]=Nr(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H2=0;class pm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H2++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sf(r[o].image)):s.push(Sf(r[o]))}else s=Sf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Sf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?B2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let G2=0;const wf=new I;class Yn extends js{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,i=Cr,r=Cr,s=ci,o=as,a=ar,l=Mi,u=Yn.DEFAULT_ANISOTROPY,c=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=Hr(),this.name="",this.source=new pm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rl:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rl:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ly;Yn.DEFAULT_ANISOTROPY=1;const Nm=class Nm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(u+1)/2,y=(p+1)/2,E=(d+1)/2,S=(c+f)/4,_=(h+x)/4,w=(m+g)/4;return M>y&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=_/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=w/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-c)/v,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nm.prototype.isVector4=!0;let jt=Nm;class V2 extends js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Yn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new pm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends V2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class My extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W2 extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fh=class fh{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,g)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f+x*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X2,e,Y2)}lookAt(e,t,i){const r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Vr.crossVectors(i,gi),Vr.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Vr.crossVectors(i,gi)),Vr.normalize(),xu.crossVectors(gi,Vr),r[0]=Vr.x,r[4]=xu.x,r[8]=gi.x,r[1]=Vr.y,r[5]=xu.y,r[9]=gi.y,r[2]=Vr.z,r[6]=xu.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],g=i[10],d=i[14],v=i[3],M=i[7],y=i[11],E=i[15],S=r[0],_=r[4],w=r[8],P=r[12],A=r[1],R=r[5],D=r[9],G=r[13],C=r[2],F=r[6],Y=r[10],H=r[14],N=r[3],k=r[7],q=r[11],$=r[15];return s[0]=o*S+a*A+l*C+u*N,s[4]=o*_+a*R+l*F+u*k,s[8]=o*w+a*D+l*Y+u*q,s[12]=o*P+a*G+l*H+u*$,s[1]=c*S+h*A+f*C+p*N,s[5]=c*_+h*R+f*F+p*k,s[9]=c*w+h*D+f*Y+p*q,s[13]=c*P+h*G+f*H+p*$,s[2]=m*S+x*A+g*C+d*N,s[6]=m*_+x*R+g*F+d*k,s[10]=m*w+x*D+g*Y+d*q,s[14]=m*P+x*G+g*H+d*$,s[3]=v*S+M*A+y*C+E*N,s[7]=v*_+M*R+y*F+E*k,s[11]=v*w+M*D+y*Y+E*q,s[15]=v*P+M*G+y*H+E*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],g=e[11],d=e[15],v=l*p-u*f,M=a*p-u*h,y=a*f-l*h,E=o*p-u*c,S=o*f-l*c,_=o*h-a*c;return t*(x*v-g*M+d*y)-i*(m*v-g*E+d*S)+r*(m*M-x*E+d*_)-s*(m*y-x*S+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],g=e[14],d=e[15],v=t*a-i*o,M=t*l-r*o,y=t*u-s*o,E=i*l-r*a,S=i*u-s*a,_=r*u-s*l,w=c*x-h*m,P=c*g-f*m,A=c*d-p*m,R=h*g-f*x,D=h*d-p*x,G=f*d-p*g,C=v*G-M*D+y*R+E*A-S*P+_*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/C;return e[0]=(a*G-l*D+u*R)*F,e[1]=(r*D-i*G-s*R)*F,e[2]=(x*_-g*S+d*E)*F,e[3]=(f*S-h*_-p*E)*F,e[4]=(l*A-o*G-u*P)*F,e[5]=(t*G-r*A+s*P)*F,e[6]=(g*y-m*_-d*M)*F,e[7]=(c*_-f*y+p*M)*F,e[8]=(o*D-a*A+u*w)*F,e[9]=(i*A-t*D-s*w)*F,e[10]=(m*S-x*y+d*v)*F,e[11]=(h*y-c*S-p*v)*F,e[12]=(a*P-o*R-l*w)*F,e[13]=(t*R-i*P+r*w)*F,e[14]=(x*M-m*E-g*v)*F,e[15]=(c*E-h*M+f*v)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,x=o*c,g=o*h,d=a*h,v=l*u,M=l*c,y=l*h,E=i.x,S=i.y,_=i.z;return r[0]=(1-(x+d))*E,r[1]=(p+y)*E,r[2]=(m-M)*E,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(f+d))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(m+M)*_,r[9]=(g-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ro.set(r[0],r[1],r[2]).length();const a=ro.set(r[4],r[5],r[6]).length(),l=ro.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bi.copy(this);const u=1/o,c=1/a,h=1/l;return Bi.elements[0]*=u,Bi.elements[1]*=u,Bi.elements[2]*=u,Bi.elements[4]*=c,Bi.elements[5]*=c,Bi.elements[6]*=c,Bi.elements[8]*=h,Bi.elements[9]*=h,Bi.elements[10]*=h,t.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=$i,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===$i)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Pl)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=$i,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===$i)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Pl)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};fh.prototype.isMatrix4=!0;let Mt=fh;const ro=new I,Bi=new Mt,X2=new I(0,0,0),Y2=new I(1,1,1),Vr=new I,xu=new I,gi=new I,ev=new Mt,tv=new Un;class On{constructor(e=0,t=0,i=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ev.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ev,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tv.setFromEuler(this),this.setFromQuaternion(tv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Sy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q2=0;const nv=new I,so=new Un,vr=new Mt,yu=new I,Sa=new I,$2=new I,K2=new Un,iv=new I(1,0,0),rv=new I(0,1,0),sv=new I(0,0,1),ov={type:"added"},Z2={type:"removed"},oo={type:"childadded",child:null},Ef={type:"childremoved",child:null};class hn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new I,t=new On,i=new Un,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ft}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(iv,e)}rotateY(e){return this.rotateOnAxis(rv,e)}rotateZ(e){return this.rotateOnAxis(sv,e)}translateOnAxis(e,t){return nv.copy(e).applyQuaternion(this.quaternion),this.position.add(nv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iv,e)}translateY(e){return this.translateOnAxis(rv,e)}translateZ(e){return this.translateOnAxis(sv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yu.copy(e):yu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(Sa,yu,this.up):vr.lookAt(yu,Sa,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(vr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ov),oo.child=e,this.dispatchEvent(oo),oo.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z2),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ov),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,$2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,K2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new I(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J2={type:"move"};class Tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),d=this._getHandJoint(u,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const wy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Mu={h:0,s:0,l:0};function bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=hm(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=wy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Pt.workingToColorSpace(Wn.copy(this),e),Math.round(yt(Wn.r*255,0,255))*65536+Math.round(yt(Wn.g*255,0,255))*256+Math.round(yt(Wn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=_n){Pt.workingToColorSpace(Wn.copy(this),e);const t=Wn.r,i=Wn.g,r=Wn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Mu);const i=il(Wr.h,Mu.h,t),r=il(Wr.s,Mu.s,t),s=il(Wr.l,Mu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new Te;Te.NAMES=wy;class mm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new mm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gm extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Hi=new I,_r=new I,Af=new I,xr=new I,ao=new I,lo=new I,av=new I,Rf=new I,Cf=new I,Pf=new I,Lf=new jt,If=new jt,Nf=new jt;class Ni{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hi.subVectors(r,t),_r.subVectors(i,t),Af.subVectors(e,t);const o=Hi.dot(Hi),a=Hi.dot(_r),l=Hi.dot(Af),u=_r.dot(_r),c=_r.dot(Af),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(o,xr.y),l.addScaledVector(a,xr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Lf.setScalar(0),If.setScalar(0),Nf.setScalar(0),Lf.fromBufferAttribute(e,t),If.fromBufferAttribute(e,i),Nf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lf,s.x),o.addScaledVector(If,s.y),o.addScaledVector(Nf,s.z),o}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),_r.subVectors(e,t),Hi.cross(_r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Hi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ni.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ao.subVectors(r,i),lo.subVectors(s,i),Rf.subVectors(e,i);const l=ao.dot(Rf),u=lo.dot(Rf);if(l<=0&&u<=0)return t.copy(i);Cf.subVectors(e,r);const c=ao.dot(Cf),h=lo.dot(Cf);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(ao,o);Pf.subVectors(e,s);const p=ao.dot(Pf),m=lo.dot(Pf);if(m>=0&&p<=m)return t.copy(s);const x=p*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(lo,a);const g=c*m-p*h;if(g<=0&&h-c>=0&&p-m>=0)return av.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(av,a);const d=1/(g+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ts{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(s,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Su.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Su.copy(i.boundingBox)),Su.applyMatrix4(e.matrixWorld),this.union(Su)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),wu.subVectors(this.max,wa),uo.subVectors(e.a,wa),co.subVectors(e.b,wa),ho.subVectors(e.c,wa),Xr.subVectors(co,uo),Yr.subVectors(ho,co),bs.subVectors(uo,ho);let t=[0,-Xr.z,Xr.y,0,-Yr.z,Yr.y,0,-bs.z,bs.y,Xr.z,0,-Xr.x,Yr.z,0,-Yr.x,bs.z,0,-bs.x,-Xr.y,Xr.x,0,-Yr.y,Yr.x,0,-bs.y,bs.x,0];return!Df(t,uo,co,ho,wu)||(t=[1,0,0,0,1,0,0,0,1],!Df(t,uo,co,ho,wu))?!1:(Eu.crossVectors(Xr,Yr),t=[Eu.x,Eu.y,Eu.z],Df(t,uo,co,ho,wu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yr=[new I,new I,new I,new I,new I,new I,new I,new I],Gi=new I,Su=new Ts,uo=new I,co=new I,ho=new I,Xr=new I,Yr=new I,bs=new I,wa=new I,wu=new I,Eu=new I,As=new I;function Df(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){As.fromArray(n,s);const a=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),u=t.dot(As),c=i.dot(As);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const fn=new I,Tu=new de;let Q2=0;class Yt extends js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_y,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?Ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tu.fromBufferAttribute(this,t),Tu.applyMatrix3(e),this.setXY(t,Tu.x,Tu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dm(e,this.array)}}class Ey extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ty extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const j2=new Ts,Ea=new I,Uf=new I;class eo{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):j2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);const t=Ea.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Uf)),this.expandByPoint(Ea.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eE=0;const Ri=new Mt,Ff=new hn,fo=new I,vi=new Ts,Ta=new Ts,Tn=new I;class $t extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y2(e)?Ty:Ey)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ft().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Ff.lookAt(e),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(vi.min,Ta.min),vi.expandByPoint(Tn),Tn.addVectors(vi.max,Ta.max),vi.expandByPoint(Tn)):(vi.expandByPoint(Ta.min),vi.expandByPoint(Ta.max))}vi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Tn.fromBufferAttribute(a,u),l&&(fo.fromBufferAttribute(e,u),Tn.add(fo)),r=Math.max(r,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new I,l[P]=new I;const c=new I,h=new I,f=new I,p=new de,m=new de,x=new de,g=new I,d=new I;function v(P,A,R){u[P]=u[A]=u[R]=1,c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,R),h.sub(c),f.sub(c),m.sub(p),x.sub(p);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(D),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(D),a[P].add(g),a[A].add(g),a[R].add(g),l[P].add(d),l[A].add(d),l[R].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,A=M.length;P<A;++P){const R=M[P],D=R.start,G=R.count;for(let C=D,F=D+G;C<F;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new I,E=new I,S=new I,_=new I;function w(P){S.fromBufferAttribute(r,P),_.copy(S);const A=a[P];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(_,A);const D=E.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,A=i.count;P<A;++P)u[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Yt(f,c,h)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_y,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function lv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const $n=new I;class sh{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){rh("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rh("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dm(e,this.data.array)}}const Of=new I,nE=new I,iE=new ft;class jr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Of.subVectors(i,t).cross(nE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Of),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||iE.getNormalMatrix(e),r=this.coplanarPoint(Of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rE=0;class Qi extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=tl,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oy,this.blendDst=ay,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_f,this.stencilZFail=_f,this.stencilZPass=_f,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class by extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let po;const ba=new I,mo=new I,go=new I,vo=new de,Aa=new de,Ay=new Mt,bu=new I,Ra=new I,Au=new I,uv=new de,kf=new de,cv=new de;class sE extends hn{constructor(e=new by){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new $t;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tE(t,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new sh(i,3,0,!1)),po.setAttribute("uv",new sh(i,2,3,!1))}this.geometry=po,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),Ay.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Ru(bu.set(-.5,-.5,0),go,o,mo,r,s),Ru(Ra.set(.5,-.5,0),go,o,mo,r,s),Ru(Au.set(.5,.5,0),go,o,mo,r,s),uv.set(0,0),kf.set(1,0),cv.set(1,1);let a=e.ray.intersectTriangle(bu,Ra,Au,!1,ba);if(a===null&&(Ru(Ra.set(-.5,.5,0),go,o,mo,r,s),kf.set(0,1),a=e.ray.intersectTriangle(bu,Au,Ra,!1,ba),a===null))return;const l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:Ni.getInterpolation(ba,bu,Ra,Au,uv,kf,cv,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ru(n,e,t,i,r,s){vo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Aa.x=s*vo.x-r*vo.y,Aa.y=r*vo.x+s*vo.y):Aa.copy(vo),n.copy(e),n.x+=Aa.x,n.y+=Aa.y,n.applyMatrix4(Ay)}const Mr=new I,zf=new I,Cu=new I,Pu=new I;class vm{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zf.copy(e).add(t).multiplyScalar(.5),Cu.copy(t).sub(e).normalize(),Pu.copy(this.origin).sub(zf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Cu),a=Pu.dot(this.direction),l=-Pu.dot(Cu),u=Pu.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const x=1/c;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zf).addScaledVector(Cu,f),p}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);const i=Mr.dot(this.direction),r=Mr.dot(Mr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,d=i.x-o.x,v=i.y-o.y,M=i.z-o.z,y=Math.abs(l),E=Math.abs(u),S=Math.abs(c);let _,w,P,A,R,D,G,C,F,Y,H,N;if(y>=E&&y>=S?(P=l,D=h,F=m,N=d,l>=0?(_=u,w=c,A=f,R=p,G=x,C=g,Y=v,H=M):(_=c,w=u,A=p,R=f,G=g,C=x,Y=M,H=v)):E>=S?(P=u,D=f,F=x,N=v,u>=0?(_=c,w=l,A=p,R=h,G=g,C=m,Y=M,H=d):(_=l,w=c,A=h,R=p,G=m,C=g,Y=d,H=M)):(P=c,D=p,F=g,N=M,c>=0?(_=l,w=u,A=h,R=f,G=m,C=x,Y=d,H=v):(_=u,w=l,A=f,R=h,G=x,C=m,Y=v,H=d)),P===0)return null;const k=_/P,q=w/P,$=1/P,ee=A-k*D,De=R-q*D,j=G-k*F,Me=C-q*F,Oe=Y-k*N,ge=H-q*N,Se=Oe*Me-ge*j,Ye=ee*ge-De*Oe,bt=j*De-Me*ee;if(r){if(Se<0||Ye<0||bt<0)return null}else if((Se<0||Ye<0||bt<0)&&(Se>0||Ye>0||bt>0))return null;const qe=Se+Ye+bt;if(qe===0)return null;const it=$*(Se*D+Ye*F+bt*N);return(qe>0?it<0:it>0)?null:this.at(it/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class to extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hv=new Mt,Rs=new vm,Lu=new eo,fv=new I,Iu=new I,Nu=new I,Du=new I,Bf=new I,Uu=new I,dv=new I,Fu=new I;class dt extends hn{constructor(e=new $t,t=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Uu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Bf.fromBufferAttribute(h,e),o?Uu.addScaledVector(Bf,c):Uu.addScaledVector(Bf.sub(t),c))}t.add(Uu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lu.copy(i.boundingSphere),Lu.applyMatrix4(s),Rs.copy(e.ray).recast(e.near),!(Lu.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Lu,fv)===null||Rs.origin.distanceToSquared(fv)>(e.far-e.near)**2))&&(hv.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(hv),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,E=M;y<E;y+=3){const S=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);r=Ou(this,d,e,i,u,c,h,S,_,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);r=Ou(this,o,e,i,u,c,h,v,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,E=M;y<E;y+=3){const S=y,_=y+1,w=y+2;r=Ou(this,d,e,i,u,c,h,S,_,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=g,M=g+1,y=g+2;r=Ou(this,o,e,i,u,c,h,v,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function oE(n,e,t,i,r,s,o,a){let l;if(e.side===ii?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===$s,a),l===null)return null;Fu.copy(a),Fu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Fu);return u<t.near||u>t.far?null:{distance:u,point:Fu.clone(),object:n}}function Ou(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Iu),n.getVertexPosition(l,Nu),n.getVertexPosition(u,Du);const c=oE(n,e,t,i,Iu,Nu,Du,dv);if(c){const h=new I;Ni.getBarycoord(dv,Iu,Nu,Du,h),r&&(c.uv=Ni.getInterpolatedAttribute(r,a,l,u,h,new de)),s&&(c.uv1=Ni.getInterpolatedAttribute(s,a,l,u,h,new de)),o&&(c.normal=Ni.getInterpolatedAttribute(o,a,l,u,h,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new I,materialIndex:0};Ni.getNormal(Iu,Nu,Du,f.normal),c.face=f,c.barycoord=h}return c}class Ry extends Yn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Dn,c=Dn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pv extends Yt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _o=new Mt,mv=new Mt,ku=[],gv=new Ts,aE=new Mt,Ca=new dt,Pa=new eo;class hr extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pv(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,aE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),gv.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(gv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),Pa.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_o),mv.multiplyMatrices(i,_o),Ca.matrixWorld=mv,Ca.raycast(e,ku);for(let o=0,a=ku.length;o<a;o++){const l=ku[o];l.instanceId=s,l.object=this,t.push(l)}ku.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ry(new Float32Array(r*this.count),r,this.count,am,qi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cs=new eo,lE=new de(.5,.5),zu=new I;class Nl{constructor(e=new jr,t=new jr,i=new jr,r=new jr,s=new jr,o=new jr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],g=s[10],d=s[11],v=s[12],M=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,d-m,E-v).normalize(),r[1].setComponents(u+o,p+c,d+m,E+v).normalize(),r[2].setComponents(u+a,p+h,d+x,E+M).normalize(),r[3].setComponents(u-a,p-h,d-x,E-M).normalize(),i)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(u-l,p-f,d-g,E-y).normalize();else if(r[4].setComponents(u-l,p-f,d-g,E-y).normalize(),t===$i)r[5].setComponents(u+l,p+f,d+g,E+y).normalize();else if(t===Pl)r[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);const t=lE.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(zu.x=r.normal.x>0?e.max.x:e.min.x,zu.y=r.normal.y>0?e.max.y:e.min.y,zu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vv=new Mt;class _m{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];vv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Nl),i[r].setFromProjectionMatrix(vv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Nl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new _m().copy(this)}}class uE extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oh=new I,ah=new I,_v=new Mt,La=new vm,Bu=new eo,Hf=new I,xv=new I;class cE extends hn{constructor(e=new $t,t=new uE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)oh.fromBufferAttribute(t,r-1),ah.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=oh.distanceTo(ah);e.setAttribute("lineDistance",new mt(i,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bu.copy(i.boundingSphere),Bu.applyMatrix4(r),Bu.radius+=s,e.ray.intersectsSphere(Bu)===!1)return;_v.copy(r).invert(),La.copy(e.ray).applyMatrix4(_v);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=u){const d=c.getX(x),v=c.getX(x+1),M=Hu(this,e,La,l,d,v,x);M&&t.push(M)}if(this.isLineLoop){const x=c.getX(m-1),g=c.getX(p),d=Hu(this,e,La,l,x,g,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=u){const d=Hu(this,e,La,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){const x=Hu(this,e,La,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hu(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(oh.fromBufferAttribute(a,r),ah.fromBufferAttribute(a,s),t.distanceSqToSegment(oh,ah,Hf,xv)>i)return;Hf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Hf);if(!(u<e.near||u>e.far))return{distance:u,point:xv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const yv=new I,Mv=new I;class hE extends cE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)yv.fromBufferAttribute(t,r),Mv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+yv.distanceTo(Mv);e.setAttribute("lineDistance",new mt(i,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fE extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sv=new Mt,Gp=new vm,Gu=new eo,Vu=new I;class Cy extends hn{constructor(e=new $t,t=new fE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gu.copy(i.boundingSphere),Gu.applyMatrix4(r),Gu.radius+=s,e.ray.intersectsSphere(Gu)===!1)return;Sv.copy(r).invert(),Gp.copy(e.ray).applyMatrix4(Sv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,x=p;m<x;m++){const g=u.getX(m);Vu.fromBufferAttribute(h,g),wv(Vu,g,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Vu.fromBufferAttribute(h,m),wv(Vu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wv(n,e,t,i,r,s,o){const a=Gp.distanceSqToPoint(n);if(a<t){const l=new I;Gp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Py extends Yn{constructor(e=[],t=na,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nh extends Yn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa extends Yn{constructor(e,t,i=dr,r,s,o,a=Dn,l=Dn,u,c=Ms,h=1){if(c!==Ms&&c!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ly extends sa{constructor(e,t=dr,i=na,r,s,o=Dn,a=Dn,l,u=Ms){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Iy extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends $t{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2));function m(x,g,d,v,M,y,E,S,_,w,P){const A=y/_,R=E/w,D=y/2,G=E/2,C=S/2,F=_+1,Y=w+1;let H=0,N=0;const k=new I;for(let q=0;q<Y;q++){const $=q*R-G;for(let ee=0;ee<F;ee++){const De=ee*A-D;k[x]=De*v,k[g]=$*M,k[d]=C,u.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[d]=S>0?1:-1,c.push(k.x,k.y,k.z),h.push(ee/_),h.push(1-q/w),H+=1}}for(let q=0;q<w;q++)for(let $=0;$<_;$++){const ee=f+$+F*q,De=f+$+F*(q+1),j=f+($+1)+F*(q+1),Me=f+($+1)+F*q;l.push(ee,De,Me),l.push(De,j,Me),N+=6}a.addGroup(p,N,P),p+=N,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bs extends $t{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=i*2+s,x=r+1,g=new I,d=new I;for(let v=0;v<=m;v++){let M=0,y=0,E=0,S=0;if(v<=i){const P=v/i,A=P*Math.PI/2;y=-c-e*Math.cos(A),E=e*Math.sin(A),S=-e*Math.cos(A),M=P*h}else if(v<=i+s){const P=(v-i)/s;y=-c+P*t,E=e,S=0,M=h+P*f}else{const P=(v-i-s)/i,A=P*Math.PI/2;y=c+e*Math.sin(A),E=e*Math.cos(A),S=e*Math.sin(A),M=h+f+P*h}const _=Math.max(0,Math.min(1,M/p));let w=0;v===0?w=.5/r:v===m&&(w=-.5/r);for(let P=0;P<=r;P++){const A=P/r,R=A*Math.PI*2,D=Math.sin(R),G=Math.cos(R);d.x=-E*G,d.y=y,d.z=E*D,a.push(d.x,d.y,d.z),g.set(-E*G,S,E*D),g.normalize(),l.push(g.x,g.y,g.z),u.push(A+w,_)}if(v>0){const P=(v-1)*x;for(let A=0;A<r;A++){const R=P+A,D=P+A+1,G=v*x+A,C=v*x+A+1;o.push(R,D,G),o.push(D,C,G)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Wo extends $t{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new I,c=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends $t{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const x=[],g=i/2;let d=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function v(){const y=new I,E=new I;let S=0;const _=(t-e)/i;for(let w=0;w<=s;w++){const P=[],A=w/s,R=A*(t-e)+e;for(let D=0;D<=r;D++){const G=D/r,C=G*l+a,F=Math.sin(C),Y=Math.cos(C);E.x=R*F,E.y=-A*i+g,E.z=R*Y,h.push(E.x,E.y,E.z),y.set(F,_,Y).normalize(),f.push(y.x,y.y,y.z),p.push(G,1-A),P.push(m++)}x.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const A=x[P][w],R=x[P+1][w],D=x[P+1][w+1],G=x[P][w+1];(e>0||P!==0)&&(c.push(A,R,G),S+=3),(t>0||P!==s-1)&&(c.push(R,D,G),S+=3)}u.addGroup(d,S,0),d+=S}function M(y){const E=m,S=new de,_=new I;let w=0;const P=y===!0?e:t,A=y===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,g*A,0),f.push(0,A,0),p.push(.5,.5),m++;const R=m;for(let D=0;D<=r;D++){const C=D/r*l+a,F=Math.cos(C),Y=Math.sin(C);_.x=P*Y,_.y=g*A,_.z=P*F,h.push(_.x,_.y,_.z),f.push(0,A,0),S.x=F*.5+.5,S.y=Y*.5*A+.5,p.push(S.x,S.y),m++}for(let D=0;D<r;D++){const G=E+D,C=R+D;y===!0?c.push(C,C+1,G):c.push(C+1,C,G),w+=3}u.addGroup(d,w,y===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pr extends Ct{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new pr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xm extends $t{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new I,y=new I,E=new I;for(let S=0;S<t.length;S+=3)p(t[S+0],M),p(t[S+1],y),p(t[S+2],E),l(M,y,E,v)}function l(v,M,y,E){const S=E+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const P=v.clone().lerp(y,w/S),A=M.clone().lerp(y,w/S),R=S-w;for(let D=0;D<=R;D++)D===0&&w===S?_[w][D]=P:_[w][D]=P.clone().lerp(A,D/R)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){const A=Math.floor(P/2);P%2===0?(f(_[w][A+1]),f(_[w+1][A]),f(_[w][A])):(f(_[w][A+1]),f(_[w+1][A+1]),f(_[w+1][A]))}}function u(v){const M=new I;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function c(){const v=new I;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const y=g(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(y,1-E)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){const M=o[v+0],y=o[v+2],E=o[v+4],S=Math.max(M,y,E),_=Math.min(M,y,E);S>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,M){const y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){const v=new I,M=new I,y=new I,E=new I,S=new de,_=new de,w=new de;for(let P=0,A=0;P<s.length;P+=9,A+=6){v.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),S.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),E.copy(v).add(M).add(y).divideScalar(3);const R=g(E);x(S,A+0,v,R),x(_,A+2,M,R),x(w,A+4,y,R)}}function x(v,M,y,E){E<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xm(e.vertices,e.indices,e.radius,e.detail)}}class mr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new Mt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(yt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(yt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ym extends mr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dE extends ym{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Ev=new I,Tv=new I,Gf=new Mm,Vf=new Mm,Wf=new Mm;class pE extends mr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Tv.subVectors(r[0],r[1]).add(r[0]),u=Tv);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Ev.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ev),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Gf.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,x,g),Vf.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,x,g),Wf.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,x,g)}else this.curveType==="catmullrom"&&(Gf.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Vf.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Wf.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Gf.calc(l),Vf.calc(l),Wf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function mE(n,e){const t=1-n;return t*t*e}function gE(n,e){return 2*(1-n)*n*e}function vE(n,e){return n*n*e}function rl(n,e,t,i){return mE(n,e)+gE(n,t)+vE(n,i)}function _E(n,e){const t=1-n;return t*t*t*e}function xE(n,e){const t=1-n;return 3*t*t*n*e}function yE(n,e){return 3*(1-n)*n*n*e}function ME(n,e){return n*n*n*e}function sl(n,e,t,i,r){return _E(n,e)+xE(n,t)+yE(n,i)+ME(n,r)}class Ny extends mr{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sl(e,r.x,s.x,o.x,a.x),sl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class SE extends mr{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sl(e,r.x,s.x,o.x,a.x),sl(e,r.y,s.y,o.y,a.y),sl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dy extends mr{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wE extends mr{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uy extends mr{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(rl(e,r.x,s.x,o.x),rl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class EE extends mr{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(rl(e,r.x,s.x,o.x),rl(e,r.y,s.y,o.y),rl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fy extends mr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(bv(a,l.x,u.x,c.x,h.x),bv(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var Vp=Object.freeze({__proto__:null,ArcCurve:dE,CatmullRomCurve3:pE,CubicBezierCurve:Ny,CubicBezierCurve3:SE,EllipseCurve:ym,LineCurve:Dy,LineCurve3:wE,QuadraticBezierCurve:Uy,QuadraticBezierCurve3:EE,SplineCurve:Fy});class TE extends mr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Vp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Wp extends TE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Dy(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Uy(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ny(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Fy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new ym(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ql extends Wp{constructor(e){super(e),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Wp().fromJSON(r))}return this}}function bE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Oy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=LE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Dl(s,o,t,a,l,u,0),o}function Oy(n,e,t,i,r){let s;if(r===GE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Av(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Av(o/i|0,n[o],n[o+1],s);return s&&oa(s,s.next)&&(Fl(s),s=s.next),s}function Zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oa(t,t.next)||sn(t.prev,t,t.next)===0)){if(Fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Dl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&FE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?RE(n,i,r,s):AE(n)){e.push(l.i,n.i,u.i),Fl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=CE(Zs(n),e),Dl(n,e,t,i,r,s,2)):o===2&&PE(n,e,t,i,r,s):Dl(Zs(n),e,t,i,r,s,1);break}}}function AE(n){const e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&Ha(r,a,s,l,o,u,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function RE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(sn(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),x=Math.max(a,l,u),g=Math.max(c,h,f),d=Xp(p,m,e,t,i),v=Xp(x,g,e,t,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=d&&y&&y.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Ha(a,c,l,h,u,f,M.x,M.y)&&sn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Ha(a,c,l,h,u,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Ha(a,c,l,h,u,f,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Ha(a,c,l,h,u,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function CE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!oa(i,r)&&zy(i,t,t.next,r)&&Ul(i,r)&&Ul(r,i)&&(e.push(i.i,t.i,r.i),Fl(t),Fl(t.next),t=n=r),t=t.next}while(t!==n);return Zs(t)}function PE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zE(o,a)){let l=By(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Dl(o,e,t,i,r,s,0),Dl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function LE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Oy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(kE(u))}r.sort(IE);for(let s=0;s<r.length;s++)t=NE(r[s],t);return t}function IE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function NE(n,e){const t=DE(n,e);if(!t)return e;const i=By(t,n);return Zs(i,i.next),Zs(t,t.next)}function DE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(oa(n,t))return t;do{if(oa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ky(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ul(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&UE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function UE(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function FE(n,e,t,i){let r=n;do r.z===0&&(r.z=Xp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,OE(r)}function OE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Xp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function kE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ky(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ha(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ky(n,e,t,i,r,s,o,a)}function zE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!BE(n,e)&&(Ul(n,e)&&Ul(e,n)&&HE(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||oa(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oa(n,e){return n.x===e.x&&n.y===e.y}function zy(n,e,t,i){const r=Xu(sn(n,e,t)),s=Xu(sn(n,e,i)),o=Xu(sn(t,i,n)),a=Xu(sn(t,i,e));return!!(r!==s&&o!==a||r===0&&Wu(n,t,e)||s===0&&Wu(n,i,e)||o===0&&Wu(t,n,i)||a===0&&Wu(t,e,i))}function Wu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xu(n){return n>0?1:n<0?-1:0}function BE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ul(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function HE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function By(n,e){const t=Yp(n.i,n.x,n.y),i=Yp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Av(n,e,t,i){const r=Yp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function GE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class VE{static triangulate(e,t,i=2){return bE(e,t,i)}}class Pr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Pr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Rv(e),Cv(i,e);let o=e.length;t.forEach(Rv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Cv(i,t[l]);const a=VE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Rv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Dh extends $t{constructor(e=new ql([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:WE;let M,y=!1,E,S,_,w;if(d){M=d.getSpacedPoints(c),y=!0,f=!1;const oe=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(c,oe),S=new I,_=new I,w=new I}f||(g=0,p=0,m=0,x=0);const P=a.extractPoints(u);let A=P.shape;const R=P.holes;if(!Pr.isClockWise(A)){A=A.reverse();for(let oe=0,Re=R.length;oe<Re;oe++){const _e=R[oe];Pr.isClockWise(_e)&&(R[oe]=_e.reverse())}}function G(oe){const _e=10000000000000001e-36;let pe=oe[0];for(let be=1;be<=oe.length;be++){const tt=be%oe.length,We=oe[tt],ot=We.x-pe.x,at=We.y-pe.y,ut=ot*ot+at*at,V=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(pe.x),Math.abs(pe.y)),Dt=_e*V*V;if(ut<=Dt){oe.splice(tt,1),be--;continue}pe=We}}G(A),R.forEach(G);const C=R.length,F=A;for(let oe=0;oe<C;oe++){const Re=R[oe];A=A.concat(Re)}function Y(oe,Re,_e){return Re||Lt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Re,_e)}const H=A.length;function N(oe,Re,_e){let pe,be,tt;const We=oe.x-Re.x,ot=oe.y-Re.y,at=_e.x-oe.x,ut=_e.y-oe.y,V=We*We+ot*ot,Dt=We*ut-ot*at;if(Math.abs(Dt)>Number.EPSILON){const rt=Math.sqrt(V),pt=Math.sqrt(at*at+ut*ut),Ce=Re.x-ot/rt,St=Re.y+We/rt,ze=_e.x-ut/pt,Qe=_e.y+at/pt,L=((ze-Ce)*ut-(Qe-St)*at)/(We*ut-ot*at);pe=Ce+We*L-oe.x,be=St+ot*L-oe.y;const T=pe*pe+be*be;if(T<=2)return new de(pe,be);tt=Math.sqrt(T/2)}else{let rt=!1;We>Number.EPSILON?at>Number.EPSILON&&(rt=!0):We<-Number.EPSILON?at<-Number.EPSILON&&(rt=!0):Math.sign(ot)===Math.sign(ut)&&(rt=!0),rt?(pe=-ot,be=We,tt=Math.sqrt(V)):(pe=We,be=ot,tt=Math.sqrt(V/2))}return new de(pe/tt,be/tt)}const k=[];for(let oe=0,Re=F.length,_e=Re-1,pe=oe+1;oe<Re;oe++,_e++,pe++)_e===Re&&(_e=0),pe===Re&&(pe=0),k[oe]=N(F[oe],F[_e],F[pe]);const q=[];let $,ee=k.concat();for(let oe=0,Re=C;oe<Re;oe++){const _e=R[oe];$=[];for(let pe=0,be=_e.length,tt=be-1,We=pe+1;pe<be;pe++,tt++,We++)tt===be&&(tt=0),We===be&&(We=0),$[pe]=N(_e[pe],_e[tt],_e[We]);q.push($),ee=ee.concat($)}let De;if(g===0)De=Pr.triangulateShape(F,R);else{const oe=[],Re=[];for(let _e=0;_e<g;_e++){const pe=_e/g,be=p*Math.cos(pe*Math.PI/2),tt=m*Math.sin(pe*Math.PI/2)+x;for(let We=0,ot=F.length;We<ot;We++){const at=Y(F[We],k[We],tt);Ye(at.x,at.y,-be),pe===0&&oe.push(at)}for(let We=0,ot=C;We<ot;We++){const at=R[We];$=q[We];const ut=[];for(let V=0,Dt=at.length;V<Dt;V++){const rt=Y(at[V],$[V],tt);Ye(rt.x,rt.y,-be),pe===0&&ut.push(rt)}pe===0&&Re.push(ut)}}De=Pr.triangulateShape(oe,Re)}const j=De.length,Me=m+x;for(let oe=0;oe<H;oe++){const Re=f?Y(A[oe],ee[oe],Me):A[oe];y?(_.copy(E.normals[0]).multiplyScalar(Re.x),S.copy(E.binormals[0]).multiplyScalar(Re.y),w.copy(M[0]).add(_).add(S),Ye(w.x,w.y,w.z)):Ye(Re.x,Re.y,0)}for(let oe=1;oe<=c;oe++)for(let Re=0;Re<H;Re++){const _e=f?Y(A[Re],ee[Re],Me):A[Re];y?(_.copy(E.normals[oe]).multiplyScalar(_e.x),S.copy(E.binormals[oe]).multiplyScalar(_e.y),w.copy(M[oe]).add(_).add(S),Ye(w.x,w.y,w.z)):Ye(_e.x,_e.y,h/c*oe)}for(let oe=g-1;oe>=0;oe--){const Re=oe/g,_e=p*Math.cos(Re*Math.PI/2),pe=m*Math.sin(Re*Math.PI/2)+x;for(let be=0,tt=F.length;be<tt;be++){const We=Y(F[be],k[be],pe);Ye(We.x,We.y,h+_e)}for(let be=0,tt=R.length;be<tt;be++){const We=R[be];$=q[be];for(let ot=0,at=We.length;ot<at;ot++){const ut=Y(We[ot],$[ot],pe);y?Ye(ut.x,ut.y+M[c-1].y,M[c-1].x+_e):Ye(ut.x,ut.y,h+_e)}}}Oe(),ge();function Oe(){const oe=r.length/3;if(f){let Re=0,_e=H*Re;for(let pe=0;pe<j;pe++){const be=De[pe];bt(be[2]+_e,be[1]+_e,be[0]+_e)}Re=c+g*2,_e=H*Re;for(let pe=0;pe<j;pe++){const be=De[pe];bt(be[0]+_e,be[1]+_e,be[2]+_e)}}else{for(let Re=0;Re<j;Re++){const _e=De[Re];bt(_e[2],_e[1],_e[0])}for(let Re=0;Re<j;Re++){const _e=De[Re];bt(_e[0]+H*c,_e[1]+H*c,_e[2]+H*c)}}i.addGroup(oe,r.length/3-oe,0)}function ge(){const oe=r.length/3;let Re=0;Se(F,Re),Re+=F.length;for(let _e=0,pe=R.length;_e<pe;_e++){const be=R[_e];Se(be,Re),Re+=be.length}i.addGroup(oe,r.length/3-oe,1)}function Se(oe,Re){let _e=oe.length;for(;--_e>=0;){const pe=_e;let be=_e-1;be<0&&(be=oe.length-1);for(let tt=0,We=c+g*2;tt<We;tt++){const ot=H*tt,at=H*(tt+1),ut=Re+pe+ot,V=Re+be+ot,Dt=Re+be+at,rt=Re+pe+at;qe(ut,V,Dt,rt)}}}function Ye(oe,Re,_e){l.push(oe),l.push(Re),l.push(_e)}function bt(oe,Re,_e){it(oe),it(Re),it(_e);const pe=r.length/3,be=v.generateTopUV(i,r,pe-3,pe-2,pe-1);nt(be[0]),nt(be[1]),nt(be[2])}function qe(oe,Re,_e,pe){it(oe),it(Re),it(pe),it(Re),it(_e),it(pe);const be=r.length/3,tt=v.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);nt(tt[0]),nt(tt[1]),nt(tt[3]),nt(tt[1]),nt(tt[2]),nt(tt[3])}function it(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function nt(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return XE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vp[r.type]().fromJSON(r)),new Dh(i,e.options)}}const WE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new de(s,o),new de(a,l),new de(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new de(o,1-l),new de(u,1-h),new de(f,1-m),new de(x,1-d)]:[new de(a,1-l),new de(c,1-h),new de(p,1-m),new de(g,1-d)]}};function XE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zr extends xm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zr(e.radius,e.detail)}}class Hs extends $t{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=yt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new I,f=new de,p=new I,m=new I,x=new I;let g=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=t;v++){const M=i+v*c*r,y=Math.sin(M),E=Math.cos(M);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*E,o.push(h.x,h.y,h.z),f.x=v/t,f.y=S/(e.length-1),a.push(f.x,f.y);const _=l[3*S+0]*y,w=l[3*S+1],P=l[3*S+0]*E;u.push(_,w,P)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const y=M+v*e.length,E=y,S=y+e.length,_=y+e.length+1,w=y+1;s.push(E,S,w),s.push(_,w,S)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.points,e.segments,e.phiStart,e.phiLength)}}class Nn extends $t{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],x=[],g=[];for(let d=0;d<c;d++){const v=d*f-o;for(let M=0;M<u;M++){const y=M*h-s;m.push(y,-v,0),x.push(0,0,1),g.push(M/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const M=v+u*d,y=v+u*(d+1),E=v+1+u*(d+1),S=v+1+u*d;p.push(M,y,S),p.push(y,E,S)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class $l extends $t{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new I,m=new de;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const d=s+g/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let x=0;x<r;x++){const g=x*(i+1);for(let d=0;d<i;d++){const v=d+g,M=v,y=v+i+1,E=v+i+2,S=v+1;a.push(M,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Sm extends $t{constructor(e=new ql([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(s,3)),this.setAttribute("uv",new mt(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let p=f.shape;const m=f.holes;Pr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const v=m[g];Pr.isClockWise(v)===!0&&(m[g]=v.reverse())}const x=Pr.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const v=m[g];p=p.concat(v)}for(let g=0,d=p.length;g<d;g++){const v=p[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,d=x.length;g<d;g++){const v=x[g],M=v[0]+h,y=v[1]+h,E=v[2]+h;i.push(M,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return YE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Sm(i,e.curveSegments)}}function YE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Jt extends $t{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new I,f=new I,p=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){const v=[],M=d/i,y=o+M*a,E=e*Math.cos(y),S=Math.sqrt(e*e-E*E);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const P=w/t,A=r+P*s;h.x=-S*Math.cos(A),h.y=E,h.z=S*Math.sin(A),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-M),v.push(u++)}c.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const M=c[d][v+1],y=c[d][v],E=c[d+1][v],S=c[d+1][v+1];(d!==0||o>0)&&p.push(M,y,S),(d!==i-1||l<Math.PI)&&p.push(y,E,S)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xo extends $t{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new I,p=new I,m=new I;for(let x=0;x<=i;x++){const g=o+x/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){const d=(r+1)*x+g-1,v=(r+1)*(x-1)+g-1,M=(r+1)*(x-1)+g,y=(r+1)*x+g;l.push(d,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function aa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Pv(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Pv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jn(n){const e={};for(let t=0;t<n.length;t++){const i=aa(n[t]);for(const r in i)e[r]=i[r]}return e}function Pv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const Ol={clone:aa,merge:Jn};var $E=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$E,this.fragmentShader=KE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=qE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ft().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Gy extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ht extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ZE extends Qi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lv extends Qi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class JE extends Qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class QE extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jE extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uh extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Vy extends Uh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xf=new Mt,Iv=new I,Nv=new I;class Wy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Iv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iv),Nv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Pl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new I,qu=new Un,tr=new I;class Xy extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yu,qu,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,qu,tr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Yu,qu,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,qu,tr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qr=new I,Dv=new de,Uv=new de;class yi extends Xy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,Dv,Uv),t.subVectors(Uv,Dv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class eT extends Wy{constructor(){super(new yi(90,1,.5,500)),this.isPointLightShadow=!0}}class qp extends Uh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new eT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wm extends Xy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tT extends Wy{constructor(){super(new wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $p extends Uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new tT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const xo=-90,yo=1;class Kp extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yi(xo,yo,e,t);r.layers=this.layers,this.add(r);const s=new yi(xo,yo,e,t);s.layers=this.layers,this.add(s);const o=new yi(xo,yo,e,t);o.layers=this.layers,this.add(o);const a=new yi(xo,yo,e,t);a.layers=this.layers,this.add(a);const l=new yi(xo,yo,e,t);l.layers=this.layers,this.add(l);const u=new yi(xo,yo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class nT extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class iT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function rT(){this._document.hidden===!1&&this.reset()}function Fv(n,e,t,i){const r=sT(i);switch(t){case dy:return n*e;case am:return n*e/r.components*r.byteLength;case lm:return n*e/r.components*r.byteLength;case Ks:return n*e*2/r.components*r.byteLength;case um:return n*e*2/r.components*r.byteLength;case py:return n*e*3/r.components*r.byteLength;case ar:return n*e*4/r.components*r.byteLength;case cm:return n*e*4/r.components*r.byteLength;case yc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dp:case mp:return Math.max(n,16)*Math.max(e,8)/4;case fp:case pp:return Math.max(n,8)*Math.max(e,8)/2;case gp:case vp:case xp:case yp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _p:case jc:case Mp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Up:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fp:case Op:case kp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zp:case Bp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eh:case Hp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sT(n){switch(n){case Mi:case uy:return{byteLength:1,components:1};case Cl:case cy:case ri:return{byteLength:2,components:1};case sm:case om:return{byteLength:2,components:4};case dr:case rm:case qi:return{byteLength:4,components:1};case hy:case fy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:J0}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=J0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function oT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var aT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lT=`#ifdef USE_ALPHAHASH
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
#endif`,uT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dT=`#ifdef USE_AOMAP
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
#endif`,pT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mT=`#ifdef USE_BATCHING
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
#endif`,gT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_T=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yT=`#ifdef USE_IRIDESCENCE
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
#endif`,MT=`#ifdef USE_BUMPMAP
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
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,PT=`#define PI 3.141592653589793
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
} // validated`,LT=`vec3 transformedNormal = objectNormal;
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
#endif`,IT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FT="gl_FragColor = linearToOutputTexel( gl_FragColor );",OT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,YT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qT=`#ifdef USE_GRADIENTMAP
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
}`,$T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,QT=`#ifdef USE_ENVMAP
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
#endif`,jT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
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
#endif`,rb=`uniform sampler2D dfgLUT;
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
}`,sb=`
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gb=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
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
#endif`,wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,Pb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xb=`float getShadowMask() {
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
}`,Yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e3=`#ifdef USE_TRANSMISSION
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
#endif`,t3=`#ifdef USE_TRANSMISSION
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
#endif`,n3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a3=`uniform sampler2D t2D;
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
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u3=`uniform float backgroundBlurriness;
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
}`,c3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`#include <common>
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
}`,d3=`#if DEPTH_PACKING == 3200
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
}`,p3=`#define DISTANCE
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
}`,m3=`#define DISTANCE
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
}`,g3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`uniform float scale;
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
}`,x3=`uniform vec3 diffuse;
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
}`,y3=`#include <common>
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
}`,M3=`uniform vec3 diffuse;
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
}`,S3=`#define LAMBERT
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
}`,w3=`#define LAMBERT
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
}`,E3=`#define MATCAP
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
}`,T3=`#define MATCAP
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
}`,b3=`#define NORMAL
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
}`,A3=`#define NORMAL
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
}`,R3=`#define PHONG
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
}`,C3=`#define PHONG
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
}`,P3=`#define STANDARD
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
}`,L3=`#define STANDARD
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
}`,I3=`#define TOON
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
}`,N3=`#define TOON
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
}`,D3=`uniform float size;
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
}`,U3=`uniform vec3 diffuse;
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
}`,F3=`#include <common>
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
}`,O3=`uniform vec3 color;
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
}`,k3=`uniform float rotation;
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
}`,z3=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:aT,alphahash_pars_fragment:lT,alphamap_fragment:uT,alphamap_pars_fragment:cT,alphatest_fragment:hT,alphatest_pars_fragment:fT,aomap_fragment:dT,aomap_pars_fragment:pT,batching_pars_vertex:mT,batching_vertex:gT,begin_vertex:vT,beginnormal_vertex:_T,bsdfs:xT,iridescence_fragment:yT,bumpmap_pars_fragment:MT,clipping_planes_fragment:ST,clipping_planes_pars_fragment:wT,clipping_planes_pars_vertex:ET,clipping_planes_vertex:TT,color_fragment:bT,color_pars_fragment:AT,color_pars_vertex:RT,color_vertex:CT,common:PT,defaultnormal_vertex:LT,displacementmap_pars_vertex:IT,displacementmap_vertex:NT,emissivemap_fragment:DT,emissivemap_pars_fragment:UT,colorspace_fragment:FT,colorspace_pars_fragment:OT,envmap_fragment:kT,envmap_common_pars_fragment:zT,envmap_pars_fragment:BT,envmap_pars_vertex:HT,envmap_physical_pars_fragment:QT,envmap_vertex:GT,fog_vertex:VT,fog_pars_vertex:WT,fog_fragment:XT,fog_pars_fragment:YT,gradientmap_pars_fragment:qT,lightmap_pars_fragment:$T,lights_lambert_fragment:KT,lights_lambert_pars_fragment:ZT,lights_pars_begin:JT,lights_toon_fragment:jT,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:rb,lights_fragment_begin:sb,lights_fragment_maps:ob,lights_fragment_end:ab,lightprobes_pars_fragment:lb,logdepthbuf_fragment:ub,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:hb,logdepthbuf_vertex:fb,map_fragment:db,map_pars_fragment:pb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:_b,morphinstance_vertex:xb,morphcolor_vertex:yb,morphnormal_vertex:Mb,morphtarget_pars_vertex:Sb,morphtarget_vertex:wb,normal_fragment_begin:Eb,normal_fragment_maps:Tb,normal_pars_fragment:bb,normal_pars_vertex:Ab,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Pb,clearcoat_normal_fragment_maps:Lb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Nb,opaque_fragment:Db,packing:Ub,premultiplied_alpha_fragment:Fb,project_vertex:Ob,dithering_fragment:kb,dithering_pars_fragment:zb,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Gb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Wb,shadowmask_pars_fragment:Xb,skinbase_vertex:Yb,skinning_pars_vertex:qb,skinning_vertex:$b,skinnormal_vertex:Kb,specularmap_fragment:Zb,specularmap_pars_fragment:Jb,tonemapping_fragment:Qb,tonemapping_pars_fragment:jb,transmission_fragment:e3,transmission_pars_fragment:t3,uv_pars_fragment:n3,uv_pars_vertex:i3,uv_vertex:r3,worldpos_vertex:s3,background_vert:o3,background_frag:a3,backgroundCube_vert:l3,backgroundCube_frag:u3,cube_vert:c3,cube_frag:h3,depth_vert:f3,depth_frag:d3,distance_vert:p3,distance_frag:m3,equirect_vert:g3,equirect_frag:v3,linedashed_vert:_3,linedashed_frag:x3,meshbasic_vert:y3,meshbasic_frag:M3,meshlambert_vert:S3,meshlambert_frag:w3,meshmatcap_vert:E3,meshmatcap_frag:T3,meshnormal_vert:b3,meshnormal_frag:A3,meshphong_vert:R3,meshphong_frag:C3,meshphysical_vert:P3,meshphysical_frag:L3,meshtoon_vert:I3,meshtoon_frag:N3,points_vert:D3,points_frag:U3,shadow_vert:F3,shadow_frag:O3,sprite_vert:k3,sprite_frag:z3},Ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},rr={basic:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Jn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Jn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Jn([Ve.points,Ve.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Jn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Jn([Ve.common,Ve.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Jn([Ve.sprite,Ve.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Jn([Ve.common,Ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Jn([Ve.lights,Ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};rr.physical={uniforms:Jn([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const $u={r:0,b:0,g:0},B3=new Mt,qy=new ft;qy.set(-1,0,0,0,1,0,0,0,1);function H3(n,e,t,i,r,s){const o=new Te(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(v){let M=!1;const y=p(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){const y=p(M);y&&y.isCubeTexture?(u===void 0&&(u=new dt(new kt(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:aa(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B3.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(qy),u.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Ot,(c!==y||h!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Nn(2,2),new An({name:"BackgroundMaterial",uniforms:aa(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB($u,Hy(n)),t.buffers.color.setClear($u.r,$u.g,$u.b,M,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:x,dispose:d}}function G3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(R,D,G,C,F){let Y=!1;const H=h(R,C,G,D);s!==H&&(s=H,u(s.object)),Y=p(R,C,G,F),Y&&m(R,C,G,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(R,D,G,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function u(R){return n.bindVertexArray(R)}function c(R){return n.deleteVertexArray(R)}function h(R,D,G,C){const F=C.wireframe===!0;let Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);const H=R.isInstancedMesh===!0?R.id:0;let N=Y[H];N===void 0&&(N={},Y[H]=N);let k=N[G.id];k===void 0&&(k={},N[G.id]=k);let q=k[F];return q===void 0&&(q=f(l()),k[F]=q),q}function f(R){const D=[],G=[],C=[];for(let F=0;F<t;F++)D[F]=0,G[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,D,G,C){const F=s.attributes,Y=D.attributes;let H=0;const N=G.getAttributes();for(const k in N)if(N[k].location>=0){const $=F[k];let ee=Y[k];if(ee===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;H++}return s.attributesNum!==H||s.index!==C}function m(R,D,G,C){const F={},Y=D.attributes;let H=0;const N=G.getAttributes();for(const k in N)if(N[k].location>=0){let $=Y[k];$===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),F[k]=ee,H++}s.attributes=F,s.attributesNum=H,s.index=C}function x(){const R=s.newAttributes;for(let D=0,G=R.length;D<G;D++)R[D]=0}function g(R){d(R,0)}function d(R,D){const G=s.newAttributes,C=s.enabledAttributes,F=s.attributeDivisors;G[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),F[R]!==D&&(n.vertexAttribDivisor(R,D),F[R]=D)}function v(){const R=s.newAttributes,D=s.enabledAttributes;for(let G=0,C=D.length;G<C;G++)D[G]!==R[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function M(R,D,G,C,F,Y,H){H===!0?n.vertexAttribIPointer(R,D,G,F,Y):n.vertexAttribPointer(R,D,G,C,F,Y)}function y(R,D,G,C){x();const F=C.attributes,Y=G.getAttributes(),H=D.defaultAttributeValues;for(const N in Y){const k=Y[N];if(k.location>=0){let q=F[N];if(q===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){const $=q.normalized,ee=q.itemSize,De=e.get(q);if(De===void 0)continue;const j=De.buffer,Me=De.type,Oe=De.bytesPerElement,ge=Me===n.INT||Me===n.UNSIGNED_INT||q.gpuType===rm;if(q.isInterleavedBufferAttribute){const Se=q.data,Ye=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,bt=q.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let qe=0;qe<k.locationSize;qe++)d(k.location+qe,Se.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let qe=0;qe<k.locationSize;qe++)g(k.location+qe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let qe=0;qe<k.locationSize;qe++)M(k.location+qe,ee/k.locationSize,Me,$,Ye*Oe,(bt+ee/k.locationSize*qe)*Oe,ge)}else{if(q.isInstancedBufferAttribute){for(let Se=0;Se<k.locationSize;Se++)d(k.location+Se,q.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Se=0;Se<k.locationSize;Se++)g(k.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<k.locationSize;Se++)M(k.location+Se,ee/k.locationSize,Me,$,ee*Oe,ee/k.locationSize*Se*Oe,ge)}}else if(H!==void 0){const $=H[N];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(k.location,$);break;case 3:n.vertexAttrib3fv(k.location,$);break;case 4:n.vertexAttrib4fv(k.location,$);break;default:n.vertexAttrib1fv(k.location,$)}}}}v()}function E(){P();for(const R in i){const D=i[R];for(const G in D){const C=D[G];for(const F in C){const Y=C[F];for(const H in Y)c(Y[H].object),delete Y[H];delete C[F]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;const D=i[R.id];for(const G in D){const C=D[G];for(const F in C){const Y=C[F];for(const H in Y)c(Y[H].object),delete Y[H];delete C[F]}}delete i[R.id]}function _(R){for(const D in i){const G=i[D];for(const C in G){const F=G[C];if(F[R.id]===void 0)continue;const Y=F[R.id];for(const H in Y)c(Y[H].object),delete Y[H];delete F[R.id]}}}function w(R){for(const D in i){const G=i[D],C=R.isInstancedMesh===!0?R.id:0,F=G[C];if(F!==void 0){for(const Y in F){const H=F[Y];for(const N in H)c(H[N].object),delete H[N];delete F[Y]}delete G[C],Object.keys(G).length===0&&delete i[D]}}}function P(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function V3(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function W3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==ar&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mi&&_!==qi&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(lt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:S}}function X3(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new jr,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?c(null):u();else{const v=s?0:i,M=v*4;let y=d.clippingState||null;l.value=y,y=c(m,f,M,p);for(let E=0;E!==M;++E)y[E]=t[E];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}class Em extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Py(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kt(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:zs});s.uniforms.tEquirect.value=t;const o=new dt(r,s),a=t.minFilter;return t.minFilter===as&&(t.minFilter=ci),new Kp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Ov=256,Y3=3,q3=20,$y=256,Ky=16,$3=3,K3=new I,Z3=new Te;class kl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kp(1,10,null),this._boxMesh=new dt(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=K3}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Z3));const g=new Kp(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ov,yy(e))}_fromTexture(e,t){e.mapping===na||e.mapping===Al?this._setSize(e.image.length===0?Ov:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=kv(e,!1,!1),i=Math.log2(e)-Y3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===na||e.mapping===Al?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J3(),this._integrationMaterial=Q3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ky);for(let o=0;o<=i;o++){const a=kl.lodToRoughness(o,i);if(o>i-$3)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/($y*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function kv(n,e,t){return new Em(n,{minFilter:as,generateMipmaps:e,type:ri,colorSpace:th,depthBuffer:t})}function Kl(n,e,t){return new An({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:ii,blending:zs,depthTest:!1,depthWrite:!1})}function J3(){return Kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$y}u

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
	`)}function Q3(){return Kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ky}},`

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
	`)}function j3(){return Kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q3}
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
	`)}function zv(){return Kl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bv(){return Kl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===mf||p===gf)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new Em(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===mf||p===gf,x=p===na||p===Al;if(m||x){let g=t.get(f);const d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new kl(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new kl(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function a(f,p){return p===mf?f.mapping=na:p===gf&&(f.mapping=Al),f}function l(f){let p=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function tA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ec("WebGLRenderer: "+i+" extension not supported."),r}}}function nA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(m){const x=m.attributes;for(const g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(m){const x=m.index,g=m.attributes.position;let d=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Ty:Ey,y=new M(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){const _=x.array;d=x.version;for(let w=0,P=0;w<v;w+=3){const A=_[w+0],R=_[w+1],D=_[w+2];E[P++]=A,E[P++]=R,E[P++]=R,E[P++]=D,E[P++]=D,E[P++]=A}}else{d=g.version;for(let _=0,w=0;_<v;_+=3){const P=_+0,A=_+1,R=_+2;E[w++]=P,E[w++]=A,E[w++]=A,E[w++]=R,E[w++]=R,E[w++]=P}}y.version=d;const S=s.get(m);S&&e.remove(S),s.set(m,y)}function f(m){const x=s.get(m);if(x){const g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function iA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function rA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function sA(n,e,t){const i=new WeakMap,r=new jt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let A=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let E=a.attributes.position.count*y,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*S*4*h),w=new My(_,E,S,h);w.type=qi,w.needsUpdate=!0;const P=y*4;for(let R=0;R<h;R++){const D=d[R],G=v[R],C=M[R],F=E*S*4*R;for(let Y=0;Y<D.count;Y++){const H=Y*P;m===!0&&(r.fromBufferAttribute(D,Y),_[F+H+0]=r.x,_[F+H+1]=r.y,_[F+H+2]=r.z,_[F+H+3]=0),x===!0&&(r.fromBufferAttribute(G,Y),_[F+H+4]=r.x,_[F+H+5]=r.y,_[F+H+6]=r.z,_[F+H+7]=0),g===!0&&(r.fromBufferAttribute(C,Y),_[F+H+8]=r.x,_[F+H+9]=r.y,_[F+H+10]=r.z,_[F+H+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new de(E,S)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function oA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const aA={[Q0]:"LINEAR_TONE_MAPPING",[j0]:"REINHARD_TONE_MAPPING",[em]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[nm]:"AGX_TONE_MAPPING",[im]:"NEUTRAL_TONE_MAPPING",[tm]:"CUSTOM_TONE_MAPPING"};function lA(n,e,t,i,r,s){const o=new si(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new $t;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const h=new Gy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(c,h),p=new wm(-1,1,1,-1,0,1);let m=null,x=null,g=!1,d,v=null,M=[],y=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let _=0;_<M.length;_++){const w=M[_];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const S=o.width,_=o.height;M.length>0&&a===null&&(a=new si(S,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new si(S,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new sa(S,_),s===!0&&(u.format=ls,u.type=ia)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){const A=M[P];A.setSize&&A.setSize(S,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(E,S){if(g||E.toneMapping===Ir&&M.length===0)return!1;if(v=S,S!==null){const _=S.width,w=S.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return y===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Ir,!0},this.hasRenderPass=function(){return y},this.end=function(E,S){E.toneMapping=d,g=!0;let _=o,w=a;for(let P=0;P<M.length;P++){const A=M[P];A.enabled!==!1&&(A.render(E,w,_,S),A.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,h.defines={},Pt.getTransfer(m)===Ot&&(h.defines.SRGB_TRANSFER="");const P=aA[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Zy=new Yn,Jy=new sa(1,1),Qy=new Ly(1),jy=new My,eM=new W2,tM=new Py,Hv=[],Gv=[],Vv=new Float32Array(16),Wv=new Float32Array(9),Xv=new Float32Array(4);function fa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Hv[r];if(s===void 0&&(s=new Float32Array(r),Hv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=Gv[e];t===void 0&&(t=new Int32Array(e),Gv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function hA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function fA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function dA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Xv.set(i),n.uniformMatrix2fv(this.addr,!1,Xv),wn(t,i)}}function pA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Wv.set(i),n.uniformMatrix3fv(this.addr,!1,Wv),wn(t,i)}}function mA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Vv.set(i),n.uniformMatrix4fv(this.addr,!1,Vv),wn(t,i)}}function gA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function _A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function xA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function yA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function SA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function wA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function Oh(n){return n.version===0&&(n.compareFunction=vy,n.needsUpdate=!0),n}function EA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Oh(Jy):s=Zy,t.setTexture2D(e||s,r)}function TA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||eM,r)}function bA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Oh(Qy):s=tM,t.setTextureCube(e||s,r)}function AA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jy,r)}function RA(n){switch(n){case 5126:return uA;case 35664:return cA;case 35665:return hA;case 35666:return fA;case 35674:return dA;case 35675:return pA;case 35676:return mA;case 5124:case 35670:return gA;case 35667:case 35671:return vA;case 35668:case 35672:return _A;case 35669:case 35673:return xA;case 5125:return yA;case 36294:return MA;case 36295:return SA;case 36296:return wA;case 35678:case 36198:case 36298:case 36306:case 35682:return EA;case 35679:case 36299:case 36307:return TA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return AA}}function CA(n,e){n.uniform1fv(this.addr,e)}function PA(n,e){const t=fa(e,this.size,2);n.uniform2fv(this.addr,t)}function LA(n,e){const t=fa(e,this.size,3);n.uniform3fv(this.addr,t)}function IA(n,e){const t=fa(e,this.size,4);n.uniform4fv(this.addr,t)}function NA(n,e){const t=fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function DA(n,e){const t=fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function UA(n,e){const t=fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function FA(n,e){n.uniform1iv(this.addr,e)}function OA(n,e){n.uniform2iv(this.addr,e)}function kA(n,e){n.uniform3iv(this.addr,e)}function zA(n,e){n.uniform4iv(this.addr,e)}function BA(n,e){n.uniform1uiv(this.addr,e)}function HA(n,e){n.uniform2uiv(this.addr,e)}function GA(n,e){n.uniform3uiv(this.addr,e)}function VA(n,e){n.uniform4uiv(this.addr,e)}function WA(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oh(Jy):o=Zy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function XA(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||eM,s[o])}function YA(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oh(Qy):o=tM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function qA(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||jy,s[o])}function $A(n){switch(n){case 5126:return CA;case 35664:return PA;case 35665:return LA;case 35666:return IA;case 35674:return NA;case 35675:return DA;case 35676:return UA;case 5124:case 35670:return FA;case 35667:case 35671:return OA;case 35668:case 35672:return kA;case 35669:case 35673:return zA;case 5125:return BA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return WA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return qA}}class KA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=RA(t.type)}}class ZA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$A(t.type)}}class JA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Yf=/(\w+)(\])?(\[|\.)?/g;function Yv(n,e){n.seq.push(e),n.map[e.id]=e}function QA(n,e,t){const i=n.name,r=i.length;for(Yf.lastIndex=0;;){const s=Yf.exec(i),o=Yf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Yv(t,u===void 0?new KA(a,n,e):new ZA(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new JA(a),Yv(t,h)),t=h}}}class Tc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);QA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function qv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const jA=37297;let eR=0;function tR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const $v=new ft;function nR(n){Pt._getMatrix($v,Pt.workingColorSpace,n);const e=`mat3( ${$v.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case nh:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+tR(n.getShaderSource(e),a)}else return s}function iR(n,e){const t=nR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rR={[Q0]:"Linear",[j0]:"Reinhard",[em]:"Cineon",[Lh]:"ACESFilmic",[nm]:"AgX",[im]:"Neutral",[tm]:"Custom"};function sR(n,e){const t=rR[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ku=new I;function oR(){Pt.getLuminanceCoefficients(Ku);const n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function lR(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ga(n){return n!==""}function Zv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zp(n){return n.replace(cR,hR)}function hR(n,e){const t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zp(t)}const fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qv(n){return n.replace(fR,dR)}function dR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pR={[xc]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function mR(n){return pR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gR={[Al]:"ENVMAP_MODE_REFRACTION"};function vR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _R={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[u2]:"ENVMAP_BLENDING_MIX",[c2]:"ENVMAP_BLENDING_ADD"};function xR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_R[n.combine]||"ENVMAP_BLENDING_NONE"}function yR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=mR(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=vR(t),h=xR(t),f=aR(t),p=lR(s),m=r.createProgram();let x,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(x=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ir?"#define TONE_MAPPING":"",t.toneMapping!==Ir?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ir?sR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,iR("linearToOutputTexel",t.outputColorSpace),oR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Zp(o),o=Zv(o,t),o=Jv(o,t),a=Zp(a),a=Zv(a,t),a=Jv(a,t),o=Qv(o),a=Qv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===$g?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$g?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=d+x+o,M=d+g+a,y=qv(r,r.VERTEX_SHADER,v),E=qv(r,r.FRAGMENT_SHADER,M);r.attachShader(m,y),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(A){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(y)||"",G=r.getShaderInfoLog(E)||"",C=R.trim(),F=D.trim(),Y=G.trim();let H=!0,N=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,E);else{const k=Kv(r,y,"vertex"),q=Kv(r,E,"fragment");Lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+k+`
`+q)}else C!==""?lt("WebGLProgram: Program Info Log:",C):(F===""||Y==="")&&(N=!1);N&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{log:F,prefix:x},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(y),r.deleteShader(E),_=new Tc(r,m),w=uR(r,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,jA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eR++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}let MR=0;class SR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new wR(e),t.set(e,i)),i}}class wR{constructor(e){this.id=MR++,this.code=e,this.usedTimes=0}}function ER(n){return n===Ks||n===jc||n===eh}function TR(n,e,t,i,r,s){const o=new Sy,a=new SR,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,P,A,R,D){const G=A.fog,C=R.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||F,Y),N=f[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&lt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=q!==void 0?q.length:0;let ee=0;C.morphAttributes.position!==void 0&&(ee=1),C.morphAttributes.normal!==void 0&&(ee=2),C.morphAttributes.color!==void 0&&(ee=3);let De,j,Me,Oe;if(N){const ve=rr[N];De=ve.vertexShader,j=ve.fragmentShader}else{De=_.vertexShader,j=_.fragmentShader;const ve=a.getVertexShaderStage(_),B=a.getFragmentShaderStage(_);a.update(_,ve,B),Me=ve.id,Oe=B.id}const ge=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ye=R.isInstancedMesh===!0,bt=R.isBatchedMesh===!0,qe=!!_.map,it=!!_.matcap,nt=!!H,oe=nt&&H.isPMREMTexture===!0,Re=!!_.aoMap,_e=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,tt=!!_.displacementMap,We=!!_.emissiveMap,ot=!!_.metalnessMap,at=!!_.roughnessMap,ut=_.anisotropy>0,V=_.clearcoat>0,Dt=_.diffuseRoughness>0,rt=_.dispersion>0,pt=_.retroreflectivity>0,Ce=_.iridescence>0,St=_.sheen>0,ze=_.transmission>0,Qe=ut&&!!_.anisotropyMap,L=V&&!!_.clearcoatMap,T=V&&!!_.clearcoatNormalMap,K=V&&!!_.clearcoatRoughnessMap,ae=Dt&&!!_.diffuseRoughnessMap,ue=Ce&&!!_.iridescenceMap,me=Ce&&!!_.iridescenceThicknessMap,Ae=St&&!!_.sheenColorMap,re=St&&!!_.sheenRoughnessMap,se=!!_.specularMap,we=!!_.specularColorMap,O=!!_.specularIntensityMap,te=ze&&!!_.transmissionMap,ie=ze&&!!_.thicknessMap,Ie=!!_.gradientMap,Ee=!!_.alphaMap,z=_.alphaTest>0,J=!!_.alphaHash,fe=!!_.extensions;let X=Ir;_.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(X=n.toneMapping);const ye=oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ke={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:j,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:bt,batchingColor:bt&&R._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&R.instanceColor!==null,instancingMorph:Ye&&R.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:it,envMap:nt,envMapMode:nt&&H.mapping,envMapPMREM:oe,envMapMaxLod:oe?ye.length-1:null,envMapSize:oe?ye[0].width:null,aoMap:Re,lightMap:_e,bumpMap:pe,normalMap:be,displacementMap:tt,emissiveMap:We,normalMapObjectSpace:be&&_.normalMapType===d2,normalMapTangentSpace:be&&_.normalMapType===ra,packedNormalMap:be&&_.normalMapType===ra&&ER(_.normalMap.format),metalnessMap:ot,roughnessMap:at,anisotropy:ut,anisotropyMap:Qe,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Dt,diffuseRoughnessMap:ae,dispersion:rt,retroreflection:pt,iridescence:Ce,iridescenceMap:ue,iridescenceThicknessMap:me,sheen:St,sheenColorMap:Ae,sheenRoughnessMap:re,specularMap:se,specularColorMap:we,specularIntensityMap:O,transmission:ze,transmissionMap:te,thicknessMap:ie,gradientMap:Ie,opaque:_.transparent===!1&&_.blending===tl&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:z,alphaHash:J,combine:_.combine,mapUv:qe&&p(_.map.channel),aoMapUv:Re&&p(_.aoMap.channel),lightMapUv:_e&&p(_.lightMap.channel),bumpMapUv:pe&&p(_.bumpMap.channel),normalMapUv:be&&p(_.normalMap.channel),displacementMapUv:tt&&p(_.displacementMap.channel),emissiveMapUv:We&&p(_.emissiveMap.channel),metalnessMapUv:ot&&p(_.metalnessMap.channel),roughnessMapUv:at&&p(_.roughnessMap.channel),anisotropyMapUv:Qe&&p(_.anisotropyMap.channel),clearcoatMapUv:L&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(_.sheenRoughnessMap.channel),specularMapUv:se&&p(_.specularMap.channel),specularColorMapUv:we&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:te&&p(_.transmissionMap.channel),thicknessMapUv:ie&&p(_.thicknessMap.channel),alphaMapUv:Ee&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(be||ut),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(qe||Ee),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:X,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&Pt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(w,_),d(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const w=f[_.type];let P;if(w){const A=rr[w];P=Ol.clone(A.uniforms)}else P=_.uniforms;return P}function M(_,w){let P=c.get(w);return P!==void 0?++P.usedTimes:(P=new yR(n,w,_,r),u.push(P),c.set(w,P)),P}function y(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:S}}function bR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function AR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function e1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function t1(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,x,g,d){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=d),e++,v}function l(f,p,m,x,g,d,v){v.reversedDepth===!0&&(g=-g);const M=a(f,p,m,x,g,d);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):t.push(M)}function u(f,p,m,x,g,d){const v=a(f,p,m,x,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,p){t.length>1&&t.sort(f||AR),i.length>1&&i.sort(p||e1),r.length>1&&r.sort(p||e1)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function RR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new t1,n.set(i,[o])):r>=s.length?(o=new t1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function CR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function PR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let LR=0;function IR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function NR(n){const e=new CR,t=PR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new Mt,o=new Mt;function a(u){let c=0,h=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,M=0,y=0,E=0,S=0,_=0,w=0,P=0,A=0;u.sort(IR);for(let D=0,G=u.length;D<G;D++){const C=u[D],F=C.color,Y=C.intensity,H=C.distance;let N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ks?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=F.r*Y,h+=F.g*Y,f+=F.b*Y;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],Y);A++}else if(C.isSunLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,$=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=N;const ee=q.getViewportCount();for(let De=0;De<ee;De++)i.sunShadowMatrix[x+De]=q.getMatrix(De),i.sunShadowCascade[x+De]=q._cascadeData[De];x+=ee,m++}i.sun[p]=k,p++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,$=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=C.shadow.matrix,E++}i.directional[g]=k,g++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(F).multiplyScalar(Y),k.distance=H,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[v]=k;const q=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,q.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[v]=q.matrix,C.castShadow){const $=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=N,_++}v++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(F).multiplyScalar(Y),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=k,M++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const q=C.shadow,$=t.get(C);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[d]=$,i.pointShadowMap[d]=N,i.pointShadowMatrix[d]=C.shadow.matrix,S++}i.point[d]=k,d++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(Y),k.groundColor.copy(C.groundColor).multiplyScalar(Y),i.hemi[y]=k,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==d||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=d,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,R.sunLength=p,R.directionalLength=g,R.pointLength=d,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=A,i.version=LR++)}function l(u,c){let h=0,f=0,p=0,m=0,x=0,g=0;const d=c.matrixWorldInverse;for(let v=0,M=u.length;v<M;v++){const y=u[v];if(y.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(y.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function n1(n){const e=new NR(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function DR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new n1(n),e.set(r,[a])):s>=o.length?(a=new n1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const UR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FR=`uniform sampler2D shadow_pass;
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
}`,OR=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],kR=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],i1=new Mt,Ia=new I,qf=new I;function zR(n,e,t){let i=new Nl;const r=new de,s=new de,o=new jt,a=new QE,l=new jE,u={},c=t.maxTextureSize,h={[$s]:ii,[ii]:$s,[yn]:yn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:UR,fragmentShader:FR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new $t;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let d=this.type;this.render=function(S,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===sy&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);const P=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const G=d!==this.type;G&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=S.length;C<F;C++){const Y=S[C],H=Y.shadow;if(H===void 0){lt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const N=H.getFrameExtents();r.multiply(N),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/N.x),r.x=s.x*N.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/N.y),r.y=s.y*N.y,H.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||G===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ba){if(Y.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new si(r.x,r.y,{format:Ks,type:ri,minFilter:ci,magFilter:ci,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new sa(r.x,r.y,qi),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Ms,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn}else Y.isPointLight?(H.map=new Em(r.x),H.map.depthTexture=new Ly(r.x,dr)):(H.map=new si(r.x,r.y),H.map.depthTexture=new sa(r.x,r.y,dr)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Ms,this.type===xc?(H.map.depthTexture.compareFunction=k?gy:my,H.map.depthTexture.minFilter=ci,H.map.depthTexture.magFilter=ci):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,w);const $=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let ee=0;ee<q;ee++){const De=H.getCamera(ee);if(Y.isPointLight){const j=H.camera,Me=H.matrix,Oe=Y.distance||j.far;Oe!==j.far&&(j.far=Oe,j.updateProjectionMatrix()),Ia.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Ia),qf.copy(j.position),qf.add(OR[ee]),j.up.copy(kR[ee]),j.lookAt(qf),j.updateMatrixWorld(),Me.makeTranslation(-Ia.x,-Ia.y,-Ia.z),i1.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(i1,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(H.map),n.clear());const j=H.getViewport(ee);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),D.viewport(o)}i=H.getFrustum(ee),y(_,w,De,Y,$,this.type)}H.isPointLightShadow!==!0&&this.type===Ba&&v(H,w),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,R)};function v(S,_){const w=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new si(r.x,r.y,{format:Ks,type:ri}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,w,p,x,null)}function M(S,_,w,P){let A=null;const R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)A=R;else if(A=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=A.uuid,G=_.uuid;let C=u[D];C===void 0&&(C={},u[D]=C);let F=C[G];F===void 0&&(F=A.clone(),C[G]=F,_.addEventListener("dispose",E)),A=F}if(A.visible=_.visible,A.wireframe=_.wireframe,P===Ba?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=n.properties.get(A);D.light=w}return A}function y(S,_,w,P,A,R){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ba)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const C=e.update(S),F=S.material;if(Array.isArray(F)){const Y=C.groups;for(let H=0,N=Y.length;H<N;H++){const k=Y[H],q=F[k.materialIndex];if(q&&q.visible){const $=M(S,q,P,R);S.onBeforeShadow(n,S,_,w,C,$,k),n.renderBufferDirect(w,null,C,$,S,k),S.onAfterShadow(n,S,_,w,C,$,k)}}}else if(F.visible){const Y=M(S,F,P,R);S.onBeforeShadow(n,S,_,w,C,Y,null),n.renderBufferDirect(w,null,C,Y,S,null),S.onAfterShadow(n,S,_,w,C,Y,null)}}const G=S.children;for(let C=0,F=G.length;C<F;C++)y(G[C],_,w,P,A,R)}function E(S){S.target.removeEventListener("dispose",E);for(const w in u){const P=u[w],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function BR(n,e){function t(){let O=!1;const te=new jt;let ie=null;const Ie=new jt(0,0,0,0);return{setMask:function(Ee){ie!==Ee&&!O&&(n.colorMask(Ee,Ee,Ee,Ee),ie=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,z,J,fe,X){X===!0&&(Ee*=fe,z*=fe,J*=fe),te.set(Ee,z,J,fe),Ie.equals(te)===!1&&(n.clearColor(Ee,z,J,fe),Ie.copy(te))},reset:function(){O=!1,ie=null,Ie.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,ie=null,Ie=null,Ee=null;return{setReversed:function(z){if(te!==z){const J=e.get("EXT_clip_control");z?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),te=z;const fe=Ee;Ee=null,this.setClear(fe)}},getReversed:function(){return te},setTest:function(z){z?Se(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(z){ie!==z&&!O&&(n.depthMask(z),ie=z)},setFunc:function(z){if(te&&(z=w2[z]),Ie!==z){switch(z){case rp:n.depthFunc(n.NEVER);break;case sp:n.depthFunc(n.ALWAYS);break;case op:n.depthFunc(n.LESS);break;case bl:n.depthFunc(n.LEQUAL);break;case ap:n.depthFunc(n.EQUAL);break;case lp:n.depthFunc(n.GEQUAL);break;case up:n.depthFunc(n.GREATER);break;case cp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=z}},setLocked:function(z){O=z},setClear:function(z){Ee!==z&&(Ee=z,te&&(z=1-z),n.clearDepth(z))},reset:function(){O=!1,ie=null,Ie=null,Ee=null,te=!1}}}function r(){let O=!1,te=null,ie=null,Ie=null,Ee=null,z=null,J=null,fe=null,X=null;return{setTest:function(ye){O||(ye?Se(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(ye){te!==ye&&!O&&(n.stencilMask(ye),te=ye)},setFunc:function(ye,ke,ve){(ie!==ye||Ie!==ke||Ee!==ve)&&(n.stencilFunc(ye,ke,ve),ie=ye,Ie=ke,Ee=ve)},setOp:function(ye,ke,ve){(z!==ye||J!==ke||fe!==ve)&&(n.stencilOp(ye,ke,ve),z=ye,J=ke,fe=ve)},setLocked:function(ye){O=ye},setClear:function(ye){X!==ye&&(n.clearStencil(ye),X=ye)},reset:function(){O=!1,te=null,ie=null,Ie=null,Ee=null,z=null,J=null,fe=null,X=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,M=null,y=null,E=null,S=null,_=null,w=new Te(0,0,0),P=0,A=!1,R=null,D=null,G=null,C=null,F=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=N>=2);let q=null,$={};const ee=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),j=new jt().fromArray(ee),Me=new jt().fromArray(De);function Oe(O,te,ie,Ie){const Ee=new Uint8Array(4),z=n.createTexture();n.bindTexture(O,z),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ie;J++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(te+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return z}const ge={};ge[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc(bl),pe(!1),be(Xg),Se(n.CULL_FACE),Re(zs);function Se(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function Ye(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function bt(O,te){return f[O]!==te?(n.bindFramebuffer(O,te),f[O]=te,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function qe(O,te){let ie=m,Ie=!1;if(O){ie=p.get(te),ie===void 0&&(ie=[],p.set(te,ie));const Ee=O.textures;if(ie.length!==Ee.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let z=0,J=Ee.length;z<J;z++)ie[z]=n.COLOR_ATTACHMENT0+z;ie.length=Ee.length,Ie=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ie)}function it(O){return x!==O?(n.useProgram(O),x=O,!0):!1}const nt={[So]:n.FUNC_ADD,[Yw]:n.FUNC_SUBTRACT,[qw]:n.FUNC_REVERSE_SUBTRACT};nt[$w]=n.MIN,nt[Kw]=n.MAX;const oe={[Zw]:n.ZERO,[Jw]:n.ONE,[Qw]:n.SRC_COLOR,[oy]:n.SRC_ALPHA,[r2]:n.SRC_ALPHA_SATURATE,[n2]:n.DST_COLOR,[e2]:n.DST_ALPHA,[jw]:n.ONE_MINUS_SRC_COLOR,[ay]:n.ONE_MINUS_SRC_ALPHA,[i2]:n.ONE_MINUS_DST_COLOR,[t2]:n.ONE_MINUS_DST_ALPHA,[s2]:n.CONSTANT_COLOR,[o2]:n.ONE_MINUS_CONSTANT_COLOR,[a2]:n.CONSTANT_ALPHA,[l2]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(O,te,ie,Ie,Ee,z,J,fe,X,ye){if(O===zs){g===!0&&(Ye(n.BLEND),g=!1);return}if(g===!1&&(Se(n.BLEND),g=!0),O!==Xw){if(O!==d||ye!==A){if((v!==So||E!==So)&&(n.blendEquation(n.FUNC_ADD),v=So,E=So),ye)switch(O){case tl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFunc(n.ONE,n.ONE);break;case Yg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Lt("WebGLState: Invalid blending: ",O);break}else switch(O){case tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yg:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qg:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",O);break}M=null,y=null,S=null,_=null,w.set(0,0,0),P=0,d=O,A=ye}return}Ee=Ee||te,z=z||ie,J=J||Ie,(te!==v||Ee!==E)&&(n.blendEquationSeparate(nt[te],nt[Ee]),v=te,E=Ee),(ie!==M||Ie!==y||z!==S||J!==_)&&(n.blendFuncSeparate(oe[ie],oe[Ie],oe[z],oe[J]),M=ie,y=Ie,S=z,_=J),(fe.equals(w)===!1||X!==P)&&(n.blendColor(fe.r,fe.g,fe.b,X),w.copy(fe),P=X),d=O,A=!1}function _e(O,te){O.side===yn?Ye(n.CULL_FACE):Se(n.CULL_FACE);let ie=O.side===ii;te&&(ie=!ie),pe(ie),O.blending===tl&&O.transparent===!1?Re(zs):Re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Ie=O.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),We(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){R!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),R=O)}function be(O){O!==Vw?(Se(n.CULL_FACE),O!==D&&(O===Xg?n.cullFace(n.BACK):O===Ww?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),D=O}function tt(O){O!==G&&(H&&n.lineWidth(O),G=O)}function We(O,te,ie){O?(Se(n.POLYGON_OFFSET_FILL),(C!==te||F!==ie)&&(C=te,F=ie,o.getReversed()&&(te=-te,ie=-ie),n.polygonOffset(te,ie))):Ye(n.POLYGON_OFFSET_FILL)}function ot(O){O?Se(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function at(O){O===void 0&&(O=n.TEXTURE0+Y-1),q!==O&&(n.activeTexture(O),q=O)}function ut(O,te,ie){ie===void 0&&(q===null?ie=n.TEXTURE0+Y-1:ie=q);let Ie=$[ie];Ie===void 0&&(Ie={type:void 0,texture:void 0},$[ie]=Ie),(Ie.type!==O||Ie.texture!==te)&&(q!==ie&&(n.activeTexture(ie),q=ie),n.bindTexture(O,te||ge[O]),Ie.type=O,Ie.texture=te)}function V(){const O=$[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function pt(){try{n.texSubImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function Qe(){try{n.texStorage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function K(){try{n.texImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function ae(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function ue(O,te){h[O]!==te&&(n.pixelStorei(O,te),h[O]=te)}function me(O){j.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function Ae(O){Me.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Me.copy(O))}function re(O,te){let ie=u.get(te);ie===void 0&&(ie=new WeakMap,u.set(te,ie));let Ie=ie.get(O);Ie===void 0&&(Ie=n.getUniformBlockIndex(te,O.name),n.uniformBlockBinding(te,Ie,Ie),ie.set(O,Ie))}function se(O,te,ie){const Ee=u.get(te).get(O);l[Ee]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ie),l[Ee]=ie)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},q=null,$={},f={},l={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,M=null,y=null,E=null,S=null,_=null,w=new Te(0,0,0),P=0,A=!1,R=null,D=null,G=null,C=null,F=null,j.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:Ye,bindFramebuffer:bt,drawBuffers:qe,useProgram:it,setBlending:Re,setMaterial:_e,setFlipSided:pe,setCullFace:be,setLineWidth:tt,setPolygonOffset:We,setScissorTest:ot,activeTexture:at,bindTexture:ut,unbindTexture:V,compressedTexImage2D:Dt,compressedTexImage3D:rt,texImage2D:T,texImage3D:K,pixelStorei:ue,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Qe,texStorage3D:L,texSubImage2D:pt,texSubImage3D:Ce,compressedTexSubImage2D:St,compressedTexSubImage3D:ze,scissor:me,viewport:Ae,reset:we}}function HR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,T){return g?new OffscreenCanvas(L,T):ih("canvas")}function v(L,T,K){let ae=1;const ue=Qe(L);if((ue.width>K||ue.height>K)&&(ae=K/Math.max(ue.width,ue.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(ae*ue.width),Ae=Math.floor(ae*ue.height);f===void 0&&(f=d(me,Ae));const re=T?d(me,Ae):f;return re.width=me,re.height=Ae,re.getContext("2d").drawImage(L,0,0,me,Ae),lt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+me+"x"+Ae+")."),re}else return"data"in L&&lt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,T,K,ae,ue,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;ae&&(Ae=e.get("EXT_texture_norm16"),Ae||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===n.RED&&(K===n.FLOAT&&(re=n.R32F),K===n.HALF_FLOAT&&(re=n.R16F),K===n.UNSIGNED_BYTE&&(re=n.R8),K===n.UNSIGNED_SHORT&&Ae&&(re=Ae.R16_EXT),K===n.SHORT&&Ae&&(re=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.R8UI),K===n.UNSIGNED_SHORT&&(re=n.R16UI),K===n.UNSIGNED_INT&&(re=n.R32UI),K===n.BYTE&&(re=n.R8I),K===n.SHORT&&(re=n.R16I),K===n.INT&&(re=n.R32I)),T===n.RG&&(K===n.FLOAT&&(re=n.RG32F),K===n.HALF_FLOAT&&(re=n.RG16F),K===n.UNSIGNED_BYTE&&(re=n.RG8),K===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RG16_EXT),K===n.SHORT&&Ae&&(re=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RG8UI),K===n.UNSIGNED_SHORT&&(re=n.RG16UI),K===n.UNSIGNED_INT&&(re=n.RG32UI),K===n.BYTE&&(re=n.RG8I),K===n.SHORT&&(re=n.RG16I),K===n.INT&&(re=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGB8UI),K===n.UNSIGNED_SHORT&&(re=n.RGB16UI),K===n.UNSIGNED_INT&&(re=n.RGB32UI),K===n.BYTE&&(re=n.RGB8I),K===n.SHORT&&(re=n.RGB16I),K===n.INT&&(re=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),K===n.UNSIGNED_INT&&(re=n.RGBA32UI),K===n.BYTE&&(re=n.RGBA8I),K===n.SHORT&&(re=n.RGBA16I),K===n.INT&&(re=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RGB16_EXT),K===n.SHORT&&Ae&&(re=Ae.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),T===n.RGBA){const se=me?nh:Pt.getTransfer(ue);K===n.FLOAT&&(re=n.RGBA32F),K===n.HALF_FLOAT&&(re=n.RGBA16F),K===n.UNSIGNED_BYTE&&(re=se===Ot?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ae&&(re=Ae.RGBA16_EXT),K===n.SHORT&&Ae&&(re=Ae.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(L,T){let K;return L?T===null||T===dr||T===ia?K=n.DEPTH24_STENCIL8:T===qi?K=n.DEPTH32F_STENCIL8:T===Cl&&(K=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===dr||T===ia?K=n.DEPTH_COMPONENT24:T===qi?K=n.DEPTH_COMPONENT32F:T===Cl&&(K=n.DEPTH_COMPONENT16),K}function w(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==ci?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){const T=new WeakRef(L);i.get(L).__ref=T,m.add(T),x.register(L,T,T)}function A(L){const T=i.get(L).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function R(L){G(L.target)}function D(L){C(L.target)}function G(L){L.removeEventListener("dispose",R),A(L),Y(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&h.delete(L)}function C(L){L.removeEventListener("dispose",D),A(L),N(L)}function F(){for(const L of m){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):G(T))}m.clear(),h.clear()}function Y(L){const T=i.get(L);if(T.__webglInit===void 0)return;const K=L.source,ae=p.get(K);if(ae){const ue=ae[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&H(L),Object.keys(ae).length===0&&p.delete(K)}i.remove(L)}function H(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const K=L.source,ae=p.get(K);delete ae[T.__cacheKey],o.memory.textures--}function N(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=L.depthTexture;if(K&&K.renderTarget===L&&G(K),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let me=0;me<T.__webglFramebuffer[ue].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[ue][me]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ae=L.textures;for(let ue=0,me=ae.length;ue<me;ue++){const Ae=i.get(ae[ue]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),o.memory.textures--),i.remove(ae[ue])}i.remove(L)}let k=0;function q(){k=0}function $(){return k}function ee(L){k=L}function De(){const L=k;return L>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,L}function j(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Me(L,T){const K=i.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){const ae=L.image;if(ae===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function Oe(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){_e(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function ge(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){_e(K,L,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function Se(L,T){const K=i.get(L);if(L.version>0&&K.__version!==L.version){pe(K,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}const Ye={[Rl]:n.REPEAT,[Cr]:n.CLAMP_TO_EDGE,[hp]:n.MIRRORED_REPEAT},bt={[Dn]:n.NEAREST,[h2]:n.NEAREST_MIPMAP_NEAREST,[_u]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[vf]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},qe={[m2]:n.NEVER,[vy]:n.ALWAYS,[g2]:n.LESS,[my]:n.LEQUAL,[v2]:n.EQUAL,[gy]:n.GEQUAL,[_2]:n.GREATER,[x2]:n.NOTEQUAL};function it(L,T){if(T.type===qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ci||T.magFilter===vf||T.magFilter===_u||T.magFilter===as||T.minFilter===ci||T.minFilter===vf||T.minFilter===_u||T.minFilter===as)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ye[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ye[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ye[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,bt[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dn||T.minFilter!==_u&&T.minFilter!==as||T.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function nt(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",R),P(T));const ae=T.source;let ue=p.get(ae);ue===void 0&&(ue={},p.set(ae,ue));const me=j(T);if(me!==L.__cacheKey){ue[me]===void 0&&(ue[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ue[me].usedTimes++;const Ae=ue[L.__cacheKey];Ae!==void 0&&(ue[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&H(T)),L.__cacheKey=me,L.__webglTexture=ue[me].texture}return K}function oe(L,T,K){return Math.floor(Math.floor(L/K)/T)}function Re(L,T,K,ae){const me=L.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,ae,T.data);else{me.sort((O,te)=>O.start-te.start);let Ae=0;for(let O=1;O<me.length;O++){const te=me[Ae],ie=me[O],Ie=te.start+te.count,Ee=oe(ie.start,T.width,4),z=oe(te.start,T.width,4);ie.start<=Ie+1&&Ee===z&&oe(ie.start+ie.count-1,T.width,4)===Ee?te.count=Math.max(te.count,ie.start+ie.count-te.start):(++Ae,me[Ae]=ie)}me.length=Ae+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,te=me.length;O<te;O++){const ie=me[O],Ie=Math.floor(ie.start/4),Ee=Math.ceil(ie.count/4),z=Ie%T.width,J=Math.floor(Ie/T.width),fe=Ee,X=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,z,J,fe,X,K,ae,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function _e(L,T,K){let ae=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=n.TEXTURE_3D);const ue=nt(L,T),me=T.source;t.bindTexture(ae,L.__webglTexture,n.TEXTURE0+K);const Ae=i.get(me);if(me.version!==Ae.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const X=Pt.getPrimaries(Pt.workingColorSpace),ye=T.colorSpace===rs?null:Pt.getPrimaries(T.colorSpace),ke=T.colorSpace===rs||X===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=v(T.image,!1,r.maxTextureSize);se=ze(T,se);const we=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let te=S(T.internalFormat,we,O,T.normalized,T.colorSpace,T.isVideoTexture);it(ae,T);let ie;const Ie=T.mipmaps,Ee=T.isVideoTexture!==!0,z=Ae.__version===void 0||ue===!0,J=me.dataReady,fe=w(T,se);if(T.isDepthTexture)te=_(T.format===ls,T.type),z&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,te,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,te,se.width,se.height,0,we,O,null));else if(T.isDataTexture)if(Ie.length>0){Ee&&z&&t.texStorage2D(n.TEXTURE_2D,fe,te,Ie[0].width,Ie[0].height);for(let X=0,ye=Ie.length;X<ye;X++)ie=Ie[X],Ee?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,we,O,ie.data):t.texImage2D(n.TEXTURE_2D,X,te,ie.width,ie.height,0,we,O,ie.data);T.generateMipmaps=!1}else Ee?(z&&t.texStorage2D(n.TEXTURE_2D,fe,te,se.width,se.height),J&&Re(T,se,we,O)):t.texImage2D(n.TEXTURE_2D,0,te,se.width,se.height,0,we,O,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,te,Ie[0].width,Ie[0].height,se.depth);for(let X=0,ye=Ie.length;X<ye;X++)if(ie=Ie[X],T.format!==ar)if(we!==null)if(Ee){if(J)if(T.layerUpdates.size>0){const ke=Fv(ie.width,ie.height,T.format,T.type);for(const ve of T.layerUpdates){const B=ie.data.subarray(ve*ke/ie.data.BYTES_PER_ELEMENT,(ve+1)*ke/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ve,ie.width,ie.height,1,we,B)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,se.depth,we,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,te,ie.width,ie.height,se.depth,0,ie.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,se.depth,we,O,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,te,ie.width,ie.height,se.depth,0,we,O,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ee&&z&&t.texStorage2D(n.TEXTURE_2D,fe,te,Ie[0].width,Ie[0].height);for(let X=0,ye=Ie.length;X<ye;X++)ie=Ie[X],T.format!==ar?we!==null?Ee?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,X,te,ie.width,ie.height,0,ie.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,we,O,ie.data):t.texImage2D(n.TEXTURE_2D,X,te,ie.width,ie.height,0,we,O,ie.data)}else if(T.isDataArrayTexture)if(Ee){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,te,se.width,se.height,se.depth),J)if(T.layerUpdates.size>0){const X=Fv(se.width,se.height,T.format,T.type);for(const ye of T.layerUpdates){const ke=se.data.subarray(ye*X/se.data.BYTES_PER_ELEMENT,(ye+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,se.width,se.height,1,we,O,ke)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,O,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,se.width,se.height,se.depth,0,we,O,se.data);else if(T.isData3DTexture)Ee?(z&&t.texStorage3D(n.TEXTURE_3D,fe,te,se.width,se.height,se.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,O,se.data)):t.texImage3D(n.TEXTURE_3D,0,te,se.width,se.height,se.depth,0,we,O,se.data);else if(T.isFramebufferTexture){if(z)if(Ee)t.texStorage2D(n.TEXTURE_2D,fe,te,se.width,se.height);else{let X=se.width,ye=se.height;for(let ke=0;ke<fe;ke++)t.texImage2D(n.TEXTURE_2D,ke,te,X,ye,0,we,O,null),X>>=1,ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const X=n.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),se.parentNode!==X){X.appendChild(se),h.add(T),X.onpaint=ye=>{const ke=ye.changedElements;for(const ve of h)ke.includes(ve.image)&&(ve.needsUpdate=!0)},X.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const ke=n.RGBA,ve=n.RGBA,B=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,ve,B,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ee&&z){const X=Qe(Ie[0]);t.texStorage2D(n.TEXTURE_2D,fe,te,X.width,X.height)}for(let X=0,ye=Ie.length;X<ye;X++)ie=Ie[X],Ee?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,we,O,ie):t.texImage2D(n.TEXTURE_2D,X,te,we,O,ie);T.generateMipmaps=!1}else if(Ee){if(z){const X=Qe(se);t.texStorage2D(n.TEXTURE_2D,fe,te,X.width,X.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,O,se)}else t.texImage2D(n.TEXTURE_2D,0,te,we,O,se);M(T)&&T.mipmapsAutoUpdate===!0&&y(ae),Ae.__version=me.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pe(L,T,K){if(T.image.length!==6)return;const ae=nt(L,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);const me=i.get(ue);if(ue.version!==me.__version||ae===!0){t.activeTexture(n.TEXTURE0+K);const Ae=Pt.getPrimaries(Pt.workingColorSpace),re=T.colorSpace===rs?null:Pt.getPrimaries(T.colorSpace),se=T.colorSpace===rs||Ae===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!we&&!O?te[ve]=v(T.image[ve],!0,r.maxCubemapSize):te[ve]=O?T.image[ve].image:T.image[ve],te[ve]=ze(T,te[ve]);const ie=te[0],Ie=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type);let z=S(T.internalFormat,Ie,Ee,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,fe=me.__version===void 0||ae===!0,X=ue.dataReady;let ye=w(T,ie);it(n.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(z=_(T.format===ls,T.type),fe)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ie.width,ie.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,z,ie.width,ie.height,0,Ie,Ee,null)}else if(we){J&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,ie.width,ie.height);for(let ve=0;ve<6;ve++){ke=te[ve].mipmaps;for(let B=0;B<ke.length;B++){const ce=ke[B];T.format!==ar?Ie!==null?J?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B,0,0,ce.width,ce.height,Ie,ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B,z,ce.width,ce.height,0,ce.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B,0,0,ce.width,ce.height,Ie,Ee,ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B,z,ce.width,ce.height,0,Ie,Ee,ce.data)}}}else{if(ke=T.mipmaps,J&&fe){ke.length>0&&ye++;const ve=Qe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(O){J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,Ie,Ee,te[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,z,te[ve].width,te[ve].height,0,Ie,Ee,te[ve].data);for(let B=0;B<ke.length;B++){const Pe=ke[B].image[ve].image;J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B+1,0,0,Pe.width,Pe.height,Ie,Ee,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B+1,z,Pe.width,Pe.height,0,Ie,Ee,Pe.data)}}else{J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ie,Ee,te[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,z,Ie,Ee,te[ve]);for(let B=0;B<ke.length;B++){const ce=ke[B];J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B+1,0,0,Ie,Ee,ce.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,B+1,z,Ie,Ee,ce.image[ve])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),me.__version=ue.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function be(L,T,K,ae,ue,me){const Ae=s.convert(K.format,K.colorSpace),re=s.convert(K.type),se=S(K.internalFormat,Ae,re,K.normalized,K.colorSpace),we=i.get(T),O=i.get(K);if(O.__renderTarget=T,!we.__hasExternalTextures){const te=Math.max(1,T.width>>me),ie=Math.max(1,T.height>>me);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,me,se,te,ie,T.depth,0,Ae,re,null):t.texImage2D(ue,me,se,te,ie,0,Ae,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ue,O.__webglTexture,0,pt(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ue,O.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(L,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const ae=T.depthTexture,ue=ae&&ae.isDepthTexture?ae.type:null,me=_(T.stencilBuffer,ue),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(T),me,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(T),me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,L)}else{const ae=T.textures;for(let ue=0;ue<ae.length;ue++){const me=ae[ue],Ae=s.convert(me.format,me.colorSpace),re=s.convert(me.type),se=S(me.internalFormat,Ae,re,me.normalized,me.colorSpace);Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(T),se,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(L,T,K){const ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const me=ae?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),ae?Se(T.depthTexture,0):Me(T.depthTexture,0);const Ae=ue.__webglTexture,re=pt(T),se=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,we=T.depthTexture.format===ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ms)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Ae,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Ae,0);else if(T.depthTexture.format===ls)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Ae,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(L){const T=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ae=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",ue)};ae.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ae}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ae=0;ae<6;ae++)We(T.__webglFramebuffer[ae],L,ae);else L.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],L,0):We(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=n.createRenderbuffer(),tt(T.__webglDepthbuffer[ae],L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),tt(T.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(L,T,K){const ae=i.get(L);T!==void 0&&be(ae.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ot(L)}function ut(L){const T=L.texture,K=i.get(L),ae=i.get(T);L.addEventListener("dispose",D),P(L);const ue=L.textures,me=L.isWebGLCubeRenderTarget===!0,Ae=ue.length>1;if(Ae||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=T.version,o.memory.textures++),me){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[re][se]=n.createFramebuffer()}else K.__webglFramebuffer[re]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)K.__webglFramebuffer[re]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let re=0,se=ue.length;re<se;re++){const we=i.get(ue[re]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ce(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){const se=ue[re];K.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[re]);const we=s.convert(se.format,se.colorSpace),O=s.convert(se.type),te=S(se.internalFormat,we,O,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ie=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,te,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,K.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),it(n.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)be(K.__webglFramebuffer[re][se],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else be(K.__webglFramebuffer[re],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let re=0,se=ue.length;re<se;re++){const we=ue[re],O=i.get(we);let te=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,O.__webglTexture),it(te,we),be(K.__webglFramebuffer,L,we,n.COLOR_ATTACHMENT0+re,te,0),M(we)&&y(te)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ae.__webglTexture),it(re,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)be(K.__webglFramebuffer[se],L,T,n.COLOR_ATTACHMENT0,re,se);else be(K.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,re,0);M(T)?y(re):T.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ot(L)}function V(L){const T=L.textures;for(let K=0,ae=T.length;K<ae;K++){const ue=T[K];if(M(ue)&&ue.mipmapsAutoUpdate===!0){const me=E(L),Ae=i.get(ue).__webglTexture;t.bindTexture(me,Ae),y(me),t.unbindTexture()}}}const Dt=[];function rt(L){if(L.samples>0){if(Ce(L)===!1){const T=L.textures,K=L.width,ae=L.height;let ue=n.COLOR_BUFFER_BIT;const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(L),re=T.length>1;if(re)for(let we=0;we<T.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<T.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);const O=i.get(T[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,K,ae,0,0,K,ae,ue,n.NEAREST),l===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Dt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<T.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);const O=i.get(T[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function pt(L){return Math.min(r.maxSamples,L.samples)}function Ce(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(L){const T=o.render.frame;c.get(L)!==T&&(c.set(L,T),L.update())}function ze(L,T){const K=L.colorSpace,ae=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==th&&K!==rs&&(Pt.getTransfer(K)===Ot?(ae!==ar||ue!==Mi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",K)),T}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=ee,this.setTexture2D=Me,this.setTexture2DArray=Oe,this.setTexture3D=ge,this.setTextureCube=Se,this.rebindTextures=at,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ce,this.dispose=F}function GR(n,e){function t(i,r=rs){let s;const o=Pt.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===sm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===om)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uy)return n.BYTE;if(i===cy)return n.SHORT;if(i===Cl)return n.UNSIGNED_SHORT;if(i===rm)return n.INT;if(i===dr)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===dy)return n.ALPHA;if(i===py)return n.RGB;if(i===ar)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===am)return n.RED;if(i===lm)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===um)return n.RG_INTEGER;if(i===cm)return n.RGBA_INTEGER;if(i===yc||i===Mc||i===Sc||i===wc)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fp||i===dp||i===pp||i===mp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gp||i===vp||i===_p||i===xp||i===yp||i===jc||i===Mp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gp||i===vp)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_p)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xp)return s.COMPRESSED_R11_EAC;if(i===yp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===jc)return s.COMPRESSED_RG11_EAC;if(i===Mp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sp||i===wp||i===Ep||i===Tp||i===bp||i===Ap||i===Rp||i===Cp||i===Pp||i===Lp||i===Ip||i===Np||i===Dp||i===Up)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ep)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ap)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ip)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Np)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dp)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Up)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fp||i===Op||i===kp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fp)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Op)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zp||i===Bp||i===eh||i===Hp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const VR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WR=`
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

}`;class XR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Iy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:VR,fragmentShader:WR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YR extends js{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",g=new XR,d={},v=t.getContextAttributes();let M=null,y=null;const E=[],S=[],_=new de;let w=null,P=null;const A=new yi;A.viewport=new jt;const R=new yi;R.viewport=new jt;const D=[A,R],G=new nT;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Me=E[j];return Me===void 0&&(Me=new Tf,E[j]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(j){let Me=E[j];return Me===void 0&&(Me=new Tf,E[j]=Me),Me.getGripSpace()},this.getHand=function(j){let Me=E[j];return Me===void 0&&(Me=new Tf,E[j]=Me),Me.getHandSpace()};function Y(j){const Me=S.indexOf(j.inputSource);if(Me===-1)return;const Oe=E[Me];Oe!==void 0&&(Oe.update(j.inputSource,j.frame,u||o),Oe.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",N);for(let j=0;j<E.length;j++){const Me=S[j];Me!==null&&(S[j]=null,E[j].disconnect(Me))}C=null,F=null,g.reset();for(const j in d)delete d[j];if(e.setRenderTarget(M),p=null,f=null,h=null,r=null,y=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",H),r.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,ge=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=v.stencil?ls:Ms,ge=v.stencil?ia:dr);const Ye={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new si(f.textureWidth,f.textureHeight,{format:ar,type:Mi,depthTexture:new sa(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new si(p.framebufferWidth,p.framebufferHeight,{format:ar,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(j){for(let Me=0;Me<j.removed.length;Me++){const Oe=j.removed[Me],ge=S.indexOf(Oe);ge>=0&&(S[ge]=null,E[ge].disconnect(Oe))}for(let Me=0;Me<j.added.length;Me++){const Oe=j.added[Me];let ge=S.indexOf(Oe);if(ge===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=S.length){S.push(Oe),ge=Ye;break}else if(S[Ye]===null){S[Ye]=Oe,ge=Ye;break}if(ge===-1)break}const Se=E[ge];Se&&Se.connect(Oe)}}function k(j,Me){Me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Me=j.near,Oe=j.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),G.near=R.near=A.near=Me,G.far=R.far=A.far=Oe,(C!==G.near||F!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,F=G.far),G.layers.mask=j.layers.mask|6,A.layers.mask=G.layers.mask&-5,R.layers.mask=G.layers.mask&-3;const ge=j.parent,Se=G.cameras;k(G,ge);for(let Ye=0;Ye<Se.length;Ye++)k(Se[Ye],ge);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),q(j,G,ge)};function q(j,Me,Oe){Oe===null?j.matrix.copy(Me.matrixWorld):(j.matrix.copy(Oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Me.projectionMatrix),j.projectionMatrixInverse.copy(Me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ll*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(j){return d[j]};let $=null;function ee(j,Me){if(c=Me.getViewerPose(u||o),m=Me,c!==null){const Oe=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ge=!1;Oe.length!==G.cameras.length&&(G.cameras.length=0,ge=!0);for(let qe=0;qe<Oe.length;qe++){const it=Oe[qe];let nt=null;if(p!==null)nt=p.getViewport(it);else{const Re=h.getViewSubImage(f,it);nt=Re.viewport,qe===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let oe=D[qe];oe===void 0&&(oe=new yi,oe.layers.enable(qe),oe.viewport=new jt,D[qe]=oe),oe.matrix.fromArray(it.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(it.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(nt.x,nt.y,nt.width,nt.height),qe===0&&(G.matrix.copy(oe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ge===!0&&G.cameras.push(oe)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const qe=h.getDepthInformation(Oe[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,r.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<Oe.length;qe++){const it=Oe[qe].camera;if(it){let nt=d[it];nt||(nt=new Iy,d[it]=nt);const oe=h.getCameraImage(it);nt.sourceTexture=oe}}}}for(let Oe=0;Oe<E.length;Oe++){const ge=S[Oe],Se=E[Oe];ge!==null&&Se!==void 0&&Se.update(ge,Me,u||o)}$&&$(j,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),m=null}const De=new Yy;De.setAnimationLoop(ee),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}}const qR=new Mt,nM=new ft;nM.set(-1,0,0,0,1,0,0,0,1);function $R(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Hy(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,M,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),c(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,M):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===ii&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===ii&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nM),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=M*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ii&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function KR(n,e,t,i){let r={},s={};function o(v,M){const y=M.program;i.uniformBlockBinding(v,y,r[v.id])}function a(v,M){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",g));const E=M.program;i.updateUBOMapping(v,E);const S=e.render.frame;s[v.id]!==S&&(u(v),s[v.id]=S)}function l(v){const M=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(v){const M=r[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){const w=y[S];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)c(w[P],S,P,E);else c(w,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,M,y,E){if(f(v,M,y,E)===!0){const S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const A=_[P],R=x(A,!0);h(A,v.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,E){const S=v.value,_=M+"_"+y;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);const w=E[_];let P=!1;for(let A=0;A<S.length;A++)p(S[A],w,A)===!0&&(P=!0);return P}return p(S,E,_)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const E=M[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const M=v.uniforms;let y=0;const E=16;for(let _=0,w=M.length;_<w;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,R=P.length;A<R;A++){const D=P[A],G=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(M[_])||Array.isArray(D.value);let F=y;for(let H=0,N=G.length;H<N;H++){const k=G[H],q=x(k,C),$=y%E,ee=$%q.boundary,De=$+ee;y+=ee,De!==0&&E-De<q.storage&&(y+=E-De),H===0&&(F=y),y+=q.storage}const Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((y-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}const S=y%E;return S>0&&(y+=E-S),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){const M=v.target;M.removeEventListener("dispose",g),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const ZR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nr=null;function JR(){return nr===null&&(nr=new Ry(ZR,16,16,Ks,ri),nr.name="DFG_LUT",nr.minFilter=ci,nr.magFilter=ci,nr.wrapS=Cr,nr.wrapT=Cr,nr.generateMipmaps=!1,nr.needsUpdate=!0),nr}class QR{constructor(e={}){const{canvas:t=M2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=p,g=new Set([cm,um,lm]),d=new Set([Mi,dr,Cl,ia,sm,om]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,S=null;const _=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,D=null,G=null,C=null,F=null;this._outputColorSpace=_n;let Y=0,H=0,N=null,k=-1,q=null;const $=new jt,ee=new jt;let De=null;const j=new Te(0);let Me=0,Oe=t.width,ge=t.height,Se=1,Ye=null,bt=null;const qe=new jt(0,0,Oe,ge),it=new jt(0,0,Oe,ge);let nt=!1;const oe=new Nl,Re=new _m;let _e=!1,pe=!1;const be=new Mt,tt=new I,We=new jt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function ut(){return N===null?Se:1}let V=i;function Dt(b,W){return t.getContext(b,W)}let rt,pt,Ce,St,ze,Qe,L,T,K,ae,ue,me,Ae,re,se,we,O,te,ie,Ie,Ee,z,J;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${J0}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ve,!1),V===null){const W="webgl2";if(V=Dt(W,b),V===null)throw Dt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Lt("WebGLRenderer: "+b.message),b}function fe(){rt=new tA(V),rt.init(),Ee=new GR(V,rt),pt=new W3(V,rt,e,Ee),Ce=new BR(V,rt),pt.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),G=V.createFramebuffer(),C=V.createFramebuffer(),F=V.createFramebuffer(),St=new rA(V),ze=new bR,Qe=new HR(V,rt,Ce,ze,pt,Ee,St),L=new eA(A),T=new oT(V),z=new G3(V,T),K=new nA(V,T,St,z),ae=new oA(V,K,T,z,St),te=new sA(V,pt,Qe),se=new X3(ze),ue=new TR(A,L,rt,pt,z,se),me=new $R(A,ze),Ae=new RR,re=new DR(rt),O=new H3(A,L,Ce,ae,m,l),we=new zR(A,ae,pt),J=new KR(V,St,pt,Ce),ie=new V3(V,rt,St),Ie=new iA(V,rt,St),St.programs=ue.programs,A.capabilities=pt,A.extensions=rt,A.properties=ze,A.renderLists=Ae,A.shadowMap=we,A.state=Ce,A.info=St}x!==Mi&&(P=new lA(x,t.width,t.height,a,r,s));const X=new YR(A,V);this.xr=X,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(Oe,ge,!1))},this.getSize=function(b){return b.set(Oe,ge)},this.setSize=function(b,W,ne=!0){if(X.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=b,ge=W,t.width=Math.floor(b*Se),t.height=Math.floor(W*Se),ne===!0&&(t.style.width=b+"px",t.style.height=W+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(Oe*Se,ge*Se).floor()},this.setDrawingBufferSize=function(b,W,ne){Oe=b,ge=W,Se=ne,t.width=Math.floor(b*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(x===Mi){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy($)},this.getViewport=function(b){return b.copy(qe)},this.setViewport=function(b,W,ne,Z){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,W,ne,Z),Ce.viewport($.copy(qe).multiplyScalar(ut()).round())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,W,ne,Z){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,W,ne,Z),Ce.scissor(ee.copy(it).multiplyScalar(ut()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){Ce.setScissorTest(nt=b)},this.setOpaqueSort=function(b){Ye=b},this.setTransparentSort=function(b){bt=b},this.getClearColor=function(b){return b.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,ne=!0){let Z=0;if(b){let Q=!1;if(N!==null){const Fe=N.texture.format;Q=g.has(Fe)}if(Q){const Fe=N.texture.type,Ke=d.has(Fe),Ue=O.getClearColor(),Ge=O.getClearAlpha(),je=Ue.r,ct=Ue.g,_t=Ue.b;Ke?(v[0]=je,v[1]=ct,v[2]=_t,v[3]=Ge,V.clearBufferuiv(V.COLOR,0,v)):(M[0]=je,M[1]=ct,M[2]=_t,M[3]=Ge,V.clearBufferiv(V.COLOR,0,M))}else Z|=V.COLOR_BUFFER_BIT}W&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),O.dispose(),Ae.dispose(),re.dispose(),Qe.dispose(),ze.dispose(),L.dispose(),ae.dispose(),K.dispose(),z.dispose(),J.dispose(),ue.dispose(),X.dispose(),X.removeEventListener("sessionstart",en),X.removeEventListener("sessionend",gn),Bt.stop()};function ye(b){b.preventDefault(),rh("WebGLRenderer: Context Lost."),R=!0}function ke(){rh("WebGLRenderer: Context Restored."),R=!1;const b=St.autoReset,W=we.enabled,ne=we.autoUpdate,Z=we.needsUpdate,Q=we.type;fe(),St.autoReset=b,we.enabled=W,we.autoUpdate=ne,we.needsUpdate=Z,we.type=Q}function ve(b){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function B(b){const W=b.target;W.removeEventListener("dispose",B),ce(W)}function ce(b){Pe(b),ze.remove(b)}function Pe(b){const W=ze.get(b).programs;W!==void 0&&(W.forEach(function(ne){ue.releaseProgram(ne)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,ne,Z,Q,Fe){W===null&&(W=ot);const Ke=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ue=zh(b,W,ne,Z,Q);Ce.setMaterial(Z,Ke);let Ge=ne.index,je=1;if(Z.wireframe===!0){if(Ge=K.getWireframeAttribute(ne),Ge===void 0)return;je=2}const ct=ne.drawRange,_t=ne.attributes.position;let Je=ct.start*je,U=(ct.start+ct.count)*je;Fe!==null&&(Je=Math.max(Je,Fe.start*je),U=Math.min(U,(Fe.start+Fe.count)*je)),Ge!==null?(Je=Math.max(Je,0),U=Math.min(U,Ge.count)):_t!=null&&(Je=Math.max(Je,0),U=Math.min(U,_t.count));const he=U-Je;if(he<0||he===1/0)return;z.setup(Q,Z,Ue,ne,Ge);let le,xe=ie;if(Ge!==null&&(le=T.get(Ge),xe=Ie,xe.setIndex(le)),Q.isMesh)Z.wireframe===!0?(Ce.setLineWidth(Z.wireframeLinewidth*ut()),xe.setMode(V.LINES)):xe.setMode(V.TRIANGLES);else if(Q.isLine){let $e=Z.linewidth;$e===void 0&&($e=1),Ce.setLineWidth($e*ut()),Q.isLineSegments?xe.setMode(V.LINES):Q.isLineLoop?xe.setMode(V.LINE_LOOP):xe.setMode(V.LINE_STRIP)}else Q.isPoints?xe.setMode(V.POINTS):Q.isSprite&&xe.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))xe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const $e=Q._multiDrawStarts,Ne=Q._multiDrawCounts,xt=Q._multiDrawCount,st=Ge?T.get(Ge).bytesPerElement:1,En=ze.get(Z).currentProgram.getUniforms();for(let Kt=0;Kt<xt;Kt++)En.setValue(V,"_gl_DrawID",Kt),xe.render($e[Kt]/st,Ne[Kt])}else if(Q.isInstancedMesh)xe.renderInstances(Je,he,Q.count);else if(ne.isInstancedBufferGeometry){const $e=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ne=Math.min(ne.instanceCount,$e);xe.renderInstances(Je,he,Ne)}else xe.render(Je,he)};function Be(b,W,ne,Z){D!==null&&b.isNodeMaterial&&D.setObject(Z,b),_e===!0&&se.setState(b,ne,!1),b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=ii,b.needsUpdate=!0,Ln(b,W,Z),b.side=$s,b.needsUpdate=!0,Ln(b,W,Z),b.side=yn):Ln(b,W,Z)}this.compile=function(b,W,ne=null){ne===null&&(ne=b),D!==null&&D.renderStart(b,W,ne),S=re.get(ne),S.init(W),w.push(S),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),b!==ne&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,_e=se.init(this.clippingPlanes,pe),_e===!0&&se.setGlobalState(this.clippingPlanes,W),D!==null&&we.render(S.state.shadowsArray,ne,W);const Z=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Fe=Q.material;if(Fe)if(Array.isArray(Fe))for(let Ke=0;Ke<Fe.length;Ke++){const Ue=Fe[Ke];Be(Ue,ne,W,Q),Z.add(Ue)}else Be(Fe,ne,W,Q),Z.add(Fe)}),S=w.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(b,W,ne=null){const Z=this.compile(b,W,ne);return new Promise(Q=>{function Fe(){if(Z.forEach(function(Ke){const Ge=ze.get(Ke).currentProgram;(Ge===void 0||Ge.isReady())&&Z.delete(Ke)}),Z.size===0){Q(b);return}setTimeout(Fe,10)}rt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Xe=null;function wt(b){Xe&&Xe(b)}function en(){Bt.stop()}function gn(){Bt.start()}const Bt=new Yy;Bt.setAnimationLoop(wt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(b){Xe=b,X.setAnimationLoop(b),b===null?Bt.stop():Bt.start()},X.addEventListener("sessionstart",en),X.addEventListener("sessionend",gn),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(b,W);const ne=X.enabled===!0&&X.isPresenting===!0,Z=P!==null&&(N===null||ne)&&P.begin(A,N);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(W),W=X.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,W,N),S=re.get(b,w.length),S.init(W),S.state.textureUnits=Qe.getTextureUnits(),w.push(S),be.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Re.setFromArrayCamera(W):oe.setFromProjectionMatrix(be,$i,W.reversedDepth),pe=this.localClippingEnabled,_e=se.init(this.clippingPlanes,pe),E=Ae.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const Ke=A.xr.getDepthSensingMesh();Ke!==null&&un(Ke,W,-1/0,A.sortObjects)}un(b,W,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Ye,bt),at=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,at&&O.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),_e===!0&&se.beginShadows();const Q=S.state.shadowsArray;if(we.render(Q,b,W),_e===!0&&se.endShadows(),(Z&&P.hasRenderPass())===!1){const Ke=E.opaque,Ue=E.transmissive;if(S.setupLights(),W.isArrayCamera){const Ge=W.cameras;if(Ue.length>0)for(let je=0,ct=Ge.length;je<ct;je++){const _t=Ge[je];Pn(Ke,Ue,b,_t)}at&&O.render(b);for(let je=0,ct=Ge.length;je<ct;je++){const _t=Ge[je];Cn(E,b,_t,_t.viewport)}}else Ue.length>0&&Pn(Ke,Ue,b,W),at&&O.render(b),Cn(E,b,W)}N!==null&&H===0&&(Qe.updateMultisampleRenderTarget(N),Qe.updateRenderTargetMipmap(N)),Z&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,W),z.resetDefaultState(),k=-1,q=null,w.pop(),w.length>0?(S=w[w.length-1],Qe.setTextureUnits(S.state.textureUnits),_e===!0&&se.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function un(b,W,ne,Z){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){const Ke=W.isArrayCamera?Re:oe;if(!b.frustumCulled||b.intersectsFrustum(Ke)){Z&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(be);const Ue=ae.update(b),Ge=b.material;Ge.visible&&E.push(b,Ue,Ge,ne,We.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){const Ke=W.isArrayCamera?Re:oe;if(!b.frustumCulled||b.intersectsFrustum(Ke)){const Ue=ae.update(b),Ge=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),We.copy(Ue.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(be)),Array.isArray(Ge)){const je=Ue.groups;for(let ct=0,_t=je.length;ct<_t;ct++){const Je=je[ct],U=Ge[Je.materialIndex];U&&U.visible&&E.push(b,Ue,U,ne,We.z,Je,W)}}else Ge.visible&&E.push(b,Ue,Ge,ne,We.z,null,W)}}}const Fe=b.children;for(let Ke=0,Ue=Fe.length;Ke<Ue;Ke++)un(Fe[Ke],W,ne,Z)}function Cn(b,W,ne,Z){const{opaque:Q,transmissive:Fe,transparent:Ke}=b;S.setupLightsView(ne),_e===!0&&se.setGlobalState(A.clippingPlanes,ne),Z&&Ce.viewport($.copy(Z)),Q.length>0&&zn(Q,W,ne),Fe.length>0&&zn(Fe,W,ne),Ke.length>0&&zn(Ke,W,ne),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Pn(b,W,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Je=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new si(1,1,{generateMipmaps:!0,type:Je?ri:Mi,minFilter:as,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}const Fe=S.state.transmissionRenderTarget[Z.id],Ke=Z.viewport||$;Fe.setSize(Ke.z*A.transmissionResolutionScale,Ke.w*A.transmissionResolutionScale);const Ue=A.getRenderTarget(),Ge=A.getActiveCubeFace(),je=A.getActiveMipmapLevel();A.setRenderTarget(Fe),A.getClearColor(j),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),at&&O.render(ne);const ct=A.toneMapping;A.toneMapping=Ir;const _t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),_e===!0&&se.setGlobalState(A.clippingPlanes,Z),zn(b,ne,Z),Qe.updateMultisampleRenderTarget(Fe),Qe.updateRenderTargetMipmap(Fe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let U=0,he=W.length;U<he;U++){const le=W[U],{object:xe,geometry:$e,material:Ne,group:xt}=le;if(Ne.side===yn&&xe.layers.test(Z.layers)){const st=Ne.side;Ne.side=ii,Ne.needsUpdate=!0,Zl(xe,ne,Z,$e,Ne,xt),Ne.side=st,Ne.needsUpdate=!0,Je=!0}}Je===!0&&(Qe.updateMultisampleRenderTarget(Fe),Qe.updateRenderTargetMipmap(Fe))}A.setRenderTarget(Ue,Ge,je),A.setClearColor(j,Me),_t!==void 0&&(Z.viewport=_t),A.toneMapping=ct}function zn(b,W,ne){const Z=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Fe=b.length;Q<Fe;Q++){const Ke=b[Q],{object:Ue,geometry:Ge,group:je}=Ke;let ct=Ke.material;ct.allowOverride===!0&&Z!==null&&(ct=Z),Ue.layers.test(ne.layers)&&Zl(Ue,W,ne,Ge,ct,je)}}function Zl(b,W,ne,Z,Q,Fe){D!==null&&Q.isNodeMaterial&&D.setObject(b,Q),b.onBeforeRender(A,W,ne,Z,Q,Fe),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(A,W,ne,Z,b,Fe),Q.transparent===!0&&Q.side===yn&&Q.forceSinglePass===!1?(Q.side=ii,Q.needsUpdate=!0,A.renderBufferDirect(ne,W,Z,Q,b,Fe),Q.side=$s,Q.needsUpdate=!0,A.renderBufferDirect(ne,W,Z,Q,b,Fe),Q.side=yn):A.renderBufferDirect(ne,W,Z,Q,b,Fe),b.onAfterRender(A,W,ne,Z,Q,Fe)}function Jl(b){let W=0;for(const ne of b)ne.texture!==null&&W++;return W}function Ln(b,W,ne){W.isScene!==!0&&(W=ot);const Z=ze.get(b),Q=S.state.lights,Fe=S.state.shadowsArray,Ke=Q.state.version,Ue=ue.getParameters(b,Q.state,Fe,W,ne,S.state.lightProbeGridArray),Ge=ue.getProgramCacheKey(Ue);let je=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;const ct=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=L.get(b.envMap||Z.environment,ct),Z.envMapRotation=Z.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,je===void 0&&(b.addEventListener("dispose",B),je=new Map,Z.programs=je,Z.programVariants=new Map);let _t=je.get(Ge);if(_t!==void 0){if(Z.currentProgram===_t&&Z.lightsStateVersion===Ke)return jl(b,Ue),_t}else Ue.uniforms=ue.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,ne,Ue),b.onBeforeCompile(Ue,A),_t=ue.acquireProgram(Ue,Ge),je.set(Ge,_t),Z.uniforms=Ue.uniforms;const Je=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Je.clippingPlanes=se.uniform),jl(b,Ue),Z.needsLights=Hh(b),Z.lightsStateVersion=Ke,Z.needsLights&&(Je.ambientLightColor.value=Q.state.ambient,Je.lightProbe.value=Q.state.probe,Je.sunLights.value=Q.state.sun,Je.sunLightShadows.value=Q.state.sunShadow,Je.directionalLights.value=Q.state.directional,Je.directionalLightShadows.value=Q.state.directionalShadow,Je.spotLights.value=Q.state.spot,Je.spotLightShadows.value=Q.state.spotShadow,Je.rectAreaLights.value=Q.state.rectArea,Je.ltc_1.value=Q.state.rectAreaLTC1,Je.ltc_2.value=Q.state.rectAreaLTC2,Je.pointLights.value=Q.state.point,Je.pointLightShadows.value=Q.state.pointShadow,Je.hemisphereLights.value=Q.state.hemi,Je.sunShadowMatrix.value=Q.state.sunShadowMatrix,Je.sunShadowCascade.value=Q.state.sunShadowCascade,Je.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Je.spotLightMatrix.value=Q.state.spotLightMatrix,Je.spotLightMap.value=Q.state.spotLightMap,Je.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Jl(S.state.lightProbeGridArray),Z.currentProgram=_t,Z.uniformsList=null,_t}function kh(b,W,ne,Z,Q){const Fe=ze.get(b),Ke=Fe.currentProgram.id+","+Z+","+Q;let Ue=Fe.programVariants.get(Ke);return Ue===void 0?(Ue=Ln(b,W,ne),Fe.programVariants.set(Ke,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=Z,Fe.toneMapping=Q),Ue}function Ql(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=Tc.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function jl(b,W){const ne=ze.get(b);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function zh(b,W,ne,Z,Q){W.isScene!==!0&&(W=ot),Qe.resetTextureUnits();const Fe=W.fog,Ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,Ue=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Pt.workingColorSpace,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,je=L.get(Z.envMap||Ke,Ge),ct=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,_t=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Je=!!ne.morphAttributes.position,U=!!ne.morphAttributes.normal,he=!!ne.morphAttributes.color;let le=Ir;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(le=A.toneMapping);const xe=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,$e=xe!==void 0?xe.length:0,Ne=ze.get(Z),xt=S.state.lights;if(_e===!0&&(pe===!0||b!==q)){const Ut=b===q&&Z.id===k;se.setState(Z,b,Ut)}let st=!1,En=!1;Z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==xt.state.version||Q.isBatchedMesh&&Ne.batching===!1||!Q.isBatchedMesh&&Ne.batching===!0||Q.isBatchedMesh&&Ne.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ne.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ne.instancing===!1||!Q.isInstancedMesh&&Ne.instancing===!0||Q.isSkinnedMesh&&Ne.skinning===!1||!Q.isSkinnedMesh&&Ne.skinning===!0||Q.isInstancedMesh&&Ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ne.instancingMorph===!1&&Q.morphTexture!==null||Ne.envMap!==je||Z.fog===!0&&Ne.fog!==Fe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==ct||Ne.vertexTangents!==_t||Ne.morphTargets!==Je||Ne.morphNormals!==U||Ne.morphColors!==he||Ne.morphTargetsCount!==$e||Ne.numLightProbeGrids!==Jl(S.state.lightProbeGridArray)?st=!0:(Ne.outputColorSpace!==Ue||Ne.toneMapping!==le)&&(En=!0):(st=!0,Ne.__version=Z.version);let Kt=Ne.currentProgram;(st===!0||En===!0)&&(Kt=En===!0?kh(Z,W,Q,Ue,le):Ln(Z,W,Q),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,Kt,Ne));let mi=!1,gr=!1,ji=!1;const Et=Kt.getUniforms(),ht=Ne.uniforms;if(Ce.useProgram(Kt.program)&&(mi=!0,gr=!0,ji=!0),Z.id!==k&&(k=Z.id,gr=!0),mi||q!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Et.setValue(V,"projectionMatrix",b.projectionMatrix),Et.setValue(V,"viewMatrix",b.matrixWorldInverse);const Zt=Et.map.cameraPosition;Zt!==void 0&&Zt.setValue(V,tt.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&Et.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,gr=!0,ji=!0)}if(Ne.needsLights&&(xt.state.sunShadowMap.length>0&&Et.setValue(V,"sunShadowMap",xt.state.sunShadowMap,Qe),xt.state.directionalShadowMap.length>0&&Et.setValue(V,"directionalShadowMap",xt.state.directionalShadowMap,Qe),xt.state.spotShadowMap.length>0&&Et.setValue(V,"spotShadowMap",xt.state.spotShadowMap,Qe),xt.state.pointShadowMap.length>0&&Et.setValue(V,"pointShadowMap",xt.state.pointShadowMap,Qe)),Q.isSkinnedMesh){Et.setOptional(V,Q,"bindMatrix"),Et.setOptional(V,Q,"bindMatrixInverse");const Ut=Q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Et.setValue(V,"boneTexture",Ut.boneTexture,Qe))}Q.isBatchedMesh&&(Et.setOptional(V,Q,"batchingTexture"),Et.setValue(V,"batchingTexture",Q._matricesTexture,Qe),Et.setOptional(V,Q,"batchingIdTexture"),Et.setValue(V,"batchingIdTexture",Q._indirectTexture,Qe),Et.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Et.setValue(V,"batchingColorTexture",Q._colorsTexture,Qe));const et=ne.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&te.update(Q,ne,Kt),(gr||Ne.receiveShadow!==Q.receiveShadow)&&(Ne.receiveShadow=Q.receiveShadow,Et.setValue(V,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(ht.envMapIntensity.value=W.environmentIntensity),ht.dfgLUT!==void 0&&(ht.dfgLUT.value=JR()),gr){if(Et.setValue(V,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Bh(ht,ji),Fe&&Z.fog===!0&&me.refreshFogUniforms(ht,Fe),me.refreshMaterialUniforms(ht,Z,Se,ge,S.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Ut=y;let Zt=0;for(const ki of S.state.lightProbeGridArray)ki.texture!==null&&(Ut.textures[Zt]=ki.texture,Ut.min[Zt]=ki.boundingBox.min,Ut.max[Zt]=ki.boundingBox.max,Ut.resolution[Zt]=ki.resolution,Zt++);for(const ki in Ut)Ut[ki].length=Zt;ht.probesSH.value=Ut.textures,ht.probesMin.value=Ut.min,ht.probesMax.value=Ut.max,ht.probesResolution.value=Ut.resolution}Tc.upload(V,Ql(Ne),ht,Qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Tc.upload(V,Ql(Ne),ht,Qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(V,"center",Q.center),Et.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Et.setValue(V,"normalMatrix",Q.normalMatrix),Et.setValue(V,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const Ut=Z.uniformsGroups;for(let Zt=0,ki=Ut.length;Zt<ki;Zt++){const Dm=Ut[Zt];J.update(Dm,Kt),J.bind(Dm,Kt)}}return Kt}function Bh(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Hh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,W,ne){const Z=ze.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=W,ze.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const ne=ze.get(b);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,ne=0){N=b,Y=W,H=ne;let Z=null,Q=!1,Fe=!1;if(b){const Ue=ze.get(b);if(Ue.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(V.FRAMEBUFFER,Ue.__webglFramebuffer),$.copy(b.viewport),ee.copy(b.scissor),De=b.scissorTest,Ce.viewport($),Ce.scissor(ee),Ce.setScissorTest(De),k=-1;return}else if(Ue.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Ue.__hasExternalTextures)Qe.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ct=b.depthTexture;if(Ue.__boundDepthTexture!==ct){if(ct!==null&&ze.has(ct)&&(b.width!==ct.image.width||b.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Fe=!0);const je=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(je[W])?Z=je[W][ne]:Z=je[W],Q=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?Z=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[ne]:Z=je,$.copy(b.viewport),ee.copy(b.scissor),De=b.scissorTest}else $.copy(qe).multiplyScalar(Se).floor(),ee.copy(it).multiplyScalar(Se).floor(),De=nt;if(ne!==0&&(Z=G),Ce.bindFramebuffer(V.FRAMEBUFFER,Z)&&Ce.drawBuffers(b,Z),Ce.viewport($),Ce.scissor(ee),Ce.setScissorTest(De),Q){const Ue=ze.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,ne)}else if(Fe){const Ue=W;for(let Ge=0;Ge<b.textures.length;Ge++){const je=ze.get(b.textures[Ge]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ge,je.__webglTexture,ne,Ue)}}else if(b!==null&&ne!==0){const Ue=ze.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ue.__webglTexture,ne)}k=-1};function eu(b){const W=ze.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=pt.textureFormatReadable(b.format),W.__typeReadable=pt.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,ne,Z,Q,Fe,Ke,Ue=0){if(!(b&&b.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ce.bindFramebuffer(V.FRAMEBUFFER,Ge);try{const je=b.textures[Ue],ct=je.format,_t=je.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);const Je=eu(je);if(Je.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-Z&&ne>=0&&ne<=b.height-Q&&V.readPixels(W,ne,Z,Q,Ee.convert(ct),Ee.convert(_t),Fe)}finally{const je=N!==null?ze.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(V.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(b,W,ne,Z,Q,Fe,Ke,Ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(W>=0&&W<=b.width-Z&&ne>=0&&ne<=b.height-Q){Ce.bindFramebuffer(V.FRAMEBUFFER,Ge);const je=b.textures[Ue],ct=je.format,_t=je.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);const Je=eu(je);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const U=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,U),V.bufferData(V.PIXEL_PACK_BUFFER,Fe.byteLength,V.STREAM_READ),V.readPixels(W,ne,Z,Q,Ee.convert(ct),Ee.convert(_t),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const he=N!==null?ze.get(N).__webglFramebuffer:null;Ce.bindFramebuffer(V.FRAMEBUFFER,he);const le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await S2(V,le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,U),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Fe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(U),V.deleteSync(le),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,ne=0){const Z=Math.pow(2,-ne),Q=Math.floor(b.image.width*Z),Fe=Math.floor(b.image.height*Z),Ke=W!==null?W.x:0,Ue=W!==null?W.y:0;Qe.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ke,Ue,Q,Fe),Ce.unbindTexture()},this.copyTextureToTexture=function(b,W,ne=null,Z=null,Q=0,Fe=0){let Ke,Ue,Ge,je,ct,_t,Je,U,he;const le=b.isCompressedTexture?b.mipmaps[Fe]:b.image;if(ne!==null)Ke=ne.max.x-ne.min.x,Ue=ne.max.y-ne.min.y,Ge=ne.isBox3?ne.max.z-ne.min.z:1,je=ne.min.x,ct=ne.min.y,_t=ne.isBox3?ne.min.z:0;else{const Et=Math.pow(2,-Q);Ke=Math.floor(le.width*Et),Ue=Math.floor(le.height*Et),b.isDataArrayTexture?Ge=le.depth:b.isData3DTexture?Ge=Math.floor(le.depth*Et):Ge=1,je=0,ct=0,_t=0}Z!==null?(Je=Z.x,U=Z.y,he=Z.z):(Je=0,U=0,he=0);const xe=Ee.convert(W.format),$e=Ee.convert(W.type);let Ne;W.isData3DTexture?(Qe.setTexture3D(W,0),Ne=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Qe.setTexture2DArray(W,0),Ne=V.TEXTURE_2D_ARRAY):(Qe.setTexture2D(W,0),Ne=V.TEXTURE_2D),Ce.activeTexture(V.TEXTURE0),Ce.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Ce.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ce.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const xt=Ce.getParameter(V.UNPACK_ROW_LENGTH),st=Ce.getParameter(V.UNPACK_IMAGE_HEIGHT),En=Ce.getParameter(V.UNPACK_SKIP_PIXELS),Kt=Ce.getParameter(V.UNPACK_SKIP_ROWS),mi=Ce.getParameter(V.UNPACK_SKIP_IMAGES);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,le.width),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,le.height),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,je),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,ct),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,_t);const gr=b.isDataArrayTexture||b.isData3DTexture,ji=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const Et=ze.get(b),ht=ze.get(W),et=ze.get(Et.__renderTarget),Ut=ze.get(ht.__renderTarget);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,et.__webglFramebuffer),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Zt=0;Zt<Ge;Zt++)gr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,Q,_t+Zt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,Fe,he+Zt)),V.blitFramebuffer(je,ct,je+Ke,ct+Ue,Je,U,Je+Ke,U+Ue,V.DEPTH_BUFFER_BIT,V.NEAREST);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||ze.has(b)){const Et=ze.get(b),ht=ze.get(W);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,C),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let et=0;et<Ge;et++)gr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Et.__webglTexture,Q,_t+et):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,Q),ji?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,Fe,he+et):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,Fe),Q!==0?V.blitFramebuffer(je,ct,je+Ke,ct+Ue,Je,U,Je+Ke,U+Ue,V.COLOR_BUFFER_BIT,V.NEAREST):ji?V.copyTexSubImage3D(Ne,Fe,Je,U,he+et,je,ct,Ke,Ue):V.copyTexSubImage2D(Ne,Fe,Je,U,je,ct,Ke,Ue);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ji?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Ne,Fe,Je,U,he,Ke,Ue,Ge,xe,$e,le.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Ne,Fe,Je,U,he,Ke,Ue,Ge,xe,le.data):V.texSubImage3D(Ne,Fe,Je,U,he,Ke,Ue,Ge,xe,$e,le):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Fe,Je,U,Ke,Ue,xe,$e,le.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Fe,Je,U,le.width,le.height,xe,le.data):V.texSubImage2D(V.TEXTURE_2D,Fe,Je,U,Ke,Ue,xe,$e,le);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,xt),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,st),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,En),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,mi),Fe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Ne),Ce.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){Y=0,H=0,N=null,Ce.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}const jR=[{id:"kinds",text:"Paint 3 kinds of thing",icon:"tree",need:3,have:n=>n.kinds},{id:"feed",text:"Feed the squirrel",icon:"acorn",need:1,have:n=>n.fed},{id:"oak",text:"Plant an acorn outside",icon:"sprout",need:1,have:n=>n.planted},{id:"petal",text:"Grind petals into paint",icon:"flower",need:1,have:n=>n.ground},{id:"lanterns",text:"Light the 4 path lanterns",icon:"lantern",need:4,have:n=>n.lanterns},{id:"mix",text:"Mix 3 colors",icon:"drop",need:3,have:n=>n.mixes},{id:"friends",text:"Bring 3 animals to the valley",icon:"paw",need:3,have:n=>n.friends},{id:"shine",text:"Paint 3 things in petal paint",icon:"star",need:3,have:n=>n.shining},{id:"visit",text:"Knock on a cabin you painted",icon:"cabin",need:1,have:n=>n.visits},{id:"rainbow",text:"See the rainbow after the rain",icon:"bow",need:1,have:n=>n.rainbows},{id:"lake",text:"Paint something on the lake",icon:"wave",need:1,have:n=>n.onLake},{id:"oaks",text:"Plant 3 acorns outside",icon:"sprout",need:3,have:n=>n.planted}],r1=[["kinds","feed","oak","petal","lanterns"],["mix","friends","shine","visit","rainbow"],["lake","petal","oaks","rainbow","lanterns"]];class eC{constructor(){this.list=[]}begin(e){this.list=r1[e%r1.length].flatMap(t=>jR.filter(i=>i.id===t)).map(t=>({aim:t,have:0,done:!1,glow:0}))}get met(){return this.list.filter(e=>e.done).length}update(e,t){let i=null;for(const r of this.list)r.glow=Math.max(0,r.glow-e/4),r.have=Math.min(r.aim.need,r.aim.have(t)),!r.done&&r.have>=r.aim.need&&(r.done=!0,r.glow=1,i=r);return i}hint(e){const t=this.list.filter(r=>!r.done).map(r=>r.aim.id);if(e.rainbow&&t.includes("rainbow"))return{text:"Look out for the rainbow",at:""};if(e.day>.72&&t.includes("lanterns"))return{text:"Light the lanterns along the path",at:"lantern"};const i=t.find(r=>r!=="rainbow"&&r!=="lanterns");return i?tC(i,e):t.includes("lanterns")?{text:"Light the path lanterns when you like",at:"lantern"}:t.includes("rainbow")&&e.day<.5?{text:"Paint until the rain comes by",at:""}:{text:"Paint whatever you like",at:""}}}function s1(n){return n.outside?{text:"Walk over an acorn in the grass",at:""}:{text:"Take an acorn from the bowl by the door",at:"bowl"}}function o1(n){return n.petals>0?{text:"Grind the petals in the mortar by the door",at:"mortar"}:n.flowersOut?{text:"Walk out and pick your wildflowers",at:"flower"}:{text:"Dab wildflowers low on the canvas",at:""}}function tC(n,e){return n==="kinds"?{text:"Paint with another brush",at:""}:n==="mix"?{text:"Mix two paints on the palette",at:"palette"}:n==="lake"?{text:"Dab a tree onto the lake",at:""}:n==="feed"||n==="friends"?e.acorns>0?{text:"Feed the squirrel on the sill",at:"sill"}:s1(e):n==="oak"||n==="oaks"?e.acorns<1?s1(e):e.outside?{text:"Look down at the grass and plant it",at:""}:{text:"Walk outside with your acorn",at:""}:n==="petal"?o1(e):n==="shine"?e.petalPaint?e.shines?{text:"Dab something in petal paint",at:""}:{text:"Load petal paint from the jar",at:"jar"}:o1(e):e.cabinsOut?{text:"Walk out and knock on your cabin",at:"cabin"}:{text:"Dab a cabin low on the canvas",at:""}}const nC=[[.18,"Morning"],[.38,"Late morning"],[.5,"Midday"],[.74,"Afternoon"],[.9,"Golden hour"],[2,"Sunset"]];function iC(n){for(const[e,t]of nC)if(n<e)return t;return"Sunset"}const rC=["summer","autumn","winter"],$r=(n,e)=>({name:n,color:new Te(e)}),Ii=[$r("Titanium white",16250090),$r("Cadmium yellow",16765471),$r("Yellow ochre",13209390),$r("Bright red",14826018),$r("Crimson",10690634),$r("Phthalo blue",2057144),$r("Sap green",5012010),$r("Van Dyke brown",5978658)],bc=Ii.length;class sC{constructor(){this.amounts=[...Ii.map(()=>0),0],this.petal=new Te(16777215),this.color=new Te(15327176)}get empty(){return this.count===0}get count(){return this.amounts.filter(e=>e>.05).length}get shines(){return this.amounts[bc]>.05}add(e){const t=this.amounts.reduce((i,r)=>i+r,0);if(t>3)for(let i=0;i<this.amounts.length;i+=1)this.amounts[i]*=3/t;this.amounts[e]+=1,this.blend()}wash(){this.amounts.fill(0),this.blend()}blend(){let e=0,t=0,i=0,r=0;if(this.amounts.forEach((s,o)=>{const a=o===bc?this.petal:Ii[o].color;e+=s,t+=s*Math.log(a.r+.02),i+=s*Math.log(a.g+.02),r+=s*Math.log(a.b+.02)}),e===0){this.color.set(15327176);return}this.color.setRGB(Math.max(0,Math.exp(t/e)-.02),Math.max(0,Math.exp(i/e)-.02),Math.max(0,Math.exp(r/e)-.02))}names(){const e=this.amounts.map((t,i)=>({amount:t,name:i===bc?"Petal paint":Ii[i].name})).filter(t=>t.amount>.05);return e.sort((t,i)=>i.amount-t.amount),e.length===0?"Clean brush":e.length===1?e[0].name:e.length===2?`${e[0].name} and ${e[1].name.toLowerCase()}`:`A mix of ${e.length} paints`}}const Sr=(...n)=>n.map(e=>new Te(e)),Kn=n=>new Te(n),zl={summer:{grass:Kn(7312448),grassDry:Kn(11052627),far:Kn(6261333),shore:Kn(12035450),water:Kn(4027281),fir:Sr(3894076,3104581,4880954),leaf:Sr(8102458,6263872,9678922),flower:Sr(15910205,15262964,14247578,9073880)},autumn:{grass:Kn(10128194),grassDry:Kn(12622412),far:Kn(9075272),shore:Kn(11573874),water:Kn(3827328),fir:Sr(4154432,5073468,3495743),leaf:Sr(14189612,12865578,14725178),flower:Sr(13136943,14202442,10115740)},winter:{grass:Kn(15002094),grassDry:Kn(13620952),far:Kn(12767192),shore:Kn(13489884),water:Kn(8364984),fir:Sr(5601386,4614754,6982264),leaf:Sr(12101004,12891292,11049098),flower:Sr(15331062,13162734,15255764)}};function iM(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=a1(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][f]);const m=a1(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function a1(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Yt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const x=c.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function oC(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],u=new Map,c=[],h=["getX","getY","getZ","getW"],f=e*.5,p=Math.log10(1/e),m=Math.pow(10,p),x=f*m;for(let d=0;d<s;d++){const v=i?i.getX(d):d;let M="";for(let y=0,E=a.length;y<E;y++){const S=a[y],_=n.getAttribute(S),w=_.itemSize;for(let P=0;P<w;P++)M+=`${Math.trunc(_[h[P]](v)*m+x)},`}M in t?c.push(t[M]):(l.push(v),t[M]=o,c.push(o),o++)}const g=n.clone();for(const d in n.attributes)g.setAttribute(d,l1(n.attributes[d],l,u));for(const d in n.morphAttributes)g.morphAttributes[d]=n.morphAttributes[d].map(v=>l1(v,l,u));return g.setIndex(c),g}function l1(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let u=0;u<e.length;u++)for(let c=0;c<s;c++)l[u*s+c]=r.array[e[u]*s+c];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function pi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const vt=(n,e,t)=>Math.max(e,Math.min(t,n)),xn=(n,e,t)=>n+(e-n)*t,Gt=(n,e,t)=>{const i=vt((t-n)/(e-n),0,1);return i*i*(3-2*i)};function Zu(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function ti(n,e){const t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i,o=r*r*(3-2*r),a=s*s*(3-2*s);return xn(xn(Zu(t,i),Zu(t+1,i),o),xn(Zu(t,i+1),Zu(t+1,i+1),o),a)}function Xi(n,e,t){let i=0,r=.5,s=0;for(let o=0;o<t;o+=1)i+=ti(n,e)*r,s+=r,r*=.5,n=n*2.03+17.1,e=e*2.03+9.7;return i/s}function ol(n,e=1,t=1){const i=n.getRGB({r:0,g:0,b:0},_n),r=s=>Math.round(vt(s*e,0,1)*255);return`rgba(${r(i.r)},${r(i.g)},${r(i.b)},${t.toFixed(3)})`}function pn(n,e,t=0,i=1){const r=new Te(e),s=pi(i),o=n.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l+=1){const u=1+(s()-.5)*t;a[l*3]=r.r*u,a[l*3+1]=r.g*u,a[l*3+2]=r.b*u}return n.setAttribute("color",new Yt(a,3)),n}function Ei(n){const e=n.map(t=>{const i=t.index?t.toNonIndexed():t;return i.attributes.color||pn(i,16777215),i});return iM(e,!1)}function rM(n){n.deleteAttribute("normal");const e=oC(n,1e-4);return e.computeVertexNormals(),e}function fr(n,e,t,i){const r=rM(n),s=r.attributes.position,o=new I;for(let a=0;a<s.count;a+=1){o.set(s.getX(a),s.getY(a),s.getZ(a));const l=ti(o.x*t+i*3.1+o.y*t*.7,o.z*t+i*1.7-o.y*t*.6)-.5;o.multiplyScalar(1+l*e),s.setXYZ(a,o.x,o.y,o.z)}return r.computeVertexNormals(),r}class Bl{constructor(){this.piles=new Map}add(e,t,i=0,r=0,s=0,o=0,a=0,l=0,u=16777215,c=0){const h=t.index?t.toNonIndexed():t.clone();h.attributes.color||pn(h,u,c,Math.round(Math.abs(i*31+r*57+s*91)*10)+1),h.applyMatrix4(new Mt().makeRotationFromEuler(new On(o,a,l)).setPosition(i,r,s));const f=this.piles.get(e);f?f.push(h):this.piles.set(e,[h])}box(e,t,i,r,s,o,a,l=16777215,u=0,c=0,h=0){const f=new kt(t,i,r);aC(f,t,i,r),this.add(e,f,s,o,a,u,c,h,l)}build(e,t=!0){const i=[];for(const[r,s]of this.piles){const o=new dt(iM(s,!1),r);o.castShadow=t,o.receiveShadow=!0,e.add(o),i.push(o)}return i}}function aC(n,e,t,i){const r=n.attributes.uv,s=[[i,t],[i,t],[e,i],[e,i],[e,t],[e,t]];for(let o=0;o<6;o+=1){const[a,l]=s[o];for(let u=0;u<4;u+=1){const c=o*4+u,h=r.getX(c)*a+o*.37,f=r.getY(c)*l+o*.21;a>=l?r.setXY(c,h,f):r.setXY(c,f,h)}}}const Ft={x:5,z:4,wall:3.1,ridge:4.9},dn={left:-3,right:2.6,bottom:.7,top:2.95},Xt={left:3.3,right:4.45,top:2.2},_s=-6.4,Va=1.62,jn={x:.4,z:-.95},Uo=1.2,Fo=.8,es=.436,Ci=new I(jn.x,.88,-2.14),xi=new I(.6,1.85,3.8),Tt={x:-5,z:-56,rx:25,rz:12.5,level:-6.1};function Dr(n,e){const t=Math.atan2(e-Tt.z,n-Tt.x),i=1+Math.sin(t*3+1)*.07+Math.sin(t*5)*.05;return 1-Math.hypot((n-Tt.x)/Tt.rx,(e-Tt.z)/Tt.rz)/i}function rn(n,e){const t=-e,i=Gt(9,44,t);let r=-.5-i*5.4;const s=Math.max(0,t-76);r+=s*.125*Gt(76,130,t)+(Xi(n*.016+4,e*.016,3)-.42)*26*Gt(84,190,t);const o=Math.max(0,Math.abs(n)-26-i*10);r+=o*.17*Gt(0,30,o),r+=(ti(n*.09,e*.09)-.5)*1.1*Gt(8,22,Math.hypot(n,e+2)),t<-6&&(r+=(-6-t)*.09),r-=Gt(225,300,t)*30;const a=Dr(n,e);if(a>-.35){const l=Gt(-.35,.02,a);r=r*(1-l)+(Tt.level+.15)*l-Gt(0,.3,a)*1.4}return r}function $f(n,e){if(e>_s&&Math.abs(n)<5.3)return 0;const t=rn(n,e);return e>_s-1.5&&Math.abs(n)<5.3?Math.max(t,t*vt((_s-e)/1.5,0,1)):t}const Qn=new I(jn.x,Va,jn.z),lh=Math.tan(Il.degToRad(19)),sM=lh*(Uo/Fo),uh=Il.degToRad(3.5),oM=new I(0,Math.sin(uh),-Math.cos(uh)),aM=new I(0,Math.cos(uh),Math.sin(uh));function lM(n,e,t){return t.copy(oM).addScaledVector(aM,(1-2*e)*lh).setX((2*n-1)*sM).normalize()}const Ju=new I;function Jp(n){Ju.copy(n).sub(Qn);const e=Math.max(1,Ju.dot(oM));return{u:.5+Ju.x/e/sM/2,v:.5-Ju.dot(aM)/e/lh/2,scale:1/(2*e*lh)}}const sr=new I;function uM(n,e,t){lM(n,e,sr);const i=Math.hypot(sr.x,sr.z),r=sr.x/i,s=sr.z/i,o=sr.y/i;let a=9;for(let c=9;c<240;c+=.5+c*.022){if(Qn.y+o*c<=rn(Qn.x+r*c,Qn.z+s*c)){let h=a,f=c;for(let p=0;p<7;p+=1){const m=(h+f)/2;Qn.y+o*m<=rn(Qn.x+r*m,Qn.z+s*m)?f=m:h=m}return t.set(Qn.x+r*f,0,Qn.z+s*f),t.y=rn(t.x,t.z),{sky:!1,distance:f}}a=c}let l=-9,u=150;for(let c=90;c<225;c+=5){const h=(rn(Qn.x+r*c,Qn.z+s*c)-Qn.y)/c;h>l&&(l=h,u=c)}return t.set(Qn.x+r*u,0,Qn.z+s*u),t.y=rn(t.x,t.z),{sky:!0,distance:u}}function u1(n,e,t,i){return lM(n,e,sr),i.copy(Qn).addScaledVector(sr,t/Math.hypot(sr.x,sr.z))}function lC(n,e){for(const r of e){const s=n.x-r.x,o=n.z-r.z,a=Math.hypot(s,o),l=r.r+.25;a<l&&a>1e-4&&(n.x=r.x+s/a*l,n.z=r.z+o/a*l)}const t=Dr(n.x,n.z);if(t>.02){const r=n.x-Tt.x,s=n.z-Tt.z,o=1+t*.5;n.x=Tt.x+r*o,n.z=Tt.z+s*o}const i=n.x>Xt.left+.22&&n.x<Xt.right-.22;n.z>-4.02?(n.x=vt(n.x,-5+.45,Ft.x-.45),n.z=Math.min(n.z,Ft.z-.5),(!i||n.x>Xt.right||n.x<Xt.left)&&(n.z=Math.max(n.z,-4+.45)),n.z<-4+.45&&(n.x=vt(n.x,Xt.left+.24,Xt.right-.24))):(n.z>-4.45&&(i?n.x=vt(n.x,Xt.left+.24,Xt.right-.24):n.z=-4.45),n.x=vt(n.x,-42,42),n.z=Math.max(n.z,-104))}function Kr(n,e,t,i,r=!0){const s=n.canvas2d(e,e),o=s.getContext("2d",{willReadFrequently:!0}),a=o.createImageData(e,e);for(let u=0;u<e;u+=1)for(let c=0;c<e;c+=1){const[h,f,p]=t(c/e,u/e),m=(u*e+c)*4;a.data[m]=vt(h,0,1)*255,a.data[m+1]=vt(f,0,1)*255,a.data[m+2]=vt(p,0,1)*255,a.data[m+3]=255}o.putImageData(a,0,0);const l=new Nh(s);return r&&(l.wrapS=Rl,l.wrapT=Rl),i&&(l.colorSpace=_n),l.anisotropy=8,l}const Zr=(n,e,t)=>{const i=vt((e-.8)*5,0,1),r=vt((t-.8)*5,0,1),s=n(e,t)*(1-i)+n(e-1,t)*i,o=n(e,t-1)*(1-i)+n(e-1,t-1)*i;return s*(1-r)+o*r};function uC(n){const e=(p,m)=>{const x=Xi(p*3+5,m*9,3);return .74+Math.abs(Math.sin((m*9+x*2.2)*Math.PI))*.13+(ti(p*9,m*90)-.5)*.12},t=Kr(n,256,(p,m)=>{const x=Zr(e,p,m);return[x,x*.97,x*.93]},!0),i=Kr(n,512,(p,m)=>{const x=Math.floor(m*6),g=m*6-x,d=x*.37%1,v=(p+d)%1,M=Math.min(g,1-g)<.025||Math.min(v,1-v)<.004?.4:1,y=.8+ti(x*7.3,3)*.32,E=Zr((S,_)=>e(S+x*.31,_*1.3+x),p,m)*y*M;return[E,E*.96,E*.9]},!0),r=Kr(n,256,(p,m)=>{const x=.62+Zr((g,d)=>Xi(g*5,d*22,3),p,m)*.46;return[x,x*.97,x*.94]},!0),s=Kr(n,256,(p,m)=>{let x=9,g=9,d=0;for(let y=-1;y<6;y+=1)for(let E=-1;E<6;E+=1){const S=(E+5)%5,_=(y+5)%5,w=(E+.2+ti(S*9.1,_*5.3)*.7)/5,P=(y+.2+ti(S*3.7+20,_*8.9)*.7)/5,A=Math.hypot((p-w)*1,(m-P)*1.35);A<x?(g=x,x=A,d=S*7+_):A<g&&(g=A)}const M=(.36+vt((g-x)*28,0,1)*.4)*(.85+ti(d*3.3,1)*.3)+(Zr((y,E)=>Xi(y*14,E*14,3),p,m)-.5)*.22;return[M,M*.98,M*.95]},!0),o=Kr(n,128,(p,m)=>{const g=.82+Math.sin(p*128*Math.PI*.5)*Math.sin(m*128*Math.PI*.5)*.12+(ti(p*40,m*40)-.5)*.1;return[g,g,g]},!1),a=Kr(n,256,(p,m)=>{const x=.45+Zr((g,d)=>Xi(g*26,d*26,3),p,m)*.8;return[x,x,x]},!0),l=Kr(n,512,(p,m)=>{const x=Zr((v,M)=>Xi(v*6,M*6,3),p,m),g=Zr((v,M)=>Xi(v*60,M*60,2),p,m),d=.68+x*.2+g*.2;return[d,d,d*.96]},!0),u=Kr(n,256,(p,m)=>{const x=.6+Zr((g,d)=>Xi(g*6,d*24,3),p,m)*.5;return[x,x,x]},!1),c=(p,m)=>{const x=n.canvas2d(p,p),g=x.getContext("2d",{willReadFrequently:!0}),d=g.createRadialGradient(p/2,p/2,0,p/2,p/2,p/2);for(const[M,y]of m)d.addColorStop(M,y);g.fillStyle=d,g.fillRect(0,0,p,p);const v=new Nh(x);return v.colorSpace=_n,v},h=c(64,[[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,0.55)"],[1,"rgba(255,255,255,0)"]]),f=c(64,[[0,"rgba(0,0,0,0.6)"],[.5,"rgba(0,0,0,0.38)"],[1,"rgba(0,0,0,0)"]]);return{wood:t,planks:i,bark:r,stone:s,cloth:o,fleck:a,ground:l,water:u,glow:h,patch:f}}function cC(n){const e=n.canvas2d(512,512),t=e.getContext("2d",{willReadFrequently:!0});["#7a2f2a","#c9a15a","#35505c","#d8c59a","#8a3b30","#466a5e","#c9a15a","#5c2a2c"].forEach((o,a)=>{t.fillStyle=o,t.beginPath(),t.arc(256,256,252-a*31,0,Math.PI*2),t.fill()});const r=pi(5);for(let o=6;o<252;o+=7){const a=Math.floor(o*.7);for(let l=0;l<a;l+=1){const u=l/a*Math.PI*2+o%14*.02;t.strokeStyle=r()<.5?"rgba(255,240,210,0.16)":"rgba(20,10,8,0.2)",t.lineWidth=2.4,t.beginPath(),t.arc(256,256,o,u,u+4/o),t.stroke()}}const s=new Nh(e);return s.colorSpace=_n,s.anisotropy=8,s}const lr=[{kind:"fir",brush:"Fan brush",paints:"Fir trees",head:"fan",most:90},{kind:"leaf",brush:"Round brush",paints:"Leafy trees",head:"round",most:80},{kind:"cloud",brush:"Blending brush",paints:"Clouds",head:"flat",most:30},{kind:"mountain",brush:"Palette knife",paints:"Mountains",head:"knife",most:16},{kind:"cabin",brush:"Flat brush",paints:"Little cabins",head:"flat",most:14},{kind:"flower",brush:"Fine brush",paints:"Wildflowers",head:"fine",most:70}],al=lr.map(n=>n.kind),c1=236,Tm=-4,h1=170,hC={fir:5.6,leaf:4.8,cloud:1,mountain:1,cabin:3.1,flower:2.1},f1=new Te(16777215);function cM(n,e,t){const i=zl[e],r=s=>s[Math.floor(t*s.length)%s.length].clone();return n==="fir"?r(i.fir):n==="leaf"?r(i.leaf):n==="flower"?r(i.flower):n==="cloud"?new Te(16775922):n==="cabin"?new Te(9067062):new Te(8689325)}function ch(n,e,t,i,r,s){const o=pi(i*7919+13),a=o(),l=r?r.clone():cM(n,s,o());r&&n==="cloud"&&l.lerp(f1,.5),r&&n==="mountain"&&l.lerp(f1,.14),r&&(n==="fir"||n==="leaf")&&l.multiplyScalar(.92+o()*.16);const u=new I;let c=hC[n]*(.85+a*.32),h=0,f=!1,p=!1;if(n==="mountain")u1(e,Math.min(t,.5),c1,u),u.y=Math.max(u.y,20+a*6),c=u.y-Tm,h=c1;else{const m=uM(e,t,u);h=m.distance,n==="cloud"&&(m.sky||h>130)?(u1(e,t,h1,u),c=13+a*9,h=h1):n==="cloud"?(p=!0,c=2.6+h*.055,u.y+=c*.3):(c*=vt(.46+h/55,.6,3.3),f=Dr(u.x,u.z)>-.01,f&&(u.y=-5.75))}return{kind:n,u:e,v:t,seed:i,color:l,mixed:r!==null,pos:u,size:c,distance:h,island:f,mist:p,shine:!1}}const ts="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Kf=23,Qp=3;function fC(n,e){const t=[],i=n.slice(-Kf*Qp);for(let r=0;r<Qp;r+=1){let s=ts[e==="summer"?0:e==="autumn"?1:2];for(const o of i.slice(r*Kf,(r+1)*Kf)){const a=o.color.getRGB({r:0,g:0,b:0},_n),l=Math.round(vt(a.r,0,1)*15)*256+Math.round(vt(a.g,0,1)*15)*16+Math.round(vt(a.b,0,1)*15);s+=ts[al.indexOf(o.kind)*10+o.seed%10]+ts[Math.round(vt(o.u,0,1)*63)]+ts[Math.round(vt(o.v,0,1)*63)]+ts[l>>6]+ts[l&63]}t.push(s)}return t}function dC(n){let e="summer";const t=[];for(const i of n){const r=ts.indexOf(i.charAt(0));e=r===1?"autumn":r===2?"winter":"summer";for(let s=1;s+4<i.length;s+=5){const o=[0,1,2,3,4].map(c=>ts.indexOf(i.charAt(s+c))),a=al[Math.floor(o[0]/10)];if(!a||o.some(c=>c<0))continue;const l=ch(a,o[1]/63,o[2]/63,o[0]%10+10*t.length,null,e),u=o[3]*64+o[4];l.color.setRGB((u>>8&15)/15,(u>>4&15)/15,(u&15)/15,_n),t.push(l)}}return{season:e,things:t}}const pC=13218954;function bm(n,e,t,i){const r=new It,s=lr[n].head,o=(f,p)=>{const m=new dt(f,p);m.castShadow=!0,r.add(m)};if(s==="knife"){const f=new ql;return f.moveTo(0,0),f.quadraticCurveTo(.022,-.03,.016,-.1),f.lineTo(-.016,-.1),f.quadraticCurveTo(-.022,-.03,0,0),o(new Dh(f,{depth:.0015,bevelEnabled:!1}),i),o(new Ct(.004,.005,.05,8).translate(0,-.12,0),t),o(new Ct(.011,.014,.12,12).translate(0,-.2,0),e),r}const a=s==="fan"?.25:s==="flat"?.42:1,l=s==="fan"?.042:s==="flat"?.028:s==="fine"?.007:.017,u=s==="fan"?.011:s==="flat"?.024:s==="fine"?.005:.013,c=s==="fine"?.03:.052,h=s==="round"||s==="fine"?l*.4:l;return o(new Ct(h,u,c,18,3).scale(1,1,a).translate(0,-c/2,0),i),o(new Ct(u*1.08,.0075,.045,16).scale(1,1,Math.max(.5,a)).translate(0,-c-.022,0),t),o(new Ct(.0075,.0042,.24,12).translate(0,-c-.165,0),e),r}function mC(n,e){const t=new It,i=B=>new Ht(B),r=i({vertexColors:!0,map:e.wood,bumpMap:e.wood,bumpScale:.8,roughness:.78}),s=i({color:13803626,map:e.bark,bumpMap:e.bark,bumpScale:1.6,roughness:.86}),o=i({color:12619614,map:e.planks,bumpMap:e.planks,bumpScale:1.2,roughness:.62}),a=i({vertexColors:!0,map:e.stone,bumpMap:e.stone,bumpScale:3,roughness:.94}),l=i({color:12170408,map:e.fleck,bumpMap:e.fleck,bumpScale:.3,roughness:.34,metalness:.85}),u=i({color:2894378,map:e.fleck,bumpMap:e.fleck,bumpScale:1,roughness:.6,metalness:.6}),c=i({vertexColors:!0,map:e.cloth,bumpMap:e.cloth,bumpScale:1.5,roughness:.95}),h=new Bl,f=pi(4),p=11040840,m=.155,x=Math.ceil(Ft.wall/(m*1.86)),g=(B,ce)=>{const Pe=new Ct(m*(.95+f()*.1),m*(.95+f()*.1),B,12,1),Be=Pe.attributes.uv;for(let Xe=0;Xe<Be.count;Xe+=1)Be.setXY(Xe,Be.getY(Xe)*B*.7+f()*.004,Be.getX(Xe));return ce==="x"?Pe.rotateZ(Math.PI/2):Pe.rotateX(Math.PI/2)},d=(B,ce,Pe,Be,Xe)=>{if(ce-B<.05)return;const wt=(B+ce)/2;Xe==="x"?h.add(s,g(ce-B,"x"),wt,Pe,Be):h.add(s,g(ce-B,"z"),Be,Pe,wt)};for(let B=0;B<x;B+=1){const ce=m+B*m*1.86,Pe=Ft.x+.12,Be=Ft.z+.12;let Xe=-Pe-.3;ce>dn.bottom-.08&&ce<dn.top+.08&&(d(Xe,dn.left,ce,-Be,"x"),Xe=dn.right),ce<Xt.top+.08&&(d(Xe,Xt.left,ce,-Be,"x"),Xe=Xt.right),d(Xe,Pe+.3,ce,-Be,"x"),d(-Pe-.3,Pe+.3,ce,Be,"x"),d(-Be-.3,Be+.3,ce+m*.93,-Pe,"z"),d(-Be-.3,Be+.3,ce+m*.93,Pe,"z")}const v=x*m*1.86,M=Math.atan2(Ft.ridge-v,Ft.z+.2);for(let B=0;B<7;B+=1){const ce=v+m*.9+B*m*1.86,Pe=(Ft.z+.2)*(1-(ce-v)/(Ft.ridge-v))+.1;if(Pe>.2)for(const Be of[-1,1])d(-Pe,Pe,ce,Be*(Ft.x+.12),"z")}const y=Math.hypot(Ft.z+.9,(Ft.ridge-v)*((Ft.z+.9)/(Ft.z+.2)));for(const B of[-1,1]){const ce=new kt(Ft.x*2+1.4,.12,y),Pe=ce.attributes.uv;for(let Be=0;Be<Pe.count;Be+=1)Pe.setXY(Be,Pe.getX(Be)*7,Pe.getY(Be)*4);h.add(o,ce,0,Ft.ridge+.12-Math.sin(M)*y*.5,B*Math.cos(M)*y*.5,B*M,0,0)}for(const B of[-3.4,0,3.4]){h.box(r,.2,.24,Ft.z*2,B,v-.02,0,10120260),h.box(r,.16,Ft.ridge-v-.1,.16,B,(Ft.ridge+v)/2,0,10120260);for(const ce of[-1,1])h.box(r,.16,.18,y*.93,B,Ft.ridge-.08-Math.sin(M)*y*.47,ce*Math.cos(M)*y*.47,10120260,ce*M)}h.box(r,Ft.x*2,.2,.2,0,Ft.ridge-.14,0,9068604);for(const B of[-1,1])h.box(r,.16,.34,Ft.z*2+.3,B*(Ft.x+.03),.15,0,p);h.box(r,Ft.x*2,.2,.12,0,.1,Ft.z-.02,p),h.box(r,Xt.left+Ft.x,.2,.12,(Xt.left-Ft.x)/2,.1,-4+.02,p);const E=new kt(Ft.x*2+.4,.2,Ft.z*2+.4),S=E.attributes.uv;for(let B=0;B<S.count;B+=1)S.setXY(B,S.getX(B)*4.4,S.getY(B)*5);h.add(o,E,0,-.1,0);const _=new kt(10.4,.16,2.3),w=_.attributes.uv;for(let B=0;B<w.count;B+=1)w.setXY(B,w.getX(B)*4,w.getY(B)*1.3);h.add(o,_,0,-.08,_s+1.15);for(const B of[-5,-2.5,0,2.5,5])h.add(s,new Ct(.1,.12,1,10),B,-.6,_s+.2);for(let B=0;B<3;B+=1)h.box(r,1.5,.08,.36,3.9,-.13-B*.15,_s-.2-B*.34,9266496);const P=dn.right-dn.left,A=(dn.right+dn.left)/2,R=dn.top-dn.bottom,D=(dn.top+dn.bottom)/2;h.box(r,P+.36,.09,.5,A,dn.bottom-.02,-3.98,p),h.box(r,P+.36,.16,.36,A,dn.top+.06,-4.04,p);for(const B of[dn.left-.05,dn.right+.05])h.box(r,.16,R+.1,.38,B,D,-4.04,p);for(const B of[dn.left+1.18,dn.right-.42])h.box(r,.05,R,.08,B,D,-4.1,p);h.box(r,P,.04,.07,A,dn.top-.36,-4.1,p);for(const B of[Xt.left-.04,Xt.right+.04])h.box(r,.13,Xt.top+.1,.4,B,Xt.top/2,-4.04,p);h.box(r,Xt.right-Xt.left+.3,.14,.4,(Xt.left+Xt.right)/2,Xt.top+.07,-4.04,p);for(let B=0;B<5;B+=1)h.box(r,.05,2.12,.21,Xt.right+.02,1.08,-4.4-B*.215,B%2?10120005:11172430);for(const B of[.5,1.7])h.box(r,.04,.12,1.05,Xt.right-.03,B,-4.83,7030057);h.add(l,new Jt(.035,12,8),Xt.right-.05,1.05,-5.25);const G=-5+.35,C=1.2;for(const B of[C-.8,C+.8])h.box(a,.8,1.25,.42,G,.62,B,12037536);h.box(a,.8,.4,2.02,G,1.42,C,12037536),h.box(a,.6,3.6,1.3,G-.08,3.2,C,11379606),h.box(a,.2,1.3,1.3,G-.36,.6,C,3814191),h.box(a,1.25,.1,2.2,G+.22,.05,C,10984848),h.box(r,.62,.11,2.3,G+.2,1.68,C,7030057);for(let B=0;B<3;B+=1)h.add(s,new Ct(.07,.075,.8,9).rotateX(Math.PI/2),G+.02+(B-1)*.13,.2+(B===1?.12:0),C+(B-1)*.03,0,(B-1)*.2);for(let B=0;B<9;B+=1)h.add(s,new Ct(.075,.08,.5,9).rotateZ(Math.PI/2),G+.05,.085+Math.floor(B/4)*.14,C+1.32+B%4*.155+Math.floor(B/4)*.07);const F=new I(G+.24,1.9,C+.75);[8207156,4151907,10978371,5531199,8018552,9062956].forEach((B,ce)=>h.box(c,.17,.2+ce%3*.025,.036,G+.22,1.84+ce%3*.012,C-.85+ce*.041,B,0)),h.add(u,new Ct(.075,.09,.05,16),F.x,1.76,F.z),h.add(u,new Ct(.05,.065,.02,16),F.x,2.03,F.z),h.add(u,new Xo(.085,.006,6,18,Math.PI),F.x,2.03,F.z,0,Math.PI/2);const H=11041098,N=Ci.x;for(const B of[-1,1])h.box(r,.05,1.3,.04,N+B*.36,.6,Ci.z-.13,H,-.3,0,B*.12);h.box(r,.05,1.3,.04,N,.6,Ci.z-.56,H,.35),h.box(r,1,.05,.12,N,Ci.y-.4,Ci.z+.17,H,-es),h.box(r,.72,.04,.03,N,.3,Ci.z+.06,H);const k=(B,ce,Pe,Be,Xe)=>{h.box(r,Pe,.045,Be,B,Xe-.02,ce,11896146);for(const wt of[-1,1])for(const en of[-1,1])h.box(r,.045,Xe-.04,.045,B+wt*(Pe/2-.05),(Xe-.04)/2,ce+en*(Be/2-.05),10120772);h.box(r,Pe-.1,.03,Be-.1,B,Xe*.35,ce,10516042)};k(-.62,-1.86,.66,.62,.74),k(1.5,-1.86,.74,.66,.74);const q=-2.02;h.box(r,.6,.07,.1,-.62,.78,q,9068604);const $=new I(-.5,.86,-1.7);h.add(l,new Ct(.085,.08,.17,24,1,!0),$.x,.825,$.z),h.add(l,new Xo(.086,.005,6,24).rotateX(Math.PI/2),$.x,.91,$.z),h.add(c,fr(new Jt(.11,16,10).scale(1.2,.18,.8),.5,14,3),-.8,.755,-1.7,0,.6,0,13222062);const ee=i({color:10465454,roughness:.12,map:e.fleck,bumpMap:e.water,bumpScale:.3}),De=new dt(new Wo(.082,24).rotateX(-Math.PI/2),ee);De.position.set($.x,.885,$.z),t.add(De);const j=new ql;j.absellipse(0,0,.33,.25,0,Math.PI*2,!1,0);const Me=new Wp;Me.absellipse(.2,-.14,.035,.028,0,Math.PI*2,!0,0),j.holes.push(Me);const Oe=new Dh(j,{depth:.012,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:40}),ge=new I(1.46,.79,-1.86);h.add(r,Oe,ge.x,ge.y-.02,ge.z,-Math.PI/2+.12,0,0,12159573);const Se=Ii.map((B,ce)=>{const Pe=xn(Math.PI*1.06,-Math.PI*.06,ce/7);return new I(ge.x+Math.cos(Pe)*.265,ge.y+.012+Math.sin(Pe)*.022,ge.z-Math.sin(Pe)*.18+.01)});Ii.forEach((B,ce)=>{const Pe=new dt(fr(new Jt(.034,18,12),.9,40,ce+2).scale(1.05,.6,.95),i({color:B.color,roughness:.32,map:e.cloth,bumpMap:e.fleck,bumpScale:1}));Pe.position.copy(Se[ce]),Pe.castShadow=!0,t.add(Pe)});const Ye=i({color:15327176,roughness:.34,map:e.cloth,bumpMap:e.fleck,bumpScale:1.5}),bt=[[0,.02,.085],[-.06,.05,.05],[.07,.055,.045]].map(([B,ce,Pe],Be)=>{const Xe=new dt(fr(new Jt(1,18,10),.5,3,Be+5),Ye);return Xe.scale.set(Pe,.006,Pe*.7),Xe.position.set(ge.x+B,ge.y+.004-ce*.1,ge.z+ce),Xe.visible=!1,t.add(Xe),Xe});k(4.35,-1.5,.75,1.15,.76);const qe=new I(4.3,.86,-1.45);h.add(r,new Hs([new de(.001,.01),new de(.09,.012),new de(.15,.06),new de(.17,.11),new de(.158,.11),new de(.135,.06),new de(.001,.03)],28),qe.x,.765,qe.z,0,0,0,9067060),h.add(c,new Ct(.045,.038,.1,18),4.42,.81,-1.88,0,0,0,6127494);const it=new I(4.28,.83,-1.12);h.add(a,new Hs([[.001,0],[.06,0],[.065,.015],[.055,.03],[.085,.07],[.095,.115],[.08,.115],[.065,.07],[.001,.045]].map(([B,ce])=>new de(B,ce)),26),it.x,.76,it.z,0,0,0,13222582);const nt=new It,oe=new dt(new Bs(.016,.15,6,12),i({color:14209218,roughness:.8,map:e.stone,bumpMap:e.stone,bumpScale:1}));oe.position.y=.09,oe.castShadow=!0,nt.add(oe),nt.position.set(it.x,.815,it.z);const Re=i({color:16777215,roughness:.7,side:yn,map:e.cloth}),_e=new hr(new Wo(.02,8).scale(1,.7,1),Re,16);for(let B=0;B<16;B+=1)_e.setMatrixAt(B,new Mt().compose(new I(it.x+Math.cos(B*2.4)*.011*(B%6),.832+B%4*.005,it.z+Math.sin(B*2.4)*.011*(B%6)),new Un().setFromEuler(new On(-1.2+B%3*.3,B,B*2)),new I(1,1,1)));_e.visible=!1;const pe=new I(1.79,.79,-2.09),be=new dt(new Hs([[.001,0],[.036,0],[.04,.01],[.04,.065],[.032,.078],[.034,.088]].map(([B,ce])=>new de(B,ce)),22),i({color:14674662,roughness:.1,map:e.fleck,transparent:!0,opacity:.36,side:yn,depthWrite:!1}));be.position.set(pe.x,.745,pe.z);const tt=i({color:16777215,roughness:.3,map:e.cloth,emissive:16777215,emissiveIntensity:.25}),We=new dt(new Ct(.035,.034,.05,20),tt);We.position.set(pe.x,.775,pe.z),We.visible=!1,t.add(nt,_e,be,We);let ot=0;const at=i({vertexColors:!0,roughness:.5,map:e.fleck,bumpMap:e.fleck,bumpScale:.6}),ut=new hr(Am(),at,7);for(let B=0;B<7;B+=1){const ce=B*.9;ut.setMatrixAt(B,new Mt().compose(new I(qe.x+(B?Math.cos(ce)*.07:0),qe.y-(B?.02:-.012),qe.z+(B?Math.sin(ce)*.07:0)),new Un().setFromEuler(new On(1.2,ce*2,.4)),new I(1,1,1)))}ut.castShadow=!0,t.add(ut);const V=-3.1,Dt=2.6,rt=9067576;for(const B of[-1,1])h.add(r,new Xo(.95,.025,6,20,.95).rotateZ(-Math.PI/2-.475).rotateY(Math.PI/2+.7),V+Math.cos(.7)*B*.26,.975,Dt-Math.sin(.7)*B*.26,0,0,0,rt);const pt=(B,ce,Pe,Be,Xe,wt,en=0)=>{const gn=new kt(B,ce,Pe).rotateX(en).translate(Be,Xe,wt).rotateY(.7);h.add(r,gn,V,0,Dt,0,0,0,rt)};pt(.56,.05,.5,0,.46,0);for(const B of[-1,1])pt(.045,.44,.045,B*.25,.25,.2),pt(.045,1.02,.045,B*.25,.6,-.26,-.14),pt(.06,.035,.5,B*.28,.7,.02),pt(.04,.26,.04,B*.27,.58,.2);for(let B=0;B<5;B+=1)pt(.045,.58,.018,-.17+B*.085,.78,-.29,-.14);pt(.54,.09,.03,0,1.08,-.335,-.14),h.add(c,new kt(.5,.07,.44).rotateY(.7),V,.51,Dt,0,0,0,9059124);const Ce=new dt(new Wo(1.55,56).rotateX(-Math.PI/2),i({map:cC(n),bumpMap:e.cloth,bumpScale:3,roughness:.98}));Ce.scale.set(1.15,1,.9),Ce.position.set(-.6,.012,1.5),Ce.receiveShadow=!0,t.add(Ce),h.add(a,new Ct(.2,.15,.32,20),4.45,.16,3.3,0,0,0,11888970);const St=i({color:6130248,side:yn,map:e.fleck,bumpMap:e.fleck,bumpScale:1,roughness:.6});for(let B=0;B<15;B+=1){const ce=.5+f()*.5,Pe=new Nn(.13,ce,2,7).translate(0,ce/2,0),Be=Pe.attributes.position;for(let Xe=0;Xe<Be.count;Xe+=1){const wt=Be.getY(Xe)/ce;Be.setX(Xe,Be.getX(Xe)*Math.sin(Math.min(1,wt*1.05+.1)*Math.PI)*1.2),Be.setZ(Xe,wt*wt*ce*.7+Math.abs(Be.getX(Xe))*.5),Be.setY(Xe,Be.getY(Xe)*(1-wt*.22))}Pe.computeVertexNormals(),h.add(St,Pe,4.45,.28,3.3,0,B*2.4,0)}const ze=(B,ce)=>{const Pe=new Nn(ce,2.5,26,4),Be=Pe.attributes.position;for(let Xe=0;Xe<Be.count;Xe+=1)Be.setZ(Xe,Math.sin(Be.getX(Xe)/ce*26)*.045);Pe.computeVertexNormals(),h.add(Qe,Pe,B,1.85,-3.72)},Qe=i({color:11028538,side:yn,map:e.cloth,bumpMap:e.cloth,bumpScale:2,roughness:.96});ze(-3.28,.5),ze(2.86,.42),h.add(u,new Ct(.016,.016,6.7,8).rotateZ(Math.PI/2),-.2,3.1,-3.72);const L=(B,ce,Pe)=>{const Be=new It,Xe=new Bl,wt=B*.055;Xe.box(r,B+wt*2,wt,.05,0,ce/2+wt/2,0,Pe),Xe.box(r,B+wt*2,wt,.05,0,-ce/2-wt/2,0,Pe);for(const en of[-1,1])Xe.box(r,wt,ce,.05,en*(B/2+wt/2),0,0,Pe);return Xe.build(Be),Be},T=[[-1.35,1.95],[2.55,1.95],[-3,2],[4,2]].map(([B,ce])=>{const Pe=L(1.02,.68,10120260),Be=new dt(new Nn(1.02,.68),i({roughness:.6}));return Pe.add(Be),Pe.position.set(B,ce,xi.z),Pe.rotation.y=Math.PI,Pe.visible=!1,t.add(Pe),{group:Pe,face:Be}}),K=L(Uo*1.2,Fo*1.2,11569738);K.position.copy(xi),K.rotation.y=Math.PI;const ae=new dt(new Nn(Uo*1.2,Fo*1.2),i({color:9206366,map:e.cloth,bumpMap:e.cloth,bumpScale:1,roughness:1}));ae.position.z=-.02,K.add(ae),t.add(K),h.add(l,new Ct(.03,.03,.5,14).rotateZ(Math.PI/2),xi.x,2.62,xi.z-.24),h.add(l,new Ct(.008,.008,.3,8).rotateX(1.2),xi.x,2.62,xi.z-.1);const ue=h.build(t);for(const B of ue)(B.material===Qe||B.material===St)&&(B.castShadow=!0);const me=new It,Ae=new dt(new kt(Uo,Fo,.03),i({color:15261903,map:e.cloth,bumpMap:e.cloth,bumpScale:1,roughness:.95}));Ae.castShadow=!0,Ae.receiveShadow=!0,Ae.position.z=-.017;const re=new dt(new Nn(Uo,Fo),i({roughness:.62}));re.receiveShadow=!0,me.add(Ae,re),me.position.copy(Ci),me.rotation.x=-es,t.add(me);const se=i({color:pC,roughness:.9,map:e.cloth,bumpMap:e.cloth,bumpScale:2}),we=i({color:11893055,map:e.wood,bumpMap:e.wood,bumpScale:.6,roughness:.42}),O=lr.map((B,ce)=>{const Pe=bm(ce,we,l,se);return Pe.position.set(-.62-.235+ce*.094,1.06,q),Pe.rotation.x=-.06,t.add(Pe),Pe}),te=new I(G+.1,.45,C),ie=new to({map:e.glow,color:16749632,transparent:!0,blending:ta,depthWrite:!1}),Ie=[0,1,2,3,4,5].map(B=>{const ce=new dt(new Nn(1,1).rotateY(Math.PI/2),ie);return ce.position.set(te.x+.05+B%2*.05,.4,C+(B-2.5)*.11),t.add(ce),ce}),Ee=new qp(16747325,8,8,1.6);Ee.position.set(G+.75,.8,C);const z=new qp(16761466,0,11,1.4);z.position.set(.4,2.7,.9),t.add(Ee,z);const J=new dt(new Jt(.052,18,12).scale(1,2.1,1),i({color:16769712,map:e.cloth,emissive:16753984,emissiveIntensity:.05,roughness:.2,transparent:!0,opacity:.85}));J.position.copy(F);const fe=new dt(new Jt(.1,20,14),i({color:16771268,map:e.cloth,emissive:16756816,emissiveIntensity:.05,roughness:.3}));fe.position.set(.4,2.72,.5);const X=new dt(new Ct(.008,.008,1.9,6),u);X.position.set(.4,3.75,.5);const ye=new dt(new pr(.24,.16,28,1,!0),i({color:5597530,side:yn,map:e.fleck,bumpMap:e.fleck,bumpScale:.5,roughness:.4,metalness:.3}));ye.position.set(.4,2.86,.5),ye.castShadow=!0,t.add(J,fe,X,ye);const ke=new Te(10465454),ve=ke.clone();return{group:t,board:me,face:re,frame:K,gallery:T,rack:O,pigments:Se,washAt:$,bowlAt:qe,mortarAt:it,jarAt:pe,lampAt:F,fireAt:te,nuts:ut,sillAt:new I(2.02,dn.bottom+.025,-3.93),solids:[{x:N,z:Ci.z-.15,r:.62},{x:-.62,z:-1.9,r:.38},{x:1.5,z:-1.9,r:.42},{x:4.35,z:-1.5,r:.55},{x:G+.1,z:C-.5,r:.7},{x:G+.1,z:C+.5,r:.7},{x:G,z:C+1.6,r:.5},{x:V,z:Dt,r:.5},{x:4.45,z:3.3,r:.35}],smear(B){for(const ce of bt)ce.visible=!B.empty;Ye.color.copy(B.color),B.empty||ve.lerp(B.color,.12)},petals(B,ce){_e.visible=B!==null,B&&Re.color.copy(B),We.visible=ce!==null,ce&&(tt.color.copy(ce),tt.emissive.copy(ce))},grind(){ot=1.4},update(B,ce,Pe,Be,Xe,wt){ot=Math.max(0,ot-B);const en=Math.min(1,ot*3);nt.rotation.set(.42*xn(1,Math.cos(ce*13),en),0,-.42*xn(1,Math.sin(ce*13),en));const gn=wt?.35:1;Ie.forEach((un,Cn)=>{const Pn=Math.sin(ce*7*gn+Cn*2.1)*.5+Math.sin(ce*11.3*gn+Cn)*.5,zn=(.5+Pn*.1-Math.abs(Cn-2.5)*.07)*(1+Xe*.7);un.scale.set(1,zn*1.5,.42+Pn*.04),un.position.y=.22+zn*.5}),Ee.intensity=(7+Math.sin(ce*9*gn)*.7+Math.sin(ce*14.7*gn)*.5)*(1+Pe*.7+Xe);const Bt=Math.max(Be,Pe*.7);z.intensity=Bt*9,fe.material.emissiveIntensity=.05+Bt*2.2,J.material.emissiveIntensity=.05+Bt*2.4,ve.lerp(ke,B*.01),ee.color.copy(ve)}}}function Am(){const n=new Hs([[.001,-.024],[.004,-.019],[.011,-.012],[.0135,0],[.013,.006],[.0165,.006],[.0165,.012],[.01,.019],[.003,.021],[.0025,.029],[.001,.029]].map(([s,o])=>new de(s,o)),14),e=n.attributes.position,t=new Float32Array(e.count*3),i=new Te(12089914),r=new Te(7031340);for(let s=0;s<e.count;s+=1){const o=e.getY(s)>.0055?r:i;t.set([o.r,o.g,o.b],s*3)}return n.setAttribute("color",new Yt(t,3)),n.scale(1.3,1.3,1.3)}const gC=9,vC=3,_C=n=>n.kind==="mountain"?1:n.kind==="cloud"&&!n.mist?2:n.distance>115?4:n.distance>68?5:n.distance>40?6:n.distance>22?7:8,ll=72,hh=48;let Zf=null;function xC(){if(Zf)return Zf;const n=[],e=new I;for(let t=0;t<hh;t+=1)for(let i=0;i<ll;i+=1){const r=uM((i+.5)/ll,(t+.5)/hh,e),s=r.sky?-1:Dr(e.x,e.z);n.push({kind:r.sky?"sky":s>.02?"lake":s>-.08?"shore":"land",distance:r.distance,x:e.x,z:e.z})}return Zf=n,n}function tn(n,e,t,i,r,s,o,a,l,u){const c=Math.max(2,Math.min(7,Math.round(r/1.6))),h=Math.cos(s),f=Math.sin(s);n.lineCap="round";for(let p=0;p<c;p+=1){const m=((p+.5)/c-.5)*r,x=(u()-.5)*i*.18,g=i*(.82+u()*.3);n.strokeStyle=ol(o,a*(.86+u()*.28),l*(.7+u()*.3)),n.lineWidth=r/c*(1+u()*.7),n.beginPath(),n.moveTo(e-f*m+h*x,t+h*m+f*x),n.lineTo(e-f*m+h*g,t+h*m+f*g),n.stroke()}}const Ps=new Te(16053754),Na=new Te(4863011),Jf=new Te(4864824),d1=new Te(16767370),yC=new Te(5929530);class jp{constructor(e,t){this.things=[],this.layers=[],this.strokes=[],this.season="summer",this.dirty=!0,this.w=t,this.h=Math.round(t/1.5);const i=e.canvas2d(this.w,this.h);this.top=i.getContext("2d",{willReadFrequently:!0});for(let r=0;r<gC;r+=1)this.layers.push(e.canvas2d(this.w,this.h).getContext("2d",{willReadFrequently:!0}));this.texture=new Nh(i),this.texture.colorSpace=_n,this.texture.anisotropy=8}clear(e){this.season=e,this.things.length=0,this.strokes=[];for(const t of this.layers)t.clearRect(0,0,this.w,this.h);this.wash(this.layers[0],this.layers[vC]),this.compose()}dab(e,t=null){const i=t?this.things.indexOf(t):-1;i>=0&&this.things.splice(i,1),this.things.push(e),this.strokes.push(...this.strokesFor(e))}fill(e){for(const t of e)this.dab(t);this.finish()}finish(){for(const e of this.strokes)e.draw(this.layers[e.layer]);this.strokes=[],this.compose()}update(e){if(this.strokes.length>0){const t=Math.max(1,Math.ceil(e*Math.max(80,this.strokes.length*3)));for(const i of this.strokes.splice(0,t))i.draw(this.layers[i.layer]);this.dirty=!0}this.dirty&&this.compose()}compose(){this.dirty=!1;for(const e of this.layers)this.top.drawImage(e.canvas,0,0);this.texture.needsUpdate=!0}wash(e,t){const i=zl[this.season],r=pi(77),s=new Te(15985884),o=this.season==="winter"?new Te(12176348):new Te(8042212),a=new Te(16047296),l=new Te;e.fillStyle=ol(s),e.fillRect(0,0,this.w,this.h);const u=this.w/ll,c=this.h/hh;xC().forEach((h,f)=>{const p=f%ll,m=Math.floor(f/ll);h.kind==="sky"?l.copy(o).lerp(a,vt(m/hh/.5,0,1)**1.6):h.kind==="lake"?l.copy(i.water).lerp(o,.45):h.kind==="shore"?l.copy(i.shore):l.copy(i.grass).lerp(i.grassDry,Xi(h.x*.07,h.z*.07,2)).lerp(i.far,vt(h.distance/170,0,1)).lerp(a,vt(h.distance/420,0,.45)),l.lerp(s,.14);const x=h.kind==="land"?(ti(p*.3,m*.3)-.5)*.5:h.kind==="sky"?(r()-.5)*.9:0;tn(h.kind==="sky"?e:t,p*u-u*.3,(m+.5)*c,u*1.7,c*1.5,x,l,1,.9,r)})}strokesFor(e){const t=[],i=_C(e),r=pi(e.seed*131+7),s=Jp(e.pos),o=s.u*this.w,a=s.v*this.h,l=s.scale*this.h*e.size,u=Math.max(1.1,this.w/620),c=m=>t.push({layer:i,draw:m}),h=vt((e.distance-60)/420,0,.32),f=e.color.clone().lerp(new Te(14673126),h),p=f.clone().lerp(new Te(16773832),.3);if(e.island){const m=l*.75;c(x=>{for(let g=0;g<5;g+=1)tn(x,o-m*(1-g*.12),a+g*l*.035,m*2*(1-g*.12),l*.06,0,zl[this.season].grass,1-g*.1,.95,r)})}if(e.kind==="fir"){c(x=>tn(x,o,a,l*.98,Math.max(u,l*.05),-Math.PI/2,Na,1,.95,r));const m=9;for(let x=0;x<m;x+=1){const g=x/(m-1),d=l*(.035+g*.27),v=a-l*(.99-g*.86);c(M=>{for(const y of[-1,1])for(let E=0;E<3;E+=1){const S=d*(.7+r()*.45),_=y<0&&E<2;tn(M,o+y*S*.04,v+E*l*.026,S,Math.max(u,l*.05),y<0?Math.PI-.32-r()*.2:.32+r()*.2,_?p:f,_?1.02:.68+E*.08,.95,r)}this.season==="winter"&&!e.mixed&&tn(M,o-d*.7,v+l*.02,d*.8,Math.max(u,l*.022),.1,Ps,1,.9,r)})}}else if(e.kind==="leaf"){c(m=>{tn(m,o,a,l*.62,Math.max(u,l*.06),-Math.PI/2,Na,1.05,.95,r),tn(m,o,a-l*.4,l*.3,Math.max(u,l*.03),-Math.PI/2-.6,Na,1,.9,r),tn(m,o,a-l*.36,l*.3,Math.max(u,l*.03),-Math.PI/2+.6,Na,.9,.9,r)});for(let m=0;m<16;m+=1)c(x=>{for(let g=0;g<6;g+=1){const d=r()*Math.PI*2,v=Math.sqrt(r())*l*.36,M=Math.cos(d)*v,y=Math.sin(d)*v*.85,E=vt(.5-(M+y*1.3)/l,0,1)*(.4+m/16*.6);tn(x,o+M,a-l*.66+y,l*.07,Math.max(u*1.4,l*.075),d+1.2,E>.42?p:f,.6+E*.66,.92,r)}})}else if(e.kind==="cloud"){const m=l*1.15,x=l*(e.mist?.3:.5),g=f.clone().lerp(new Te(10465476),.45);for(let d=0;d<18;d+=1)c(v=>{for(let M=0;M<3;M+=1){const y=r()*Math.PI*2,E=Math.sqrt(r()),S=.6+.4*Math.sin((Math.cos(y)*E+e.seed)*4),_=Math.sin(y)*E*x*S-x*.2,w=_>x*.12;tn(v,o+Math.cos(y)*E*m*.8,a+Math.min(_,x*.42),l*.22,l*.17,w?.05:y+1.5,w?g:f,w?1:1.04,e.mist?.3:.62,r)}})}else if(e.kind==="mountain"){const m=Jp(new I(e.pos.x,Tm+e.size*.12,e.pos.z)).v*this.h,x=Math.max(8,m-a),g=x*1.08,d=M=>(ti(M*7+e.seed,e.seed*1.3)-.5)*g*.2,v=f.clone().lerp(Ps,.35);for(let M=0;M<26;M+=1){const y=M/25;c(E=>{const S=a+x*y,_=o+d(y)*y,w=g*Math.pow(y,.92)*(.9+ti(y*9+e.seed,3)*.2)+1,P=x/25*1.9,A=.97-Math.max(0,y-.62)*1.6,R=y<.5+(r()-.5)*.14;if(tn(E,_,S,w,P,.35,f,.62,A,r),tn(E,_,S,w,P,Math.PI-.35,R?e.mixed?v:Ps:v,R?1:.86,A,r),R)for(let D=0;D<3;D+=1)tn(E,_+w*(.12+r()*.6),S,w*.22,P*.5,.7,e.mixed?v:Ps,.86,A*.8,r)})}}else if(e.kind==="cabin"){const m=l*.62,x=l*.42;c(g=>{for(let d=0;d<6;d+=1)tn(g,o-m*.6,a-(d+.5)*(x/6),m*.75,Math.max(u,x/5.4),0,f,.92+d%2*.12,1,r)}),c(g=>{for(let d=0;d<6;d+=1)tn(g,o+m*.15,a-(d+.5)*(x/6),m*.5,Math.max(u,x/5.4),0,f,.62+d%2*.08,1,r)}),c(g=>{for(let d=0;d<7;d+=1)tn(g,o-m*.72+d*m*.028,a-x*(1+d*.09),m*.98,Math.max(u,x*.12),0,this.season==="winter"?Ps:Jf,1.15,1,r);for(let d=0;d<7;d+=1)tn(g,o+m*.22-d*m*0,a-x*(1+d*.09),m*(.56-d*.06),Math.max(u,x*.12),0,this.season==="winter"?Ps:Jf,.8,1,r)}),c(g=>{tn(g,o-m*.36,a,x*.6,Math.max(u,m*.13),-Math.PI/2,Na,.8,1,r),tn(g,o-m*.12,a-x*.5,m*.12,Math.max(u,x*.2),0,d1,1,1,r),tn(g,o+m*.34,a-x*.5,m*.1,Math.max(u,x*.2),0,d1,.95,1,r),tn(g,o+m*.05,a-x*1.5,x*.42,Math.max(u,m*.09),-Math.PI/2,Jf,1.5,1,r)}),c(g=>{for(let d=0;d<5;d+=1)tn(g,o+m*(.06+d*.05),a-x*(1.98+d*.22),m*.12,m*.1,-.9,Ps,1,.3-d*.04,r)})}else{const m=Math.round(vt(l*.9,9,46));for(let x=0;x<m;x+=1)c(g=>{const d=r()*Math.PI*2,v=Math.sqrt(r()),M=o+Math.cos(d)*v*l*.95,y=a+Math.sin(d)*v*l*.26,E=Math.max(2,l*.12);tn(g,M,y,E,u,-Math.PI/2,yC,.9,.8,r),g.fillStyle=ol(r()<.4?p:f,.9+r()*.25),g.beginPath(),g.ellipse(M,y-E,Math.max(1.3,l*.034),Math.max(1.1,l*.026),r(),0,Math.PI*2),g.fill()})}if(e.shine){const m=e.kind==="mountain"?this.h*.05:Math.max(5,l*.3),x=e.kind==="mountain"||e.kind==="cloud"||e.kind==="flower"?0:l*.5,g=f.clone().lerp(new Te(16774872),.72);for(let d=0;d<9;d+=1)c(v=>{v.fillStyle=ol(g,1,.95),v.beginPath(),v.arc(o+(r()-.5)*2*m,a-x+(r()-.5)*2*m*(e.kind==="flower"?.3:1),u*(.8+r()*.9),0,Math.PI*2),v.fill()})}return t}}const us=new I(-3.35,0,-2.75),Qf=new I(-4.2,1.22,-3.32),jf=[["cloud",.24,.2],["mountain",.62,.17],["cloud",.8,.13],["mountain",.36,.28],["fir",.42,.56],["fir",.47,.57],["leaf",.6,.6],["fir",.52,.55],["leaf",.3,.6],["cabin",.7,.78],["fir",.86,.84],["flower",.55,.9],["fir",.94,.88],["leaf",.13,.82],["flower",.4,.93],["fir",.06,.92],["cloud",.5,.08],["leaf",.21,.88]];class MC{constructor(e,t){this.group=new It,this.upper=new It,this.head=new It,this.lids=[],this.armR=new It,this.foreR=new It,this.aim=new I,this.next=0,this.strokeIn=0,this.working=0,this.talking=0,this.look=0,this.nod=0,this.blink=2,this.season="summer",this.root=new It;const i=(R,D,G,C=1)=>new Ht({color:R,roughness:D,map:G,bumpMap:G,bumpScale:C}),r=i(14262396,.62,t.cloth,.2),s=i(12177375,.9,t.cloth,.6),o=i(4019832,.93,t.cloth,.8),a=i(7030055,.98,t.fleck,2.5),l=i(5913126,.6,t.fleck,.6),u=i(11041098,.7,t.wood,1.5),c=new Ht({color:13157044,roughness:.35,metalness:.8,map:t.fleck}),h=i(2759702,.3,t.cloth,0),f=i(16052198,.4,t.cloth,0);this.facing=Math.atan2(Qf.x-us.x,Qf.z-us.z),this.group.position.copy(us),this.group.rotation.y=this.facing;const p=(R,D,G,C,F,Y)=>{const H=new dt(D,G);return H.position.set(C,F,Y),H.castShadow=!0,H.receiveShadow=!0,R.add(H),H},m=(R,D)=>new Bs(1,1,6,16).scale(R,D/3,R);for(const R of[-1,1])p(this.group,m(.088,.86),o,R*.105,.5,0),p(this.group,new Jt(.075,16,10).scale(.85,.62,1.7),l,R*.115,.045,.045);p(this.group,new Jt(.185,20,14).scale(1,.75,.72),o,0,.92,0),this.upper.position.y=.95,this.group.add(this.upper);const x=new Hs([[.001,0],[.165,0],[.18,.08],[.185,.2],[.205,.34],[.2,.43],[.14,.51],[.075,.545],[.001,.55]].map(([R,D])=>new de(R,D)),26).scale(1.08,1,.72);p(this.upper,x,s,0,0,0),p(this.upper,new Ct(.182,.182,.045,26).scale(1.06,1,.74),l,0,0,0),p(this.upper,new kt(.05,.036,.012),c,0,0,.14),p(this.upper,new Ct(.055,.062,.12,16),r,0,.58,.005),p(this.upper,new Jt(.062,14,10).scale(.8,1.15,.4),r,0,.485,.115);for(const R of[-1,1])p(this.upper,new kt(.085,.12,.012),s,R*.062,.515,.115).rotation.set(-.35,R*.35,R*.5);this.head.position.set(0,.66,.01),this.upper.add(this.head),p(this.head,new Jt(.1,24,18).scale(.94,1.2,1),r,0,.09,.02);const g=new Bl,d=pi(17);for(let R=0;R<95;R+=1){const D=R*2.39996,G=1-R/94*1.5,C=Math.sqrt(Math.max(0,1-G*G)),F=Math.cos(D)*C,Y=Math.sin(D)*C;Y>.42&&G<.62||g.add(a,fr(new zr(.05+d()*.016,2),.7,26,R),F*.148,.15+G*.142,Y*.142-.016)}g.add(a,new Jt(.143,18,14),0,.15,-.03);for(let R=0;R<26;R+=1){const D=R/25,G=(D-.5)*2.5;g.add(a,fr(new zr(.029+.008*Math.sin(D*Math.PI),1),.6,40,R+200),Math.sin(G)*.087,.012+(1-Math.cos(G))*.06-R%2*.02,.022+Math.cos(G)*.086)}for(const R of[-1,1])g.add(a,new Bs(.0125,.034,4,8).rotateZ(Math.PI/2+R*.24),R*.024,.054,.119),g.add(a,new Bs(.0065,.027,4,8).rotateZ(Math.PI/2-R*.12),R*.036,.139,.114);g.build(this.head),p(this.head,new Jt(.018,14,10).scale(.9,1.35,1.1),r,0,.085,.127),this.mouth=p(this.head,new Jt(.016,12,8).scale(1.2,.35,.5),h,0,.034,.119);for(const R of[-1,1]){p(this.head,new Jt(.0155,14,10).scale(1.05,.8,.55),f,R*.036,.113,.106),p(this.head,new Jt(.0078,12,8).scale(1,1,.5),h,R*.0355,.112,.1138);const D=p(this.head,new Jt(.0168,14,8,0,Math.PI*2,0,Math.PI/2).scale(1.06,.84,.66),r,R*.036,.113,.106);this.lids.push(D),p(this.head,new Jt(.02,12,8).scale(.45,.95,.75),r,R*.096,.085,.005)}const v=(R,D,G)=>{D.position.set(R*.205,.41,0),this.upper.add(D),p(D,m(.06,.32),s,0,-.14,0),G.position.set(0,-.28,0),D.add(G),p(G,m(.052,.16),s,0,-.045,0),p(G,m(.038,.2),r,0,-.16,0),p(G,fr(new Jt(.043,14,10).scale(.8,1.15,.7),.3,30,4),r,0,-.27,0)},M=new It,y=new It;v(1,M,y),M.rotation.set(-.25,0,.2),y.rotation.set(-1.35,0,-.35),v(-1,this.armR,this.foreR);const E=new It;E.position.set(.17,.2,.36),E.rotation.set(.22,.4,-.1),this.upper.add(E),p(E,new Ct(.2,.2,.012,32).scale(1.15,1,.8),u,0,0,0),[16250090,16765471,14826018,2057144,5012010,5978658,10690634].forEach((R,D)=>p(E,new Jt(.02,12,8).scale(1.1,.5,1),i(R,.35,t.cloth,.5),Math.cos(D*.6+2.2)*.17,.01,-Math.sin(D*.6+2.2)*.115));const S=bm(0,u,c,i(6982234,.8,t.cloth,1));S.scale.setScalar(1.25),S.position.set(0,-.44,.02),S.rotation.x=Math.PI,this.foreR.add(S);const _=new Bl;for(const R of[-1,1])_.box(u,.045,1.75,.04,R*.3,-.36,-.06,16777215,.06,0,R*.1);_.box(u,.045,1.5,.04,0,-.5,-.32,16777215,.36),_.box(u,.8,.045,.1,0,-.33,.02,16777215);const w=new It;w.position.copy(Qf),w.rotation.y=this.facing+Math.PI,_.build(w),this.painting=new jp(e,384);const P=p(w,new kt(.93,.62,.025),i(15261903,.95,t.cloth,1),0,0,.005);P.rotation.x=-.09;const A=p(P,new Nn(.93,.62),new Ht({map:this.painting.texture,bumpMap:this.painting.texture,bumpScale:1,roughness:.6}),0,0,.014);A.castShadow=!1,this.root.add(this.group,w)}begin(e){this.season=e,this.painting.clear(e),this.next=0,this.strokeIn=6,this.talking=0}say(e){this.talking=e}smile(){this.nod=1}get speaking(){return this.talking>0}update(e,t,i,r,s){if(this.painting.update(e),this.talking=Math.max(0,this.talking-e),this.nod=Math.max(0,this.nod-e*.8),this.strokeIn-=e,this.next<jf.length&&this.strokeIn<0&&i*(jf.length+1.5)>this.next+.5){const[h,f,p]=jf[this.next];this.painting.dab(ch(h,f,p,this.next+3,null,this.season)),this.next+=1,this.strokeIn=2.5,this.working=3.2}this.working=Math.max(0,this.working-e),this.aim.copy(r).sub(us);let o=Math.atan2(this.aim.x,this.aim.z)-this.facing;o=(o%(Math.PI*2)+Math.PI*2)%(Math.PI*2);const a=this.talking>0?o:Math.sin(t*.35)*.12;this.look+=(a-this.look)*Math.min(1,e*2.6),this.group.rotation.y=this.facing+this.look*.86,this.head.rotation.y=this.look*.14,this.head.rotation.x=.06+Math.sin(this.nod*9)*this.nod*.16+Math.sin(t*1.7)*.012,this.head.rotation.z=Math.sin(t*.6)*.03,this.upper.rotation.z=Math.sin(t*.5)*.018,this.upper.position.y=.95+Math.sin(t*1.5)*.004;const l=this.talking>.4?.35+Math.abs(Math.sin(t*8.5)*Math.sin(t*3.1))*1.4:.5;this.mouth.scale.y=s?.7:l,this.blink-=e,this.blink<-.13&&(this.blink=2+Math.random()*4);for(const h of this.lids)h.rotation.x=this.blink<0?1.35:.22;const u=this.talking>0?0:Math.min(1,this.working),c=Math.sin(t*11)*.055*u;this.armR.rotation.set(-.35-u*.62+Math.sin(t*1.9)*.05*u,0,-.14+Math.sin(t*1.3)*.12*u),this.foreR.rotation.set(-1.25+u*.36+c,0,.18)}}const At=(n,e,t,i,r,s,o,a,l=0)=>{const u=new zr(n,3),c=l?fr(u,.12,2/n,l):rM(u);return pn(c.scale(e,t,i).translate(r,s,o),a,.16,l+1)},Er=(n,e,t,i,r,s,o,a=0,l=0)=>pn(new Ct(n,e,t,9).rotateX(a).rotateZ(l).translate(i,r,s),o,.1);function hM(n){return new Ht({vertexColors:!0,roughness:.96,map:n.fleck,bumpMap:n.fleck,bumpScale:.5})}class SC{constructor(e,t){this.group=new It,this.body=new It,this.head=new It,this.tail=new It,this.eating=0,this.hop=0;const i=hM(e),r=11034668,s=15785152,o=(l,u)=>{const c=new dt(Ei(u),i);return c.castShadow=!0,l.add(c),c};o(this.body,[At(.06,.95,1.25,1,0,.075,0,r,3),At(.045,.85,1.2,.6,0,.078,.032,s,4),At(.036,.8,1.05,1.25,-.043,.04,.008,r,5),At(.036,.8,1.05,1.25,.043,.04,.008,r,6),At(.016,.9,.55,2,-.036,.009,.05,s),At(.016,.9,.55,2,.036,.009,.05,s),Er(.0095,.012,.062,-.027,.105,.052,r,1.1),Er(.0095,.012,.062,.027,.105,.052,r,1.1)]),this.head.position.set(0,.162,.022),o(this.head,[At(.041,.92,.95,1.08,0,0,0,r,7),At(.022,1,.8,1.1,0,-.012,.036,s),At(.0065,1.2,.9,.9,0,-.004,.06,3810336),At(.0082,.7,1,1,-.031,.009,.026,1182730),At(.0082,.7,1,1,.031,.009,.026,1182730),pn(new pr(.014,.042,8).rotateZ(.2).translate(-.022,.048,-.008),r),pn(new pr(.014,.042,8).rotateZ(-.2).translate(.022,.048,-.008),r)]);const a=[];for(let l=0;l<9;l+=1){const u=l/8;a.push(At(.028+Math.sin(u*Math.PI*.85)*.026,.8,1,1,0,.02+u*.205,-.03-Math.sin(u*2.5)*.062-(u>.8?(u-.8)*.12:0),l%3?r:11561524,l+11))}this.tail.position.set(0,.012,-.04),o(this.tail,a),this.nut=new dt(Am(),i),this.nut.position.set(0,.118,.088),this.nut.visible=!1,this.body.add(this.head,this.tail,this.nut),this.group.add(this.body),this.group.position.copy(t),this.group.scale.setScalar(1.35)}feed(){this.eating=7,this.hop=1}reset(){this.eating=0,this.nut.visible=!1}update(e,t,i,r){this.eating=Math.max(0,this.eating-e),this.hop=Math.max(0,this.hop-e*1.6),this.nut.visible=this.eating>0,this.nut.scale.setScalar(Math.min(1,this.eating/5+.2));const s=i.x-this.group.position.x,o=i.z-this.group.position.z,a=Math.hypot(s,o)<3.2,l=this.eating>0||a?Math.atan2(s,o):.5+Math.sin(t*.23)*1.1,u=Math.atan2(Math.sin(l-this.group.rotation.y),Math.cos(l-this.group.rotation.y));this.group.rotation.y+=u*Math.min(1,e*3),this.body.position.y=Math.abs(Math.sin(this.hop*Math.PI*2))*this.hop*.09,this.head.rotation.x=this.eating>0&&!r?.2+Math.sin(t*19)*.05:Math.sin(t*.9)*.08-(a?.22:0),this.head.rotation.y=this.eating>0?0:Math.sin(t*.7)*.3,this.head.rotation.z=a&&this.eating<=0?Math.sin(t*.5)*.2:0,this.tail.rotation.x=Math.sin(t*2.2)*.06+(this.eating>0?Math.sin(t*9)*.05:0)}}const wC=[{name:"rabbits",line:"Look there, by the porch. Two rabbits came to say hello."},{name:"a deer",line:"Well now, a deer has come down to the water."},{name:"bluebirds",line:"Bluebirds. A sky likes to have somebody in it."},{name:"ducks",line:"Ducks on the lake. That is a fine thing to share an acorn for."}];class EC{constructor(e){this.group=new It,this.count=0,this.shown=[0,0,0,0];const t=hM(e),i=(u,c,h,f,p)=>{const m=new It,x=new dt(Ei(u),t);return x.castShadow=!0,m.add(x),m.scale.setScalar(p),this.group.add(m),m.visible=!1,{root:m,legs:[],wings:[],x:c,z:h,seed:f}},r=u=>[At(.13,.85,.95,1.3,0,.13,-.03,u,2),At(.075,.9,1,1.1,0,.27,.12,u,3),At(.045,1,1,1,0,.15,-.2,16052198),At(.03,.62,3.1,.4,-.032,.4,.09,u),At(.03,.62,3.1,.4,.032,.4,.09,u),At(.05,.8,.5,1.7,-.07,.03,.05,u),At(.05,.8,.5,1.7,.07,.03,.05,u),At(.011,1,1,1,-.06,.29,.155,1380366),At(.011,1,1,1,.06,.29,.155,1380366)],s=11041102,o=[At(.3,.72,.8,1.55,0,.95,0,s,4),At(.2,.7,.7,1.3,0,.88,.02,14204052,5),Er(.09,.14,.5,0,1.27,.5,s,.5),At(.115,.8,.9,1.5,0,1.55,.68,s,6),At(.05,1,.9,1,0,1.51,.85,3811874),At(.07,.45,1.5,.5,-.13,1.66,.58,s),At(.07,.45,1.5,.5,.13,1.66,.58,s),At(.07,.8,1.1,.7,0,1.02,-.47,16052198),At(.018,1,1,1,-.088,1.58,.74,1182987),At(.018,1,1,1,.088,1.58,.74,1182987)];for(const u of[-.12,.12]){for(const c of[-.32,.32])o.push(Er(.05,.026,.82,u,.42,c,s));o.push(Er(.012,.018,.36,u*.8,1.84,.56,13481100,-.2,-u*3),Er(.008,.012,.2,u*1.55,1.93,.62,13481100,.7,0),Er(.008,.012,.18,u*1.75,2.06,.5,13481100,-.4,-u*2))}const a=u=>[At(.17,.85,.62,1.45,0,.05,0,10127986,7),At(.08,.7,.6,1.4,0,.13,-.24,5917758),Er(.035,.05,.17,0,.18,.17,15261904),At(.075,.9,.95,1.05,0,.29,.2,u,8),At(.035,.9,.4,1.7,0,.27,.3,14196794)],l=u=>{const c=i([At(.1,.75,.75,1.5,0,0,0,4158144,9),At(.075,.8,.7,1.2,0,-.03,.03,13665352),At(.062,1,1,1,0,.05,.15,4158144),Er(.001,.014,.05,0,.045,.225,2761760,Math.PI/2),pn(new kt(.07,.01,.18).translate(0,.01,-.2),3365018)],0,0,u,1.7);for(const h of[-1,1]){const f=new dt(pn(new Jt(.1,12,8).scale(1.9,.1,.85).translate(h*.19,0,0),3497887,.2),t);c.root.add(f),c.wings.push(f)}return c};this.packs=[[i(r(10126440),-1.6,-11.2,1,1.25),i(r(13483428),-.2,-12,2,1.1)],[i(o,9.5,-40.5,3,1.6)],[l(4),l(5),l(6),l(7),l(8)],[i(a(3107404),0,0,9,2.1),i(a(9071178),0,0,10,1.9),i(a(9071178),0,0,11,1.2)]]}get many(){return this.count}clear(){this.count=0,this.shown.fill(0);for(const e of this.packs)for(const t of e)t.root.visible=!1}invite(){return this.count>=this.packs.length?-1:(this.count+=1,this.count-1)}where(e,t){return this.packs[e][0].root.getWorldPosition(t)}update(e,t,i){this.packs.forEach((r,s)=>{const o=s<this.count;if(this.shown[s]=Math.min(1,this.shown[s]+(o?e*.7:0)),!o)return;const a=this.shown[s];r.forEach((l,u)=>{l.root.visible=!0;const c=s===2?1.7:s===0?1.2:s===1?1.6:u===2?1.25:2;if(l.root.scale.setScalar(c*a*a*(3-2*a)),s===0){const h=t*.16+l.seed*.43,f=h%1,p=Math.floor(h),m=f<.35?f/.35:1,x=S=>[l.x+Math.sin(S*2.3+l.seed)*1.9,l.z+Math.cos(S*1.7+l.seed)*1.3],[g,d]=x(p),[v,M]=x(p+1),y=g+(v-g)*m,E=d+(M-d)*m;l.root.position.set(y,rn(y,E)+(m<1&&!i?Math.abs(Math.sin(m*Math.PI*4))*.2:0),E),l.root.rotation.y=Math.atan2(v-g,M-d)}else if(s===1)l.root.position.set(l.x,rn(l.x,l.z)-.03,l.z),l.root.rotation.set(Math.max(0,Math.sin(t*.21))*.1,-1.9+Math.sin(t*.11)*.3,0);else if(s===2){const h=t*.32+u*.23,f=13+u*1.3;l.root.position.set(Math.cos(h)*f+1,4.6+Math.sin(h*2.3+u)*1.5+u*.35,-31+Math.sin(h)*f*.75),l.root.rotation.set(0,Math.atan2(-Math.sin(h),Math.cos(h)*.75),.25);const p=i?.2:Math.sin(t*13+u*1.7)*.75;l.wings[0].rotation.z=-p,l.wings[1].rotation.z=p}else{const h=t*.07-u*.14;l.root.position.set(Tt.x+Math.cos(h)*Tt.rx*.5,Tt.level+Math.sin(t*1.3+u)*.03,Tt.z+Math.sin(h)*Tt.rz*.5),l.root.rotation.set(0,Math.atan2(-Math.sin(h)*Tt.rx,Math.cos(h)*Tt.rz),Math.sin(t*1.1+u)*.04)}})})}}const Ac={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const TC=new wm(-1,1,1,-1,0,1);class bC extends $t{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const AC=new bC;class Rm{constructor(e){this._mesh=new dt(AC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,TC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class fM extends da{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof An?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ol.clone(e.uniforms),this.material=new An({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Rm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class p1 extends da{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class RC extends da{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class CC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fM(Ac),this.copyPass.material.blending=zs,this.timer=new iT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}p1!==void 0&&(o instanceof p1?i=!0:o instanceof RC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PC extends da{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const LC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class la extends da{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new si(s,o,{type:ri,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new si(s,o,{type:ri,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new si(s,o,{type:ri,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=LC;this.highPassUniforms=Ol.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ol.clone(Ac.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:Ac.vertexShader,fragmentShader:Ac.fragmentShader,premultipliedAlpha:!0,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new to,this._fsQuad=new Rm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=la.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=la.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new An({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new An({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}la.BlurDirectionX=new de(1,0);la.BlurDirectionY=new de(0,1);const Qu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class IC extends da{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ol.clone(Qu.uniforms),this.material=new Gy({name:Qu.name,uniforms:this.uniforms,vertexShader:Qu.vertexShader,fragmentShader:Qu.fragmentShader}),this._fsQuad=new Rm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Q0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===j0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===em?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===im?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const NC={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vAt;
void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vAt;
void main() {
  vec3 c = texture2D(tDiffuse, vAt).rgb;
  gl_FragColor = vec4(c.r == c.r && c.g == c.g && c.b == c.b ? clamp(c, 0.0, 7.0) : vec3(0.0), 1.0);
}`};function DC(n){const e=new gm,t=(l,u)=>new to({color:new Te(l).multiplyScalar(u),side:yn}),i=new dt(new kt(20,12,20),[t(9071180,.7),t(9071180,.7),t(13622506,1.2),t(6967862,.6),t(8020040,.7),t(11060444,1)]);i.geometry.scale(-1,1,1),e.add(i);const r=new dt(new Nn(11,6),t(14478591,5));r.position.set(0,1.5,-9.8),e.add(r);const s=new dt(new Nn(2.5,2).rotateY(Math.PI/2),t(16751184,5));s.position.set(-9.8,-3,2),e.add(s);const o=new kl(n.renderer),a=o.fromScene(e,.05).texture;return o.dispose(),a}function UC(n,e,t){let i=null;const r=new de;let s=0,o=0;return a=>{if(n.quality==="low"){a.render(e,t);return}if(a.getDrawingBufferSize(r),!i){const l=new si(r.x,r.y,{type:ri,samples:n.quality==="high"?4:2});i=new CC(a,l),i.addPass(new PC(e,t)),i.addPass(new fM(NC)),i.addPass(new la(new de(r.x/2,r.y/2),.26,.6,1)),i.addPass(new IC)}(s!==r.x||o!==r.y)&&(s=r.x,o=r.y,i.setSize(s,o)),i.render()}}class FC{constructor(e){this.group=new It,this.lanterns=[],this.solids=[],this.light=new qp(16757850,0,13,1.5),this.tilt=new I,this.up=new I(0,1,0);const t=new Bl,i=new Ht({color:9069120,roughness:.88,map:e.wood,bumpMap:e.wood,bumpScale:1.4}),r=new Ht({color:3354670,roughness:.55,metalness:.6,map:e.fleck,bumpMap:e.fleck,bumpScale:.8}),s=new kt(.17,.24,.17);for(let o=0;o<4;o+=1){const a=2.5+o*6.5,l=3.9-a*.13+Math.sin(a*.22)*1.4+(o%2?-1.35:1.35),u=-7-a,c=rn(l,u);t.add(i,new Ct(.05,.065,1.5,9),l,c+.7,u),t.add(r,new kt(.22,.03,.22),l,c+1.46,u),t.add(r,new pr(.18,.13,4).rotateY(Math.PI/4),l,c+1.79,u),t.add(r,new Xo(.045,.01,6,14),l,c+1.88,u);for(const p of[-1,1])for(const m of[-1,1])t.add(r,new Ct(.01,.01,.27,5),l+p*.09,c+1.6,u+m*.09);const h=new Ht({color:13616296,roughness:.25,map:e.cloth,emissive:16752704,emissiveIntensity:0}),f=new dt(s,h);f.position.set(l,c+1.6,u),this.group.add(f),this.lanterns.push({at:f.position,lit:!1,glow:0,glass:h}),this.solids.push({x:l,z:u,r:.1})}t.build(this.group),this.ring=new dt(new $l(.2,.27,40).rotateX(-Math.PI/2),new to({color:16767370,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.ring.visible=!1,this.ring.renderOrder=4,this.group.add(this.ring,this.light)}begin(){for(const e of this.lanterns)e.lit=!1,e.glow=0;this.ring.visible=!1}get lit(){return this.lanterns.filter(e=>e.lit).length}soil(e,t,i,r){if(t.y>-.2)return null;let s=0;for(let o=0;o<4;o+=1)if(s=(e.y-rn(e.x+t.x*s,e.z+t.z*s))/-t.y,s<.5||s>7)return null;return i.copy(e).addScaledVector(t,s),i.y=rn(i.x,i.z),r.some(o=>Math.hypot(o.x-i.x,o.z-i.z)<1.3)||Dr(i.x,i.z)>-.08||i.z>_s-.9||i.z<-103?null:i}mark(e,t,i){if(this.ring.visible=e!==null,!e)return;const r=.3;this.tilt.set(rn(e.x-r,e.z)-rn(e.x+r,e.z),2*r,rn(e.x,e.z-r)-rn(e.x,e.z+r)).normalize(),this.ring.position.copy(e).addScaledVector(this.tilt,.05),this.ring.quaternion.setFromUnitVectors(this.up,this.tilt),this.ring.scale.setScalar(i?1:1+Math.sin(t*4)*.08)}update(e,t,i,r,s){let o=null,a=30;for(let c=0;c<this.lanterns.length;c+=1){const h=this.lanterns[c];h.glow+=((h.lit?1:0)-h.glow)*Math.min(1,e*3);const f=s?1:1+Math.sin(t*6+c*2)*.06;h.glass.emissiveIntensity=h.glow*(.9+i*1.5)*f;const p=h.at.distanceTo(r);h.lit&&p<a&&(a=p,o=h.at)}const l=o!==null&&this.light.position.distanceTo(o)<.4,u=l?2+i*7:0;this.light.intensity+=(u-this.light.intensity)*Math.min(1,e*6),o&&!l&&this.light.intensity<.15&&this.light.position.set(o.x,o.y-.02,o.z)}}class OC{constructor(e,t){this.count=e,this.next=0,this.at=new Float32Array(e*3),this.look=new Float32Array(e*4),this.size=new Float32Array(e),this.speed=new Float32Array(e*3),this.life=new Float32Array(e),this.full=new Float32Array(e),this.base=new Float32Array(e),this.lift=new Float32Array(e);const i=new $t;i.setAttribute("position",new Yt(this.at,3).setUsage(xf)),i.setAttribute("aLook",new Yt(this.look,4).setUsage(xf)),i.setAttribute("aSize",new Yt(this.size,1).setUsage(xf)),this.uniforms={uMap:{value:t},uScale:{value:500}};const r=new An({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:ta,vertexShader:`attribute vec4 aLook; attribute float aSize; uniform float uScale; varying vec4 vLook;
void main() { vLook = aLook; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aSize * uScale / max(0.2, -p.z); }`,fragmentShader:`uniform sampler2D uMap; varying vec4 vLook;
void main() { gl_FragColor = vec4(vLook.rgb, vLook.a * texture2D(uMap, gl_PointCoord).a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.points=new Cy(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e,t,i,r,s,o,a,l,u,c,h,f=0){const p=this.next;this.next=(p+1)%this.count,this.at.set([e,t,i],p*3),this.speed.set([r,s,o],p*3),this.look.set([u,c,h,0],p*4),this.life[p]=a,this.full[p]=a,this.base[p]=l,this.lift[p]=f}burst(e,t,i,r,s,o,a){for(let l=0;l<r;l+=1){const u=Math.random()*Math.PI*2,c=(.3+Math.random()*.7)*s;this.emit(e,t,i,Math.cos(u)*c,Math.random()*s,Math.sin(u)*c,.8+Math.random()*.9,o*(.6+Math.random()*.8),.5+a.r,.45+a.g,.3+a.b,s*.1)}}update(e,t,i){this.uniforms.uScale.value=t/(2*Math.tan(Il.degToRad(i/2)));for(let r=0;r<this.count;r+=1){if(this.life[r]<=0){this.size[r]=0;continue}this.life[r]-=e;const s=Math.max(0,this.life[r]/this.full[r]),o=Math.max(0,1-e*1.1);for(let a=0;a<3;a+=1)this.speed[r*3+a]*=o,this.at[r*3+a]+=this.speed[r*3+a]*e;this.speed[r*3+1]+=this.lift[r]*e,this.look[r*4+3]=Math.min(1,(1-s)*6)*Math.min(1,s*2),this.size[r]=this.base[r]}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aLook.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0}}const m1=1.5,g1=120,kC=new Te(16777215),zC=new Te,dh=class dh{constructor(e,t,i,r=m1){this.parts=e,this.cap=t,this.shape=i,this.seconds=r,this.grown=[],this.next=0,this.moving=!1,this.swell=1,this.lift=1,this.at=new I,this.scale=new I,this.spin=new Un;for(const s of e)s.mesh.count=0,s.mesh.frustumCulled=!1}clear(){this.grown.length=0,this.next=0,this.lift=1;for(const e of this.parts)e.mesh.count=0}fill(e){if(Math.abs(e-this.swell)>.004){this.swell=e,this.moving=!0;for(const t of this.grown)t.age>this.seconds&&(t.age=this.seconds)}}shine(e){Math.abs(e-this.lift)<.03||(this.lift=e,this.grown.forEach((t,i)=>{if(t.thing.shine)for(const r of this.parts)r.tinted&&(r.mesh.setColorAt(i,zC.copy(t.thing.color).addScalar(.06).multiplyScalar(e)),r.mesh.instanceColor&&(r.mesh.instanceColor.needsUpdate=!0))}))}add(e,t){const i=this.grown.length<this.cap?this.grown.length:this.next;this.next=(i+1)%this.cap;const r=this.grown.length>i?this.grown[i].thing:null;this.grown[i]={thing:e,age:t?this.seconds:0,turn:e.kind==="cabin"?(e.seed%7-3)*.16:e.kind==="cloud"?(e.seed%7-3)*.12:e.kind==="mountain"?e.seed%13*.48:e.seed*2.399%6.28,matrix:new Mt};for(const s of this.parts)s.mesh.count=this.grown.length,s.mesh.setColorAt(i,s.tinted?e.color:kC),s.mesh.instanceColor&&(s.mesh.instanceColor.needsUpdate=!0);return e.shine&&(this.lift=0),this.moving=!0,r}update(e,t,i,r){if(!(!this.moving&&r===0)){this.moving=!1,this.grown.forEach((s,o)=>{if(r===0&&s.age>this.seconds)return;s.age+=e,s.age<this.seconds&&(this.moving=!0);const a=vt(s.age/this.seconds,0,1),l=this.seconds>m1?.15*vt(s.age*1.1,0,1)+.85*a*a*(3-2*a):i?a*a*(3-2*a):1-Math.pow(1-a,3)*Math.cos(a*7);this.shape(s.thing,Math.max(.001,l)*this.swell,this.scale),this.at.copy(s.thing.pos),s.thing.kind==="mountain"&&(this.at.y=Tm),s.thing.island&&(this.at.y-=.05),r>0&&(this.at.x+=Math.sin(t*.03+s.thing.seed)*r*(s.thing.mist?.15:1),this.at.y+=Math.sin(t*.11+s.thing.seed*2)*r*.05),this.spin.setFromAxisAngle(dh.axis,s.turn),s.matrix.compose(this.at,this.spin,this.scale);for(const u of this.parts)u.mesh.setMatrixAt(o,s.matrix)});for(const s of this.parts)s.mesh.instanceMatrix.needsUpdate=!0}}};dh.axis=new I(0,1,0);let Tr=dh;function v1(n){const e=[],t=pi(9),i=7;for(let r=0;r<i;r+=1){const s=r/(i-1),o=.3-s*.24,a=.3-s*.1,l=new pr(o,a,14,3,!0),u=l.attributes.position,c=new Float32Array(u.count*3);for(let h=0;h<u.count;h+=1){const f=vt(.5-u.getY(h)/a,0,1),p=Math.atan2(u.getZ(h),u.getX(h)),m=Math.sin(p*7+r*2.1)*.5+.5,x=1+(m-.5)*.42*f+(t()-.5)*.08;u.setXYZ(h,u.getX(h)*x,u.getY(h)-f*f*(.05+m*.05),u.getZ(h)*x);const g=.52+m*.35*f+f*.22+s*.1,d=n&&f<.86?.75:0;c[h*3]=g*(1.02-d)+d*8,c[h*3+1]=g*(1.02-d)+d*4,c[h*3+2]=g*(.96-d)+d*5.2}l.setAttribute("color",new Yt(c,3)),l.translate(0,.3+s*.6,0),l.rotateY(r*.7),l.computeVertexNormals(),e.push(l)}return Ei(e)}function BC(){const n=[],e=pi(21),t=[[0,.72,0,.26],[.2,.62,.05,.19],[-.19,.6,.08,.2],[.04,.58,-.2,.19],[-.05,.6,.21,.18],[.1,.86,-.04,.16],[-.12,.8,-.08,.17]];for(const[i,r,s,o]of t){const a=fr(new zr(o,3),.75,11,Math.floor(e()*90)),l=a.attributes.position,u=new Float32Array(l.count*3);for(let c=0;c<l.count;c+=1){const h=.72+l.getY(c)/o*.24+(ti(l.getX(c)*40,l.getZ(c)*40+l.getY(c)*30)-.5)*.4;u.set([h,h,h*.94],c*3)}a.setAttribute("color",new Yt(u,3)),a.translate(i,r,s),n.push(a)}return Ei(n)}function HC(){const n=[],e=pi(33);for(let t=0;t<11;t+=1){const i=(t/10-.5)*1.7,r=(.2+(1-Math.abs(i))*.26)*(.8+e()*.4),s=fr(new zr(r,3),.5,5,t*7);s.scale(1.15,.85,1),s.translate(i,r*.55+(e()-.5)*.08,(e()-.5)*.4);const o=s.attributes.position;for(let a=0;a<o.count;a+=1)o.getY(a)<0&&o.setY(a,o.getY(a)*.25);s.computeVertexNormals(),n.push(pn(s,16777215))}return Ei(n)}function GC(){const n=new pr(1.08,1,72,34,!0);n.translate(0,.5,0);const e=n.attributes.position,t=new Float32Array(e.count*3);for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i),o=e.getZ(i),a=Math.atan2(o,r),l=1-s,u=1-Math.abs(ti((Math.cos(a)+2)*4.2+s*1.4,(Math.sin(a)+2)*4.2)*2-1),c=Xi(r*13+40,o*13+s*9+40,3)-.5,h=1+(u-.5)*.5*Math.min(1,l*3)+c*.16;e.setXYZ(i,r*h,s+(i>72?c*.09*Math.min(1,l*5):0),o*h);const f=.52+(u-.5)*-.36+c*.3,p=s>f?1:0,m=.5+u*.3+c*.5,x=p?1.5+u*.2:m;t.set([x*(p?1.02:.98),x,x*1.04],i*3)}return n.setAttribute("color",new Yt(t,3)),n.computeVertexNormals(),n}function VC(){const n=[];for(let i=0;i<7;i+=1){const r=.05+i*.075;for(const s of[-.33,.33])n.push(new Ct(.042,.042,1.06,7).rotateZ(Math.PI/2).translate(0,r,s));for(const s of[-.47,.47])n.push(new Ct(.042,.042,.76,7).rotateX(Math.PI/2).translate(s,r+.036,0))}n.push(new kt(.92,.56,.64).translate(0,.28,0));for(const i of[-.46,.46]){const r=new Ct(.001,.42,.3,4,1).rotateY(Math.PI/4).scale(.06,1,1.12).translate(i,.7,0);n.push(r)}const e=[];for(const i of[-1,1]){e.push(pn(new kt(1.2,.045,.6).rotateX(i*.68).translate(0,.7,i*.22),6112828,.2));for(let r=0;r<3;r+=1)e.push(pn(new kt(1.22,.03,.02).rotateX(i*.68).translate(0,.84-r*.115,i*(.085+r*.145)),4403755))}e.push(pn(new kt(.15,.5,.15).translate(.28,.93,.05),9274488,.25)),e.push(pn(new kt(.17,.36,.03).translate(-.2,.19,.375),4861212)),e.push(pn(new kt(.42,.05,.2).translate(-.2,.015,.47),8149564));for(const i of[.15,.33])e.push(pn(new kt(.03,.2,.03).translate(i-.09,.3,.382),14273712));const t=[new kt(.17,.17,.02).translate(.16,.3,.378),new kt(.02,.17,.17).translate(.512,.3,0),new kt(.02,.17,.17).translate(-.512,.3,0)];return{walls:Ei(n),rest:Ei(e),glass:Ei(t)}}function WC(){const n=[],e=[],t=pi(12);for(let i=0;i<34;i+=1){const r=t()*Math.PI*2,s=Math.sqrt(t()),o=.1+t()*.13,a=Math.cos(r)*s,l=Math.sin(r)*s;e.push(pn(new Ct(.004,.007,o,4,1,!0).translate(a,o/2,l),6259776,.4,i+1)),e.push(pn(new pr(.018,o*.7,3,1,!0).rotateZ(.5).translate(a+.02,o*.3,l),7115848,.4,i+3));const u=new pr(.036,.026,7,1).rotateX(Math.PI).rotateZ((t()-.5)*.7).translate(a,o,l);n.push(pn(u,new Te().setScalar(.8+t()*.4))),n.push(pn(new zr(.012,0).translate(a,o+.013,l),16771488))}return{heads:Ei(n),stems:Ei(e)}}class XC{constructor(e,t){this.group=new It,this.patchCount=0,this.moundCount=0,this.wind={value:0};const i=E=>{const S=new Ht({vertexColors:!0,roughness:E,map:t.fleck,bumpMap:t.fleck,bumpScale:.7,side:yn});return S.onBeforeCompile=_=>{_.uniforms.uWind=this.wind,_.vertexShader=`uniform float uWind;
${_.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17) * 0.022 * position.y * position.y;
  transformed.x += sway;
  transformed.z += sway * 0.6 + sin(uWind * 3.1 + position.x * 9.0) * 0.004 * position.y;`)},S},r=new Ht({color:7031860,roughness:.95,map:t.bark,bumpMap:t.bark,bumpScale:2}),s=(E,S,_,w,P)=>{const A=new hr(E,S,_);return A.castShadow=w,A.receiveShadow=!0,this.group.add(A),{mesh:A,tinted:P}},o=(E,S,_)=>{_.setScalar(E.size*S)},a=i(.92),l=s(v1(!1),a,90,!0,!0),u=s(v1(!0),a,90,!0,!0);this.fir={summer:l.mesh,winter:u.mesh};const c=s(new Ct(.018,.034,.5,7).translate(0,.25,0),r,90,!0,!1),h=Ei([new Ct(.022,.045,.6,8).translate(0,.3,0),new Ct(.01,.018,.3,6).translate(0,.15,0).rotateZ(.6).translate(0,.36,0),new Ct(.01,.018,.3,6).translate(0,.15,0).rotateZ(-.65).translate(0,.33,0)]);this.cloudMaterial=new Ht({roughness:1,vertexColors:!0,map:t.fleck,bumpMap:t.fleck,bumpScale:.6,emissive:16777215,emissiveIntensity:.3,transparent:!0,opacity:.94});const f=new Ht({vertexColors:!0,roughness:.9,map:t.fleck,bumpMap:t.fleck,bumpScale:2}),p=VC(),m=new Ht({roughness:.88,map:t.wood,bumpMap:t.wood,bumpScale:1.5}),x=new Ht({roughness:.85,vertexColors:!0,map:t.wood,bumpMap:t.wood,bumpScale:1.5});this.glass=new Ht({color:2894374,roughness:.25,map:t.fleck,emissive:16756810,emissiveIntensity:.5});const g=WC(),d=BC(),v=i(.85),M=i(.7);this.groves={fir:new Tr([l,u,c],90,(E,S,_)=>_.set(E.size*S*1.05,E.size*S,E.size*S*1.05)),leaf:new Tr([s(d,v,80,!0,!0),s(h,r,80,!0,!1)],80,(E,S,_)=>_.set(E.size*S*1.12,E.size*S,E.size*S*1.12)),cloud:new Tr([s(HC(),this.cloudMaterial,30,!1,!0)],30,(E,S,_)=>_.set(E.size*S,E.size*S*(E.mist?.4:.72),E.size*S*.8)),mountain:new Tr([s(GC(),f,16,!1,!0)],16,(E,S,_)=>_.set(E.size*(.5+.5*S),E.size*S,E.size*(.5+.5*S)*.8)),cabin:new Tr([s(p.walls,m,14,!0,!0),s(p.rest,x,14,!0,!1),s(p.glass,this.glass,14,!1,!1)],14,o),flower:new Tr([s(g.heads,M,70,!1,!0),s(g.stems,M,70,!1,!1)],70,(E,S,_)=>_.set(E.size*S,E.size*S*1.15,E.size*S))},this.oaks=new Tr([s(d,v,24,!0,!0),s(h,r,24,!0,!1)],24,(E,S,_)=>_.set(E.size*S*1.2,E.size*S,E.size*S*1.2),g1);const y=new to({map:t.patch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.patches=new hr(new Nn(1,1).rotateX(-Math.PI/2),y,220),this.patches.count=0,this.patches.frustumCulled=!1,this.group.add(this.patches),this.moundMaterial=new Ht({color:16777215,roughness:1,map:t.ground,bumpMap:t.ground,bumpScale:3}),this.mounds=new hr(fr(new Jt(1,20,10,0,Math.PI*2,0,Math.PI/2),.4,2,5),this.moundMaterial,40),this.mounds.count=0,this.mounds.receiveShadow=!0,this.mounds.frustumCulled=!1,this.group.add(this.mounds)}clear(e,t){this.fir.summer.visible=e!=="winter",this.fir.winter.visible=e==="winter";for(const i of[this.groves.fir,this.groves.leaf,this.groves.cloud,this.groves.mountain,this.groves.cabin,this.groves.flower,this.oaks])i.clear();this.patchCount=0,this.moundCount=0,this.patches.count=0,this.mounds.count=0,this.moundMaterial.color.copy(t)}plant(e){this.oaks.add(e,!1)}get full(){return this.oaks.grown.filter(e=>e.age>=g1).map(e=>e.thing)}get flowers(){return this.groves.flower.grown.map(e=>e.thing)}get shining(){return[this.groves.fir,this.groves.leaf,this.groves.cloud,this.groves.mountain,this.groves.cabin,this.groves.flower,this.oaks].flatMap(e=>e.grown.filter(t=>t.thing.shine).map(t=>t.thing))}add(e,t){const i=this.groves[e.kind].add(e,t);return this.ground(e),i}ground(e){const t=new Mt;if(e.kind==="fir"||e.kind==="leaf"||e.kind==="cabin"){const r=new I(rn(e.pos.x-.6,e.pos.z)-rn(e.pos.x+.6,e.pos.z),1.2,rn(e.pos.x,e.pos.z-.6)-rn(e.pos.x,e.pos.z+.6)).normalize();e.island&&r.set(0,1,0);const s=e.size*(e.kind==="cabin"?1.9:1.05);t.compose(new I(e.pos.x,e.pos.y+.07+e.distance*.0015,e.pos.z),new Un().setFromUnitVectors(new I(0,1,0),r),new I(s,1,s));const o=this.patchCount%220;this.patchCount+=1,this.patches.setMatrixAt(o,t),this.patches.count=Math.min(220,this.patchCount),this.patches.instanceMatrix.needsUpdate=!0}if(e.island){const i=e.size*.85;t.compose(new I(e.pos.x,-6.35,e.pos.z),new Un,new I(i,.62,i*.8));const r=this.moundCount%40;this.moundCount+=1,this.mounds.setMatrixAt(r,t),this.mounds.count=Math.min(40,this.moundCount),this.mounds.instanceMatrix.needsUpdate=!0}}solids(e){const t=[];for(const i of[this.groves.fir,this.groves.leaf,this.groves.cabin,this.oaks])for(const{thing:r}of i.grown)Math.abs(r.pos.x-e.x)<9&&Math.abs(r.pos.z-e.z)<9&&t.push({x:r.pos.x,z:r.pos.z,r:r.size*(r.kind==="cabin"?.56:.05)});return t}get cabins(){return this.groves.cabin.grown.map(e=>e.thing)}update(e,t,i,r,s,o,a){this.wind.value=t*(i?.4:1),this.glass.emissiveIntensity=.25+r*2.4,this.cloudMaterial.emissive.copy(s),this.groves.fir.update(e,t,i,0),this.groves.leaf.update(e,t,i,0),this.groves.cloud.update(e,t,i,i?1:5),this.groves.mountain.update(e,t,i,0),this.groves.cabin.update(e,t,i,0),this.groves.flower.fill(1+a*.4),this.groves.flower.update(e,t,i,0),this.oaks.update(e*(1+o*4),t,i,0);for(const l of[this.groves.fir,this.groves.leaf,this.groves.cloud,this.groves.mountain,this.groves.cabin,this.groves.flower,this.oaks])l.shine(1.15+r*2.2)}}class YC{constructor(e){this.group=new It,this.at=new I(.24,-.2,-.5),this.lean=new I(.3,-.75,.5),this.goal=new I,this.goalLean=new I,this.down=new I(0,-1,0),this.press=0,this.shaking=0,this.dip=0,this.clean=new Te(13218954),this.tip=new Ht({color:13218954,roughness:.6,map:e.cloth,bumpMap:e.cloth,bumpScale:2});const t=new Ht({color:11893055,roughness:.4,map:e.wood,bumpMap:e.wood,bumpScale:.6}),i=new Ht({color:12894130,roughness:.3,metalness:.85,map:e.fleck});this.brushes=lr.map((r,s)=>{const o=bm(s,t,i,this.tip);return o.visible=s===0,this.group.add(o),o}),this.group.traverse(r=>{r.castShadow=!1})}hold(e){this.brushes.forEach((t,i)=>{t.visible=i===e}),this.dip=1}dab(){this.press=1}shake(){this.shaking=1}touch(){this.dip=1}update(e,t,i,r,s,o,a){this.press=Math.max(0,this.press-e*5),this.shaking=Math.max(0,this.shaking-e*1.7),this.dip=Math.max(0,this.dip-e*3.4),this.tip.color.lerp(r.empty?this.clean:r.color,Math.min(1,e*9));const l=Math.min(1,t.aspect/1.2);i?(this.goal.copy(i),t.worldToLocal(this.goal),this.goal.multiplyScalar(1-.045*(1-Math.sin(Math.min(1,this.press)*Math.PI))),this.goalLean.set(.42*xn(.6,1,l),-.72,.62)):(this.goal.set(xn(.1,.25,l),-.2+Math.sin(s*1.4)*.004,-.66),a||(this.goal.x+=Math.sin(s*7)*.007*o,this.goal.y-=Math.abs(Math.cos(s*7))*.009*o),this.goal.y-=Math.sin(this.dip*Math.PI)*.09,this.goal.z-=Math.sin(this.dip*Math.PI)*.16,this.goalLean.set(.3,-.85,.35)),this.shaking>0&&(this.goal.x+=Math.sin(s*46)*.045*this.shaking*(a?.25:1));const u=1-Math.exp(-e*(i?22:11));this.at.lerp(this.goal,u),this.lean.lerp(this.goalLean,u).normalize(),t.updateMatrixWorld(),this.group.position.copy(this.at),t.localToWorld(this.group.position),this.group.quaternion.setFromUnitVectors(this.down,this.lean).premultiply(t.quaternion)}}const Yo='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',Gs="#fbf4e4",qC="rgba(38, 26, 18, 0.72)",Hl="#f2b84b";function Rc(n,e,t,i,r){if(n.beginPath(),e==="fir"){for(let s=0;s<3;s+=1){const o=i-r+s*r*.5,a=r*(.45+s*.2);n.moveTo(t,o),n.lineTo(t+a,o+r*.72),n.lineTo(t-a,o+r*.72),n.closePath()}n.rect(t-r*.1,i+r*.7,r*.2,r*.3)}else if(e==="leaf")n.arc(t,i-r*.4,r*.52,0,7),n.closePath(),n.moveTo(t,i),n.arc(t-r*.4,i-r*.05,r*.42,0,7),n.closePath(),n.moveTo(t,i),n.arc(t+r*.4,i-r*.05,r*.42,0,7),n.closePath(),n.rect(t-r*.1,i,r*.2,r);else if(e==="cloud")n.arc(t-r*.45,i+r*.15,r*.38,0,7),n.closePath(),n.arc(t+r*.05,i-r*.12,r*.52,0,7),n.closePath(),n.arc(t+r*.56,i+r*.18,r*.34,0,7),n.closePath(),n.rect(t-r*.45,i+r*.1,r,r*.42);else if(e==="mountain")n.moveTo(t-r,i+r*.75),n.lineTo(t-r*.15,i-r*.8),n.lineTo(t+r*.28,i),n.lineTo(t+r*.48,i-r*.28),n.lineTo(t+r,i+r*.75),n.closePath();else if(e==="cabin")n.moveTo(t-r*.95,i),n.lineTo(t,i-r*.85),n.lineTo(t+r*.95,i),n.closePath(),n.rect(t-r*.68,i,r*1.36,r*.75);else for(let s=0;s<5;s+=1){const o=s*1.2566-1.57;n.moveTo(t,i),n.arc(t+Math.cos(o)*r*.52,i+Math.sin(o)*r*.52,r*.36,0,7),n.closePath()}n.fill("nonzero")}function $C(n,e,t,i,r){if(e==="tree"){Rc(n,"fir",t,i,r);return}if(e==="flower"){Rc(n,"flower",t,i,r);return}if(e==="cabin"){Rc(n,"cabin",t,i,r);return}if(n.beginPath(),e==="acorn")n.ellipse(t,i+r*.3,r*.5,r*.66,0,0,Math.PI),n.closePath(),n.roundRect(t-r*.68,i-r*.38,r*1.36,r*.5,r*.24),n.rect(t-r*.09,i-r*.8,r*.18,r*.45);else if(e==="sprout")n.rect(t-r*.09,i-r*.1,r*.18,r),n.ellipse(t-r*.42,i-r*.3,r*.52,r*.27,.6,0,7),n.closePath(),n.ellipse(t+r*.42,i-r*.42,r*.52,r*.27,-.6,0,7);else if(e==="lantern")n.moveTo(t,i-r),n.lineTo(t+r*.62,i-r*.45),n.lineTo(t-r*.62,i-r*.45),n.closePath(),n.rect(t-r*.42,i-r*.3,r*.84,r*.85),n.rect(t-r*.62,i+r*.68,r*1.24,r*.22);else if(e==="drop")n.moveTo(t,i-r),n.quadraticCurveTo(t+r*.75,i,t+r*.55,i+r*.45),n.arc(t,i+r*.35,r*.56,.2,Math.PI-.2),n.quadraticCurveTo(t-r*.75,i,t,i-r);else if(e==="paw"){n.ellipse(t,i+r*.35,r*.52,r*.42,0,0,7),n.closePath();for(const[s,o]of[[-.66,-.12],[-.25,-.55],[.25,-.55],[.66,-.12]])n.moveTo(t+s*r,i+o*r),n.arc(t+s*r,i+o*r,r*.21,0,7),n.closePath()}else if(e==="star"){for(let s=0;s<8;s+=1){const o=s*.7854-1.5708,a=s%2?r*.34:r;s===0?n.moveTo(t+Math.cos(o)*a,i+Math.sin(o)*a):n.lineTo(t+Math.cos(o)*a,i+Math.sin(o)*a)}n.closePath()}else if(e==="bow")for(const[s,o]of[[1,.78],[.6,.38]])n.moveTo(t-s*r,i+r*.5),n.arc(t,i+r*.5,s*r,Math.PI,0),n.arc(t,i+r*.5,o*r,0,Math.PI,!0),n.closePath();else for(const s of[i-r*.35,i+r*.35])n.moveTo(t-r,s),n.quadraticCurveTo(t-r*.5,s-r*.6,t,s),n.quadraticCurveTo(t+r*.5,s+r*.6,t+r,s),n.lineTo(t+r,s+r*.28),n.quadraticCurveTo(t+r*.5,s+r*.88,t,s+r*.28),n.quadraticCurveTo(t-r*.5,s-r*.32,t-r,s+r*.28),n.closePath();n.fill("nonzero")}function dM(n,e,t,i){n.fillStyle=Hl,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="#2a1c12",n.lineWidth=Math.max(2,i*.24),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e-i*.45,t+i*.02),n.lineTo(e-i*.1,t+i*.38),n.lineTo(e+i*.48,t-i*.36),n.stroke()}const e0=25,t0=28;function KC(n,e,t,i,r){n.font=`600 14px ${Yo}`,n.textBaseline="middle",n.textAlign="left";const s=e.map(l=>l.aim.need>1&&!l.done?`${l.aim.text}: ${l.have}`:l.aim.text),o=Math.max(...e.map(l=>n.measureText(`${l.aim.text}: 0`).width))+52,a=40+e.length*e0;return qo(n,t,i,o,a,12),n.fillStyle=Gs,n.fillText("Today, if you like",t+14,i+20),e.forEach((l,u)=>{const c=i+34+e0*(u+.5);l.glow>0&&(n.globalAlpha=Math.min(1,l.glow*2)*.36,n.fillStyle=Hl,n.beginPath(),n.roundRect(t+6,c-12,o-12,24,8),n.fill(),n.globalAlpha=1),l.done?dM(n,t+23,c,8+(r?0:Math.max(0,l.glow-.8)*22)):(n.strokeStyle="rgba(251, 244, 228, 0.75)",n.lineWidth=1.5,n.beginPath(),n.arc(t+23,c,7.5,0,Math.PI*2),n.stroke()),n.fillStyle=Gs,n.font=`400 14px ${Yo}`,n.fillText(s[u],t+40,c+1)}),{x:t,y:i,w:o,h:a}}function _1(n,e,t,i,r,s,o){const a=e.length*t0+10;qo(n,t,i,a,38,12),e.forEach((f,p)=>{const m=t+5+t0*(p+.5);if(f.done){dM(n,m,i+19,9.5+(o?0:Math.max(0,f.glow-.8)*22));return}n.fillStyle=Gs,$C(n,f.aim.icon,m,i+18,7.5),f.aim.need>1&&(n.fillStyle=Hl,n.fillRect(m-9,i+31,18*f.have/f.aim.need,2.5))});const l=e.find(f=>f.glow>0);if(!l)return[{x:t,y:i,w:a,h:38}];n.font=`600 14px ${Yo}`,n.textBaseline="middle",n.textAlign="left";const u=`Done: ${l.aim.text.toLowerCase()}`,c=n.measureText(u).width+24,h=Math.min(t,r-c);return n.globalAlpha=Math.min(1,l.glow*4),qo(n,h,s,c,30,12),n.fillStyle=Gs,n.fillText(u,h+12,s+16),n.globalAlpha=1,[{x:t,y:i,w:a,h:38},{x:h,y:s,w:c,h:30}]}function qo(n,e,t,i,r,s){n.fillStyle=qC,n.beginPath(),n.roundRect(e,t,i,r,s),n.fill()}function ZC(n,e,t){const i=[];let r="";for(const s of e.split(" ")){const o=r?`${r} ${s}`:s;n.measureText(o).width>t&&r?(i.push(r),r=s):r=o}return i.push(r),i}function JC(n){n.hud.canvas.getContext("2d").clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height)}function QC(n,e){const t=n.hud.canvas,i=t.getContext("2d");i.clearRect(0,0,t.width,t.height);const r=n.hud.layout(),s=r.free,o=r.shape==="wide"?20:12,a=s.left+o,l=s.right-o,u=s.top+10,c=s.bottom-10;if(l-a<150||c-u<40)return;const h=Math.min(r.shape==="wide"?38:32,(l-a-12)/6),f=h*6+12,p=h+6,m=r.shape==="wide"?l-f:a;qo(i,m,u,f,p,12),lr.forEach((R,D)=>{const G=m+6+h*(D+.5),C=u+p/2,F=D===e.brush;F&&(i.fillStyle=Hl,i.beginPath(),i.roundRect(G-h/2+1,C-h/2+1,h-2,h-2,8),i.fill()),i.fillStyle=F?"#2a1c12":Gs,i.globalAlpha=F?1:.82,Rc(i,R.kind,G,C,h*.27),i.globalAlpha=1});let x=u+p;if(c-x>70){i.font=`600 14px ${Yo}`,i.textBaseline="middle",i.textAlign="left";const R=lr[e.brush].paints,D=e.load.names(),G=Math.min(l-a,Math.max(f,i.measureText(D).width+42,i.measureText(R).width+42)),C=r.shape==="wide"?l-G:a;qo(i,C,x+6,G,46,12),i.fillStyle=ol(e.load.color),i.beginPath(),i.arc(C+19,x+29,9,0,Math.PI*2),i.fill(),i.lineWidth=1.5,i.strokeStyle="rgba(251, 244, 228, 0.8)",i.stroke(),i.fillStyle=Gs,i.fillText(R,C+36,x+20),i.font=`400 14px ${Yo}`,i.fillText(D,C+36,x+38),x+=52}const g=[{x:m,y:u,w:Math.max(f,0),h:x-u}];if(r.shape==="wide"&&r.width>=900&&!e.atEasel&&c-u>40+e.aims.length*e0)g.push(KC(i,e.aims,a,u,e.calm));else{const R=e.aims.length*t0+10,D=r.shape==="wide"?a:r.shape==="short"?l-R:m+f+8;r.shape!=="upright"||D+R<=l?g.push(..._1(i,e.aims,D,u,l,r.shape==="upright"?x+6:u+44,e.calm)):c-x>44&&(g.push(..._1(i,e.aims,a,x+6,l,x+50,e.calm)),x+=44)}if(!e.prompt)return;const d=e.device==="touch"?"Paint or use":e.device==="gamepad"?"RT":"Click";i.font=`600 16px ${Yo}`;const v=i.measureText(d).width+18,M=ZC(i,e.prompt,Math.min(380,l-a-v-34)),y=Math.max(...M.map(R=>i.measureText(R).width)),E=v+y+34,S=20+M.length*21,_=r.shape==="wide"?r.width/2:(s.left+s.right)/2,w=Math.max(a,Math.min(l-E,_-E/2)),P=r.shape==="wide"||r.shape==="short"&&w>m+f+8;let A=e.paintPrompt?P?u:x+8:Math.min(c-S,Math.max(P?u:x+8,r.height/2+(r.shape==="short"?24:84)));for(const R of g)w<R.x+R.w+6&&w+E>R.x-6&&A<R.y+R.h+6&&A+S>R.y-6&&(A=R.y+R.h+8);A<u||A+S>c+6||!P&&A<x||(qo(i,w,A,E,S,14),i.fillStyle=Hl,i.beginPath(),i.roundRect(w+8,A+S/2-13,v,26,7),i.fill(),i.fillStyle="#2a1c12",i.textAlign="center",i.textBaseline="middle",i.fillText(d,w+8+v/2,A+S/2+1),i.textAlign="left",i.fillStyle=Gs,M.forEach((R,D)=>i.fillText(R,w+v+20,A+10+21*(D+.5)+1)))}const jC=[[-12,-5,0,4,7,12,14],[-15,-8,-3,4,7,12,16],[-19,-7,0,5,9,12,16],[-17,-5,2,7,11,14,19],[-12,-1,2,7,11,14,19],[-10,-3,2,5,9,12,14]],x1=[0,1,2,3,0,4,2,5,3],y1=[[0,2,4,3,5,4,3,2],[0,3,2,4,1,5,3,4],[0,4,3,5,6,5,3,4],[0,2,3,5,4,3,1,2]];function eP(n){const{ctx:e,out:t}=n.audio,i=e.sampleRate,r=(C,F)=>{const Y=e.createGain();return Y.gain.value=C,Y.connect(F),Y},s=r(1.4,t),o=e.createConvolver(),a=e.createBuffer(2,Math.floor(i*1.9),i);for(let C=0;C<2;C+=1){const F=a.getChannelData(C);let Y=0;for(let H=0;H<F.length;H+=1){const N=H/F.length;Y+=(Math.random()*2-1-Y)*(.75-N*.6),F[H]=Y*Math.pow(1-N,3.4)}}o.buffer=a,o.connect(r(.5,s));const l=e.createBuffer(1,i*3,i),u=l.getChannelData(0);for(let C=0;C<u.length;C+=1)u[C]=Math.random()*2-1;const c=(C,F,Y)=>{const H=e.createBufferSource();H.buffer=l,H.loop=!0;const N=e.createBiquadFilter();N.type=C,N.frequency.value=F,N.Q.value=Y;const k=r(0,s);return H.connect(N).connect(k),H.start(0,Math.random()*2),{filter:N,level:k}},h=c("bandpass",380,.6),f=c("lowpass",260,.4),p=c("bandpass",620,.5),m=c("bandpass",1700,.35),x=196,g=e.createBuffer(1,Math.floor(i*3),i);{const C=g.getChannelData(0),F=Math.round(i/x),Y=new Float32Array(F);let H=0;for(let k=0;k<F;k+=1)H+=(Math.random()*2-1-H)*.42,Y[k]=H;let N=0;for(let k=0;k<C.length;k+=1){const q=k%F,$=Y[q];C[k]=$*Math.min(1,k/60),Y[q]=($*.52+N*.48)*.9972,N=$}}const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=2300;const v=r(0,s);d.connect(v),v.connect(o);const M=(C,F,Y)=>{const H=e.createBufferSource();H.buffer=g,H.playbackRate.value=Math.pow(2,C/12)*(1+(Math.random()-.5)*.002);const N=e.createGain();N.gain.setValueAtTime(Y,F),N.gain.setTargetAtTime(0,F+1.7,.5),H.connect(N).connect(d),H.start(F),H.stop(F+4)},y=(C,F,Y,H,N,k,q=.01,$=.4)=>{const ee=e.currentTime+H,De=e.createOscillator();De.type=C,De.frequency.setValueAtTime(F,ee),De.frequency.exponentialRampToValueAtTime(Math.max(20,Y),ee+N);const j=e.createGain();if(j.gain.setValueAtTime(1e-4,ee),j.gain.exponentialRampToValueAtTime(k,ee+q),j.gain.exponentialRampToValueAtTime(1e-4,ee+N),De.connect(j).connect(s),$>0){const Me=r($,o);j.connect(Me)}De.start(ee),De.stop(ee+N+.05)},E=(C,F,Y,H,N,k,q=.01,$=.8)=>{const ee=e.currentTime+H,De=e.createBufferSource();De.buffer=l;const j=e.createBiquadFilter();j.type=C,j.Q.value=$,j.frequency.setValueAtTime(F,ee),j.frequency.exponentialRampToValueAtTime(Y,ee+N);const Me=e.createGain();Me.gain.setValueAtTime(1e-4,ee),Me.gain.exponentialRampToValueAtTime(k,ee+q),Me.gain.exponentialRampToValueAtTime(1e-4,ee+N),De.connect(j).connect(Me).connect(s),De.start(ee,Math.random()*2),De.stop(ee+N+.05)},S=C=>x*Math.pow(2,C/12);let _=0,w=0,P=2,A=1,R=.3,D=0,G=0;return{play(C,F=.5){if(e.state!=="running")return;const Y=Math.random(),H=[0,2,4,7,9,12,14,16];if(C==="dab")E("bandpass",1500+Y*900,800,0,.11,.2,.012,.7),E("bandpass",2300,1200,.05,.12,.09,.02);else if(C==="knife")E("bandpass",2600,4200,0,.26,.13,.05,2.2),y("triangle",2100,1900,.02,.12,.012);else if(C==="grow"){const N=H[vt(Math.floor(F*8),0,7)];y("sine",S(12+N),S(12+N),.12,1.5,.05,.02,1.2),y("sine",S(24+N),S(24+N),.2,1,.018,.02,1.2)}else if(C==="mix")E("lowpass",700,300,0,.24,.3,.05),y("sine",230+F*260,170+F*200,.02,.17,.06);else if(C==="wash"){for(let N=0;N<5;N+=1)y("sine",420+Math.random()*500,760+Math.random()*700,N*.075,.1,.035,.012,.2);E("bandpass",700,1500,0,.5,.16,.08)}else if(C==="shake")for(let N=0;N<6;N+=1)E("bandpass",420,240,N*.066,.055,.3,.005,1.2);else if(C==="pick")y("triangle",640,520,0,.07,.07),y("triangle",900,760,.05,.06,.04);else if(C==="nut")y("triangle",520,760,0,.09,.09),y("sine",S(19),S(19),.08,.5,.05);else if(C==="feed"){for(let N=0;N<7;N+=1)y("triangle",1700+Math.random()*700,1300,N*.07+(N>3?.12:0),.045,.028,.006,.3);for(let N=0;N<6;N+=1)E("highpass",2500,2e3,.8+N*.13,.035,.05,.004)}else if(C==="friend")[0,4,7,12].forEach((N,k)=>M(12+N,e.currentTime+k*.11,.4));else if(C==="log")E("lowpass",500,120,0,.22,.6,.006),E("bandpass",900,300,.1,1.4,.2,.3,.4);else if(C==="lamp")E("highpass",1800,3600,0,.12,.1,.02),y("sine",300,330,.08,1.4,.05,.2);else if(C==="step")E("lowpass",300+Y*90,110,0,.09,.2,.006);else if(C==="grass")E("bandpass",1300+Y*500,800,0,.13,.055,.03,.6);else if(C==="hum"){const N=96+Y*26;y("triangle",N,N*.9,0,.2,.05,.04,.4),E("bandpass",480+Y*300,420,0,.17,.028,.04,5)}else if(C==="plant")E("lowpass",420,160,0,.16,.45,.02),E("lowpass",360,140,.2,.14,.3,.02),[0,7,12].forEach((N,k)=>y("sine",S(N),S(N),.3+k*.12,.9,.05,.02,1));else if(C==="petal")E("highpass",2600,3800,0,.09,.07,.02),y("sine",S(16+H[Math.floor(Y*4)]),S(16),.04,.6,.04,.01,1);else if(C==="grind"){for(let N=0;N<5;N+=1)E("bandpass",900,1500,N*.25,.2,.17,.08,1.4);[4,7,12,16].forEach((N,k)=>y("sine",S(12+N),S(12+N),1.1+k*.09,.9,.035,.02,1))}else if(C==="knock")for(let N=0;N<3;N+=1)E("lowpass",420,200,N*.17,.07,.75,.003),y("sine",190,130,N*.17,.08,.16,.004,.5);else if(C==="aim")[0,4,7,11,14].forEach((N,k)=>{M(12+N,e.currentTime+k*.085,.36),y("sine",S(24+N),S(24+N),k*.085,1.3,.022,.01,1.4)});else if(C==="bow")[0,2,4,7,9,12,14,16].forEach((N,k)=>y("sine",S(12+N),S(12+N),k*.13,2.2,.024,.1,1.5));else if(C==="geese")for(let N=0;N<6;N+=1){const k=430+Math.random()*120;y("sawtooth",k,k*.8,N*.31+Math.random()*.12,.16,.007,.03,1.5)}else C==="flick"?E("bandpass",1900,900,0,.1,.06,.02,.8):C==="grown"?[0,7,12,19].forEach((N,k)=>M(N,e.currentTime+k*.14,.3)):C==="end"&&[0,4,7,12,16,19,24].forEach((N,k)=>M(N,e.currentTime+.2+k*.16,.5))},update(C,F){if(G+=C,e.state!=="running")return;const Y=e.currentTime,H=.5+.5*Math.sin(G*.21)*Math.sin(G*.13+1);for(h.level.gain.setTargetAtTime((.018+H*.03)*(.5+F.outside),Y,.4),h.filter.frequency.setTargetAtTime(300+H*300,Y,.6),f.level.gain.setTargetAtTime(F.fire*.16,Y,.3),p.level.gain.setTargetAtTime(F.lake*.05*(.6+.4*Math.sin(G*1.1)),Y,.3),m.level.gain.setTargetAtTime(F.rain*(.07+F.outside*.09),Y,.5),v.gain.setTargetAtTime((F.talking?.2:.3)*(1-F.outside*.25),Y,.8),w<Y&&(w=Y+.15);w<Y+.25;){const N=Math.floor(_/8),k=_%8,q=jC[x1[N%x1.length]],$=y1[(N*7+Math.floor(N/4))%y1.length],ee=N%8===7&&k>2,De=k===0?1:(k%2===0?.78:.4)+F.painted*.22-F.dusk*.2;!ee&&Math.random()<De&&M(q[$[k]],w+Math.random()*.014,k===0?.62:.3+Math.random()*.16),k===4&&Math.random()<.22&&M(q[4]+12,w+.02,.2),_+=1,w+=.36+F.dusk*.05}if(R-=C,R<0&&(R=.05+Math.random()*.5,F.fire>.05&&E("bandpass",1200+Math.random()*2500,900,0,.02+Math.random()*.03,.16*F.fire*Math.random()+.001,.002,1.5)),P-=C,P<0&&(P=1.6+Math.random()*5,F.dusk<.75&&F.rain<.3)){const N=2300+Math.random()*1700,k=(.008+Math.random()*.012)*(.6+F.outside*.9),q=2+Math.floor(Math.random()*4);for(let $=0;$<q;$+=1)y("sine",N*(1+Math.random()*.25),N*(.8+Math.random()*.4),$*.13,.09,k,.015,1)}if(A-=C,A<0&&(A=.55+Math.random()*.7,F.dusk>.35))for(let N=0;N<4;N+=1)y("sine",4300,4350,N*.045,.03,.0075*F.dusk*(.7+F.outside*.6),.008,.2);D-=C,F.talking&&D<0&&(D=.17+Math.random()*.16,this.play("hum"))}}}const ju=[{at:0,top:4887776,low:16767406,sun:16768170,power:2.5,sky:13229296,fill:1,fog:14670287},{at:.22,top:3114726,low:13625594,sun:16773590,power:3.3,sky:13952758,fill:1.15,fog:13623272},{at:.6,top:3112152,low:14740454,sun:16771520,power:3.2,sky:13820142,fill:1.1,fog:13884636},{at:.82,top:4486852,low:16304522,sun:16760944,power:2.9,sky:14207172,fill:.95,fog:15124128},{at:.95,top:4347279,low:16289106,sun:16747077,power:2.3,sky:11573940,fill:.75,fog:14260864},{at:1,top:3359087,low:15234638,sun:16740154,power:1.6,sky:9209512,fill:.62,fog:11040906}];class tP{constructor(e,t,i){this.group=new It,this.light={sun:new I(0,1,0),dusk:0,low:new Te,cloud:new Te},this.sky={uTop:{value:new Te},uLow:{value:new Te},uSun:{value:new I},uGlow:{value:new Te},uStars:{value:0}},this.wind={value:0},this.a=new Te,this.b=new Te;const r=new dt(new Jt(420,32,20),new An({uniforms:this.sky,side:ii,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform vec3 uGlow; uniform float uStars; varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(-0.02, 0.5, h), 0.7));
  float s = max(0.0, dot(d, uSun));
  c += uGlow * (pow(s, 6.0) * 0.22 + pow(s, 60.0) * 0.4 + smoothstep(0.9992, 0.9996, s) * 6.0);
  vec3 g = d * 95.0;
  float n = fract(sin(dot(floor(g), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  c += step(0.991, n) * smoothstep(0.42, 0.05, length(fract(g) - 0.5)) * uStars * (0.5 + 60.0 * (n - 0.991)) * smoothstep(0.08, 0.4, h);
  gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));r.frustumCulled=!1,r.renderOrder=-1,this.group.add(r),this.fog=new mm(13688292,.0024),t.fog=this.fog,this.hemi=new Vy(13689072,9075288,1),this.group.add(this.hemi),this.sun=new $p(16777215,3),this.sun.castShadow=!0;const s=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(s,s);const o=this.sun.shadow.camera;o.left=-30,o.right=30,o.top=30,o.bottom=-30,o.near=5,o.far=170,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.sun.target.position.set(0,0,-14),this.group.add(this.sun,this.sun.target);const a=150,l=170,u=new Nn(1,1,a,l),c=u.attributes.position,h=u.attributes.uv;for(let _=0;_<c.count;_+=1){const w=c.getX(_)*2,P=.5+c.getY(_),A=Math.sign(w)*(Math.abs(w)*60+Math.pow(Math.abs(w),3)*170),R=P<.16?xn(90,4,P/.16):4-Math.pow((P-.16)/.84,1.7)*285;c.setXYZ(_,A,rn(A,R)-(Math.abs(A)<4.6&&R>-5.8&&R<3.6?.25:0),R),h.setXY(_,A/7,R/7)}u.setAttribute("color",new Yt(new Float32Array(c.count*3),3)),u.computeVertexNormals(),this.ground=new dt(u,new Ht({vertexColors:!0,roughness:.97,map:i.ground,bumpMap:i.ground,bumpScale:.5})),this.ground.receiveShadow=!0,this.group.add(this.ground),this.waterRelief=i.water,this.water=new Ht({color:4027281,roughness:.36,metalness:0,map:i.water,bumpMap:i.water,bumpScale:.35,envMapIntensity:.4}),i.water.repeat.set(5,7);const f=new $l(.001,1,72,6).rotateX(-Math.PI/2),p=f.attributes.position;for(let _=0;_<p.count;_+=1){const w=Math.atan2(p.getZ(_),p.getX(_));let P=1.4;for(;P>.7&&Dr(Tt.x+Math.cos(w)*Tt.rx*P,Tt.z+Math.sin(w)*Tt.rz*P)<-.07;)P-=.01;p.setXYZ(_,p.getX(_)*Tt.rx*P,0,p.getZ(_)*Tt.rz*P)}const m=new dt(f,this.water);m.position.set(Tt.x,Tt.level,Tt.z),m.receiveShadow=!0,this.group.add(m);const x=[],g=pi(3);for(let _=0;_<7;_+=1){const w=.2+g()*.2,P=new Nn(.035,w,1,2).translate(0,w/2,0),A=P.attributes.position,R=new Float32Array(A.count*3);for(let D=0;D<A.count;D+=1){const G=A.getY(D)/w;A.setXYZ(D,A.getX(D)*(1-G*.8),A.getY(D),G*G*.09),R.fill(.62+G*.5,D*3,D*3+3)}P.setAttribute("color",new Yt(R,3)),x.push(P.rotateY(g()*6.3).translate((g()-.5)*.22,0,(g()-.5)*.22))}const d=new Ht({vertexColors:!0,roughness:.9,side:yn,map:i.fleck});d.onBeforeCompile=_=>{_.uniforms.uWind=this.wind,_.vertexShader=`uniform float uWind;
${_.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.8 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.12 * position.y;`)};const v=e.quality==="low"?1200:e.quality==="medium"?2600:4200;this.tufts=new hr(Ei(x),d,v);const M=new Mt,y=new Un;for(let _=0;_<v;_+=1){let w=0,P=0;for(let A=0;A<12;A+=1){const R=1+Math.pow(g(),1.6)*46;if(w=(g()-.5)*(18+R*1.5),P=_s-R,Dr(w,P)<-.12&&!this.onPath(w,P)&&ti(w*.4,P*.4)>.3)break}y.setFromAxisAngle(new I(0,1,0),g()*6.3),M.compose(new I(w,rn(w,P)-.02,P),y,new I().setScalar(.4+g()*.5)),this.tufts.setMatrixAt(_,M)}this.tufts.receiveShadow=!0,this.tufts.frustumCulled=!1,this.group.add(this.tufts);const E=[];for(let _=0;_<46;_+=1){const w=g()*Math.PI*2,P=_<30,A=P?Tt.x+Math.cos(w)*Tt.rx*(1.02+g()*.12):(g()-.5)*50,R=P?Tt.z+Math.sin(w)*Tt.rz*(1.02+g()*.12):-12-g()*26,D=.18+g()*g()*.75;E.push(pn(new zr(D,1).scale(1.2,.7,1).rotateY(g()*6).translate(A,rn(A,R)+D*.15,R),new Te(10131342).multiplyScalar(.8+g()*.4),.2,_+1))}const S=new dt(Ei(E),new Ht({vertexColors:!0,roughness:.92,map:i.fleck,bumpMap:i.fleck,bumpScale:3}));S.castShadow=!0,S.receiveShadow=!0,this.group.add(S),this.setSeason("summer")}onPath(e,t){const i=-t-7;return i>-1&&i<36&&Math.abs(e-(3.9-i*.13+Math.sin(i*.22)*1.4))<.7}setSeason(e){const t=zl[e],i=this.ground.geometry.attributes.position,r=this.ground.geometry.attributes.color,s=new Te(e==="winter"?13157050:10848866),o=e==="winter"?.93:1.25;for(let u=0;u<i.count;u+=1){const c=i.getX(u),h=i.getZ(u);this.a.copy(t.grass).lerp(t.grassDry,Gt(.35,.7,Xi(c*.07,h*.07,2))),this.a.lerp(t.far,Gt(60,170,-h));const f=Dr(c,h);this.a.lerp(t.shore,Gt(-.14,-.03,f));const p=-h-7;p>-1&&p<37&&this.a.lerp(s,1-Gt(.35,1.1,Math.abs(c-(3.9-p*.13+Math.sin(p*.22)*1.4)))),this.a.multiplyScalar(o),r.setXYZ(u,this.a.r,this.a.g,this.a.b)}r.needsUpdate=!0,this.water.color.copy(t.water);const a=new Te,l=pi(8);for(let u=0;u<this.tufts.count;u+=1)this.tufts.setColorAt(u,a.copy(t.grass).lerp(t.grassDry,l()*.8).multiplyScalar(o));this.tufts.instanceColor&&(this.tufts.instanceColor.needsUpdate=!0)}setTime(e,t,i,r=0,s=0){let o=0;for(;o<ju.length-2&&e>ju[o+1].at;)o+=1;const a=ju[o],l=ju[o+1],u=vt((e-a.at)/(l.at-a.at),0,1),c=(x,g,d)=>x.set(g).lerp(this.b.set(d),u);c(this.sky.uTop.value,a.top,l.top),c(this.sky.uLow.value,a.low,l.low),c(this.sky.uGlow.value,a.sun,l.sun),c(this.fog.color,a.fog,l.fog),c(this.sun.color,a.sun,l.sun),c(this.hemi.color,a.sky,l.sky),this.sun.intensity=xn(a.power,l.power,u),this.hemi.intensity=xn(a.fill,l.fill,u);const h=r*.86;this.sky.uTop.value.lerp(this.a.set(8689318),h),this.sky.uLow.value.lerp(this.a.set(13029074),h),this.sky.uGlow.value.multiplyScalar(1-h*.8),this.fog.color.lerp(this.a.set(11845574),h),this.sun.intensity*=1-h*.62,this.fog.density=.0024+(1-Gt(.02,.2,e))*.0042+r*.0032,this.ground.material.roughness=.97-s*.3,this.sky.uStars.value=Gt(.86,1,e)*1.5,i.environmentIntensity=.55*this.hemi.intensity;const f=xn(-.12,Math.PI+1.26,e),p=Math.max(.13,Math.sin(vt(e*.93+.13,0,1)*Math.PI)*.95),m=this.light.sun.set(Math.cos(f),p,Math.sin(f)).normalize();this.sky.uSun.value.copy(m),this.sun.position.copy(this.sun.target.position).addScaledVector(m,80),this.light.dusk=Gt(.76,1,e),this.light.low.copy(this.sky.uLow.value),this.light.cloud.copy(this.sky.uLow.value).lerp(this.a.set(16777215),.35),this.wind.value=t,this.waterRelief.offset.set(t*.004,t*.009)}}const ed=9,ec=12,M1=[15901498,16179834,8238312,16052454,14711434];class nP{constructor(e){this.group=new It,this.m=new Mt,this.turn=new Mt,this.at=new I,this.size=new I,this.spin=new Un,this.angle=new On,this.shown=0;const t=new ql;t.moveTo(0,-.02),t.bezierCurveTo(.03,.09,.13,.13,.13,.05),t.bezierCurveTo(.13,0,.09,-.01,.06,-.015),t.bezierCurveTo(.1,-.04,.09,-.11,.05,-.1),t.bezierCurveTo(.02,-.09,.01,-.05,0,-.02);const i=new Ht({roughness:.8,side:yn,map:e.fleck,bumpMap:e.fleck,bumpScale:.4});this.butterflies=new hr(new Sm(t,6).rotateX(-Math.PI/2),i,ec*2);const r=new Te;for(let l=0;l<ec*2;l+=1)this.butterflies.setColorAt(l,r.set(M1[Math.floor(l/2)%M1.length]));const s=new Ht({color:6971220,roughness:.95,side:yn,map:e.fleck,bumpMap:e.fleck,bumpScale:.5}),o=new Bs(.3,1.5,4,10).rotateZ(Math.PI/2).scale(1.2,.8,.8);this.geese=new hr(o,s,ed);const a=new Nn(.9,2.3,2,3).rotateX(-Math.PI/2).translate(0,0,1.2);this.gooseWings=new hr(a,s,ed*2);for(const l of[this.butterflies,this.geese,this.gooseWings])l.frustumCulled=!1,l.visible=!1,this.group.add(l)}update(e,t,i,r,s,o,a){const l=s||r>.12?0:Gt(.08,.16,i)*(1-Gt(.76,.84,i));this.shown+=(l-this.shown)*Math.min(1,e*1.2);const u=o.filter(f=>f.distance<60&&!f.island),c=Math.min(ec,2+u.length*2);if(this.butterflies.visible=this.shown>.02,this.butterflies.visible){for(let f=0;f<ec;f+=1){const p=u.length>0?u[u.length-1-f%u.length]:null,m=t*(.5+f%4*.09)+f*1.9,x=p?p.size*.9+.5:1.8,g=(p?p.pos.x:2+f%2*3)+Math.sin(m)*x+Math.sin(m*2.7)*.3,d=(p?p.pos.z:-9.5)+Math.cos(m*.8)*x,v=rn(g,d)+.75+Math.sin(m*1.7)*.35+(p?p.size*.18:0),M=f<c?this.shown*(p?.75+p.distance*.025:.8):1e-4,y=Math.atan2(Math.cos(m)*x,-Math.sin(m*.8)*x*.8),E=a?.4:.35+Math.sin(t*15+f*2)*.75;for(let S=0;S<2;S+=1)this.m.makeRotationY(y),this.m.multiply(this.turn.makeRotationZ(S?Math.PI-E:E)),this.m.scale(this.size.setScalar(M)),this.m.setPosition(g,v,d),this.butterflies.setMatrixAt(f*2+S,this.m)}this.butterflies.instanceMatrix.needsUpdate=!0}const h=(i-.77)/.12;if(this.geese.visible=h>0&&h<1,this.gooseWings.visible=this.geese.visible,!!this.geese.visible){for(let f=0;f<ed;f+=1){const p=f===0?0:f%2?1:-1,m=Math.ceil(f/2);this.at.set(-130+h*260-m*4.2,33+h*9+Math.sin(t*.7+f)*.5,-98+p*m*3.4),this.m.compose(this.at,this.spin.identity(),this.size.setScalar(1.25)),this.geese.setMatrixAt(f,this.m);const x=a?.15:Math.sin(t*5+f*.8)*.5;for(let g=0;g<2;g+=1)this.spin.setFromEuler(this.angle.set(g?-x:x,g?Math.PI:0,0,"YXZ")),g&&this.spin.setFromEuler(this.angle.set(x,Math.PI,0,"YXZ")),this.m.compose(this.at,this.spin,this.size),this.gooseWings.setMatrixAt(f*2+g,this.m)}this.geese.instanceMatrix.needsUpdate=!0,this.gooseWings.instanceMatrix.needsUpdate=!0}}}const tc=.44,td="vec3(34.0, 17.0, 34.0)",S1=`uniform float uTime; uniform float uAmount; uniform vec3 uEye; attribute float aPick; varying float vFade;
bool roofed(vec3 p) { return abs(p.x) < 6.0 && p.z > -6.9 && p.z < 5.2 && p.y < 6.2; }
vec3 around(vec3 p) { return mod(p - uEye + ${td} * 0.5, ${td}) - ${td} * 0.5 + uEye; }
`;class iP{constructor(e,t){this.group=new It,this.rain=0,this.damp=0,this.bow=0,this.bowAt=new I(26,60,-205),this.clouds=0,this.snowy=!1,this.fall={uTime:{value:0},uAmount:{value:0},uEye:{value:new I},uScale:{value:500}},this.arch={uBow:{value:0}},this.mist=[];const i=pi(51),r=e.quality==="low"?260:e.quality==="medium"?520:820,s=new Float32Array(r*6),o=new Float32Array(r*2),a=new Float32Array(r*2);for(let c=0;c<r;c+=1){const h=[i()*34,i()*17,i()*34];s.set([...h,...h],c*6),o.fill(i(),c*2,c*2+2),a[c*2+1]=1}const l=new $t;l.setAttribute("position",new Yt(s,3)),l.setAttribute("aPick",new Yt(o,1)),l.setAttribute("aEnd",new Yt(a,1)),this.drops=new hE(l,new An({uniforms:this.fall,transparent:!0,depthWrite:!1,vertexShader:`${S1}attribute float aEnd;
void main() {
  vec3 p = position;
  p.y -= uTime * (13.0 + aPick * 4.0);
  p.x += uTime * 1.1;
  p = around(p);
  bool hide = roofed(p) || aPick > uAmount;
  p += aEnd * vec3(-0.035, 0.5, 0.0);
  vec4 v = viewMatrix * vec4(p, 1.0);
  vFade = (1.0 - smoothstep(9.0, 18.0, -v.z)) * smoothstep(0.6, 2.0, -v.z) * (0.35 + aEnd * 0.65);
  gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
}`,fragmentShader:`varying float vFade;
void main() { gl_FragColor = vec4(0.82, 0.88, 0.94, vFade * 0.62);
#include <colorspace_fragment>
}`}));const u=new $t;u.setAttribute("position",new Yt(s.filter((c,h)=>h%6<3),3)),u.setAttribute("aPick",new Yt(o.filter((c,h)=>h%2===0),1)),this.flakes=new Cy(u,new An({uniforms:this.fall,transparent:!0,depthWrite:!1,vertexShader:`${S1}uniform float uScale;
void main() {
  vec3 p = position;
  p.y -= uTime * (0.9 + aPick * 0.7);
  p.x += sin(uTime * 0.7 + aPick * 40.0) * 0.7 + uTime * 0.25;
  p = around(p);
  bool hide = roofed(p) || aPick > uAmount;
  vec4 v = viewMatrix * vec4(p, 1.0);
  vFade = (1.0 - smoothstep(11.0, 18.0, -v.z)) * smoothstep(0.5, 1.5, -v.z);
  gl_PointSize = (0.035 + aPick * 0.05) * uScale / max(0.4, -v.z);
  gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
}`,fragmentShader:`varying float vFade;
void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(1.0, 1.0, 1.0, vFade * 0.9 * (1.0 - smoothstep(0.2, 0.5, d)));
#include <colorspace_fragment>
}`}));for(const c of[this.drops,this.flakes])c.frustumCulled=!1,c.renderOrder=6,c.visible=!1,this.group.add(c);this.rainbow=new dt(new $l(.87,1,90,6,0,Math.PI),new An({uniforms:this.arch,transparent:!0,depthWrite:!1,blending:ta,vertexShader:`varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uBow; varying vec2 vAt;
void main() {
  float k = clamp((length(vAt) - 0.87) / 0.13, 0.0, 1.0);
  float hue = (1.0 - k) * 0.76;
  vec3 c = clamp(abs(mod(hue * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  float soft = smoothstep(0.0, 0.28, k) * (1.0 - smoothstep(0.72, 1.0, k));
  gl_FragColor = vec4(c, soft * uBow * 0.5 * smoothstep(0.05, 0.4, vAt.y));
#include <colorspace_fragment>
}`})),this.rainbow.scale.setScalar(100),this.rainbow.position.set(26,-14,-205),this.rainbow.visible=!1,this.group.add(this.rainbow),this.mistMaterial=new by({map:t.glow,color:16183268,transparent:!0,opacity:0,depthWrite:!1});for(let c=0;c<14;c+=1){const h=new sE(this.mistMaterial);h.position.set(Tt.x+(i()-.5)*Tt.rx*2.2,Tt.level+1+i()*1.4,Tt.z+(i()-.5)*Tt.rz*2.2),h.scale.set(17+i()*12,3.6+i()*2.4,1),this.mist.push(h),this.group.add(h)}}begin(e){this.snowy=e==="winter",this.clouds=0,this.rain=0,this.damp=0,this.bow=0}update(e,t,i,r,s,o){t<tc&&(this.clouds=Math.min(8,i));const a=tc+.1+this.clouds*.01,l=.5+this.clouds*.0625;this.rain=l*Gt(tc,tc+.03,t)*(1-Gt(a-.03,a,t)),this.damp=vt(this.damp+e*(this.rain>.1?.12:-.012),0,1),this.bow=Gt(a-.02,a+.02,t)*(1-Gt(a+.13,a+.19,t));const u=this.rain>.01;this.drops.visible=u&&!this.snowy,this.flakes.visible=u&&this.snowy,u&&(this.fall.uTime.value+=e*(o?.5:1),this.fall.uAmount.value=this.rain,this.fall.uScale.value=s,r.getWorldDirection(this.fall.uEye.value),this.fall.uEye.value.multiplyScalar(11).add(r.position)),this.rainbow.visible=this.bow>.01,this.arch.uBow.value=this.bow;const c=1-Gt(.05,.24,t);this.mistMaterial.opacity=c*.34,this.mist.forEach((h,f)=>{h.visible=c>.01,h.position.x+=e*.12*(f%2?1:-1)})}}const rP=["Come on in, the door is always open. There is a canvas on the easel with your name on it.","Good morning. I have been hoping you would stop by. Pick a brush and let us see what is out there today."],sP=["Welcome back, friend. Your paintings look right at home on that wall.","There you are. The valley has been resting, and it is all yours again today."],oP={fir:"There. A happy little fir tree, and now it really lives out there. Look up through the window.",leaf:"Tap in some leaves, let them fall where they like. A tree does not worry about being straight.",cloud:"Clouds are the freest thing there is. Give it a soft push and let it float.",mountain:"A mountain, just like that. You moved the whole earth and hardly spilled a drop.",cabin:"A little cabin. Somebody is going to be very glad to live there.",flower:"Wildflowers. Nobody planted those in rows, and that is the best part."},aP={fir:["Every tree likes a friend. Maybe that one does too.","Let the brush do the work. You just go along for the walk.","If that one leans a little, it is only listening to the wind."],leaf:["Light on this side, shade on that side. That is all a tree is.","That one has a good place for a nap under it."],cloud:["Any shape is a cloud shape. You cannot get it wrong.","Leave a bit of sky showing. It likes to be seen."],mountain:["Look how the snow finds its own way down.","Big things can be gentle too."],cabin:["I always wonder what is cooking in there.","A light in the window makes the whole valley warmer."],flower:["A dab here, a dab there. Bees will find them.","Small things carry a lot of the color in this world."]},lP=["There are no mistakes here. Only trees that have not told us where they want to stand.","Take all the time you like. The mountain is not going anywhere.","I like to just stand and look for a while. That counts as painting too.","You can walk right out that door and visit what you painted.","Flowers you paint can be picked, and petals make a paint that glows at dusk.","If you ever feel stuck, make one small dab. The next one will know what to do.","Hear that fire? That is the sound of nothing being wrong.","Some days want a lot of trees. Some days want one.","A quiet day is a good day. You are doing just fine.","Try a color you would not pick. The valley does not mind."],uP=["Oh, that is a pretty one. Nobody ever mixed exactly that before.","Two old colors, one new one. That is a good trade.","Do not stir it too much. Let a little of each show."],cP=["Wash it, and give it a good shake. That is the most fun part of the job.","Nice clean brush. A fresh start in about two seconds.","There it goes. All ready for the next idea."],hP=["Our little friend on the sill thanks you kindly.","Look at those cheeks. That is a happy squirrel.","You made somebody smile, and they weigh about as much as an apple."],w1=["An acorn from a tree you painted. How about that.","Put it in your pocket. I know somebody who would love it."],E1="You are standing in your own painting. Not many people get to do that.",fP=["Hello there. It is good to have company while I paint.","I am putting in a few trees of my own. We can compare notes at sunset.","You have a nice light hand. I noticed that.","Paint what makes you glad. That is the whole secret."],dP="Good and warm now. Thank you.",T1="The light is going gold. This is my favorite part to paint in.",b1="The sun is nearly down. One last dab, if there is one you have been saving.",pP="There. A little light makes any room friendlier.",A1=["In the ground it goes. It will come up in whatever color is on your brush.","You planted that one. Give it an hour or two and it will be taller than me.","A tree is just an acorn that kept at it."],R1="Look at that. The acorn you planted is a whole tree now.",C1="Smell those. Bring the petals in to the mortar by the door, and we will make paint of them.",P1=["Petal paint. It goes in the jar by your palette, and it holds on to the light when evening comes.","A new batch. That color grew out there this morning."],mP="That one is going to glow at dusk. You wait and see.",gP=["Somebody is home. They left two acorns on the step for you.","What nice neighbors. That is what happens when you paint a door on things."],L1="That is a good light to walk home by.",vP="All four lit. Nobody will miss the path tonight.",_P="Nothing to grind yet. Paint some wildflowers, walk out and pick them, and bring the petals here.",xP="This jar is for petal paint. It starts with wildflowers and ends in the mortar by the door.",I1="See that mist on the lake? It will lift when it is good and ready.",N1="I see a few gray clouds coming. That is only the valley asking for a drink.",yP="There is the rain. Everything you planted is going to love this.",MP="A little snow coming down. Look how quiet it makes everything.",SP="Well, look out there. A rainbow. We could not have painted it better.",D1="There go the geese, heading home.",U1="It is getting on toward evening. The lanterns along the path would like a light.",wP="That is a finished painting, friend. Let us hang it where everybody can see.",EP="A quiet canvas for a quiet day. I think that is worth hanging up too.",nd={full:351,long:465},id=5,F1=6,O1=45,TP=9,k1=3.4,Mo=1.25,rd=.24;function bP(n){const e=new gm,t=new yi(62,16/9,.05,900);t.rotation.order="YXZ",e.add(t),e.environment=DC(n);const i=uC(n),r=new tP(n,e,i),s=new XC(n,i),o=mC(n,i),a=new MC(n,i),l=new SC(i,o.sillAt),u=new EC(i),c=new OC(n.quality==="low"?160:420,i.glow),h=new YC(i),f=new FC(i),p=new iP(n,i),m=new nP(i),x=new eC;e.add(r.group,s.group,o.group,a.root,l.group,u.group,c.points,h.group,f.group,p.group,m.group);const g=eP(n),d=UC(n,e,t),v=new jp(n,n.quality==="low"?720:960);o.face.material.map=v.texture,o.face.material.bumpMap=v.texture,o.face.material.bumpScale=.3,o.face.material.emissive.set(16777215),o.face.material.emissiveMap=v.texture,o.face.material.emissiveIntensity=rd;const M=new Ht({vertexColors:!0,roughness:.45,map:i.fleck,bumpMap:i.fleck,bumpScale:.6}),y=new hr(Am(),M,24);y.castShadow=!0,y.frustumCulled=!1,y.count=0,e.add(y);const E=[],S=new I(1.5,0,1.9),_=new I;let w=.34,P=-.05,A=Va,R="title",D="summer",G=nd.full,C=0,F=0,Y=!1,H=0,N=0,k=0,q=.6,$=0;const ee=new sC;let De=1,j=9,Me=-1,Oe=-1,ge=0,Se=0,Ye=0,bt=0,qe=0,it=0,nt=0,oe=!1,Re=!1,_e=0,pe=0,be=0,tt=0,We=0,ot=0,at=0,ut=0,V=!1,Dt=!1,rt=0,pt=0,Ce="";const St=new Te(0,0,0),ze=[],Qe=[],L={fir:0,leaf:0,cloud:0,mountain:0,cabin:0,flower:0};let T=0,K=24;const ae=new Set;let ue=0,me=0,Ae=!1;const re=new jt,se=new I,we=new Un,O=new I,te=new I,ie=new I,Ie=new I,Ee=new I,z=new I(0,Math.cos(es),-Math.sin(es)),J=new I(0,Math.sin(es),Math.cos(es)),fe=new de,X=new hn,ye=new Te,ke=U=>{const he=U.filter(le=>!ae.has(le));if(he.length===0){for(const le of U)ae.delete(le);return U[(ue+=1)%U.length]}return he[Math.floor(Math.random()*he.length)]},ve=U=>{const he=2.6+U.length*.062;ae.add(U),n.hud.say(U,he),a.say(he-.8),T=-he},B=(U,he)=>{T>he&&ve(U)},ce=()=>al.reduce((U,he)=>U+L[he],0),Pe=o.gallery.map(()=>({text:"",painting:null})),Be=()=>{Pe.forEach((U,he)=>{const le=[];for(let xt=0;xt<Qp;xt+=1){const st=n.store.get(`painting${he}${xt}`);typeof st=="string"&&st&&le.push(st)}const xe=le.join("");if(!xe||xe===U.text)return;U.text=xe,U.painting??(U.painting=new jp(n,360));const $e=dC(le);U.painting.clear($e.season),U.painting.fill($e.things);const Ne=o.gallery[he];Ne.face.material.map=U.painting.texture,Ne.face.material.needsUpdate=!0,Ne.group.visible=!0})},Xe=()=>{const U=n.store.get("days");return typeof U=="number"?U:0},wt=()=>{const U=Xe()%o.gallery.length;v.things.length>0&&fC(v.things,D).forEach((he,le)=>n.store.set(`painting${U}${le}`,he)),v.things.length>0&&n.store.set("days",Xe()+1)},en=U=>{$=U,h.hold(U),o.rack.forEach((he,le)=>{he.visible=le!==U})},gn=()=>{y.count=E.length,E.forEach((U,he)=>{const le=k1*vt((U.age-2)*2,.001,1),xe=$f(U.x,U.z)+.05*k1*.5;y.setMatrixAt(he,new Mt().compose(te.set(U.x,xe,U.z),new Un().setFromEuler(new On(1.2,U.x*9,0)),ie.set(le,le,le)))}),y.instanceMatrix.needsUpdate=!0},Bt=(U,he,le)=>{E.length>=24||Dr(U,he)>-.05||he<-102||Math.abs(U)>41||E.push({x:U,z:he,age:le?0:9,tree:le})},un=U=>!U.island&&U.pos.z>-102&&Math.abs(U.pos.x)<41,Cn=U=>{let he=0;return{at:U.pos.clone().setY(U.pos.y+.15),r:U.size*.9+.2,reach:U.size+1.9,thing:U,label:()=>C<he?"":_e>=F1?"Your pockets are full of petals":"Pick some petals",act:()=>{C<he||_e>=F1||(he=C+O1,_e+=1,ge+=10,St.add(U.color),h.touch(),g.play("petal"),c.burst(U.pos.x,U.pos.y+.4,U.pos.z,n.reducedMotion?6:14,.9,.09,U.color),B(C1,ae.has(C1)?30:-1))}}},Pn=U=>{let he=0,le=!1;return{at:U.pos.clone().setY(U.pos.y+U.size*.4),r:U.size*.42,reach:U.size*.56+2.8,thing:U,label:()=>C<he?"":"Knock on the door",act:()=>{if(C<he)return;he=C+O1,h.touch(),g.play("knock"),c.burst(U.pos.x+U.size*.16,U.pos.y+U.size*.32,U.pos.z+U.size*.42,n.reducedMotion?5:12,.5,.2,Ii[1].color);for(let st=0;st<8;st+=1)c.emit(U.pos.x+U.size*.28,U.pos.y+U.size*1.2,U.pos.z,.2,.6+st*.1,0,4,U.size*.28,.3,.28,.26,.05);const xe=S.x-U.pos.x,$e=S.z-U.pos.z,Ne=Math.max(.1,Math.hypot(xe,$e)),xt=U.size*.62+.4;for(const st of[-1,1])E.push({x:U.pos.x+xe/Ne*xt+$e/Ne*st*.4,z:U.pos.z+$e/Ne*xt-xe/Ne*st*.4,age:1.4,tree:!1});E.length>24&&E.splice(0,E.length-24),le||(le=!0,We+=1,ge+=30),ve(ke(gP))}}};f.lanterns.forEach(U=>{Qe.push({at:U.at,r:.3,reach:2.9,label:()=>U.lit?"":"Light the lantern",act:()=>{U.lit||(U.lit=!0,ge+=10,h.touch(),g.play("lamp"),c.burst(U.at.x,U.at.y,U.at.z,n.reducedMotion?6:16,.8,.09,Ii[1].color),f.lit===4?ve(vP):B(L1,ae.has(L1)?40:1))}})});const zn=U=>{Se-=1,be+=1,ge+=30,De+=1;const he=ee.empty?cM("leaf",D,De*.37%1):ee.color.clone(),le=Jp(U),xe={kind:"leaf",u:le.u,v:le.v,seed:De,color:he,mixed:!ee.empty,pos:U.clone(),size:4+De%5*.35,distance:Math.hypot(U.x-jn.x,U.z-jn.z),island:!1,mist:!1,shine:ee.shines};s.plant(xe);const Ne=le.u>.01&&le.u<.99&&le.v>.05&&le.v<1.04?{...xe,pos:xe.pos,color:xe.color,size:xe.size*.22}:null;Ne&&v.dab(Ne),ze.push({tree:xe,drawn:Ne,nut:20,grown:!1}),h.dab(),h.touch(),g.play("plant"),c.burst(U.x,U.y+.3,U.z,n.reducedMotion?6:18,1.1,.1,he),B(be===1?A1[0]:ke(A1),be===1?-4:5)},Zl=(U,he)=>{const le=lr[$];De+=1;const xe=ch(le.kind,U,he,De,ee.empty?null:ee.color,D);xe.shine=ee.shines,v.dab(xe);const $e=s.add(xe,!1);if($e){const En=Qe.findIndex(Kt=>Kt.thing===$e);En>=0&&Qe.splice(En,1)}xe.kind==="flower"&&un(xe)&&Qe.push(Cn(xe)),xe.kind==="cabin"&&un(xe)&&Qe.push(Pn(xe)),xe.island&&(ot+=1),xe.shine&&(tt+=1,tt===1&&B(mP,-4)),L[le.kind]+=1;const Ne=L[le.kind]===1;ge+=Ne?60:10,j=0,Me=U,Oe=he,h.dab(),g.play(le.head==="knife"?"knife":"dab"),g.play("grow",1-he);const xt=Math.max(1,xe.distance/18),st=xe.kind==="mountain"?xe.pos.y*.75:xe.kind==="cloud"?xe.pos.y:xe.pos.y+xe.size*.5;c.burst(xe.pos.x,st,xe.pos.z,n.reducedMotion?6:16,1.3*xt,.26*xt,xe.color),(xe.kind==="leaf"||xe.kind==="fir")&&!xe.island&&xe.distance<95&&De%2===0&&Bt(xe.pos.x+Math.sin(De*2.4)*xe.size*.36,xe.pos.z+Math.abs(Math.cos(De*2.4))*xe.size*.36,!0),Ne?B(oP[le.kind],-2.5):L[le.kind]%4===0&&B(ke(aP[le.kind]),5)},Jl=()=>{if(Se<1){g.play("feed"),n.hud.say("The squirrel looks at your pockets. There is a bowl of acorns by the door.",5),h.touch(),T=-5;return}Se-=1,bt+=1,ge+=25,l.feed(),h.touch(),g.play("feed"),c.burst(o.sillAt.x,o.sillAt.y+.3,o.sillAt.z,8,.4,.06,Ii[1].color);const U=u.invite();U>=0?(ge+=50,g.play("friend"),u.update(.05,F,n.reducedMotion),u.where(U,te),c.burst(te.x,te.y+1,te.z,14,2.4,.5,Ii[1].color),ve(wC[U].line)):B(ke(hP),1)},Ln=[];lr.forEach((U,he)=>{const le=o.rack[he].position.clone();le.y-=.03,Ln.push({at:le,r:.045,reach:2.3,label:()=>he===$?"":`Pick up the ${U.brush.toLowerCase()} for ${U.paints.toLowerCase()}`,act:()=>{he!==$&&(en(he),oe=!0,g.play("pick"))}})}),Ii.forEach((U,he)=>{Ln.push({at:o.pigments[he],r:.045,reach:2.3,label:()=>ee.empty?`Load the brush with ${U.name.toLowerCase()}`:`Mix in ${U.name.toLowerCase()}`,act:()=>{const le=ee.count;ee.add(he),o.smear(ee),h.touch(),g.play("mix",he/7),ee.count>=2&&ee.count>le&&(qe+=1,ge+=5,qe%3===1&&B(ke(uP),2))}})}),Ln.push({at:o.washAt,r:.09,reach:2.3,label:()=>ee.empty?"Swish the clean brush":"Wash the brush",act:()=>{const U=ee.color.clone(),he=!ee.empty;if(ee.wash(),o.smear(ee),h.shake(),g.play("wash"),g.play("shake"),!!he){it+=1,ge+=2;for(let le=0;le<14;le+=1)c.emit(o.washAt.x,o.washAt.y+.12,o.washAt.z,(Math.random()-.5)*1.3,.6+Math.random(),(Math.random()-.5)*1.3,.7,.022,U.r,U.g,U.b,-3.4);it%3===1&&B(ke(cP),1)}}}),Ln.push({at:o.bowlAt,r:.17,reach:2.4,label:()=>Se>=id?"Your pockets are full of acorns":"Take an acorn",act:()=>{Se<id&&(Se+=1,h.touch(),g.play("nut"))}}),Ln.push({at:l.group.position.clone().setY(l.group.position.y+.17),r:.24,reach:2.7,label:()=>Se>0?"Give the squirrel an acorn":"Say hello to the squirrel",act:Jl}),Ln.push({at:o.mortarAt,r:.12,reach:2.4,label:()=>_e>0?"Grind the petals into paint":"Look in the mortar",act:()=>{if(h.touch(),_e<1){g.play("flick"),ve(_P);return}ee.petal.copy(St).multiplyScalar(1/_e).lerp(new Te(16777215),.08),_e=0,St.setRGB(0,0,0),pe+=1,ge+=40,o.grind(),o.petals(null,ee.petal),g.play("grind"),c.burst(o.mortarAt.x,o.mortarAt.y+.08,o.mortarAt.z,n.reducedMotion?6:18,.45,.03,ee.petal),ve(pe===1?P1[0]:ke(P1))}}),Ln.push({at:o.jarAt,r:.045,reach:2.3,label:()=>pe>0?ee.empty?"Load the petal paint":"Mix in petal paint":"Look in the empty jar",act:()=>{if(h.touch(),pe<1){g.play("flick"),ve(xP);return}const U=ee.count;ee.add(bc),o.smear(ee),g.play("mix",.9),c.burst(o.jarAt.x,o.jarAt.y+.05,o.jarAt.z,8,.25,.02,ee.petal),ee.count>=2&&ee.count>U&&(qe+=1,ge+=5)}}),Ln.push({at:o.fireAt,r:.42,reach:2.6,label:()=>N>.3?"":"Put a log on the fire",act:()=>{if(!(N>.3)){N=1,g.play("log");for(let U=0;U<18;U+=1)c.emit(o.fireAt.x+.1,.5,o.fireAt.z+(Math.random()-.5)*.5,Math.random()*.3,.8+Math.random()*1.2,(Math.random()-.5)*.4,1+Math.random(),.028,2,.9,.3,.3);B(dP,3)}}}),Ln.push({at:o.lampAt,r:.15,reach:2.6,label:()=>Y?"Turn the lamp down":"Light the lamp",act:()=>{Y=!Y,h.touch(),g.play("lamp"),Y&&B(pP,1)}}),Ln.push({at:new I(us.x,1.5,us.z),r:.34,reach:2.9,label:()=>a.speaking?"":"Say hello to Bob",act:()=>{a.speaking||(a.smile(),ve(ke(fP)))}});const kh=()=>{const U=O.dot(J);if(U>-.1)return null;const he=te.copy(Ci).sub(t.position).dot(J)/U;if(he<0||he>2.7)return null;Ie.copy(t.position).addScaledVector(O,he),te.copy(Ie).sub(Ci);const le=.5+te.x/Uo,xe=.5-te.dot(z)/Fo;return le<-.015||le>1.015||xe<-.015||xe>1.015?null:{u:vt(le,.012,.988),v:vt(xe,.012,.988)}},Ql=()=>{let U=null,he=.05;for(const le of S.z<-6.6?Qe:Ln){te.copy(le.at).sub(t.position);const xe=te.length();if(xe>le.reach+.3||Math.hypot(te.x,te.z)>le.reach)continue;const $e=O.angleTo(te)-Math.atan(le.r/xe);$e<he&&(he=$e,U=le)}return U},jl=()=>{const U=t.aspect>=1?62:vt(Il.radToDeg(2*Math.atan(.424/t.aspect)),62,82);Math.abs(t.fov-U)>.05&&(t.fov=U,t.updateProjectionMatrix())},zh=()=>{if(me>0)return;me=.001,Ae=n.reducedMotion||S.z<-4||Math.hypot(S.x-jn.x,S.z-jn.z)>6.5;let U=w%(Math.PI*2);U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),w=U,re.set(S.x,S.z,w,P)},Bh=()=>S.z>-4.2?[...o.solids,{x:us.x,z:us.z,r:.34},{x:-4.2,z:-3.3,r:.5}]:[...f.solids,...s.solids(S)],Hh=(U,he)=>{if(me>0){const Kt=me;if(me+=U/(Ae?.6:.85),Ae)n.renderer.toneMappingExposure=Mo*vt(Math.abs(me-.5)*2.2-.1,0,1),Kt<.5&&me>=.5&&(S.set(jn.x,0,jn.z),w=0,P=-.38,A=Va);else{const mi=Gt(0,1,me);S.x=xn(re.x,jn.x,mi),S.z=xn(re.y,jn.z,mi),w=xn(re.z,0,mi),P=xn(re.w,-.38,mi)}_.set(0,0,0),me>=1&&(me=0,n.renderer.toneMappingExposure=Mo);return}const le=S.z<-4,xe=le?4.3:2.5,$e=Math.sin(w),Ne=Math.cos(w);ie.set(he.move.x*Ne-he.move.y*$e,0,-he.move.x*$e-he.move.y*Ne).multiplyScalar(xe),_.lerp(ie,1-Math.exp(-U*9));const xt=S.x,st=S.z;S.addScaledVector(_,U),lC(S,Bh());const En=Math.hypot(S.x-xt,S.z-st);k+=En,q-=En,q<0&&(q=le?.95:.72,g.play(S.z<-6.4?"grass":"step"))},eu=()=>({kinds:al.reduce((U,he)=>U+(L[he]>0?1:0),0),fed:bt,friends:u.many,planted:be,ground:pe,lanterns:f.lit,mixes:qe,shining:tt,visits:We,rainbows:at,onLake:ot}),b=U=>{if(U>.95)return{text:"Watch the sun go down",at:""};const he=S.z<-4;if(ce()===0&&!he&&U<.5)return{text:Math.hypot(S.x-jn.x,S.z-jn.z)>1.1?"Walk up to your easel":"Dab a tree on the canvas",at:""};if(!he&&U<.3&&ce()>0){if(!oe)return{text:"Try another brush",at:""};if(ee.empty&&qe===0)return pe>0?{text:"Try the petal paint in the jar",at:"jar"}:{text:"Load some paint from the palette",at:"palette"};if(qe===0&&ce()<12&&!ee.shines)return{text:"Mix in a second color",at:"palette"}}return x.hint({acorns:Se,petals:_e,petalPaint:pe>0,shines:ee.shines,outside:S.z<-6,day:U,rainbow:p.bow>.35&&at===0,flowersOut:s.flowers.some(un),cabinsOut:s.cabins.some(un)})},W=U=>{if(U==="bowl")return o.bowlAt;if(U==="sill")return o.sillAt;if(U==="mortar")return o.mortarAt;if(U==="jar")return o.jarAt;if(U==="palette")return o.pigments[Math.floor(F)*3%o.pigments.length];if(U==="")return null;let he=null,le=120;for(const xe of Qe){if((xe.thing?xe.thing.kind:"lantern")!==U||!xe.label())continue;const $e=Math.hypot(xe.at.x-S.x,xe.at.z-S.z);$e<le&&(le=$e,he=xe.at)}return he},ne=()=>o.petals(_e>0?ye.copy(St).multiplyScalar(1/_e):null,pe>0?ee.petal:null),Z=(U,he)=>{F+=U;const le=n.reducedMotion;n.renderer.getDrawingBufferSize(fe),p.update(U,he,L.cloud,t,fe.y/(2*Math.tan(Il.degToRad(t.fov/2))),le),r.setTime(he,F,e,p.rain,p.damp);const xe=r.light.dusk;if(N=Math.max(0,N-U*.12),o.update(U,F,xe,Y?1:0,N,le),s.update(U,F,le,xe,r.light.cloud,p.rain,p.damp),f.update(U,F,xe,t.position,le),m.update(U,F,he,p.rain,D==="winter",s.flowers,le),v.update(U),a.update(U,F,he,t.position,le),l.update(U,F,t.position,le),u.update(U,F,le),!le&&xe<.7&&Math.random()<U*7&&c.emit(-2.5+Math.random()*5,.6+Math.random()*2,-3.6+Math.random()*4,.03,.02,.03,6,.012,.8,.7,.5),xe>.3&&Math.random()<U*9*xe&&c.emit((Math.random()-.5)*22,-.3+Math.random()*1.6,-8-Math.random()*16,(Math.random()-.5)*.5,.1,(Math.random()-.5)*.5,4,.1,1.3,1.2,.35),xe>.2)for(const $e of f.lanterns)$e.lit&&Math.random()<U*2.5&&c.emit($e.at.x+(Math.random()-.5)*2.4,$e.at.y-.6+Math.random(),$e.at.z+(Math.random()-.5)*2.4,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,4,.08,1.4,1.1,.35);if(tt>0){for(const $e of s.shining)if(Math.random()<U*(.25+xe*1.6)){const Ne=$e.size*($e.kind==="mountain"?.25:.4);c.emit($e.pos.x+(Math.random()-.5)*2*Ne,($e.kind==="mountain"?$e.pos.y*.7:$e.pos.y)+Math.random()*$e.size*($e.kind==="mountain"?.25:.9),$e.pos.z+Ne*.6,0,.15,0,3,.07+$e.distance*.005,.5+$e.color.r,.45+$e.color.g,.35+$e.color.b)}}if(Math.random()<U*3)for(const $e of s.cabins)Math.random()<.4&&c.emit($e.pos.x+$e.size*.28,$e.pos.y+$e.size*1.2,$e.pos.z,.2,.5,0,5,$e.size*.3,.22,.22,.24,.06);c.update(U,fe.y,t.fov),g.update(U,{outside:R==="play"?Gt(-3,-7,t.position.z):0,fire:1-Gt(1.5,9,t.position.distanceTo(o.fireAt)),lake:1-Gt(8,34,Math.hypot(t.position.x-Tt.x,t.position.z-Tt.z)),dusk:xe,talking:a.speaking,painted:vt(ce()/40,0,1),rain:p.rain})},Q=()=>{o.board.position.copy(Ci),o.board.rotation.set(-es,0,0),o.board.scale.setScalar(1),o.face.material.color.setScalar(1),o.face.material.emissiveIntensity=rd},Fe=new Un().setFromEuler(new On(0,Math.PI,0)),Ke=new Un().setFromEuler(new On(-es,0,0)),Ue=(U,he)=>{const le=t.aspect<1;if(X.position.set(xi.x+(le?0:1.62)+Math.sin(he*.17)*.06,1.68,xi.z-(le?3.5:2.9)),X.lookAt(xi.x+(le?0:1.62),le?1.35:1.72,xi.z),X.rotateY(Math.PI),U>=1){t.position.copy(X.position),t.quaternion.copy(X.quaternion);return}t.position.lerpVectors(se,X.position,U),t.quaternion.slerpQuaternions(we,X.quaternion,U)},Ge=()=>{R="hang",H=0,Y=!0,f.mark(null,0,!0),v.finish(),h.group.visible=!1,n.hud.crosshair(!1),n.hud.objective(""),JC(n),se.copy(t.position),we.copy(t.quaternion),n.renderer.toneMappingExposure=Mo,me=0,ve(v.things.length>0?wP:EP),g.play("end")},je=()=>{wt(),R="rest";const U=ce(),he=U===1?"1 thing":`${U} things`,le=x.met;n.end({won:!0,title:U>0?"Your painting is on the wall":"A quiet day by the window",reason:U>0?"The sun is down, the lamp is lit, and everything you painted is still standing out there in the valley.":"The sun is down and the lamp is lit. The valley will be there whenever you feel like painting it.",results:[{label:"Painted",value:U>0?he:"Open sky"},{label:"Small aims",value:`${le} of ${x.list.length}`},{label:"Trees planted",value:String(be)},{label:"Animals that came",value:String(u.many)},{label:"Glowing at dusk",value:String(tt)},{label:"Paintings so far",value:String(Xe())}]})},ct=()=>{[["mountain",.4,.2],["mountain",.72,.27],["cloud",.2,.18],["cloud",.86,.12],["fir",.3,.56],["fir",.36,.57],["fir",.62,.54],["leaf",.76,.6],["cabin",.68,.68],["fir",.9,.7],["leaf",.12,.66],["fir",.06,.78]].forEach(([he,le,xe],$e)=>{const Ne=ch(he,le,xe,$e+40,null,D);v.dab(Ne),s.add(Ne,!0)}),v.finish()},_t=()=>{v.clear(D),s.clear(D,zl[D].grass),r.setSeason(D),u.clear(),l.reset(),a.begin(D),E.length=0,ze.length=0,Qe.length=f.lanterns.length,f.begin(),p.begin(D),o.petals(null,null),Q()};return _t(),ct(),Be(),h.group.visible=!1,en(0),r.setTime(.3,0,e),n.renderer.toneMappingExposure=Mo,{scene:e,camera:t,render:d,resize:jl,start(U){D=rC.find(he=>he===U.season)??"summer",G=nd[U.day]??nd.full,Be(),_t(),R="play",C=0,Y=!1,H=0,N=0,k=0,ee.wash(),o.smear(ee),en(0),De=Math.floor(Math.random()*900)+1,j=9,ge=0,Se=0,Ye=0,bt=0,qe=0,it=0,nt=0,oe=!1,_e=0,St.setRGB(0,0,0),pe=0,be=0,tt=0,We=0,ot=0,at=0,ut=0,V=!1,Dt=!1,Ce="",x.begin(Xe());for(const he of al)L[he]=0;for(const[he,le]of[[3.1,-9.4],[5.6,-12.5],[1.6,-15]])Bt(he,le,!1);S.set(1.5,0,1.9),_.set(0,0,0),w=.3,P=-.08,A=Va,me=0,n.renderer.toneMappingExposure=Mo,h.group.visible=!0,n.hud.crosshair(!0),ae.clear(),K=26,ve(ke(Xe()>0?sP:rP))},update(U,he){if(R==="hang"){H+=U;const ht=n.reducedMotion?1:Gt(0,1,H/4),et=n.reducedMotion?1:Gt(0,1,(H-1)/4.5);o.board.position.lerpVectors(Ci,ie.set(xi.x,xi.y,xi.z-.02),et),o.board.position.y+=Math.sin(et*Math.PI)*.55,o.board.quaternion.slerpQuaternions(Ke,Fe,et),o.board.scale.setScalar(xn(1,1.2,et)),o.face.material.emissiveIntensity=xn(rd,.04,et),o.face.material.color.setScalar(xn(1,.7,et)),Ue(ht,F),T+=U,Z(U,1),H>TP&&je();return}C=Math.min(G,C+U);const le=C/G;T+=U,j+=U;for(const ht of E)ht.age+=U;Hh(U,he);const xe=Re?.62:1;me===0&&(w-=he.look.x*xe,P=vt(P+he.look.y*xe,-1.25,1.2)),A+=($f(S.x,S.z)+Va-A)*Math.min(1,U*10);const $e=Math.hypot(_.x,_.z),Ne=n.reducedMotion?0:Math.sin(k*4.4)*.018*Math.min(1,$e/2);t.position.set(S.x,A+Ne,S.z),t.rotation.set(P,w,0),t.updateMatrixWorld(),t.getWorldDirection(O),he.pressed("jump")&&zh(),he.pressed("secondary")&&(en(($+1)%lr.length),oe=!0,g.play("pick"));const xt=kh();Re=xt!==null;const st=xt?null:Ql();let En="";const Kt=he.pressed("primary")||he.pressed("use");rt=Math.max(0,rt-U);const mi=xt||st!=null&&st.label()||Se<1||S.z>-6.9?null:f.soil(t.position,O,Ee,ze.map(ht=>ht.tree.pos));if(f.mark(mi,F,n.reducedMotion),xt){En=ce()<3?`Dab ${lr[$].paints.toLowerCase()} here`:"";const ht=he.pressed("primary")||he.pressed("use"),et=(he.held("primary")||he.held("use"))&&j>.26&&Math.hypot((xt.u-Me)*1.5,xt.v-Oe)>.06;(ht||et)&&Zl(xt.u,xt.v)}else if(mi)En="Plant an acorn here",Kt&&zn(mi);else if(st!=null&&st.label())En=st.label(),Kt&&(st.act(),ne());else if(Kt&&rt===0){rt=.25,h.touch(),g.play("flick");const ht=te.copy(t.position).addScaledVector(O,.8);for(let et=0;et<7;et+=1){const[Ut,Zt,ki]=[Math.random()-.5,Math.random()-.5,Math.random()-.5];c.emit(ht.x+Ut*.1,ht.y-.06,ht.z+Zt*.1,O.x*1.2+Ut*.7,.55+ki*.5,O.z*1.2+Zt*.7,.8,.022,ee.color.r,ee.color.g,ee.color.b,-1.4)}}if(ze.length>0){const ht=s.full;for(const et of ze)!et.grown&&ht.includes(et.tree)&&(et.grown=!0,s.ground(et.tree),et.drawn&&v.dab(et.tree,et.drawn),g.play("grown"),c.burst(et.tree.pos.x,et.tree.pos.y+et.tree.size*.6,et.tree.pos.z,n.reducedMotion?6:20,1.8,.2,et.tree.color),B(R1,ae.has(R1)?40:1)),et.grown&&(et.nut-=U,et.nut<0&&(et.nut=35,E.length<14&&Bt(et.tree.pos.x+Math.sin(C)*1.5,et.tree.pos.z+1+Math.cos(C)*.8,!0)))}if(p.bow>.35&&S.z<1&&(te.copy(p.bowAt).sub(t.position).normalize(),ut=O.dot(te)>.86&&!xt?ut+U:0,at===0&&ut>.7&&(at=1,ge+=40,g.play("bow"),ve(SP))),x.update(U,eu())){ge+=100,g.play("aim");const ht=te.copy(t.position).addScaledVector(O,1.1);for(let et=0;et<(n.reducedMotion?6:18);et+=1){const Ut=Math.cos(et*.35),Zt=Math.sin(et*.35);c.emit(ht.x+Ut*.25,ht.y-.3,ht.z+Zt*.25,Ut*.35,.5+Math.random()*.4,Zt*.35,1.3,.025,1.4,1,.4)}}if(S.z<-5){for(let ht=E.length-1;ht>=0;ht-=1){const et=E[ht];et.age<2.5||Se>=id||Math.hypot(et.x-S.x,et.z-S.z)>1.15||(E.splice(ht,1),Se+=1,Ye+=1,ge+=10,g.play("nut"),c.burst(et.x,$f(et.x,et.z)+.15,et.z,7,.7,.06,Ii[1].color),(Ye===1||Ye%4===0)&&B(et.tree?w1[0]:w1[1],1))}nt+=U,nt>7&&ce()>0&&!ae.has(E1)&&B(E1,2)}gn(),!V&&p.rain>.2&&(V=!0,B(D==="winter"?MP:yP,-2)),!Dt&&le>.79&&(Dt=!0,g.play("geese")),le>.72&&le<.9&&!ae.has(T1)?B(T1,3):le>.92&&!ae.has(b1)?B(b1,1):le>.05&&le<.14&&!ae.has(I1)?B(I1,6):le>.4&&le<.44&&D!=="winter"&&!ae.has(N1)?B(N1,2):le>.75&&le<.88&&f.lit<4&&!ae.has(U1)?B(U1,3):le>.8&&le<.88&&!ae.has(D1)?B(D1,4):T>K&&(ve(ke(lP)),K=24+Math.random()*16),h.update(U,t,xt?Ie.addScaledVector(J,.004):null,ee,F,Math.min(1,$e/2.5),n.reducedMotion),Z(U,le);const ji=b(le);if(n.hud.objective(ji.text),pt-=U,pt<0){pt=.4;const ht=W(ji.at);if(ht){const et=Math.min(20,ht.distanceTo(t.position)),Ut=.012+et*.012;c.emit(ht.x+(Math.random()-.5)*.09*et*.5,ht.y+.03+Math.random()*.04*et,ht.z+(Math.random()-.5)*.09*et*.5,0,.05+et*.02,0,1.6,Ut,1.5,1.15,.5)}}const Et=iC(le);Et!==Ce&&(n.hud.meter("day",Et,null),Ce=Et),n.hud.meter("day",Et,le),n.hud.counter("aims","Aims",`${x.met}/${x.list.length}`),n.hud.counter("painted","Painted",String(ce())),n.hud.counter("acorns","Acorns",String(Se)),n.hud.counter("petals","Petals",String(_e)),QC(n,{brush:$,load:ee,prompt:En,paintPrompt:xt!==null,device:he.device,aims:x.list,calm:n.reducedMotion,atEasel:ce()>0&&me===0&&Math.hypot(S.x-jn.x,S.z-jn.z)<.7&&Math.cos(w)>.5&&P<0}),le>=1&&Ge()},idle(U){if((R==="play"||R==="hang")&&(R="title",h.group.visible=!1,n.renderer.toneMappingExposure=Mo,H>0&&Q()),R==="rest"){Ue(1,F),Z(U,1);return}const he=n.reducedMotion?0:F*.09;t.position.set(3.1+Math.sin(he)*.35,1.72,2.7),X.position.copy(t.position),X.lookAt(-7.4+Math.sin(he*.7)*.4,1.25,-4),X.rotateY(Math.PI),t.quaternion.copy(X.quaternion),Z(U,C>0?C/G:.3)},snapshot(){return{score:ge,progress:vt(R==="hang"||R==="rest"?1:C/G,0,1),health:1,stats:{painted:ce(),firs:L.fir,leafyTrees:L.leaf,clouds:L.cloud,mountains:L.mountain,cabins:L.cabin,flowers:L.flower,brush:$,paintsOnBrush:ee.count,colorsMixed:qe,washes:it,acornsCarried:Se,acornsFound:Ye,squirrelFed:bt,friends:u.many,petals:_e,petalPaintMade:pe,thingsGlowing:tt,acornsPlanted:be,treesGrown:ze.filter(U=>U.grown).length,cabinsVisited:We,lanternsLit:f.lit,rainbowsSeen:at,aimsMet:x.met,aims:x.list.length,hour:Math.round(6+C/G*14),rain:Math.round(p.rain*100),metresWalked:Math.round(k),secondsOutside:Math.round(nt)}}}}}const AP={title:"Happy Little Trees",tagline:"Paint a valley with Bob Ross",briefing:"Dab trees, clouds and mountains on your canvas, and they appear outside the big window. There are no mistakes. Plant acorns, make paint from petals, and at sunset your painting goes up on the wall.",theme:{accent:"#f2b84b",ink:"#fbf4e4",surface:"#2a1c12"},actions:{primary:"Paint or use",secondary:"Brush",jump:"Easel"},options:[{id:"season",label:"Season",choices:[{id:"summer",label:"Summer"},{id:"autumn",label:"Fall"},{id:"winter",label:"Winter"}]},{id:"day",label:"Day",choices:[{id:"full",label:"6 minutes"},{id:"long",label:"8 minutes"}]}],setup:bP},RP=["primary","secondary","jump","dash","use"],z1=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],B1={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},nc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},CP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},sd=56,PP=.16;class LP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,sd);this.stickVector={x:s/a*(l/sd),y:-o/a*(l/sd)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)nc[m]&&a.add(nc[m]);for(const m of this.tapped)nc[m]&&a.add(nc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const x=E=>Math.abs(m.axes[E]??0)>PP?m.axes[E]:0,g=x(0),d=x(1),v=x(2),M=x(3);let y=g!==0||d!==0||v!==0||M!==0;i+=g,r-=d,s+=v*2.6*e,o-=M*1.8*e;for(const[E,S]of Object.entries(CP))(f=m.buttons[Number(E)])!=null&&f.pressed&&(a.add(S),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const IP=[],od={items:IP},H1=od==null?void 0:od.items,Cm=(Array.isArray(H1)?H1:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),NP=new Set(Cm.map(n=>n.id)),G1=Cm.some(n=>n.kind==="coin"),ic={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},DP={low:1,medium:1.5,high:2},UP={low:1e6,medium:16e5,high:16e5},n0=new Set,Zn=n=>(n&&n0.size<4e3&&n0.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...n0],writable:!1,configurable:!1});function He(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function FP(n,e){var Ee;await OM();let t={...ic},i={},r=0;try{const z=JSON.parse(Bn.loadSaved()||"{}");if(z&&typeof z=="object"){const J=z.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):ic.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):ic.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:ic.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>Bn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=He("canvas",{id:"toki-view",tabindex:0}),c=He("canvas",{id:"toki-hud-canvas"}),h=He("div",{class:"toki-objective"}),f=He("div",{class:"toki-meters"}),p=He("div",{class:"toki-counters"}),m=He("div",{class:"toki-say",role:"status"}),x=He("div",{class:"toki-crosshair",hidden:!0}),g=He("div",{class:"toki-say-room"},[m]),d=He("div",{id:"toki-hud"},[h,f,p,g,x]),v=He("div",{class:"toki-safe"}),M=He("div",{class:"toki-stick",hidden:!0},[He("div",{class:"toki-knob"})]),y=He("div",{class:"toki-touch-buttons",hidden:!0}),E=He("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>at()}),S=He("div",{id:"toki-screen",hidden:!0}),_=He("div",{id:"toki-shell"},[u,c,d,M,y,E,S,v]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const w=new QR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=sy,w.toneMapping=Lh,w.info.autoReset=!1;let P=1,A=0,R=!1;const D=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(UP[t.quality]/z),fe=Math.min(window.devicePixelRatio||1,DP[t.quality],J)*P;Math.abs(fe-w.getPixelRatio())>.01&&w.setPixelRatio(fe)};D();const G=new AudioContext,C=G.createGain(),F=G.createAnalyser();F.fftSize=512,C.gain.value=t.volume,C.connect(F),F.connect(G.destination);const Y=new Float32Array(F.fftSize);let H=0;const N=new Map,k=new Map;let q=0,$=null,ee=!1;const De=[],j=()=>{const z=_.getBoundingClientRect(),J=e.clientWidth||1,fe=e.clientHeight||1,X=Pn=>{const zn=Pn.getBoundingClientRect();return zn.width<1||zn.height<1?null:Object.freeze({left:Math.floor(zn.left-z.left),top:Math.floor(zn.top-z.top),right:Math.ceil(zn.right-z.left),bottom:Math.ceil(zn.bottom-z.top)})},ye=window.getComputedStyle(v),ke=Pn=>Math.max(0,Math.round(parseFloat(Pn)||0)),ve=Object.freeze({top:ke(ye.paddingTop),right:ke(ye.paddingRight),bottom:ke(ye.paddingBottom),left:ke(ye.paddingLeft)}),B=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),ce=X(h),Pe=X(f),Be=X(p),Xe=X(g),wt=X(y),en=X(E);let gn=ve.left,Bt=ve.top,un=J-ve.right,Cn=fe-ve.bottom;for(const Pn of[ce,en,Be,Pe,Xe])Pn&&(Pn.top+Pn.bottom<fe?Bt=Math.max(Bt,Pn.bottom):Cn=Math.min(Cn,Pn.top));return wt&&wt.top<Cn&&wt.bottom>Bt&&((wt.left-gn)*(Cn-Bt)>=(un-gn)*(wt.top-Bt)?un=Math.min(un,wt.left):Cn=wt.top),un=Math.max(gn,un),Cn=Math.max(Bt,Cn),Object.freeze({width:J,height:fe,shape:B==="upright"||B==="short"?B:"wide",touch:!E.hidden,inset:ve,objective:ce,meters:Pe,counters:Be,say:Xe,actions:wt,pause:en,free:Object.freeze({left:gn,top:Bt,right:un,bottom:Cn})})},Me={layout(){return $??($=j())},onLayout(z){typeof z=="function"&&De.length<8&&De.push(z)},objective(z){h.textContent!==z&&($=null),h.textContent=Zn(z),h.hidden=!z},meter(z,J,fe){let X=N.get(z);if(fe===null){X==null||X.row.remove(),N.delete(z),$=null;return}if(!X){$=null;const ye=He("div",{class:"toki-meter-fill"}),ke=He("div",{class:"toki-meter"},[He("span",{text:Zn(J)}),He("div",{class:"toki-meter-track"},[ye])]);f.append(ke),X={row:ke,fill:ye},N.set(z,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(z,J,fe){let X=k.get(z);if(fe===null){X==null||X.row.remove(),k.delete(z),$=null;return}if(!X){$=null;const ye=He("strong"),ke=He("div",{class:"toki-counter"},[He("span",{text:Zn(J)}),ye]);p.append(ke),X={row:ke,value:ye},k.set(z,X)}X.value.textContent!==fe&&((X.value.textContent||"").length!==fe.length&&($=null),X.value.textContent=Zn(fe))},say(z,J=4){m.textContent=Zn(z),m.hidden=!z,$=null,window.clearTimeout(q),z&&(q=window.setTimeout(()=>{m.hidden=!0,$=null},J*1e3))},crosshair(z){x.hidden=!z},canvas:c},Oe=()=>{var z;Me.objective("");for(const J of[...N.keys()])Me.meter(J,"",null);for(const J of[...k.keys()])Me.counter(J,"",null);Me.say(""),Me.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let ge=a?"preview":"title",Se=!1,Ye={title:"",reason:"",results:[],newBest:!1};const bt=(z,J)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,J):"",qe={renderer:w,audio:{ctx:G,out:C},hud:Me,owns:z=>NP.has(z)&&Bn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,J){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(z))),fe.height=Math.max(1,Math.min(4096,Math.floor(J))),fe},end(z){if(ge!=="playing")return;ge="ended",Se=!!(z!=null&&z.won),nt.releaseAll(),_e();const J=Math.max(0,Math.floor(pe.snapshot().score||0)),fe=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ye=>({label:bt(ye==null?void 0:ye.label,24),value:bt(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),X=J>r;X&&(r=J,s()),Ye={title:bt(z==null?void 0:z.title,40),reason:bt(z==null?void 0:z.reason,160),results:fe,newBest:X},Bn.gameOver(J,Se),ae("ended")},store:{get:z=>i[z],set(z,J){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);Bn.setOwnedForPreview(z),d.hidden=!0;const J=new gm;J.background=new Te(1645345),J.add(new Vy(14673663,2105898,1.1));const fe=new $p(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,J.add(fe);const X=new $p(10467327,1.2);X.position.set(-4,2,-3),J.add(X);const ye=new dt(new Wo(1.6,48),new Ht({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,J.add(ye);const ke=n.preview?n.preview(qe,z):new It,ve=new Ts().setFromObject(ke),B=ve.getSize(new I),ce=ve.getCenter(new I),Pe=1.5/Math.max(B.x,B.y,B.z,.001),Be=new It;ke.position.sub(ce),Be.add(ke),Be.scale.setScalar(Pe),Be.position.y=B.y*Pe/2+.02,J.add(Be);const Xe=new yi(38,1,.1,50);Xe.position.set(2.1,1.5,2.6),Xe.lookAt(0,.7,0);const wt=()=>{const Bt=e.clientWidth||1,un=e.clientHeight||1;w.setSize(Bt,un,!1),Xe.aspect=Bt/un,Xe.updateProjectionMatrix()};new ResizeObserver(wt).observe(e),wt();let en=0;const gn=Bt=>{l||(Be.rotation.y=Bt*6e-4),w.info.reset(),w.render(J,Xe),en+=1,Bn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:en,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:oc,audioPeak:0,camera:[Xe.position.x,Xe.position.y,Xe.position.z],yaw:0,pitch:0,device:"keyboard"}),en===3&&Bn.ready(),window.requestAnimationFrame(gn)};window.requestAnimationFrame(gn);return}const it=RP.filter(z=>typeof n.actions[z]=="string"),nt=new LP({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ge==="playing"?at():ge==="paused"&&rt==="pause"&&ut()},onTouch:()=>{pt=!0,Ce()},onStick:z=>{M.hidden=!z,z&&(M.style.left=`${z.x}px`,M.style.top=`${z.y}px`,M.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of it){const J=He("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Zn(n.actions[z])}),fe=X=>ye=>{ye.preventDefault(),nt.setTouchAction(z,X)};J.addEventListener("pointerdown",fe(!0));for(const X of["pointerup","pointercancel","pointerleave"])J.addEventListener(X,fe(!1));y.append(J)}let oe=!1;const Re=()=>{var z;if(nt.device==="keyboard")try{const J=u.requestPointerLock();(z=J==null?void 0:J.catch)==null||z.call(J,()=>{})}catch{}},_e=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?oe=!0:oe&&ge==="playing"&&(oe=!1,at())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="playing"&&at()}),u.addEventListener("pointerdown",z=>{window.focus(),ge==="playing"&&z.pointerType==="mouse"&&Re()});const pe=n.setup(qe),be={};for(const z of n.options||[])be[z.id]=((Ee=z.choices[0])==null?void 0:Ee.id)??"";let tt=0,We=0;const ot=()=>{Oe(),nt.releaseAll(),pe.start({...be}),tt=0,We=0,H=0,ge="playing",ae(null),G.resume(),Bn.gameplayStart(),Re(),R=!1,A=0},at=()=>{ge==="playing"&&(ge="paused",nt.releaseAll(),_e(),G.suspend(),ae("pause"))},ut=()=>{ge==="paused"&&(ge="playing",ae(null),G.resume(),Re())},V=()=>{Oe(),ge="title",G.resume(),ae("title")};Bn.onPause(()=>at()),Bn.onContinue(()=>{ge!=="ended"||Se||!G1||!pe.resume||(nt.releaseAll(),pe.resume(),ge="playing",ae(null),G.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||rt!=="title"&&rt!=="ended"&&rt!=="pause"||(z.preventDefault(),rt==="pause"?ut():ot())});const Dt=z=>{var J;z&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&z.focus({preventScroll:!0})};let rt=null,pt=!1;function Ce(){const z=pt&&rt===null;y.hidden===z&&($=null,ee=!0),y.hidden=!z,E.hidden=!z}let St="title";const ze=(z,J,fe,X=!1)=>He("button",{id:z,type:"button",class:X?"toki-button toki-primary":"toki-button",text:J,onclick:fe}),Qe=(z,J,fe,X)=>He("div",{class:"toki-field"},[He("span",{class:"toki-label",text:z}),He("div",{class:"toki-segmented",role:"group","aria-label":z},J.map(ye=>He("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===ye.id),text:ye.label,onclick:()=>{X(ye.id),ae(rt)}})))]),L=(z,J,fe,X,ye,ke)=>{const ve=He("input",{type:"range",min:J,max:fe,step:X,value:ye,"aria-label":z,oninput:()=>{ke(Number(ve.value)),s()}});return He("label",{class:"toki-field"},[He("span",{class:"toki-label",text:z}),ve])},T=(z,J,fe)=>{const X=He("input",{type:"checkbox","aria-label":z,oninput:()=>{fe(X.checked),s()}});return X.checked=J,He("label",{class:"toki-field toki-toggle"},[He("span",{class:"toki-label",text:z}),X])},K=()=>Cm.length>0&&Bn.hasStore()?ze("toki-store","Store",()=>Bn.openStore()):null;function ae(z){if(rt=z,Ce(),S.hidden=z===null,S.dataset.screen=z??"",d.hidden=ge!=="playing"&&ge!=="paused",$=null,z===null){S.replaceChildren(),Dt(u);return}let J;if(z==="title")J=He("div",{class:"toki-panel toki-title"},[He("h1",{text:Zn(n.title)}),He("p",{class:"toki-tagline",text:Zn(n.tagline)}),He("p",{class:"toki-briefing",text:Zn(n.briefing)}),...(n.options||[]).map(fe=>Qe(Zn(fe.label),fe.choices.map(X=>({id:X.id,label:Zn(X.label)})),()=>be[fe.id],X=>{be[fe.id]=X})),He("div",{class:"toki-row"},[ze("toki-play","Play",ot,!0),K(),ze("toki-settings","Settings",()=>{St="title",ae("settings")}),ze("toki-controls","Controls",()=>{St="title",ae("controls")})])]);else if(z==="pause")J=He("div",{class:"toki-panel"},[He("h2",{text:"Paused"}),He("div",{class:"toki-column"},[ze("toki-resume","Resume",ut,!0),K(),ze("toki-settings","Settings",()=>{St="pause",ae("settings")}),ze("toki-controls","Controls",()=>{St="pause",ae("controls")}),ze("toki-restart","Restart",ot),ze("toki-title","Quit to title",V)])]);else if(z==="ended"){const fe=Math.max(0,Math.floor(pe.snapshot().score||0)),X=ye=>ye.toLocaleString("en-US");J=He("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[He("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),He("h2",{text:Zn(Ye.title)||(Se?"You made it":"Not this time")}),Ye.reason?He("p",{class:"toki-briefing",text:Zn(Ye.reason)}):null,He("div",{class:"toki-scoreline"},[He("div",{class:"toki-score"},[He("span",{class:"toki-label",text:"Score"}),He("strong",{text:X(fe)})]),He("div",{class:"toki-score toki-best"},[He("span",{class:"toki-label",text:Ye.newBest?"New best":"Best"}),He("strong",{text:X(Math.max(r,fe))})])]),Ye.results.length?He("dl",{class:"toki-results"},Ye.results.flatMap(ye=>[He("dt",{text:Zn(ye.label)}),He("dd",{text:Zn(ye.value)})])):null,He("div",{class:"toki-row"},[ze("toki-again","Play again",ot,!0),!Se&&G1&&pe.resume&&Bn.hasContinue()?ze("toki-continue","Continue",()=>Bn.offerContinue()):null,K(),ze("toki-title","Title",V)])])}else if(z==="settings")J=He("div",{class:"toki-panel"},[He("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,fe=>{t.volume=fe,C.gain.value=fe}),L("Look sensitivity",.2,3,.1,t.sensitivity,fe=>{t.sensitivity=fe}),T("Invert look up and down",t.invertY,fe=>{t.invertY=fe}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,fe=>{t.quality=fe,w.shadowMap.enabled=fe!=="low",P=1,R=!1,A=0,D(),s()}),T("Reduce motion",t.reducedMotion,fe=>{t.reducedMotion=fe}),He("div",{class:"toki-row"},[ze("toki-back","Back",()=>ae(St),!0)])]);else{const fe=[["Move",z1[0][1],"Left stick"],["Look",z1[1][1],"Right stick"],...it.map(X=>[n.actions[X],B1[X].keyboard,B1[X].controller]),["Pause","Esc or P","Start"]];J=He("div",{class:"toki-panel"},[He("h2",{text:"Controls"}),He("table",{class:"toki-table"},[He("thead",{},[He("tr",{},[He("th",{text:""}),He("th",{text:"Keyboard and mouse"}),He("th",{text:"Controller"})])]),He("tbody",{},fe.map(([X,ye,ke])=>He("tr",{},[He("th",{text:X}),He("td",{text:ye}),He("td",{text:ke})])))]),He("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),He("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),He("div",{class:"toki-row"},[ze("toki-back","Back",()=>ae(St),!0)])])}S.replaceChildren(J),S.scrollTop=0,Dt(J.querySelector(".toki-primary"))}const ue=()=>{var fe;const z=e.clientWidth||1,J=e.clientHeight||1;D(),w.setSize(z,J,!1),pe.camera.aspect=z/J,pe.camera.updateProjectionMatrix(),c.width=z,c.height=J,$=null,ee=!0,(fe=pe.resize)==null||fe.call(pe,z,J)};new ResizeObserver(ue).observe(e),ue();const me=new I,Ae=new I;let re=oc;const se=()=>{const z=pe.scene,J={...oc,environment:z.environment!==null,fog:z.fog!==null,post:typeof pe.render=="function"};return z.traverseVisible(fe=>{if(fe instanceof Uh){J.lights+=1,fe.castShadow&&(J.shadowLights+=1);return}if(!(fe instanceof dt))return;J.meshes+=1,fe.castShadow&&(J.casters+=1);const X=Array.isArray(fe.material)?fe.material[0]:fe.material;X&&(X instanceof Ht?(J.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(J.textured+=1),(X.bumpMap||X.normalMap)&&(J.relief+=1),(J.environment||X.envMap)&&(J.reflecting+=1)):X instanceof JE||X instanceof ZE||X instanceof Lv?(J.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(J.textured+=1),(X.bumpMap||X.normalMap)&&(J.relief+=1),!(X instanceof Lv)&&X.envMap&&(J.reflecting+=1)):X instanceof to?J.unlit+=1:J.custom+=1)}),J},we=[];let O=performance.now(),te=0,ie=0;const Ie=z=>{var ce;const J=(z-O)/1e3;O=z;const fe=Math.min(Math.max(J,0),1/20);if(ie+=1,ee){ee=!1;const Pe=Me.layout();for(const Be of De)Be(Pe)}ge==="playing"?(nt.beginFrame(fe),pe.update(fe,nt),tt+=1,We+=fe):(ge==="title"||ge==="ended")&&((ce=pe.idle)==null||ce.call(pe,fe)),w.info.reset(),pe.render?pe.render(w):w.render(pe.scene,pe.camera);const X=J>.25;ge!=="paused"&&!X&&(we.push(J),we.length>90&&we.shift());const ye=we.reduce((Pe,Be)=>Pe+Be,0)/Math.max(1,we.length),ke=ye>0?1/ye:0;if(ie%6===0&&G.state==="running"){F.getFloatTimeDomainData(Y);let Pe=0;for(let Be=0;Be<Y.length;Be+=1)Pe+=Y[Be]*Y[Be];H=Math.max(H,Math.sqrt(Pe/Y.length))}if(X)te=0;else if(ge!=="paused"&&we.length>=45&&!R){if(A>0)ke<A*1.1&&(R=!0,P=1,D(),we.length=0),A=0,te=0;else if(te=ke<50?te+J:0,te>1.5&&P>.5){const Pe=P===1;Pe&&(A=ke),P=Math.max(.5,P*(Pe?.7:.85)),D(),te=0,we.length=0}}(ie===2||ie%60===0)&&(re=se());const ve=pe.snapshot();pe.camera.getWorldPosition(Ae),pe.camera.getWorldDirection(me);const B={phase:ge,score:Math.max(0,Math.floor(ve.score||0)),progress:Math.min(1,Math.max(0,ve.progress||0)),health:Math.min(1,Math.max(0,ve.health??1)),stats:ve.stats||{},tick:tt,runSeconds:We,fps:ke,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:re,audioPeak:H,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(me.x,me.z),pitch:Math.asin(Math.max(-1,Math.min(1,me.y))),device:nt.device};Bn.report(B),ie===2&&Bn.ready(),window.requestAnimationFrame(Ie)};ae("title"),window.requestAnimationFrame(Ie)}function OP(){const n=Wa.useRef(null),e=Wa.useRef(!1);return Wa.useEffect(()=>{e.current||!n.current||(e.current=!0,FP(AP,n.current))},[]),e_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ry(document.getElementById("root")).render(e_.jsx(OP,{}));
