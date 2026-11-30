/*
MIT License

Copyright (c) Facebook, Inc. and its affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){'use strict';(function(c,x){"object"===typeof exports&&"undefined"!==typeof module?x(exports):"function"===typeof define&&define.amd?define(["exports"],x):(c=c||self,x(c.React={}))})(this,function(c){function x(a){if(null===a||"object"!==typeof a)return null;a=V&&a[V]||a["@@iterator"];return"function"===typeof a?a:null}function w(a,b,e){this.props=a;this.context=b;this.refs=W;this.updater=e||X}function Y(){}function K(a,b,e){this.props=a;this.context=b;this.refs=W;this.updater=e||X}function Z(a,b,
e){var m,d={},c=null,h=null;if(null!=b)for(m in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(c=""+b.key),b)aa.call(b,m)&&!ba.hasOwnProperty(m)&&(d[m]=b[m]);var l=arguments.length-2;if(1===l)d.children=e;else if(1<l){for(var f=Array(l),k=0;k<l;k++)f[k]=arguments[k+2];d.children=f}if(a&&a.defaultProps)for(m in l=a.defaultProps,l)void 0===d[m]&&(d[m]=l[m]);return{$$typeof:y,type:a,key:c,ref:h,props:d,_owner:L.current}}function oa(a,b){return{$$typeof:y,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}
function M(a){return"object"===typeof a&&null!==a&&a.$$typeof===y}function pa(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}function N(a,b){return"object"===typeof a&&null!==a&&null!=a.key?pa(""+a.key):b.toString(36)}function B(a,b,e,m,d){var c=typeof a;if("undefined"===c||"boolean"===c)a=null;var h=!1;if(null===a)h=!0;else switch(c){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case y:case qa:h=!0}}if(h)return h=a,d=d(h),a=""===m?"."+
N(h,0):m,ca(d)?(e="",null!=a&&(e=a.replace(da,"$&/")+"/"),B(d,b,e,"",function(a){return a})):null!=d&&(M(d)&&(d=oa(d,e+(!d.key||h&&h.key===d.key?"":(""+d.key).replace(da,"$&/")+"/")+a)),b.push(d)),1;h=0;m=""===m?".":m+":";if(ca(a))for(var l=0;l<a.length;l++){c=a[l];var f=m+N(c,l);h+=B(c,b,e,f,d)}else if(f=x(a),"function"===typeof f)for(a=f.call(a),l=0;!(c=a.next()).done;)c=c.value,f=m+N(c,l++),h+=B(c,b,e,f,d);else if("object"===c)throw b=String(a),Error("Objects are not valid as a React child (found: "+
("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}function C(a,b,e){if(null==a)return a;var c=[],d=0;B(a,c,"","",function(a){return b.call(e,a,d++)});return c}function ra(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=
0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}function O(a,b){var e=a.length;a.push(b);a:for(;0<e;){var c=e-1>>>1,d=a[c];if(0<D(d,b))a[c]=b,a[e]=d,e=c;else break a}}function p(a){return 0===a.length?null:a[0]}function E(a){if(0===a.length)return null;var b=a[0],e=a.pop();if(e!==b){a[0]=e;a:for(var c=0,d=a.length,k=d>>>1;c<k;){var h=2*(c+1)-1,l=a[h],f=h+1,g=a[f];if(0>D(l,e))f<d&&0>D(g,l)?(a[c]=g,a[f]=e,c=f):(a[c]=l,a[h]=e,c=h);else if(f<d&&0>D(g,e))a[c]=g,a[f]=e,c=f;else break a}}return b}
function D(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}function P(a){for(var b=p(r);null!==b;){if(null===b.callback)E(r);else if(b.startTime<=a)E(r),b.sortIndex=b.expirationTime,O(q,b);else break;b=p(r)}}function Q(a){z=!1;P(a);if(!u)if(null!==p(q))u=!0,R(S);else{var b=p(r);null!==b&&T(Q,b.startTime-a)}}function S(a,b){u=!1;z&&(z=!1,ea(A),A=-1);F=!0;var c=k;try{P(b);for(n=p(q);null!==n&&(!(n.expirationTime>b)||a&&!fa());){var m=n.callback;if("function"===typeof m){n.callback=null;
k=n.priorityLevel;var d=m(n.expirationTime<=b);b=v();"function"===typeof d?n.callback=d:n===p(q)&&E(q);P(b)}else E(q);n=p(q)}if(null!==n)var g=!0;else{var h=p(r);null!==h&&T(Q,h.startTime-b);g=!1}return g}finally{n=null,k=c,F=!1}}function fa(){return v()-ha<ia?!1:!0}function R(a){G=a;H||(H=!0,I())}function T(a,b){A=ja(function(){a(v())},b)}function ka(a){throw Error("act(...) is not supported in production builds of React.");}var y=Symbol.for("react.element"),qa=Symbol.for("react.portal"),sa=Symbol.for("react.fragment"),
ta=Symbol.for("react.strict_mode"),ua=Symbol.for("react.profiler"),va=Symbol.for("react.provider"),wa=Symbol.for("react.context"),xa=Symbol.for("react.forward_ref"),ya=Symbol.for("react.suspense"),za=Symbol.for("react.memo"),Aa=Symbol.for("react.lazy"),V=Symbol.iterator,X={isMounted:function(a){return!1},enqueueForceUpdate:function(a,b,c){},enqueueReplaceState:function(a,b,c,m){},enqueueSetState:function(a,b,c,m){}},la=Object.assign,W={};w.prototype.isReactComponent={};w.prototype.setState=function(a,
b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};w.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};Y.prototype=w.prototype;var t=K.prototype=new Y;t.constructor=K;la(t,w.prototype);t.isPureReactComponent=!0;var ca=Array.isArray,aa=Object.prototype.hasOwnProperty,L={current:null},
ba={key:!0,ref:!0,__self:!0,__source:!0},da=/\/+/g,g={current:null},J={transition:null};if("object"===typeof performance&&"function"===typeof performance.now){var Ba=performance;var v=function(){return Ba.now()}}else{var ma=Date,Ca=ma.now();v=function(){return ma.now()-Ca}}var q=[],r=[],Da=1,n=null,k=3,F=!1,u=!1,z=!1,ja="function"===typeof setTimeout?setTimeout:null,ea="function"===typeof clearTimeout?clearTimeout:null,na="undefined"!==typeof setImmediate?setImmediate:null;"undefined"!==typeof navigator&&
void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);var H=!1,G=null,A=-1,ia=5,ha=-1,U=function(){if(null!==G){var a=v();ha=a;var b=!0;try{b=G(!0,a)}finally{b?I():(H=!1,G=null)}}else H=!1};if("function"===typeof na)var I=function(){na(U)};else if("undefined"!==typeof MessageChannel){t=new MessageChannel;var Ea=t.port2;t.port1.onmessage=U;I=function(){Ea.postMessage(null)}}else I=function(){ja(U,0)};t={ReactCurrentDispatcher:g,
ReactCurrentOwner:L,ReactCurrentBatchConfig:J,Scheduler:{__proto__:null,unstable_ImmediatePriority:1,unstable_UserBlockingPriority:2,unstable_NormalPriority:3,unstable_IdlePriority:5,unstable_LowPriority:4,unstable_runWithPriority:function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=k;k=a;try{return b()}finally{k=c}},unstable_next:function(a){switch(k){case 1:case 2:case 3:var b=3;break;default:b=k}var c=k;k=b;try{return a()}finally{k=c}},unstable_scheduleCallback:function(a,
b,c){var e=v();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?e+c:e):c=e;switch(a){case 1:var d=-1;break;case 2:d=250;break;case 5:d=1073741823;break;case 4:d=1E4;break;default:d=5E3}d=c+d;a={id:Da++,callback:b,priorityLevel:a,startTime:c,expirationTime:d,sortIndex:-1};c>e?(a.sortIndex=c,O(r,a),null===p(q)&&a===p(r)&&(z?(ea(A),A=-1):z=!0,T(Q,c-e))):(a.sortIndex=d,O(q,a),u||F||(u=!0,R(S)));return a},unstable_cancelCallback:function(a){a.callback=null},unstable_wrapCallback:function(a){var b=
k;return function(){var c=k;k=b;try{return a.apply(this,arguments)}finally{k=c}}},unstable_getCurrentPriorityLevel:function(){return k},unstable_shouldYield:fa,unstable_requestPaint:function(){},unstable_continueExecution:function(){u||F||(u=!0,R(S))},unstable_pauseExecution:function(){},unstable_getFirstCallbackNode:function(){return p(q)},get unstable_now(){return v},unstable_forceFrameRate:function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):
ia=0<a?Math.floor(1E3/a):5},unstable_Profiling:null}};c.Children={map:C,forEach:function(a,b,c){C(a,function(){b.apply(this,arguments)},c)},count:function(a){var b=0;C(a,function(){b++});return b},toArray:function(a){return C(a,function(a){return a})||[]},only:function(a){if(!M(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};c.Component=w;c.Fragment=sa;c.Profiler=ua;c.PureComponent=K;c.StrictMode=ta;c.Suspense=ya;c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=
t;c.act=ka;c.cloneElement=function(a,b,c){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var e=la({},a.props),d=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=L.current);void 0!==b.key&&(d=""+b.key);if(a.type&&a.type.defaultProps)var l=a.type.defaultProps;for(f in b)aa.call(b,f)&&!ba.hasOwnProperty(f)&&(e[f]=void 0===b[f]&&void 0!==l?l[f]:b[f])}var f=arguments.length-2;if(1===f)e.children=c;else if(1<f){l=
Array(f);for(var g=0;g<f;g++)l[g]=arguments[g+2];e.children=l}return{$$typeof:y,type:a.type,key:d,ref:k,props:e,_owner:h}};c.createContext=function(a){a={$$typeof:wa,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:va,_context:a};return a.Consumer=a};c.createElement=Z;c.createFactory=function(a){var b=Z.bind(null,a);b.type=a;return b};c.createRef=function(){return{current:null}};c.forwardRef=function(a){return{$$typeof:xa,
render:a}};c.isValidElement=M;c.lazy=function(a){return{$$typeof:Aa,_payload:{_status:-1,_result:a},_init:ra}};c.memo=function(a,b){return{$$typeof:za,type:a,compare:void 0===b?null:b}};c.startTransition=function(a,b){b=J.transition;J.transition={};try{a()}finally{J.transition=b}};c.unstable_act=ka;c.useCallback=function(a,b){return g.current.useCallback(a,b)};c.useContext=function(a){return g.current.useContext(a)};c.useDebugValue=function(a,b){};c.useDeferredValue=function(a){return g.current.useDeferredValue(a)};
c.useEffect=function(a,b){return g.current.useEffect(a,b)};c.useId=function(){return g.current.useId()};c.useImperativeHandle=function(a,b,c){return g.current.useImperativeHandle(a,b,c)};c.useInsertionEffect=function(a,b){return g.current.useInsertionEffect(a,b)};c.useLayoutEffect=function(a,b){return g.current.useLayoutEffect(a,b)};c.useMemo=function(a,b){return g.current.useMemo(a,b)};c.useReducer=function(a,b,c){return g.current.useReducer(a,b,c)};c.useRef=function(a){return g.current.useRef(a)};
c.useState=function(a){return g.current.useState(a)};c.useSyncExternalStore=function(a,b,c){return g.current.useSyncExternalStore(a,b,c)};c.useTransition=function(){return g.current.useTransition()};c.version="18.3.1"});
})();

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){/*
 Modernizr 3.0.0pre (Custom Build) | MIT
*/
'use strict';(function(Q,zb){"object"===typeof exports&&"undefined"!==typeof module?zb(exports,require("react")):"function"===typeof define&&define.amd?define(["exports","react"],zb):(Q=Q||self,zb(Q.ReactDOM={},Q.React))})(this,function(Q,zb){function m(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}
function mb(a,b){Ab(a,b);Ab(a+"Capture",b)}function Ab(a,b){$b[a]=b;for(a=0;a<b.length;a++)cg.add(b[a])}function bj(a){if(Zd.call(dg,a))return!0;if(Zd.call(eg,a))return!1;if(cj.test(a))return dg[a]=!0;eg[a]=!0;return!1}function dj(a,b,c,d){if(null!==c&&0===c.type)return!1;switch(typeof b){case "function":case "symbol":return!0;case "boolean":if(d)return!1;if(null!==c)return!c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return"data-"!==a&&"aria-"!==a;default:return!1}}function ej(a,b,c,d){if(null===
b||"undefined"===typeof b||dj(a,b,c,d))return!0;if(d)return!1;if(null!==c)switch(c.type){case 3:return!b;case 4:return!1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return!1}function Y(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g}function $d(a,b,c,d){var e=R.hasOwnProperty(b)?R[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==
b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])ej(b,c,e,d)&&(c=null),d||null===e?bj(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)))}function ac(a){if(null===a||"object"!==typeof a)return null;a=fg&&a[fg]||a["@@iterator"];return"function"===typeof a?a:null}function bc(a,b,
c){if(void 0===ae)try{throw Error();}catch(d){ae=(b=d.stack.trim().match(/\n( *(at )?)/))&&b[1]||""}return"\n"+ae+a}function be(a,b){if(!a||ce)return"";ce=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[])}catch(n){var d=n}Reflect.construct(a,[],b)}else{try{b.call()}catch(n){d=n}a.call(b.prototype)}else{try{throw Error();
}catch(n){d=n}a()}}catch(n){if(n&&d&&"string"===typeof n.stack){for(var e=n.stack.split("\n"),f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{ce=!1,Error.prepareStackTrace=c}return(a=a?a.displayName||a.name:"")?bc(a):
""}function fj(a){switch(a.tag){case 5:return bc(a.type);case 16:return bc("Lazy");case 13:return bc("Suspense");case 19:return bc("SuspenseList");case 0:case 2:case 15:return a=be(a.type,!1),a;case 11:return a=be(a.type.render,!1),a;case 1:return a=be(a.type,!0),a;default:return""}}function de(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case Bb:return"Fragment";case Cb:return"Portal";case ee:return"Profiler";case fe:return"StrictMode";
case ge:return"Suspense";case he:return"SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case gg:return(a.displayName||"Context")+".Consumer";case hg:return(a._context.displayName||"Context")+".Provider";case ie:var b=a.render;a=a.displayName;a||(a=b.displayName||b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case je:return b=a.displayName||null,null!==b?b:de(a.type)||"Memo";case Ta:b=a._payload;a=a._init;try{return de(a(b))}catch(c){}}return null}function gj(a){var b=a.type;
switch(a.tag){case 24:return"Cache";case 9:return(b.displayName||"Context")+".Consumer";case 10:return(b._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return b;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return de(b);case 8:return b===fe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";
case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Ua(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return""}}function ig(a){var b=a.type;return(a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===
b)}function hj(a){var b=ig(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a)}});Object.defineProperty(a,b,{enumerable:c.enumerable});return{getValue:function(){return d},setValue:function(a){d=""+a},stopTracking:function(){a._valueTracker=
null;delete a[b]}}}}function Pc(a){a._valueTracker||(a._valueTracker=hj(a))}function jg(a){if(!a)return!1;var b=a._valueTracker;if(!b)return!0;var c=b.getValue();var d="";a&&(d=ig(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Qc(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}function ke(a,b){var c=b.checked;return E({},b,{defaultChecked:void 0,defaultValue:void 0,
value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function kg(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Ua(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value}}function lg(a,b){b=b.checked;null!=b&&$d(a,"checked",b,!1)}function le(a,b){lg(a,b);var c=Ua(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=
c)a.value=""+c}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?me(a,b.type,c):b.hasOwnProperty("defaultValue")&&me(a,b.type,Ua(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked)}function mg(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;
c||b===a.value||(a.value=b);a.defaultValue=b}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c)}function me(a,b,c){if("number"!==b||Qc(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c)}function Db(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=
!0)}else{c=""+Ua(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e])}null!==b&&(b.selected=!0)}}function ne(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(m(91));return E({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function ng(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(m(92));if(cc(c)){if(1<c.length)throw Error(m(93));
c=c[0]}b=c}null==b&&(b="");c=b}a._wrapperState={initialValue:Ua(c)}}function og(a,b){var c=Ua(b.value),d=Ua(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d)}function pg(a,b){b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b)}function qg(a){switch(a){case "svg":return"http://www.w3.org/2000/svg";case "math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function oe(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?qg(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}function rg(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||dc.hasOwnProperty(a)&&dc[a]?(""+b).trim():b+"px"}function sg(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rg(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e}}function pe(a,b){if(b){if(ij[a]&&
(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(m(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(m(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(m(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(m(62));}}function qe(a,b){if(-1===a.indexOf("-"))return"string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return!1;
default:return!0}}function re(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}function tg(a){if(a=ec(a)){if("function"!==typeof se)throw Error(m(280));var b=a.stateNode;b&&(b=Rc(b),se(a.stateNode,a.type,b))}}function ug(a){Eb?Fb?Fb.push(a):Fb=[a]:Eb=a}function vg(){if(Eb){var a=Eb,b=Fb;Fb=Eb=null;tg(a);if(b)for(a=0;a<b.length;a++)tg(b[a])}}function wg(a,b,c){if(te)return a(b,c);te=!0;try{return xg(a,b,c)}finally{if(te=
!1,null!==Eb||null!==Fb)yg(),vg()}}function fc(a,b){var c=a.stateNode;if(null===c)return null;var d=Rc(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1}if(a)return null;
if(c&&"function"!==typeof c)throw Error(m(231,b,typeof c));return c}function jj(a,b,c,d,e,f,g,h,k){gc=!1;Sc=null;kj.apply(lj,arguments)}function mj(a,b,c,d,e,f,g,h,k){jj.apply(this,arguments);if(gc){if(gc){var n=Sc;gc=!1;Sc=null}else throw Error(m(198));Tc||(Tc=!0,ue=n)}}function nb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else{a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function zg(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,
null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Ag(a){if(nb(a)!==a)throw Error(m(188));}function nj(a){var b=a.alternate;if(!b){b=nb(a);if(null===b)throw Error(m(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Ag(e),a;if(f===d)return Ag(e),b;f=f.sibling}throw Error(m(188));}if(c.return!==d.return)c=e,d=f;
else{for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling}if(!g){for(h=f.child;h;){if(h===c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling}if(!g)throw Error(m(189));}}if(c.alternate!==d)throw Error(m(190));}if(3!==c.tag)throw Error(m(188));return c.stateNode.current===c?a:b}function Bg(a){a=nj(a);return null!==a?Cg(a):null}function Cg(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=Cg(a);if(null!==b)return b;a=a.sibling}return null}
function oj(a,b){if(Ca&&"function"===typeof Ca.onCommitFiberRoot)try{Ca.onCommitFiberRoot(Uc,a,void 0,128===(a.current.flags&128))}catch(c){}}function pj(a){a>>>=0;return 0===a?32:31-(qj(a)/rj|0)|0}function hc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&
4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return a}}function Vc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=hc(h):(f&=g,0!==f&&(d=hc(f)))}else g=c&~e,0!==g?d=hc(g):0!==f&&(d=hc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&
(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-ta(b),e=1<<c,d|=a[c],b&=~e;return d}function sj(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;
case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tj(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-ta(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=sj(h,b)}else k<=b&&(a.expiredLanes|=h);f&=~h}}function ve(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function Dg(){var a=Wc;Wc<<=1;0===(Wc&4194240)&&(Wc=64);return a}function we(a){for(var b=[],c=0;31>c;c++)b.push(a);
return b}function ic(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-ta(b);a[b]=c}function uj(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-ta(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f}}function xe(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-ta(c),e=1<<d;e&b|a[d]&
b&&(a[d]|=b);c&=~e}}function Eg(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}function Fg(a,b){switch(a){case "focusin":case "focusout":Va=null;break;case "dragenter":case "dragleave":Wa=null;break;case "mouseover":case "mouseout":Xa=null;break;case "pointerover":case "pointerout":jc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":kc.delete(b.pointerId)}}function lc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,
nativeEvent:f,targetContainers:[e]},null!==b&&(b=ec(b),null!==b&&Gg(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}function vj(a,b,c,d,e){switch(b){case "focusin":return Va=lc(Va,a,b,c,d,e),!0;case "dragenter":return Wa=lc(Wa,a,b,c,d,e),!0;case "mouseover":return Xa=lc(Xa,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;jc.set(f,lc(jc.get(f)||null,a,b,c,d,e));return!0;case "gotpointercapture":return f=e.pointerId,kc.set(f,lc(kc.get(f)||null,a,b,
c,d,e)),!0}return!1}function Hg(a){var b=ob(a.target);if(null!==b){var c=nb(b);if(null!==c)if(b=c.tag,13===b){if(b=zg(c),null!==b){a.blockedOn=b;wj(a.priority,function(){xj(c)});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null}function Xc(a){if(null!==a.blockedOn)return!1;for(var b=a.targetContainers;0<b.length;){var c=ye(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;
var d=new c.constructor(c.type,c);ze=d;c.target.dispatchEvent(d);ze=null}else return b=ec(c),null!==b&&Gg(b),a.blockedOn=c,!1;b.shift()}return!0}function Ig(a,b,c){Xc(a)&&c.delete(b)}function yj(){Ae=!1;null!==Va&&Xc(Va)&&(Va=null);null!==Wa&&Xc(Wa)&&(Wa=null);null!==Xa&&Xc(Xa)&&(Xa=null);jc.forEach(Ig);kc.forEach(Ig)}function mc(a,b){a.blockedOn===b&&(a.blockedOn=null,Ae||(Ae=!0,Jg(Kg,yj)))}function nc(a){if(0<Yc.length){mc(Yc[0],a);for(var b=1;b<Yc.length;b++){var c=Yc[b];c.blockedOn===a&&(c.blockedOn=
null)}}null!==Va&&mc(Va,a);null!==Wa&&mc(Wa,a);null!==Xa&&mc(Xa,a);b=function(b){return mc(b,a)};jc.forEach(b);kc.forEach(b);for(b=0;b<Ya.length;b++)c=Ya[b],c.blockedOn===a&&(c.blockedOn=null);for(;0<Ya.length&&(b=Ya[0],null===b.blockedOn);)Hg(b),null===b.blockedOn&&Ya.shift()}function zj(a,b,c,d){var e=z,f=Gb.transition;Gb.transition=null;try{z=1,Be(a,b,c,d)}finally{z=e,Gb.transition=f}}function Aj(a,b,c,d){var e=z,f=Gb.transition;Gb.transition=null;try{z=4,Be(a,b,c,d)}finally{z=e,Gb.transition=
f}}function Be(a,b,c,d){if(Zc){var e=ye(a,b,c,d);if(null===e)Ce(a,b,d,$c,c),Fg(a,d);else if(vj(e,a,b,c,d))d.stopPropagation();else if(Fg(a,d),b&4&&-1<Bj.indexOf(a)){for(;null!==e;){var f=ec(e);null!==f&&Cj(f);f=ye(a,b,c,d);null===f&&Ce(a,b,d,$c,c);if(f===e)break;e=f}null!==e&&d.stopPropagation()}else Ce(a,b,d,null,c)}}function ye(a,b,c,d){$c=null;a=re(d);a=ob(a);if(null!==a)if(b=nb(a),null===b)a=null;else if(c=b.tag,13===c){a=zg(b);if(null!==a)return a;a=null}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===
b.tag?b.stateNode.containerInfo:null;a=null}else b!==a&&(a=null);$c=a;return null}function Lg(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;
case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;case "message":switch(Dj()){case De:return 1;case Mg:return 4;case ad:case Ej:return 16;case Ng:return 536870912;default:return 16}default:return 16}}function Og(){if(bd)return bd;
var a,b=Ee,c=b.length,d,e="value"in Za?Za.value:Za.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return bd=e.slice(a,1<d?1-d:void 0)}function cd(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function dd(){return!0}function Pg(){return!1}function ka(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;
for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?dd:Pg;this.isPropagationStopped=Pg;return this}E(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&(a.returnValue=!1),this.isDefaultPrevented=dd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():
"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=dd)},persist:function(){},isPersistent:dd});return b}function Fj(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Gj[a])?!!b[a]:!1}function Fe(a){return Fj}function Qg(a,b){switch(a){case "keyup":return-1!==Hj.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return!0;default:return!1}}function Rg(a){a=a.detail;return"object"===typeof a&&
"data"in a?a.data:null}function Ij(a,b){switch(a){case "compositionend":return Rg(b);case "keypress":if(32!==b.which)return null;Sg=!0;return Tg;case "textInput":return a=b.data,a===Tg&&Sg?null:a;default:return null}}function Jj(a,b){if(Hb)return"compositionend"===a||!Ge&&Qg(a,b)?(a=Og(),bd=Ee=Za=null,Hb=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;
case "compositionend":return Ug&&"ko"!==b.locale?null:b.data;default:return null}}function Vg(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return"input"===b?!!Kj[a.type]:"textarea"===b?!0:!1}function Lj(a){if(!Ia)return!1;a="on"+a;var b=a in document;b||(b=document.createElement("div"),b.setAttribute(a,"return;"),b="function"===typeof b[a]);return b}function Wg(a,b,c,d){ug(d);b=ed(b,"onChange");0<b.length&&(c=new He("onChange","change",null,c,d),a.push({event:c,listeners:b}))}function Mj(a){Xg(a,
0)}function fd(a){var b=Ib(a);if(jg(b))return a}function Nj(a,b){if("change"===a)return b}function Yg(){oc&&(oc.detachEvent("onpropertychange",Zg),pc=oc=null)}function Zg(a){if("value"===a.propertyName&&fd(pc)){var b=[];Wg(b,pc,a,re(a));wg(Mj,b)}}function Oj(a,b,c){"focusin"===a?(Yg(),oc=b,pc=c,oc.attachEvent("onpropertychange",Zg)):"focusout"===a&&Yg()}function Pj(a,b){if("selectionchange"===a||"keyup"===a||"keydown"===a)return fd(pc)}function Qj(a,b){if("click"===a)return fd(b)}function Rj(a,b){if("input"===
a||"change"===a)return fd(b)}function Sj(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}function qc(a,b){if(ua(a,b))return!0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return!1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(d=0;d<c.length;d++){var e=c[d];if(!Zd.call(b,e)||!ua(a[e],b[e]))return!1}return!0}function $g(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function ah(a,b){var c=$g(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;
if(a<=b&&d>=b)return{node:c,offset:b-a};a=d}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode}c=void 0}c=$g(c)}}function bh(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?bh(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}function ch(){for(var a=window,b=Qc();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href}catch(d){c=!1}if(c)a=b.contentWindow;else break;
b=Qc(a.document)}return b}function Ie(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}function Tj(a){var b=ch(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&bh(c.ownerDocument.documentElement,c)){if(null!==d&&Ie(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);
else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=ah(c,f);var g=ah(c,d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),
a.addRange(b)))}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}function dh(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Je||null==Jb||Jb!==Qc(d)||(d=Jb,"selectionStart"in d&&Ie(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d=
{anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),rc&&qc(rc,d)||(rc=d,d=ed(Ke,"onSelect"),0<d.length&&(b=new He("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Jb)))}function gd(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}function hd(a){if(Le[a])return Le[a];if(!Kb[a])return a;var b=Kb[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in eh)return Le[a]=b[c];return a}function $a(a,
b){fh.set(a,b);mb(b,[a])}function gh(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;mj(d,b,void 0,a);a.currentTarget=null}function Xg(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,n=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;gh(e,h,n);f=k}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;n=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;
gh(e,h,n);f=k}}}if(Tc)throw a=ue,Tc=!1,ue=null,a;}function B(a,b){var c=b[Me];void 0===c&&(c=b[Me]=new Set);var d=a+"__bubble";c.has(d)||(hh(b,a,2,!1),c.add(d))}function Ne(a,b,c){var d=0;b&&(d|=4);hh(c,a,d,b)}function sc(a){if(!a[id]){a[id]=!0;cg.forEach(function(b){"selectionchange"!==b&&(Uj.has(b)||Ne(b,!1,a),Ne(b,!0,a))});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[id]||(b[id]=!0,Ne("selectionchange",!1,b))}}function hh(a,b,c,d,e){switch(Lg(b)){case 1:e=zj;break;case 4:e=Aj;break;default:e=
Be}c=e.bind(null,b,c,a);e=void 0;!Oe||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1)}function Ce(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;
if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return}for(;null!==h;){g=ob(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode}}d=d.return}wg(function(){var d=f,e=re(c),g=[];a:{var h=fh.get(a);if(void 0!==h){var k=He,m=a;switch(a){case "keypress":if(0===cd(c))break a;case "keydown":case "keyup":k=Vj;break;case "focusin":m="focus";k=Pe;break;case "focusout":m="blur";k=Pe;break;case "beforeblur":case "afterblur":k=Pe;break;
case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=ih;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=Wj;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Xj;break;case jh:case kh:case lh:k=Yj;break;case mh:k=Zj;break;case "scroll":k=ak;break;case "wheel":k=bk;break;case "copy":case "cut":case "paste":k=
ck;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=nh}var l=0!==(b&4),p=!l&&"scroll"===a,w=l?null!==h?h+"Capture":null:h;l=[];for(var A=d,t;null!==A;){t=A;var M=t.stateNode;5===t.tag&&null!==M&&(t=M,null!==w&&(M=fc(A,w),null!=M&&l.push(tc(A,M,t))));if(p)break;A=A.return}0<l.length&&(h=new k(h,m,null,c,e),g.push({event:h,listeners:l}))}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===
a;k="mouseout"===a||"pointerout"===a;if(h&&c!==ze&&(m=c.relatedTarget||c.fromElement)&&(ob(m)||m[Ja]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(m=c.relatedTarget||c.toElement,k=d,m=m?ob(m):null,null!==m&&(p=nb(m),m!==p||5!==m.tag&&6!==m.tag))m=null}else k=null,m=d;if(k!==m){l=ih;M="onMouseLeave";w="onMouseEnter";A="mouse";if("pointerout"===a||"pointerover"===a)l=nh,M="onPointerLeave",w="onPointerEnter",A="pointer";p=null==k?h:Ib(k);t=null==
m?h:Ib(m);h=new l(M,A+"leave",k,c,e);h.target=p;h.relatedTarget=t;M=null;ob(e)===d&&(l=new l(w,A+"enter",m,c,e),l.target=t,l.relatedTarget=p,M=l);p=M;if(k&&m)b:{l=k;w=m;A=0;for(t=l;t;t=Lb(t))A++;t=0;for(M=w;M;M=Lb(M))t++;for(;0<A-t;)l=Lb(l),A--;for(;0<t-A;)w=Lb(w),t--;for(;A--;){if(l===w||null!==w&&l===w.alternate)break b;l=Lb(l);w=Lb(w)}l=null}else l=null;null!==k&&oh(g,h,k,l,!1);null!==m&&null!==p&&oh(g,p,m,l,!0)}}}a:{h=d?Ib(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===
k&&"file"===h.type)var ma=Nj;else if(Vg(h))if(ph)ma=Rj;else{ma=Pj;var va=Oj}else(k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(ma=Qj);if(ma&&(ma=ma(a,d))){Wg(g,ma,c,e);break a}va&&va(a,h,d);"focusout"===a&&(va=h._wrapperState)&&va.controlled&&"number"===h.type&&me(h,"number",h.value)}va=d?Ib(d):window;switch(a){case "focusin":if(Vg(va)||"true"===va.contentEditable)Jb=va,Ke=d,rc=null;break;case "focusout":rc=Ke=Jb=null;break;case "mousedown":Je=!0;break;case "contextmenu":case "mouseup":case "dragend":Je=
!1;dh(g,c,e);break;case "selectionchange":if(dk)break;case "keydown":case "keyup":dh(g,c,e)}var ab;if(Ge)b:{switch(a){case "compositionstart":var da="onCompositionStart";break b;case "compositionend":da="onCompositionEnd";break b;case "compositionupdate":da="onCompositionUpdate";break b}da=void 0}else Hb?Qg(a,c)&&(da="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(da="onCompositionStart");da&&(Ug&&"ko"!==c.locale&&(Hb||"onCompositionStart"!==da?"onCompositionEnd"===da&&Hb&&(ab=Og()):(Za=e,Ee=
"value"in Za?Za.value:Za.textContent,Hb=!0)),va=ed(d,da),0<va.length&&(da=new qh(da,a,null,c,e),g.push({event:da,listeners:va}),ab?da.data=ab:(ab=Rg(c),null!==ab&&(da.data=ab))));if(ab=ek?Ij(a,c):Jj(a,c))d=ed(d,"onBeforeInput"),0<d.length&&(e=new fk("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=ab)}Xg(g,b)})}function tc(a,b,c){return{instance:a,listener:b,currentTarget:c}}function ed(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==
f&&(e=f,f=fc(a,c),null!=f&&d.unshift(tc(a,f,e)),f=fc(a,b),null!=f&&d.push(tc(a,f,e)));a=a.return}return d}function Lb(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}function oh(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,n=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==n&&(h=n,e?(k=fc(c,f),null!=k&&g.unshift(tc(c,k,h))):e||(k=fc(c,f),null!=k&&g.push(tc(c,k,h))));c=c.return}0!==g.length&&a.push({event:b,listeners:g})}function rh(a){return("string"===
typeof a?a:""+a).replace(gk,"\n").replace(hk,"")}function jd(a,b,c,d){b=rh(b);if(rh(a)!==b&&c)throw Error(m(425));}function kd(){}function Qe(a,b){return"textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}function ik(a){setTimeout(function(){throw a;})}function Re(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=
e.data,"/$"===c){if(0===d){a.removeChild(e);nc(b);return}d--}else"$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e}while(c);nc(b)}function Ka(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}function sh(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--}else"/$"===c&&b++}a=a.previousSibling}return null}function ob(a){var b=a[Da];
if(b)return b;for(var c=a.parentNode;c;){if(b=c[Ja]||c[Da]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=sh(a);null!==a;){if(c=a[Da])return c;a=sh(a)}return b}a=c;c=a.parentNode}return null}function ec(a){a=a[Da]||a[Ja];return!a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function Ib(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(m(33));}function Rc(a){return a[uc]||null}function bb(a){return{current:a}}function v(a,b){0>Mb||(a.current=Se[Mb],Se[Mb]=null,Mb--)}
function y(a,b,c){Mb++;Se[Mb]=a.current;a.current=b}function Nb(a,b){var c=a.type.contextTypes;if(!c)return cb;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}function ea(a){a=a.childContextTypes;return null!==a&&void 0!==a}function th(a,b,c){if(J.current!==cb)throw Error(m(168));
y(J,b);y(S,c)}function uh(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(m(108,gj(a)||"Unknown",e));return E({},c,d)}function ld(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||cb;pb=J.current;y(J,a);y(S,S.current);return!0}function vh(a,b,c){var d=a.stateNode;if(!d)throw Error(m(169));c?(a=uh(a,b,pb),d.__reactInternalMemoizedMergedChildContext=a,v(S),v(J),y(J,a)):v(S);
y(S,c)}function wh(a){null===La?La=[a]:La.push(a)}function jk(a){md=!0;wh(a)}function db(){if(!Te&&null!==La){Te=!0;var a=0,b=z;try{var c=La;for(z=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}La=null;md=!1}catch(e){throw null!==La&&(La=La.slice(a+1)),xh(De,db),e;}finally{z=b,Te=!1}}return null}function qb(a,b){Ob[Pb++]=nd;Ob[Pb++]=od;od=a;nd=b}function yh(a,b,c){na[oa++]=Ma;na[oa++]=Na;na[oa++]=rb;rb=a;var d=Ma;a=Na;var e=32-ta(d)-1;d&=~(1<<e);c+=1;var f=32-ta(b)+e;if(30<f){var g=e-e%5;
f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;Ma=1<<32-ta(b)+e|c<<e|d;Na=f+a}else Ma=1<<f|c<<e|d,Na=a}function Ue(a){null!==a.return&&(qb(a,1),yh(a,1,0))}function Ve(a){for(;a===od;)od=Ob[--Pb],Ob[Pb]=null,nd=Ob[--Pb],Ob[Pb]=null;for(;a===rb;)rb=na[--oa],na[oa]=null,Na=na[--oa],na[oa]=null,Ma=na[--oa],na[oa]=null}function zh(a,b){var c=pa(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c)}function Ah(a,b){switch(a.tag){case 5:var c=
a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,la=a,fa=Ka(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,la=a,fa=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==rb?{id:Ma,overflow:Na}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=pa(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,la=a,fa=null,!0):!1;default:return!1}}function We(a){return 0!==
(a.mode&1)&&0===(a.flags&128)}function Xe(a){if(D){var b=fa;if(b){var c=b;if(!Ah(a,b)){if(We(a))throw Error(m(418));b=Ka(c.nextSibling);var d=la;b&&Ah(a,b)?zh(d,c):(a.flags=a.flags&-4097|2,D=!1,la=a)}}else{if(We(a))throw Error(m(418));a.flags=a.flags&-4097|2;D=!1;la=a}}}function Bh(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;la=a}function pd(a){if(a!==la)return!1;if(!D)return Bh(a),D=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Qe(a.type,
a.memoizedProps));if(b&&(b=fa)){if(We(a)){for(a=fa;a;)a=Ka(a.nextSibling);throw Error(m(418));}for(;b;)zh(a,b),b=Ka(b.nextSibling)}Bh(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(m(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){fa=Ka(a.nextSibling);break a}b--}else"$"!==c&&"$!"!==c&&"$?"!==c||b++}a=a.nextSibling}fa=null}}else fa=la?Ka(a.stateNode.nextSibling):null;return!0}function Qb(){fa=la=null;D=!1}function Ye(a){null===
wa?wa=[a]:wa.push(a)}function vc(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(m(309));var d=c.stateNode}if(!d)throw Error(m(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a};b._stringRef=f;return b}if("string"!==typeof a)throw Error(m(284));if(!c._owner)throw Error(m(290,a));}return a}function qd(a,b){a=
Object.prototype.toString.call(b);throw Error(m(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ch(a){var b=a._init;return b(a._payload)}function Dh(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c)}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=eb(a,b);a.index=
0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Ze(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===Bb)return l(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ta&&
Ch(f)===b.type))return d=e(b,c.props),d.ref=vc(a,b,c),d.return=a,d;d=rd(c.type,c.key,c.props,null,a.mode,d);d.ref=vc(a,b,c);d.return=a;return d}function n(a,b,c,d){if(null===b||4!==b.tag||b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=$e(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function l(a,b,c,d,f){if(null===b||7!==b.tag)return b=sb(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function u(a,b,c){if("string"===
typeof b&&""!==b||"number"===typeof b)return b=Ze(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case sd:return c=rd(b.type,b.key,b.props,null,a.mode,c),c.ref=vc(a,null,b),c.return=a,c;case Cb:return b=$e(b,a.mode,c),b.return=a,b;case Ta:var d=b._init;return u(a,d(b._payload),c)}if(cc(b)||ac(b))return b=sb(b,a.mode,c,null),b.return=a,b;qd(a,b)}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==
e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case sd:return c.key===e?k(a,b,c,d):null;case Cb:return c.key===e?n(a,b,c,d):null;case Ta:return e=c._init,r(a,b,e(c._payload),d)}if(cc(c)||ac(c))return null!==e?null:l(a,b,c,d,null);qd(a,c)}return null}function p(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case sd:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,
e);case Cb:return a=a.get(null===d.key?c:d.key)||null,n(b,a,d,e);case Ta:var f=d._init;return p(a,b,c,f(d._payload),e)}if(cc(d)||ac(d))return a=a.get(c)||null,l(b,a,d,e,null);qd(b,d)}return null}function x(e,g,h,k){for(var n=null,m=null,l=g,t=g=0,q=null;null!==l&&t<h.length;t++){l.index>t?(q=l,l=null):q=l.sibling;var A=r(e,l,h[t],k);if(null===A){null===l&&(l=q);break}a&&l&&null===A.alternate&&b(e,l);g=f(A,g,t);null===m?n=A:m.sibling=A;m=A;l=q}if(t===h.length)return c(e,l),D&&qb(e,t),n;if(null===l){for(;t<
h.length;t++)l=u(e,h[t],k),null!==l&&(g=f(l,g,t),null===m?n=l:m.sibling=l,m=l);D&&qb(e,t);return n}for(l=d(e,l);t<h.length;t++)q=p(l,e,t,h[t],k),null!==q&&(a&&null!==q.alternate&&l.delete(null===q.key?t:q.key),g=f(q,g,t),null===m?n=q:m.sibling=q,m=q);a&&l.forEach(function(a){return b(e,a)});D&&qb(e,t);return n}function I(e,g,h,k){var n=ac(h);if("function"!==typeof n)throw Error(m(150));h=n.call(h);if(null==h)throw Error(m(151));for(var l=n=null,q=g,t=g=0,A=null,w=h.next();null!==q&&!w.done;t++,w=
h.next()){q.index>t?(A=q,q=null):A=q.sibling;var x=r(e,q,w.value,k);if(null===x){null===q&&(q=A);break}a&&q&&null===x.alternate&&b(e,q);g=f(x,g,t);null===l?n=x:l.sibling=x;l=x;q=A}if(w.done)return c(e,q),D&&qb(e,t),n;if(null===q){for(;!w.done;t++,w=h.next())w=u(e,w.value,k),null!==w&&(g=f(w,g,t),null===l?n=w:l.sibling=w,l=w);D&&qb(e,t);return n}for(q=d(e,q);!w.done;t++,w=h.next())w=p(q,e,t,w.value,k),null!==w&&(a&&null!==w.alternate&&q.delete(null===w.key?t:w.key),g=f(w,g,t),null===l?n=w:l.sibling=
w,l=w);a&&q.forEach(function(a){return b(e,a)});D&&qb(e,t);return n}function v(a,d,f,h){"object"===typeof f&&null!==f&&f.type===Bb&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case sd:a:{for(var k=f.key,n=d;null!==n;){if(n.key===k){k=f.type;if(k===Bb){if(7===n.tag){c(a,n.sibling);d=e(n,f.props.children);d.return=a;a=d;break a}}else if(n.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ta&&Ch(k)===n.type){c(a,n.sibling);d=e(n,f.props);d.ref=vc(a,
n,f);d.return=a;a=d;break a}c(a,n);break}else b(a,n);n=n.sibling}f.type===Bb?(d=sb(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=rd(f.type,f.key,f.props,null,a.mode,h),h.ref=vc(a,d,f),h.return=a,a=h)}return g(a);case Cb:a:{for(n=f.key;null!==d;){if(d.key===n)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else{c(a,d);break}else b(a,d);d=d.sibling}d=$e(f,a.mode,h);d.return=a;
a=d}return g(a);case Ta:return n=f._init,v(a,d,n(f._payload),h)}if(cc(f))return x(a,d,f,h);if(ac(f))return I(a,d,f,h);qd(a,f)}return"string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):(c(a,d),d=Ze(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return v}function af(){bf=Rb=td=null}function cf(a,b){b=ud.current;v(ud);a._currentValue=b}function df(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=
b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return}}function Sb(a,b){td=a;bf=Rb=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(ha=!0),a.firstContext=null)}function qa(a){var b=a._currentValue;if(bf!==a)if(a={context:a,memoizedValue:b,next:null},null===Rb){if(null===td)throw Error(m(308));Rb=a;td.dependencies={lanes:0,firstContext:a}}else Rb=Rb.next=a;return b}function ef(a){null===tb?tb=[a]:tb.push(a)}function Eh(a,b,c,d){var e=b.interleaved;
null===e?(c.next=c,ef(b)):(c.next=e.next,e.next=c);b.interleaved=c;return Oa(a,d)}function Oa(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}function ff(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue=
{baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function Pa(a,b){return{eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}function fb(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(p&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return kk(a,c)}e=d.interleaved;null===e?(b.next=b,ef(d)):(b.next=e.next,e.next=b);d.interleaved=b;return Oa(a,c)}function vd(a,b,c){b=
b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;xe(a,c)}}function Gh(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next}while(null!==c);null===f?e=f=b:f=f.next=b}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,
shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=b;c.lastBaseUpdate=b}function wd(a,b,c,d){var e=a.updateQueue;gb=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,n=k.next;k.next=null;null===g?f=n:g.next=n;g=k;var l=a.alternate;null!==l&&(l=l.updateQueue,h=l.lastBaseUpdate,h!==g&&(null===h?l.firstBaseUpdate=n:h.next=n,l.lastBaseUpdate=k))}if(null!==f){var m=e.baseState;g=0;l=
n=k=null;h=f;do{var r=h.lane,p=h.eventTime;if((d&r)===r){null!==l&&(l=l.next={eventTime:p,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});a:{var x=a,v=h;r=b;p=c;switch(v.tag){case 1:x=v.payload;if("function"===typeof x){m=x.call(p,m,r);break a}m=x;break a;case 3:x.flags=x.flags&-65537|128;case 0:x=v.payload;r="function"===typeof x?x.call(p,m,r):x;if(null===r||void 0===r)break a;m=E({},m,r);break a;case 2:gb=!0}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=
[h]:r.push(h))}else p={eventTime:p,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===l?(n=l=p,k=m):l=l.next=p,g|=r;h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null}while(1);null===l&&(k=m);e.baseState=k;e.firstBaseUpdate=n;e.lastBaseUpdate=l;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);ra|=g;a.lanes=g;a.memoizedState=m}}function Hh(a,
b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(m(191,e));e.call(d)}}}function ub(a){if(a===wc)throw Error(m(174));return a}function gf(a,b){y(xc,b);y(yc,a);y(Ea,wc);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:oe(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=oe(b,a)}v(Ea);y(Ea,b)}function Tb(a){v(Ea);v(yc);v(xc)}function Ih(a){ub(xc.current);
var b=ub(Ea.current);var c=oe(b,a.type);b!==c&&(y(yc,a),y(Ea,c))}function hf(a){yc.current===a&&(v(Ea),v(yc))}function xd(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return}b.sibling.return=
b.return;b=b.sibling}return null}function jf(){for(var a=0;a<kf.length;a++)kf[a]._workInProgressVersionPrimary=null;kf.length=0}function V(){throw Error(m(321));}function lf(a,b){if(null===b)return!1;for(var c=0;c<b.length&&c<a.length;c++)if(!ua(a[c],b[c]))return!1;return!0}function mf(a,b,c,d,e,f){vb=f;C=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;yd.current=null===a||null===a.memoizedState?lk:mk;a=c(d,e);if(zc){f=0;do{zc=!1;Ac=0;if(25<=f)throw Error(m(301));f+=1;N=K=null;b.updateQueue=null;
yd.current=nk;a=c(d,e)}while(zc)}yd.current=zd;b=null!==K&&null!==K.next;vb=0;N=K=C=null;Ad=!1;if(b)throw Error(m(300));return a}function nf(){var a=0!==Ac;Ac=0;return a}function Fa(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===N?C.memoizedState=N=a:N=N.next=a;return N}function sa(){if(null===K){var a=C.alternate;a=null!==a?a.memoizedState:null}else a=K.next;var b=null===N?C.memoizedState:N.next;if(null!==b)N=b,K=a;else{if(null===a)throw Error(m(310));K=a;
a={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null};null===N?C.memoizedState=N=a:N=N.next=a}return N}function Bc(a,b){return"function"===typeof b?b(a):b}function of(a,b,c){b=sa();c=b.queue;if(null===c)throw Error(m(311));c.lastRenderedReducer=a;var d=K,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g}d.baseQueue=e=f;c.pending=null}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,n=f;do{var l=n.lane;if((vb&
l)===l)null!==k&&(k=k.next={lane:0,action:n.action,hasEagerState:n.hasEagerState,eagerState:n.eagerState,next:null}),d=n.hasEagerState?n.eagerState:a(d,n.action);else{var u={lane:l,action:n.action,hasEagerState:n.hasEagerState,eagerState:n.eagerState,next:null};null===k?(h=k=u,g=d):k=k.next=u;C.lanes|=l;ra|=l}n=n.next}while(null!==n&&n!==f);null===k?g=d:k.next=h;ua(d,b.memoizedState)||(ha=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d}a=c.interleaved;if(null!==a){e=a;do f=
e.lane,C.lanes|=f,ra|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return[b.memoizedState,c.dispatch]}function pf(a,b,c){b=sa();c=b.queue;if(null===c)throw Error(m(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);ua(f,b.memoizedState)||(ha=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f}return[f,d]}function Jh(a,b,c){}function Kh(a,b,c){c=C;var d=sa(),
e=b(),f=!ua(d.memoizedState,e);f&&(d.memoizedState=e,ha=!0);d=d.queue;qf(Lh.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==N&&N.memoizedState.tag&1){c.flags|=2048;Cc(9,Mh.bind(null,c,d,e,b),void 0,null);if(null===O)throw Error(m(349));0!==(vb&30)||Nh(c,b,e)}return e}function Nh(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=C.updateQueue;null===b?(b={lastEffect:null,stores:null},C.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a))}function Mh(a,b,c,d){b.value=c;b.getSnapshot=
d;Oh(b)&&Ph(a)}function Lh(a,b,c){return c(function(){Oh(b)&&Ph(a)})}function Oh(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!ua(a,c)}catch(d){return!0}}function Ph(a){var b=Oa(a,1);null!==b&&xa(b,a,1,-1)}function Qh(a){var b=Fa();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bc,lastRenderedState:a};b.queue=a;a=a.dispatch=ok.bind(null,C,a);return[b.memoizedState,a]}function Cc(a,b,c,d){a={tag:a,create:b,
destroy:c,deps:d,next:null};b=C.updateQueue;null===b?(b={lastEffect:null,stores:null},C.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function Rh(a){return sa().memoizedState}function Bd(a,b,c,d){var e=Fa();C.flags|=a;e.memoizedState=Cc(1|b,c,void 0,void 0===d?null:d)}function Cd(a,b,c,d){var e=sa();d=void 0===d?null:d;var f=void 0;if(null!==K){var g=K.memoizedState;f=g.destroy;if(null!==d&&lf(d,g.deps)){e.memoizedState=
Cc(b,c,f,d);return}}C.flags|=a;e.memoizedState=Cc(1|b,c,f,d)}function Sh(a,b){return Bd(8390656,8,a,b)}function qf(a,b){return Cd(2048,8,a,b)}function Th(a,b){return Cd(4,2,a,b)}function Uh(a,b){return Cd(4,4,a,b)}function Vh(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null)};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null}}function Wh(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return Cd(4,4,Vh.bind(null,b,a),c)}function rf(a,b){}function Xh(a,b){var c=
sa();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&lf(b,d[1]))return d[0];c.memoizedState=[a,b];return a}function Yh(a,b){var c=sa();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&lf(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function Zh(a,b,c){if(0===(vb&21))return a.baseState&&(a.baseState=!1,ha=!0),a.memoizedState=c;ua(c,b)||(c=Dg(),C.lanes|=c,ra|=c,a.baseState=!0);return b}function pk(a,b,c){c=z;z=0!==c&&4>c?c:4;a(!0);var d=sf.transition;sf.transition=
{};try{a(!1),b()}finally{z=c,sf.transition=d}}function $h(){return sa().memoizedState}function qk(a,b,c){var d=hb(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(ai(a))bi(b,c);else if(c=Eh(a,b,c,d),null!==c){var e=Z();xa(c,a,d,e);ci(c,b,d)}}function ok(a,b,c){var d=hb(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(ai(a))bi(b,e);else{var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,
h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(ua(h,g)){var k=b.interleaved;null===k?(e.next=e,ef(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(n){}finally{}c=Eh(a,b,e,d);null!==c&&(e=Z(),xa(c,a,d,e),ci(c,b,d))}}function ai(a){var b=a.alternate;return a===C||null!==b&&b===C}function bi(a,b){zc=Ad=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b}function ci(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;xe(a,c)}}function ya(a,b){if(a&&
a.defaultProps){b=E({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}function tf(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:E({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c)}function di(a,b,c,d,e,f,g){a=a.stateNode;return"function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!qc(c,d)||!qc(e,f):!0}function ei(a,b,c){var d=!1,e=cb;var f=b.contextType;"object"===typeof f&&
null!==f?f=qa(f):(e=ea(b)?pb:J.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Nb(a,e):cb);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Dd;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}function fi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&
b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Dd.enqueueReplaceState(b,b.state,null)}function uf(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};ff(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=qa(f):(f=ea(b)?pb:J.current,e.context=Nb(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(tf(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==
typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Dd.enqueueReplaceState(e,e.state,null),wd(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308)}function Ub(a,b){try{var c="",d=b;do c+=fj(d),d=d.return;while(d);var e=c}catch(f){e="\nError generating stack: "+f.message+
"\n"+f.stack}return{value:a,source:b,stack:e,digest:null}}function vf(a,b,c){return{value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function wf(a,b){try{console.error(b.value)}catch(c){setTimeout(function(){throw c;})}}function gi(a,b,c){c=Pa(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Ed||(Ed=!0,xf=d);wf(a,b)};return c}function hi(a,b,c){c=Pa(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};
c.callback=function(){wf(a,b)}}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){wf(a,b);"function"!==typeof d&&(null===ib?ib=new Set([this]):ib.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""})});return c}function ii(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new rk;var e=new Set;d.set(b,e)}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=sk.bind(null,a,b,c),b.then(a,a))}function ji(a){do{var b;
if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return}while(null!==a);return null}function ki(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=Pa(-1,1),b.tag=2,fb(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}function aa(a,b,c,d){b.child=null===a?li(b,null,c,d):Vb(b,a.child,c,d)}function mi(a,b,c,d,e){c=c.render;var f=b.ref;Sb(b,e);d=mf(a,b,c,d,f,
e);c=nf();if(null!==a&&!ha)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Qa(a,b,e);D&&c&&Ue(b);b.flags|=1;aa(a,b,d,e);return b.child}function ni(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!yf(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,oi(a,b,f,d,e);a=rd(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:qc;if(c(g,d)&&a.ref===
b.ref)return Qa(a,b,e)}b.flags|=1;a=eb(f,d);a.ref=b.ref;a.return=b;return b.child=a}function oi(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(qc(f,d)&&a.ref===b.ref)if(ha=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(ha=!0);else return b.lanes=a.lanes,Qa(a,b,e)}return zf(a,b,c,d,e)}function pi(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},y(Ga,ba),ba|=c;
else{if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,y(Ga,ba),ba|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;y(Ga,ba);ba|=d}else null!==f?(d=f.baseLanes|c,b.memoizedState=null):d=c,y(Ga,ba),ba|=d;aa(a,b,e,c);return b.child}function qi(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152}function zf(a,
b,c,d,e){var f=ea(c)?pb:J.current;f=Nb(b,f);Sb(b,e);c=mf(a,b,c,d,f,e);d=nf();if(null!==a&&!ha)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Qa(a,b,e);D&&d&&Ue(b);b.flags|=1;aa(a,b,c,e);return b.child}function ri(a,b,c,d,e){if(ea(c)){var f=!0;ld(b)}else f=!1;Sb(b,e);if(null===b.stateNode)Fd(a,b),ei(b,c,d),uf(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,n=c.contextType;"object"===typeof n&&null!==n?n=qa(n):(n=ea(c)?pb:J.current,n=Nb(b,
n));var l=c.getDerivedStateFromProps,m="function"===typeof l||"function"===typeof g.getSnapshotBeforeUpdate;m||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==d||k!==n)&&fi(b,g,d,n);gb=!1;var r=b.memoizedState;g.state=r;wd(b,d,g,e);k=b.memoizedState;h!==d||r!==k||S.current||gb?("function"===typeof l&&(tf(b,c,l,d),k=b.memoizedState),(h=gb||di(b,c,h,d,r,k,n))?(m||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||
("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=n,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1)}else{g=b.stateNode;Fh(a,b);h=b.memoizedProps;n=b.type===b.elementType?h:ya(b.type,h);g.props=
n;m=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=qa(k):(k=ea(c)?pb:J.current,k=Nb(b,k));var p=c.getDerivedStateFromProps;(l="function"===typeof p||"function"===typeof g.getSnapshotBeforeUpdate)||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==m||r!==k)&&fi(b,g,d,k);gb=!1;r=b.memoizedState;g.state=r;wd(b,d,g,e);var x=b.memoizedState;h!==m||r!==x||S.current||gb?("function"===typeof p&&(tf(b,c,p,d),x=b.memoizedState),
(n=gb||di(b,c,n,d,r,x,k)||!1)?(l||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,x,k),"function"===typeof g.UNSAFE_componentWillUpdate&&g.UNSAFE_componentWillUpdate(d,x,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=
4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=x),g.props=d,g.state=x,g.context=k,d=n):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1)}return Af(a,b,c,d,f,e)}function Af(a,b,c,d,e,f){qi(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&vh(b,c,!1),
Qa(a,b,f);d=b.stateNode;tk.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Vb(b,a.child,null,f),b.child=Vb(b,null,h,f)):aa(a,b,h,f);b.memoizedState=d.state;e&&vh(b,c,!0);return b.child}function si(a){var b=a.stateNode;b.pendingContext?th(a,b.pendingContext,b.pendingContext!==b.context):b.context&&th(a,b.context,!1);gf(a,b.containerInfo)}function ti(a,b,c,d,e){Qb();Ye(e);b.flags|=256;aa(a,b,c,d);return b.child}function Bf(a){return{baseLanes:a,
cachePool:null,transitions:null}}function ui(a,b,c){var d=b.pendingProps,e=F.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;y(F,e&1);if(null===a){Xe(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==
f?(f.childLanes=0,f.pendingProps=g):f=Gd(g,d,0,null),a=sb(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=Bf(c),b.memoizedState=Cf,a):Df(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return uk(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=eb(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=eb(h,f):(f=
sb(f,g,c,null),f.flags|=2);f.return=b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?Bf(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=Cf;return d}f=a.child;a=f.sibling;d=eb(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function Df(a,b,c){b=Gd({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function Hd(a,b,c,d){null!==d&&Ye(d);Vb(b,a.child,null,c);a=Df(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}function uk(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=vf(Error(m(422))),Hd(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=Gd({mode:"visible",children:d.children},e,0,null);f=sb(f,e,g,null);f.flags|=2;d.return=
b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Vb(b,a.child,null,g);b.child.memoizedState=Bf(g);b.memoizedState=Cf;return f}if(0===(b.mode&1))return Hd(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;if(d)var h=d.dgst;d=h;f=Error(m(419));d=vf(f,d,void 0);return Hd(a,b,g,d)}h=0!==(g&a.childLanes);if(ha||h){d=O;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=
32;break;case 536870912:e=268435456;break;default:e=0}e=0!==(e&(d.suspendedLanes|g))?0:e;0!==e&&e!==f.retryLane&&(f.retryLane=e,Oa(a,e),xa(d,a,e,-1))}Ef();d=vf(Error(m(421)));return Hd(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=vk.bind(null,a),e._reactRetry=b,null;a=f.treeContext;fa=Ka(e.nextSibling);la=b;D=!0;wa=null;null!==a&&(na[oa++]=Ma,na[oa++]=Na,na[oa++]=rb,Ma=a.id,Na=a.overflow,rb=b);b=Df(b,d.children);b.flags|=4096;return b}function vi(a,b,c){a.lanes|=b;var d=a.alternate;
null!==d&&(d.lanes|=b);df(a.return,b,c)}function Ff(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e)}function wi(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;aa(a,b,d.children,c);d=F.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else{if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&
vi(a,c,b);else if(19===a.tag)vi(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return}a.sibling.return=a.return;a=a.sibling}d&=1}y(F,d);if(0===(b.mode&1))b.memoizedState=null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===xd(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);Ff(b,!1,e,c,f);break;case "backwards":c=
null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===xd(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a}Ff(b,!0,c,null,f);break;case "together":Ff(b,!1,null,null,void 0);break;default:b.memoizedState=null}return b.child}function Fd(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2)}function Qa(a,b,c){null!==a&&(b.dependencies=a.dependencies);ra|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(m(153));if(null!==
b.child){a=b.child;c=eb(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=eb(a,a.pendingProps),c.return=b;c.sibling=null}return b.child}function wk(a,b,c){switch(b.tag){case 3:si(b);Qb();break;case 5:Ih(b);break;case 1:ea(b.type)&&ld(b);break;case 4:gf(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;y(ud,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return y(F,F.current&
1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return ui(a,b,c);y(F,F.current&1);a=Qa(a,b,c);return null!==a?a.sibling:null}y(F,F.current&1);break;case 19:d=0!==(c&b.childLanes);if(0!==(a.flags&128)){if(d)return wi(a,b,c);b.flags|=128}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);y(F,F.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,pi(a,b,c)}return Qa(a,b,c)}function Dc(a,b){if(!D)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==
b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null}}function W(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,
d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}function xk(a,b,c){var d=b.pendingProps;Ve(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(b),null;case 1:return ea(b.type)&&(v(S),v(J)),W(b),null;case 3:d=b.stateNode;Tb();v(S);v(J);jf();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)pd(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&
256)||(b.flags|=1024,null!==wa&&(Gf(wa),wa=null));xi(a,b);W(b);return null;case 5:hf(b);var e=ub(xc.current);c=b.type;if(null!==a&&null!=b.stateNode)yk(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else{if(!d){if(null===b.stateNode)throw Error(m(166));W(b);return null}a=ub(Ea.current);if(pd(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Da]=b;d[uc]=f;a=0!==(b.mode&1);switch(c){case "dialog":B("cancel",d);B("close",d);break;case "iframe":case "object":case "embed":B("load",d);break;
case "video":case "audio":for(e=0;e<Ec.length;e++)B(Ec[e],d);break;case "source":B("error",d);break;case "img":case "image":case "link":B("error",d);B("load",d);break;case "details":B("toggle",d);break;case "input":kg(d,f);B("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};B("invalid",d);break;case "textarea":ng(d,f),B("invalid",d)}pe(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&
jd(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&jd(d.textContent,h,a),e=["children",""+h]):$b.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&B("scroll",d)}switch(c){case "input":Pc(d);mg(d,f,!0);break;case "textarea":Pc(d);pg(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=kd)}d=e;b.updateQueue=d;null!==d&&(b.flags|=4)}else{g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===
a&&(a=qg(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Da]=b;a[uc]=d;zk(a,b,!1,!1);b.stateNode=a;a:{g=qe(c,d);switch(c){case "dialog":B("cancel",a);B("close",a);e=d;break;case "iframe":case "object":case "embed":B("load",a);e=d;break;
case "video":case "audio":for(e=0;e<Ec.length;e++)B(Ec[e],a);e=d;break;case "source":B("error",a);e=d;break;case "img":case "image":case "link":B("error",a);B("load",a);e=d;break;case "details":B("toggle",a);e=d;break;case "input":kg(a,d);e=ke(a,d);B("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=E({},d,{value:void 0});B("invalid",a);break;case "textarea":ng(a,d);e=ne(a,d);B("invalid",a);break;default:e=d}pe(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=
h[f];"style"===f?sg(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&yi(a,k)):"children"===f?"string"===typeof k?("textarea"!==c||""!==k)&&Fc(a,k):"number"===typeof k&&Fc(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&($b.hasOwnProperty(f)?null!=k&&"onScroll"===f&&B("scroll",a):null!=k&&$d(a,f,k,g))}switch(c){case "input":Pc(a);mg(a,d,!1);break;case "textarea":Pc(a);pg(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Ua(d.value));
break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?Db(a,!!d.multiple,f,!1):null!=d.defaultValue&&Db(a,!!d.multiple,d.defaultValue,!0);break;default:"function"===typeof e.onClick&&(a.onclick=kd)}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1}}d&&(b.flags|=4)}null!==b.ref&&(b.flags|=512,b.flags|=2097152)}W(b);return null;case 6:if(a&&null!=b.stateNode)Ak(a,b,a.memoizedProps,d);else{if("string"!==typeof d&&null===
b.stateNode)throw Error(m(166));c=ub(xc.current);ub(Ea.current);if(pd(b)){d=b.stateNode;c=b.memoizedProps;d[Da]=b;if(f=d.nodeValue!==c)if(a=la,null!==a)switch(a.tag){case 3:jd(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&jd(d.nodeValue,c,0!==(a.mode&1))}f&&(b.flags|=4)}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Da]=b,b.stateNode=d}W(b);return null;case 13:v(F);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(D&&
null!==fa&&0!==(b.mode&1)&&0===(b.flags&128)){for(f=fa;f;)f=Ka(f.nextSibling);Qb();b.flags|=98560;f=!1}else if(f=pd(b),null!==d&&null!==d.dehydrated){if(null===a){if(!f)throw Error(m(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(m(317));f[Da]=b}else Qb(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;W(b);f=!1}else null!==wa&&(Gf(wa),wa=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&
d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(F.current&1)?0===L&&(L=3):Ef()));null!==b.updateQueue&&(b.flags|=4);W(b);return null;case 4:return Tb(),xi(a,b),null===a&&sc(b.stateNode.containerInfo),W(b),null;case 10:return cf(b.type._context),W(b),null;case 17:return ea(b.type)&&(v(S),v(J)),W(b),null;case 19:v(F);f=b.memoizedState;if(null===f)return W(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dc(f,!1);else{if(0!==L||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=
xd(a);if(null!==g){b.flags|=128;Dc(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,
f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;y(F,F.current&1|2);return b.child}a=a.sibling}null!==f.tail&&P()>Hf&&(b.flags|=128,d=!0,Dc(f,!1),b.lanes=4194304)}else{if(!d)if(a=xd(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dc(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!D)return W(b),null}else 2*P()-f.renderingStartTime>Hf&&1073741824!==c&&(b.flags|=
128,d=!0,Dc(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g)}if(null!==f.tail)return b=f.tail,f.rendering=b,f.tail=b.sibling,f.renderingStartTime=P(),b.sibling=null,c=F.current,y(F,d?c&1|2:c&1),b;W(b);return null;case 22:case 23:return ba=Ga.current,v(Ga),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(ba&1073741824)&&(W(b),b.subtreeFlags&6&&(b.flags|=8192)):W(b),null;case 24:return null;
case 25:return null}throw Error(m(156,b.tag));}function Bk(a,b,c){Ve(b);switch(b.tag){case 1:return ea(b.type)&&(v(S),v(J)),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return Tb(),v(S),v(J),jf(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return hf(b),null;case 13:v(F);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(m(340));Qb()}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return v(F),null;case 4:return Tb(),
null;case 10:return cf(b.type._context),null;case 22:case 23:return ba=Ga.current,v(Ga),null;case 24:return null;default:return null}}function Wb(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null)}catch(d){G(a,b,d)}else c.current=null}function If(a,b,c){try{c()}catch(d){G(a,b,d)}}function Ck(a,b){Jf=Zc;a=ch();if(Ie(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();
if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType}catch(M){c=null;break a}var g=0,h=-1,k=-1,n=0,q=0,u=a,r=null;b:for(;;){for(var p;;){u!==c||0!==e&&3!==u.nodeType||(h=g+e);u!==f||0!==d&&3!==u.nodeType||(k=g+d);3===u.nodeType&&(g+=u.nodeValue.length);if(null===(p=u.firstChild))break;r=u;u=p}for(;;){if(u===a)break b;r===c&&++n===e&&(h=g);r===f&&++q===d&&(k=g);if(null!==(p=u.nextSibling))break;u=r;r=u.parentNode}u=p}c=-1===h||-1===k?null:
{start:h,end:k}}else c=null}c=c||{start:0,end:0}}else c=null;Kf={focusedElem:a,selectionRange:c};Zc=!1;for(l=b;null!==l;)if(b=l,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,l=a;else for(;null!==l;){b=l;try{var x=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;case 1:if(null!==x){var v=x.memoizedProps,z=x.memoizedState,w=b.stateNode,A=w.getSnapshotBeforeUpdate(b.elementType===b.type?v:ya(b.type,v),z);w.__reactInternalSnapshotBeforeUpdate=A}break;case 3:var t=
b.stateNode.containerInfo;1===t.nodeType?t.textContent="":9===t.nodeType&&t.documentElement&&t.removeChild(t.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(m(163));}}catch(M){G(b,b.return,M)}a=b.sibling;if(null!==a){a.return=b.return;l=a;break}l=b.return}x=zi;zi=!1;return x}function Gc(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&If(b,c,f)}e=e.next}while(e!==d)}}
function Id(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d()}c=c.next}while(c!==b)}}function Lf(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c}"function"===typeof b?b(a):b.current=a}}function Ai(a){var b=a.alternate;null!==b&&(a.alternate=null,Ai(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Da],delete b[uc],delete b[Me],delete b[Dk],
delete b[Ek]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null}function Bi(a){return 5===a.tag||3===a.tag||4===a.tag}function Ci(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Bi(a.return))return null;a=a.return}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child}if(!(a.flags&
2))return a.stateNode}}function Mf(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=kd));else if(4!==d&&(a=a.child,null!==a))for(Mf(a,b,c),a=a.sibling;null!==a;)Mf(a,b,c),a=a.sibling}function Nf(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);
else if(4!==d&&(a=a.child,null!==a))for(Nf(a,b,c),a=a.sibling;null!==a;)Nf(a,b,c),a=a.sibling}function jb(a,b,c){for(c=c.child;null!==c;)Di(a,b,c),c=c.sibling}function Di(a,b,c){if(Ca&&"function"===typeof Ca.onCommitFiberUnmount)try{Ca.onCommitFiberUnmount(Uc,c)}catch(h){}switch(c.tag){case 5:X||Wb(c,b);case 6:var d=T,e=za;T=null;jb(a,b,c);T=d;za=e;null!==T&&(za?(a=T,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):T.removeChild(c.stateNode));break;case 18:null!==T&&(za?
(a=T,c=c.stateNode,8===a.nodeType?Re(a.parentNode,c):1===a.nodeType&&Re(a,c),nc(a)):Re(T,c.stateNode));break;case 4:d=T;e=za;T=c.stateNode.containerInfo;za=!0;jb(a,b,c);T=d;za=e;break;case 0:case 11:case 14:case 15:if(!X&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?If(c,b,g):0!==(f&4)&&If(c,b,g));e=e.next}while(e!==d)}jb(a,b,c);break;case 1:if(!X&&(Wb(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=
c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount()}catch(h){G(c,b,h)}jb(a,b,c);break;case 21:jb(a,b,c);break;case 22:c.mode&1?(X=(d=X)||null!==c.memoizedState,jb(a,b,c),X=d):jb(a,b,c);break;default:jb(a,b,c)}}function Ei(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Fk);b.forEach(function(b){var d=Gk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d))})}}function Aa(a,b,c){c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=
c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:T=h.stateNode;za=!1;break a;case 3:T=h.stateNode.containerInfo;za=!0;break a;case 4:T=h.stateNode.containerInfo;za=!0;break a}h=h.return}if(null===T)throw Error(m(160));Di(f,g,e);T=null;za=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null}catch(n){G(e,b,n)}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)Fi(b,a),b=b.sibling}function Fi(a,b,c){var d=a.alternate;c=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Aa(b,a);
Ha(a);if(c&4){try{Gc(3,a,a.return),Id(3,a)}catch(I){G(a,a.return,I)}try{Gc(5,a,a.return)}catch(I){G(a,a.return,I)}}break;case 1:Aa(b,a);Ha(a);c&512&&null!==d&&Wb(d,d.return);break;case 5:Aa(b,a);Ha(a);c&512&&null!==d&&Wb(d,d.return);if(a.flags&32){var e=a.stateNode;try{Fc(e,"")}catch(I){G(a,a.return,I)}}if(c&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==d?d.memoizedProps:f,h=a.type,k=a.updateQueue;a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&lg(e,f);
qe(h,g);var n=qe(h,f);for(g=0;g<k.length;g+=2){var q=k[g],u=k[g+1];"style"===q?sg(e,u):"dangerouslySetInnerHTML"===q?yi(e,u):"children"===q?Fc(e,u):$d(e,q,u,n)}switch(h){case "input":le(e,f);break;case "textarea":og(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var p=f.value;null!=p?Db(e,!!f.multiple,p,!1):r!==!!f.multiple&&(null!=f.defaultValue?Db(e,!!f.multiple,f.defaultValue,!0):Db(e,!!f.multiple,f.multiple?[]:"",!1))}e[uc]=f}catch(I){G(a,a.return,
I)}}break;case 6:Aa(b,a);Ha(a);if(c&4){if(null===a.stateNode)throw Error(m(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f}catch(I){G(a,a.return,I)}}break;case 3:Aa(b,a);Ha(a);if(c&4&&null!==d&&d.memoizedState.isDehydrated)try{nc(b.containerInfo)}catch(I){G(a,a.return,I)}break;case 4:Aa(b,a);Ha(a);break;case 13:Aa(b,a);Ha(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||null!==e.alternate&&null!==e.alternate.memoizedState||(Of=P()));c&4&&Ei(a);break;case 22:q=
null!==d&&null!==d.memoizedState;a.mode&1?(X=(n=X)||q,Aa(b,a),X=n):Aa(b,a);Ha(a);if(c&8192){n=null!==a.memoizedState;if((a.stateNode.isHidden=n)&&!q&&0!==(a.mode&1))for(l=a,q=a.child;null!==q;){for(u=l=q;null!==l;){r=l;p=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Gc(4,r,r.return);break;case 1:Wb(r,r.return);var x=r.stateNode;if("function"===typeof x.componentWillUnmount){c=r;b=r.return;try{d=c,x.props=d.memoizedProps,x.state=d.memoizedState,x.componentWillUnmount()}catch(I){G(c,b,I)}}break;
case 5:Wb(r,r.return);break;case 22:if(null!==r.memoizedState){Gi(u);continue}}null!==p?(p.return=r,l=p):Gi(u)}q=q.sibling}a:for(q=null,u=a;;){if(5===u.tag){if(null===q){q=u;try{e=u.stateNode,n?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=u.stateNode,k=u.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=rg("display",g))}catch(I){G(a,a.return,I)}}}else if(6===u.tag){if(null===q)try{u.stateNode.nodeValue=
n?"":u.memoizedProps}catch(I){G(a,a.return,I)}}else if((22!==u.tag&&23!==u.tag||null===u.memoizedState||u===a)&&null!==u.child){u.child.return=u;u=u.child;continue}if(u===a)break a;for(;null===u.sibling;){if(null===u.return||u.return===a)break a;q===u&&(q=null);u=u.return}q===u&&(q=null);u.sibling.return=u.return;u=u.sibling}}break;case 19:Aa(b,a);Ha(a);c&4&&Ei(a);break;case 21:break;default:Aa(b,a),Ha(a)}}function Ha(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Bi(c)){var d=c;
break a}c=c.return}throw Error(m(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(Fc(e,""),d.flags&=-33);var f=Ci(a);Nf(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Ci(a);Mf(a,h,g);break;default:throw Error(m(161));}}catch(k){G(a,a.return,k)}a.flags&=-3}b&4096&&(a.flags&=-4097)}function Hk(a,b,c){l=a;Hi(a,b,c)}function Hi(a,b,c){for(var d=0!==(a.mode&1);null!==l;){var e=l,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jd;if(!g){var h=e.alternate,k=null!==h&&null!==
h.memoizedState||X;h=Jd;var n=X;Jd=g;if((X=k)&&!n)for(l=e;null!==l;)g=l,k=g.child,22===g.tag&&null!==g.memoizedState?Ii(e):null!==k?(k.return=g,l=k):Ii(e);for(;null!==f;)l=f,Hi(f,b,c),f=f.sibling;l=e;Jd=h;X=n}Ji(a,b,c)}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,l=f):Ji(a,b,c)}}function Ji(a,b,c){for(;null!==l;){b=l;if(0!==(b.flags&8772)){c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:X||Id(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!X)if(null===c)d.componentDidMount();
else{var e=b.elementType===b.type?c.memoizedProps:ya(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var f=b.updateQueue;null!==f&&Hh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=b.child.stateNode;break;case 1:c=b.child.stateNode}Hh(b,g,c)}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&
c.focus();break;case "img":k.src&&(c.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var n=b.alternate;if(null!==n){var q=n.memoizedState;if(null!==q){var p=q.dehydrated;null!==p&&nc(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(m(163));}X||b.flags&512&&Lf(b)}catch(r){G(b,b.return,r)}}if(b===a){l=null;break}c=b.sibling;if(null!==c){c.return=b.return;l=c;break}l=b.return}}function Gi(a){for(;null!==l;){var b=l;if(b===
a){l=null;break}var c=b.sibling;if(null!==c){c.return=b.return;l=c;break}l=b.return}}function Ii(a){for(;null!==l;){var b=l;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Id(4,b)}catch(k){G(b,c,k)}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount()}catch(k){G(b,e,k)}}var f=b.return;try{Lf(b)}catch(k){G(b,f,k)}break;case 5:var g=b.return;try{Lf(b)}catch(k){G(b,g,k)}}}catch(k){G(b,b.return,k)}if(b===a){l=null;break}var h=b.sibling;
if(null!==h){h.return=b.return;l=h;break}l=b.return}}function Hc(){Hf=P()+500}function Z(){return 0!==(p&6)?P():-1!==Kd?Kd:Kd=P()}function hb(a){if(0===(a.mode&1))return 1;if(0!==(p&2)&&0!==U)return U&-U;if(null!==Ik.transition)return 0===Ld&&(Ld=Dg()),Ld;a=z;if(0!==a)return a;a=window.event;a=void 0===a?16:Lg(a.type);return a}function xa(a,b,c,d){if(50<Ic)throw Ic=0,Pf=null,Error(m(185));ic(a,c,d);if(0===(p&2)||a!==O)a===O&&(0===(p&2)&&(Md|=c),4===L&&kb(a,U)),ia(a,d),1===c&&0===p&&0===(b.mode&1)&&
(Hc(),md&&db())}function ia(a,b){var c=a.callbackNode;tj(a,b);var d=Vc(a,a===O?U:0);if(0===d)null!==c&&Ki(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&Ki(c);if(1===b)0===a.tag?jk(Li.bind(null,a)):wh(Li.bind(null,a)),Jk(function(){0===(p&6)&&db()}),c=null;else{switch(Eg(d)){case 1:c=De;break;case 4:c=Mg;break;case 16:c=ad;break;case 536870912:c=Ng;break;default:c=ad}c=Mi(c,Ni.bind(null,a))}a.callbackPriority=b;a.callbackNode=c}}function Ni(a,b){Kd=-1;
Ld=0;if(0!==(p&6))throw Error(m(327));var c=a.callbackNode;if(Xb()&&a.callbackNode!==c)return null;var d=Vc(a,a===O?U:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Nd(a,d);else{b=d;var e=p;p|=2;var f=Oi();if(O!==a||U!==b)Ra=null,Hc(),wb(a,b);do try{Kk();break}catch(h){Pi(a,h)}while(1);af();Od.current=f;p=e;null!==H?b=0:(O=null,U=0,b=L)}if(0!==b){2===b&&(e=ve(a),0!==e&&(d=e,b=Qf(a,e)));if(1===b)throw c=Jc,wb(a,0),kb(a,d),ia(a,P()),c;if(6===b)kb(a,d);else{e=a.current.alternate;
if(0===(d&30)&&!Lk(e)&&(b=Nd(a,d),2===b&&(f=ve(a),0!==f&&(d=f,b=Qf(a,f))),1===b))throw c=Jc,wb(a,0),kb(a,d),ia(a,P()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(m(345));case 2:xb(a,ja,Ra);break;case 3:kb(a,d);if((d&130023424)===d&&(b=Of+500-P(),10<b)){if(0!==Vc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){Z();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Rf(xb.bind(null,a,ja,Ra),b);break}xb(a,ja,Ra);break;case 4:kb(a,d);if((d&4194240)===d)break;b=a.eventTimes;
for(e=-1;0<d;){var g=31-ta(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f}d=e;d=P()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*Mk(d/1960))-d;if(10<d){a.timeoutHandle=Rf(xb.bind(null,a,ja,Ra),d);break}xb(a,ja,Ra);break;case 5:xb(a,ja,Ra);break;default:throw Error(m(329));}}}ia(a,P());return a.callbackNode===c?Ni.bind(null,a):null}function Qf(a,b){var c=Kc;a.current.memoizedState.isDehydrated&&(wb(a,b).flags|=256);a=Nd(a,b);2!==a&&(b=ja,ja=c,null!==b&&Gf(b));return a}function Gf(a){null===
ja?ja=a:ja.push.apply(ja,a)}function Lk(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!ua(f(),e))return!1}catch(g){return!1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else{if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return!0;b=b.return}b.sibling.return=b.return;b=b.sibling}}return!0}function kb(a,b){b&=~Sf;b&=~Md;a.suspendedLanes|=b;a.pingedLanes&=
~b;for(a=a.expirationTimes;0<b;){var c=31-ta(b),d=1<<c;a[c]=-1;b&=~d}}function Li(a){if(0!==(p&6))throw Error(m(327));Xb();var b=Vc(a,0);if(0===(b&1))return ia(a,P()),null;var c=Nd(a,b);if(0!==a.tag&&2===c){var d=ve(a);0!==d&&(b=d,c=Qf(a,d))}if(1===c)throw c=Jc,wb(a,0),kb(a,b),ia(a,P()),c;if(6===c)throw Error(m(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;xb(a,ja,Ra);ia(a,P());return null}function Tf(a,b){var c=p;p|=1;try{return a(b)}finally{p=c,0===p&&(Hc(),md&&db())}}function yb(a){null!==
lb&&0===lb.tag&&0===(p&6)&&Xb();var b=p;p|=1;var c=ca.transition,d=z;try{if(ca.transition=null,z=1,a)return a()}finally{z=d,ca.transition=c,p=b,0===(p&6)&&db()}}function wb(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Nk(c));if(null!==H)for(c=H.return;null!==c;){var d=c;Ve(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&(v(S),v(J));break;case 3:Tb();v(S);v(J);jf();break;case 5:hf(d);break;case 4:Tb();break;case 13:v(F);break;
case 19:v(F);break;case 10:cf(d.type._context);break;case 22:case 23:ba=Ga.current,v(Ga)}c=c.return}O=a;H=a=eb(a.current,null);U=ba=b;L=0;Jc=null;Sf=Md=ra=0;ja=Kc=null;if(null!==tb){for(b=0;b<tb.length;b++)if(c=tb[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g}c.pending=d}tb=null}return a}function Pi(a,b){do{var c=H;try{af();yd.current=zd;if(Ad){for(var d=C.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next}Ad=
!1}vb=0;N=K=C=null;zc=!1;Ac=0;Uf.current=null;if(null===c||null===c.return){L=1;Jc=b;H=null;break}a:{var f=a,g=c.return,h=c,k=b;b=U;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var n=k,l=h,p=l.tag;if(0===(l.mode&1)&&(0===p||11===p||15===p)){var r=l.alternate;r?(l.updateQueue=r.updateQueue,l.memoizedState=r.memoizedState,l.lanes=r.lanes):(l.updateQueue=null,l.memoizedState=null)}var v=ji(g);if(null!==v){v.flags&=-257;ki(v,g,h,f,b);v.mode&1&&ii(f,n,b);b=v;k=n;var x=b.updateQueue;
if(null===x){var z=new Set;z.add(k);b.updateQueue=z}else x.add(k);break a}else{if(0===(b&1)){ii(f,n,b);Ef();break a}k=Error(m(426))}}else if(D&&h.mode&1){var y=ji(g);if(null!==y){0===(y.flags&65536)&&(y.flags|=256);ki(y,g,h,f,b);Ye(Ub(k,h));break a}}f=k=Ub(k,h);4!==L&&(L=2);null===Kc?Kc=[f]:Kc.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;b&=-b;f.lanes|=b;var w=gi(f,k,b);Gh(f,w);break a;case 1:h=k;var A=f.type,t=f.stateNode;if(0===(f.flags&128)&&("function"===typeof A.getDerivedStateFromError||
null!==t&&"function"===typeof t.componentDidCatch&&(null===ib||!ib.has(t)))){f.flags|=65536;b&=-b;f.lanes|=b;var B=hi(f,h,b);Gh(f,B);break a}}f=f.return}while(null!==f)}Qi(c)}catch(ma){b=ma;H===c&&null!==c&&(H=c=c.return);continue}break}while(1)}function Oi(){var a=Od.current;Od.current=zd;return null===a?zd:a}function Ef(){if(0===L||3===L||2===L)L=4;null===O||0===(ra&268435455)&&0===(Md&268435455)||kb(O,U)}function Nd(a,b){var c=p;p|=2;var d=Oi();if(O!==a||U!==b)Ra=null,wb(a,b);do try{Ok();break}catch(e){Pi(a,
e)}while(1);af();p=c;Od.current=d;if(null!==H)throw Error(m(261));O=null;U=0;return L}function Ok(){for(;null!==H;)Ri(H)}function Kk(){for(;null!==H&&!Pk();)Ri(H)}function Ri(a){var b=Qk(a.alternate,a,ba);a.memoizedProps=a.pendingProps;null===b?Qi(a):H=b;Uf.current=null}function Qi(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=xk(c,b,ba),null!==c){H=c;return}}else{c=Bk(c,b);if(null!==c){c.flags&=32767;H=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;
else{L=6;H=null;return}}b=b.sibling;if(null!==b){H=b;return}H=b=a}while(null!==b);0===L&&(L=5)}function xb(a,b,c){var d=z,e=ca.transition;try{ca.transition=null,z=1,Rk(a,b,c,d)}finally{ca.transition=e,z=d}return null}function Rk(a,b,c,d){do Xb();while(null!==lb);if(0!==(p&6))throw Error(m(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(m(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;
uj(a,f);a===O&&(H=O=null,U=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||Pd||(Pd=!0,Mi(ad,function(){Xb();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ca.transition;ca.transition=null;var g=z;z=1;var h=p;p|=4;Uf.current=null;Ck(a,c);Fi(c,a);Tj(Kf);Zc=!!Jf;Kf=Jf=null;a.current=c;Hk(c,a,e);Sk();p=h;z=g;ca.transition=f}else a.current=c;Pd&&(Pd=!1,lb=a,Qd=e);f=a.pendingLanes;0===f&&(ib=null);oj(c.stateNode,d);ia(a,P());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=
b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Ed)throw Ed=!1,a=xf,xf=null,a;0!==(Qd&1)&&0!==a.tag&&Xb();f=a.pendingLanes;0!==(f&1)?a===Pf?Ic++:(Ic=0,Pf=a):Ic=0;db();return null}function Xb(){if(null!==lb){var a=Eg(Qd),b=ca.transition,c=z;try{ca.transition=null;z=16>a?16:a;if(null===lb)var d=!1;else{a=lb;lb=null;Qd=0;if(0!==(p&6))throw Error(m(331));var e=p;p|=4;for(l=a.current;null!==l;){var f=l,g=f.child;if(0!==(l.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var n=
h[k];for(l=n;null!==l;){var q=l;switch(q.tag){case 0:case 11:case 15:Gc(8,q,f)}var u=q.child;if(null!==u)u.return=q,l=u;else for(;null!==l;){q=l;var r=q.sibling,v=q.return;Ai(q);if(q===n){l=null;break}if(null!==r){r.return=v;l=r;break}l=v}}}var x=f.alternate;if(null!==x){var y=x.child;if(null!==y){x.child=null;do{var C=y.sibling;y.sibling=null;y=C}while(null!==y)}}l=f}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,l=g;else b:for(;null!==l;){f=l;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Gc(9,
f,f.return)}var w=f.sibling;if(null!==w){w.return=f.return;l=w;break b}l=f.return}}var A=a.current;for(l=A;null!==l;){g=l;var t=g.child;if(0!==(g.subtreeFlags&2064)&&null!==t)t.return=g,l=t;else b:for(g=A;null!==l;){h=l;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Id(9,h)}}catch(ma){G(h,h.return,ma)}if(h===g){l=null;break b}var B=h.sibling;if(null!==B){B.return=h.return;l=B;break b}l=h.return}}p=e;db();if(Ca&&"function"===typeof Ca.onPostCommitFiberRoot)try{Ca.onPostCommitFiberRoot(Uc,
a)}catch(ma){}d=!0}return d}finally{z=c,ca.transition=b}}return!1}function Si(a,b,c){b=Ub(c,b);b=gi(a,b,1);a=fb(a,b,1);b=Z();null!==a&&(ic(a,1,b),ia(a,b))}function G(a,b,c){if(3===a.tag)Si(a,a,c);else for(;null!==b;){if(3===b.tag){Si(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===ib||!ib.has(d))){a=Ub(c,a);a=hi(b,a,1);b=fb(b,a,1);a=Z();null!==b&&(ic(b,1,a),ia(b,a));break}}b=b.return}}function sk(a,
b,c){var d=a.pingCache;null!==d&&d.delete(b);b=Z();a.pingedLanes|=a.suspendedLanes&c;O===a&&(U&c)===c&&(4===L||3===L&&(U&130023424)===U&&500>P()-Of?wb(a,0):Sf|=c);ia(a,b)}function Ti(a,b){0===b&&(0===(a.mode&1)?b=1:(b=Rd,Rd<<=1,0===(Rd&130023424)&&(Rd=4194304)));var c=Z();a=Oa(a,b);null!==a&&(ic(a,b,c),ia(a,c))}function vk(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Ti(a,c)}function Gk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);
break;case 19:d=a.stateNode;break;default:throw Error(m(314));}null!==d&&d.delete(b);Ti(a,c)}function Mi(a,b){return xh(a,b)}function Tk(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function yf(a){a=
a.prototype;return!(!a||!a.isReactComponent)}function Uk(a){if("function"===typeof a)return yf(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===ie)return 11;if(a===je)return 14}return 2}function eb(a,b){var c=a.alternate;null===c?(c=pa(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=
a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}function rd(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)yf(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case Bb:return sb(c.children,e,f,b);case fe:g=8;e|=8;break;case ee:return a=pa(12,c,b,e|2),a.elementType=ee,a.lanes=f,a;case ge:return a=
pa(13,c,b,e),a.elementType=ge,a.lanes=f,a;case he:return a=pa(19,c,b,e),a.elementType=he,a.lanes=f,a;case Ui:return Gd(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case hg:g=10;break a;case gg:g=9;break a;case ie:g=11;break a;case je:g=14;break a;case Ta:g=16;d=null;break a}throw Error(m(130,null==a?a:typeof a,""));}b=pa(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function sb(a,b,c,d){a=pa(7,a,d,b);a.lanes=c;return a}function Gd(a,b,c,d){a=pa(22,a,d,b);a.elementType=
Ui;a.lanes=c;a.stateNode={isHidden:!1};return a}function Ze(a,b,c){a=pa(6,a,null,b);a.lanes=c;return a}function $e(a,b,c){b=pa(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}function Vk(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=
0;this.eventTimes=we(0);this.expirationTimes=we(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=we(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=null}function Vf(a,b,c,d,e,f,g,h,k,l){a=new Vk(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=pa(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,
pendingSuspenseBoundaries:null};ff(f);return a}function Wk(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:Cb,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}function Vi(a){if(!a)return cb;a=a._reactInternals;a:{if(nb(a)!==a||1!==a.tag)throw Error(m(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(ea(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return}while(null!==b);throw Error(m(171));
}if(1===a.tag){var c=a.type;if(ea(c))return uh(a,c,b)}return b}function Wi(a,b,c,d,e,f,g,h,k,l){a=Vf(c,d,!0,a,e,f,g,h,k);a.context=Vi(null);c=a.current;d=Z();e=hb(c);f=Pa(d,e);f.callback=void 0!==b&&null!==b?b:null;fb(c,f,e);a.current.lanes=e;ic(a,e,d);ia(a,d);return a}function Sd(a,b,c,d){var e=b.current,f=Z(),g=hb(e);c=Vi(c);null===b.context?b.context=c:b.pendingContext=c;b=Pa(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=fb(e,b,g);null!==a&&(xa(a,e,g,f),vd(a,e,g));return g}
function Td(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function Xi(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b}}function Wf(a,b){Xi(a,b);(a=a.alternate)&&Xi(a,b)}function Xk(a){a=Bg(a);return null===a?null:a.stateNode}function Yk(a){return null}function Xf(a){this._internalRoot=a}function Ud(a){this._internalRoot=a}function Yf(a){return!(!a||1!==a.nodeType&&9!==
a.nodeType&&11!==a.nodeType)}function Vd(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function Yi(){}function Zk(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=Td(g);f.call(a)}}var g=Wi(b,d,a,0,null,!1,!1,"",Yi);a._reactRootContainer=g;a[Ja]=g.current;sc(8===a.nodeType?a.parentNode:a);yb();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=Td(k);
h.call(a)}}var k=Vf(a,0,!1,null,null,!1,!1,"",Yi);a._reactRootContainer=k;a[Ja]=k.current;sc(8===a.nodeType?a.parentNode:a);yb(function(){Sd(b,k,c,d)});return k}function Wd(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=Td(g);h.call(a)}}Sd(b,g,a,e)}else g=Zk(c,b,a,e,d);return Td(g)}var cg=new Set,$b={},Ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),Zd=Object.prototype.hasOwnProperty,
cj=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,eg={},dg={},R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){R[a]=
new Y(a,0,!1,a,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];R[b]=new Y(b,1,!1,a[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(a){R[a]=new Y(a,2,!1,a.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){R[a]=new Y(a,2,!1,a,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){R[a]=
new Y(a,3,!1,a.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(a){R[a]=new Y(a,3,!0,a,null,!1,!1)});["capture","download"].forEach(function(a){R[a]=new Y(a,4,!1,a,null,!1,!1)});["cols","rows","size","span"].forEach(function(a){R[a]=new Y(a,6,!1,a,null,!1,!1)});["rowSpan","start"].forEach(function(a){R[a]=new Y(a,5,!1,a.toLowerCase(),null,!1,!1)});var Zf=/[\-:]([a-z])/g,$f=function(a){return a[1].toUpperCase()};"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=
a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(a){R[a]=new Y(a,1,!1,a.toLowerCase(),null,!1,!1)});R.xlinkHref=new Y("xlinkHref",
1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){R[a]=new Y(a,1,!1,a.toLowerCase(),null,!0,!0)});var Sa=zb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sd=Symbol.for("react.element"),Cb=Symbol.for("react.portal"),Bb=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),ee=Symbol.for("react.profiler"),hg=Symbol.for("react.provider"),gg=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),ge=Symbol.for("react.suspense"),
he=Symbol.for("react.suspense_list"),je=Symbol.for("react.memo"),Ta=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Ui=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var fg=Symbol.iterator,E=Object.assign,ae,ce=!1,cc=Array.isArray,Xd,yi=function(a){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,
c,d,e)})}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else{Xd=Xd||document.createElement("div");Xd.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=Xd.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild)}}),Fc=function(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b},dc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,
borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,
strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$k=["Webkit","ms","Moz","O"];Object.keys(dc).forEach(function(a){$k.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);dc[b]=dc[a]})});var ij=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0}),ze=null,se=null,Eb=null,Fb=null,xg=function(a,b){return a(b)},yg=function(){},te=!1,Oe=!1;if(Ia)try{var Lc={};Object.defineProperty(Lc,
"passive",{get:function(){Oe=!0}});window.addEventListener("test",Lc,Lc);window.removeEventListener("test",Lc,Lc)}catch(a){Oe=!1}var kj=function(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l)}catch(q){this.onError(q)}},gc=!1,Sc=null,Tc=!1,ue=null,lj={onError:function(a){gc=!0;Sc=a}},Ba=zb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.Scheduler,Jg=Ba.unstable_scheduleCallback,Kg=Ba.unstable_NormalPriority,xh=Jg,Ki=Ba.unstable_cancelCallback,Pk=Ba.unstable_shouldYield,
Sk=Ba.unstable_requestPaint,P=Ba.unstable_now,Dj=Ba.unstable_getCurrentPriorityLevel,De=Ba.unstable_ImmediatePriority,Mg=Ba.unstable_UserBlockingPriority,ad=Kg,Ej=Ba.unstable_LowPriority,Ng=Ba.unstable_IdlePriority,Uc=null,Ca=null,ta=Math.clz32?Math.clz32:pj,qj=Math.log,rj=Math.LN2,Wc=64,Rd=4194304,z=0,Ae=!1,Yc=[],Va=null,Wa=null,Xa=null,jc=new Map,kc=new Map,Ya=[],Bj="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" "),
Gb=Sa.ReactCurrentBatchConfig,Zc=!0,$c=null,Za=null,Ee=null,bd=null,Yb={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},He=ka(Yb),Mc=E({},Yb,{view:0,detail:0}),ak=ka(Mc),ag,bg,Nc,Yd=E({},Mc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fe,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:
a.relatedTarget},movementX:function(a){if("movementX"in a)return a.movementX;a!==Nc&&(Nc&&"mousemove"===a.type?(ag=a.screenX-Nc.screenX,bg=a.screenY-Nc.screenY):bg=ag=0,Nc=a);return ag},movementY:function(a){return"movementY"in a?a.movementY:bg}}),ih=ka(Yd),al=E({},Yd,{dataTransfer:0}),Wj=ka(al),bl=E({},Mc,{relatedTarget:0}),Pe=ka(bl),cl=E({},Yb,{animationName:0,elapsedTime:0,pseudoElement:0}),Yj=ka(cl),dl=E({},Yb,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),
ck=ka(dl),el=E({},Yb,{data:0}),qh=ka(el),fk=qh,fl={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gl={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",
112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gj={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"},hl=E({},Mc,{key:function(a){if(a.key){var b=fl[a.key]||a.key;if("Unidentified"!==b)return b}return"keypress"===a.type?(a=cd(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?gl[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,
metaKey:0,repeat:0,locale:0,getModifierState:Fe,charCode:function(a){return"keypress"===a.type?cd(a):0},keyCode:function(a){return"keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return"keypress"===a.type?cd(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Vj=ka(hl),il=E({},Yd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nh=ka(il),jl=E({},Mc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,
ctrlKey:0,shiftKey:0,getModifierState:Fe}),Xj=ka(jl),kl=E({},Yb,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zj=ka(kl),ll=E({},Yd,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),bk=ka(ll),Hj=[9,13,27,32],Ge=Ia&&"CompositionEvent"in window,Oc=null;Ia&&"documentMode"in document&&(Oc=document.documentMode);var ek=Ia&&"TextEvent"in
window&&!Oc,Ug=Ia&&(!Ge||Oc&&8<Oc&&11>=Oc),Tg=String.fromCharCode(32),Sg=!1,Hb=!1,Kj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0},oc=null,pc=null,ph=!1;Ia&&(ph=Lj("input")&&(!document.documentMode||9<document.documentMode));var ua="function"===typeof Object.is?Object.is:Sj,dk=Ia&&"documentMode"in document&&11>=document.documentMode,Jb=null,Ke=null,rc=null,Je=!1,Kb={animationend:gd("Animation","AnimationEnd"),
animationiteration:gd("Animation","AnimationIteration"),animationstart:gd("Animation","AnimationStart"),transitionend:gd("Transition","TransitionEnd")},Le={},eh={};Ia&&(eh=document.createElement("div").style,"AnimationEvent"in window||(delete Kb.animationend.animation,delete Kb.animationiteration.animation,delete Kb.animationstart.animation),"TransitionEvent"in window||delete Kb.transitionend.transition);var jh=hd("animationend"),kh=hd("animationiteration"),lh=hd("animationstart"),mh=hd("transitionend"),
fh=new Map,Zi="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
(function(){for(var a=0;a<Zi.length;a++){var b=Zi[a],c=b.toLowerCase();b=b[0].toUpperCase()+b.slice(1);$a(c,"on"+b)}$a(jh,"onAnimationEnd");$a(kh,"onAnimationIteration");$a(lh,"onAnimationStart");$a("dblclick","onDoubleClick");$a("focusin","onFocus");$a("focusout","onBlur");$a(mh,"onTransitionEnd")})();Ab("onMouseEnter",["mouseout","mouseover"]);Ab("onMouseLeave",["mouseout","mouseover"]);Ab("onPointerEnter",["pointerout","pointerover"]);Ab("onPointerLeave",["pointerout","pointerover"]);mb("onChange",
"change click focusin focusout input keydown keyup selectionchange".split(" "));mb("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mb("onBeforeInput",["compositionend","keypress","textInput","paste"]);mb("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mb("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mb("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ec="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uj=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ec)),id="_reactListening"+Math.random().toString(36).slice(2),gk=/\r\n?/g,hk=/\u0000|\uFFFD/g,Jf=null,Kf=null,Rf="function"===typeof setTimeout?setTimeout:void 0,Nk="function"===typeof clearTimeout?
clearTimeout:void 0,$i="function"===typeof Promise?Promise:void 0,Jk="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof $i?function(a){return $i.resolve(null).then(a).catch(ik)}:Rf,Zb=Math.random().toString(36).slice(2),Da="__reactFiber$"+Zb,uc="__reactProps$"+Zb,Ja="__reactContainer$"+Zb,Me="__reactEvents$"+Zb,Dk="__reactListeners$"+Zb,Ek="__reactHandles$"+Zb,Se=[],Mb=-1,cb={},J=bb(cb),S=bb(!1),pb=cb,La=null,md=!1,Te=!1,Ob=[],Pb=0,od=null,nd=0,na=[],oa=0,rb=null,Ma=1,Na="",la=
null,fa=null,D=!1,wa=null,Ik=Sa.ReactCurrentBatchConfig,Vb=Dh(!0),li=Dh(!1),ud=bb(null),td=null,Rb=null,bf=null,tb=null,kk=Oa,gb=!1,wc={},Ea=bb(wc),yc=bb(wc),xc=bb(wc),F=bb(0),kf=[],yd=Sa.ReactCurrentDispatcher,sf=Sa.ReactCurrentBatchConfig,vb=0,C=null,K=null,N=null,Ad=!1,zc=!1,Ac=0,ml=0,zd={readContext:qa,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useInsertionEffect:V,useLayoutEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,
useMutableSource:V,useSyncExternalStore:V,useId:V,unstable_isNewReconciler:!1},lk={readContext:qa,useCallback:function(a,b){Fa().memoizedState=[a,void 0===b?null:b];return a},useContext:qa,useEffect:Sh,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return Bd(4194308,4,Vh.bind(null,b,a),c)},useLayoutEffect:function(a,b){return Bd(4194308,4,a,b)},useInsertionEffect:function(a,b){return Bd(4,2,a,b)},useMemo:function(a,b){var c=Fa();b=void 0===b?null:b;a=a();c.memoizedState=
[a,b];return a},useReducer:function(a,b,c){var d=Fa();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=qk.bind(null,C,a);return[d.memoizedState,a]},useRef:function(a){var b=Fa();a={current:a};return b.memoizedState=a},useState:Qh,useDebugValue:rf,useDeferredValue:function(a){return Fa().memoizedState=a},useTransition:function(){var a=Qh(!1),b=a[0];a=pk.bind(null,a[1]);Fa().memoizedState=
a;return[b,a]},useMutableSource:function(a,b,c){},useSyncExternalStore:function(a,b,c){var d=C,e=Fa();if(D){if(void 0===c)throw Error(m(407));c=c()}else{c=b();if(null===O)throw Error(m(349));0!==(vb&30)||Nh(d,b,c)}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;Sh(Lh.bind(null,d,f,a),[a]);d.flags|=2048;Cc(9,Mh.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Fa(),b=O.identifierPrefix;if(D){var c=Na;var d=Ma;c=(d&~(1<<32-ta(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Ac++;0<c&&
(b+="H"+c.toString(32));b+=":"}else c=ml++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},mk={readContext:qa,useCallback:Xh,useContext:qa,useEffect:qf,useImperativeHandle:Wh,useInsertionEffect:Th,useLayoutEffect:Uh,useMemo:Yh,useReducer:of,useRef:Rh,useState:function(a){return of(Bc)},useDebugValue:rf,useDeferredValue:function(a){var b=sa();return Zh(b,K.memoizedState,a)},useTransition:function(){var a=of(Bc)[0],b=sa().memoizedState;return[a,b]},useMutableSource:Jh,
useSyncExternalStore:Kh,useId:$h,unstable_isNewReconciler:!1},nk={readContext:qa,useCallback:Xh,useContext:qa,useEffect:qf,useImperativeHandle:Wh,useInsertionEffect:Th,useLayoutEffect:Uh,useMemo:Yh,useReducer:pf,useRef:Rh,useState:function(a){return pf(Bc)},useDebugValue:rf,useDeferredValue:function(a){var b=sa();return null===K?b.memoizedState=a:Zh(b,K.memoizedState,a)},useTransition:function(){var a=pf(Bc)[0],b=sa().memoizedState;return[a,b]},useMutableSource:Jh,useSyncExternalStore:Kh,useId:$h,
unstable_isNewReconciler:!1},Dd={isMounted:function(a){return(a=a._reactInternals)?nb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=Z(),e=hb(a),f=Pa(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=fb(a,f,e);null!==b&&(xa(b,a,e,d),vd(b,a,e))},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=Z(),e=hb(a),f=Pa(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=fb(a,f,e);null!==b&&(xa(b,a,e,d),vd(b,a,e))},enqueueForceUpdate:function(a,b){a=a._reactInternals;
var c=Z(),d=hb(a),e=Pa(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=fb(a,e,d);null!==b&&(xa(b,a,d,c),vd(b,a,d))}},rk="function"===typeof WeakMap?WeakMap:Map,tk=Sa.ReactCurrentOwner,ha=!1,Cf={dehydrated:null,treeContext:null,retryLane:0};var zk=function(a,b,c,d){for(c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return}c.sibling.return=
c.return;c=c.sibling}};var xi=function(a,b){};var yk=function(a,b,c,d,e){var f=a.memoizedProps;if(f!==d){a=b.stateNode;ub(Ea.current);e=null;switch(c){case "input":f=ke(a,f);d=ke(a,d);e=[];break;case "select":f=E({},f,{value:void 0});d=E({},d,{value:void 0});e=[];break;case "textarea":f=ne(a,f);d=ne(a,d);e=[];break;default:"function"!==typeof f.onClick&&"function"===typeof d.onClick&&(a.onclick=kd)}pe(c,d);var g;c=null;for(l in f)if(!d.hasOwnProperty(l)&&f.hasOwnProperty(l)&&null!=f[l])if("style"===
l){var h=f[l];for(g in h)h.hasOwnProperty(g)&&(c||(c={}),c[g]="")}else"dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&($b.hasOwnProperty(l)?e||(e=[]):(e=e||[]).push(l,null));for(l in d){var k=d[l];h=null!=f?f[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||
(c={}),c[g]=k[g])}else c||(e||(e=[]),e.push(l,c)),c=k;else"dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(e=e||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(e=e||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&($b.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&B("scroll",a),e||h===k||(e=[])):(e=e||[]).push(l,k))}c&&(e=e||[]).push("style",c);var l=e;if(b.updateQueue=l)b.flags|=4}};var Ak=function(a,
b,c,d){c!==d&&(b.flags|=4)};var Jd=!1,X=!1,Fk="function"===typeof WeakSet?WeakSet:Set,l=null,zi=!1,T=null,za=!1,Mk=Math.ceil,Od=Sa.ReactCurrentDispatcher,Uf=Sa.ReactCurrentOwner,ca=Sa.ReactCurrentBatchConfig,p=0,O=null,H=null,U=0,ba=0,Ga=bb(0),L=0,Jc=null,ra=0,Md=0,Sf=0,Kc=null,ja=null,Of=0,Hf=Infinity,Ra=null,Ed=!1,xf=null,ib=null,Pd=!1,lb=null,Qd=0,Ic=0,Pf=null,Kd=-1,Ld=0;var Qk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||S.current)ha=!0;else{if(0===(a.lanes&c)&&0===(b.flags&
128))return ha=!1,wk(a,b,c);ha=0!==(a.flags&131072)?!0:!1}else ha=!1,D&&0!==(b.flags&1048576)&&yh(b,nd,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;Fd(a,b);a=b.pendingProps;var e=Nb(b,J.current);Sb(b,c);e=mf(null,b,d,a,e,c);var f=nf();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=null,ea(d)?(f=!0,ld(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,ff(b),e.updater=Dd,b.stateNode=
e,e._reactInternals=b,uf(b,d,a,c),b=Af(null,b,d,!0,f,c)):(b.tag=0,D&&f&&Ue(b),aa(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{Fd(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Uk(d);a=ya(d,a);switch(e){case 0:b=zf(null,b,d,a,c);break a;case 1:b=ri(null,b,d,a,c);break a;case 11:b=mi(null,b,d,a,c);break a;case 14:b=ni(null,b,d,ya(d.type,a),c);break a}throw Error(m(306,d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),zf(a,b,d,e,c);
case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),ri(a,b,d,e,c);case 3:a:{si(b);if(null===a)throw Error(m(387));d=b.pendingProps;f=b.memoizedState;e=f.element;Fh(a,b);wd(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=f,b.memoizedState=f,b.flags&256){e=Ub(Error(m(423)),b);b=ti(a,b,d,c,e);break a}else if(d!==e){e=
Ub(Error(m(424)),b);b=ti(a,b,d,c,e);break a}else for(fa=Ka(b.stateNode.containerInfo.firstChild),la=b,D=!0,wa=null,c=li(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{Qb();if(d===e){b=Qa(a,b,c);break a}aa(a,b,d,c)}b=b.child}return b;case 5:return Ih(b),null===a&&Xe(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Qe(d,e)?g=null:null!==f&&Qe(d,f)&&(b.flags|=32),qi(a,b),aa(a,b,g,c),b.child;case 6:return null===a&&Xe(b),null;case 13:return ui(a,b,c);case 4:return gf(b,
b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Vb(b,null,d,c):aa(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),mi(a,b,d,e,c);case 7:return aa(a,b,b.pendingProps,c),b.child;case 8:return aa(a,b,b.pendingProps.children,c),b.child;case 12:return aa(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;g=e.value;y(ud,d._currentValue);d._currentValue=g;if(null!==f)if(ua(f.value,g)){if(f.children===
e.children&&!S.current){b=Qa(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=Pa(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var p=l.pending;null===p?k.next=k:(k.next=p.next,p.next=k);l.pending=k}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);df(f.return,c,b);h.lanes|=c;break}k=k.next}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===
f.tag){g=f.return;if(null===g)throw Error(m(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);df(g,c,b);g=f.sibling}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return}f=g}aa(a,b,e.children,c);b=b.child}return b;case 9:return e=b.type,d=b.pendingProps.children,Sb(b,c),e=qa(e),d=d(e),b.flags|=1,aa(a,b,d,c),b.child;case 14:return d=b.type,e=ya(d,b.pendingProps),e=ya(d.type,e),ni(a,b,d,e,c);case 15:return oi(a,
b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),Fd(a,b),b.tag=1,ea(d)?(a=!0,ld(b)):a=!1,Sb(b,c),ei(b,d,e),uf(b,d,e,c),Af(null,b,d,!0,a,c);case 19:return wi(a,b,c);case 22:return pi(a,b,c)}throw Error(m(156,b.tag));};var pa=function(a,b,c,d){return new Tk(a,b,c,d)},aj="function"===typeof reportError?reportError:function(a){console.error(a)};Ud.prototype.render=Xf.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(m(409));
Sd(a,b,null,null)};Ud.prototype.unmount=Xf.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;yb(function(){Sd(null,a,null,null)});b[Ja]=null}};Ud.prototype.unstable_scheduleHydration=function(a){if(a){var b=nl();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Ya.length&&0!==b&&b<Ya[c].priority;c++);Ya.splice(c,0,a);0===c&&Hg(a)}};var Cj=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=
hc(b.pendingLanes);0!==c&&(xe(b,c|1),ia(b,P()),0===(p&6)&&(Hc(),db()))}break;case 13:yb(function(){var b=Oa(a,1);if(null!==b){var c=Z();xa(b,a,1,c)}}),Wf(a,1)}};var Gg=function(a){if(13===a.tag){var b=Oa(a,134217728);if(null!==b){var c=Z();xa(b,a,134217728,c)}Wf(a,134217728)}};var xj=function(a){if(13===a.tag){var b=hb(a),c=Oa(a,b);if(null!==c){var d=Z();xa(c,a,b,d)}Wf(a,b)}};var nl=function(){return z};var wj=function(a,b){var c=z;try{return z=a,b()}finally{z=c}};se=function(a,b,c){switch(b){case "input":le(a,
c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Rc(d);if(!e)throw Error(m(90));jg(d);le(d,e)}}}break;case "textarea":og(a,c);break;case "select":b=c.value,null!=b&&Db(a,!!c.multiple,b,!1)}};(function(a,b,c){xg=a;yg=c})(Tf,function(a,b,c,d,e){var f=z,g=ca.transition;try{return ca.transition=null,z=1,a(b,c,d,e)}finally{z=f,ca.transition=
g,0===p&&Hc()}},yb);var ol={usingClientEntryPoint:!1,Events:[ec,Ib,Rc,ug,vg,Tf]};(function(a){a={bundleType:a.bundleType,version:a.version,rendererPackageName:a.rendererPackageName,rendererConfig:a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Sa.ReactCurrentDispatcher,findHostInstanceByFiber:Xk,
findFiberByHostInstance:a.findFiberByHostInstance||Yk,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1"};if("undefined"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__)a=!1;else{var b=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(b.isDisabled||!b.supportsFiber)a=!0;else{try{Uc=b.inject(a),Ca=b}catch(c){}a=b.checkDCE?!0:!1}}return a})({findFiberByHostInstance:ob,bundleType:0,version:"18.3.1-next-f1338f8080-20240426",
rendererPackageName:"react-dom"});Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ol;Q.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!Yf(b))throw Error(m(200));return Wk(a,b,null,c)};Q.createRoot=function(a,b){if(!Yf(a))throw Error(m(299));var c=!1,d="",e=aj;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=Vf(a,1,!1,null,null,
c,!1,d,e);a[Ja]=b.current;sc(8===a.nodeType?a.parentNode:a);return new Xf(b)};Q.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(m(188));a=Object.keys(a).join(",");throw Error(m(268,a));}a=Bg(b);a=null===a?null:a.stateNode;return a};Q.flushSync=function(a){return yb(a)};Q.hydrate=function(a,b,c){if(!Vd(b))throw Error(m(200));return Wd(null,a,b,!0,c)};Q.hydrateRoot=function(a,b,c){if(!Yf(a))throw Error(m(405));
var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=aj;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=Wi(b,null,a,1,null!=c?c:null,e,!1,f,g);a[Ja]=b.current;sc(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,e);return new Ud(b)};Q.render=
function(a,b,c){if(!Vd(b))throw Error(m(200));return Wd(null,a,b,!1,c)};Q.unmountComponentAtNode=function(a){if(!Vd(a))throw Error(m(40));return a._reactRootContainer?(yb(function(){Wd(null,null,a,!1,function(){a._reactRootContainer=null;a[Ja]=null})}),!0):!1};Q.unstable_batchedUpdates=Tf;Q.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!Vd(c))throw Error(m(200));if(null==a||void 0===a._reactInternals)throw Error(m(38));return Wd(a,b,c,!1,d)};Q.version="18.3.1-next-f1338f8080-20240426"});
})();

;(()=>{'use strict';
const data=JSON.parse(document.getElementById('portal-data').textContent);
const lessons=data.lessons, byId=Object.fromEntries(lessons.map(l=>[l.id,l])), STAGES=[...new Set(lessons.map(l=>l.stage))], STORAGE='aula-clara-v1', NEWKEY='lince-progreso-v3', PREVIOUS_KEY='aula-clara-revision-v2';
const FOCUS=JSON.parse(document.getElementById('focus-data').textContent);
const ACADEMY=JSON.parse(document.getElementById('academy-data').textContent);
const cafeTopics = [
  {
    id:'contrato', title:'¿Qué es una API?', goal:'Pedir un café sin saber usar la máquina.',
    idea:'En una cafetería ves qué puedes pedir, qué datos debes dar y qué recibirás. Imagina ese acuerdo escrito para dos programas. Eso es una API, sigla inglesa de «interfaz de programación de aplicaciones». Una interfaz es la parte que puedes usar desde fuera.',
    example:'La app de una cafetería necesita mostrar las bebidas disponibles. El programa de la tienda ofrece la operación «consultar carta». La app la usa y dibuja los nombres en tu pantalla. Mañana la tienda puede cambiar su máquina de café y seguir ofreciendo la misma operación.',
    alternate:'Piensa en los botones de un ascensor. Puedes elegir una planta sin saber cómo trabaja el motor. Para un programa, el equivalente de cada botón es una operación con una entrada y un resultado acordados.',
    questions:[
      ['La tienda cambia la máquina de café. ¿Qué necesita conservar para que la app siga funcionando igual?',['La marca de la máquina','Las operaciones y los resultados que la app espera','El color del mostrador'],1,'La app depende del acuerdo visible entre los programas.'],
      ['Una app muestra la carta con letras enormes. ¿Qué pieza decidió el tamaño de la letra?',['La pantalla que diseña la app','La operación que entrega los nombres','El precio de la bebida'],0,'La app decide cómo presentar los datos que recibe.'],
      ['Un programa pide al teléfono que vibre sin conectarse a internet. ¿Dónde está la API?',['En la factura de internet','En un sitio web obligatorio','En la operación de vibración que ofrece el teléfono'],2,'El sistema del teléfono también ofrece operaciones a otros programas.']
    ]
  },
  {
    id:'viaje',title:'¿Quién pide y quién responde?',goal:'Seguir el viaje desde tu pantalla hasta la carta.',
    idea:'Tocas «Ver carta». Tu app hace de cliente, el programa que pide. El servidor es el programa que atiende. La petición es el mensaje que sale con tu pregunta. La respuesta es el mensaje de vuelta con el resultado.',
    example:'La app envía «dame la carta». El servidor consulta las bebidas del día y devuelve «café, té». Con esos datos la app dibuja dos filas. HTTP es el conjunto de reglas que usan muchos clientes y servidores web para intercambiar esos mensajes. HTTPS protege ese trayecto mediante cifrado.',
    alternate:'Cuando llamas a una biblioteca, quien llama hace la pregunta y quien atiende consulta su catálogo. La llamada que inicias y la contestación viajan en direcciones opuestas.',
    questions:[
      ['Una tableta en el mostrador pregunta si queda té. ¿Quién actúa como cliente?',['La tableta que pregunta','La bebida','El programa que contesta'],0,'El papel se reconoce por quién inicia esta consulta.'],
      ['La app ya envió su mensaje. ¿Qué necesita recibir para mostrar la carta actual?',['Otra copia de su pregunta','El código interno de la cafetera','La respuesta con las bebidas'],2,'La respuesta trae los datos que se van a mostrar.'],
      ['El programa de la tienda consulta a otro programa para saber el stock. En esa segunda consulta, ¿qué papel tiene la tienda?',['Siempre servidor','Cliente','El precio'],1,'Un mismo programa puede atender a uno y pedirle información a otro.']
    ]
  },
  {
    id:'direccion',title:'¿Qué es un endpoint?',goal:'Leer la dirección de un pedido por piezas.',
    idea:'Si dices «quiero mi pedido», falta saber cuál. Un recurso es algo que la tienda identifica, como el pedido 42. Una URL es una dirección completa. Su ruta indica dónde está el recurso dentro del servicio. Llamamos endpoint, o punto de acceso, a una dirección por la que puedes usar la API. En la documentación se suele identificar la operación con la acción y la ruta juntas.',
    example:'GET /pedidos/42 significa «consulta el pedido 42». GET es el método, la palabra que indica la acción. En una guía verás /pedidos/{id}: las llaves señalan el hueco en el que debes poner un identificador real. Para filtrar una colección se suelen añadir opciones después de un signo de interrogación, como /pedidos?estado=listo.',
    alternate:'Piensa en un edificio. El nombre del edificio te lleva al lugar correcto, el número de piso te lleva a una vivienda y una instrucción como «solo cartas urgentes» filtra lo que quieres recoger.',
    questions:[
      ['Una guía dice GET /pedidos/{id}. ¿Qué usarías para ver el pedido 73?',['GET /pedidos/{id}','GET /73/pedidos','GET /pedidos/73'],2,'Sustituyes el hueco del identificador por el número real.'],
      ['Quieres todos los pedidos listos. ¿Qué dirección expresa un filtro sobre la colección?',['/pedidos/42','/pedidos?estado=listo','/listo/42'],1,'La parte que sigue a ? especifica qué elementos quieres ver.'],
      ['GET /pedidos/42 y DELETE /pedidos/42 comparten dirección. ¿Qué cambia?',['La acción solicitada','El identificador','El nombre del servidor'],0,'El método permite pedir operaciones distintas sobre el mismo recurso.']
    ]
  },
  {
    id:'rest',title:'¿Qué quiere decir REST?',goal:'Elegir una acción sobre un pedido.',
    idea:'REST es un estilo para diseñar sistemas que se comunican. Su nombre en inglés habla de transferir representaciones del estado. En nuestra tienda el recurso es un pedido y la representación es la ficha con sus datos actuales. Una API web de estilo REST identifica recursos, usa acciones con significados comunes e incluye en cada petición lo necesario para entenderla.',
    example:'Si dos tabletas consultan el pedido 42, ambas pueden usar GET /pedidos/42. El servidor guarda el pedido en su registro. Para entender cada consulta recibe de nuevo la dirección y, cuando haga falta, la credencial de acceso. Esto último es lo que significa «sin estado de sesión» en REST.',
    alternate:'Imagina dos ventanillas. Puedes llevar a cualquiera un resguardo con el número de pedido y tu autorización. Nadie tiene que recordar qué dijiste en la ventanilla anterior para buscar el pedido.',
    questions:[
      ['Solo quieres leer la ficha 42. ¿Qué acción eliges?',['DELETE /pedidos/42','GET /pedidos/42','POST /pedidos'],1,'GET pide una representación del recurso.'],
      ['Quieres cambiar únicamente la cantidad del pedido. ¿Qué método admite la tienda para ese cambio parcial?',['GET','DELETE','PATCH'],2,'PATCH aplica los cambios indicados a una ficha existente.'],
      ['Cada consulta incluye su credencial. ¿Puede el servidor conservar los pedidos entre consultas?',['Sí, guardar pedidos es parte del servicio','Solo si cambia a otro estilo','Debe borrarlos tras responder'],0,'La independencia de las peticiones permite conservar el estado de los recursos.']
    ]
  },
  {
    id:'mensajes',title:'¿Cómo leo una respuesta?',goal:'Distinguir el resultado, la etiqueta y el contenido.',
    idea:'Piensa en un paquete. Por fuera lleva etiquetas y por dentro lleva el contenido. En HTTP las cabeceras son etiquetas con información sobre el mensaje. El cuerpo es su contenido. La respuesta además lleva un código de estado, un número que resume qué pasó.',
    example:'Una respuesta 200 indica que la consulta salió bien. Content-Type indica el formato del cuerpo. Si dice application/json, los datos están escritos en JSON, una forma de representar valores con texto. En {"bebida":"café","cantidad":2}, bebida y cantidad son nombres de campos. «café» es texto y 2 es un número.',
    alternate:'En una compra, el sello «aceptado» dice cómo terminó el trámite, el rótulo «lista de artículos» dice qué clase de documento es y las líneas del recibo contienen las cantidades reales.',
    questions:[
      ['La ficha incluye {"cantidad":2}. ¿Dónde está ese dato en la respuesta mostrada?',['En el método','En el nombre del servidor','En el cuerpo'],2,'El cuerpo contiene los datos concretos del pedido.'],
      ['La tienda devolvió 404 para /pedidos/90. ¿Qué comprobarías primero?',['Si ese pedido existe en esa dirección','Si el café está caliente','Si la respuesta usa letra pequeña'],0,'404 indica que el recurso solicitado no se encontró.'],
      ['Una creación devuelve 201 y una cabecera Location. ¿Qué te indica Location?',['Cuántas bebidas quedan','La dirección del recurso creado','Qué programa dibuja el menú'],1,'La tienda indica dónde consultar la nueva ficha.']
    ]
  },
  {
    id:'familias',title:'¿Qué tipos de API hay?',goal:'Comparar estilos, lugares y formas de acceso.',
    idea:'«Tipo» puede responder a preguntas distintas. Una API puede ser web por el lugar donde la usas, privada por quién tiene acceso y de estilo REST por cómo está diseñada. Las tres palabras pueden describir a la misma API. No existe una lista única y cerrada de tipos.',
    example:'La app de la tienda usa una API del teléfono para vibrar y una API web para consultar pedidos. En otras tiendas, GraphQL permite elegir los campos de la respuesta, RPC permite pedir una operación por su nombre y SOAP define una estructura formal para los mensajes. Compara las fichas de abajo para ver cómo cambia el ejemplo.',
    alternate:'Una cafetería puede ser de barrio por su ubicación, exclusiva para socios por su acceso y de autoservicio por su modo de atención. Clasificarla exige decir primero qué estás comparando.',
    questions:[
      ['Una API web de socios sigue el estilo REST. ¿Cuántas descripciones pueden ser correctas a la vez?',['Solo REST','Las tres','Solo web'],1,'Ubicación, audiencia y estilo describen dimensiones diferentes.'],
      ['Quieres que el cliente seleccione los campos id y bebida en la consulta. ¿Qué opción está diseñada para expresarlo?',['GraphQL','Una clave privada','Un código 201'],0,'GraphQL permite especificar los campos que se desean recibir.'],
      ['La documentación se parece a una lista de funciones como CambiarCantidad(pedido, cantidad). ¿A qué familia se parece?',['Una API pública por obligación','Un formato de imagen','RPC, llamadas a procedimientos remotos'],2,'El centro del diseño es una operación con nombre y argumentos.']
    ]
  },
  {
    id:'avisos',title:'¿Tengo que preguntar otra vez?',goal:'Ver cómo llega el aviso de «pedido listo».',
    idea:'Tu café tarda tres minutos. Hay varias maneras de enterarte de que ya está listo. Puedes preguntar cada cierto tiempo, dejar una dirección a la que avisen o mantener un canal abierto. Son formas de entregar novedades que pueden convivir con una API REST.',
    example:'En un webhook, o aviso a una dirección acordada, el sistema de la cafetería llama al servidor de reparto cuando ocurre el evento «pedido listo». Con una conexión abierta, en cambio, la pantalla de la barra puede recibir cambios sin iniciar otra consulta por cada novedad.',
    alternate:'Recoger un paquete puede implicar volver a preguntar en recepción, dejar tu teléfono para que te llamen o seguir escuchando por el interfono. Fíjate en quién habla primero y si el canal queda abierto.',
    questions:[
      ['Una app pregunta por el pedido cada diez segundos. ¿Qué patrón usa?',['Webhook','Consulta periódica','Aviso al repartidor'],1,'La app inicia consultas repetidas aunque nada haya cambiado.'],
      ['El servidor de reparto entrega una dirección para recibir avisos cuando haya café listo. ¿Qué encaja?',['Webhook','Una consulta única','Una foto del menú'],0,'El evento hace que la cafetería envíe un mensaje a esa dirección.'],
      ['Un chat necesita que ambos extremos envíen mensajes espontáneos por la misma conexión. ¿Qué encaja?',['Consulta periódica','SSE, envío de novedades en un sentido','WebSocket, canal de ida y vuelta'],2,'WebSocket permite mensajes en ambas direcciones sobre una conexión abierta.']
    ]
  },
  {
    id:'acceso',title:'¿Quién puede hacer qué?',goal:'Distinguir identidad y permiso antes de cambiar un pedido.',
    idea:'La carta puede estar a la vista de todos, pero editar pedidos requiere permiso. Autenticar es comprobar quién se presenta. Autorizar es decidir qué operaciones puede realizar esa identidad. Una credencial es lo que el cliente presenta como prueba.',
    example:'Un pase digital, llamado token, puede permitir solo lectura. La cabecera Authorization transporta ese pase en nuestra tienda. Aquí la cocina puede modificar pedidos y el lector solo consultarlos. Algunas API usan claves para identificar aplicaciones. OAuth 2.0 es un marco para delegar acceso limitado, como dejar a una app ver tus pedidos con tu permiso.',
    alternate:'En un concierto, identificarte en la entrada y tener acreditación para entrar al escenario son dos comprobaciones diferentes. Una entrada válida puede permitirte ver el espectáculo desde la grada.',
    questions:[
      ['La tienda exige credencial y no envías ninguna. ¿Qué código usa en ese caso?',['201','404','401'],2,'401 pide credenciales válidas para ese recurso.'],
      ['La tienda reconoce el pase de lector pero rechaza su intento de editar. ¿Qué falta?',['Identidad','Permiso para editar','Un nombre para el pedido'],1,'403 indica que la operación se ha denegado.'],
      ['Una app quiere consultar tus pedidos con tu permiso sin pedirte tu contraseña de la tienda. ¿Qué mecanismo trata esa delegación?',['OAuth 2.0','JSON','Una petición GET sin más'],0,'OAuth permite conceder acceso limitado a otra aplicación.']
    ]
  }
];

// Each choice changes one part of the picture and its plain-language explanation.
const cafeVisuals = {
  contrato: {
    label:'Toca una parte del acuerdo',
    choices:[
      ['La carta','Qué puedes pedir','Carta de hoy','☕   Café      🍵   Té','La carta enumera las opciones disponibles. En la app, ese papel lo cumple la documentación que describe las operaciones de la API.'],
      ['La comanda','Qué debes indicar','Pedido de la mesa 4','2 × café','La comanda lleva los datos que hacen falta. El programa también debe indicar la bebida y la cantidad al crear un pedido.'],
      ['El resguardo','Qué recibes','Pedido recibido','Pedido 42  ·  En preparación','El resguardo te permite volver a preguntar por ese mismo pedido. En la app, la tienda devuelve un identificador que puedes guardar.']
    ]
  },
  viaje:{
    label:'Sigue el viaje de la carta',
    choices:[
      ['Tocar','La persona elige','Tu pantalla','Ver carta','Al tocar el botón, la app prepara una consulta. La pantalla todavía no sabe qué bebidas quedan.'],
      ['Enviar','Petición que sale','App  →  Tienda','GET /carta','La app pide la carta. La flecha va desde quien pregunta hacia quien puede contestar.'],
      ['Responder','Respuesta que vuelve','App  ←  Tienda','200 · café, té','El servidor leyó la carta del día y devuelve las bebidas. 200 es su señal de éxito.'],
      ['Mostrar','La app presenta los datos','Tu pantalla','☕  Café     🍵  Té','Ahora sí, la app puede dibujar las dos opciones que llegaron en la respuesta.']
    ]
  },
  direccion:{
    label:'Toca cada pieza de la dirección',
    choices:[
      ['HTTPS','Reglas del viaje','https://','Protege el mensaje durante el trayecto.'],
      ['Servidor','A qué servicio vas','cafe.test','Es el nombre del servicio ficticio de la cafetería.'],
      ['Ruta','Qué colección buscas','/pedidos','Esta ruta identifica el conjunto de pedidos. Si añades /42, identificas uno concreto.'],
      ['Filtro','Qué parte quieres ver','?estado=listo','El signo ? inicia las opciones de consulta. Aquí estado es el nombre y listo es el valor.']
    ]
  },
  rest:{
    label:'Elige un método y observa las fichas',
    choices:[
      ['GET','Consultar','42 · café × 1','42 · café × 1','GET /pedidos/42 devuelve la ficha. Consultarla deja el pedido tal como estaba.'],
      ['POST','Crear','42 · café × 1','42 · café × 1   +   43 · té × 2','POST /pedidos con los datos del té crea una ficha en esta tienda. Repetir el envío puede crear otro pedido.'],
      ['PUT','Reemplazar','42 · café × 1','42 · té × 3','PUT /pedidos/42 envía todos los campos editables. El identificador de la ficha permanece.'],
      ['PATCH','Cambiar una parte','42 · café × 1','42 · café × 2','PATCH /pedidos/42 con {"cantidad":2} deja la bebida como estaba y cambia la cantidad.'],
      ['DELETE','Eliminar','42 · café × 1','Sin ficha 42','DELETE /pedidos/42 elimina esa ficha en la tienda de práctica. Una consulta posterior devuelve 404.']
    ]
  },
  mensajes:{
    label:'Inspecciona una respuesta',
    choices:[
      ['Estado','Resultado','200 OK','La primera línea dice que la consulta se atendió correctamente. En general, 2xx indica éxito, 3xx redirección, 4xx un problema con la petición y 5xx un problema del servidor. 1xx da información provisional.'],
      ['Cabecera','Etiqueta del contenido','Content-Type: application/json','La cabecera dice cómo interpretar el contenido. JSON es el formato elegido por esta tienda. Una API también puede devolver texto, imágenes u otros formatos.'],
      ['Cuerpo','Datos del pedido','{"id":42, "bebida":"café", "cantidad":2}','Las llaves agrupan los campos de una ficha. Cada nombre se une con dos puntos a su valor. Los textos van entre comillas dobles.']
    ]
  },
  acceso:{
    label:'Prueba quién puede cambiar la cantidad',
    choices:[
      ['Sin pase','Sin credencial','Sin pase','401 · Falta identificarse','La tienda pide un pase válido antes de atender esta operación protegida.'],
      ['Lector','Pase de lectura','Lector ✓','403 · Cambio denegado','La tienda reconoce el pase del lector. Su permiso sirve para consultar pedidos.'],
      ['Cocina','Pase de edición','Cocina ✓','200 · Cambio guardado','La cocina tiene permiso de edición y el pedido existe. La tienda devuelve la ficha actualizada.']
    ]
  }
};

const cafeFamilies = [
  ['Diseño','REST','Recursos','GET /pedidos/42','Ficha del pedido','Trabajas con recursos identificados. En la web es habitual aplicar los métodos de HTTP y devolver una representación del recurso.'],
  ['Diseño','GraphQL','Campos a medida','{ pedido(id: 42) { bebida } }','Solo el campo bebida','El cliente especifica qué campos necesita usando un lenguaje de consulta. El servidor define cuáles se pueden pedir.'],
  ['Diseño','RPC','Operaciones con nombre','CambiarCantidad(42, 2)','Resultado de la operación','RPC significa llamada a procedimiento remoto. Una función que se ejecuta en otro sistema recibe los datos que le pasas. JSON-RPC expresa estas llamadas con JSON.'],
  ['Diseño','gRPC','Contrato de servicio','Servicio Pedidos · Obtener(42)','Mensaje Pedido','Es una tecnología de la familia RPC. Normalmente describe las operaciones y los tipos de datos con Protocol Buffers, reglas que ambos programas usan para codificar y leer mensajes.'],
  ['Diseño','SOAP','Mensaje con una envoltura','Sobre → contenido → obtener pedido','Sobre con respuesta','SOAP especifica reglas de mensajería y un sobre escrito en XML, un formato con etiquetas. Puede usar HTTP para transportar los sobres.'],
  ['Dónde','Biblioteca','Dentro del programa','calcularTotal(2, 7)','14','Una biblioteca es código reutilizable. Su API indica qué funciones puedes llamar y qué valores devuelven. Puede funcionar sin red.'],
  ['Dónde','Sistema operativo','En el dispositivo','App → abrir archivo','Contenido del archivo','El sistema operativo administra el equipo. Su API permite a la app pedir acceso a archivos, cámara y otros servicios según sus permisos.'],
  ['Dónde','Navegador','En una página web','Página → guardar preferencia','Preferencia guardada','El navegador ofrece operaciones locales, como guardar un tema de color. Que una página use una API del navegador no implica que envíe una petición al servidor.'],
  ['Dónde','Web','Entre programas por red','App → servicio de la tienda','Carta del día','Un servicio expone operaciones mediante direcciones de red. REST, GraphQL y SOAP pueden utilizarse en la web.'],
  ['Quién','Pública','Desarrolladores externos','Desarrollador → registro','Acceso según las condiciones','Está disponible para una audiencia amplia. Puede exigir registro, tener un precio o imponer límites de uso.'],
  ['Quién','De socios','Organizaciones autorizadas','Empresa de reparto → tienda','Pedidos asignados','Dos organizaciones acuerdan qué datos compartir y qué operaciones puede realizar cada una.'],
  ['Quién','Interna','Equipos de una organización','Cocina → almacén','Existencias','Los equipos de la propia empresa utilizan esta API para coordinar sus sistemas.'],
  ['Agrupación','Compuesta','Varias operaciones juntas','Pantalla del día → servicio','Carta + horarios + ofertas','Una API compuesta reúne resultados de varias operaciones o servicios en una interacción. También puede ser interna y usar REST.']
];
const cafeEvents = [
  ['Consulta periódica','App → Tienda','¿Ya está? → Aún no','¿Ya está? → Listo','La app repite la consulta a intervalos. En inglés se llama polling. Elegir el intervalo influye en la espera y en el número de mensajes.'],
  ['Webhook','Tienda → Reparto','Reparto registra una dirección','Pedido listo → aviso a esa dirección','La tienda abre una nueva petición hacia la dirección acordada al ocurrir el evento. El receptor tiene que poder recibirla.'],
  ['SSE','Tienda → Pantalla','Pantalla abre una conexión','En preparación → Listo → Entregado','SSE significa eventos enviados por el servidor. El cliente abre un canal HTTP y el servidor envía novedades por ese canal mientras permanece abierto.'],
  ['WebSocket','App ↔ Tienda','Ambos abren un canal compartido','App: «sin azúcar» ↔ Tienda: «recibido»','Tras establecer la conexión, cualquiera de los dos puede enviar mensajes por ella. Sirve, por ejemplo, para un chat en directo.']
];

function cafeTabs(labels, selected, attr, group) {
  return '<div class="cf-tabs" role="group" aria-label="'+esc(group)+'">'+labels.map((label,i)=>
    '<button type="button" '+attr+'="'+i+'" aria-pressed="'+(selected===i)+'">'+esc(label)+'</button>').join('')+'</div>';
}
function cafeTile(overline, value) {
  return '<div class="cf-tile"><small>'+esc(overline)+'</small><strong>'+esc(value)+'</strong></div>';
}
function cafeBoard(title, art, caption) {
  return '<figure class="cf-board"><div class="cf-board-title">'+esc(title)+'</div><div class="cf-art">'+art+'</div><figcaption>'+esc(caption)+'</figcaption></figure>';
}
function cafeAddressDemo(){
  return '<details class="cf-notes"><summary>Prueba a cambiar solo el número del pedido</summary><p>En este ejemplo hay dos fichas. Elige un número y compara la dirección con lo que devuelve la tienda.</p><label for="cf-order-id">Número de pedido </label><select id="cf-order-id" class="academy-select"><option>42</option><option>57</option><option>99</option></select><div id="cf-order-preview" aria-live="polite"></div></details>';
}
function cafeDrawAddressDemo(id){
  const ficha={'42':'☕ Café · una unidad','57':'🍵 Té · dos unidades'}[id];
  const status=ficha?'200 · Ficha encontrada':'404 · Sin ficha';
  $('#cf-order-preview').innerHTML=cafeBoard('La acción se mantiene. El recurso cambia.',
    cafeTile('Petición','GET /pedidos/'+id)+'<b aria-hidden="true">→</b>'+cafeTile(status,ficha||'Ningún pedido tiene este número.'),
    'El número ocupa el hueco {id} de la ruta /pedidos/{id}.');
}
function cafeVisual(id, index=0, group='Diseño') {
  if(id==='familias') {
    const rows=cafeFamilies.filter(r=>r[0]===group);
    const [axis,name,tag,operation,result,note]=rows[index];
    const groups=['Diseño','Dónde','Quién','Agrupación'];
    return cafeTabs(groups,groups.indexOf(group),'data-cf-group','Clasificar las API por')+
      cafeTabs(rows.map(r=>r[1]),index,'data-cf-view','Ejemplos de la categoría')+
      cafeBoard(name+' · '+tag,cafeTile('Cómo se pide',operation)+'<b aria-hidden="true">→</b>'+cafeTile('Qué se recibe',result),note);
  }
  if(id==='avisos') {
    const [title,direction,start,event,note]=cafeEvents[index];
    return cafeTabs(cafeEvents.map(r=>r[0]),index,'data-cf-view','Patrones de comunicación')+
      cafeBoard(title+' · '+direction,cafeTile('Al principio',start)+'<b aria-hidden="true">→</b>'+cafeTile('Después',event),note);
  }
  const model=cafeVisuals[id],row=model.choices[index];
  let art='',caption=row.at(-1);
  if(id==='direccion'||id==='mensajes'){
    const pieces=model.choices.map((r,i)=>'<span class="'+(index===i?'cf-mark':'')+'">'+esc(r[2])+'</span>').join('');
    art='<div class="'+(id==='direccion'?'cf-address':'cf-message')+'">'+pieces+'</div>';
  }else if(id==='rest'||id==='acceso') {
    art=cafeTile(id==='rest'?'Antes':'Quién se presenta',row[2])+'<b aria-hidden="true">→</b>'+cafeTile(id==='rest'?'Después':'Resultado de editar',row[3]);
  }else if(id==='contrato'){
    art='<div class="cf-ticket"><small>'+esc(row[2])+'</small><strong>'+esc(row[3])+'</strong></div>';
  }else{
    art='<div class="cf-flow">'+['Tocar','Pedir','Responder','Mostrar'].map((item,i)=>'<span class="'+(index===i?'cf-mark':'')+'">'+item+'</span>').join('<b aria-hidden="true">›</b>')+'</div>'+cafeTile(row[2],row[3]);
  }
  return cafeTabs(model.choices.map(r=>r[0]),index,'data-cf-view',model.label)+cafeBoard(row[1],art,caption);
}

const cafeMenu=['café','té','limonada'];
function cafeFreshLab(){
  return {orders:[{id:42,bebida:'café',cantidad:1,estado:'listo'}],next:43,updated:0};
}
function cafeNormalizeLab(raw){
  if(!isRecord(raw)||!Array.isArray(raw.orders))return cafeFreshLab();
  const valid=raw.orders.every(o=>isRecord(o)&&Number.isSafeInteger(o.id)&&o.id>0&&
    cafeMenu.includes(o.bebida)&&Number.isInteger(o.cantidad)&&o.cantidad>=1&&o.cantidad<=9&&
    ['listo','en preparación'].includes(o.estado));
  if(!valid||new Set(raw.orders.map(o=>o.id)).size!==raw.orders.length)return cafeFreshLab();
  const orders=raw.orders.map(({id,bebida,cantidad,estado})=>({id,bebida,cantidad,estado}));
  return {orders,next:Math.max(43,...orders.map(o=>o.id+1),Number.isSafeInteger(raw.next)?raw.next:0),updated:Number(raw.updated)||0};
}
function cafeReply(status,body,headers={}){
  return {status,body,headers:body===undefined?headers:{'Content-Type':'application/json',...headers}};
}
function cafeOrderFields(raw,method){
  let obj;
  try{obj=JSON.parse(raw);}catch{return {error:'Revisa el JSON. Usa comillas dobles para los nombres y los textos.'};}
  if(!isRecord(obj)||!Object.keys(obj).length)return {error:'Envía una ficha con al menos un campo editable.'};
  if(Object.keys(obj).some(key=>!['bebida','cantidad'].includes(key)))return {error:'Solo bebida y cantidad son editables. La cocina asigna id y estado.'};
  const checkAll=method!=='PATCH';
  if((checkAll||'bebida' in obj)&&!cafeMenu.includes(obj.bebida))return {error:'Elige una bebida de la carta: café, té o limonada.'};
  if((checkAll||'cantidad' in obj)&&!(Number.isInteger(obj.cantidad)&&obj.cantidad>=1&&obj.cantidad<=9))return {error:'La cantidad debe ser un número entero entre 1 y 9.'};
  return {fields:obj};
}
function cafeRequest(lab,method,path,pass,body){
  const [route,query]=path.trim().split('?');
  if(path.split('?').length>2)return cafeReply(400,{error:'La ruta solo admite una parte de consulta.'});
  const collection=route==='/pedidos',menu=route==='/carta';
  const match=/^\/pedidos\/(\d+)$/.exec(route);
  if(!menu&&!collection&&!match)return cafeReply(404,{error:'Revisa la ruta en la carta de operaciones.'});
  const allowed=menu?['GET']:collection?['GET','POST']:['GET','PUT','PATCH','DELETE'];
  if(!allowed.includes(method))return cafeReply(405,{error:'Ese método no está disponible en esta ruta.'},{Allow:allowed.join(', ')});
  if(!menu&&pass==='ninguno')return cafeReply(401,{error:'Presenta un pase de práctica.'},{'WWW-Authenticate':'Bearer'});
  if(method!=='GET'&&pass!=='cocina')return cafeReply(403,{error:'Tu pase permite leer. Editar pedidos requiere el pase de cocina.'});
  if(query&&!(collection&&method==='GET'&&query==='estado=listo'))return cafeReply(400,{error:'En esta tienda puedes filtrar con GET /pedidos?estado=listo.'});
  if(menu)return cafeReply(200,{bebidas:cafeMenu});
  const id=match?Number(match[1]):null;
  const order=match?lab.orders.find(o=>o.id===id):null;
  if(match&&!order)return cafeReply(404,{error:'No hay un pedido con ese identificador.'});
  if(method==='GET')return cafeReply(200,collection?(query?lab.orders.filter(o=>o.estado==='listo'):lab.orders):order);
  if(method==='DELETE'){
    lab.orders=lab.orders.filter(o=>o.id!==id);
    return cafeReply(204);
  }
  const parsed=cafeOrderFields(body,method);
  if(parsed.error)return cafeReply(400,{error:parsed.error});
  if(method==='POST'){
    const created={id:lab.next++,...parsed.fields,estado:'en preparación'};
    lab.orders.push(created);
    return cafeReply(201,created,{Location:'/pedidos/'+created.id});
  }
  Object.assign(order,parsed.fields);
  return cafeReply(200,order);
}
const cafeStatuses={200:'OK',201:'Created · creado',204:'No Content · sin contenido',400:'Bad Request · datos inválidos',401:'Unauthorized · falta un pase válido',403:'Forbidden · permiso insuficiente',404:'Not Found · no encontrado',405:'Method Not Allowed · método no admitido'};
const cafeMissions=[
  'Consulta la carta con un pase vacío. Encuentra qué bebidas puedes pedir.',
  'Crea un pedido de dos tés. Busca su dirección en la cabecera Location.',
  'Consulta ese mismo pedido con el pase de lector. Comprueba que contiene dos tés.'
];
let cafeLabDraft={method:'GET',path:'/carta',pass:'ninguno',body:'{"bebida":"café","cantidad":1}'};
let cafeExchange=null;
function cafeLabOutput(){
  if(!cafeExchange)return '<p class="muted">Al enviar la primera petición verás aquí el intercambio.</p>';
  const {request,reply}=cafeExchange;
  const head=Object.entries(reply.headers).map(([k,v])=>k+': '+v).join('\n');
  const incoming=(head?head+'\n\n':'')+(reply.body===undefined?'(sin cuerpo)':JSON.stringify(reply.body,null,2));
  return '<div class="cf-wire"><div><small>App → Cafetería · Petición</small><pre>'+esc(request)+'</pre></div><div><small>Cafetería → App · Respuesta</small><strong>'+esc(reply.status+' '+cafeStatuses[reply.status])+'</strong><pre>'+esc(incoming)+'</pre></div></div>';
}
function viewCafeLab(){
  const progress=state.academy.cafe,lab=progress.lab,d=cafeLabDraft;
  const phase=progress.mission.step;
  const choices=(values,value)=>values.map(([id,label])=>'<option value="'+esc(id)+'" '+(id===value?'selected':'')+'>'+esc(label)+'</option>').join('');
  shellView('<div class="cf-page">'+cafeBack()+'<div class="kicker">Cafetería de práctica</div><h1>Atiende un pedido desde la app</h1><p class="lead">Elige qué pedir y observa los dos mensajes. Esta tienda funciona en tu navegador y guarda sus pedidos de práctica.</p>'+
    '<aside class="cf-mission"><b>'+(phase===3?'Recorrido completado':'Tu reto · '+(phase+1)+' de 3')+'</b><p>'+(phase===3?'Ya consultaste, creaste y recuperaste un pedido. Puedes seguir experimentando.':esc(cafeMissions[phase]))+'</p>'+(phase===2?'<small>El pedido creado en tu reto tiene el número '+progress.mission.id+'. Si lo editaste o eliminaste, puedes crear de nuevo dos tés y consultar la nueva ficha.</small>':'')+'</aside>'+
    '<details class="cf-notes"><summary>Carta de operaciones y pistas</summary><p>GET /carta es público. Con el pase de lector o cocina puedes consultar GET /pedidos, GET /pedidos/{id} y GET /pedidos?estado=listo. Sustituye {id} por un número de la lista.</p><p>Con el pase de cocina puedes crear con POST /pedidos. Indica bebida y cantidad en el cuerpo. PUT reemplaza ambos campos, PATCH cambia alguno y DELETE elimina el pedido, los tres sobre /pedidos/{id}. La tienda asigna el estado y el número.</p></details>'+
    '<form id="cf-request" class="cf-labform"><label>Método<select name="method">'+choices(['GET','POST','PUT','PATCH','DELETE'].map(v=>[v,v]),d.method)+'</select></label><label>Ruta<input name="path" maxlength="160" required value="'+esc(d.path)+'"></label><label>Pase de práctica<select name="pass">'+choices([['ninguno','Sin pase'],['lector','Lector'],['cocina','Cocina']],d.pass)+'</select></label><label class="cf-full">Cuerpo en JSON<textarea name="body" rows="2" maxlength="640">'+esc(d.body)+'</textarea><small>Se envía con POST, PUT y PATCH.</small></label><button class="btn" type="submit">Enviar petición →</button></form>'+
    '<section class="cf-results" aria-live="polite"><h2>Mensajes del último envío</h2>'+cafeLabOutput()+'</section><details class="cf-notes"><summary>Pedidos que existen ahora ('+lab.orders.length+')</summary><pre>'+esc(JSON.stringify(lab.orders,null,2))+'</pre></details></div>');
  const form=$('#cf-request');
  function sync(){cafeLabDraft=Object.fromEntries(new FormData(form));form.elements.body.disabled=!['POST','PUT','PATCH'].includes(form.elements.method.value);cafeLabDraft.body=form.elements.body.value;}
  sync();form.oninput=sync;
  form.onsubmit=e=>{
    e.preventDefault();sync();
    const {method,path,pass,body}=cafeLabDraft;
    const reply=cafeRequest(lab,method,path,pass,body);
    if([200,201,204].includes(reply.status)&&method!=='GET')lab.updated=Date.now();
    let step=phase,createdId=progress.mission.id;
    if(phase===0&&method==='GET'&&path.trim()==='/carta'&&pass==='ninguno'&&reply.status===200)step=1;
    if(phase===1&&reply.status===201&&reply.body.bebida==='té'&&reply.body.cantidad===2){step=2;createdId=reply.body.id;}
    if(phase===2&&reply.status===201&&reply.body.bebida==='té'&&reply.body.cantidad===2)createdId=reply.body.id;
    if(phase===2&&method==='GET'&&pass==='lector'&&reply.status===200&&reply.body.id===createdId&&reply.body.bebida==='té'&&reply.body.cantidad===2)step=3;
    progress.mission={step,id:createdId};
    const sendBody=['POST','PUT','PATCH'].includes(method);
    const request=method+' '+path+(pass==='ninguno'?'':'\nAuthorization: Bearer pase-'+pass)+(sendBody?'\nContent-Type: application/json\n\n'+body:'');
    cafeExchange={request,reply:JSON.parse(JSON.stringify(reply))};
    save();viewCafeLab();
    const results=$('.cf-results');results.tabIndex=-1;results.focus({preventScroll:true});results.scrollIntoView({block:'nearest',behavior:'instant'});
  };
}

function cafeEmpty(){
  return {last:'',updated:0,checks:{},lab:cafeFreshLab(),mission:{step:0,id:null}};
}
function cafeNormalize(raw){
  const base=cafeEmpty();
  if(!isRecord(raw))return base;
  for(const topic of cafeTopics){
    const n=raw.checks?.[topic.id];
    if(Number.isInteger(n)&&n>0&&n<=3)base.checks[topic.id]=n;
  }
  if(cafeTopics.some(t=>t.id===raw.last))base.last=raw.last;
  base.updated=Number(raw.updated)||0;
  base.lab=cafeNormalizeLab(raw.lab);
  const m=raw.mission;
  if(m&&Number.isInteger(m.step)&&m.step>=0&&m.step<=3&&(m.step<2||Number.isSafeInteger(m.id)))base.mission={step:m.step,id:m.id||null};
  return base;
}
function cafeMerge(first,second){
  const a=cafeNormalize(first),b=cafeNormalize(second);
  const result={...(b.updated>a.updated?b:a),checks:{}};
  for(const t of cafeTopics)result.checks[t.id]=Math.max(a.checks[t.id]||0,b.checks[t.id]||0);
  result.lab=b.lab.updated>a.lab.updated?b.lab:a.lab;
  result.mission=b.mission.step>a.mission.step?b.mission:a.mission;
  if(result.mission.step===2&&!result.lab.orders.some(o=>o.id===result.mission.id&&o.bebida==='té'&&o.cantidad===2))result.mission={step:1,id:null};
  return result;
}
function cafeBack(){return '<a class="cf-back" href="#/ruta/apis">← APIs en el mapa</a>';}
function cafeLink(id){return '#/apis/'+id;}
function cafeRecommended(){
  return cafeTopics.find(t=>(state.academy.cafe.checks[t.id]||0)<3)?.id||'laboratorio';
}
function cafeBanner(){
  return '<a class="cf-banner" href="#/ruta/apis"><img src="'+cafePhoto+'" alt=""><span><small>Curso visual de APIs</small><strong>¿Cómo llega tu pedido a la cocina?</strong><span>Descúbrelo en una cafetería que puedes manejar.</span></span><b aria-hidden="true">→</b></a>';
}
const cafeSources=[
  ['Qué es una API · MDN','https://developer.mozilla.org/es/docs/Glossary/API'],
  ['Peticiones, métodos y respuestas HTTP · MDN','https://developer.mozilla.org/es/docs/Web/HTTP'],
  ['REST · Roy Fielding, capítulo 5','https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm'],
  ['Consultas · GraphQL','https://graphql.org/learn/queries/'],
  ['Servicios y mensajes · gRPC','https://grpc.io/docs/what-is-grpc/introduction/'],
  ['Envolturas SOAP · W3C','https://www.w3.org/TR/soap12-part1/'],
  ['OAuth 2.0 · IETF','https://www.rfc-editor.org/rfc/rfc6749']
];
function cafeMap(){
  const progress=state.academy.cafe;
  const rows=cafeTopics.map((t,i)=>{
    const n=progress.checks[t.id]||0;
    return '<li><a href="'+cafeLink(t.id)+'"><small>'+String(i+1).padStart(2,'0')+'</small><span><b>'+esc(t.title)+'</b><span>'+esc(t.goal)+'</span></span></a><a class="cf-test-link" href="'+cafeLink('prueba-'+t.id)+'">'+(n===3?'✓ Comprobado':n?n+'/3 · Retomar prueba':'Ir a la prueba')+'</a></li>';
  }).join('');
  const resume=progress.last?'<a class="cf-back" href="'+cafeLink(progress.last)+'">Retomar mi último tema →</a>':'';
  shellView('<div class="cf-page">'+cafeBack()+'<section class="cf-hero"><div><div class="kicker">Curso visual de APIs</div><h1>Un café, por favor.</h1><p class="lead">Cuando tocas «Pedir» en una app, ¿cómo se entera la cocina? Sigue un pedido desde tu pantalla hasta el mostrador.</p><a class="btn" href="'+cafeLink(cafeRecommended())+'">'+(progress.last?'Seguir mi recorrido':'Empiezo de cero')+' →</a> '+resume+'</div><figure><img alt="Una comanda pasa de mano en mano en el mostrador, delante de la máquina de café." src="'+cafePhoto+'"><figcaption>La comanda lleva lo que la cocina necesita saber.</figcaption></figure></section>'+
    '<div class="cf-shortcuts"><a href="#/mi-api"><b>Crear mi primera API</b><span>Escribir y ejecutar mi catálogo →</span></a><a href="#/apis/direccion"><b>Ya sé qué es una API</b><span>Quiero entender los endpoints →</span></a><a href="#/apis/laboratorio"><b>Prefiero probar primero</b><span>Abrir la cafetería de práctica →</span></a></div>'+
    '<section class="cf-index"><div class="spread"><h2>Lecciones de la estación APIs</h2><small>'+cafeTopics.filter(t=>progress.checks[t.id]===3).length+'/8 temas comprobados</small></div><p>Puedes entrar en cualquier tema. Si ya lo conoces, ve directamente a sus tres preguntas.</p><ol>'+rows+'</ol></section><details class="cf-notes"><summary>Fuentes para profundizar</summary><ul>'+cafeSources.map(([name,href])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+href+'">'+esc(name)+'</a></li>').join('')+'</ul></details></div>');
}
function cafeNext(topic){
  const next=cafeTopics[cafeTopics.indexOf(topic)+1];
  return '<a class="btn outline" href="'+cafeLink(next?.id||'laboratorio')+'">'+(next?'Siguiente tema · '+esc(next.title):'Practicar en la cafetería')+' →</a>';
}
function cafeLesson(topic){
  const progress=state.academy.cafe;
  progress.last=topic.id;progress.updated=Date.now();save();
  const photo=topic.id==='contrato'?cafePhoto:topic.id==='mensajes'?cafeEnvelope:'';
  const alt=topic.id==='contrato'?'Dos personas intercambian una comanda en el mostrador de la cafetería.':'Un sobre abierto y una comanda con una taza y dos marcas.';
  const extra=topic.id==='rest'?'<details class="cf-notes"><summary>¿Qué más exige REST?</summary><p>REST separa cliente y servidor, usa una interfaz uniforme y peticiones independientes, permite capas intermedias y exige indicar si las respuestas se pueden reutilizar (caché). Los mensajes se explican a sí mismos y pueden incluir enlaces que guían el siguiente paso. Enviar código al cliente es opcional. Usar JSON y rutas sencillas por sí solo no acredita que una API cumpla todas estas condiciones.</p></details>':'';
  shellView('<article class="cf-page">'+cafeBack()+'<div class="kicker">La cafetería · '+(cafeTopics.indexOf(topic)+1)+' de 8</div><h1>'+esc(topic.title)+'</h1><p class="lead">'+esc(topic.goal)+'</p><div class="cf-lesson-intro '+(photo?'cf-with-photo':'')+'"><p>'+esc(topic.idea)+'</p>'+(photo?'<img src="'+photo+'" alt="'+esc(alt)+'">':'')+'</div>'+
    '<section class="cf-interactive" aria-label="Ilustración interactiva"><h2>'+(cafeVisuals[topic.id]?.label||(topic.id==='familias'?'Elige qué quieres comparar':'Compara las formas de recibir un aviso'))+'</h2><div id="cf-visual"></div></section><p class="cf-example">'+esc(topic.example)+'</p>'+extra+
    '<div class="btn-row"><a class="btn" href="'+cafeLink('prueba-'+topic.id)+'">Comprobar lo que entendí →</a>'+cafeNext(topic)+'</div></article>');
  let selected=0, group='Diseño';
  function draw(){
    const host=$('#cf-visual');host.innerHTML=cafeVisual(topic.id,selected,group);
    host.querySelectorAll('[data-cf-group]').forEach(b=>b.onclick=()=>{group=['Diseño','Dónde','Quién','Agrupación'][+b.dataset.cfGroup];selected=0;draw();$('#cf-visual [data-cf-group="'+b.dataset.cfGroup+'"]').focus({preventScroll:true});});
    host.querySelectorAll('[data-cf-view]').forEach(b=>b.onclick=()=>{selected=+b.dataset.cfView;draw();$('#cf-visual [data-cf-view="'+selected+'"]').focus({preventScroll:true});});
  }draw();
  if(topic.id==='direccion'){
    $('.cf-interactive').insertAdjacentHTML('beforeend',cafeAddressDemo());
    const picker=$('#cf-order-id');picker.onchange=()=>cafeDrawAddressDemo(picker.value);cafeDrawAddressDemo(picker.value);
  }
}
function cafeCheat(){
  return '<details class="cf-notes"><summary>Mi chuleta de cinco líneas y un reto para otro día</summary><ol><li>Una API acuerda qué operaciones puedo pedir y qué recibiré.</li><li>El cliente pide y el servidor responde.</li><li>El método indica la acción. La ruta identifica el destino y la consulta puede filtrar.</li><li>REST organiza recursos. JSON es una forma de escribir los datos.</li><li>El estado cuenta cómo salió la petición. Las cabeceras describen el mensaje y el cuerpo lleva el contenido.</li></ol><p>Dentro de tres días, dibuja cómo una app de reparto podría enterarse de que el pedido 42 está listo. ¿Qué cambiaría si el repartidor solo pudiera consultar la tienda?</p></details>';
}
function cafeQuiz(topic){
  const progress=state.academy.cafe;
  progress.last=topic.id;progress.updated=Date.now();save();
  const n=progress.checks[topic.id]||0;
  const intro=cafeBack()+'<div class="kicker">Comprobación · '+esc(topic.title)+'</div>';
  if(n===3){
    shellView('<div class="cf-page cf-quiz">'+intro+'<h1>Tres ejemplos resueltos</h1><p class="lead">'+esc(topic.goal)+'</p><div class="btn-row">'+cafeNext(topic)+'<a class="btn outline" href="#/apis">Elegir otro tema</a></div>'+cafeCheat()+'</div>');return;
  }
  const [prompt,choices,key,reason]=topic.questions[n];
  shellView('<div class="cf-page cf-quiz">'+intro+'<p class="cf-qcount">Pregunta '+(n+1)+' de 3</p><h1>'+esc(prompt)+'</h1><form id="cf-quiz"><fieldset><legend>Elige una respuesta</legend>'+choices.map((s,i)=>'<label><input type="radio" required name="answer" value="'+i+'"> '+esc(s)+'</label>').join('')+'</fieldset><button class="btn" type="submit">Comprobar</button></form><div id="cf-feedback" role="status"></div><a class="cf-back" href="'+cafeLink(topic.id)+'">Volver a la explicación ilustrada</a></div>');
  $('#cf-quiz').onsubmit=e=>{
    e.preventDefault();
    const form=e.currentTarget, out=$('#cf-feedback');
    if(Number(new FormData(form).get('answer'))!==key){
      out.innerHTML='<strong>Prueba con otra imagen mental</strong><p>'+esc(topic.alternate)+'</p><span>Vuelve a elegir cuando quieras.</span>';return;
    }
    progress.checks[topic.id]=n+1;progress.updated=Date.now();save();
    form.querySelectorAll('input,button').forEach(el=>el.disabled=true);
    out.innerHTML='<strong>✓ Resuelto</strong><p>'+esc(reason)+'</p><button class="btn" id="cf-next">'+(n===2?'Ver mi resultado':'Siguiente pregunta →')+'</button>';
    $('#cf-next').onclick=()=>{cafeQuiz(topic);window.scrollTo({top:0,behavior:'instant'});};$('#cf-next').focus({preventScroll:true});
  };
}
function viewCafe(id){
  if(id==='laboratorio')return viewCafeLab();
  const quiz=id?.startsWith('prueba-');
  const topic=cafeTopics.find(t=>t.id===(quiz?id.slice(7):id));
  if(!topic)return cafeMap();
  return quiz?cafeQuiz(topic):cafeLesson(topic);
}
function cafeRelatedPicture(id){
  const topicByLesson={a4:'matematicas',b3:'binario',b4:'binario',b5:'binario',c3:'algoritmos',g1:'memoria',g2:'permisos',h2:'redes',i1:'redes',i2:'paquetes',j1:'sql'};
  const topic=topicByLesson[id];
  if(!topic)return '';
  const guide=academyGuideDef(topic);
  return '<figure class="cf-focus-figure">'+academyDiagram(topic)+'<figcaption>'+esc(guide.title)+' · <a href="#/atlas/'+topic+'">Explorar la imagen</a></figcaption></figure>';
}

const cafePhoto="assets/media/4c182438179b2cc64f26.webp";
const cafeEnvelope="assets/media/90d83d473e7d675ea2b6.webp";
const JR=JSON.parse(document.getElementById("junior-data").textContent);
function lessonVocabulary(lesson){
  const terms=JR.words[lesson.id].split(' ').map(id=>ACADEMY.terms.find(t=>t.id===id));
  return '<details class="jr-vocab" open><summary>Palabras que vas a usar</summary><dl>'+terms.map(t=>'<div><dt>'+esc(t.es)+'</dt><dd>'+esc(t.definition)+'</dd></div>').join('')+'</dl></details>';
}

function drawVisual(lesson){
  return '<div class="jr-sequence">'+JR.boards[lesson.id].map(([label,value])=>'<div><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>').join('')+'</div>';
}

function logicExplorer(id){
  if(id==='b1')return '<section class="visual-plate"><h3>La edad justo en el límite</h3><p>La regla del cine permite entrar a partir de 18 años. Cambia la edad y el símbolo para ver cuándo una comparación da «sí».</p><div class="jr-fields"><label>Edad<input id="jr-age" type="number" min="0" max="120" value="18"></label><label>Comparación<select id="jr-age-op"><option value="ge">≥ · mayor o igual que</option><option value="gt">&gt; · mayor que</option><option value="eq">= · igual a</option></select></label></div><output id="jr-compare" class="jr-output" aria-live="polite"></output></section>';
  return '<section class="visual-plate"><h3>Construye una regla con dos preguntas</h3><p>A pregunta «¿tiene entrada?» y B pregunta «¿tiene invitación?». Elige una regla y cambia las respuestas. Una tabla de verdad reúne todos los casos posibles.</p><div class="jr-fields"><label>Regla<select id="jr-operator"><option value="and">Y · AND</option><option value="or">O · OR</option><option value="not">NO B · NOT B</option><option value="andnot">A Y (NO B)</option></select></label><label>A · Entrada<select id="jr-first"><option value="1">Sí</option><option value="0">No</option></select></label><label>B · Invitación<select id="jr-second"><option value="0">No</option><option value="1">Sí</option></select></label></div><div id="jr-logic-result" aria-live="polite"></div><label class="jr-check"><input type="checkbox" id="jr-symbols"> Mostrar también 1 (verdadero) y 0 (falso)</label></section>';
}

function drawLogicExplorer(){
  const host=$('#jr-logic-result');
  if(!host)return;
  const op=$('#jr-operator').value,a=$('#jr-first').value==='1',b=$('#jr-second').value==='1',symbols=$('#jr-symbols').checked;
  const calc=(x,y)=>({and:x&&y,or:x||y,not:!y,andnot:x&&!y}[op]);
  const labels={and:'Necesita las dos',or:'Basta con una o con ambas',not:'Invierte solo B',andnot:'Necesita A y que B sea falsa'};
  const word=v=>(v?'Sí':'No')+(symbols?(v?' (1)':' (0)'):'');
  host.innerHTML='<output class="jr-output">'+labels[op]+' → '+word(calc(a,b))+'</output><table class="truth"><caption>El caso que elegiste aparece marcado.</caption><thead><tr><th>A · Entrada</th><th>B · Invitación</th><th>Resultado</th></tr></thead><tbody>'+[[false,false],[false,true],[true,false],[true,true]].map(([x,y])=>'<tr class="'+(x===a&&y===b?'row-hit':'')+'"><td>'+word(x)+'</td><td>'+word(y)+'</td><td>'+(x===a&&y===b?'✓ ':'')+word(calc(x,y))+'</td></tr>').join('')+'</tbody></table>';
}

function mathExplorer(id){
  if(id==='a4')return '<div class="visual-plate"><h3>Un descuento en el recibo</h3><label>Precio original en reales <b id="lbl-p"></b><input type="range" id="rng-p" min="20" max="300" step="10" value="80"></label><br><label>Descuento en porcentaje <b id="lbl-d"></b><input type="range" id="rng-d" min="5" max="80" step="5" value="25"></label><div id="disc-out"></div></div>';
  const configs={
    a1:['¿Cuánto paga el cliente?','Cambia una entrada para ver cómo afecta al total.',['Cantidad','Precio unitario en reales'],[5,7]],
    a2:['¿Qué operación ocurre primero?','Compara a + b × c con (a + b) × c usando las mismas entradas.',['a','b','c'],[6,4,3]],
    a3:['De reales a centavos','Introduce el precio con coma o punto. Al multiplicar trabajamos con centavos enteros.',['Cantidad de cuadernos','Precio unitario en reales'],[3,'12,50']],
    a5:['Repartir en partes iguales','Cambia las tres temperaturas y observa cómo se obtiene la media.',['Medición A (°C)','Medición B (°C)','Medición C (°C)'],[18,23,21]]
  };
  const [title,note,labels,values]=configs[id];
  return '<section class="visual-plate"><h3>'+title+'</h3><p>'+note+'</p><div class="jr-fields">'+labels.map((label,i)=>'<label>'+label+'<input class="jr-math-value" type="text" inputmode="decimal" maxlength="12" value="'+esc(values[i])+'"></label>').join('')+'</div><output class="jr-output" id="jr-math-output" aria-live="polite"></output></section>';
}

function drawMathExplorer(id){
  const fields=$$('.jr-math-value'),out=$('#jr-math-output');
  if(!out)return;
  const inputs=fields.map(f=>f.value.trim()),nums=inputs.map(parseFocusNumber);
  if(nums.some(n=>!Number.isFinite(n)||Math.abs(n)>1e6)){out.textContent='Escribe un número válido de hasta un millón en cada casilla.';return;}
  const [a,b,c]=nums;
  const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:3});
  if(id==='a2'){out.textContent=a+' + '+b+' × '+c+' = '+fmt(a+b*c)+'  |  ('+a+' + '+b+') × '+c+' = '+fmt((a+b)*c);return;}
  if(id==='a5'){const sum=a+b+c;out.textContent='Suma '+fmt(sum)+' °C. Al dividir entre 3, promedio ≈ '+fmt(sum/3)+' °C.';return;}
  if(!Number.isInteger(a)||a<1||b<0||!/^\d+(?:[.,]\d{1,2})?$/.test(inputs[1])){out.textContent='La cantidad debe ser un entero positivo y el precio debe tener de cero a dos decimales.';return;}
  const cents=Math.round(b*100),total=a*cents;
  out.textContent=id==='a3'?a+' × '+cents+' centavos = '+total+' centavos → R$ '+(total/100).toFixed(2).replace('.',','):a+' unidades × R$ '+fmt(b)+' por unidad → R$ '+(total/100).toFixed(2).replace('.',',');
}

function bindJuniorExplorer(id){
  const age=$('#jr-age'),op=$('#jr-age-op');
  if(age){
    const draw=()=>{
      const n=age.valueAsNumber;
      if(!Number.isInteger(n)||n<0||n>120){$('#jr-compare').textContent='Elige una edad entera entre 0 y 120.';return;}
      const [symbol,passed]={ge:['≥',n>=18],gt:['>',n>18],eq:['=',n===18]}[op.value];
      $('#jr-compare').textContent=n+' '+symbol+' 18 → '+(passed?'Sí, se cumple.':'No se cumple.');
    };age.oninput=draw;op.onchange=draw;draw();
  }
  if($('#jr-operator')){for(const s of ['#jr-operator','#jr-first','#jr-second','#jr-symbols'])$(s).onchange=drawLogicExplorer;drawLogicExplorer();}
  if($('#jr-math-output')){$$('.jr-math-value').forEach(f=>f.oninput=()=>drawMathExplorer(id));drawMathExplorer(id);}
  bindNetworkChoice(id);
}

function makeExtraProblem(id){
  const rand=(lo,hi)=>Math.floor(Math.random()*(hi-lo+1))+lo;
  const n=rand(2,8),m=rand(2,5),k=rand(1,4);
  const numeric=(q,ans,expl)=>({q,ans,expl});
  const variant=(q,ans,expl)=>({q,ans,expl,text:true});
  const cases={
    a1:()=>numeric('Cada marcador cuesta R$ '+m+'. ¿Cuánto cuestan '+n+'?',n*m,'Multiplica las unidades por el precio de cada una.'),
    a2:()=>numeric('¿Cuánto vale '+n+' + '+m+' × '+k+'?',n+m*k,'Primero se resuelve la multiplicación.'),
    a3:()=>numeric('Compras '+n+' cuadernos de R$ '+m+',25. ¿Total en reales?',n*(m+.25),'Trabaja con '+(m*100+25)+' centavos por cuaderno y vuelve a reales.'),
    a4:()=>numeric('Con un descuento del 20 % sobre R$ '+n*10+', ¿cuánto pagas?',n*8,'Pagas el 80 % del precio inicial.'),
    a5:()=>numeric('Promedio de '+n+', '+(n+3)+' y '+(n+6)+' grados:',n+3,'Suma las tres temperaturas y divide entre 3.'),
    a6:()=>numeric('¿Qué valor tiene 2 elevado a '+m+'?',2**m,'Multiplica '+m+' factores iguales a 2.'),
    a7:()=>numeric('En el número '+(n*100+m*10+k)+', ¿cuánto aporta el dígito de las decenas?',m*10,'La cifra de las decenas aporta su valor multiplicado por 10.'),
    b1:()=>numeric('El mínimo es '+n+' y se acepta la igualdad. Si el valor es '+n+', ¿se acepta? Escribe 1 para sí o 0 para no.',1,'El signo ≥ incluye el valor exacto.'),
    b2:()=>{const a=n%2,b=m%2,isAnd=k%2;return numeric('A es '+(a?'verdadera':'falsa')+' y B es '+(b?'verdadera':'falsa')+'. ¿A '+(isAnd?'Y':'O')+' B? 1 indica sí y 0 indica no.',isAnd?a&&b:a||b,isAnd?'Y exige que se cumplan ambas condiciones.':'O inclusivo se cumple con una o con ambas.');},
    b3:()=>numeric('¿Qué valor decimal representa '+(n+m).toString(2).padStart(4,'0')+' en binario?',n+m,'Suma los pesos activos de las columnas 8, 4, 2 y 1.'),
    b4:()=>variant('Escribe '+(n+k)+' en binario usando exactamente cuatro posiciones.',(n+k).toString(2).padStart(4,'0'),'Elige pesos entre 8, 4, 2 y 1 que sumen el objetivo. Conserva las cuatro posiciones.'),
    b5:()=>numeric('¿Cuánto vale la columna situada '+k+' lugares a la izquierda de la unidad binaria?',2**k,'Comienza en 1 y duplica el peso por cada posición a la izquierda.'),
    c1:()=>numeric('Un procedimiento multiplica precio por cantidad y luego suma R$ 2 de envío. Con precio '+m+' y cantidad '+n+', ¿qué devuelve?',n*m+2,'Sigue los pasos en orden y añade el envío una sola vez.'),
    c2:()=>numeric('saldo recibe '+n+'. Después saldo recibe saldo + '+k+'. ¿Qué valor queda?',n+k,'El nuevo valor reemplaza al anterior.'),
    c3:()=>variant('Si nota >= 6 muestra pasa, de lo contrario repasa. Con nota '+n+', ¿qué palabra muestra?',n>=6?'pasa':'repasa','Compara la nota con el límite antes de elegir una sola rama.'),
    c4:()=>numeric('Un contador empieza en 0, avanza de uno en uno y se repite mientras sea menor que '+n+'. ¿Cuántas vueltas da?',n,'La última vuelta utiliza el contador '+(n-1)+'.'),
    d1:()=>numeric('En C, int x = '+n+'; printf("%d", x); ¿qué entero aparece?',n,'%d escribe el valor entero que se pasa a printf.'),
    d2:()=>numeric('En C, ambos operandos son enteros. ¿Cuánto vale '+(2*n+1)+' / 2?',n,'La división entre enteros trunca hacia cero.'),
    d3:()=>numeric('En C, x vale '+n+'. ¿Cuál es el valor de x == '+(k%2?n:n+1)+'? Usa 1 para verdadero y 0 para falso.',k%2,'== compara sin modificar x.'),
    d4:()=>numeric('int a[3] = {'+n+', '+m+', '+k+'}; ¿qué valor contiene a[1]?',m,'El índice 0 es el primero y el 1 es el segundo.'),
    e1:()=>numeric('En Python, int("'+n+'") + '+k+' produce ¿qué número?',n+k,'int convierte el texto numérico antes de sumar.'),
    e2:()=>numeric('En Python, ¿cuántos valores tiene range(2, '+(n+2)+')?',n,'El límite superior queda fuera del recorrido.'),
    e3:()=>numeric('p = {"precio": '+m+', "stock": '+n+'}. ¿Qué devuelve p["stock"]?',n,'La clave stock selecciona su valor asociado.'),
    g1:()=>variant('Escribes una nota sin guardar en un editor sin autoguardado. ¿Dónde está el cambio activo, RAM o SSD?','RAM','El editor trabaja sobre la memoria activa hasta escribir en almacenamiento.'),
    g2:()=>{const shape=[['r--',4],['rw-',6],['r-x',5],['rwx',7]][k-1];return numeric('¿Qué valor corresponde a '+shape[0]+' para el propietario?',shape[1],'Suma lectura (4), escritura (2) y ejecución (1) solo si están presentes.');},
    h1:()=>numeric('Con un prefijo IPv4 /'+(24+k)+', ¿cuántos bits quedan para el host?',8-k,'Resta el prefijo de los 32 bits de una dirección IPv4.'),
    h2:()=>variant('Una app necesita un flujo de bytes ordenado y con retransmisión. ¿TCP o UDP?','TCP','TCP ordena el flujo y retransmite si faltan datos, mientras la conexión pueda mantenerse.'),
    i1:()=>variant(k%2?'¿Qué servicio traduce un nombre a una dirección IP?':'¿Qué servicio entrega automáticamente la configuración IP?',k%2?'DNS':'DHCP','DNS resuelve nombres. DHCP ofrece la configuración de red.'),
    i2:()=>numeric('La captura indica tcp.len = '+n+' bytes. ¿Cuántos bytes de datos lleva ese segmento TCP?',n,'Lee el campo de datos TCP. La longitud de la trama incluye también las cabeceras.'),
    j1:()=>numeric('La tabla contiene edades '+n+', '+(n+1)+' y '+(n+2)+'. ¿Cuántas filas selecciona WHERE edad >= '+(n+1)+'?',2,'Cuenta las filas que alcanzan o superan el umbral.'),
    j2:()=>variant('¿Qué dirección de bucle local usa la práctica para que el servidor escuche solo en este equipo?','127.0.0.1','La dirección de bucle local dirige los mensajes al propio equipo.')
  };
  return cases[id]();
}

function networkChoice(id){
  const rows=id==='i1'?[
    ['Configurar el equipo','Equipo → Servidor DHCP','Solicita una configuración. Puede recibir dirección IP, puerta de enlace y servidor DNS.'],
    ['Resolver un nombre','Equipo → Servidor DNS','Pregunta por tienda.test y recibe una dirección de ejemplo, 192.0.2.80.'],
    ['Conectar al destino','Equipo → Servicio web','Con la dirección del destino y el puerto, la app puede iniciar su conexión.']
  ]:[
    ['TCP','Cliente ↔ Servidor','Primero acuerdan una conexión. TCP ordena los bytes y retransmite cuando faltan. Si la conexión se pierde, la aplicación puede recibir un error.'],
    ['UDP','Cliente → Servidor','Envía un datagrama, es decir, un mensaje independiente. UDP no incorpora confirmación ni reordenamiento. La aplicación decide si los necesita.']
  ];
  return '<section class="visual-plate"><h3>'+(id==='i1'?'Desde una red nueva hasta la tienda':'¿Cómo viajan los datos?')+'</h3><div class="jr-chips">'+rows.map(([label],i)=>'<button class="chip" data-network-choice="'+i+'" aria-pressed="'+(i===0)+'">'+esc(label)+'</button>').join('')+'</div>'+rows.map(([label,direction,note],i)=>'<div class="jr-network-card" data-network-panel="'+i+'" '+(i?'hidden':'')+'><strong>'+esc(direction)+'</strong><p>'+esc(note)+'</p></div>').join('')+'</section>';
}
function bindNetworkChoice(id){
  if(!['i1','h2'].includes(id))return;
  $$('[data-network-choice]').forEach(button=>button.onclick=()=>{
    $$('[data-network-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    $$('[data-network-panel]').forEach(p=>p.hidden=p.dataset.networkPanel!==button.dataset.networkChoice);
  });
}

function jrLessonResources(lesson){
  const guideFor={a4:'matematicas',b3:'binario',b4:'binario',b5:'binario',b1:'pruebas',c3:'algoritmos',g1:'memoria',g2:'permisos',h2:'redes',i1:'redes',i2:'paquetes',j1:'sql'};
  const guide=academyGuideDef(guideFor[lesson.id]);
  const related={
    a1:['caja'],a2:['caja'],a3:['caja'],a4:['caja'],b1:['logica'],b2:['logica'],
    b3:['binario'],b4:['binario'],b5:['binario'],c3:['logica'],c4:['bucle'],d4:['bucle'],e2:['bucle'],g2:['primera-terminal','permisos','respaldo'],
    h1:['dns'],h2:['servicio'],i1:['dns'],i2:['captura'],j1:['sql'],j2:['servicio']
  };
  const rooms=(related[lesson.id]||[]).map(academyRoomDef);
  if(!guide&&!rooms.length)return '';
  return '<details class="academy-related"><summary>Recursos para esta clase</summary><div class="btn-row">'+
    (guide?'<a href="#/atlas/'+guide.id+'" class="btn outline smallbtn">'+esc(guide.title)+'</a>':'')+
    rooms.map(r=>'<a class="btn outline smallbtn" href="#/sala/'+r.id+'">'+esc(r.title)+'</a>').join('')+'</div></details>';
}

// Each trace owns its code, memory and output. A step points into that exact language.
function jrTrace(code,frames){
  return {code:code.split('\n'),frames};
}
function jrTraces(id){
  const select=(code,frames)=>jrTrace(code,frames);
  if(id==='c1'){
    const f=[[0,'precio = 90'],[1,'porcentaje = 10'],[2,'rebaja = 9'],[3,'pago = 81'],[4,'pago = 81','81']];
    return {pasos:select('Tomar el precio: 90\nTomar el porcentaje: 10\nMultiplicar el precio por 10 y dividir entre 100\nRestar la rebaja al precio\nMostrar el pago',f),c:select('int precio = 90;\nint porcentaje = 10;\nint rebaja = precio * porcentaje / 100;\nint pago = precio - rebaja;\nprintf("%d", pago);',f),py:select('precio = 90\nporcentaje = 10\nrebaja = precio * porcentaje // 100\npago = precio - rebaja\nprint(pago)',f)};
  }
  if(id==='c2'){
    const f=[[0,'x = 3'],[1,'x = 5'],[2,'x = 20'],[3,'x = 20','20']];
    return {pasos:select('Guardar 3 en x\nSumar 2 al valor de x y guardarlo ahí\nMultiplicar el nuevo x por 4 y guardarlo\nMostrar x',f),c:select('int x = 3;\nx = x + 2;\nx = x * 4;\nprintf("%d", x);',f),py:select('x = 3\nx = x + 2\nx = x * 4\nprint(x)',f)};
  }
  if(id==='c3'){
    const f=[[0,'nota = 6'],[1,'6 ≥ 6 → sí'],[2,'La rama alternativa se omite','Aprobado']];
    return {pasos:select('Leer la nota 6\nPreguntar si es mayor o igual que 6\nSi se cumple, mostrar Aprobado\nEn otro caso, mostrar Reprobado',f),c:select('int nota = 6;\nif (nota >= 6)\n    puts("Aprobado");\nelse puts("Reprobado");',f),py:select('nota = 6\nif nota >= 6:\n    print("Aprobado")\nelse: print("Reprobado")',f)};
  }
  if(id==='c4'){
    const f=[[0,'suma = 0'],[1,'i = 0'],[2,'suma = 0'],[1,'i = 1'],[2,'suma = 1'],[1,'i = 2'],[2,'suma = 3'],[3,'Se completaron tres vueltas','3']];
    return {pasos:select('Guardar 0 en suma\nTomar por turno 0, 1 y 2\n    Añadir el valor a suma\nMostrar suma',f),c:select('int suma = 0;\nfor (int i = 0; i < 3; i++)\n    suma += i;\nprintf("%d", suma);',f),py:select('suma = 0\nfor i in range(3):\n    suma += i\nprint(suma)',f)};
  }
  if(id==='d1')return {c:select('#include <stdio.h>\nint main(void) {\n    printf("Resultado: %d", 5);\n    return 0;\n}',[[1,'Comienza main'],[2,'Se formatea el entero 5','Resultado: 5'],[3,'El programa termina con éxito','Resultado: 5']]),py:select('valor = 5\nprint("Resultado:", valor)',[[0,'valor = 5'],[1,'Se muestra el valor','Resultado: 5']])};
  if(id==='d2'){
    const f=[[0,'suma = 15'],[1,'entera = 7'],[2,'media = 7.5'],[3,'Se muestran los dos resultados','7 7.5']];
    return {c:select('int suma = 7 + 8;\nint entera = suma / 2;\ndouble media = suma / 2.0;\nprintf("%d %.1f", entera, media);',f),py:select('suma = 7 + 8\nentera = suma // 2\nmedia = suma / 2.0\nprint(entera, media)',f)};
  }
  if(id==='d3')return {c:select('int x = 5;\nif (x = 0)\n    puts("A");\nelse\n    puts("B");',[[0,'x = 5'],[1,'La asignación cambia x a 0. La condición resulta falsa.'],[4,'x = 0','B']]),py:select('x = 5\nx = 0\nif x:\n    print("A")\nelse:\n    print("B")',[[0,'x = 5'],[1,'La asignación se escribe en su propia línea'],[2,'x vale 0 y se interpreta como falso'],[5,'x = 0','B']])};
  if(id==='d4'){
    const f=[[0,'a = [10, 20, 30]'],[1,'total = 0'],[2,'i = 0'],[3,'total = 10'],[2,'i = 1'],[3,'total = 30'],[2,'i = 2'],[3,'total = 60'],[4,'Fin del recorrido','60']];
    return {c:select('int a[] = {10, 20, 30};\nint total = 0;\nfor (int i = 0; i < 3; i++)\n    total += a[i];\nprintf("%d", total);',f),py:select('a = [10, 20, 30]\ntotal = 0\nfor i in range(3):\n    total += a[i]\nprint(total)',f)};
  }
  if(id==='e1')return {py:select('entrada = "3"\ncantidad = int(entrada)\nprecio = 12.5\nprint(precio * cantidad)',[[0,'entrada contiene texto'],[1,'cantidad = 3, un entero'],[2,'precio = 12.5'],[3,'12.5 × 3','37.5']]),c:select('char entrada[] = "3";\nint cantidad = atoi(entrada);\ndouble precio = 12.5;\nprintf("%.1f", precio * cantidad);',[[0,'entrada contiene texto'],[1,'atoi convierte este texto conocido en el entero 3'],[2,'precio = 12.5'],[3,'12.5 × 3','37.5']])};
  if(id==='e2'){
    const f=[[0,'i = 1'],[1,'doble = 2'],[2,'Se muestra el primero','2'],[0,'i = 2','2'],[1,'doble = 4','2'],[2,'Se muestra el segundo','2\n4'],[0,'i = 3','2\n4'],[1,'doble = 6','2\n4'],[2,'Se muestra el tercero','2\n4\n6']];
    return {py:select('for i in range(1, 4):\n    doble = i * 2\n    print(doble)',f),c:select('for (int i = 1; i < 4; i++) {\n    int doble = i * 2;\n    printf("%d\\n", doble);\n}',f)};
  }
  return {py:select('notas = [6, 8, 10]\nmedia = sum(notas) / len(notas)\nalumno = {"nombre": "Ana", "prom": media}\nprint(alumno["nombre"], alumno["prom"])',[[0,'La lista tiene tres notas'],[1,'media = 24 / 3 = 8.0'],[2,'Las claves nombre y prom apuntan a sus valores'],[3,'Se consultan las dos claves','Ana 8.0']]),c:select('int notas[] = {6, 8, 10};\ndouble media = (notas[0] + notas[1] + notas[2]) / 3.0;\nstruct Ficha { char nombre[8]; double prom; };\nstruct Ficha alumno = {"Ana", media};\nprintf("%s %.1f", alumno.nombre, alumno.prom);',[[0,'Tres enteros en un arreglo'],[1,'media = 8.0'],[2,'Se define un tipo con dos campos fijos'],[3,'alumno guarda Ana y 8.0'],[4,'Se leen los campos de la estructura','Ana 8.0']])};
}
function codeDebuggerExplorer(id){
  const variants=jrTraces(id),lang=Object.hasOwn(variants,simLang)?simLang:Object.keys(variants)[0],trace=variants[lang];
  const names={pasos:'En palabras',py:'Python',c:'C'};
  const [line,mem,out]=trace.frames[Math.min(simStep,trace.frames.length-1)];
  return '<section class="visual-plate"><h3>Sigue la ejecución</h3><p>La línea marcada acaba de ejecutarse. Avanza un paso y observa la memoria y lo que se imprime.'+(lang==='c'?' Los fragmentos de C se muestran dentro de su contexto de clase.':'')+'</p><div class="jr-chips">'+Object.keys(variants).map(key=>'<button class="chip" aria-pressed="'+(key===lang)+'" data-simlang="'+key+'">'+names[key]+'</button>').join('')+'</div><div class="sim-grid"><div class="sim-code">'+trace.code.map((s,i)=>'<div class="sim-line '+(i===line?'active':'')+'"><span class="ln">'+(i+1)+'</span><span>'+esc(s)+'</span></div>').join('')+'</div><div class="sim-mem"><strong>Qué acaba de pasar</strong><p>'+esc(mem)+'</p><strong>Salida acumulada</strong><pre class="sim-console">'+esc(out||'(todavía vacía)')+'</pre></div></div><div class="btn-row"><button class="btn smallbtn" id="sim-next" '+(simStep>=trace.frames.length-1?'disabled':'')+'>Ejecutar siguiente paso →</button><button class="btn outline smallbtn" id="sim-reset">Volver al primer paso</button><small>Paso '+(Math.min(simStep,trace.frames.length-1)+1)+' de '+trace.frames.length+'</small></div></section>';
}

const jrUnit=id=>JR.units.find(u=>u.id===id);
const jrTopicForLesson=id=>JR.units.find(u=>u.lessons.includes(id));
const jrRoomOwner=id=>JR.units.find(u=>u.rooms.includes(id));
const jrClinic=id=>JR.clinics.find(c=>c.id===id);
const jrMainLine=['fundamentos','logica','algoritmos','python','datos','sistemas','redes','apis','oficio'];
const jrBranches=['representacion','c'];

function jrEmpty(){
  return {campus:emptyCampus(),field:{},certificate:null,projectMilestone:false,simulations:{},productMission:emptyProductMission(),experiments:{},cases:{},learn:{},reflections:{},project:{code:JR.project.start,step:0,updated:0,report:null,alternates:[]}};
}
function jrEditorCode(value){
  return typeof value==='string'&&value.length<=32000?value.replace(/\r\n?/g,'\n'):null;
}
function jrReport(raw){
  if(!isRecord(raw)||raw.proyecto!=='catalogo-aula-v1'||jrEditorCode(raw.codigo)===null||!isRecord(raw.casos))return null;
  if(!JR.tests.every(t=>typeof raw.casos[t[0]]==='boolean'))return null;
  return {proyecto:raw.proyecto,codigo:jrEditorCode(raw.codigo).trim(),casos:Object.fromEntries(JR.tests.map(([id])=>[id,raw.casos[id]]))};
}
function jrNormalize(raw){
  const out=jrEmpty();
  if(!isRecord(raw))return out;
  for(const step of [1,2,3,4]){
    const at=raw.field?.[step];
    if(Number.isSafeInteger(at)&&at>0)out.field[step]=at;
  }
  out.projectMilestone=raw.projectMilestone===true;
  out.productMission=normalizeProductMission(raw.productMission);
  out.campus=normalizeCampus(raw.campus);
  const cert=raw.certificate;
  if([1,2].includes(cert?.version)&&typeof cert.name==='string'&&cert.name.trim()&&cert.name.length<=80&&Number.isSafeInteger(cert.at)&&cert.at>0&&cert.at<=8640000000000000)out.certificate={name:cert.name.trim(),at:cert.at,version:cert.version};
  for(const id of Object.keys(simulations)){
    const at=raw.simulations?.[id];
    if(Number.isSafeInteger(at)&&at>0)out.simulations[id]=at;
  }
  for(const lab of deskLabs){
    const at=raw.experiments?.[lab.id];if(Number.isSafeInteger(at)&&at>0)out.experiments[lab.id]=at;
  }
  for(const u of JR.units){
    const old=raw.cases?.[u.id];
    if(isRecord(old))out.cases[u.id]={checked:old.checked===true,completed:Number(old.completed)||0,updated:Number(old.updated)||0,
      draft:isRecord(old.draft)?Object.fromEntries(Object.entries(old.draft).filter(([k,v])=>/^[a-z]{1,12}$/.test(k)&&typeof v==='string').map(([k,v])=>[k,v.slice(0,1800)])):{}};
  }
  for(const c of JR.clinics){const old=raw.learn?.[c.id];if(isRecord(old))out.learn[c.id]={completed:Number(old.completed)||0,draft:String(old.draft||'').slice(0,300),updated:Number(old.updated)||0};}
  for(const id of Object.keys(JR.words))if(typeof raw.reflections?.[id]==='string')out.reflections[id]=raw.reflections[id];
  const p=raw.project;
  if(isRecord(p))out.project={code:jrEditorCode(p.code)??JR.project.start,step:Math.max(0,Math.min(4,Number.isInteger(p.step)?p.step:0)),
    updated:Number(p.updated)||0,report:jrReport(p.report),alternates:Array.isArray(p.alternates)?[...new Set(p.alternates.map(jrEditorCode).filter(code=>code!==null))]:[]};
  return out;
}
function jrMerge(x,y){
  const a=jrNormalize(x),b=jrNormalize(y),out=jrEmpty();
  out.field={...a.field,...b.field};
  out.certificate=a.certificate||b.certificate;
  out.projectMilestone=a.projectMilestone||b.projectMilestone;
  out.simulations={...a.simulations,...b.simulations};
  out.productMission=mergeProductMission(a.productMission,b.productMission);
  out.campus=mergeCampus(a.campus,b.campus);
  for(const lab of deskLabs){
    const at=Math.max(a.experiments[lab.id]||0,b.experiments[lab.id]||0);if(at)out.experiments[lab.id]=at;
  }
  for(const key of ['cases','learn']){
    for(const id of new Set([...Object.keys(a[key]),...Object.keys(b[key])])){
      const left=a[key][id],right=b[key][id];
      if(!left||!right){out[key][id]=left||right;continue;}
      const newer=right.updated>left.updated?right:left;
      out[key][id]={...newer,completed:Math.max(left.completed,right.completed)};
    }
  }
  for(const id of new Set([...Object.keys(a.reflections),...Object.keys(b.reflections)])){
    const left=a.reflections[id]||'',right=b.reflections[id]||'';
    out.reflections[id]=!left?right:!right||left.includes(right)?left:left+'\n\n'+right;
  }
  const newer=b.project.updated>a.project.updated?b.project:a.project,older=newer===b.project?a.project:b.project;
  const alternate=new Set([...older.alternates,...newer.alternates]);
  if(older.code!==JR.project.start)alternate.add(older.code);
  alternate.delete(newer.code);
  const report=newer.report||(older.report?.codigo===newer.code.trim()?older.report:null);
  out.project={...newer,report,alternates:[...alternate]};
  return out;
}
function jrTestCount(){
  const p=state.academy.junior.project;
  return p.report&&p.report.codigo===p.code.trim()?Object.values(p.report.casos).filter(Boolean).length:0;
}
function jrLessons(unit){
  const original=unit.lessons.map(id=>({title:byId[id].title,url:lessonUrl(id),detail:byId[id].why,done:!!state.complete[id]}));
  const clinics=JR.clinics.filter(c=>c.group===unit.id).map(c=>({title:c.title,url:'#/taller/'+c.id,detail:c.question,done:!!state.academy.junior.learn[c.id]?.completed}));
  const api=unit.id==='apis'?cafeTopics.map(t=>({title:t.title,url:cafeLink(t.id),detail:t.goal,done:state.academy.cafe.checks[t.id]===3})):[];
  return unit.id==='redes'?[...clinics,...original]:[...original,...api,...clinics];
}
function jrActivities(unit){
  const rows=unit.rooms.map(id=>{const room=academyRoomDef(id),n=academyRoomSolved(id);return {title:room.title,url:'#/sala/'+id,detail:room.scenario,done:n===room.steps.length,meta:n+'/'+room.steps.length+' tareas'};});
  if(unit.id==='apis')rows.push({title:'Atiende pedidos en la cafetería',url:cafeLink('laboratorio'),detail:'Envía peticiones y recupera el pedido que acabas de crear.',done:state.academy.cafe.mission.step===3,meta:state.academy.cafe.mission.step+'/3 tareas'});
  rows.push({title:jrCases[unit.id].title,url:'#/desafio/'+unit.id,detail:jrCases[unit.id].evidence,done:!!state.academy.junior.cases[unit.id]?.completed,meta:'Desafío independiente'});
  if(unit.id==='apis')rows.push({title:'Construye tu primera API',url:'#/mi-api',detail:'Escribe las rutas, guarda productos en SQLite y ejecuta las pruebas en tu equipo.',done:jrTestCount()===JR.tests.length,meta:'Proyecto · '+jrTestCount()+'/'+JR.tests.length+' pruebas'});
  return rows;
}
function jrProgress(unit){
  const all=[...jrLessons(unit),...jrActivities(unit)];
  return {done:all.filter(v=>v.done).length,total:all.length};
}
function jrCrumb(unit,section){
  return '<nav class="jr-crumb" aria-label="Ubicación"><a href="#/ruta">Mapa</a><span aria-hidden="true">/</span><a href="#/ruta/'+unit.id+'">'+esc(unit.short)+'</a><span aria-hidden="true">/</span><span>'+esc(section)+'</span></nav>';
}
function jrStation(unit,selected){
  const {done,total}=jrProgress(unit);
  return '<a class="jr-station '+(selected?'jr-selected':'')+'" '+(selected?'aria-current="true"':'')+' href="#/ruta/'+unit.id+'" data-station="'+unit.id+'"><i aria-hidden="true">'+(done===total?'✓':'')+'</i><span>'+esc(unit.short)+'</span><small>'+done+'/'+total+'</small></a>';
}
function jrItems(rows){
  if(!rows.length)return '';
  return '<ul class="jr-items">'+rows.map(v=>'<li><a href="'+v.url+'"><span class="jr-item-mark '+(v.done?'jr-done':'')+'" aria-hidden="true">'+(v.done?'✓':'→')+'</span><span><strong>'+esc(v.title)+'</strong><small>'+esc(v.meta||v.detail)+'</small></span>'+(v.done?'<small>Completado</small>':'')+'</a></li>').join('')+'</ul>';
}
function jrMatch(value,needle){
  return academyFold(value).includes(academyFold(needle.trim()));
}
function jrSearchResults(needle){
  const rows=[];
  for(const id of campusCaseIds){
    const c=campusCases[id];
    if(jrMatch([c.title,c.unit,c.know,c.learn,c.use].join(' '),needle))rows.push({title:c.title,url:'#/caso/'+id,detail:c.intro,meta:'Caso guiado · '+c.unit,done:!!campusState().cases[id]?.done});
  }
  for(const id of campusMediaIds){
    const f=campusFilms[id]||campusExternal[id];
    if(jrMatch([f.title,f.topic,f.look].join(' '),needle))rows.push({title:f.title,url:'#/video/'+id,detail:f.look,meta:'Video · '+f.language,done:false});
  }
  for(const u of JR.units){
    const topicMatch=jrMatch(u.title+' '+u.short,needle);
    if(topicMatch)rows.push({title:u.title,url:'#/ruta/'+u.id,meta:'Tema del mapa',done:false});
    for(const v of [...jrLessons(u),...jrActivities(u)]){
      const topic=cafeTopics.find(t=>v.url===cafeLink(t.id));
      const keywords=topic?[topic.idea,topic.example,topic.id].join(' '):'';
      if(jrMatch([v.title,v.detail,v.meta,keywords].join(' '),needle))rows.push({...v,meta:u.short+' · '+(v.meta||'Clase')});
    }
  }
  return rows.length?'<h2>Resultados para «'+esc(needle)+'»</h2>'+jrItems(rows):'<p class="empty">Sin coincidencias. Prueba «endpoints», «Python», «stock» o «Git».</p>';
}
let jrMapTab='recorrido',jrCurrentUnit='';
function jrLearningPlan(unit){
  const lessons=jrLessons(unit), labs=unit.rooms.map(id=>{
    const room=academyRoomDef(id),completed=academyRoomSolved(id);
    return {title:room.title,url:'#/sala/'+id,detail:room.scenario,done:completed===room.steps.length,kind:'Sala práctica'};
  });
  if(unit.id==='apis'){
    const cafe=jrActivities(unit).find(item=>item.url===cafeLink('laboratorio'));
    if(cafe)labs.push({...cafe,kind:'Sala práctica'});
  }
  const sequence=[];
  lessons.forEach((item,index)=>{
    const id=item.url.startsWith('#/leccion/')?item.url.split('/').pop():null;
    const quick=id&&state.focus.completed[id];
    sequence.push({...item,kind:'Clase',intro:id?focusUrl(id):item.url,
      status:item.done?'Clase completa':quick?'Inicio guiado terminado · sigue con la clase completa':'Pendiente'});
    if(id&&quick&&!item.done)sequence[sequence.length-1].intro=item.url;
    const labIndex=lessons.length?Math.floor((index+1)*labs.length/lessons.length):0;
    const before=lessons.length?Math.floor(index*labs.length/lessons.length):0;
    for(let i=before;i<labIndex;i++)sequence.push({...labs[i],intro:labs[i].url,status:labs[i].done?'Sala completada':'Pendiente'});
  });
  if(!lessons.length)labs.forEach(lab=>sequence.push({...lab,intro:lab.url,status:lab.done?'Sala completada':'Pendiente'}));
  const task=jrActivities(unit).find(item=>item.url==='#/desafio/'+unit.id);
  if(task)sequence.push({...task,intro:task.url,kind:'Desafío',status:task.done?'Desafío resuelto':'Pendiente'});
  if(unit.id==='apis'){
    const project=jrActivities(unit).find(item=>item.url==='#/mi-api');
    if(project)sequence.push({...project,intro:project.url,kind:'Proyecto',status:project.done?'Proyecto verificado':'Pendiente'});
  }
  return sequence;
}
function jrPlanHtml(unit){
  const plan=jrLearningPlan(unit),next=plan.findIndex(item=>!item.done);
  if(!plan.length)return '<p>Este tema tiene lecturas y recursos para explorar.</p>';
  return fieldThemeGuide(unit.id)+'<p class="jr-plan-intro">Sigue este orden. Cada clase explica una idea y las salas te permiten probarla.</p><ol class="jr-plan">'+plan.map((item,index)=>{
    const action=item.done?'Repasar':index===next?'Continuar aquí':'Abrir';
    return '<li class="jr-plan-row '+(index===next?'jr-plan-next':'')+'"><span class="jr-plan-number">'+(index+1)+'</span><div><span class="jr-plan-type">'+esc(item.kind)+' · '+esc(item.status)+'</span><h3>'+esc(item.title)+'</h3><p>'+esc(item.detail)+'</p><a class="btn '+(index===next?'':'outline')+' smallbtn" href="'+esc(item.intro)+'">'+action+'</a></div></li>';
  }).join('')+'</ol>';
}
function courseSections(){
  return [
    {title:'Entender instrucciones y variables',why:'Aprende a seguir pasos y a guardar información en un programa.',items:['c1','c2'].map(id=>({title:byId[id].title,url:lessonUrl(id),done:!!state.complete[id],brief:'Clase con explicación, ejemplo y ejercicios.'}))},
    {title:'Empezar a programar en Python',why:'Aprende a reconocer texto, números y listas que después usarás en el catálogo.',items:['e1','e2','e3'].map(id=>({title:byId[id].title,url:lessonUrl(id),done:!!state.complete[id],brief:'Clase con explicación, ejemplo y ejercicios.'}))},
    {title:'Conectar dos programas',why:'Comprende direcciones, puertos, sockets, TCP y UDP antes de leer código de red.',items:['direccion','socket','flujo','datagrama'].map(id=>({title:jrClinic(id).title,url:'#/taller/'+id,done:!!state.academy.junior.learn[id]?.completed,brief:'Explicación visual y una comprobación.'}))},
    {title:'Pedir datos a una API',why:'Sigue una petición, reconoce la dirección y el método, y practícalos en la cafetería.',items:[...['contrato','viaje','direccion','rest','mensajes'].map(id=>{const t=cafeTopics.find(x=>x.id===id);return {title:t.title,url:cafeLink(id),done:state.academy.cafe.checks[id]===3,brief:'Explicación con un ejemplo interactivo.'};}),{title:'Sala de la cafetería',url:cafeLink('laboratorio'),done:state.academy.cafe.mission.step===3,brief:'Envía solicitudes en un entorno simulado.'}]},
    {title:'Construir tu API de catálogo',why:'Escribe las rutas y ejecuta las pruebas en tu equipo.',items:[{title:'Tu primer catálogo',url:'#/mi-api',done:jrTestCount()===JR.tests.length,brief:'Proyecto con Python y SQLite.'}]}
  ];
}
function renderRoute(){
  if(query.trim())return searchRoadmap(query);
  const id=router().id;
  const unit=jrUnit(id)||jrUnit('fundamentos');
  if(jrCurrentUnit!==unit.id){jrCurrentUnit=unit.id;jrMapTab='recorrido';}
  if(query.trim()){
    shellView('<div class="jr-page"><div class="kicker">Buscar en el mapa</div><h1>Clases y desafíos</h1><button class="btn outline smallbtn" id="jr-clear-query">Volver al mapa</button><div class="jr-search">'+jrSearchResults(query)+'</div></div>');
    $('#jr-clear-query').onclick=()=>{query='';renderRoute();};
    $$('.jr-search a').forEach(a=>a.addEventListener('click',()=>{query='';if(a.hash===location.hash)renderRoute();}));
    return;
  }
  if(!id)return masteryRoadmap();
  const progress=jrProgress(unit);
  const plan=jrLearningPlan(unit),next=plan.find(item=>!item.done)||plan[0];
  const start=next?'<p class="jr-start-here"><a class="btn" href="'+esc(next.intro)+'">Continuar · '+esc(next.title)+'</a></p>':'';
  shellView('<div class="jr-page"><header class="jr-header"><div><div class="kicker">Tu espacio de aprendizaje</div><h1>Tu mapa de estudio</h1><p class="lead">'+(id?'Debajo del mapa puedes empezar una clase, practicar o abrir sus lecturas.':'Empieza con la clase de abajo o elige en el mapa un tema que te interese.')+'</p>'+(!id?start:'')+'</div><a class="jr-project-promo" href="#/guia-api"><img src="'+JR.lince+'" alt=""><span><small>Ruta recomendada</small><b>Tu primera API</b><small>De Python al proyecto · Ver ruta</small></span></a></header>'+
    '<nav class="jr-lines" aria-label="Estaciones del mapa"><strong>Camino al primer proyecto</strong><div class="jr-main-line">'+jrMainLine.map(k=>jrStation(jrUnit(k),k===unit.id)).join('')+'</div><div class="jr-branch-line"><span>Ramas para profundizar</span>'+jrBranches.map(k=>jrStation(jrUnit(k),k===unit.id)).join('')+'</div></nav>'+
    '<section id="jr-station-panel" class="jr-panel"><div class="jr-panel-head"><div><small class="kicker">Estación seleccionada</small><h2>'+esc(unit.title)+'</h2><p>'+esc(unit.goal)+'</p></div><div class="jr-tally"><strong>'+progress.done+'/'+progress.total+'</strong><small>actividades completadas</small></div></div>'+
    '<div class="jr-bases">'+(unit.before.length?'Bases que puedes repasar '+unit.before.map(k=>'<a href="#/ruta/'+k+'">'+esc(jrUnit(k).short)+'</a>').join(' · '):'Puedes empezar aquí desde cero.')+'</div><div id="jr-station-tabs" class="jr-chips" role="group" aria-label="Contenido de la estación">'+[['recorrido','Orden recomendado'],['clases','Todas las clases'],['salas','Salas y desafíos'],['lecturas','Libros y lecturas']].map(([k,s])=>'<button class="chip" data-map-tab="'+k+'" aria-pressed="'+(jrMapTab===k)+'">'+s+'</button>').join('')+'</div><div id="jr-station-content"></div></section>'+
    '<a href="#/taller/revision" class="jr-career-link">Cómo presentar tu proyecto en una revisión técnica →</a></div>');
  function draw(){
    $$('[data-map-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mapTab===jrMapTab)));
    const host=$('#jr-station-content');
    if(jrMapTab==='recorrido')host.innerHTML=jrPlanHtml(unit);
    else if(jrMapTab==='clases')host.innerHTML=jrItems(jrLessons(unit))+(unit.id==='apis'?'<a href="#/mi-api" class="btn outline smallbtn">Construir mi API con Python →</a>':'');
    else if(jrMapTab==='salas')host.innerHTML=jrItems(jrActivities(unit))+'<a class="btn outline smallbtn" href="#/salas/'+unit.id+'">Abrir las salas de este tema →</a>';
    else host.innerHTML='<div class="jr-reading"><h3>'+esc(unit.reading)+'</h3><p>'+esc(unit.activity)+'</p><a href="'+esc(unit.book)+'" target="_blank" rel="noopener noreferrer">Abrir lectura en su fuente ↗</a></div>'+(unit.id==='apis'||unit.id==='oficio'?jrCareerNote():'');
  }
  $$('[data-map-tab]').forEach(b=>b.onclick=()=>{jrMapTab=b.dataset.mapTab;draw();});draw();
}
function jrCareerNote(){
  return '<details class="jr-source"><summary>Aplicarlo a un equipo como Mercado Livre</summary><p>En la documentación de productos puedes leer un intercambio real e identificar el método, el identificador del ítem y los campos de la ficha. Compara ese contrato con el de tu catálogo. <a target="_blank" rel="noopener noreferrer" href="https://developers.mercadolivre.com.br/pt_br/guia-para-produtos/publicacao-de-produtos">Documentación de Mercado Livre ↗</a></p><p>El equipo de tecnología describió una edición de su formación backend. Para preparar una candidatura, contrasta la vacante que te interese con lo que puedas demostrar: una consulta de datos, una prueba y una explicación de tu cambio. <a target="_blank" rel="noopener noreferrer" href="https://medium.com/mercadolibre-tech/it-bootcamp-back-end-f7a34b426274">Experiencia del equipo ↗</a> · <a target="_blank" rel="noopener noreferrer" href="https://www.mercadolivre.com/empregos">Portal de empleos ↗</a></p></details>';
}

const jrNetScenes={
 direccion:[['Cliente','La aplicación prepara una petición.'],['Equipo','127.0.0.1 dirige la petición al propio equipo.'],['Servicio','El puerto 8000 identifica el servicio del catálogo que espera allí.']],
 socket:[['Crear','Python pide un extremo de comunicación al sistema operativo.'],['Nombrar','La variable sock permite volver a usar el mismo objeto en otras líneas.'],['Cerrar','sock.close() libera el recurso. Este ejemplo no ha enviado ningún dato.']],
 flujo:[['Escribir','El cliente escribe HO y después LA.'],['Leer una parte','El receptor lee H. Los bytes restantes siguen en orden.'],['Reunir','Otra lectura entrega OLA. H + OLA forma HOLA.']],
 datagrama:[['Enviar','El sensor envía tres mensajes independientes: [1] [2] [3].'],['Recibir','En esta simulación llegan primero [3] y después [1].'],['Comparar','Esperados [1] [2] [3]. Recibidos [3] [1]. Falta [2] por ahora.']]
};
function jrNetworkPicture(id){
 const scenes=jrNetScenes[id];if(!scenes)return '';
 return '<figure class="jr-network"><figcaption>Sigue el recorrido</figcaption><div class="jr-chips">'+scenes.map(([label],i)=>'<button type="button" class="chip" data-net-step="'+i+'" aria-pressed="'+(i===0)+'">'+(i+1)+' · '+label+'</button>').join('<span aria-hidden="true"> → </span>')+'</div><p id="net-caption" aria-live="polite">'+scenes[0][1]+'</p></figure>';
}
function jrBindNetworkPicture(id){
 const scenes=jrNetScenes[id];if(!scenes)return;
 const panel=$('#net-caption').parentElement;
 if(id==='flujo'){
   panel.insertAdjacentHTML('beforeend','<fieldset><legend>Prueba a leer la palabra HOLA</legend><label>Máximo de bytes por lectura <select id="net-size"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><div class="btn-row"><button class="btn smallbtn" id="net-read">Leer del flujo</button><button class="btn outline smallbtn" id="net-reset">Reiniciar</button></div><p role="status" id="net-result">Esperan cuatro bytes. Elige cuánto leer de una vez.</p></fieldset>');
   let cursor=0;
   $('#net-read').onclick=()=>{const bytes='HOLA'.slice(cursor,cursor+Number($('#net-size').value));cursor+=bytes.length;$('#net-result').textContent='Esta lectura: '+bytes+' · Texto reunido: '+'HOLA'.slice(0,cursor)+' · Bytes pendientes: '+(4-cursor);$('#net-read').disabled=cursor===4;};
   $('#net-reset').onclick=()=>{cursor=0;$('#net-read').disabled=false;$('#net-result').textContent='Esperan cuatro bytes.';};
 }else if(id==='datagrama'){
   panel.insertAdjacentHTML('beforeend','<fieldset><legend>Simula la llegada de las tres medidas</legend><p>Pulsa los números en el orden en que quieres recibirlos. Puedes repetir una entrega.</p><div class="jr-chips">'+[1,2,3].map(n=>'<button class="chip" data-net-deliver="'+n+'">Recibir '+n+'</button>').join('')+'<button class="chip" id="net-reset">Reiniciar</button></div><p role="status" id="net-result">Se esperan 1, 2 y 3.</p></fieldset>');
   let delivered=[],duplicates=0,seen=new Set();
   $$('[data-net-deliver]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.netDeliver);if(seen.has(n))duplicates++;seen.add(n);delivered.push(n);delivered=delivered.slice(-8);const missing=[1,2,3].filter(x=>!seen.has(x));$('#net-result').textContent='Últimas llegadas: '+delivered.join(' → ')+' · Faltan: '+(missing.join(', ')||'ninguna')+' · Duplicados: '+duplicates;});
   $('#net-reset').onclick=()=>{delivered=[];duplicates=0;seen.clear();$('#net-result').textContent='Se esperan 1, 2 y 3.';};
 }
 const buttons=$$('[data-net-step]');
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#net-caption').textContent=scenes[i][1];});
 const pos=Object.keys(jrNetScenes).indexOf(id),next=Object.keys(jrNetScenes)[pos+1];
 const link=document.createElement('a');link.className='btn outline';link.href=next?'#/taller/'+next:'#/ruta/redes';
 link.textContent=next?'Siguiente · '+jrClinic(next).title:'Volver a Redes';$('#jr-clinic-feedback').after(link);
}
function viewJuniorClinic(id){
  const c=jrClinic(id);if(!c)return navigate('#/ruta/oficio');
  const unit=jrUnit(c.group),record=state.academy.junior.learn[id]??={draft:'',completed:0,updated:0};
  shellView('<article class="jr-page jr-clinic">'+jrCrumb(unit,'Clase aplicada')+'<div class="kicker">Para tu primer equipo de desarrollo</div><h1>'+esc(c.title)+'</h1><p class="lead">'+esc(c.question)+'</p><div class="jr-definition"><p>'+esc(c.concept)+'</p><p>'+esc(c.analogy)+'</p></div><h2>Un caso de trabajo</h2>'+jrNetworkPicture(id)+'<pre class="jr-code">'+esc(c.sample)+'</pre><form class="jr-form" id="jr-clinic-form"><label>'+esc(c.change)+'<input required id="jr-clinic-answer" maxlength="300" value="'+esc(record.draft)+'"></label><button class="btn" type="submit">Comprobar mi respuesta</button></form><p id="jr-clinic-feedback" role="status"></p><h2>Llévalo a tu proyecto</h2><p>'+esc(c.task)+'</p><div class="btn-row"><a class="btn outline" href="#/desafio/'+unit.id+'">Intentar el desafío de '+esc(unit.short)+'</a><a href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer">'+esc(c.source)+' ↗</a></div>'+(unit.id==='oficio'?jrCareerNote():'')+'</article>',{narrow:true});
  const input=$('#jr-clinic-answer'),out=$('#jr-clinic-feedback');
  jrBindNetworkPicture(id);
  const matches=()=>academyFold(input.value.trim())===academyFold(c.answer);
  if(record.completed&&matches())out.textContent='✓ '+c.reason;
  input.oninput=()=>{record.draft=input.value;record.updated=Date.now();out.textContent='';save();};
  $('#jr-clinic-form').onsubmit=e=>{e.preventDefault();record.draft=input.value;record.updated=Date.now();if(matches()){record.completed=Date.now();out.textContent='✓ '+c.reason;}else out.textContent='Vuelve al ejemplo. '+c.hint;save();};
}
const jrRoomPreviews={
 'primera-terminal':['Carpeta del proyecto','instrucciones.txt → entrega/'],
 permisos:['Archivo de práctica','secreto.txt · ¿quién puede leerlo?'],
 registros:['Registro de la aplicación','/manual-viejo   404'],
 sql:['Tabla clientes','nombre  ·  edad  ·  activo'],
 dns:['Nombre del servicio','portal.aula.test → ¿qué dirección?'],
 servicio:['Servidor de la tienda','127.0.0.1 · puerto 8080'],
 captura:['Una trama capturada','72 bytes · ¿cuántos son datos?'],
 binario:['Panel de interruptores','128 · 64 · 32 · 16 · 8 · 4 · 2 · 1'],
 bucle:['Ventas por día','[2, 4, 6]  →  total'],
 caja:['Recibo de la tienda','3 artículos × R$ 12,50'],
 logica:['Regla de acceso','edad suficiente  Y  entrada pagada'],
 respaldo:['Archivo de trabajo','informe.txt ↔ copia guardada']
};
function jrRoomCard(room){
  const done=academyRoomSolved(room.id),[label,preview]=jrRoomPreviews[room.id];
  return '<article class="academy-tile jr-room-tile"><div class="jr-room-preview"><small>'+esc(label)+'</small><code>'+esc(preview)+'</code></div><div class="academy-tile-body"><div class="academy-meta"><span>Sala guiada · '+room.minutes+' min aprox.</span><span>'+done+'/'+room.steps.length+'</span></div><h3>'+esc(room.title)+'</h3><p>'+esc(room.scenario)+'</p><a href="#/sala/'+room.id+'" class="btn outline smallbtn">'+(done?'Retomar sala':'Abrir sala')+' →</a></div></article>';
}
let jrRoomTopic='';
function viewAcademyRooms(){
  const direct=jrUnit(router().id);
  const topic=direct?.id||'';
  if(jrRoomTopic!==topic){
    jrRoomTopic=topic;
    academyRoomQuery='';
  }
  shellView('<div class="jr-page"><div class="kicker">Práctica por tema</div><h1>Salas y desafíos</h1><p class="lead">Las salas te acompañan paso a paso. En el desafío recibes un encargo, eliges cómo resolverlo y compruebas tu entrega.</p><div class="academy-tools"><label class="academy-sr-only" for="room-search">Buscar práctica</label><input type="search" id="room-search" placeholder="Buscar por tema, sala o desafío" value="'+esc(academyRoomQuery)+'"><label class="academy-sr-only" for="room-category">Tema</label><select id="room-category" class="academy-select"><option value="">Todos los temas</option>'+JR.units.map(u=>'<option value="'+u.id+'" '+(direct?.id===u.id?'selected':'')+'>'+esc(u.title)+'</option>').join('')+'</select></div><div id="room-grid"></div></div>');
  const draw=()=>{
    const q=$('#room-search').value,topic=$('#room-category').value;
    const groups=JR.units.filter(u=>!topic||u.id===topic).map(u=>{
      const matchGroup=q.trim()===''||jrMatch(u.title+' '+u.short,q),item=jrCases[u.id];
      const rooms=u.rooms.map(academyRoomDef).filter(r=>matchGroup||jrMatch([r.title,r.scenario,...r.skills].join(' '),q));
      const showCase=matchGroup||jrMatch(item.title+' '+item.brief,q);
      const campusRooms=u.id==='redes'?[{title:'Caja y cocina · TCP',url:'#/banco/tcp',detail:'Ejecuta los dos procesos en tu equipo.',done:false,meta:'Banco de redes'},{title:'Sonda y panel · UDP',url:'#/banco/udp',detail:'Envía muestras numeradas y observa una lectura fuera de orden.',done:false,meta:'Banco de redes'}].filter(v=>matchGroup||jrMatch(v.title+' '+v.detail,q)):[];
      const specials=u.id==='apis'?jrActivities(u).filter(v=>(v.url==='#/mi-api'||v.url===cafeLink('laboratorio'))&&(matchGroup||jrMatch(v.title+' '+v.detail,q))):campusRooms;
      if(!showCase&&!rooms.length&&!specials.length)return '';
      return '<section class="jr-room-group"><div class="spread"><h2>'+esc(u.title)+'</h2><a href="#/ruta/'+u.id+'">Ver tema →</a></div>'+
        (showCase?'<a class="jr-assignment" href="#/desafio/'+u.id+'"><small>'+(state.academy.junior.cases[u.id]?.completed?'✓ Resuelto':'Desafío independiente')+'</small><strong>'+esc(item.title)+'</strong><span>'+esc(item.evidence)+' →</span></a>':'')+
        (rooms.length?'<div class="jr-room-grid">'+rooms.map(jrRoomCard).join('')+'</div>':'')+jrItems(specials)+'</section>';
    }).join('');
    $('#room-grid').innerHTML=groups||'<p class="empty">No hay prácticas con ese filtro.</p>';
  };
  $('#room-search').oninput=e=>{academyRoomQuery=e.target.value;draw();};
  $('#room-category').onchange=e=>{academyRoomQuery='';location.hash=e.target.value?'#/salas/'+e.target.value:'#/salas';};
  draw();
}
function jrTotals(){
  return JR.units.reduce((sum,u)=>{const p=jrProgress(u);return {done:sum.done+p.done,total:sum.total+p.total};},{done:0,total:0});
}
function jrSavedPhase(id){
  const phase=state.stagePages?.['lesson-'+id];
  return Number.isInteger(phase)&&phase>=0&&phase<5?phase:0;
}

function jrBindMenu(){
 const trigger=$('[data-action="toggle-menu"]'),panel=$('#sidebar'),close=$('#jr-close-menu'),main=$('.workspace');
 const mobile=matchMedia('(max-width:780px)');
 function setOpen(open,restore=false){
   panel.classList.toggle('open',open);panel.inert=mobile.matches&&!open;main.inert=open;
   trigger.setAttribute('aria-expanded',String(open));
   if(open){panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');close.focus();}
   else{panel.removeAttribute('role');panel.removeAttribute('aria-modal');if(restore)trigger.focus();}
 }
 trigger.onclick=()=>setOpen(true);close.onclick=()=>setOpen(false,true);
 panel.onkeydown=e=>{
   if(!panel.classList.contains('open'))return;
   if(e.key==='Escape'){e.preventDefault();setOpen(false,true);return;}
   if(e.key!=='Tab')return;
   const items=[...panel.querySelectorAll('button,a[href]')].filter(n=>n.offsetWidth);
   if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus();}
   else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus();}
 };
 panel.addEventListener('click',e=>{if(e.target.closest('a')&&panel.classList.contains('open'))setOpen(false,true);});
 if(jrBindMenu.cleanup)jrBindMenu.cleanup();
 const resize=()=>setOpen(false);mobile.addEventListener('change',resize);jrBindMenu.cleanup=()=>mobile.removeEventListener('change',resize);setOpen(false);
}

const jrCases={
  fundamentos:{title:'Cuadra la caja de la tienda',brief:'Vendiste tres cuadernos a R$ 12,50 cada uno. Aplica un descuento del 20 % y añade R$ 4 de envío después del descuento. El cliente paga R$ 50. Entrega los tres importes en reales.',evidence:'Un recibo cuyos importes cierran al centavo.',hints:['Calcula primero el valor de los tres cuadernos.','El descuento se aplica a los artículos. El cambio es el dinero recibido menos el total con envío.'],fields:[['rebaja','Descuento en reales'],['total','Total con envío'],['cambio','Cambio al cliente']]},
  logica:{title:'Programa la regla de venta',brief:'Un artículo puede venderse si tiene unidades disponibles Y está publicado. Una publicación se puede ver aun cuando su stock llega a cero. Configura la regla para que decida bien en todos los casos.',evidence:'Una regla que pasa todas las combinaciones de stock y publicación.',hints:['Compara cero y una unidad. ¿Se puede vender con cero?','Prueba también el caso en el que hay unidades pero el artículo sigue oculto.'],fields:[['stock','Hay unidades cuando…',['stock ≥ 0','stock > 0','stock < 0']],['join','Conecta las condiciones',['O','Y']],['visible','El artículo debe estar…',['Oculto','Publicado']]]},
  algoritmos:{title:'Repara el último paso de la suma',brief:'El resumen de ventas omite el último día. El procedimiento debe sumar cada valor exactamente una vez, incluso si solo hay uno. El índice es la posición y comienza en cero. Construye la regla de recorrido.',evidence:'Un procedimiento que suma listas vacías, de un día y de varios días.',hints:['La posición inicial de una lista con un elemento es 0.','Si hay tres elementos, sus posiciones son 0, 1 y 2.'],fields:[['inicio','Primera posición',['1','0']],['limite','Mientras la posición sea menor que…',['cantidad menos uno','cantidad']],['paso','En cada vuelta',['reemplazar el total por la venta','sumar la venta al total']]]},
  python:{title:'Calcula un total desde una ficha',brief:'El formulario entrega cantidad como texto. El precio de la ficha está en centavos y ya es un entero. Completa las tres operaciones de la función total(ficha) para que sirva con distintas cantidades y precios.',evidence:'Una función que devuelve centavos enteros para tres fichas.',hints:['El nombre del campo con el precio es precio_centavos.','Convertir "3" a 3 permite multiplicar cantidades.'],fields:[['campo','Extraer el precio',['ficha["cantidad"]','ficha["precio_centavos"]']],['tipo','Leer cantidad',['ficha["cantidad"]','int(ficha["cantidad"])']],['cuenta','Devolver',['precio + cantidad','precio * cantidad']]]},
  datos:{title:'Entrega la lista para el equipo de atención',brief:'La tabla clientes tiene id, nombre, edad y activo (1 significa activo). Atención necesita solo los nombres de clientes activos que han cumplido 18 años, ordenados alfabéticamente. Escribe una consulta y revisa las filas que devuelve.',evidence:'Una consulta que devuelve únicamente la columna y las filas solicitadas.',hints:['Selecciona nombre, parte de clientes y reúne dos condiciones con AND.','ORDER BY nombre ordena alfabéticamente. La edad exacta de 18 sí cuenta.'],fields:[['sql','Consulta SQL',null,'area']]},
  redes:{title:'Localiza el fallo antes de abrir una incidencia',brief:'Soporte recibió tres observaciones de la misma app. Decide qué se comprobó y en qué punto conviene investigar. Cada observación describe solo lo que se ve.',evidence:'Un diagnóstico que distingue transporte, nombres y aplicación.',hints:['Resolver un nombre y acceder por dirección son operaciones diferentes.','Un estado HTTP ya es una respuesta de un servidor. Comprueba la ruta al leer un 404.'],fields:[['ip','La IP responde pero no se resuelve el nombre. Investigar…',['El descuento','La resolución DNS','El formato JSON']],['path','Una ruta devuelve 404 y otra devuelve 200. Revisar…',['El identificador o la ruta','El cable de red como única causa','La contraseña del equipo']],['facts','Al recibir 500 puedes afirmar que…',['Falló siempre el disco','Un servidor respondió con un error interno','El nombre nunca se resolvió']]]},
  apis:{title:'Diseña el contrato de creación',brief:'Una tienda necesita crear dos tés en un pedido nuevo. Redacta la petición para la cafetería local y predice el estado de éxito. El cliente ya tiene el pase de cocina. Al comprobar, se ejecutará tu petición en una copia nueva del escenario.',evidence:'Una petición reproducible que crea el pedido y predice la respuesta.',hints:['Una creación en esta tienda se envía a la colección /pedidos.','La ficha espera bebida como texto y cantidad como número. El estado que señala creación empieza por 2.'],fields:[['metodo','Método',['GET','POST','PATCH']],['ruta','Ruta'],['json','Cuerpo en JSON',null,'area'],['estado','Estado HTTP esperado']]},
  oficio:{title:'Entrega un cambio con Git',brief:'El catálogo debe aceptar stock cero. El código actual solo acepta valores mayores que cero. Escoge un caso que reproduzca el fallo, cambia la regla y guarda la versión corregida en el historial del repositorio de práctica.',evidence:'Un cambio comprobado en el historial con un mensaje que puedas explicar.',hints:['El caso de prueba debe dar resultados distintos con la regla antigua y la corregida.','Editar cambia tu archivo. Preparar copia la versión actual al área de preparación. El commit registra la copia preparada.'],fields:[['caso','Caso de prueba para reproducir el error',['1','-1','0']],['regla','Regla en tu archivo catalogo.py',['stock > 0','stock >= 0','stock != 0']]]},
  representacion:{title:'Codifica el número de casillero',brief:'El panel usa cuatro posiciones y necesita mostrar el número decimal 10. Después se enciende también la tarjeta del extremo derecho. Entrega el código inicial con cuatro cifras y el nuevo número decimal.',evidence:'Una representación de cuatro bits y su comprobación al cambiar un bit.',hints:['Los pesos disponibles son 8, 4, 2 y 1.','Al encender la posición de la derecha, añades su peso al total.'],fields:[['bits','Cuatro bits iniciales'],['final','Nuevo valor decimal']]},
  sistemas:{title:'Elige qué copia restaurar',brief:'La copia del lunes conserva el informe con 120 ventas. El archivo de trabajo tiene por error 999. Debes recuperar el original y dejar la copia intacta. Elige el sentido de la operación y una prueba de que terminó bien.',evidence:'Un plan de restauración que conserva la copia y verifica el contenido.',hints:['En cp, el primer camino es el origen y el segundo el destino.','El nombre de un archivo por sí solo no demuestra cuál es su contenido.'],fields:[['orden','Operación',['cp informe.txt copias/informe.txt','cp copias/informe.txt informe.txt']],['valor','Número esperado en el archivo restaurado'],['prueba','Comprobación',['Mirar solo la fecha','Comparar los archivos y leer el dato restaurado']]]},
  c:{title:'Repara el promedio de dos notas',brief:'En C, el programa recibe dos enteros a y b. Con 7 y 8 imprime 7 cuando se espera 7,5. Selecciona una expresión que siga funcionando también para sumas impares y predice un resultado nuevo.',evidence:'Una corrección comprobada con notas pares e impares.',hints:['Una división entera pierde la fracción antes de guardarla.','Si uno de los operandos de la división es decimal, se conserva la parte fraccionaria.'],fields:[['expr','Expresión',['(a + b) / 2','(a + b) / 2.0','a + b / 2.0']],['resultado','Resultado con 4 y 7']]}
};
function jrCaseResults(id,d){
  const results=[];
  const check=(label,ok,observation)=>results.push({label,ok:!!ok,observation:String(observation)});
  const number=(key,expected,label)=>{const value=parseFocusNumber(d[key]||'');check(label,Number.isFinite(value)&&Math.abs(value-expected)<1e-8,'Tu valor: '+(d[key]||'sin indicar'));};
  if(id==='fundamentos'){
    number('rebaja',7.5,'Descuento aplicado a los artículos');number('total',34,'Total con el envío');number('cambio',16,'Cambio después de cobrar');
  }else if(id==='logica'){
    for(const stock of [0,1])for(const published of [false,true]){
      const available=d.stock==='stock > 0'?stock>0:d.stock==='stock < 0'?stock<0:stock>=0;
      const shown=d.visible==='Publicado'?published:!published;
      const got=d.join==='Y'?available&&shown:available||shown;
      check('Stock '+stock+' · '+(published?'publicado':'oculto'),got===(stock>0&&published),got?'Tu regla permite la venta.':'Tu regla bloquea la venta.');
    }
  }else if(id==='algoritmos'){
    for(const values of [[],[6],[2,4,7]]){
      let sum=0;
      for(let i=Number(d.inicio);i<values.length-(d.limite==='cantidad'?0:1);i++)sum=d.paso==='sumar la venta al total'?sum+values[i]:values[i];
      check('Ventas ['+values.join(', ')+']',sum===values.reduce((a,b)=>a+b,0),'Tu procedimiento devuelve '+sum+'.');
    }
  }else if(id==='python'){
    for(const [cents,qty] of [[1250,'2'],[200,'0'],[75,'3']]){
      const price=d.campo==='ficha["precio_centavos"]'?cents:qty,quantity=d.tipo==='int(ficha["cantidad"])'?Number(qty):qty;
      let result;
      if(typeof price==='number'&&typeof quantity==='number')result=d.cuenta==='precio * cantidad'?price*quantity:price+quantity;
      else if(d.cuenta==='precio * cantidad'&&typeof price!==typeof quantity)result='texto repetido';
      else if(d.cuenta==='precio + cantidad'&&typeof price==='string'&&typeof quantity==='string')result=price+quantity;
      else result='tipos incompatibles';
      check('Precio '+cents+' · cantidad "'+qty+'"',result===cents*Number(qty),'Tu función devuelve '+JSON.stringify(result)+'.');
    }
  }else if(id==='datos'){
    const res=academyRunSql(d.sql||'');if(!res.ok){check('Ejecutar la consulta',false,res.error);return results;}
    check('Proyección de una columna',res.columns.join(',')==='nombre','Columnas: '+res.columns.join(', '));
    check('Adultos activos en orden alfabético',res.sourceIds.join(',')==='2,4,6',JSON.stringify(res.rows));
    const changed=academyRunSql(d.sql,[
      {id:1,nombre:'Zoe',edad:18,activo:1},{id:2,nombre:'Lara',edad:40,activo:0},
      {id:3,nombre:'Ana',edad:19,activo:1},{id:4,nombre:'Sol',edad:17,activo:1}
    ]);
    check('Repetir con otros clientes',changed.ok&&JSON.stringify(changed.rows)===JSON.stringify([['Ana'],['Zoe']]),
      'Otro día hay una persona activa de 18 años, otra de 19, una inactiva de 40 y una menor de edad.');
    check('Orden solicitado al motor',/\border\s+by\s+nombre(?:\s+asc)?\s*;?\s*$/i.test(d.sql),'Sin una ordenación explícita una tabla no garantiza el orden de las filas.');
  }else if(id==='apis'){
    const r=cafeRequest(cafeFreshLab(),d.metodo,(d.ruta||'').trim(),'cocina',d.json||'');
    check('Creación de la ficha',r.status===201&&r.body?.bebida==='té'&&r.body?.cantidad===2,'HTTP '+r.status+' · '+JSON.stringify(r.body));
    number('estado',201,'Estado previsto para la creación');
  }else if(id==='representacion'){
    check('Código con cuatro posiciones',d.bits?.trim()==='1010','Tus posiciones: '+d.bits);number('final',11,'Cambio de la última tarjeta');
  }else if(id==='c'){
    for(const [a,b] of [[4,7],[8,8],[7,8]]){
      const out=d.expr==='(a + b) / 2'?Math.trunc((a+b)/2):d.expr==='(a + b) / 2.0'?(a+b)/2:a+b/2;
      check('Notas '+a+' y '+b,out===(a+b)/2,'Tu expresión devuelve '+out+'.');
    }number('resultado',5.5,'Predicción para 4 y 7');
  }else if(id==='oficio'){
    check('Caso de regresión',d.caso==='0','Entrada elegida: '+d.caso);
    check('Regla en el archivo de trabajo',d.regla==='stock >= 0','Archivo: '+d.regla);
    check('Versión registrada en el historial',d.guardado==='stock >= 0'&&!!d.nota?.trim(),d.guardado?'Último commit: '+d.guardado+' · '+d.nota:'Todavía no hay un commit tuyo.');
  }else{
    const expected={
      redes:['La resolución DNS','El identificador o la ruta','Un servidor respondió con un error interno'],
      sistemas:['cp copias/informe.txt informe.txt','120','Comparar los archivos y leer el dato restaurado']
    }[id];
    jrCases[id].fields.forEach(([key,label],i)=>check(label,(d[key]||'').trim()===expected[i],'Elegiste: '+(d[key]||'sin respuesta')));
  }
  return results;
}

function viewJuniorCase(id){
  const item=jrCases[id],unit=jrUnit(id);
  if(!unit||!Object.hasOwn(jrCases,id))return navigate('#/salas');
  const stored=state.academy.junior.cases[id]??={draft:{},completed:0,updated:0};
  const fields=item.fields.map(([key,label,options,kind])=>{
    const value=stored.draft[key]||'';
    const input=options?'<select required name="'+key+'"><option value="">Elige una opción</option>'+options.map(v=>'<option '+(v===value?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>':
      kind==='area'?'<textarea rows="3" maxlength="1800" required name="'+key+'">'+esc(value)+'</textarea>':'<input maxlength="160" required name="'+key+'" value="'+esc(value)+'">';
    return '<label>'+esc(label)+input+'</label>';
  }).join('');
  shellView('<article class="jr-page jr-case">'+jrCrumb(unit,'Desafío')+'<div class="kicker">Desafío de '+esc(unit.short)+'</div><h1>'+esc(item.title)+'</h1><p class="lead">'+esc(item.brief)+'</p><div class="jr-delivery"><b>Qué vas a entregar</b><p>'+esc(item.evidence)+'</p></div>'+
    (id==='datos'?'<details class="jr-source"><summary>Ver las seis filas de clientes</summary><pre>'+esc(['id | nombre | edad | activo',...ROOM_CLIENTS.map(row=>[row.id,row.nombre,row.edad,row.activo].join(' | '))].join('\n'))+'</pre></details>':'')+
    '<form id="jr-case-form" class="jr-form">'+fields+(id==='oficio'?jrGitWorkspace(stored.draft):'')+'<button class="btn" type="submit">Comprobar mi entrega</button></form><div id="jr-case-result" role="status"></div>'+
    '<details class="jr-source"><summary>Necesito una pista</summary>'+item.hints.map(s=>'<p>'+esc(s)+'</p>').join('')+'</details><div class="btn-row"><a class="btn outline" href="#/ruta/'+id+'">Repasar este tema</a><a class="btn outline" href="#/salas/'+id+'">Ver sus salas</a></div></article>',{narrow:true});
  const form=$('#jr-case-form'),result=$('#jr-case-result');
  function show(){
    const runs=jrCaseResults(id,stored.draft),ok=runs.every(r=>r.ok);
    result.innerHTML='<section class="jr-verdict"><h2>'+(ok?'Desafío resuelto':'Revisa los casos que faltan')+'</h2><ul>'+runs.map(r=>'<li><strong>'+(r.ok?'✓ Cumple':'↺ Revisar')+' · '+esc(r.label)+'</strong><small>'+esc(r.observation)+'</small></li>').join('')+'</ul></section>';
    return ok;
  }
  if(stored.checked)show();
  const readDraft=()=>({...stored.draft,...Object.fromEntries(new FormData(form))});
  form.oninput=()=>{stored.draft=readDraft();if(id==='oficio')jrDrawGit(stored.draft);stored.checked=false;stored.updated=Date.now();result.textContent='';save();};
  if(id==='oficio')jrBindGit(stored,form,readDraft,result);
  form.onsubmit=e=>{e.preventDefault();stored.draft=readDraft();stored.checked=true;stored.updated=Date.now();if(show())stored.completed=Date.now();save();result.scrollIntoView({block:'nearest'});};
}

function jrGitWorkspace(draft){
  return '<div class="jr-git"><h3>Repositorio de práctica</h3><p>La regla de arriba es tu archivo de trabajo. Prepara su versión actual, escribe un mensaje y guarda el cambio. Los tres paneles muestran dónde está cada versión.</p><div id="jr-git-versions" class="jr-sequence" aria-live="polite"></div><button class="btn outline smallbtn" type="button" id="jr-stage-file">Preparar archivo · git add</button><label>Mensaje del commit<input name="mensaje" maxlength="100" value="'+esc(draft.mensaje||'')+'"></label><button class="btn outline smallbtn" type="button" id="jr-make-commit">Guardar versión preparada · git commit</button><p id="jr-git-status" role="status"></p></div>';
}
function jrDrawGit(d){
  const host=$('#jr-git-versions');
  if(!host)return;
  host.innerHTML=[['Archivo de trabajo',d.regla||'stock > 0'],['Área de preparación',d.preparado||'Sin cambios preparados'],['Último commit',d.guardado||'stock > 0 (versión inicial)']].map(([title,text])=>'<div><small>'+title+'</small><strong>'+esc(text)+'</strong></div>').join('');
}
function jrBindGit(stored,form,readDraft,result){
  jrDrawGit(stored.draft);
  const announce=text=>{$('#jr-git-status').textContent=text;jrDrawGit(stored.draft);stored.checked=false;stored.updated=Date.now();result.textContent='';save();};
  $('#jr-stage-file').onclick=()=>{
    stored.draft=readDraft();
    if(!stored.draft.regla){announce('Elige una regla para tu archivo antes de prepararlo.');return;}
    stored.draft.preparado=stored.draft.regla;announce('Copia preparada. Si vuelves a editar, observa qué versión conserva cada panel.');
  };
  $('#jr-make-commit').onclick=()=>{
    const d=stored.draft=readDraft();
    if(!d.preparado){announce('Prepara el archivo antes de guardar el cambio.');return;}
    if(!d.mensaje.trim()){announce('Escribe qué cambio estás guardando.');form.elements.mensaje.focus();return;}
    if(d.preparado===(d.guardado||'stock > 0')){announce('La copia preparada coincide con el último commit. Prepara la versión modificada.');return;}
    d.guardado=d.preparado;d.nota=d.mensaje.trim();d.preparado='';announce('Commit guardado con la versión que estaba preparada.');
  };
}

const jrWorkshopSteps=[
 {title:'Encender el servidor',question:'¿Puede otro programa pedirle algo al tuyo?',lesson:'Un servidor es un programa que espera peticiones y responde. Aquí la dirección 127.0.0.1 señala tu propio equipo y el puerto 8000 identifica la puerta por la que escucha el catálogo. Python se encarga del viaje del mensaje. Tú escribes qué hace la tienda al recibirlo.',
  steps:['Comprueba que tienes Python 3.9 o posterior con el comando de versión de abajo. Si necesitas instalarlo, usa la descarga oficial de Python.','Crea una carpeta llamada mi-catalogo. Descarga catalogo.py con el botón del editor y guárdalo dentro. Abre una terminal en esa carpeta. Una terminal es una ventana donde escribes instrucciones al equipo.','Inicia el archivo. Deja esa terminal abierta y visita http://127.0.0.1:8000/salud desde el navegador del mismo equipo. Debes ver {"estado":"ok"}. Ctrl+C detiene el servidor.'],
  idea:'En def atender(...), def crea una función. metodo y ruta describen la petición. datos contiene el cuerpo ya convertido a valores de Python. db es la conexión al archivo de datos. return 200, {...} entrega un par: el estado y la ficha que viajará como JSON.',
  tryIt:'Cambia "ok" por "en marcha" en el editor. Descarga de nuevo, reemplaza el archivo de la carpeta y reinicia el servidor. Observa la respuesta. Vuelve a "ok" para cumplir el contrato de las pruebas.',
  commands:['--version','catalogo.py'],target:'GET /salud → 200',sample:'{"estado": "ok"}'},
 {title:'Listar los productos',question:'¿Cómo responde el catálogo antes de tener artículos?',lesson:'Un contrato describe lo que el cliente puede esperar. Acordaremos que GET /productos devuelve una lista de fichas. Si aún no guardaste ninguna, la consulta salió bien y la lista está vacía. SQLite conserva una tabla en un archivo. Cada fila es un producto y cada columna guarda un dato, como su nombre.',
  steps:['En el editor localiza la última línea return 404. Inserta tu nueva condición antes de ella, dentro de atender. En Python, los espacios al inicio de la línea indican qué instrucciones pertenecen al mismo bloque.','Comprueba dos cosas a la vez: que el método sea GET y que la ruta sea /productos. Usa and para exigir ambas.','La función listar(db) que incluimos ejecuta SELECT y entrega una lista. Devuelve el estado de éxito junto con esa lista. Descarga el archivo actualizado y pruébalo.'],
  idea:'Lista vacía y ruta desconocida tienen significados distintos. La lista vacía confirma que encontraste la colección. La ruta desconocida se señala con 404.',
  tryIt:'En un catálogo recién creado, abre http://127.0.0.1:8000/productos. En las pruebas automáticas, el caso lista_vacia debe pasar incluso si tu catálogo personal ya tiene artículos.',
  commands:['catalogo.py probar'],target:'GET /productos → 200',sample:'[]',snippet:'    if metodo == "GET" and ruta == "/productos":\n        return 200, listar(db)'},
 {title:'Crear y validar',question:'¿Qué pasa si alguien intenta guardar un precio inválido?',lesson:'POST pide crear una ficha en nuestra colección. Validar significa comprobar los datos antes de guardarlos. El contrato pide un nombre de 1 a 80 caracteres después de quitar espacios exteriores, precio_centavos entero de 1 a 999999999 y stock entero de 0 a 999999. R$ 12,50 se guarda como 1250 centavos.',
  steps:['Añade una condición para POST /productos. El cuerpo datos es un diccionario de Python, una ficha con nombres que identifican sus valores.','Usa producto_valido(datos). Si la ficha no cumple, devuelve 400 con una explicación. Termina esa rama antes de tocar la base.','Si cumple, crear(db, datos) guarda la fila con parámetros y confirma la transacción. Devuelve 201 y el nuevo producto. El servidor incluido añade la cabecera Location con la dirección del recurso.'],
  idea:'El identificador lo asigna la base al crear la fila. Dos productos que se llamen igual siguen teniendo fichas distintas. Conserva la diferencia entre un artículo agotado (stock cero) y una entrada inválida (stock negativo).',
  tryIt:'Con el servidor encendido, abre una segunda terminal en la misma carpeta y ejecuta el cliente. Crea un producto y muestra la cabecera Location. Hasta que implementes el paso siguiente, la petición a la ficha individual puede devolver 404.',
  commands:['catalogo.py cliente','catalogo.py probar'],target:'POST /productos → 201',sample:'{"nombre":"Cuaderno","precio_centavos":1250,"stock":0}',snippet:'    if metodo == "POST" and ruta == "/productos":\n        if not producto_valido(datos):\n            return 400, {"error": "Revisa los datos del producto"}\n        return 201, crear(db, datos)'},
 {title:'Buscar por identificador',question:'¿Cómo distingues una ficha que existe de una que falta?',lesson:'El último tramo de /productos/7 contiene texto. Para buscar la fila 7 debes reconocer el comienzo de la ruta, extraer el identificador y convertirlo a entero. buscar(db, id) devuelve la ficha o None, la forma en que Python representa la ausencia de un valor.',
  steps:['Reconoce el método GET y el prefijo /productos/. Valida que lo que sigue sean dígitos y que quepa en el rango de la práctica. Un texto extraño no debe derribar el servidor.','Con un identificador válido, consulta la base y devuelve 200 si hay una ficha. Si falta, sigue hasta la respuesta 404.','Añade el caso de método no permitido. Si la ruta es /productos y el método no fue GET ni POST, responde 405. Coloca esta regla después de las de listar y crear.'],
  idea:'404 distingue un recurso que no se encontró. 405 indica que la ruta existe pero esa operación no está disponible. El receptor puede decidir su siguiente paso al leer el código.',
  tryIt:'Consulta el identificador de Location y luego uno inexistente. Detén el servicio, enciéndelo otra vez desde la misma carpeta y vuelve a consultar el primero.',
  commands:['catalogo.py cliente','catalogo.py probar'],target:'GET /productos/1 → 200 o 404',sample:'{"id":1,"nombre":"Cuaderno","precio_centavos":1250,"stock":0}',
  snippet:'    if metodo == "GET" and ruta.startswith("/productos/"):\n        texto = ruta.removeprefix("/productos/")\n        if texto.isascii() and texto.isdecimal() and len(texto) <= 18:\n            ficha = buscar(db, int(texto))\n            if ficha is not None:\n                return 200, ficha\n\n    if ruta == "/productos":\n        return 405, {"error": "Usa GET o POST"}'},
 {title:'Demostrar que funciona',question:'¿Qué evidencia puede repetir alguien que revisa tu proyecto?',lesson:'Las pruebas incluidas levantan un servidor en un puerto libre, envían peticiones HTTP y comparan estados, campos y contenido. Usan un archivo SQLite temporal. Una prueba apaga y vuelve a abrir el servidor sobre ese mismo archivo antes de leer los productos.',
  steps:['Ejecuta las pruebas. Si aparece REVISAR, busca ese nombre en la lista del informe y vuelve al paso correspondiente. Ejecútalas otra vez después de cada cambio.','Desde el botón «Importar informe», selecciona informe-aula.json, generado junto al programa. El mapa asocia los resultados al código que se probó.','Entrega tu catalogo.py y un README breve con instrucciones, un ejemplo de entrada y salida, y cómo ejecutar las pruebas. Te ayudará a explicar el proyecto en una entrevista o revisión.'],
  idea:'Tener todas las pruebas en verde demuestra los casos escritos. Para un siguiente proyecto podrías añadir pruebas para un caso nuevo, autenticación o concurrencia. El servidor de este taller está destinado a práctica en tu equipo.',
  tryIt:'Propón un requisito nuevo, por ejemplo filtrar artículos con stock disponible. Dibuja dos filas de prueba y el resultado esperado antes de modificar el código.',
  commands:['catalogo.py probar'],target:'12 comprobaciones por HTTP',sample:'OK crear\nOK validar\nOK persistencia'}
];
let jrCommandPlatform='posix',jrPendingReport=null;
function jrRememberCode(p,next){
  if(p.code!==next&&p.code.trim()!==JR.project.start.trim()&&!p.alternates.includes(p.code))p.alternates.push(p.code);
  p.code=next;p.updated=Date.now();
}
function viewApiProject(){
  const p=state.academy.junior.project,step=jrWorkshopSteps[p.step],unit=jrUnit('apis');
  shellView('<article class="jr-page jr-workshop"><a href="#/etapa/5">← Volver a la etapa final</a>'+'<header class="jr-header"><div><div class="kicker">Proyecto de desarrollo backend</div><h1>Construye tu primera API</h1><p class="lead">Una tienda de cuadernos necesita crear productos, consultarlos y conservar el stock al apagar el servidor. Tú escribes las rutas del catálogo.</p></div><img class="jr-hero-photo" src="'+JR.photo+'" alt="Portátil y cuadernos de una tienda cuyo inventario se va a registrar."></header>'+
    '<div class="jr-bases">Bases para repasar <a href="#/ruta/python">Python</a> · <a href="#/ruta/datos">Datos</a> · <a href="#/ruta/apis">APIs</a> · <a href="#/sala/primera-terminal">Terminal</a></div>'+
    '<div class="jr-stepnav" role="group" aria-label="Etapas del proyecto">'+jrWorkshopSteps.map((s,i)=>'<button data-project-step="'+i+'" aria-pressed="'+(i===p.step)+'"><small>Paso '+(i+1)+'</small>'+esc(s.title)+'</button>').join('')+'</div>'+
    '<div class="jr-project-grid"><section class="jr-panel"><div class="kicker">Paso '+(p.step+1)+' de 5</div><h2>'+esc(step.question)+'</h2><p>'+esc(step.lesson)+'</p><div class="jr-contract"><b>'+esc(step.target)+'</b><pre>'+esc(step.sample)+'</pre></div><ol class="jr-instructions">'+step.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><p>'+esc(step.idea)+'</p>'+
    '<div class="jr-terminal"><div class="jr-chips"><button class="chip" data-platform="posix" aria-pressed="'+(jrCommandPlatform==='posix')+'">macOS / Linux</button><button class="chip" data-platform="win" aria-pressed="'+(jrCommandPlatform==='win')+'">Windows</button></div><pre class="jr-code" id="jr-commands"></pre></div>'+
    '<p class="jr-try"><b>Pruébalo</b> '+esc(step.tryIt)+'</p>'+(step.snippet?'<details class="jr-source"><summary>Ver una implementación de este paso</summary><pre class="jr-code">'+esc(step.snippet)+'</pre></details>':'')+
    (p.step===0?'<details class="jr-source"><summary>Cómo abrir la terminal y resolver problemas de inicio</summary><p>En Windows puedes abrir la carpeta del archivo y elegir «Abrir en Terminal». En macOS o Linux abre Terminal, escribe cd seguido de un espacio y arrastra la carpeta a la ventana. Pulsa Intro. cd cambia la carpeta de trabajo.</p><p>Si el comando de versión no funciona, instala <a target="_blank" rel="noopener noreferrer" href="https://www.python.org/downloads/">Python</a> y vuelve a abrir la terminal. Si el archivo descargado tiene un sufijo, guárdalo como catalogo.py. Si el puerto 8000 ya se usa, añade --puerto 8001 al iniciar servidor y cliente, y abre esa dirección en el navegador.</p></details>':'')+
    '</section><section class="jr-editor"><h2>Tu código en Python</h2><label for="jr-source-editor">Función atender · editable</label><textarea id="jr-source-editor" spellcheck="false" maxlength="32000">'+esc(p.code)+'</textarea><p class="small muted">Se guarda en este navegador. La descarga reúne tu función, el servidor, SQLite, un cliente y las pruebas en un solo archivo. Python lo ejecuta en tu equipo.</p><button class="btn" id="jr-project-download">Descargar mi catalogo.py</button>'+
    '<details class="jr-source"><summary>Consultar una solución completa</summary><pre class="jr-code">'+esc(JR.project.reference)+'</pre><button class="btn outline smallbtn" id="jr-reference-download">Descargar la referencia para comparar</button></details>'+
    (p.alternates.length?'<details class="jr-source"><summary>Recuperar otro borrador guardado</summary><label>Versión<select id="jr-draft-choice">'+p.alternates.map((_,i)=>'<option value="'+i+'">Borrador '+(i+1)+'</option>').join('')+'</select></label><pre id="jr-draft-preview" class="jr-code"></pre><button class="btn outline smallbtn" id="jr-restore-draft">Usar este borrador y conservar el actual</button></details>':'')+
    '</section></div><section class="jr-panel" id="jr-evidence"><h2>Pruebas de tu catálogo</h2><div id="jr-report-summary" aria-live="polite"></div><label for="jr-import-report" class="btn outline smallbtn">Importar informe de Python</label><input class="academy-sr-only" id="jr-import-report" type="file" accept=".json,application/json"><div id="jr-report-notice" role="status"></div>'+
    '<details class="jr-source"><summary>Ver qué comprueba cada caso</summary><ul>'+JR.tests.map(([id,title])=>'<li><code>'+id+'</code> · '+esc(title)+'</li>').join('')+'</ul></details></section>'+
    '<div class="btn-row">'+(p.step>0?'<button class="btn outline" data-project-step="'+(p.step-1)+'">← Paso anterior</button>':'')+(p.step<4?'<button class="btn" data-project-step="'+(p.step+1)+'">Siguiente paso →</button>':'<a class="btn" href="#/certificado">Ver mi certificado →</a>')+'</div>'+jrCareerNote()+'</article>');
  const drawCommands=()=>{$('#jr-commands').textContent=step.commands.map(c=>(jrCommandPlatform==='win'?'py -3 ':'python3 ')+c).join('\n');};
  $$('[data-platform]').forEach(b=>b.onclick=()=>{jrCommandPlatform=b.dataset.platform;$$('[data-platform]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawCommands();});drawCommands();
  $$('[data-project-step]').forEach(b=>b.onclick=()=>{p.step=Number(b.dataset.projectStep);p.updated=Date.now();save();viewApiProject();$('.jr-stepnav').scrollIntoView({block:'start'});});
  const summary=$('#jr-report-summary'),note=$('#jr-report-notice'),editor=$('#jr-source-editor');
  function showReport(){
    if(!p.report){summary.textContent='Pendiente de ejecución. Ejecuta el modo probar y carga el archivo informe-aula.json.';return;}
    if(p.report.codigo!==p.code.trim()){summary.textContent='El código ha cambiado desde el último informe. Ejecuta las pruebas sobre esta versión para actualizar el resultado.';return;}
    const n=jrTestCount();
    summary.innerHTML='<p><strong>'+n+'/'+JR.tests.length+' comprobaciones superadas</strong> en el informe de tu ejecución local.</p><ul class="jr-test-grid">'+JR.tests.map(([id,title])=>'<li class="'+(p.report.casos[id]?'pass':'retry')+'">'+(p.report.casos[id]?'✓ ':'↺ ')+esc(title)+'</li>').join('')+'</ul>';
  }
  showReport();
  editor.oninput=()=>{p.code=editor.value;p.updated=Date.now();jrPendingReport=null;note.textContent='';save();showReport();};
  function download(code,name){academyDownload(name,JR.project.base.replace('__CODIGO_DEL_ALUMNO__',()=>code.trimEnd()),'text/x-python;charset=utf-8');}
  $('#jr-project-download').onclick=()=>download(p.code,'catalogo.py');
  $('#jr-reference-download').onclick=()=>download(JR.project.reference,'catalogo_referencia.py');
  const refreshDraft=()=>{$('#jr-draft-preview').textContent=p.alternates[Number($('#jr-draft-choice').value)];};
  if($('#jr-draft-choice')){$('#jr-draft-choice').onchange=refreshDraft;refreshDraft();$('#jr-restore-draft').onclick=()=>{const [version]=p.alternates.splice(Number($('#jr-draft-choice').value),1);jrRememberCode(p,version);save();viewApiProject();};}
  $('#jr-import-report').onchange=async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{
      if(file.size>220000)throw new Error();
      const report=jrReport(JSON.parse(await file.text()));
      if(!report)throw new Error();
      if(report.codigo===p.code.trim()){p.report=report;p.updated=Date.now();save();showReport();note.textContent='Informe asociado a tu código.';}
      else {
        jrPendingReport=report;
        note.innerHTML='<p>Este informe corresponde a otro código, por ejemplo una versión que editaste en tu equipo. Puedes revisar esa función y traerla junto con el resultado.</p><details><summary>Leer la función del informe</summary><pre class="jr-code">'+esc(report.codigo)+'</pre></details><button class="btn outline" id="jr-take-report">Importar esta versión y conservar mi borrador</button>';
        $('#jr-take-report').onclick=()=>{if(!jrPendingReport)return;jrRememberCode(p,jrPendingReport.codigo);p.report=jrPendingReport;jrPendingReport=null;save();viewApiProject();};
      }
    }catch{note.textContent='Ese archivo no es un informe completo del catálogo. Selecciona informe-aula.json generado por el comando probar.';}
    e.target.value='';
  };
}

const fieldLogo="data:image/png;base64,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";
const fieldPython="\"\"\"Lince \u00b7 Cuatro pr\u00e1cticas en tu equipo. Requiere Python 3.9 o posterior.\nEdita una funci\u00f3n y ejecuta: python3 pruebas_lince.py 1  (o 2, 3, 4).\nEn Windows: py -3 pruebas_lince.py 1. Guarda cada informe junto al archivo.\n\"\"\"\nimport json\nimport sys\nimport socket\nimport threading\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom pathlib import Path\nfrom urllib.request import urlopen\n\n# PASO 1. Calcula lo que queda despu\u00e9s de vender. Prueba 10 unidades y 3 ventas.\ndef stock_restante(inicial, vendido):\n    return inicial  # Cambia esta expresi\u00f3n.\n\n# PASO 2. Cada cantidad llega como texto. Convierte cada una con int y suma.\ndef total_unidades(cantidades):\n    return 0  # Prueba con [\"2\", \"3\"] y despu\u00e9s con una lista vac\u00eda.\n\n# PASO 3. El cat\u00e1logo local del ejercicio escucha en un puerto libre.\n# Completa la direcci\u00f3n (equipo, puerto) con el puerto que recibe la funci\u00f3n.\ndef leer_saludo(equipo, puerto):\n    destino = (equipo, 0)  # Sustituye el cero.\n    with socket.create_connection(destino, timeout=2) as cliente:\n        with cliente.makefile(\"rb\") as entrada:\n            return entrada.readline().decode(\"utf-8\").strip()\n\n# PASO 4. Lee la ficha solicitada. La ruta es /productos/ seguida de su n\u00famero.\ndef consultar_producto(base, numero):\n    ruta = \"/carta\"  # Construye la ruta usando str(numero).\n    with urlopen(base + ruta, timeout=3) as respuesta:\n        return json.load(respuesta)[\"nombre\"]\n\n# A partir de aqu\u00ed est\u00e1n las comprobaciones. Puedes leerlas para ver los casos.\ndef comprobar(obtenido, esperado):\n    if obtenido != esperado:\n        raise ValueError(f\"Se esperaba {esperado!r} y tu funci\u00f3n devolvi\u00f3 {obtenido!r}.\")\n    print(f\"Correcto: {obtenido!r}\")\n\nclass Catalogo(BaseHTTPRequestHandler):\n    def do_GET(self):\n        nombres = {\"/productos/7\": \"Cuaderno\", \"/productos/9\": \"L\u00e1piz\"}\n        if self.path not in nombres:\n            self.send_error(404)\n            return\n        body = json.dumps({\"nombre\": nombres[self.path]}).encode()\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, *args):\n        pass\n\ndef probar(paso):\n    if paso == 1:\n        for inicial, vendido in [(10, 3), (4, 0), (2, 2)]:\n            comprobar(stock_restante(inicial, vendido), inicial - vendido)\n    elif paso == 2:\n        for valores, esperado in [([\"2\", \"3\"], 5), ([\"10\", \"1\"], 11), ([], 0)]:\n            comprobar(total_unidades(valores), esperado)\n    elif paso == 3:\n        with socket.socket() as servidor:\n            servidor.bind((\"127.0.0.1\", 0))\n            servidor.listen()\n            servidor.settimeout(3)\n            def saludar():\n                try:\n                    cliente, _ = servidor.accept()\n                    with cliente:\n                        cliente.sendall(b\"CATALOGO LISTO\\n\")\n                except OSError:\n                    pass\n            hilo = threading.Thread(target=saludar, daemon=True)\n            hilo.start()\n            print(\"Servicio de prueba en\", servidor.getsockname())\n            comprobar(leer_saludo(*servidor.getsockname()), \"CATALOGO LISTO\")\n    else:\n        with HTTPServer((\"127.0.0.1\", 0), Catalogo) as servidor:\n            hilo = threading.Thread(target=servidor.serve_forever, daemon=True)\n            hilo.start()\n            try:\n                base = f\"http://127.0.0.1:{servidor.server_port}\"\n                for numero, esperado in [(7, \"Cuaderno\"), (9, \"L\u00e1piz\")]:\n                    comprobar(consultar_producto(base, numero), esperado)\n            finally:\n                servidor.shutdown()\n                hilo.join()\n\nif __name__ == \"__main__\":\n    if len(sys.argv) != 2 or sys.argv[1] not in (\"1\", \"2\", \"3\", \"4\"):\n        sys.exit(\"Indica el paso. Ejemplo: python3 pruebas_lince.py 1\")\n    paso = int(sys.argv[1])\n    try:\n        probar(paso)\n    except Exception as error:\n        sys.exit(f\"Revisa el paso {paso}: {error}\")\n    informe = {\"curso\": \"lince-api-v1\", \"paso\": paso, \"superado\": True}\n    destino = Path(__file__).resolve().with_name(f\"lince-paso-{paso}.json\")\n    destino.write_text(json.dumps(informe), encoding=\"utf-8\")\n    print(\"Importa este informe en Lince:\", destino)\n";
const fieldCertificateCSS=".field-diploma{box-sizing:border-box;max-width:900px;margin:20px auto;padding:clamp(24px,5vw,65px);border:5px double #9c783c;background:#faf6eb;color:#203a2b;text-align:center;font-family:Georgia,serif}.field-diploma img{width:85px;height:85px;object-fit:contain}.field-diploma>div,.field-diploma small{font:600 13px/1.5 system-ui;letter-spacing:.07em}.field-diploma h1{font:normal clamp(27px,4vw,46px)/1.12 Georgia;margin:26px 0}.field-diploma h2{font:italic 38px/1.2 Georgia;overflow-wrap:anywhere;margin:15px auto;color:#224433}.field-diploma p{font-size:17px;line-height:1.65;max-width:60ch;margin:14px auto}.field-diploma small{display:block;margin-top:28px}\n@media print{@page{size:A4 landscape;margin:15mm}.field-diploma{max-width:none;width:100%;margin:0;padding:12mm;border:4px double #795921;break-inside:avoid}.field-diploma img{width:20mm;height:20mm}.field-diploma h1{margin:5mm 0}.field-diploma small{margin-top:5mm}body{margin:0}}\n";
const fieldTests=[
 {task:'Corrige el cálculo de existencias después de una venta.',change:'En stock_restante, usa las dos cantidades que recibe la función para devolver cuántas unidades quedan.',expected:'Para 10 unidades y 3 ventas debe devolver 7. Para 2 y 2 debe devolver 0.',hint:'Si ves 10 en vez de 7, la función sigue devolviendo el inventario inicial.'},
 {task:'Suma cantidades recibidas como texto desde un formulario.',change:'En total_unidades, empieza en cero. Recorre cantidades, convierte cada valor con int() y añade el resultado al total.',expected:'Con ["2", "3"] el resultado debe ser el número 5. Con una lista vacía debe ser 0.',hint:'Si Python muestra TypeError, comprueba que convertiste cada cadena antes de sumar.'},
 {task:'Conecta un cliente a un servicio TCP en tu propio equipo.',change:'En leer_saludo, utiliza el parámetro puerto para elegir el servicio. El archivo inicia un servidor temporal en 127.0.0.1 y muestra su puerto.',expected:'Tu cliente debe recibir CATALOGO LISTO. Cada ejecución puede usar un puerto diferente.',hint:'Si aparece conexión rechazada, revisa el número de puerto. El sistema elige uno libre cada vez.'},
 {task:'Consulta dos productos de un servidor HTTP local.',change:'En consultar_producto, forma la ruta con /productos/ y el número convertido a texto. El servidor de prueba se abre y cierra automáticamente.',expected:'La ficha 7 debe devolver Cuaderno y la ficha 9, Lápiz.',hint:'Un 404 significa que el servidor recibió la petición y no encontró esa ruta. Compara las barras y el número.'},
 {task:'Prueba el catálogo que programaste y comprueba que los datos sobreviven al reinicio.',change:'Descarga catalogo.py desde el taller con tus rutas completadas. En la primera terminal arranca el servidor y en una segunda ejecuta el cliente para crear y consultar productos.',expected:'El informe de tu código debe mostrar 12/12, incluida la lectura del producto después de reiniciar.',hint:'Si cambias la función después de importar el informe, ejecuta de nuevo las pruebas e importa el resultado de esa versión.'}
];
function fieldSteps(){
  return courseSections().map((s,i)=>{
    const local=i===4?jrTestCount()===JR.tests.length:!!state.academy.junior.field[i+1];
    return {...s,number:i+1,test:fieldTests[i],local,done:local&&s.items.every(item=>item.done)};
  });
}
function viewApiPath(){
  const stages=fieldSteps(),next=stages.find(s=>!s.done),count=stages.filter(s=>s.done).length;
  const current=next?.items.find(i=>!i.done);
  shellView('<article class="jr-page field-route"><header class="field-mast"><img src="'+fieldLogo+'" alt=""><div><span>Desarrollo de sistemas · '+count+'/5 etapas</span><h1>De cero a tu primera API</h1><p>Primero estudia la idea. Luego cambia algo en tu equipo y comprueba el resultado. Cada etapa prepara la siguiente.</p><a class="btn" href="'+esc(current?.url||(next?'#/prueba/'+next.number:'#/certificado'))+'">'+(next?'Etapa '+next.number+' · '+esc(current?.title||'Probar en mi equipo'):'Obtener mi certificado')+'</a></div></header>'+
    stages.map(s=>'<details class="field-stage" '+(s===next?'open':'')+'><summary><b>'+s.number+'</b><strong>'+esc(s.title)+'</strong><small>'+(s.done?'✓ Completa':s===next?'Estás aquí':'Ver etapa')+'</small></summary><div><p>'+esc(s.why)+'</p>'+simulationLink(simulationForStage(s.number))+(s.number===4?productMissionLink():'')+(s.number===3||s.number===4?'<a class="camp-context" href="#/etapa/'+s.number+'">Casos guiados de '+(s.number===3?'redes y sockets':'APIs')+' →</a>':'')+'<ol>'+s.items.map(i=>'<li><a href="'+esc(i.url)+'">'+esc(i.title)+'</a><span>'+(i.done?'✓ Completada':'Actividad')+'</span></li>').join('')+'</ol><section class="field-evidence"><strong>'+(s.local?'✓ ':'')+'Prueba en tu equipo</strong><p>'+esc(s.test.task)+'</p><a href="#/prueba/'+s.number+'">Instrucciones y resultado esperado</a><small>+'+(s.number===5?80:30)+' puntos una vez</small></section></div></details>').join('')+
    '<footer class="lx-bottom"><a href="#/simular">Simuladores y seguridad defensiva</a><a href="#/certificado">Certificado · Ver mis requisitos</a><a href="#/ruta/temas">Explorar los 11 temas y sus salas</a></footer></article>');
}
function viewFieldTest(id){
  const s=fieldSteps()[Number(id)-1];if(!s)return navigate('#/ruta');
  const last=s.number===5,base=last?'catalogo.py':'pruebas_lince.py',args=last?' probar':' '+s.number;
  shellView('<article class="jr-page field-test"><a href="#/ruta">← Ruta de cinco etapas</a><p class="kicker">Etapa '+s.number+' · '+esc(s.title)+'</p><h1>Prueba en tu equipo</h1><p class="lead">'+esc(s.test.task)+'</p><ol class="field-manual"><li><h2>Prepara tu carpeta</h2><p>Necesitas Python 3.9 o posterior. Crea una carpeta para estas prácticas y abre una terminal en ella. Guarda el archivo allí. Puedes editarlo con un editor de texto o de código.</p>'+
    (last?'<a class="btn" href="#/mi-api">Abrir el taller y descargar mi catálogo</a>':'<button class="btn" id="field-download">Descargar pruebas_lince.py</button><p>El archivo contiene las cuatro primeras prácticas. Conserva tu copia al pasar de etapa.</p>')+'</li><li><h2>Haz el cambio</h2><p>'+esc(s.test.change)+'</p></li><li><h2>Ejecuta y compara</h2><label>Sistema <select id="field-os"><option value="python3">macOS o Linux</option><option value="py -3">Windows</option></select></label><pre class="jr-code" id="field-command"></pre><p>'+esc(s.test.expected)+'</p><details><summary>Si la prueba falla</summary><p>'+esc(s.test.hint)+'</p></details></li><li><h2>Guarda la evidencia</h2>'+
    (last?'<p>Importa informe-aula.json en el taller. Lince comprueba que el informe pertenece a la función que tienes guardada.</p><a class="btn" href="#/mi-api">Importar en el taller</a>':'<p>Cuando pasen todos los casos, Python crea <code>lince-paso-'+s.number+'.json</code> en la carpeta de tu archivo. Impórtalo aquí para registrar la práctica.</p><input id="field-import" type="file" accept=".json,application/json" aria-label="Importar informe de esta etapa">')+'<p role="status" id="field-status">'+(s.local?'✓ Prueba registrada.':'Pendiente de comprobación.')+'</p></li></ol><div class="lx-bottom"><a href="#/ruta">Volver a mi ruta</a><a href="#/certificado">Mi certificado</a></div></article>');
  const cmd=()=>{const py=$('#field-os').value;$('#field-command').textContent=(last?'# Terminal 1 · inicia el servidor\n'+py+' catalogo.py\n\n# Terminal 2 · abre el cliente\n'+py+' catalogo.py cliente\n\n# En la segunda terminal, al salir del cliente\n':'')+py+' '+base+args;};
  $('#field-os').onchange=cmd;cmd();
  if(last)return;
  $('#field-download').onclick=()=>academyDownload(base,fieldPython,'text/x-python;charset=utf-8');
  $('#field-import').onchange=async e=>{const file=e.target.files[0];if(!file)return;
    const notice=$('#field-status');try{
      if(file.size>32000)throw Error();
      const r=JSON.parse(await file.text());if(r.curso!=='lince-api-v1'||r.paso!==s.number||r.superado!==true)throw Error();
      const history=state.academy.junior.field,old=history[s.number];if(!old){history[s.number]=Date.now();save();}
      notice.textContent=old?'✓ Esta prueba ya estaba registrada.':'✓ Prueba registrada. Has ganado 30 puntos.';
    }catch{notice.textContent='Selecciona el informe correcto del paso '+s.number+' generado al superar sus pruebas.';}
    e.target.value='';
  };
}
function certFace(record){
  const date=new Intl.DateTimeFormat('es',{dateStyle:'long'}).format(record.at);
  return '<div class="field-diploma"><img src="'+fieldLogo+'" alt="Lince"><div>SHINOBI · FORMACIÓN TECNOLÓGICA</div><h1>Certificado de finalización</h1><p>Otorgado a</p><h2>'+esc(record.name)+'</h2><p>por completar el recorrido <strong>De cero a tu primera API</strong>, realizar cuatro prácticas en su equipo y presentar un informe con las doce comprobaciones del catálogo superadas.</p><small>Emitido el '+esc(date)+' · Registro local de aprendizaje de Shinobi</small></div>';
}
function viewCertificate(){
  const stages=fieldSteps(),j=state.academy.junior,ready=stages.every(s=>s.done),record=j.certificate;
  shellView('<article class="jr-page field-cert"><a href="#/ruta">← Mi ruta</a>'+(record?certFace(record)+'<div class="btn-row"><button class="btn" id="field-print">Imprimir o guardar como PDF</button><button class="btn outline" id="field-export">Descargar certificado HTML</button></div>':'<h1>Mi certificado Lince</h1><p>Se desbloquea al completar las cinco etapas y sus pruebas locales. Al emitirlo recibirás 100 puntos.</p>')+'<ol class="field-checklist">'+stages.map(s=>'<li><strong>'+s.number+'. '+esc(s.title)+'</strong><span>'+s.items.filter(x=>x.done).length+'/'+s.items.length+' actividades · '+(s.local?'✓ Prueba registrada':'Prueba pendiente')+'</span><a href="'+esc(s.items.find(i=>!i.done)?.url||'#/prueba/'+s.number)+'">'+(s.done?'Revisar':'Continuar')+'</a></li>').join('')+'</ol>'+
    (!record&&ready?'<form id="field-issue"><label>Nombre que aparecerá en tu certificado<input required maxlength="80" id="field-name" autocomplete="name"></label><button class="btn">Emitir certificado</button></form>':'')+'</article>');
  if(!record&&ready)$('#field-issue').onsubmit=e=>{e.preventDefault();const name=$('#field-name').value.trim();if(!name){$('#field-name').focus();return;}if(!fieldSteps().every(s=>s.done))return;
    j.certificate={version:1,name,at:Date.now()};save();viewCertificate();};
  if(record){$('#field-print').onclick=()=>window.print();
    $('#field-export').onclick=()=>academyDownload('certificado-lince.html','<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Certificado Shinobi</title><style>'+fieldCertificateCSS+'</sty'+'le><main>'+certFace(record)+'</main></html>','text/html;charset=utf-8');}
}
const fieldExtra={
 fundamentos:['Caja en centavos','Calcula el cambio de pagar 50 reales por tres artículos de 12,50. Trabaja en centavos y cambia la cantidad para repetir la prueba.','print(5000 - 3 * 1250)','1250 centavos de cambio.'],
 logica:['Una regla de venta','Comprueba la condición con existencias y sin ellas.','for stock in (0, 1):\n    for publicado in (False, True):\n        print(stock, publicado, stock > 0 and publicado)','Solo 1 True produce True.'],
 algoritmos:['Seguir una suma','Observa el total tras cada venta y añade otra a la lista.','total = 0\nfor venta in [2, 4, 6]:\n    total += venta\n    print(total)','Las tres líneas muestran 2, 6 y 12.'],
 python:['Texto de un formulario','Comprueba los dos tipos antes de calcular la cantidad total.','entrada = "12"\nprint(type(entrada).__name__, type(int(entrada)).__name__)\nprint(int(entrada) + 3)','str int y, debajo, 15.'],
 datos:['Consultar una tabla SQLite','Crea una base temporal en memoria, añade dos clientes y pide los nombres de quienes tengan al menos 18 años.','import sqlite3\nwith sqlite3.connect(":memory:") as db:\n    db.execute("CREATE TABLE clientes(nombre TEXT, edad INTEGER)")\n    db.executemany("INSERT INTO clientes VALUES (?,?)", [("Ana",17),("Bea",18)])\n    print(db.execute("SELECT nombre FROM clientes WHERE edad >= 18").fetchall())',"[('Bea',)]"],
 redes:['Comprobar una dirección','Lee el puerto que el sistema asigna a un socket TCP de tu equipo.','import socket\nwith socket.socket() as s:\n    s.bind(("127.0.0.1", 0))\n    print(s.getsockname())','Una pareja con 127.0.0.1 y un número de puerto mayor que cero.'],
 apis:['Consultar una ficha de tu catálogo','Arranca catalogo.py y usa su cliente para crear el primer producto. En otra terminal ejecuta este archivo; cambia 1 por el identificador obtenido.','import json\nfrom urllib.request import urlopen\nwith urlopen("http://127.0.0.1:8000/productos/1", timeout=3) as r:\n    print(r.status, json.load(r))','Estado 200 y los datos que guardaste. Si no hay producto con ese número, recibirás 404.'],
 oficio:['Probar una condición límite','Escribe un caso con cero unidades y otro con una cantidad negativa. Cambia >= por > para observar qué prueba falla.','import unittest\nclass Stock(unittest.TestCase):\n    def test_cero_es_valido(self):\n        self.assertTrue(0 >= 0)\n    def test_negativo(self):\n        self.assertFalse(-1 >= 0)\nunittest.main()','Dos pruebas correctas con OK. Al cambiar la primera comparación, falla la prueba de cero.'],
 representacion:['Leer y escribir en binario','Convierte diez en binario y recupera el entero a partir de esas cifras.','bits = format(10, "04b")\nprint(bits, int(bits, 2))','1010 10.'],
 sistemas:['Recuperar una copia','Crea un informe en una carpeta temporal y comprueba que su copia tiene el mismo contenido.','from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport shutil\nwith TemporaryDirectory() as carpeta:\n    original = Path(carpeta) / "informe.txt"\n    original.write_text("ventas: 120", encoding="utf8")\n    copia = Path(shutil.copy(original, original.with_suffix(".bak")))\n    print(copia.read_text(encoding="utf8"))','ventas: 120. La carpeta de prueba se limpia al terminar.'],
 c:['Compilar un programa en C','Guarda el programa como prueba.c. Con GCC instalado, ejecuta gcc prueba.c -o prueba y luego ./prueba en macOS o Linux, o .\\prueba.exe en PowerShell.','#include <stdio.h>\nint main(void) {\n    printf("%d\\n", 7 / 2);\n    return 0;\n}','3. Para comparar, cambia la salida a printf("%.1f\\n", 7.0 / 2.0) y vuelve a compilar.']
};
function fieldThemeGuide(id){
  const [title,task,source,expected]=fieldExtra[id];
  return '<details class="field-theme"><summary>En tu equipo · '+esc(title)+'</summary><p>'+esc(task)+'</p>'+(id==='c'?'':'<p>Guarda este código como prueba.py y abre la terminal en esa carpeta. Ejecuta <code>python3 prueba.py</code> o, en Windows, <code>py -3 prueba.py</code>.</p>')+'<pre class="jr-code">'+esc(source)+'</pre><p><strong>Resultado esperado</strong> · '+esc(expected)+'</p></details>';
}
function fieldTrail(){
  const here=location.hash;
  if(!/^#\/(leccion|taller|apis|mi-api)(\/|$)/.test(here))return '';
  const stage=fieldSteps().find(s=>s.items.some(i=>i.url===here));
  if(!stage)return '';
  return '<nav class="field-trail" aria-label="Etapa de la ruta"><a href="#/ruta">← Mi ruta</a><span>Etapa '+stage.number+' de 5 · '+esc(stage.title)+'</span><a href="#/prueba/'+stage.number+'">Probar en mi equipo</a></nav>';
}

const linceLocalTcp="\"\"\"Lince: demuestra una conexi\u00f3n TCP local desde dos terminales.\"\"\"\nimport argparse\nimport socket\n\nHOST = \"127.0.0.1\"\nSALUDO = b\"CATALOGO LISTO\\n\"\n\n\ndef servir(puerto):\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as escucha:\n        escucha.bind((HOST, puerto))\n        escucha.listen()\n        escucha.settimeout(90)\n        print(f\"Escuchando en {HOST}:{puerto}. Abre el cliente en otra terminal.\", flush=True)\n        sock, _ = escucha.accept()\n        with sock:\n            sock.sendall(SALUDO)\n\n\ndef leer(puerto):\n    with socket.create_connection((HOST, puerto), timeout=3) as sock:\n        with sock.makefile(\"rb\") as entrada:\n            print(entrada.readline(128).decode(\"utf-8\").strip())\n\n\nif __name__ == \"__main__\":\n    parser = argparse.ArgumentParser(description=__doc__)\n    parser.add_argument(\"modo\", choices=(\"servidor\", \"cliente\"))\n    parser.add_argument(\"puerto\", nargs=\"?\", type=int, default=8050)\n    args = parser.parse_args()\n    if not 1024 <= args.puerto <= 65535:\n        parser.error(\"El puerto debe estar entre 1024 y 65535.\")\n    try:\n        if args.modo == \"servidor\":\n            servir(args.puerto)\n        else:\n            leer(args.puerto)\n    except OSError as error:\n        parser.exit(1, f\"No se complet\u00f3 la conexi\u00f3n: {error}\\n\")\n";
const linceNotion = 'https://app.notion.com/p/425bbcdb1e4981f78a46d98651c93b65';
const simulations = {
  inventario: {title:'Calcula el inventario', topic:'Instrucciones y variables', lesson:'#/leccion/c1', stage:1,
    idea:'Separa entrada, cálculo y salida. Convierte las cajas a unidades antes de sumarlas con lo que ya tienes.',
    mission:'Empieza con 8 unidades, recibe 2 cajas de 4 y vende 3. Predice cuántas quedan.'},
  cantidades: {title:'Sigue la suma en Python', topic:'Python', lesson:'#/leccion/e3', stage:2,
    idea:'Un formulario suele entregar texto. int() convierte texto con cifras en un número que se puede sumar. Una palabra como «dos» provoca ValueError, el error de un valor que no se puede convertir.',
    mission:'Prueba la lista de textos ["8", "0", " 2 "]. Predice el total antes de convertir y sumar.'},
  conexion: {title:'Conecta el cliente al servicio', topic:'Redes', lesson:'#/taller/socket', stage:3,
    idea:'La IP identifica el destino y el puerto distingue el servicio. Un socket es el extremo de comunicación que usa el programa. sock es un nombre habitual para la variable que guarda ese objeto.',
    mission:'Estás en el mismo equipo que el catálogo. El servidor escucha en 127.0.0.1:8050. Configura el cliente y predice si recibirá el saludo.'},
  respuesta: {title:'Lee una respuesta HTTP', topic:'APIs', lesson:'#/apis/direccion', stage:4,
    idea:'Un punto de acceso indica dónde usar la API. La documentación suele identificar cada operación con su método y ruta. La respuesta trae un estado, cabeceras con información y, cuando corresponde, un cuerpo.',
    mission:'Consulta la ficha 7 y predice el código de estado. Luego cambia a un identificador que no exista y compara.'},
  datos: {title:'Comprueba qué queda al reiniciar', topic:'Catálogo y SQLite', lesson:'#/mi-api', stage:5,
    idea:'El programa pierde sus datos en memoria al detenerse. SQLite puede confirmar una escritura en un archivo que el programa abre de nuevo al arrancar.',
    mission:'Guarda un producto en SQLite, reinicia el proceso y predice si podrás volver a leerlo.'},
  integridad: {title:'Verifica una copia del inventario', topic:'Integridad', lesson:'#/leccion/j2',
    idea:'SHA-256 obtiene una huella digital de los bytes de un archivo. Al compararla con una referencia que ya conoces, puedes detectar cambios. Una coincidencia por sí sola no indica quién hizo la copia.',
    mission:'Cambia stock=8 por stock=5, compara la huella, restaura la copia y verifica si coincide con la referencia inicial.'},
  firewall: {title:'Aplica una regla de firewall', topic:'Protección de redes', lesson:'#/taller/direccion',
    idea:'Un firewall decide qué tráfico deja pasar. Este modelo comprueba la regla por origen, destino, protocolo y puerto. Si no coincide, registra el bloqueo.',
    mission:'Permite TCP desde Fedora hacia el catálogo de Ubuntu en el puerto 8000. Después prueba el mismo equipo en el puerto 8001, que debe quedar bloqueado.'},
  registros: {title:'Distingue un evento de una alerta', topic:'Análisis de registros', lesson:'#/taller/incidente',
    idea:'Un registro describe un hecho. Un SIEM, como Wazuh, reúne registros y usa reglas para buscar hechos relacionados. Una alerta pide que revises la evidencia.',
    mission:'Configura una regla que alerte tras tres bloqueos de un mismo origen en 60 segundos. Comprueba que se active para Fedora y que el bloqueo aislado de otro cliente quede fuera.'}
};

function simulationLink(id){
  const sim=simulations[id];
  const done=Boolean(state.academy.junior.simulations[id]);
  return '<a class="ls-link" href="#/simular/'+id+'"><span>'+esc(sim.title)+'</span><small>'+(done?'✓ Reto superado':'Abrir simulador · +10 pts')+'</small></a>';
}
function simulationForStage(number){
  return Object.keys(simulations).find(id=>simulations[id].stage===number);
}
function simulationLessonLink(){
  const route=location.hash;
  const id=Object.keys(simulations).find(id=>simulations[id].lesson===route);
  return id ? '<aside class="ls-class">'+simulationLink(id)+'</aside>' : '';
}
function viewSimulationList(){
  const ids=Object.keys(simulations);
  shellView(`<article class="jr-page ls-page">
    <header class="field-mast"><img src="${fieldLogo}" alt=""><div><h1>Simuladores de Shinobi</h1><p>Cambia una entrada, predice el resultado y comprueba lo que sucede. Cada reto suma 10 puntos la primera vez que lo superas.</p><a href="#/ruta">Volver a mi ruta</a></div></header>
    <h2>Del inventario al catálogo</h2><div class="ls-index">${ids.filter(id=>simulations[id].stage).map(simulationLink).join('')}</div>
    <h2>Después del catálogo · Seguridad defensiva</h2><p>Comprueba que tus datos sigan íntegros, decide qué tráfico puede llegar al servicio y aprende a leer un bloqueo en los registros.</p>
    <div class="ls-index">${ids.filter(id=>!simulations[id].stage).map(simulationLink).join('')}</div>
    <details class="ls-theory"><summary>Qué controla cada herramienta</summary>
      <dl class="ls-definitions">
        <dt>Confidencialidad</dt><dd>Define quién puede leer. Usa permisos y cifrado cuando corresponda.</dd>
        <dt>Integridad</dt><dd>Permite verificar si los datos cambiaron. Un hash compara bytes con una referencia confiable.</dd>
        <dt>Disponibilidad</dt><dd>Mide si el servicio responde cuando hace falta. Una copia restaurable ayuda a recuperarlo y una instancia alternativa puede mantenerlo operativo.</dd>
        <dt>IDS e IPS</dt><dd>Un IDS detecta y genera avisos. Un IPS se sitúa en el camino del tráfico y puede bloquear aquello que coincide con su política.</dd>
        <dt>DLP</dt><dd>Aplica políticas para evitar que salgan datos sensibles, por ejemplo un archivo clasificado como privado.</dd>
        <dt>SIEM</dt><dd>Centraliza eventos y cruza indicios. Una regla puede agrupar varios bloqueos por origen y ventana de tiempo.</dd>
        <dt>NAT</dt><dd>Traduce direcciones y, en algunos casos, puertos. El firewall aplica la política de acceso.</dd>
      </dl>
    </details>
    <p><a href="${linceNotion}" target="_blank" rel="noreferrer">Guía de Notion · del catálogo a OPNsense y Wazuh ↗</a></p>
  </article>`);
}
function labSelect(name,label,options){
  return '<label>'+esc(label)+'<select name="'+name+'">'+options.map(([value,text])=>'<option value="'+esc(value)+'">'+esc(text)+'</option>').join('')+'</select></label>';
}
function labInput(name,label,value,type='text',attrs=''){
  return '<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'></label>';
}
function labInt(name,label,value){
  return labInput(name,label,value,'number','required min="0" max="1000000" step="1"');
}
function labPredictions(name,options){
  return labSelect(name,'Tu predicción',[['','Elige un resultado'],...options]);
}
function labButton(label){
  return '<button class="btn" type="submit">'+esc(label)+'</button>';
}
function labResult(text,expected,prediction){
  if(!prediction)return text+'\n\nElige una predicción antes de volver a probar.';
  return text+'\n\n'+(expected===prediction?'✓ Tu predicción coincide.':'Tu predicción fue diferente. Cambia un dato o revisa la explicación y vuelve a probar.');
}
function labForm(host,fields,action,onSubmit){
  host.innerHTML='<form class="ls-form"><div class="ls-inputs">'+fields.join('')+'</div><div class="btn-row">'+labButton(action)+'</div></form>';
  host.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    onSubmit(Object.fromEntries(new FormData(e.currentTarget)));
  };
}
function viewSimulation(id){
  if(!Object.hasOwn(simulations,id))return viewSimulationList();
  const sim=simulations[id];
  shellView(`<article class="jr-page ls-page">
    <a href="#/simular">← Simuladores</a>
    <header class="ls-hero"><p class="kicker">${sim.stage?'Etapa '+sim.stage+' · ':''}${esc(sim.topic)}</p><h1>${esc(sim.title)}</h1><p>${esc(sim.idea)}</p><div class="ls-mission"><strong>Tu reto</strong><p>${esc(sim.mission)}</p></div></header>
    <div class="ls-workbench"><section class="ls-controls"><h2>Prueba tus datos</h2><div id="ls-controls"></div></section>
    <section class="ls-output"><h2>Resultado</h2><pre id="ls-result" aria-live="polite">Aquí podrás comparar el resultado con lo que esperabas.</pre></section></div>
    <p id="ls-reward" role="status">${state.academy.junior.simulations[id]?'✓ Reto registrado. Puedes repetirlo para repasar.':'Supera el reto para sumar 10 puntos.'}</p>
    <div class="ls-extra" id="ls-extra"></div>
    <div class="lx-bottom">${sim.stage?'<a class="btn" href="#/dominio/'+sim.stage+'">Continuar a la comprobación</a>':''}<a href="${sim.lesson}">Abrir la clase relacionada</a>${sim.stage?'<a href="#/prueba/'+sim.stage+'">Probar en mi equipo</a>':'<a href="'+linceNotion+'" target="_blank" rel="noreferrer">Consultar la guía de Notion ↗</a>'}</div>
  </article>`);
  const result=$('#ls-result'),reward=$('#ls-reward');
  function show(text,passed=false){
    result.textContent=text;
    if(!passed||state.academy.junior.simulations[id])return;
    state.academy.junior.simulations[id]=Date.now();
    if(save())reward.textContent='✓ Reto superado · +10 puntos';
    else delete state.academy.junior.simulations[id];
  }
  simulationActivities[id]($('#ls-controls'),show,$('#ls-extra'));
}

const simulationActivities = {
  inventario(host,show){
    labForm(host,[labInt('inicio','Inventario inicial',8),labInt('cajas','Cajas que llegan',2),
      labInt('unidades','Unidades por caja',4),labInt('venta','Unidades vendidas',3),
      labInput('prediccion','¿Cuántas unidades quedan?', '', 'number','step="1"')],'Calcular inventario',data=>{
      const {inicio,cajas,unidades,venta}=Object.fromEntries(['inicio','cajas','unidades','venta'].map(k=>[k,Number(data[k])]));
      const entrada=cajas*unidades, disponible=inicio+entrada;
      if(venta>disponible)return show('Disponible: '+disponible+' unidades. La venta pide '+venta+' y debe rechazarse para evitar existencias negativas.');
      const total=disponible-venta;
      const text=`Llegan ${cajas} × ${unidades} = ${entrada} unidades.\nHay ${inicio} + ${entrada} = ${disponible} unidades antes de vender.\nQuedan ${disponible} − ${venta} = ${total} unidades.`;
      const attempt=data.prediccion.trim(), correct=attempt!==''&&Number(attempt)===total;
      show(labResult(text,String(total),correct?String(total):attempt),correct&&inicio===8&&cajas===2&&unidades===4&&venta===3);
    });
  },
  cantidades(host,show){
    labForm(host,[labInput('cantidades','Textos separados por comas','8, 0, 2','text','maxlength="100"'),
      labInput('prediccion','¿Qué número devuelve la función?','','number','step="1"')],'Convertir y sumar',data=>{
      const items=data.cantidades.trim()===''?[]:data.cantidades.split(',');
      const steps=['total = 0'];let total=0;
      for(const item of items){
        const value=item.trim();
        if(!/^[+-]?\d{1,8}$/.test(value)){
          return show(steps.join('\n')+'\nNo se pudo convertir '+JSON.stringify(item)+' en un entero de esta práctica. Si pruebas int("dos") en Python, verás ValueError.');
        }
        const number=Number(value);
        steps.push(`int(${JSON.stringify(item)}) → ${number} · total = ${total} + ${number} = ${total+number}`);
        total+=number;
      }
      steps.push('return '+total);
      const attempt=data.prediccion.trim(), correct=attempt!==''&&Number(attempt)===total;
      show(labResult(steps.join('\n'),String(total),correct?String(total):attempt),correct&&items.map(v=>v.trim()).join(',')==='8,0,2');
    });
  },
  conexion(host,show,extra){
    labForm(host,[labSelect('ip','Dirección del cliente para conectarse',[['127.0.0.1','127.0.0.1 · este equipo'],['10.10.20.20','10.10.20.20 · otra interfaz del ejemplo']]),
      labInput('puerto','Puerto de destino',8000,'number','required min="1" max="65535" step="1"'),labPredictions('prediccion',[['saludo','Recibo CATALOGO LISTO'],['sin','No recibo el saludo']])],'Intentar conexión',data=>{
      const matches=data.ip==='127.0.0.1'&&Number(data.puerto)===8050;
      const text=`Cliente → ${data.ip}:${data.puerto} → ${matches?'Socket del catálogo\nServidor → CATALOGO LISTO':'El servidor de esta práctica escucha en 127.0.0.1:8050. Ese destino no coincide.'}`;
      show(labResult(text,matches?'saludo':'sin',data.prediccion),matches&&data.prediccion==='saludo');
    });
    extra.innerHTML=`<details class="ls-theory"><summary>Dos terminales · conexión TCP real</summary>
      <p>Descarga el archivo y abre dos terminales en la carpeta donde lo guardaste. Ejecuta primero el servidor: se queda escuchando hasta que tu cliente se conecte. Elige el mismo puerto en los dos comandos. En Windows usa <code>py -3</code>.</p>
      <pre class="jr-code"># Terminal 1
python3 tcp_local.py servidor 8050

# Terminal 2
python3 tcp_local.py cliente 8050</pre>
      <p>La segunda terminal muestra <code>CATALOGO LISTO</code>. Puedes iniciar el servidor otra vez y probar primero un puerto distinto para comparar.</p>
      <button class="btn outline" id="ls-download-tcp">Descargar tcp_local.py</button>
      </details>
      <details class="ls-theory"><summary>Qué estás observando en cada capa</summary>
      <dl class="ls-definitions"><dt>Enlace</dt><dd>Un switch entrega tramas a un vecino de su segmento. Las direcciones MAC identifican interfaces en ese enlace.</dd>
      <dt>Red</dt><dd>IP identifica el destino. En IPv4, <code>/24</code> reserva 24 de los 32 bits para identificar la red. El <code>127.0.0.1</code> de cada máquina virtual apunta a esa misma máquina.</dd>
      <dt>Transporte</dt><dd>TCP entrega un flujo ordenado de bytes. UDP conserva mensajes separados, llamados datagramas, y puede perderlos o entregarlos fuera de orden.</dd>
      <dt>Aplicación</dt><dd>HTTP describe una petición y su respuesta. DNS consulta registros asociados con nombres.</dd></dl></details>`;
    $('#ls-download-tcp').onclick=()=>academyDownload('tcp_local.py',linceLocalTcp,'text/x-python;charset=utf-8');
  },
  respuesta(host,show){
    const seen=new Set();
    labForm(host,[labSelect('method','Método',[['GET','GET · consultar'],['POST','POST · crear (fuera de esta API de lectura)']]),
      labSelect('path','Ruta',[['/productos/7','/productos/7'],['/productos/9','/productos/9'],['/productos/99','/productos/99']]),
      labPredictions('prediccion',[['200','200 · ficha encontrada'],['404','404 · ficha desconocida'],['405','405 · método no permitido']])],'Enviar petición',data=>{
      const id=data.path.split('/').at(-1);
      const product={'7':'Cuaderno','9':'Lápiz'}[id];
      const code=data.method!=='GET'?'405':product?'200':'404';
      const body=product&&code==='200'?{id:Number(id),nombre:product}:{error:code==='404'?'Producto desconocido':'Método no permitido'};
      const message=`${data.method} ${data.path}\n\nHTTP ${code}\nContent-Type: application/json${code==='405'?'\nAllow: GET':''}\n\n${JSON.stringify(body,null,2)}`;
      if(data.prediccion===code&&data.method==='GET')seen.add(id);
      show(labResult(message,code,data.prediccion),seen.has('7')&&seen.has('99'));
    });
  },
  datos(host,show){
    let memoria=false,archivo=false,arranca=false;
    labForm(host,[labSelect('destino','Dónde guardas el Cuaderno',[['memoria','Memoria del proceso'],['sqlite','Archivo SQLite']])],'Guardar producto',data=>{
      if(data.destino==='sqlite')archivo=true;else memoria=true;
      arranca=false;
      show('Cuaderno guardado en '+(data.destino==='sqlite'?'el archivo de SQLite.':'la memoria del programa.')+'\nAhora reinicia el servidor.');
    });
    host.insertAdjacentHTML('beforeend','<fieldset class="ls-theory"><legend>Reinicia y consulta</legend><button type="button" class="btn outline" id="ls-restart">Reiniciar servidor</button><form id="ls-read"><div class="ls-inputs">'+
      labPredictions('prediccion',[['200','200 · encuentro Cuaderno'],['404','404 · la ficha ya no está']])+'</div>'+labButton('Consultar ficha')+'</form></fieldset>');
    $('#ls-restart').onclick=()=>{
      memoria=false;arranca=true;
      show('Servidor reiniciado. El proceso tiene memoria nueva y vuelve a abrir el mismo archivo de datos.');
    };
    $('#ls-read').onsubmit=e=>{
      e.preventDefault();
      const prediction=new FormData(e.currentTarget).get('prediccion');
      const exists=memoria||archivo;
      show(labResult(exists?'200 · Cuaderno':'404 · Producto desconocido',exists?'200':'404',prediction),arranca&&archivo&&prediction==='200');
    };
  },
  integridad(host,show,extra){
    const copia='stock=8\n';let cambioVerificado=false;
    const digest=async text=>{
      const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
      return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
    };
    labForm(host,[labInput('stock','Stock actual',8,'number','required min="0" max="1000000"')],'Comparar SHA-256',async data=>{
      if(!globalThis.crypto?.subtle)return show('Este navegador no habilita el cálculo de la huella en esta página. Puedes practicar con el ejemplo de Python de abajo.');
      try{
        const [original,actual]=await Promise.all([digest(copia),digest('stock='+Number(data.stock)+'\n')]);
        const coincide=original===actual;
        if(Number(data.stock)===5&&!coincide)cambioVerificado=true;
        show(`Copia inicial (stock=8)\n${original}\n\nInventario actual\n${actual}\n\n${coincide?'✓ Los bytes coinciden con la copia de referencia.':'Los bytes han cambiado. Restaura la copia y vuelve a comprobar.'}`,coincide&&cambioVerificado);
      }catch{show('No se pudo calcular la huella en este navegador. Usa la prueba de Python de abajo.');}
    });
    host.insertAdjacentHTML('beforeend','<button type="button" class="btn outline" id="ls-restore">Restaurar stock=8</button>');
    $('#ls-restore').onclick=()=>{host.querySelector('[name=stock]').value=8;host.querySelector('form').requestSubmit();};
    extra.innerHTML=`<details class="ls-theory"><summary>Comprueba un archivo real sin tocar tus datos</summary>
    <p>Guarda este código en <code>integridad.py</code> y ejecútalo con <code>python3 integridad.py</code> o <code>py -3 integridad.py</code>. Usa una carpeta temporal y muestra <code>True</code>, <code>False</code> y <code>True</code>.</p>
    <pre class="jr-code">from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as carpeta:
    archivo = Path(carpeta) / "inventario.txt"
    copia = b"stock=8\\n"
    referencia = sha256(copia).hexdigest()

    for contenido in [copia, b"stock=5\\n", copia]:
        archivo.write_bytes(contenido)
        print(sha256(archivo.read_bytes()).hexdigest() == referencia)</pre></details>`;
  },
  firewall(host,show,extra){
    const seen=new Set();
    labForm(host,[labSelect('origen','Origen',[['fedora','Fedora · 10.10.10.10'],['otro','Otro cliente · 10.10.10.11']]),
      labSelect('protocolo','Protocolo',[['TCP','TCP'],['UDP','UDP']]),labInput('puerto','Puerto de destino',8000,'number','required min="1" max="65535" step="1"'),
      labSelect('regla','Política',[['cerrado','Bloquear todo'],['catalogo','Permitir a Fedora el catálogo por TCP 8000']]),
      labPredictions('prediccion',[['pass','Permitir'],['block','Bloquear']])],'Aplicar política',data=>{
      const allows=data.regla==='catalogo'&&data.origen==='fedora'&&data.protocolo==='TCP'&&Number(data.puerto)===8000;
      const action=allows?'pass':'block';
      const ip=data.origen==='fedora'?'10.10.10.10':'10.10.10.11';
      const tracing=`${ip} → OPNsense → 10.10.20.20:${data.puerto} ${data.protocolo}\n\n${allows?'La regla coincide. OPNsense deja pasar la conexión.':'La regla no coincide. La política registra y bloquea el intento.'}\nRegistro simulado: ${action} ${ip} → 10.10.20.20:${data.puerto}`;
      if(data.regla==='catalogo'&&data.origen==='fedora'&&data.protocolo==='TCP'&&data.prediccion===action)seen.add(Number(data.puerto));
      show(labResult(tracing,action,data.prediccion),seen.has(8000)&&seen.has(8001));
    });
    extra.innerHTML='<details class="ls-theory"><summary>Cómo verificarlo en tu red de laboratorio</summary><p>En el laboratorio de Notion, Fedora y Ubuntu están en subredes distintas. El firewall recibe el tráfico entre ellas. Comprueba el puerto 8000 con el catálogo arrancado y compara con un destino bloqueado. El registro del firewall te ayuda a distinguir un bloqueo de un servicio apagado. Que una regla permita el tráfico no garantiza que un programa esté escuchando.</p></details>';
  },
  registros(host,show,extra){
    const events=[
      {sec:0,ip:'10.10.10.10',action:'block'},
      {sec:12,ip:'10.10.10.11',action:'block'},
      {sec:18,ip:'10.10.10.10',action:'pass'},
      {sec:26,ip:'10.10.10.10',action:'block'},
      {sec:51,ip:'10.10.10.10',action:'block'}
    ];
    labForm(host,[labInput('min','Bloqueos que activan la alerta',2,'number','required min="1" max="10"'),
      labInput('ventana','Ventana de tiempo en segundos',30,'number','required min="1" max="120"'),
      labPredictions('prediccion',[['fedora','Solo Fedora'],['todos','Fedora y el otro cliente'],['ninguno','Ninguno']])],'Evaluar regla',data=>{
      const window=Number(data.ventana),minimum=Number(data.min);
      const blocks=new Map(),alerted=new Set();
      for(const event of events){
        if(event.action!=='block')continue;
        const current=(blocks.get(event.ip)||[]).filter(time=>event.sec-time<=window);
        current.push(event.sec);blocks.set(event.ip,current);
        if(current.length>=minimum)alerted.add(event.ip);
      }
      const expected=alerted.size===2?'todos':alerted.size===1?'fedora':'ninguno';
      const summary=alerted.size?'Alerta para '+[...alerted].join(' y ')+'.':'Ningún origen supera el umbral.';
      show(labResult(summary+'\nAgrupación por origen · ventana de '+window+' s · '+minimum+' bloqueos requeridos.',expected,data.prediccion),window===60&&minimum===3&&data.prediccion===expected);
    });
    extra.innerHTML='<h2>Registros de ejemplo</h2><pre class="jr-code">'+events.map(e=>String(e.sec).padStart(2,'0')+' s  '+e.action.padEnd(5)+'  '+e.ip).join('\n')+'</pre><p><code>pass</code> pasó. <code>block</code> quedó bloqueado. Prueba un umbral de uno para ver qué alerta adicional genera una regla demasiado amplia.</p>';
  }
};

const productMissionProof="def comprobar_mision():\n    \"\"\"Comprueba el cat\u00e1logo de la misi\u00f3n con HTTP y una base SQLite temporal.\"\"\"\n    ficha = {\"nombre\": \"Cuaderno\", \"precio_centavos\": 1250, \"stock\": 0}\n    with tempfile.TemporaryDirectory() as carpeta:\n        archivo = Path(carpeta) / \"mision.sqlite3\"\n        with servidor_de_pruebas(archivo) as puerto:\n            rechazado, _, _ = pedir(puerto, \"POST\", \"/productos\", {**ficha, \"precio_centavos\": 12.50})\n            estado, creado, ruta = pedir(puerto, \"POST\", \"/productos\", ficha)\n            if rechazado != 400 or estado != 201 or ruta != \"/productos/1\" or creado != {**ficha, \"id\": 1}:\n                print(\"Revisa la respuesta a POST. Esperaba 400 para un precio decimal y 201 para la ficha v\u00e1lida.\")\n                return 1\n            print(f\"POST inv\u00e1lido \u2192 {rechazado}; POST v\u00e1lido \u2192 {estado}; Location: {ruta}\")\n        with servidor_de_pruebas(archivo) as puerto:\n            lectura, recuperado, _ = pedir(puerto, \"GET\", ruta)\n            if lectura != 200 or recuperado != creado:\n                print(\"Despu\u00e9s de reiniciar, GET debe devolver la misma ficha.\")\n                return 1\n            print(f\"Servidor reiniciado \u00b7 GET {ruta} \u2192 {lectura}; ficha recuperada.\")\n    informe = {\"mision\": \"primer-producto-v1\", \"rechazo\": 400, \"creacion\": 201, \"lectura\": 200, \"ruta\": ruta}\n    destino = CARPETA / \"informe-primer-producto.json\"\n    destino.write_text(json.dumps(informe, ensure_ascii=False, indent=2), encoding=\"utf-8\")\n    print(f\"Importa {destino} en la misi\u00f3n de Shinobi.\")\n    return 0\n";
const productMissionSteps = [
  {title:'Elige la acción', instruction:'Quieres añadir un cuaderno al catálogo. Elige el método, la palabra que indica qué le pides al servidor.',
    line:'POST /productos', hints:['¿Quieres consultar una ficha que ya existe o crear una nueva?', 'En un catálogo de libros, GET /libros te muestra la lista. Busca la acción que enviaría los datos de un libro nuevo.', 'Busca en las opciones el método cuya descripción coincide con crear una ficha.'],
    explain:'POST indica la acción. /productos es la ruta de la colección donde se recibirá la ficha.'},
  {title:'Envía la ficha', instruction:'El cuaderno cuesta R$ 12,50. Escribe el precio en centavos y prueba con cero unidades de stock. Predice qué estado devolverá el servidor.',
    line:'"precio_centavos": 1250', hints:['¿Cuántos centavos hay en un real? Escribe el precio en esa unidad.', 'R$ 3,40 son 340 centavos. Convierte el precio del cuaderno del mismo modo.', 'Después de ajustar el precio, elige el estado que anuncia la creación de una ficha.'],
    explain:'precio_centavos es el nombre del campo y 1250 es un número entero. El servidor interpreta ese número como centavos.'},
  {title:'Encuentra tu producto', instruction:'El servidor creó la ficha. Usa el valor de Location, la cabecera que indica dónde encontrarla, para elegir la ruta de la consulta.',
    line:'GET <ruta de Location>', hints:['En la respuesta, ¿qué línea te dice la dirección de la ficha?', 'Si Location dice /libros/8, pedirías esa ruta para ver el libro 8. Busca el valor equivalente en tu respuesta.', 'Copia la ruta completa que ves después de Location, incluido el número.'],
    explain:'GET pide información. La ruta que acompaña al método señala la ficha que quieres abrir.'},
  {title:'Pruébalo en tu equipo', instruction:'Ejecuta el mismo intercambio con Python. Luego detén el servidor y vuelve a consultar la ficha para comprobar la persistencia, es decir, que los datos siguen guardados.',
    line:'python3 catalogo_mision.py comprobar-mision', hints:['Guarda la descarga en una carpeta nueva y abre una terminal en esa carpeta.', 'Primero prueba el servidor y el cliente. Después, el comando comprobar-mision genera el informe que puedes importar.', 'Busca informe-primer-producto.json en la misma carpeta que catalogo_mision.py.'],
    explain:'python3 ejecuta el archivo. El argumento comprobar-mision pide probar un POST inválido, una creación y una consulta después de reiniciar.'}
];
const productMissionErrors = {
  method:'Esa acción sirve para otra tarea. Necesitas enviar una ficha nueva a la colección.',
  name:'Escribe un nombre de entre 1 y 80 caracteres.',
  price:'El precio debe ser un número entero entre 1 y 999999999 centavos.',
  decimal:'El precio va en centavos enteros. Si escribes R$ 12,50 como 12.50, el catálogo recibe un número decimal. Recuerda el ejemplo de R$ 3,40 → 340.',
  stock:'El stock debe ser un entero entre 0 y 999999. Cero significa que la ficha existe sin unidades disponibles.',
  prediction:'El servidor devolvió un estado distinto de tu predicción. Lee el número y la primera frase de la respuesta para corregirla.',
  location:'Esa ruta lleva a otra parte del catálogo. Copia la dirección completa de Location.',
  report:'Selecciona el informe-primer-producto.json que generó comprobar-mision al terminar sus comprobaciones.'
};

function emptyProductMission(){
  return {step:0, draft:{name:'Cuaderno',price:'12.50',stock:'0'}, at:0};
}
function productDraftError({name,price,stock}){
  if(!name.trim()||Array.from(name.trim()).length>80)return 'name';
  if(/^\d+[.,]\d+$/.test(price.trim()))return 'decimal';
  if(!/^(?:0|[1-9]\d*)$/.test(price.trim())||Number(price)<1||Number(price)>999999999)return 'price';
  if(!/^(?:0|[1-9]\d*)$/.test(stock.trim())||Number(stock)>999999)return 'stock';
  return '';
}
function normalizeProductMission(raw){
  const mission=emptyProductMission();
  if(!isRecord(raw))return mission;
  for(const field of ['name','price','stock']){
    if(typeof raw.draft?.[field]==='string')mission.draft[field]=raw.draft[field].slice(0,field==='name'?160:20);
  }
  if(Number.isSafeInteger(raw.step)&&raw.step>=0&&raw.step<=4){
    mission.step=raw.step>=2&&productDraftError(mission.draft)?1:raw.step;
  }
  if(Number.isSafeInteger(raw.at)&&raw.at>0)mission.at=raw.at;
  return mission;
}
function mergeProductMission(left,right){
  const current=left.step!==right.step?(left.step>right.step?left:right):(left.at>=right.at?left:right);
  return {step:current.step,draft:{...current.draft},at:current.at};
}
function storeProductMission(changes){
  const junior=state.academy.junior;
  const previous=junior.productMission;
  junior.productMission={...previous,...changes,at:Date.now()};
  if(save())return true;
  junior.productMission=previous;
  return false;
}
function productDraftBody(draft){
  function numberOrText(value){
    const text=value.trim();
    return /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[Ee][+-]?\d+)?$/.test(text)?text:JSON.stringify(text);
  }
  return '{\n  "nombre": '+JSON.stringify(draft.name)+',\n  "precio_centavos": '+numberOrText(draft.price)+',\n  "stock": '+numberOrText(draft.stock)+'\n}';
}
function productResponse(draft){
  return JSON.stringify({id:1,nombre:draft.name.trim(),precio_centavos:Number(draft.price),stock:Number(draft.stock)},null,2);
}
function productMissionLabel(){
  const stage=state.academy.junior.productMission.step;
  return stage===4?'Revisar mi primer producto':stage?'Continuar mi primer producto':'Empezar mi primer producto';
}
function productMissionLink(){
  return '<a class="ls-link" href="#/mision"><span>'+productMissionLabel()+'</span><small>Misión guiada · tutor de IA opcional</small></a>';
}
function productMissionContinue(controls,step){
  if(!storeProductMission({step:step+1}))return;
  controls.querySelectorAll('input,select,button').forEach(item=>item.disabled=true);
  const next=document.createElement('button');
  next.type='button';
  next.className='btn';
  next.textContent='Siguiente paso';
  next.onclick=()=>viewProductMission(true);
  controls.append(next);
  next.focus();
}

function viewProductMission(moveFocus=false){
  const mission=state.academy.junior.productMission;
  const {step}=mission;
  const finish=step===4;
  const progress='<ol class="lm-progress" aria-label="Pasos de la misión">'+productMissionSteps.map((item,i)=>
    '<li '+(i===step?'aria-current="step"':'')+'><b>'+(i<step?'✓':i+1)+'</b><span>'+esc(item.title)+'</span></li>').join('')+'</ol>';
  shellView(`<article class="jr-page ls-page lm-page">
    <a href="#/etapa/4">← Volver a la etapa de APIs</a>
    <header class="field-mast"><img src="${fieldLogo}" alt=""><div><p class="kicker">Misión guiada · APIs</p><h1>Mi primer producto</h1>
      <p>Crea una ficha, léela por su dirección y comprueba que siga guardada al reiniciar.</p></div></header>
    ${progress}
    ${finish?`<section class="ls-controls lm-finish"><h2 tabindex="-1">Misión completada</h2>
      <p>Comprobaste los tres estados en tu equipo. <code>400</code> rechazó un precio decimal, <code>201</code> creó la ficha y <code>200</code> recuperó la misma ficha tras reiniciar.</p>
      <p><strong>✓ 20 puntos registrados</strong></p>
      <div class="btn-row"><a class="btn" href="#/mi-api">Construir mi propio catálogo</a><a class="btn outline" href="#/ruta">Volver a la ruta</a></div>
      <details class="ls-theory"><summary>Repasar la prueba local</summary>${productProofInstructions(false)}</details></section>`:`
      <div class="ls-workbench">
        <div class="ls-controls">
          <p class="kicker">Paso ${step+1} de 4 · ${step<3?'Ensayo en el navegador':'Prueba en tu equipo'}</p>
          <h2 tabindex="-1">${esc(productMissionSteps[step].title)}</h2>
          <p>${esc(productMissionSteps[step].instruction)}</p>
          <div id="lm-controls"></div>
        </div>
        <div class="lm-side">
          <section class="ls-output"><h2>Resultado</h2><pre id="lm-result" aria-live="polite"></pre></section>
          <section class="ls-controls lm-tutor" id="lm-tutor">
            <div class="lm-tutor-head"><h2>Tutor de Shinobi</h2><span id="lm-mode">Pistas del curso</span></div>
            <p id="lm-privacy" hidden></p>
            <div class="btn-row">
              <button type="button" class="btn outline smallbtn" data-lm-tutor="hint">Dame una pista</button>
              <button type="button" class="btn outline smallbtn" data-lm-tutor="error">Explícame el error</button>
              <button type="button" class="btn outline smallbtn" data-lm-tutor="line">Explícame esta línea</button>
            </div>
            <code id="lm-tutor-line" hidden>${esc(productMissionSteps[step].line)}</code>
            <p id="lm-answer" role="status"></p>
            ${campusTutorSetup()}
          </section>
        </div>
      </div>`}
  </article>`);

  if(moveFocus)$('#page .lm-page h2')?.focus();
  if(finish){
    bindProductDownload();
    return;
  }
  const controls=$('#lm-controls'),result=$('#lm-result');
  const context={step,error:'none',status:null};
  const respond=(status,error,message)=>{
    context.status=status;
    context.error=error||'none';
    result.textContent=message;
  };
  bindProductTutor(context);
  productMissionActivities[step](controls,result,respond);
}

const productMissionActivities = [
  (controls,result,respond)=>{
    result.textContent='Acción pendiente · /productos';
    labForm(controls,[labSelect('method','Método',[['','Elige una acción'],['GET','GET · consultar'],['POST','POST · crear'],['DELETE','DELETE · eliminar']])],
      'Comprobar mi elección',data=>{
        if(!data.method)return respond(null,'none','Primero elige un método.');
        if(data.method!=='POST'){
          const message=data.method==='GET'?'GET /productos consulta la colección.':'DELETE /productos no está permitido en el catálogo.';
          return respond(data.method==='GET'?200:405,'method',message+'\n\n'+productMissionErrors.method);
        }
        respond(null,null,'✓ POST /productos\nAhora añade los datos de la ficha.');
        productMissionContinue(controls,0);
      });
  },
  (controls,result,respond)=>{
    const {draft}=state.academy.junior.productMission;
    result.textContent='POST /productos\nContent-Type: application/json\n\n'+productDraftBody(draft);
    labForm(controls,[labInput('name','Nombre de ejemplo',draft.name,'text','maxlength="160"'),
      labInput('price','Precio en centavos',draft.price,'text','inputmode="decimal" maxlength="20"'),
      labInput('stock','Unidades disponibles',draft.stock,'text','inputmode="numeric" maxlength="20"'),
      labPredictions('prediction',[['201','201 · se crea la ficha'],['400','400 · datos inválidos']])],
      'Enviar el ensayo',data=>{
        if(!data.prediction)return respond(null,'none','Elige una predicción antes de enviar.');
        const form={name:data.name,price:data.price,stock:data.stock};
        const error=productDraftError(form);
        const status=error?400:201;
        const comparison=Number(data.prediction)===status?'✓ Tu predicción coincide.':'Tu predicción fue distinta. Compara el estado y vuelve a probar.';
        const message='POST /productos\nContent-Type: application/json\n\n'+productDraftBody(form)+
          '\n\nHTTP '+status+' · '+(error?'Datos inválidos\n\n'+productMissionErrors[error]:'Ficha creada\nLocation: /productos/1\n\n'+productResponse(form))+'\n\n'+comparison;
        const scenario=Number(form.price)===1250&&Number(form.stock)===0;
        const guidance=!error&&!scenario?'\n\nLa ficha es válida. Para cerrar el reto, prueba con el precio de R$ 12,50 y el stock en cero.':'';
        respond(status,error||(Number(data.prediction)!==status?'prediction':null),message+guidance);
        if(!error&&scenario&&Number(data.prediction)===201)productMissionContinue(controls,1);
      });
    controls.querySelector('form').oninput=e=>{
      if(!['name','price','stock'].includes(e.target.name))return;
      const form=new FormData(e.currentTarget);
      const values={name:form.get('name'),price:form.get('price'),stock:form.get('stock')};
      storeProductMission({draft:values});
    };
  },
  (controls,result,respond)=>{
    const {draft}=state.academy.junior.productMission;
    result.textContent='HTTP 201 · Ficha creada\nLocation: /productos/1\n\n'+productResponse(draft);
    labForm(controls,[labSelect('path','Ruta para GET',[['','Elige una ruta'],['/salud','/salud'],['/productos','/productos'],['/productos/1','/productos/1']])],
      'Consultar',data=>{
        if(!data.path)return respond(null,'none','Primero elige una ruta. La respuesta anterior indicó Location: /productos/1.');
        if(data.path!=='/productos/1'){
          return respond(200,'location','GET '+data.path+' → 200\n'+productMissionErrors.location+'\n\nLocation: /productos/1');
        }
        respond(200,null,'GET /productos/1 → 200\n\n'+productResponse(draft)+'\n\n✓ Recuperaste la ficha creada.');
        productMissionContinue(controls,2);
      });
  },
  (controls,result,respond)=>{
    result.textContent='Resultado esperado en tu equipo\n\nPOST con precio decimal → 400\nPOST con centavos enteros → 201\nGET después de reiniciar → 200';
    controls.innerHTML=productProofInstructions(true);
    bindProductDownload();
    $('#lm-report').onchange=async event=>{
      const input=event.target;
      const file=input.files[0];
      if(!file)return;
      try{
        if(file.size>32000)throw Error();
        const proof=JSON.parse(await file.text());
        if(!input.isConnected)return;
        if(proof?.mision!=='primer-producto-v1'||proof.rechazo!==400||proof.creacion!==201||
           proof.lectura!==200||proof.ruta!=='/productos/1')throw Error();
        respond(200,null,'✓ El informe registra los tres resultados esperados, incluida la lectura tras reiniciar.');
        productMissionContinue(controls,3);
      }catch{
        if(input.isConnected)respond(null,'report',productMissionErrors.report);
      }finally{
        input.value='';
      }
    };
  }
];

function productProofInstructions(withImport){
  return `<button id="lm-download" type="button" class="btn">Descargar catalogo_mision.py</button>
    <p>Usa Python 3.9 o posterior. Guarda el archivo en una carpeta nueva y abre dos terminales en esa carpeta.</p>
    <label class="lm-os">Sistema <select id="lm-os"><option value="python3">macOS o Linux</option><option value="py -3">Windows</option></select></label>
    <details class="ls-theory"><summary>Haz la prueba manual paso a paso</summary>
      <ol>
        <li>En la primera terminal, inicia el servidor. Déjalo abierto.<pre class="jr-code" data-lm-command="catalogo_mision.py --puerto 8090"></pre></li>
        <li>En la segunda, ejecuta el cliente. Busca <code>201</code> y copia el valor de <code>Location</code>.<pre class="jr-code" data-lm-command="catalogo_mision.py cliente --puerto 8090"></pre></li>
        <li>En la primera terminal, pulsa <kbd>Ctrl</kbd> + <kbd>C</kbd> y repite el comando de inicio. En el navegador, abre <code>http://127.0.0.1:8090</code> seguido de la ruta que copiaste. Comprueba que la ficha sigue ahí.</li>
      </ol>
    </details>
    <p>Ejecuta la comprobación automática en la segunda terminal. Usa datos de ejemplo y una base temporal.</p>
    <pre class="jr-code" data-lm-command="catalogo_mision.py comprobar-mision"></pre>
    ${withImport?'<label class="lm-os">Importar informe-primer-producto.json <input type="file" id="lm-report" accept=".json,application/json"></label><p>Si pasan las tres comprobaciones, la misión suma 20 puntos.</p>':''}`;
}

function bindProductDownload(){
  const update=()=>$$('[data-lm-command]').forEach(sample=>{
    sample.textContent=$('#lm-os').value+' '+sample.dataset.lmCommand;
  });
  $('#lm-os').onchange=update;
  update();
  $('#lm-download').onclick=()=>{
    const source=JR.project.base
      .replace('__CODIGO_DEL_ALUMNO__',()=>JR.project.reference.trimEnd())
      .replace('def main():',()=>productMissionProof+'\n\ndef main():')
      .replace('["servir", "cliente", "probar"]','["servir", "cliente", "probar", "comprobar-mision"]')
      .replace('    if args.modo == "probar":','    if args.modo == "comprobar-mision":\n        return comprobar_mision()\n    if args.modo == "probar":')
      .replace('"catalogo.sqlite3"','"catalogo-mision.sqlite3"')
      .replace('"precio_centavos": 1250, "stock": 2','"precio_centavos": 1250, "stock": 0');
    academyDownload('catalogo_mision.py',source,'text/x-python;charset=utf-8');
  };
}

async function productTutorRequest(path,options={},timeout=16000){
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),timeout);
  try{
    const response=await fetch(path,{...options,signal:ctrl.signal,cache:'no-store',mode:'same-origin'});
    if(!response.ok)throw Error('Tutor no disponible');
    return await response.json();
  }finally{clearTimeout(timer);}
}

function campusTutorSetup(){
  return `<details id="lm-setup" class="ls-theory"><summary>Usar un modelo local con llama.cpp (opcional)</summary>
    <p>Las pistas del curso están listas. Para usar IA en tu equipo necesitas llama.cpp y un modelo compatible en formato GGUF. Si ya tienes ese archivo, puedes elegirlo directamente.</p>
    <ol><li>Abre una terminal en la carpeta de <a href="https://github.com/ggml-org/llama.cpp/releases" target="_blank" rel="noreferrer">llama.cpp ↗</a>. Se llama <code>llama-server</code> en Linux y macOS y <code>llama-server.exe</code> en Windows. Sustituye la ruta del ejemplo por la de tu archivo y deja el proceso abierto.
      <pre class="jr-code">./llama-server -m "/ruta/modelo.gguf" --host 127.0.0.1 --port 8080</pre><p>En PowerShell empieza con <code>.\\llama-server.exe</code>.</p></li>
      <li>En otra terminal, desde la carpeta de Shinobi, ejecuta <code>python3 lince_tutor.py --ia-local</code>. En Windows usa <code>py -3 lince_tutor.py --ia-local</code>. Abre la dirección que imprime y vuelve a esta actividad.</li></ol>
    <p>El modelo selecciona una pista revisada según el paso y el resultado de tu intento. El cálculo se hace en tu equipo.</p></details>`;
}
function localTutorPage(){return location.protocol==='http:'&&location.hostname==='127.0.0.1';}
async function campusTutorStatus(){
  if(!localTutorPage())return null;
  try{return await productTutorRequest('/api/tutor/estado',{},2400);}catch{return null;}
}
async function campusTutorAnswer(context){
  const result=await productTutorRequest('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(context)},95000);
  if(typeof result.respuesta!=='string'||!result.respuesta.trim())throw Error('Respuesta vacía');
  return result.respuesta;
}
function bindProductTutor(context){
  const label=$('#lm-mode'),answer=$('#lm-answer'),line=$('#lm-tutor-line'),privacy=$('#lm-privacy');
  const buttons=$$('[data-lm-tutor]'),step=productMissionSteps[context.step];
  let status=null,hintLevel=0,busy=false;
  async function update(){
    const next=await campusTutorStatus();if(!label.isConnected)return;
    status=next;label.textContent=next?.disponible?'IA local · '+next.modelo:'Pistas del curso';
    privacy.hidden=!next?.disponible&&!['sin_motor','sin_modelo'].includes(next?.estado);
    privacy.textContent=next?.disponible?'El modelo recibe solo el paso, el tipo de ayuda y el resultado del intento.':'El modelo local todavía no está disponible. Puedes seguir con las pistas del curso.';
  }
  update();
  for(const button of buttons)button.onclick=async()=>{
    if(busy)return;
    const mode=button.dataset.lmTutor;
    if(mode==='hint')hintLevel=Math.min(hintLevel+1,3);
    line.hidden=mode!=='line';
    const fallback=mode==='hint'?step.hints[hintLevel-1]:mode==='line'?step.explain:
      productMissionErrors[context.error]||'Todavía no hay un error registrado. Haz un intento o pide una pista.';
    if(!status?.disponible){answer.textContent=fallback;if(localTutorPage())update();return;}
    busy=true;buttons.forEach(item=>item.disabled=true);
    answer.textContent='Tu modelo está eligiendo una pista…';
    try{
      const text=await campusTutorAnswer({...context,mode,level:Math.max(1,hintLevel)});
      if(answer.isConnected)answer.textContent='Pista del tutor local · '+text;
    }catch{if(answer.isConnected){answer.textContent='Pista del curso · '+fallback;update();}}
    finally{busy=false;buttons.forEach(item=>item.disabled=false);}
  };
}

const deskPhotos={"stock": "assets/media/b00a077a2726af9be0bb.webp", "puerto": "assets/media/af960d10883ae61cd63b.webp", "pedido": "assets/media/98baccdcae7d1f57f954.webp", "I": "assets/media/904dbfeb516e5d0d4002.webp", "II": "assets/media/9c025f6de43e6e079afa.webp", "III": "assets/media/845154c0b4dcd5ee8aaf.webp", "IV": "assets/media/2fc308ba011d8d760f8d.webp", "pixel_hero": "assets/media/fceb00100a129496a292.webp", "pixel_sprite": "assets/media/6c494104593b71a9d04e.webp", "dojo_kakashi": "assets/media/c44a1ed8704718e112bb.webp", "dojo_sakura": "assets/media/f104c3ead064050c60ed.webp", "dojo_win": "assets/media/276f898f3e5057a5190b.webp"};
const deskLabs = [
  {id:'stock',stage:1,name:'Stock de una tienda',topic:'Python',desc:'Decide cuándo se puede vender la última unidad.',link:'#/ruta/logica'},
  {id:'puerto',stage:3,name:'Entrega en el puerto',topic:'Redes',desc:'Lleva un mensaje al servicio que lo espera.',link:'#/taller/direccion'},
  {id:'pedido',stage:4,name:'Una comanda por HTTP',topic:'APIs',desc:'Pide una ficha y lee la respuesta de la cafetería.',link:'#/apis/contrato'}
];
const deskBadges=[
  {at:15,name:'Primera huella',symbol:'I',note:'Antes de probar una regla, escribe qué resultado esperas. Una diferencia entre tu predicción y el resultado te indica qué revisar.'},
  {at:50,name:'Rastreador',symbol:'II',note:'Prueba los dos lados de un límite. Si una regla acepta desde 18 años, compara los resultados para 17, 18 y 19.'},
  {at:120,name:'Cartógrafo',symbol:'III',note:'Dibuja el viaje de un mensaje. Indica quién lo envía, quién lo recibe y qué debería pasar si el destinatario no responde.'},
  {at:250,name:'Guarda del bosque',symbol:'IV',note:'Guarda un ejemplo que funciona y uno que falla antes de cambiar código. Repite ambos después del cambio.'}
];
function deskScore(){
  const a=state.academy,j=a.junior;
  const counts=[
    ['Misión de infraestructura',completedCloudMissions(),5],
    ['Lección guiada',Object.values(j.campus.courses).reduce((sum,course)=>sum+Object.values(course.solved).filter(n=>n===3).length,0),5],
    ['Consulta a API real',j.campus.httpDone?1:0,10],
    ['Etapa superada',masteryLessons.filter((_,i)=>masteryUnlocked(i+1)&&j.campus.mastery[i+1]).length,30],
    ['Caso del campus',Object.values(j.campus.cases).filter(r=>r.done).length,15],
    ['Prueba en tu equipo',Object.keys(j.field).length,30],
    ['Catálogo con sus 12 pruebas',j.projectMilestone||jrTestCount()===JR.tests.length?1:0,80],
    ['Certificado de la ruta',j.certificate?1:0,100],
    ['Misión guiada · Mi primer producto',j.productMission.step===4?1:0,20],
    ['Reto de simulador',Object.keys(j.simulations).length,10],
    ['Experimento resuelto',Object.keys(j.experiments).length,15],
    ['Sesión de tres preguntas',Object.keys(state.focus.completed).length,25],
    ['Clase completa',Object.keys(state.complete).filter(k=>byId[k]).length,40],
    ['Clase aplicada',JR.clinics.filter(c=>j.learn[c.id]?.completed).length,20],
    ['Tema de API comprobado',cafeTopics.filter(t=>a.cafe.checks[t.id]===3).length,25],
    ['Tarea de sala',ACADEMY.rooms.reduce((n,r)=>n+academyRoomSolved(r.id),0),5],
    ['Desafío resuelto',JR.units.filter(u=>j.cases[u.id]?.completed).length,40]
  ];
  const total=counts.reduce((sum,[,count,value])=>sum+count*value,0);
  return {counts,total};
}
function deskRecommend(){
  const route=fieldSteps(),stage=route.find(s=>!s.done);
  if(!stage)return {title:'Tu certificado Lince',detail:'Terminaste las cinco etapas y comprobaste tu catálogo.',href:'#/certificado',label:'Ver mi certificado',tag:'Ruta completada'};
  const activity=stage.items.find(item=>!item.done);
  return {title:activity?activity.title:'Prueba en tu equipo',detail:activity?stage.why:stage.test.task,
    href:activity?activity.url:'#/prueba/'+stage.number,label:activity?'Abrir la actividad':'Abrir la prueba',tag:'Etapa '+stage.number+' de 5 · '+stage.title};

}
const h=React.createElement;
let deskRoot=null;
function DeskDialog({title,onClose,children}){
  const ref=React.useRef(null);
  React.useEffect(()=>{const d=ref.current,previous=document.activeElement;d.showModal();return ()=>{if(d.open)d.close();if(previous?.isConnected)previous.focus();};},[]);
  return h('dialog',{ref,className:'lx-dialog','aria-labelledby':'lx-title',onCancel:e=>{e.preventDefault();onClose();},onClick:e=>{if(e.target===ref.current)onClose();}},h('div',{className:'lx-dialog-inner'},h('div',{className:'lx-dialog-top'},h('h2',{id:'lx-title'},title),h('button',{onClick:onClose,'aria-label':'Cerrar ventana',className:'lx-close'},'×')),children));
}
function DeskExperiment({lab,onWin,onClose}){
  const [first,changeFirst]=React.useState(0),[second,changeSecond]=React.useState(0),[out,result]=React.useState(null);
  const options=(label,values,value,apply)=>h('label',{className:'lx-field'},label,h('select',{value,onChange:e=>{apply(Number(e.target.value));result(null);}},values.map((v,i)=>h('option',{value:i,key:i},v))));
  let theory,brief,controls,verdict,ok;
  if(lab.id==='stock'){
    theory='Una condición es una pregunta de sí o no. Para vender, la tienda comprueba dos cosas: que quede alguna unidad y que el producto esté publicado. AND exige que se cumplan ambas.';
    brief='Queda una sola libreta. Ponla a la venta sin añadir unidades extra.';
    controls=[options('Unidades disponibles',['0','1','2'],first,changeFirst),options('Estado del producto',['En borrador','Publicado'],second,changeSecond)];
    ok=first===1&&second===1;verdict=first===0?'Venta rechazada. El almacén está vacío.':second===0?'Venta rechazada. El producto aún es un borrador.':first===2?'La venta sería posible, pero el inventario tiene una unidad de más.':'Venta aceptada. Queda una unidad y la libreta está publicada.';
  }else if(lab.id==='puerto'){
    theory='La dirección IP indica a qué equipo enviar los datos. Dentro de ese equipo, cada servicio escucha en un puerto, identificado por un número.';
    brief='En el mismo equipo (127.0.0.1), el catálogo escucha en el puerto 8000 y el correo en el 2525. Envía el mensaje al catálogo.';
    controls=[options('Equipo de destino',['Equipo de pruebas (192.0.2.8)','Este equipo (127.0.0.1)'],first,changeFirst),options('Puerto de destino',['2525','8000'],second,changeSecond)];
    ok=first===1&&second===1;verdict=first===0?'El mensaje va al equipo de pruebas. El catálogo está en tu equipo.':second===0?'Llegaste a tu equipo, pero el puerto 2525 atiende el correo.':'El catálogo recibió el mensaje en 127.0.0.1:8000.';
  }else{
    theory='El método dice qué operación quieres hacer. GET consulta información. POST crea un registro. La ruta identifica el recurso, por ejemplo /carta para ver los productos.';
    brief='La comanda 42 ya existe. Consulta su ficha para ver si está lista.';
    controls=[options('Método',['POST · crear','GET · consultar'],first,changeFirst),options('Ruta',['/carta','/pedidos/42'],second,changeSecond)];
    ok=first===1&&second===1;verdict=first===0?'405 · Este recurso solo admite consultas en el simulador. Prueba un método de lectura.':second===0?'200 · La carta contiene café y té. Para ver el estado de la comanda, abre la ficha del pedido.':'200 · Pedido 42: dos cafés. Estado: listo para recoger.';
  }
  const done=!!state.academy.junior.experiments[lab.id];
  return h(DeskDialog,{title:lab.name,onClose},h('p',null,theory),h('div',{className:'lx-brief'},h('strong',null,'Tu encargo'),h('p',null,brief)),h('div',{className:'lx-fields'},...controls),h('button',{className:'lx-action',onClick:()=>{const earned=ok&&!done;const reward=earned?onWin(lab.id):'';result({text:verdict,earned,ok,reward});}},'Probar mi configuración'),h('p',{className:'lx-result','aria-live':'polite'},out?(out.earned?'✓ +15 puntos · ':out.ok?'✓ ':'')+out.text+(out.reward?' Ficha desbloqueada: '+out.reward+'.':''):''),h('div',{className:'btn-row'},h('a',{href:lab.link},'Ver la explicación completa'),h('a',{href:'#/prueba/'+lab.stage},'Probar en mi equipo')));
}
function DeskCollection({score,onClose}){
  return h(DeskDialog,{title:'Mi colección',onClose},h('p',null,score.total+' puntos de práctica. Cada logro desbloquea una ficha de estudio.'),h('a',{href:'#/certificado'},'Ver requisitos del certificado'),h('div',{className:'lx-awards'},deskBadges.map(b=>h('section',{className:score.total>=b.at?'lx-earned':'',key:b.at},h('img',{src:deskPhotos[b.symbol],alt:''}),h('div',null,h('h3',null,b.name),h('p',null,score.total>=b.at?b.note:'Se desbloquea al llegar a '+b.at+' puntos.'))))),h('details',{className:'lx-details'},h('summary',null,'Cómo se suman los puntos'),h('p',null,'Cada actividad puntúa una vez. Puedes repetirla para practicar.'),h('ul',null,score.counts.map(([name,count,value])=>h('li',{key:name},name+' · '+value+' puntos ('+count+' completadas)')))));
}
function StudyDesk(){
  const [panel,setPanel]=React.useState(router().page==='logros'?'coleccion':''),[,refresh]=React.useReducer(n=>n+1,0);
  const recommendation=deskRecommend(),score=deskScore(),earned=deskBadges.filter(b=>b.at<=score.total),next=deskBadges[earned.length];
  const lab=deskLabs.find(l=>l.id===panel);
  function win(id){
    if(state.academy.junior.experiments[id])return '';
    state.academy.junior.experiments[id]=Date.now();
    save();refresh();
    return deskBadges.find(b=>b.at>score.total&&b.at<=score.total+15)?.name||'';
  }
  if(router().page!=='experimentos')return h(campusHome,null,panel==='coleccion'?h(DeskCollection,{score,onClose:()=>{setPanel('');if(router().page==='logros')navigate('#/estudio');}}):null);
  return h('article',{className:'lx-desk'},h('header',{className:'lx-mast'},h('h1',null,'Mesa de experimentos'),h('a',{href:'#/ruta'},'Mi ruta en 5 etapas')),
    h('div',{className:'lx-lab-head'},h('h2',null,'Mesa de prácticas'),h('a',{href:'#/simular'},'Ver los 8 simuladores')),
    h('div',{className:'lx-cards'},deskLabs.map(l=>h('button',{key:l.id,onClick:()=>setPanel(l.id),className:'lx-card'},h('img',{src:deskPhotos[l.id],alt:''}),h('div',null,h('small',null,l.topic),h('h3',null,l.name),h('p',null,l.desc),h('b',null,state.academy.junior.experiments[l.id]?'✓ Volver a practicar':'Abrir experimento'))))),
    h('footer',{className:'lx-bottom'},h('a',{href:'#/guia-api'},'Ruta hacia mi primera API'),h('a',{href:'#/salas'},'Todas las salas de práctica')),
    panel==='coleccion'?h(DeskCollection,{score,onClose:()=>{setPanel('');if(router().page==='logros')navigate('#/estudio');}}):lab?h(DeskExperiment,{key:lab.id,lab,onWin:win,onClose:()=>setPanel('')}):null);
}
function viewStudyDesk(){shellView('<div id="lx-root"></div>');deskRoot=ReactDOM.createRoot($('#lx-root'));deskRoot.render(h(StudyDesk));}
const deskFigures={
 stock:{title:'De la tecla al inventario',labels:['Teclado','Formulario','Inventario'],lines:['Pulsas la tecla 2. El formulario recibe el carácter «2».','El campo de cantidad contiene texto, aunque veas una cifra en la pantalla.','Python puede convertir «2» en el entero 2 con int(). Ahora puede sumar esas dos unidades al inventario.']},
 puerto:{title:'Del cable al programa',labels:['Cable','Equipo','Servicio'],lines:['El conector que ves une un cable a una interfaz física de red. También puedes comunicar equipos por wifi.','Una dirección IP identifica la interfaz de destino. 127.0.0.1 apunta al propio equipo y sus datos se quedan dentro de él.','En una dirección como 127.0.0.1:8000, el 8000 es un número de puerto. El sistema lo usa para entregar los datos al servicio que escucha ahí.']},
 pedido:{title:'De la mesa al pedido',labels:['Carta','Comanda','Ficha'],lines:['La carta enumera lo que puedes pedir. En esta cafetería, GET /carta permite consultarla.','Cuando eliges dos cafés, POST /pedidos envía la comanda. El servicio devuelve el número del pedido.','Con GET /pedidos/42 consultas la ficha de la comanda 42. Puedes ver si la cocina ya la tiene lista.']}
};
let deskFigureRoot=null;
function FieldPhoto({id}){
 const [step,select]=React.useState(0),model=deskFigures[id];
 return h('figure',{className:'lx-photo-note'},h('img',{src:deskPhotos[id],alt:{stock:'Detalle de las teclas de un ordenador',puerto:'Conectores físicos de dos cables Ethernet',pedido:'Taza de café con un recibo en el mostrador'}[id]}),h('figcaption',null,h('h3',null,model.title),h('div',{role:'group','aria-label':'Elegir parte de la explicación'},model.labels.map((label,i)=>h('button',{key:label,'aria-pressed':step===i,onClick:()=>select(i)},label))),h('p',{'aria-live':'polite'},model.lines[step])));
}
function mountFieldPhoto(r){
  let id,target;
  if(r.page==='taller'&&r.id==='socket'){id='puerto';target=$('.jr-definition');}
  if(r.page==='enfoque'&&r.id==='e1'){id='stock';target=$('.focus-example');}
  if(r.page==='apis'&&r.id==='direccion'){id='pedido';target=$('.cf-lesson-intro');}
  if(!target)return;
  const host=document.createElement('div');target.after(host);deskFigureRoot=ReactDOM.createRoot(host);deskFigureRoot.render(h(FieldPhoto,{id}));
}

const campusFilms={};
const campusPython="\"\"\"Dos procesos de la cafeter\u00eda o del invernadero, en tu propio equipo. Python 3.9+.\"\"\"\nimport argparse\nimport socket\nimport sys\n\nEQUIPO = \"127.0.0.1\"\nLECTURAS = ((1, 18), (3, 21), (2, 19), (5, 22))\n\n\ndef cocina(puerto):\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as mostrador:\n        mostrador.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\n        mostrador.bind((EQUIPO, puerto))\n        mostrador.listen()\n        print(f\"Cocina lista en {EQUIPO}:{mostrador.getsockname()[1]}. Abre la caja en otra terminal.\", flush=True)\n        conexion, _ = mostrador.accept()\n        with conexion, conexion.makefile(\"rwb\") as canal:\n            conexion.settimeout(10)\n            pedido = canal.readline(80)\n            if pedido != b\"PEDIDO 42\\n\":\n                raise ValueError(\"La cocina espera una l\u00ednea que diga PEDIDO 42.\")\n            print(\"Cocina: anotado el pedido 42 en la lista de esta sesi\u00f3n.\", flush=True)\n            canal.write(b\"RECIBIDO 42\\n\")\n            canal.flush()\n\n\ndef caja(puerto):\n    with socket.create_connection((EQUIPO, puerto), timeout=8) as conexion:\n        with conexion.makefile(\"rwb\") as canal:\n            # Dos escrituras forman un solo pedido. El salto de l\u00ednea marca su final.\n            canal.write(b\"PEDI\")\n            canal.write(b\"DO 42\\n\")\n            canal.flush()\n            respuesta = canal.readline(80).decode(\"ascii\").strip()\n            if respuesta != \"RECIBIDO 42\":\n                raise ValueError(\"La cocina cerr\u00f3 sin responder RECIBIDO 42.\")\n            print(\"Caja: \" + respuesta)\n\n\ndef panel(puerto):\n    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as receptor:\n        receptor.bind((EQUIPO, puerto))\n        print(f\"Panel listo en {EQUIPO}:{receptor.getsockname()[1]}. Abre la sonda en otra terminal.\", flush=True)\n        ultima = 0\n        while True:\n            try:\n                datos, _ = receptor.recvfrom(128)\n            except socket.timeout:\n                break\n            receptor.settimeout(2)\n            numero, temperatura = map(int, datos.decode(\"ascii\").split(\",\"))\n            if numero <= ultima:\n                print(f\"Muestra {numero} tard\u00eda. La pantalla conserva la muestra {ultima}.\", flush=True)\n                continue\n            ultima = numero\n            print(f\"Muestra {numero}: la pantalla muestra {temperatura} \u00b0C.\", flush=True)\n\n\ndef sonda(puerto):\n    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as emisor:\n        for numero, temperatura in LECTURAS:\n            mensaje = f\"{numero},{temperatura}\".encode(\"ascii\")\n            emisor.sendto(mensaje, (EQUIPO, puerto))\n            print(f\"Sonda: enviada la muestra {numero} ({temperatura} \u00b0C).\")\n    print(\"El ejemplo altera el orden y omite la muestra 4 en origen.\")\n\n\ndef main():\n    p = argparse.ArgumentParser(description=__doc__)\n    p.add_argument(\"papel\", choices=(\"cocina\", \"caja\", \"panel\", \"sonda\"))\n    p.add_argument(\"--puerto\", type=int, default=8768)\n    args = p.parse_args()\n    if not 1 <= args.puerto <= 65535:\n        p.error(\"Escoge un puerto entre 1 y 65535.\")\n    try:\n        {\"cocina\": cocina, \"caja\": caja, \"panel\": panel, \"sonda\": sonda}[args.papel](args.puerto)\n    except (OSError, ValueError) as error:\n        print(f\"No pudo terminar el intercambio: {error}. Comprueba el puerto en ambas terminales.\", file=sys.stderr)\n        return 1\n    except KeyboardInterrupt:\n        print(\"Pr\u00e1ctica detenida.\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    sys.exit(main())\n";
// Cada opción tiene una consecuencia concreta. Los repasos usan situaciones nuevas.
const campusCases = {
  turnos: {
    title:'¿Quién llama y quién escucha?', unit:'Redes', stage:3, minutes:4, film:'mostrador',
    intro:'Una caja tiene que enviar el pedido 42 a la cocina. Vas a decidir qué programa necesita esperar antes de que alguien pulse «Enviar».',
    know:'¿Qué sabes ya sobre el cliente y el servidor TCP?',
    learn:'Un socket es el punto que abre un programa para comunicarse. La dirección IP indica a qué equipo ir. El puerto es el número del servicio dentro de ese equipo. TCP permite abrir una conexión y mover datos en ambos sentidos.',
    analogy:'Piensa en un mostrador. La cocina lo abre aunque nadie haya pedido todavía. La caja se acerca cuando tiene un pedido. Cuando la cocina contesta, sus papeles siguen siendo los mismos.',
    use:'Si integras una caja con una impresora que ya ofrece un servicio TCP, normalmente escribes el cliente. Si diseñas el servicio que varias cajas van a utilizar, escribes el servidor.',
    ends:['Caja · cliente','Cocina · servidor'],
    frames:[
      ['Aún sin conectar','listen()','La cocina reserva un puerto y con listen() indica que acepta conexiones. La caja puede estar apagada.'],
      ['connect() →','accept()','La caja llama a la dirección y al puerto. accept() entrega a la cocina un socket para hablar con esa caja. El socket de escucha puede seguir atendiendo.'],
      ['PEDIDO 42 →','anota el pedido','La caja envía un pedido. En el servidor, el programa de cocina decide qué hacer con su contenido.'],
      ['lee la respuesta','← RECIBIDO 42','La cocina también puede enviar datos. Los roles se distinguen por quién inició la conexión.']
    ],
    qs:[
      ['Antes de abrir la caja, ¿qué programa debe estar esperando?', ['La caja, porque luego leerá una respuesta.','La cocina, porque varias cajas necesitan encontrarla.'],1,'La cocina publica el servicio en un puerto conocido.','Imagina cerrar todas las cajas y encender una nueva. ¿A qué programa debe poder llamar esa caja?'],
      ['La cocina envía «RECIBIDO 42». ¿Cuál es su papel ahora?', ['Sigue siendo servidor.','Se convierte en cliente al enviar datos.'],0,'El mismo canal permite hablar a ambos extremos. La cocina aceptó la conexión.','En una llamada telefónica, quien contesta también puede hablar. Recuerda quién marcó el número.'],
      ['Una báscula de almacén ya escucha en un puerto TCP. Tu aplicación debe pedirle el peso. ¿Qué construirías?', ['Otro servidor que espere en la aplicación.','Un cliente que se conecte al puerto de la báscula.'],1,'La báscula ya presta el servicio. Tu aplicación inicia la consulta.','Dibuja los dos programas. Si ambos se quedan esperando, ¿quién inicia la conversación?']
    ],
    reviews:[
      ['Un taller instala una impresora que ya escucha. ¿Qué parte programas para enviar etiquetas?', ['Un cliente que conecte con la impresora.','Un segundo servicio que solo espere.'],0,'El programa de etiquetas inicia cada intercambio.','Localiza qué equipo ya tiene abierto el mostrador.'],
      ['Un proceso nocturno consulta a un catálogo y luego responde a su propia interfaz web. ¿Puede desempeñar ambos papeles?', ['Sí, en intercambios distintos.','No, cada equipo conserva siempre un único papel.'],0,'Es cliente del catálogo y servidor frente a su interfaz.','Clasifica cada conexión por separado. ¿Quién la inicia?']
    ], refs:['python','tcp']
  },
  flujo: {
    title:'¿Ha recibido la cocina el pedido entero?',unit:'Redes',stage:3,minutes:4,film:'mostrador',
    intro:'La caja envía PEDIDO 42. La cocina solo alcanza a leer PEDI en su primera lectura. Tienes que decidir si ya puede imprimir la comanda.',
    know:'¿Qué sabes ya sobre cómo se lee un mensaje de TCP?',
    learn:'Un byte es una pequeña unidad de datos. TCP transporta una secuencia ordenada de bytes. Un programa puede leer esa secuencia en trozos de distinto tamaño. Para reconocer pedidos completos, la caja y la cocina acuerdan terminar cada uno con un salto de línea.',
    analogy:'Recibes una frase escrita en una tira continua de papel. Que cortes la tira en dos para leerla no crea dos frases. En esta cocina, el salto de línea hace el trabajo del punto final.',
    use:'Usarías esta idea con un lector de códigos o una impresora que hable un protocolo de texto. En una API web normal, una biblioteca HTTP se encarga de delimitar el mensaje.',
    ends:['Caja · escribe','Cocina · lee'],
    frames:[['PEDIDO 42 ↵','espera una línea','↵ representa el salto de línea que marca el fin de este pedido.'],['PEDIDO 42 ↵','PEDI','La primera lectura entrega cuatro bytes. Aún falta el final pactado.'],['mismo pedido','PEDI + DO 42 ↵','La cocina reúne los dos trozos y encuentra el fin de línea.'],['lee RECIBIDO 42','← RECIBIDO 42','Solo el programa sabe cuándo ha anotado la comanda. Su respuesta permite comprobarlo.']],
    qs:[
      ['Solo llegó PEDI en la primera lectura. ¿Qué debe hacer la cocina?', ['Imprimir PEDI como pedido completo.','Guardar PEDI y seguir leyendo hasta el fin de línea.'],1,'El límite lo define el acuerdo entre los programas.','Imagina que recibes «Buen» y luego «os días.». ¿Dónde está la señal pactada de que terminó la frase?'],
      ['En una lectura aparecen dos líneas completas. ¿Cuántos pedidos procesa la cocina?', ['Dos, uno por cada fin de línea.','Uno, porque solo hizo una lectura.'],0,'El formato permite separar dos pedidos aunque lleguen juntos.','Cuenta las marcas ↵, como contarías los puntos finales de dos frases.'],
      ['La caja terminó de enviar. ¿Cómo sabe que el programa de cocina anotó el pedido?', ['El envío por sí solo demuestra que quedó anotado.','La cocina responde después de anotarlo.'],1,'La confirmación pertenece a la aplicación. TCP transporta sus bytes.','Entregar un sobre al edificio y conseguir que la oficina registre su contenido son dos hechos diferentes.']
    ],
    reviews:[
      ['Un lector envía «ABC» y después «9↵». ¿Qué código completo guardas?', ['ABC9','Solo 9'],0,'La marca llega después del 9 y ambos trozos forman la misma línea.','Junta los trozos hasta la primera marca ↵.'],
      ['Subiste datos por TCP. ¿Qué respuesta necesitas para saber que se guardaron en disco?', ['Que tu propia llamada de envío haya terminado.','Una confirmación del servicio emitida después de guardar.'],1,'Recibir los bytes y completar la escritura son operaciones distintas.','Piensa en la diferencia entre el buzón y el archivador.']
    ],refs:['tcp','python']
  },
  muestras:{
    title:'¿Qué temperatura debe quedar en pantalla?',unit:'Redes',stage:3,minutes:4,film:'muestras',
    intro:'Un panel de invernadero recibe las muestras 1, 3 y 2. Si dibuja siempre la última que llega, puede mostrar una temperatura antigua.',
    know:'¿Qué sabes ya sobre el cliente UDP y los datagramas?',
    learn:'UDP permite enviar datagramas, mensajes independientes dirigidos a un equipo y un puerto. Cada lectura cabe en uno. El emisor puede enviarlo sin abrir una conexión previa. UDP por sí solo no recupera lo perdido ni ordena los mensajes.',
    analogy:'Cada segundo sacas una foto del termómetro y escribes un número detrás. Si la foto 2 llega después de la 3, la más reciente sigue siendo la 3. Tu número permite decidirlo.',
    use:'Un cliente UDP puede enviar mediciones pequeñas y frecuentes cuando una lectura nueva sustituye a la anterior. Para un registro de facturación que debe conservar cada evento, necesitarías entrega fiable y confirmaciones del servicio.',
    ends:['Sonda · emisor','Panel · receptor'],
    frames:[['1 · 18 °C →','18 °C · n.º 1','Primera muestra. El panel guarda el valor y el número 1.'],['3 · 21 °C →','21 °C · n.º 3','El número 3 supera al 1. Se actualiza la pantalla aunque falte una muestra intermedia.'],['2 · 19 °C →','21 °C · n.º 3','La aplicación reconoce una muestra anterior y conserva 21 °C.'],['5 · 22 °C →','22 °C · n.º 5','No enviamos la 4 en este ejemplo. Así se ve qué haría el panel si faltara una lectura.']],
    qs:[
      ['Ya muestras la lectura 3 a 21 °C y llega la 2 a 19 °C. ¿Qué dejas visible?', ['19 °C, llegó después.','21 °C, tiene el número de muestra mayor.'],1,'Te importa cuándo se tomó la medición. El número lo registra en origen.','Ordena dos fotos por la fecha escrita detrás aunque el cartero las traiga al revés.'],
      ['No llega la lectura 4. Sin añadir lógica propia, ¿qué hará UDP?', ['Puede entregar la 5 sin recuperar la 4.','Esperará y reenviará automáticamente la 4.'],0,'Los datagramas se entregan de forma independiente cuando llegan.','Cada postal viaja por separado. ¿Quién pediría otra copia si nadie programó esa petición?'],
      ['¿Dónde encaja mejor este panel tal como está?', ['En una pantalla del valor actual que se actualiza cada segundo.','En el historial íntegro que se usará para cobrar cada unidad.'],0,'La siguiente medición puede sustituir a la que falta. Para facturar, la omisión alteraría el resultado.','Compara perder un fotograma con perder una línea de una factura. ¿En qué caso el siguiente valor basta?']
    ],
    reviews:[
      ['Un marcador ya tiene la posición 80. Recibe después la 79. ¿Qué conserva para mostrar el presente?', ['La 79.','La 80.'],1,'El contador indica el orden de producción.','¿Cuál se midió después, independientemente de cuándo llegó?'],
      ['Ahora se exige auditar cada lectura. ¿Basta con descartar las antiguas y mostrar la más reciente?', ['Sí, el panel muestra el presente.','Hace falta conservar y verificar todas las lecturas.'],1,'El nuevo requisito cambia qué pérdida es aceptable.','Una gráfica en directo y un archivo de auditoría contestan preguntas distintas.']
    ],refs:['udp','socket']
  },
  ficha:{
    title:'Pedir el stock a una API',unit:'APIs',stage:4,minutes:4,film:'ficha',
    intro:'Una tienda quiere mostrar cuántos cuadernos quedan. La ficha 7 ya existe en el catálogo. Tu tarea es leerla sin cambiar sus datos.',
    know:'¿Qué sabes ya sobre un punto de acceso de una API?',
    learn:'Una API es un acuerdo para que un programa use funciones o datos de otro. HTTP define cómo se expresa una petición web y su respuesta. Aquí, GET es el método para consultar. /productos/7 es la ruta de una ficha. Llamamos endpoint, o punto de acceso, a la operación accesible en esa dirección.',
    analogy:'En la biblioteca puedes consultar el libro 7 o registrar un préstamo del mismo libro. Necesitas tanto el número de ficha como la acción que quieres hacer.',
    use:'Si desarrollas la pantalla de una tienda, consumes este punto de acceso con una biblioteca HTTP. Si escribes el catálogo, implementas el código que busca la ficha, decide el estado y devuelve sus datos.',
    ends:['Pantalla · cliente','Catálogo · servidor'],
    frames:[['pulsa «Ver stock»','ficha 7 · 4 uds.','La pantalla conoce el identificador 7. La cantidad vive en el catálogo.'],['GET /productos/7 →','buscar ficha 7','El método GET indica lectura y la ruta elige una ficha concreta.'],['lee stock = 4','← 200 · stock: 4','200 indica que la consulta tuvo éxito. El cuerpo de la respuesta contiene la cantidad.'],['GET /productos/9 →','← 404','En este catálogo no existe la ficha 9. El servicio sí recibió y respondió a la petición.']],
    qs:[
      ['¿Qué petición harías para mostrar el stock de la ficha 7?', ['GET /productos/7','POST /productos'],0,'La operación lee un recurso conocido.','Piensa en consultar la ficha bibliográfica frente a registrar un libro nuevo.'],
      ['La respuesta indica 200 y contiene stock igual a 4. ¿Qué representa el 4?', ['El estado de HTTP.','El dato de existencias que devolvió el catálogo.'],1,'200 es el estado que describe la consulta. El cuerpo contiene el stock.','En un recibo hay una marca de operación aceptada y una cantidad comprada. ¿Cuál se muestra como existencias?'],
      ['La ficha 9 devuelve 404. ¿Qué comprobarías primero?', ['Si el identificador y la ruta corresponden a una ficha existente.','Si TCP convirtió el número 9 en otro número.'],0,'El catálogo respondió. Su ruta o el recurso pedido pueden no existir.','El bibliotecario sí contestó «no encuentro ese libro». ¿Qué número le mostrarías otra vez?']
    ],
    reviews:[
      ['El contrato dice GET /pedidos/18. ¿Qué identifica el 18?', ['El puerto del equipo.','El pedido concreto.'],1,'El identificador forma parte de la ruta del recurso.','Sustituye 18 por 19. ¿Cambiaste de servicio o de ficha?'],
      ['La ficha existe y tiene cero unidades. Según el contrato del ejemplo, ¿qué resultado corresponde?', ['200 con stock igual a 0.','404, porque no quedan unidades.'],0,'Existencia de la ficha y cantidad disponible son datos distintos.','Piensa en la etiqueta de una estantería vacía. La etiqueta sigue existiendo.']
    ],refs:['mdn','http']
  }
};

// Los títulos y las preguntas se revisaron con las descripciones de los autores.
const campusExternal = {
  algoritmo: {
    topic:'Fundamentos', stage:1, title:'¿Qué es un algoritmo?', author:'Magic Markers', youtube:'U3CGMyjzlvM',
    language:'Español', photo:'stock', href:'#/leccion/c1',
    look:'Observa cómo una serie de instrucciones transforma un problema en pasos.',
    after:'Escribe tres pasos para vender un producto y compáralos con la actividad del inventario.'
  },
  resolver: {
    topic:'Fundamentos', stage:1, title:'De un problema a sus instrucciones', author:'Aprendo Informática', youtube:'QmMFMw-QzlE',
    language:'Español', start:134, end:203, photo:'stock', href:'#/simular/inventario',
    look:'En este fragmento, fíjate en qué datos entran y qué resultado se busca.',
    after:'En el simulador, cambia las cantidades y predice cuántas unidades quedan.'
  },
  variable: {
    topic:'Fundamentos', stage:1, title:'Variables y constantes desde cero', author:'Curso de programación desde cero', youtube:'6_ihs7kYN_4',
    language:'Español', photo:'stock', href:'#/leccion/c2',
    look:'Busca cómo un nombre permite volver a utilizar un valor en el programa.',
    after:'Escribe stock = 8. Si vendes 3 unidades, calcula el valor nuevo de stock.'
  },
  funcion: {
    topic:'Python', stage:2, title:'Qué es una función en programación', author:'Curso de programación con Python', youtube:'IF34NgjldXs',
    language:'Español', photo:'stock', href:'#/leccion/e3',
    look:'Identifica qué recibe una función y qué devuelve al terminar.',
    after:'Imagina una función que recibe 8 y 3 y devuelve las unidades que quedan.'
  },
  python: {
    topic:'Python', stage:2, title:'Variables en Python desde cero', author:'MoureDev', youtube:'Kp4Mvapo5kc',
    language:'Español', start:2938, end:3238, photo:'stock', href:'#/leccion/e1',
    look:'En este fragmento, observa cómo se guarda un valor con un nombre en Python.',
    after:'Abre la primera clase de Python y distingue texto de números antes de sumarlos.'
  },
  mostrador: {
    topic:'Redes', stage:3, title:'Sockets en Python: cliente y servidor', author:'Kristian Martinez Colina', youtube:'sWIrO8px9tE',
    language:'Español', photo:'puerto', href:'#/caso/turnos',
    look:'Busca qué programa espera una conexión y cuál la inicia. Escucha el papel del socket en cada uno.',
    after:'Vuelve al caso de la caja y la cocina y señala quién llama.'
  },
  muestras: {
    topic:'Redes', stage:3, title:'TCP y UDP con animaciones', author:'PowerCert Animated Videos', youtube:'uwoD5YsGACg',
    language:'Inglés', photo:'puerto', href:'#/caso/muestras',
    look:'Compara qué sucede con los mensajes si cambia el orden o falta uno.',
    after:'En el invernadero, decide cuál es la medición más reciente si llegan 1, 3 y 2.'
  },
  tcp: {
    topic:'Redes', stage:3, title:'El puerto y el servicio en TCP', author:'Harvard CS50 · Doug Lloyd', youtube:'GP7uvI_6uas',
    language:'Inglés', start:108, end:143, photo:'puerto', href:'#/taller/direccion',
    look:'Distingue la dirección del equipo del número que identifica el servicio.',
    after:'En 127.0.0.1:8768 identifica por separado el equipo y el puerto.'
  },
  ficha: {
    topic:'APIs', stage:4, title:'¿Qué es una API?', author:'EDteam', youtube:'u2Ms34GE14U',
    language:'Español', photo:'pedido', href:'#/caso/ficha',
    look:'Fíjate en qué necesita un programa de otro y qué información recibe.',
    after:'En el caso de Shinobi, encuentra qué pide la tienda y qué devuelve el catálogo.'
  },
  rest: {
    topic:'APIs', stage:4, title:'Cómo funciona una API REST', author:'Video en español', youtube:'w1LmnDSFuwY',
    language:'Español', photo:'pedido', href:'#/apis/rest',
    look:'Distingue la aplicación que pide información del servicio que responde.',
    after:'En la cafetería de Shinobi, identifica el método y la ruta de una consulta.'
  },
  http: {
    topic:'APIs', stage:4, title:'Qué reglas sigue una petición HTTP', author:'Harvard CS50 · Doug Lloyd', youtube:'4axL8Gfw2nI',
    language:'Inglés', start:48, end:95, photo:'pedido', href:'#/caso/ficha',
    look:'Observa cómo una petición y una respuesta siguen un formato acordado.',
    after:'Lee GET /productos/7 y separa la acción de la dirección.'
  },
  sql: {
    topic:'Proyecto', stage:5, title:'Consultar datos con SQL', author:'Harvard CS50 · Doug Lloyd', youtube:'AywtnUjQ6X4',
    language:'Inglés', photo:'stock', href:'#/sala/sql',
    look:'Relaciona una consulta con las filas que devuelve una tabla.',
    after:'En la sala de SQL, filtra las filas antes de construir el catálogo.'
  },
  git: {
    topic:'Proyecto', stage:5, title:'Git y GitHub desde cero', author:'MoureDev', youtube:'3GymExBkKjE',
    language:'Español', photo:'stock', href:'#/ruta/oficio',
    look:'Abre los capítulos iniciales para conocer qué guarda Git en el historial de un proyecto.',
    after:'Explica qué cambio de tu catálogo guardarías y cómo lo describirías.'
  }
};
Object.assign(campusExternal, {
  logica:{
    topic:'Fundamentos',stage:1,title:'Operadores relacionales y lógicos',
    author:'Recurso recomendado por la Universidad Veracruzana',youtube:'Vs5_Q7A_7Os',
    language:'Español',photo:'stock',
    look:'Distingue la comparación de los conectores Y, O y NO.'
  },
  'python-if':{
    topic:'Python',stage:2,title:'Condicionales en Python',
    author:'MoureDev',youtube:'Kp4Mvapo5kc',start:21442,end:21742,
    language:'Español',photo:'stock',
    look:'Fíjate en la condición y en las instrucciones que quedan dentro de cada camino.'
  },
  'python-for':{
    topic:'Python',stage:2,title:'Bucles en Python',
    author:'MoureDev',youtube:'Kp4Mvapo5kc',start:23822,end:24122,
    language:'Español',photo:'stock',
    look:'Sigue una vuelta del bucle y observa qué cambia antes de la siguiente.'
  },
  'python-listas':{
    topic:'Python',stage:2,title:'Listas en Python',
    author:'MoureDev',youtube:'Kp4Mvapo5kc',start:10872,end:11172,
    language:'Español',photo:'stock',
    look:'Busca dónde empieza la primera posición de una lista.'
  }
});
campusExternal.ventana = {
  topic:'Redes',stage:3,title:'TCP y la ventana deslizante',
  author:'Saidi Mohcin · Universidad de Alicante',youtube:'ZBgEBU7JTYk',
  language:'Español',photo:'puerto',
  look:'Fíjate en el número de secuencia, el ACK y el espacio que anuncia el receptor.'
};

// Cada etapa exige una práctica verificable y cuatro respuestas correctas en un mismo intento.
const masteryLessons = [
  {
    name:'Pensar como un programa', title:'De una tarea a los primeros pasos',
    intro:'Una tienda necesita saber cuántos cuadernos quedan. Antes de escribir código, vas a ordenar la tarea y dar nombre a sus datos.',
    idea:'Un algoritmo es una lista de pasos para resolver una tarea. Una variable es un nombre que usamos para recordar un valor que puede cambiar.',
    example:'Había 8 cuadernos. Llegan 2 cajas con 4 cuadernos cada una. Se venden 3. Primero calculas 2 × 4 = 8. Después 8 + 8 = 16. Por último, 16 − 3 = 13.',
    use:'En un trabajo de desarrollo, escribir estos pasos permite comprobar una regla antes de convertirla en código. Una cantidad equivocada en una tienda se convierte rápidamente en un pedido que no se puede entregar.',
    outcome:'Podrás seguir instrucciones, actualizar una variable y predecir el stock de una tienda.',
    urls:['#/leccion/c1','#/leccion/c2','#/leccion/b1','#/leccion/b2'],
    practice:'inventario',practiceLabel:'Reto · Calcula el inventario',
    questions:[
      {q:'Para resolver un problema con un programa, ¿qué conviene identificar primero?',options:['Los datos disponibles y el resultado que se necesita','El color del botón de la pantalla','El nombre del archivo'],ok:0,tip:'Antes de calcular, identifica qué sabes y qué tienes que obtener.',link:'#/leccion/c1'},
      {q:'El inventario era 8. Llegan 2 cajas con 4 unidades cada una. Se venden 3. ¿Cuántas quedan?',options:['13','11','16'],ok:0,tip:'Calcula lo que llega, súmalo al inventario y después resta lo vendido.',link:'#/simular/inventario'},
      {q:'Una variable stock contiene 5. El programa hace stock = stock − 2. ¿Qué valor guarda ahora?',options:['5','3','2'],ok:1,tip:'Lee el valor anterior de stock, calcula la resta y guarda el resultado bajo el mismo nombre.',link:'#/leccion/c2'},
      {q:'Una tienda vende solo si hay stock Y el artículo está publicado. Hay stock, pero está oculto. ¿Qué ocurre?',options:['Se permite la venta','Se rechaza la venta','La operación suma una unidad'],ok:1,tip:'Y exige que las dos condiciones sean verdaderas al mismo tiempo.',link:'#/leccion/b2'}
    ]
  },
  {
    name:'Programar con Python', title:'Dar instrucciones a Python',
    intro:'Una pantalla puede recibir «8» como texto. Python necesita que conviertas ese texto en un número antes de sumarlo.',
    idea:'Un tipo de dato indica con qué clase de valor trabaja el programa. Una cadena es texto. Un entero es un número sin decimales. Una función reúne instrucciones para realizar una tarea y puede devolver un resultado.',
    example:'Si recibes "8" y "2", int("8") convierte el primer texto en 8. Después puedes calcular 8 + 2 y obtener el número 10.',
    use:'Esto aparece cuando recibes datos de un formulario, un archivo o una petición. Si una persona escribe «dos», la conversión a entero falla y el programa tiene que tratar ese caso.',
    outcome:'Podrás distinguir texto y números, seguir un bucle y explicar una función.',
    urls:['#/leccion/e1','#/leccion/e2','#/leccion/e3'],
    practice:'cantidades',practiceLabel:'Reto · Convierte y suma',
    questions:[
      {q:'¿Qué hace int("8") en Python?',options:['Convierte el texto "8" en el número entero 8','Convierte 8 en una imagen','Borra el número 8'],ok:0,tip:'El texto está entre comillas. int() intenta interpretarlo como un número entero.',link:'#/leccion/e1'},
      {q:'total empieza en 0. Recorres [2, 3] y sumas cada número. ¿Cuál es el total?',options:['23','5','2'],ok:1,tip:'Escribe el valor de total después de cada vuelta del bucle.',link:'#/leccion/e2'},
      {q:'Una función recibe precio y cantidad y devuelve precio * cantidad. ¿Qué representan precio y cantidad?',options:['Los datos que recibe la función','Un archivo de salida','El nombre de dos servidores'],ok:0,tip:'Una función puede recibir valores de entrada para realizar su cálculo.',link:'#/leccion/e3'},
      {q:'Si una persona escribe "dos" y el código ejecuta int("dos"), ¿qué debe esperar el programa?',options:['Un error de conversión','El número 2 automáticamente','Una lista vacía'],ok:0,tip:'int() puede convertir texto con cifras enteras. Una palabra necesita otro tratamiento.',link:'#/simular/cantidades'}
    ]
  },
  {
    name:'Redes y sockets', title:'Conectar dos programas',
    intro:'La caja de una tienda debe avisar a la cocina. Vas a distinguir quién inicia la conexión y cómo viajan sus datos.',
    idea:'Una dirección IP identifica un destino en la red. Un puerto identifica un servicio en ese destino. Un socket es el punto de comunicación que usa un programa.',
    example:'La cocina espera en 127.0.0.1:8050. La caja conecta con esa dirección y puerto. TCP transporta los bytes en orden mientras la conexión funciona. La cocina responde cuando registra el pedido.',
    use:'Serás cliente al consultar un servicio existente. Serás servidor al construir el programa que espera esas consultas. En una pantalla de temperatura, UDP puede servir si el dato nuevo sustituye al anterior.',
    outcome:'Podrás distinguir cliente, servidor, puerto, socket y las decisiones de TCP y UDP.',
    urls:['#/taller/direccion','#/taller/socket','#/caso/turnos','#/caso/flujo','#/caso/muestras'],
    practice:'conexion',practiceLabel:'Reto · Conecta el cliente',
    questions:[
      {q:'La cocina ya escucha. ¿Quién inicia la conexión al enviar una comanda?',options:['La caja, como cliente','La cocina, como cliente','El número de puerto'],ok:0,tip:'Dibuja qué programa estaba esperando antes de que alguien pulsara Enviar.',link:'#/caso/turnos'},
      {q:'En 127.0.0.1:8050, ¿qué identifica el 8050?',options:['El puerto del servicio en ese equipo','La versión de Python','El número de pedido'],ok:0,tip:'La dirección señala el equipo. El número después de los dos puntos señala el servicio.',link:'#/taller/direccion'},
      {q:'TCP entrega PEDI en una lectura y DO 42 en otra. ¿Cómo sabe el programa que terminó el pedido?',options:['Usando la marca de fin acordada por la aplicación','Suponiendo que cada lectura contiene un pedido entero','Cambiando el puerto'],ok:0,tip:'TCP ofrece una secuencia de bytes. La aplicación necesita reconocer dónde termina cada mensaje.',link:'#/caso/flujo'},
      {q:'Una pantalla recibe por UDP las muestras 1, 3 y después 2. Quiere mostrar la más reciente. ¿Cuál conserva?',options:['La 3','La 2 por ser la última en llegar','La 1'],ok:0,tip:'Usa el número que la sonda escribió cuando tomó la muestra, no el orden de llegada.',link:'#/caso/muestras'}
    ]
  },
  {
    name:'APIs y HTTP', title:'Pedir información a un servicio',
    intro:'Una pantalla quiere mostrar el stock del producto 7. Otro programa guarda la ficha y puede responder a una petición.',
    idea:'Una API es un acuerdo sobre lo que un programa puede pedir a otro. HTTP es un conjunto de reglas para escribir peticiones y respuestas en la web. Un endpoint es un punto de acceso para realizar una operación.',
    example:'GET /productos/7 solicita la ficha 7. Si el catálogo la encuentra, puede responder 200 con un cuerpo que contiene stock: 4. La ruta indica qué ficha y GET expresa que se consulta.',
    use:'En una tienda consumes APIs al mostrar productos o pedidos. Cuando desarrollas el catálogo, escribes el servicio que recibe las peticiones, valida los datos y responde.',
    outcome:'Podrás leer un método, una ruta, un estado y el contenido de una respuesta.',
    urls:['#/apis/contrato','#/apis/viaje','#/apis/direccion','#/apis/rest','#/apis/mensajes','#/caso/ficha'],
    practice:'respuesta',practiceLabel:'Reto · Consulta una ficha',
    questions:[
      {q:'La ficha 7 existe. Quieres consultar su stock. ¿Qué petición se ajusta al ejemplo?',options:['GET /productos/7','POST /productos','GET /productos'],ok:0,tip:'Busca la acción de lectura y la ruta que incluye el identificador de la ficha.',link:'#/caso/ficha'},
      {q:'Una respuesta devuelve estado 200 y stock 4. ¿Qué número indica las existencias?',options:['4','200','7'],ok:0,tip:'El estado describe el resultado de la petición. El campo stock contiene la cantidad.',link:'#/apis/mensajes'},
      {q:'El catálogo responde 404 a GET /productos/9. ¿Qué revisarías primero?',options:['La ruta y si existe la ficha 9','El volumen del altavoz','La versión de la pantalla'],ok:0,tip:'El catálogo recibió la petición y respondió que no encuentra el recurso solicitado.',link:'#/caso/ficha'},
      {q:'¿Para qué sirve un endpoint en el contrato de esta API?',options:['Para identificar dónde realizar una operación','Para conectar físicamente el cable de red','Para convertir todos los datos en imágenes'],ok:0,tip:'Piensa en la operación que se puede hacer al llamar a una dirección determinada.',link:'#/apis/direccion'}
    ]
  },
  {
    name:'Tu primera API', title:'Construir un catálogo que recuerde',
    intro:'Ahora vas a reunir lo anterior para guardar un producto, consultarlo y comprobar que continúa ahí después de reiniciar.',
    idea:'Persistir significa guardar información para recuperarla después. Una base de datos organiza esos datos. Una prueba verifica si un comportamiento observado coincide con lo que se esperaba.',
    example:'El catálogo crea el producto 1, lo guarda en SQLite y devuelve su dirección. Después de reiniciar, una consulta de /productos/1 recupera la misma ficha.',
    use:'Una persona que desarrolla sistemas necesita mostrar qué cambió y cómo lo comprobó. Este proyecto te da un ejemplo concreto para explicar una ruta, una prueba y una decisión de almacenamiento.',
    outcome:'Podrás explicar cómo se crea, guarda, consulta y prueba una ficha.',
    urls:['#/mision','#/mi-api','#/sala/sql','#/ruta/oficio'],
    practice:'datos',practiceLabel:'Reto · Reinicia y consulta',
    questions:[
      {q:'¿Qué significa que un producto sea persistente?',options:['Que puede recuperarse después de reiniciar el servicio','Que aparece una vez en la pantalla','Que siempre tiene stock'],ok:0,tip:'Compara un dato guardado en memoria con uno guardado en una base de datos.',link:'#/simular/datos'},
      {q:'La API devuelve Location: /productos/1 al crear una ficha. ¿Para qué usarías esa ruta?',options:['Para consultar esa ficha','Para cambiar la dirección IP del servidor','Para cerrar el navegador'],ok:0,tip:'Location señala dónde encontrar el recurso recién creado.',link:'#/mision'},
      {q:'Una prueba dice que stock cero debe ser válido. ¿Qué dato probarías?',options:['stock = 0','stock = -1 solamente','Un nombre de archivo'],ok:0,tip:'Prueba exactamente el valor del límite que describe la regla.',link:'#/mi-api'},
      {q:'Reinicias el servidor y GET devuelve la misma ficha. ¿Qué has comprobado?',options:['La lectura del producto después de reiniciar','Que cualquier fallo de red es imposible','Que todos los usuarios tienen permiso de edición'],ok:0,tip:'Describe solo el comportamiento que observaste en esa prueba.',link:'#/simular/datos'}
    ]
  }
];
const masteryUnitStage = {fundamentos:1,logica:1,algoritmos:1,python:2,representacion:2,c:2,sistemas:2,redes:3,apis:4,datos:5,oficio:5};
const masteryGuideStage = {matematicas:1,algoritmos:1,binario:2,memoria:2,permisos:2,redes:3,paquetes:3,sql:5,pruebas:5};
const masterySimStage = {inventario:1,cantidades:2,conexion:3,respuesta:4,datos:5,integridad:5,firewall:5,registros:5};
function masteryStageForRoute(route){
  const {page,id}=route;
  if(page==='etapa'||page==='dominio'||page==='prueba')return Number(id)||1;
  if(page==='caso'||page==='repaso')return campusCases[id]?.stage||1;
  if(page==='video')return campusExternal[id]?.stage||1;
  if(page==='extra'&&id==='ventana')return 3;
  if(page==='banco'||page==='laboratorio')return 3;
  if(page==='mision'||page==='apis'||page==='guia-api'||page==='http-real')return 4;
  if(['mi-api','proyectos','experimentos','practica','tarjetas'].includes(page))return 5;
  if(page==='simular')return masterySimStage[id]||1;
  if(page==='taller')return masteryUnitStage[jrClinic(id)?.group]||1;
  if(page==='ruta'||page==='desafio'||page==='salas')return masteryUnitStage[id]||1;
  if(page==='sala')return masteryUnitStage[jrRoomOwner(id)?.id]||1;
  if(page==='atlas')return masteryGuideStage[id]||1;
  if(page==='leccion'||page==='enfoque'){
    const lesson=id||(page==='enfoque'?focusRecommended():'');
    if(/^[abc]/.test(lesson))return /^b[345]/.test(lesson)||/^c[34]/.test(lesson)?2:1;
    if(/^[deg]/.test(lesson))return 2;
    if(/^[hi]/.test(lesson))return 3;
    if(/^j/.test(lesson))return 5;
  }
  return 1;
}
function masteryUnlocked(stage){
  const records=campusState().mastery;
  for(let prior=1;prior<stage;prior++)if(!records[prior])return false;
  return true;
}
function masteryCurrent(){
  return masteryLessons.findIndex((_,i)=>!campusState().mastery[i+1])+1||masteryLessons.length;
}
function masteryStatus(stage){
  if(!masteryUnlocked(stage))return 'Bloqueada';
  return campusState().mastery[stage]?'Completada':'Disponible';
}
function masteryPreview(stage){
  return roadmapStages[stage-1]?previewStage(stage):navigate('#/ruta');
}

function masteryExam(stage){
  const lesson=masteryLessons[stage-1];
  if(!lesson)return navigate('#/ruta');
  if(!state.academy.junior.simulations[lesson.practice]){
    shellView('<article class="camp-page camp-reading">'+campusHeader('Comprobación · etapa '+stage,lesson.name)+
      '<section class="camp-paper"><h2>Primero haz el reto práctico</h2><p>Necesitas resolver «'+esc(lesson.practiceLabel.replace('Reto · ',''))+'» para comprobar que puedes aplicar la idea. Después contestarás cuatro preguntas.</p><a class="camp-primary" href="#/simular/'+lesson.practice+'">Abrir reto práctico</a> <a href="#/etapa/'+stage+'">Volver a la etapa</a></section></article>');
    return;
  }
  let answers=[];
  const previous=campusState().attempt;
  if(previous?.stage===stage&&Array.isArray(previous.answers))answers=[...previous.answers];
  function storeAttempt(){
    const old=campusState().attempt;
    campusState().attempt={stage,answers:[...answers],at:Date.now()};
    if(save())return true;
    campusState().attempt=old;return false;
  }
  function draw(){
    if(answers.length===lesson.questions.length)return finish();
    const index=answers.length,q=lesson.questions[index];
    shellView('<article class="camp-page camp-reading"><a class="camp-back" href="#/etapa/'+stage+'">← Guardar y salir</a>'+
      campusHeader('Comprobación · pregunta '+(index+1)+' de '+lesson.questions.length,lesson.name,'Necesitas cuatro aciertos en este intento. Al final podrás revisar las ideas que falten.')+
      '<form class="camp-paper mastery-question" id="mastery-form"><h2 tabindex="-1" id="mastery-question">'+esc(q.q)+'</h2><fieldset><legend>Elige una respuesta</legend>'+
      q.options.map((option,i)=>'<label><input type="radio" name="answer" value="'+i+'" required><span>'+esc(option)+'</span></label>').join('')+
      '</fieldset><button class="camp-primary" type="submit">'+(index===lesson.questions.length-1?'Ver resultado':'Siguiente pregunta')+'</button></form></article>');
    $('#mastery-form').onsubmit=e=>{
      e.preventDefault();const checked=e.currentTarget.querySelector('input:checked');if(!checked)return;
      answers.push(Number(checked.value));if(!storeAttempt()){answers.pop();return;}
      draw();$('#mastery-question')?.focus();
    };
  }
  function finish(){
    const wrong=lesson.questions.map((q,i)=>answers[i]===q.ok?null:q).filter(Boolean);
    if(!wrong.length){
      const old=campusState().mastery[stage],oldAttempt=campusState().attempt;
      campusState().mastery[stage]=old||Date.now();
      campusState().attempt=null;
      if(!save()){if(old)campusState().mastery[stage]=old;else delete campusState().mastery[stage];campusState().attempt=oldAttempt;return;}
      shellView('<article class="camp-page camp-reading">'+campusHeader('Comprobación superada','Has completado '+lesson.name)+
        '<section class="camp-paper"><h2>Práctica resuelta · 4 de 4</h2><p>Has aplicado las ideas de esta etapa y tus puntos están guardados en este navegador.</p>'+
        (stage<masteryLessons.length?'<a class="camp-primary" href="#/etapa/'+(stage+1)+'">Abrir '+esc(masteryLessons[stage].name)+'</a>':'<a class="camp-primary" href="#/certificado">Ver mi certificado</a>')+
        '<p><a href="#/ruta">Ver el plan completo</a></p></section></article>');
      return;
    }
    const count=lesson.questions.length-wrong.length;
    campusState().attempt=null;save();
    shellView('<article class="camp-page camp-reading">'+campusHeader('Resultado · '+count+' de '+lesson.questions.length,'Vamos a repasar')+
      '<section class="camp-paper"><p>La siguiente etapa se abre al acertar las cuatro preguntas en un mismo intento. Repasa las ideas que te faltan y vuelve a intentarlo cuando quieras.</p>'+
      wrong.map(q=>'<div class="mastery-help"><h3>'+esc(q.q)+'</h3><p>'+esc(q.tip)+'</p><a href="'+q.link+'">Repasar esta idea</a></div>').join('')+
      '<div class="camp-actions"><button class="camp-primary" id="mastery-again">Intentarlo de nuevo</button><a href="#/etapa/'+stage+'">Volver a la etapa</a></div></section></article>');
    $('#mastery-again').onclick=()=>{answers=[];draw();};
  }
  draw();
}
function masteryHttpLab(){
  shellView('<article class="camp-page camp-reading"><a class="camp-back" href="#/etapa/4">← Volver a la etapa de APIs</a>'+
    campusHeader('Práctica en internet','Consulta una API real','Vas a pedir una tarea de ejemplo y leer la respuesta que devuelve el servicio público JSONPlaceholder.')+
    '<section class="new-lesson-block"><h2>Antes de enviar</h2><p><strong>GET</strong> indica que quieres consultar datos. <strong>/todos/1</strong> identifica la primera tarea. El servidor responderá con un estado y, si encuentra la ficha, un cuerpo con sus campos.</p>'+
    '<form id="http-live-form" class="camp-paper"><label for="http-live-id">Elige el número de tarea <select id="http-live-id"><option value="1">1</option><option value="2">2</option><option value="200">200</option></select></label>'+
    '<p id="http-live-url">GET https://jsonplaceholder.typicode.com/todos/1</p><button class="camp-primary" type="submit">Enviar consulta</button></form>'+
    '<div class="new-worked"><strong>Respuesta del servicio</strong><p id="http-live-status" role="status">Todavía no has enviado la consulta.</p><pre id="http-live-body" hidden></pre><p id="http-live-explain"></p></div>'+
    '<p>La consulta usa datos de ejemplo. <a href="https://jsonplaceholder.typicode.com/guide/" target="_blank" rel="noopener noreferrer">Ver la guía de JSONPlaceholder</a></p>'+
    '<p><a href="#/simular/respuesta">Practicar también con el simulador de Shinobi</a></p></section></article>');
  const select=$('#http-live-id'),url=$('#http-live-url'),form=$('#http-live-form');
  const status=$('#http-live-status'),body=$('#http-live-body'),explain=$('#http-live-explain');
  function address(){return 'https://jsonplaceholder.typicode.com/todos/'+select.value;}
  select.onchange=()=>{url.textContent='GET '+address();};
  form.onsubmit=async event=>{
    event.preventDefault();
    const id=Number(select.value),button=form.querySelector('button');
    button.disabled=true;status.textContent='Esperando la respuesta del servicio…';body.hidden=true;explain.textContent='';
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(address(),{method:'GET',mode:'cors',credentials:'omit',signal:controller.signal,headers:{Accept:'application/json'}});
      const text=await response.text();
      if(!status.isConnected)return;
      status.textContent='HTTP '+response.status+(response.ok?' · Consulta recibida':' · El servicio respondió con un error');
      body.textContent=text.slice(0,6000);body.hidden=false;
      if(!response.ok)return;
      const value=JSON.parse(text);
      if(value.id!==id||typeof value.title!=='string'||typeof value.completed!=='boolean')throw Error('La respuesta no tiene la ficha esperada');
      explain.textContent='La ficha '+id+' tiene el título «'+value.title+'». El campo completed indica si está terminada: '+(value.completed?'sí':'no')+'.';
      if(!campusState().httpDone){
        campusState().httpDone=Date.now();
        if(save())explain.textContent+=' Ganaste 10 puntos por tu primera consulta real.';
        else campusState().httpDone=0;
      }
    }catch(error){
      if(status.isConnected){
        status.textContent='No se pudo completar la consulta. Revisa tu conexión o inténtalo de nuevo.';
        explain.textContent='Puedes seguir practicando con el simulador de Shinobi.';
      }
    }finally{
      clearTimeout(timer);if(button.isConnected)button.disabled=false;
    }
  };
}

// The cloud route follows one catalog service from a laptop to production.
const cloudLessons = [
  {
    id:'docker', title:'Arranca tu primer contenedor', tool:'Docker',
    situation:'Ana te pasa su catálogo. En su portátil arranca y en el tuyo falta una biblioteca. ¿Cómo podéis ejecutar el mismo programa con las mismas piezas?',
    terms:[['Imagen','Un paquete con el programa, sus dependencias y las instrucciones de arranque.'],['Contenedor','Una instancia de esa imagen que se ejecuta de forma aislada. Comparte el núcleo del sistema anfitrión.'],['Docker Engine','El motor que descarga imágenes y crea contenedores.']],
    analogy:'Una imagen se parece a una receta preparada para repetir. Dos cocineros pueden seguir la misma receta y servir dos platos distintos.',
    steps:[['Descargar','Docker busca la imagen hello-world en tu equipo. Si falta, la descarga del registro, el almacén de imágenes.'],['Crear','El motor crea un contenedor a partir de la imagen. La imagen queda disponible para repetir la prueba.'],['Ejecutar','El programa imprime un saludo y termina. Un contenedor puede finalizar correctamente en vez de quedarse encendido.']],
    local:'Con Docker instalado y el motor iniciado, abre una terminal. El primer comando comprueba la instalación. El segundo descarga un pequeño ejemplo público, lo ejecuta y elimina el contenedor al salir.',
    code:'docker version\ndocker run --rm hello-world', evidence:'Busca «Hello from Docker!» en la salida. Repite el segundo comando. La segunda ejecución puede reutilizar la imagen que ya descargaste.',
    question:'Tu compañera descargó una imagen ayer. Hoy quiere iniciar otra copia del programa. ¿Qué necesita crear?',choices:['Una cuenta de AWS','Un contenedor a partir de la imagen','Una nueva versión de la imagen'],answer:1,hint:'Piensa en la diferencia entre guardar la receta y preparar otro plato.',why:'Cada ejecución puede usar un contenedor nuevo con la misma imagen.',url:'https://docs.docker.com/get-started/'
  },
  {
    id:'puerto',title:'Abre un servicio en tu portátil',tool:'Docker y puertos',
    situation:'El servidor web está en marcha dentro de un contenedor. Tu navegador necesita una dirección para llegar hasta él.',
    terms:[['Servidor','Programa que espera peticiones y devuelve respuestas.'],['Puerto','Número que distingue un servicio de otro en un equipo.'],['127.0.0.1','Dirección de tu propio equipo.']],
    analogy:'Un edificio puede tener dos números para una misma entrega. La entrada está en la calle 8080 y el buzón interior lleva el número 80.',
    steps:[['Navegador','Abres http://127.0.0.1:8080 en tu propio equipo.'],['Puerto publicado','La opción -p conecta el puerto 8080 de tu equipo con el puerto 80 del contenedor.'],['Respuesta','Nginx, el servidor web de este ejemplo, recibe la petición en el 80 y devuelve su página.']],
    local:'Con Docker en marcha y el puerto 8080 libre, ejecuta el comando. Mantén la terminal abierta mientras visitas la dirección. Pulsa Ctrl+C en la terminal para parar la prueba.',
    code:'docker run --rm -p 127.0.0.1:8080:80 nginx:alpine',evidence:'Si ves «Welcome to nginx!», tu navegador recibió una respuesta del contenedor.',
    question:'Cambias 8080 por 9090 en el comando. ¿Qué dirección abres ahora?',choices:['http://127.0.0.1:80','http://127.0.0.1:8080','http://127.0.0.1:9090'],answer:2,hint:'Lee el primer puerto de izquierda a derecha. Es el que usa el navegador.',why:'El navegador entra por 9090 y Nginx sigue escuchando en el 80 del contenedor.',url:'https://docs.docker.com/engine/network/port-publishing/'
  },
  {
    id:'entrega',title:'Prueba un cambio antes de publicarlo',tool:'Java, Spring Boot y CI/CD',
    situation:'Una desarrolladora cambia el precio que devuelve el catálogo. El equipo necesita detectar una respuesta incorrecta antes de que llegue a una tienda.',
    terms:[['Java y Spring Boot','Java es un lenguaje. Spring Boot ayuda a construir y ejecutar servicios escritos en Java.'],['CI','Integración continua. Cada cambio activa una serie de comprobaciones automáticas.'],['CD','Entrega o despliegue continuo. Una versión validada queda lista para publicar o se publica automáticamente, según las reglas del equipo.']],
    analogy:'Una línea de montaje comprueba una pieza antes de empaquetarla. Si la medida falla, detiene esa entrega.',
    steps:[['Compilar','La cadena automática, o pipeline, transforma el código en un programa ejecutable.'],['Verificar','Las pruebas comprueban la respuesta del catálogo. El análisis de calidad revisa reglas del código. Un fallo requerido detiene la entrega.'],['Publicar','El equipo identifica la versión validada, la prueba en un entorno de ensayo y despliega ese mismo paquete.']],
    question:'Compila correctamente, pero la prueba esperaba precio 12 y recibió 0. ¿Qué debe hacer la cadena?',choices:['Detener la entrega y mostrar el fallo','Publicar porque compiló','Cambiar el precio esperado sin revisar la regla'],answer:0,hint:'Compilar solo comprueba una parte. La prueba representa un requisito del catálogo.',why:'La prueba fallida señala una diferencia observable que el equipo debe investigar antes de publicar.',url:'https://spring.io/guides/gs/spring-boot/'
  },
  {
    id:'iac',title:'Recrea el entorno desde una descripción',tool:'Infraestructura como código',
    situation:'Alguien crea una base de datos de ensayo desde una consola. Un mes después nadie recuerda sus opciones.',
    terms:[['Infraestructura','Recursos que necesita un servicio, como redes, almacenamiento y bases de datos.'],['IaC','Infraestructura como código. Describes los recursos en archivos que se pueden revisar y versionar.'],['Terraform, CloudFormation y CDK','Terraform compara configuración y recursos. CloudFormation gestiona plantillas de AWS. CDK permite escribir código que genera esas plantillas.']],
    analogy:'Un plano permite construir una segunda aula y revisar sus medidas antes de comprar los materiales.',
    steps:[['Describir','Escribe en el proyecto qué base necesita el entorno de ensayo.'],['Comparar','Revisa el plan de cambios. Si propone reemplazar una base con datos, investiga antes de aplicarlo.'],['Aplicar','Una ejecución aprobada crea o actualiza los recursos. El equipo conserva la descripción en el historial.']],
    question:'El plan propone destruir y recrear la base de producción al cambiar su nombre. ¿Cuál es el siguiente paso?',choices:['Aplicar inmediatamente','Revisar el reemplazo y la recuperación de datos','Borrar la descripción'],answer:1,hint:'Un cambio pequeño en el archivo puede tener un efecto distinto en el recurso.',why:'La vista previa permite detectar pérdida de datos antes de ejecutar cambios.',url:'https://developer.hashicorp.com/terraform/intro'
  },
  {
    id:'orquestar',title:'Mantén dos copias del catálogo',tool:'ECS, EKS y Kubernetes',
    situation:'Dos copias atienden pedidos. Una se detiene mientras el equipo duerme. Hace falta un programa que detecte la diferencia y reponga la copia.',
    terms:[['Orquestador','Sistema que coloca, supervisa y reemplaza contenedores.'],['ECS','Servicio de AWS para orquestar contenedores mediante tareas y servicios.'],['EKS','Servicio gestionado de Kubernetes en AWS. Kubernetes agrupa contenedores en unidades llamadas pods.']],
    analogy:'El encargado de un turno sabe que hacen falta dos cajas abiertas y llama a un sustituto cuando una cierra.',
    steps:[['Declarar','El equipo configura dos copias deseadas del catálogo.'],['Observar','Una deja de funcionar. El orquestador observa una copia disponible frente a dos deseadas.'],['Reponer','Arranca un reemplazo. El balanceador dirige peticiones a copias que pasaron la comprobación de salud.']],
    question:'Quieres aumentar la capacidad de una a tres copias. ¿Qué expresa esa intención?',choices:['Cambiar el nombre del catálogo','Borrar la imagen','Configurar tres réplicas deseadas'],answer:2,hint:'El orquestador compara la cantidad actual con la cantidad prevista.',why:'El número deseado orienta al orquestador para iniciar más copias.',url:'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html'
  },
  {
    id:'servicios',title:'Sigue un pedido a través de AWS',tool:'API Gateway, Lambda, SQS, SNS, S3 y RDS',
    situation:'La tienda acepta un pedido ahora y prepara el recibo después. El comprador necesita una respuesta mientras el trabajo continúa.',
    terms:[['API Gateway y Lambda','API Gateway recibe peticiones web. Lambda ejecuta una función cuando se activa, por ejemplo al recibir esa petición.'],['SQS y SNS','SQS guarda mensajes en una cola hasta que un consumidor los procesa. SNS distribuye una notificación a varios suscriptores.'],['RDS y S3','RDS gestiona bases relacionales con tablas. S3 guarda objetos como archivos PDF.']],
    analogy:'La caja registra la venta y deja una comanda en la cocina. El libro de ventas, la bandeja de comandas y el archivo de recibos cumplen trabajos distintos.',
    steps:[['Recibir','API Gateway pasa la petición a una función Lambda. La función valida el pedido y registra sus datos en una tabla de RDS.'],['Distribuir','En este ejemplo, un evento de pedido confirmado se publica en SNS. Una cola SQS suscrita conserva el trabajo de preparar el recibo.'],['Archivar','Un consumidor procesa la comanda, guarda el PDF en S3 y confirma que terminó. Debe poder reconocer un mensaje repetido.']],
    question:'El generador de recibos se detiene unos minutos. ¿Dónde debería esperar el trabajo pendiente?',choices:['En una cola SQS','En el nombre de dominio','En la memoria de la pantalla del cliente'],answer:0,hint:'Busca el equivalente de la bandeja de comandas pendientes.',why:'La cola permite retomar el trabajo mientras el mensaje siga dentro de su período de retención.',url:'https://aws.amazon.com/es/sqs/'
  },
  {
    id:'conexion',title:'Conecta el catálogo con un socio',tool:'VPC, DNS, balanceadores y conectividad',
    situation:'Un socio quiere consultar tu catálogo mediante una dirección estable y limitar desde dónde acepta las conexiones.',
    terms:[['VPC','Red virtual privada donde organizas recursos y reglas de acceso en AWS.'],['Route 53 y balanceador','Route 53 puede resolver un nombre mediante DNS. Un balanceador reparte peticiones entre destinos disponibles.'],['VPN y PrivateLink','Una VPN crea un túnel cifrado entre redes. PrivateLink permite acceder de forma privada a un servicio compatible mediante un punto de conexión.']],
    analogy:'El directorio indica a qué edificio ir. Dentro, recepción distribuye a los visitantes entre ventanillas disponibles.',
    steps:[['Localizar','El cliente resuelve el nombre del catálogo con DNS y obtiene un destino.'],['Conectar','HTTPS usa un certificado para verificar el nombre del servicio y establecer una conexión cifrada. Una lista de IP permitidas limita el origen de red.'],['Autorizar','El servicio comprueba las credenciales y el permiso sobre el pedido. Para una integración privada los equipos acuerdan rutas y un mecanismo compatible.']],
    question:'El socio llega desde una IP permitida. ¿Qué falta antes de entregarle los pedidos de una cuenta?',choices:['Publicar todas las tablas','Comprobar identidad y permisos','Crear un nombre más corto'],answer:1,hint:'Saber desde dónde llega una petición no indica qué pedidos puede leer.',why:'Los controles de red y los permisos de la aplicación resuelven preguntas diferentes.',url:'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html'
  },
  {
    id:'seguridad',title:'Da al servicio solo el acceso necesario',tool:'IAM, Secrets Manager y KMS',
    situation:'La aplicación necesita leer una credencial de un socio. Se quiere evitar guardar esa contraseña en el código compartido.',
    terms:[['IAM','Servicio que define identidades, roles y permisos de AWS.'],['Secrets Manager','Servicio para almacenar y recuperar secretos, con opciones de rotación.'],['KMS','Servicio para gestionar claves criptográficas y controlar su uso.']],
    analogy:'A quien entrega un pedido le das la llave del casillero correspondiente. Puedes cambiar la llave y registrar quién la usó.',
    steps:[['Guardar','El equipo registra el secreto en Secrets Manager y controla la clave de cifrado.'],['Permitir','La aplicación asume un rol con permiso para leer ese secreto concreto y usar la clave cuando corresponda.'],['Rotar','Al cambiar la credencial, verifica que el servicio obtiene la nueva versión y evita imprimir su valor en los registros.']],
    question:'El catálogo necesita leer un único secreto. ¿Qué permiso se ajusta mejor?',choices:['Administrar todos los servicios','Compartir la contraseña en Git','Leer el secreto concreto con el rol del catálogo'],answer:2,hint:'Enumera la acción y el recurso exactos que necesita la aplicación.',why:'Limitar acción y recurso aplica el principio de menor privilegio.',url:'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html'
  },
  {
    id:'observar',title:'Investiga un pedido lento',tool:'CloudWatch y observabilidad',
    situation:'Los pedidos tardan más que ayer. Antes de cambiar máquinas, el equipo necesita averiguar dónde se va el tiempo.',
    terms:[['Métrica','Medida numérica a lo largo del tiempo, como duración o número de errores.'],['Log','Registro de un hecho concreto, como un pedido rechazado.'],['Traza','Secuencia de pasos que siguió una petición a través de varios componentes.']],
    analogy:'Un reloj mide cuánto duró el viaje. El diario cuenta qué pasó y el itinerario muestra en qué tramo se gastó el tiempo.',
    steps:[['Detectar','Una alarma de CloudWatch observa la métrica de duración y avisa al equipo cuando supera el umbral configurado.'],['Localizar','Una traza muestra 40 ms en el catálogo y 1.900 ms esperando la base.'],['Contrastar','Busca registros del mismo intervalo y petición. Compara antes y después de la corrección.']],
    question:'Quieres saber qué parte de una petición concreta tardó más. ¿Qué abrirías primero?',choices:['Su traza','El total mensual de la factura','El inventario de imágenes'],answer:0,hint:'Necesitas ver los tramos individuales del mismo viaje.',why:'La traza vincula los pasos de esa petición con su duración.',url:'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html'
  },
  {
    id:'recuperar',title:'Recupera la tienda después de un fallo',tool:'Disponibilidad, copias y respuesta a incidentes',
    situation:'Un cambio deja pedidos sin procesar. Backend y soporte necesitan recuperar el servicio y saber cuántos pedidos quedaron afectados.',
    terms:[['Alta disponibilidad','Diseño que mantiene el servicio ante ciertos fallos, por ejemplo repartiendo copias entre zonas.'],['Autoescalado','Ajuste automático de capacidad según señales como carga o trabajo pendiente.'],['Recuperación ante desastres','Plan probado para restaurar servicio y datos después de un fallo grave.']],
    analogy:'Tener otra caja abierta ayuda cuando falla una caja. Una copia del libro de ventas permite recuperar la información si el libro se pierde.',
    steps:[['Contener','Asigna una coordinación, registra la hora, comunica el impacto y considera volver a la última versión estable.'],['Recuperar','Si faltan datos, restaura una copia en un entorno aislado y verifica pedidos concretos antes de usarla. Mide tiempo de recuperación y antigüedad de los datos.'],['Aprender','En el post-mortem, o revisión posterior, documenta cronología, factores contribuyentes y una acción con responsable y fecha.']],
    question:'Dos servidores replican el mismo borrado accidental. ¿Qué permite recuperar las filas anteriores?',choices:['Añadir más servidores','Restaurar datos de una copia anterior verificada','Aumentar el tráfico'],answer:1,hint:'Una réplica actual también puede contener el error.',why:'La recuperación necesita una versión de los datos anterior al borrado.',url:'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html'
  },
  {
    id:'coste',title:'Calcula el coste de servir un pedido',tool:'FinOps y trabajo en equipo',
    situation:'La factura mensual pasó de 100 a 120 unidades monetarias y los pedidos de 1.000 a 2.000. Producto quiere saber si cada venta cuesta más.',
    terms:[['FinOps','Práctica en la que ingeniería, finanzas y negocio relacionan costes tecnológicos con el valor obtenido.'],['Coste unitario','Coste dividido por las unidades relevantes, como pedidos procesados.'],['DevOps','Forma de colaborar en desarrollo y operación con responsabilidad compartida y automatización.']],
    analogy:'Una panadería puede gastar más harina en total y gastar menos harina por pan vendido.',
    steps:[['Comparar','Antes, 100 ÷ 1.000 = 0,10 por pedido. Ahora, 120 ÷ 2.000 = 0,06. Usa períodos y costes comparables.'],['Decidir','Finanzas revisa la factura. Producto acuerda la latencia aceptable. Backend y operaciones proponen ajustar capacidad.'],['Verificar','QA prueba tiempos y errores, móvil y frontend validan el flujo de compra y seguridad revisa permisos. Documenta el criterio y cómo revertir el ajuste.']],
    question:'El coste por pedido bajó pero aumentaron los pedidos fallidos. ¿Qué revisarías antes de declarar una mejora?',choices:['Solo el nombre del servicio','Solo la factura total','El coste por pedido exitoso y la calidad del servicio'],answer:2,hint:'Cuenta el resultado que realmente necesita el comprador.',why:'Una decisión de costes debe considerar el valor entregado y la fiabilidad.',url:'https://www.finops.org/framework/'
  }
];

const cloudChapters = [
  {name:'Docker y entrega continua', outcome:'Arranca el catálogo en un contenedor, conecta un puerto y comprueba una entrega.', start:0},
  {name:'Infraestructura en AWS', outcome:'Elige cómo ejecutar, conectar y proteger el catálogo en la nube.', start:3},
  {name:'Operar en producción', outcome:'Investiga un fallo, recupera el servicio y contrasta el coste de dos decisiones.', start:8}
];
const roadmapStages=[...masteryLessons,...cloudChapters];
function chapterMissions(stage){
  const i=stage-masteryLessons.length-1;
  return cloudLessons.slice(cloudChapters[i].start,cloudChapters[i+1]?.start);
}
function cloudStage(index){
  return masteryLessons.length+cloudChapters.filter(ch=>ch.start<=index).length;
}
function completedCloudMissions(){
  if(!masteryUnlocked(masteryLessons.length+1))return 0;
  const first=cloudLessons.findIndex(l=>!campusState().cloud?.[l.id]);
  return first<0?cloudLessons.length:first;
}
function stagePassed(stage){
  if(stage<=masteryLessons.length)return !!campusState().mastery[stage];
  return chapterMissions(stage).every(l=>campusState().cloud?.[l.id]);
}
function roadmapCurrent(){
  const index=roadmapStages.findIndex((_,i)=>!stagePassed(i+1));
  return index<0?roadmapStages.length:index+1;
}
function stageStatus(stage){
  if(stage>roadmapCurrent())return 'Bloqueada';
  return stagePassed(stage)?'Completada':'Disponible';
}
function stageMissionsUrl(stage){
  if(stage<=masteryLessons.length)return '#/etapa/'+stage;
  const missions=chapterMissions(stage);
  return '#/nube/'+(missions.find(l=>!campusState().cloud?.[l.id])||missions[0]).id;
}
function mentorPanel(image,title,detail){
  return '<aside class="dojo-mentor"><img alt="" src="'+deskPhotos[image]+'"><div><strong>'+esc(title)+'</strong><p>'+esc(detail)+'</p></div></aside>';
}
function lockedContent(title,preview,why,href,label){
  shellView('<article class="camp-page camp-reading"><a class="course-exit" href="#/ruta">Volver al mapa</a>'+
    campusHeader('Vista previa · Bloqueada',title,preview)+
    mentorPanel('dojo_kakashi','Antes de entrar',why)+'<a class="camp-primary" href="'+esc(href)+'">'+esc(label)+'</a></article>');
}
function searchRoadmap(term){
  const match=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const needle=match(term.trim());
  const rows=[];
  for(const [i,stage] of roadmapStages.entries()){
    const n=i+1;
    const main=n<=masteryLessons.length;
    const groupMatches=match(stage.name).includes(needle);
    const units=main?courseUnits(n):chapterMissions(n);
    const record=main?courseRecord(n):null;
    let open=stageStatus(n)!=='Bloqueada';
    for(const unit of units){
      const done=main?(record.solved[unit.id]||0)>=unit.questions.length:!!campusState().cloud?.[unit.id];
      if(groupMatches||match(unit.title+' '+(unit.tool||'')).includes(needle)){
        const url=main?'#/apunte/curso-'+n+'-'+unit.id:'#/nube/'+unit.id;
        rows.push('<li><a href="'+url+'">'+esc(unit.title)+'</a> · Etapa '+n+' · '+(open?(done?'Completada':'Disponible'):'Vista previa')+'</li>');
      }
      if(!done&&!stagePassed(n))open=false;
    }
  }
  shellView('<article class="camp-page"><h1>Buscar en el mapa</h1><p>'+rows.length+' coincidencias para «'+esc(term.trim())+'».</p><ul class="dojo-search">'+rows.join('')+'</ul><details class="dojo-search"><summary>Buscar también en los materiales complementarios</summary>'+jrSearchResults(term)+'</details><button id="clear-map-search">Volver al mapa</button></article>');
  $('#clear-map-search').onclick=()=>{query='';masteryRoadmap();};
  $$('.dojo-search a').forEach(a=>a.onclick=()=>{query='';});
}
function previewStage(stage){
  const current=roadmapCurrent(),previous=roadmapStages[stage-2];
  return lockedContent(roadmapStages[stage-1].name,roadmapStages[stage-1].outcome,
    'Se abre al completar la etapa '+(stage-1)+' · '+previous.name+'. Tu etapa disponible es la '+current+'.',
    stageMissionsUrl(current),'Continuar mi etapa disponible');
}
function lessonNote(key){
  return '<details class="shin-notes"><summary>Mis apuntes de esta clase</summary><label for="shin-note">¿Qué entendiste y qué quieres probar?</label><textarea id="shin-note" rows="3">'+esc(state.notes[key]||'')+'</textarea><small role="status" id="shin-note-status">Se guardan en este navegador.</small> <a href="#/cuaderno">Abrir mi cuaderno</a></details>';
}
function bindLessonNote(key){
  const field=$('#shin-note');
  if(field)field.oninput=()=>{
    state.notes[key]=field.value;
    $('#shin-note-status').textContent=save()?'Apunte guardado.':'No se pudo guardar el apunte.';
  };
}
function noteCatalog(){
  const entries=new Map(lessons.map(l=>[l.id,{id:l.id,title:l.title,url:lessonUrl(l.id)}]));
  for(let stage=1;stage<=5;stage++)for(const unit of courseUnits(stage)){
    if(!FOCUS[unit.id]){
      const id='curso-'+stage+'-'+unit.id;
      entries.set(id,{id,title:unit.title,url:'#/apunte/'+id});
    }
  }
  for(const lesson of cloudLessons){
    const id='nube-'+lesson.id;
    entries.set(id,{id,title:lesson.title,url:'#/nube/'+lesson.id});
  }
  return [...entries.values()];
}
function openNotedCourse(id){
  const match=/^curso-([1-5])-(.+)$/.exec(id||'');
  if(!match)return navigate('#/cuaderno');
  const stage=Number(match[1]);
  if(!masteryUnlocked(stage))return masteryPreview(stage);
  return courseOpenLegacy({page:'leccion',id:match[2]},stage);
}
function cloudTrack(id){
  const progress=campusState().cloud||{};
  const first=cloudLessons.findIndex(l=>!progress[l.id]);
  const index=cloudLessons.findIndex(l=>l.id===id);
  const map='#/ruta';
  const url=i=>'#/nube/'+cloudLessons[i].id;
  if(index<0){history.replaceState(null,'',map);return masteryRoadmap();}
  const l=cloudLessons[index],stage=cloudStage(index);
  if(stage>roadmapCurrent()){
    const current=roadmapCurrent();
    const previous=index?cloudLessons[index-1].title:masteryLessons.at(-1).name;
    return lockedContent(l.title,l.tool+' · Etapa '+stage,'Primero completa «'+previous+'». Ahora estás en la etapa '+current+' · '+roadmapStages[current-1].name+'.',stageMissionsUrl(current),'Continuar mi etapa disponible');
  }
  if(first!==-1&&index>first){
    return lockedContent(l.title,l.tool,'Primero concluye «'+cloudLessons[index-1].title+'».',url(first),'Continuar mi misión disponible');
  }
  const missions=chapterMissions(stage),number=missions.findIndex(m=>m.id===id)+1;
  const heading='<a class="course-exit" href="'+map+'">Volver al mapa</a><header class="course-title"><p class="pixel-eyebrow">Etapa '+stage+' de '+roadmapStages.length+' · Misión '+number+' de '+missions.length+'</p><h1>'+esc(l.title)+'</h1><p>'+esc(l.situation)+'</p></header>';
  const key='nube-'+id;
  let step=0,passed=!!progress[id];
  function draw(moveFocus=false){
    const frame=l.steps[step];
    const dockerLab=id==='puerto'&&step===2?'<section class="shin-lab"><h2>Prueba el puerto publicado</h2><p>Nginx espera en el puerto 80. Cambia la entrada de tu portátil y sigue la petición.</p><label>Puerto local <select id="lab-port"><option>8080</option><option>9090</option></select></label><output id="lab-route" aria-live="polite"></output></section>':'';
    const exercise='<section class="camp-paper"><h2>Comprueba tu decisión</h2><p>'+esc(l.question)+'</p><div class="lesson-explore-buttons">'+l.choices.map((c,i)=>'<button type="button" data-cloud-answer="'+i+'">'+esc(c)+'</button>').join('')+'</div><p role="status" id="cloud-feedback">'+(passed?esc(l.why):'')+'</p></section>';
    shellView('<article class="camp-page course-page">'+heading+mentorPanel(step===2?'dojo_sakura':'dojo_kakashi',step===2?'Mesa de práctica':'Guía de la misión',step===2?'Prueba tu decisión con el caso de esta misión.':l.tool)+lessonNote(key)+
      '<section class="course-block"><h2>Antes de empezar</h2><dl class="course-definitions">'+l.terms.map(([t,d])=>'<dt>'+esc(t)+'</dt><dd>'+esc(d)+'</dd>').join('')+'</dl><p class="new-worked">'+esc(l.analogy)+'</p></section>'+
      '<section class="camp-paper"><h2>Recorre el ejemplo</h2><ol class="shin-flow">'+l.steps.map(([name],i)=>'<li '+(step===i?'aria-current="step"':'')+'>'+esc(name)+'</li>').join('')+'</ol><h3 id="frame-heading" tabindex="-1">'+(step+1)+'. '+esc(frame[0])+'</h3><p>'+esc(frame[1])+'</p><div class="camp-actions"><button id="frame-back" '+(step===0?'disabled':'')+'>Anterior</button>'+(step<2?'<button id="frame-next" class="camp-primary">Siguiente paso</button>':'')+'</div></section>'+
      dockerLab+(step===2?(l.code?'<section class="camp-paper"><h2>Hazlo en tu equipo</h2><p>'+esc(l.local)+'</p><pre><code>'+esc(l.code)+'</code></pre><p>'+esc(l.evidence)+'</p></section>':'')+exercise:'')+
      '<p><a href="'+l.url+'" target="_blank" rel="noopener noreferrer">Documentación de '+esc(l.tool)+'</a></p>'+
      (step===2?'<div class="course-bottom"><button class="camp-primary" id="cloud-finish" '+(passed?'':'disabled')+'>'+ (index+1===cloudLessons.length?'Concluir y volver a la ruta':'Concluir y avanzar a la siguiente misión')+'</button></div>':'')+'</article>');
    bindLessonNote(key);
    const port=$('#lab-port');
    if(port){
      const route=()=>{$('#lab-route').textContent='Navegador en 127.0.0.1:'+port.value+' → Docker → Nginx en el puerto 80';};
      port.onchange=route;route();
    }
    $('#frame-back').onclick=()=>{if(step>0){step--;draw(true);}};
    if($('#frame-next'))$('#frame-next').onclick=()=>{step++;draw(true);};
    if(moveFocus)$('#frame-heading').focus();
    $$('[data-cloud-answer]').forEach(b=>b.onclick=()=>{
      const correct=Number(b.dataset.cloudAnswer)===l.answer;
      passed=correct;
      $('#cloud-feedback').textContent=correct?'Correcto. '+l.why:l.hint;
      $('#cloud-finish').disabled=!correct;
    });
    if($('#cloud-finish'))$('#cloud-finish').onclick=()=>{
      if(!passed)return;
      const campus=campusState(),previous=campus.cloud;
      campus.cloud={...previous,[id]:true};
      if(!save()){campus.cloud=previous;return;}
      if(number===missions.length){
        const final=stage===roadmapStages.length;
        shellView('<article class="camp-page camp-reading">'+campusHeader('Etapa '+stage+' completada',cloudChapters[stage-masteryLessons.length-1].name)+
          mentorPanel('dojo_win',final?'Recorrido completado':'Nueva etapa desbloqueada',final?'Completaste las ocho etapas del mapa.':roadmapStages[stage].name)+
          '<a class="camp-primary" href="'+(final?map:url(index+1))+'">'+(final?'Ver mi mapa completado':'Empezar la etapa '+(stage+1))+'</a></article>');
      }else navigate(url(index+1));
    };
  }
  draw();
}

// Cada ficha tiene una situación, vocabulario, razonamiento y dos pruebas distintas.
// Las actividades muestran modelos sencillos; no ejecutan código ni hacen llamadas de red.
const courseMaterials = {
  '1:c1': {
    situation:'Una tienda quiere calcular el precio final de una compra aplicando siempre los mismos pasos. Antes de escribir código, necesitas describir el procedimiento sin dejar instrucciones ambiguas.',
    terms:[['Algoritmo','Una secuencia ordenada y finita de instrucciones para realizar una tarea.'],['Entrada','El dato con el que comienza el procedimiento.'],['Salida','El resultado que obtenemos al terminar.']],
    problem:'La regla del ejemplo dice: toma una cantidad, duplícala y suma 1. ¿Qué sale si la entrada es 3?',
    steps:['Empieza con la entrada: 3.','Duplica la cantidad: 3 × 2 = 6.','Suma 1 al resultado anterior: 6 + 1 = 7.'],
    result:'La salida es 7. Si cambias el orden de las operaciones, describes otro procedimiento.',
    use:'Al preparar una compra, un cobro o la validación de un formulario, escribir primero los pasos te ayuda a detectar qué falta antes de programar.',
    prompt:'Cambia la entrada; los pasos permanecen iguales.',
    options:[['Entrada 3','3','Duplicar y sumar 1','7','3 × 2 + 1 = 7.'],['Entrada 5','5','Duplicar y sumar 1','11','5 × 2 + 1 = 11.']]
  },
  '1:c2': {
    situation:'Una caja empieza con cierta cantidad de dinero y recibe otro pago. El programa necesita recordar el saldo actualizado para usarlo en la siguiente operación.',
    terms:[['Variable','Un nombre con el que el programa conserva un valor que puede cambiar.'],['Asignación','La acción de guardar un valor bajo ese nombre; en estos ejemplos se escribe con =.'],['Expresión','Una cuenta o combinación de valores que produce un resultado. Si b = a y a contiene un número, b recibe ese valor; cambiar a después no cambia por eso el número guardado en b.']],
    problem:'La variable saldo empieza en 10. Se reciben 4 y después se retiran 3. ¿Cuál es el saldo final?',
    steps:['Guarda saldo = 10.','Calcula el pago: 10 + 4 = 14 y guarda saldo = 14.','Calcula la retirada: 14 − 3 = 11 y guarda saldo = 11.'],
    result:'El valor actual de saldo es 11. Cada asignación reemplaza el valor anterior para los pasos siguientes.',
    use:'Usarás variables para seguir el stock, el precio o la respuesta que una persona escribió en un formulario.',
    prompt:'Observa cómo cambia el saldo cuando cambia el pago.',
    options:[['Entran 4','Saldo inicial 10','+ 4, después − 3','11','Primero queda 14 y después 11.'],['Entran 8','Saldo inicial 10','+ 8, después − 3','15','Primero queda 18 y después 15.']]
  },
  '1:b1': {
    situation:'Una actividad admite personas de 18 años o más. Una persona de exactamente 18 llega a la entrada y necesitas comprobar la regla sin excluirla por error.',
    terms:[['Condición','Una afirmación que puede ser verdadera o falsa.'],['Comparación','Una pregunta que compara dos valores, por ejemplo si una edad es mayor que otra.'],['≥','Significa «mayor o igual que»; incluye el valor del límite.']],
    problem:'La condición es edad ≥ 18. ¿Se cumple para una persona de 18?',
    steps:['Identifica el límite: 18 años.','Compara: 18 es igual a 18.','Como ≥ incluye la igualdad, la condición es verdadera.'],
    result:'La persona de 18 cumple la condición. Con > 18, que significa «mayor que 18», no la cumpliría.',
    use:'Los límites aparecen en edades, horarios y cantidades mínimas. Probar el valor exacto evita errores en las fronteras de una regla.',
    prompt:'Compara dos edades con la misma regla.',
    options:[['Edad 18','edad = 18','¿18 ≥ 18?','Verdadero','La igualdad está incluida.'],['Edad 17','edad = 17','¿17 ≥ 18?','Falso','17 está por debajo del límite.']]
  },
  '1:b2': {
    situation:'Una tienda solo vende un artículo si está publicado y tiene unidades disponibles. No basta con cumplir uno de los requisitos.',
    terms:[['Condición','Una afirmación que puede ser verdadera o falsa.'],['AND','En inglés significa «Y»: exige que se cumplan todas las condiciones unidas.'],['Verdadero y falso','Los dos resultados posibles de cada condición en este ejemplo. En lógica se suelen representar como 1 y 0, respectivamente.']],
    problem:'El producto está publicado, pero tiene cero unidades. ¿La regla publicado AND con stock permite venderlo?',
    steps:['Comprueba la primera condición: publicado es verdadero.','Comprueba la segunda: con stock es falso porque hay cero unidades.','AND necesita las dos verdaderas; una de ellas es falsa.'],
    result:'La venta no se permite. El artículo debe estar publicado y tener al menos una unidad.',
    use:'Una regla con AND puede proteger una compra, por ejemplo al comprobar a la vez que hay stock y que el pago fue aprobado.',
    prompt:'Activa mentalmente ambos requisitos y compara los casos.',
    options:[['Publicado y con stock','Publicado: sí · Stock: sí','Las dos condiciones deben cumplirse','Se permite','AND es verdadero cuando ambas son verdaderas.'],['Publicado sin stock','Publicado: sí · Stock: no','Las dos condiciones deben cumplirse','No se permite','Falta una condición.']]
  },
  '1:or': {
    situation:'Una tienda acepta pagar con tarjeta o con efectivo. Una persona que tiene cualquiera de los dos medios puede pagar.',
    terms:[['Condición','Una afirmación que puede ser verdadera o falsa.'],['OR','En inglés significa «O»: basta con que al menos una condición sea verdadera.'],['O inclusivo','La versión de «O» que también acepta que las dos condiciones sean verdaderas.']],
    problem:'Una persona tiene tarjeta y efectivo. ¿La regla tarjeta OR efectivo se cumple?',
    steps:['Comprueba tarjeta: sí, es verdadero.','Comprueba efectivo: sí, también es verdadero.','OR pide al menos una condición verdadera; aquí hay dos.'],
    result:'La regla se cumple. Solo sería falsa si no hubiera ninguno de los dos medios.',
    use:'OR ayuda cuando existen alternativas válidas, como aceptar una identificación con documento o pasaporte.',
    prompt:'Cambia los medios de pago disponibles.',
    options:[['Solo efectivo','Tarjeta: no · Efectivo: sí','Basta al menos uno','Se puede pagar','Efectivo satisface la regla.'],['Ninguno','Tarjeta: no · Efectivo: no','Basta al menos uno','No se puede pagar','Ninguna alternativa se cumple.']]
  },
  '1:not': {
    situation:'Un local puede recibir visitas cuando no está cerrado. Necesitas transformar el estado «cerrado» en la condición opuesta.',
    terms:[['Condición','Una afirmación que puede ser verdadera o falsa.'],['NOT','En inglés significa «NO»: invierte el resultado de la condición que acompaña.'],['Negación','La operación de convertir verdadero en falso o falso en verdadero.']],
    problem:'El local está cerrado. ¿Es verdadera la condición NOT cerrado?',
    steps:['Comprueba cerrado: es verdadero.','Aplica NOT para invertir ese resultado.','La condición «no está cerrado» pasa a ser falsa.'],
    result:'No se cumple la condición para recibir visitas. Si cerrado fuera falso, NOT cerrado sería verdadero.',
    use:'NOT permite expresar reglas como «el producto no está bloqueado». Conviene leer la condición completa para evitar una negación invertida.',
    prompt:'Comprueba qué pasa al invertir cada estado.',
    options:[['Local cerrado','Cerrado: verdadero','Invertir con NOT','Falso','«No está cerrado» es falso.'],['Local abierto','Cerrado: falso','Invertir con NOT','Verdadero','«No está cerrado» es verdadero.']]
  },
  '2:e1': {
    situation:'Una persona escribe su edad en un formulario. Lo recibido como texto se parece a un número, pero no se comporta igual al hacer una cuenta.',
    terms:[['Python','Un lenguaje con el que escribimos instrucciones para una computadora.'],['Texto','Una secuencia de caracteres; por ejemplo, "20" contiene dos caracteres.'],['Número entero','Un número sin parte decimal, como 20. int() intenta convertir un texto apropiado en un entero.'],['input() y print()','input() recibe inicialmente texto; print() muestra en pantalla el valor que recibe.'],['+ con texto','Entre textos, + une caracteres: "2" + "3" produce "23". Entre números, 2 + 3 produce 5.']],
    problem:'El formulario entrega el texto "20". Queremos calcular la edad del año siguiente.',
    steps:['La entrada es "20", todavía representada como texto.','Convierte ese texto a entero: int("20") produce 20.','Ahora suma 1: 20 + 1 = 21.'],
    result:'El resultado numérico es 21. Una entrada como "hola" no se puede convertir así y debe tratarse como error.',
    use:'Necesitarás convertir y validar datos al recibir edades, cantidades o precios desde un formulario o archivo.',
    prompt:'Compara un texto numérico con uno que no lo es.',
    options:[['Texto "20"','"20"','int("20") y luego + 1','21','La conversión a entero funciona.'],['Texto "hola"','"hola"','Intentar int("hola")','Error de conversión','No representa un número entero; no se debe sumar sin validarlo.']]
  },
  '2:c3': {
    situation:'Una aplicación muestra «Aprobado» si la nota alcanza el mínimo y otro mensaje si no llega. El programa debe seguir solo el camino que corresponde.',
    terms:[['Condición','Una comparación que puede resultar verdadera o falsa.'],['if','En inglés «si»: ejecuta un bloque de instrucciones cuando la condición se cumple.'],['else','En inglés «si no»: señala el camino alternativo cuando la condición es falsa.']],
    problem:'La condición es nota ≥ 6. Una persona tiene nota 7. ¿Qué mensaje corresponde?',
    steps:['Sustituye nota por 7 en la condición.','Comprueba 7 ≥ 6: es verdadero.','Sigue el bloque de if y muestra «Aprobado».'],
    result:'Se muestra «Aprobado». El bloque alternativo no se ejecuta en este caso.',
    use:'Un programa usa decisiones así para validar cantidades o mostrar un aviso diferente según la información recibida.',
    prompt:'Prueba la misma regla con dos notas.',
    options:[['Nota 7','nota = 7','¿nota ≥ 6?','Aprobado','7 alcanza el mínimo.'],['Nota 5','nota = 5','¿nota ≥ 6?','No aprobado','5 no alcanza el mínimo y sigue el camino alternativo.']]
  },
  '2:c4': {
    situation:'Quieres sumar tres ventas. En vez de escribir una suma distinta para cada una, un programa puede repetir la misma tarea con cada valor.',
    terms:[['Bucle','Una estructura que repite una tarea según una regla.'],['Iteración','Cada vuelta o repetición del bucle.'],['Acumulador','Una variable que guarda un resultado parcial, como la suma hasta el momento.'],['while','En inglés «mientras»: repite una tarea mientras una condición sea verdadera. La variable del ciclo debe actualizarse para que pueda terminar.']],
    problem:'Las ventas son 2, 4 y 3. El total empieza en 0. ¿Qué total hay al terminar?',
    steps:['Primera vuelta: 0 + 2 = 2.','Segunda vuelta: 2 + 4 = 6.','Tercera vuelta: 6 + 3 = 9.'],
    result:'El acumulador termina en 9. Se ha sumado cada venta una sola vez.',
    use:'Repetir una operación por cada producto sirve para calcular totales, revisar registros y preparar informes.',
    prompt:'Sigue cada vuelta con listas distintas.',
    options:[['Ventas 2, 4, 3','Total inicial: 0','+2, +4, +3','9','Los totales parciales son 2, 6 y 9.'],['Ventas 1, 2, 5','Total inicial: 0','+1, +2, +5','8','Los totales parciales son 1, 3 y 8.']]
  },
  '2:e2': {
    situation:'Un programa de turnos debe imprimir los números del 1 al 3. La herramienta range de Python tiene una regla que conviene leer con cuidado.',
    terms:[['Bucle for','Una forma de repetir instrucciones para cada valor de una secuencia.'],['range(inicio, fin)','En Python produce enteros desde el inicio hasta antes del fin. Si solo recibe un número, como range(3), empieza en 0 y produce 0, 1 y 2.'],['Iteración','Cada vuelta en la que el bucle toma uno de esos valores.']],
    problem:'¿Qué números recorre for turno in range(1, 4)?',
    steps:['El inicio es 1, así que la primera vuelta usa 1.','Continúa con 2 y 3.','Se detiene antes de 4; el 4 no está incluido.'],
    result:'El bucle recorre 1, 2 y 3. Hay tres vueltas.',
    use:'Esta regla te ayuda a recorrer posiciones o crear turnos sin sumar una vuelta de más.',
    prompt:'Cambia el límite final y observa cuándo se detiene.',
    options:[['range(1, 4)','Inicio 1 · fin 4','Avanzar hasta antes del fin','1, 2, 3','El 4 queda fuera.'],['range(1, 3)','Inicio 1 · fin 3','Avanzar hasta antes del fin','1, 2','El 3 queda fuera.']]
  },
  '2:e3': {
    situation:'Un profesor guarda tres notas para calcular su media. En vez de crear un nombre distinto para cada nota, puede reunirlas en una lista.',
    terms:[['Lista','Una colección ordenada de valores.'],['Índice','La posición que identifica un elemento; en Python se empieza por 0.'],['Media','La suma de los valores dividida por la cantidad de valores.'],['len() y sum()','En Python, len(lista) cuenta los elementos y sum(lista) suma sus valores numéricos.']],
    problem:'En notas = [6, 8, 10], calcula la media y localiza la primera nota.',
    steps:['Suma las notas: 6 + 8 + 10 = 24.','Hay tres notas: 24 ÷ 3 = 8.','La primera nota, 6, está en el índice 0.'],
    result:'La media es 8 y notas[0] es 6. El índice 1 corresponde a la segunda nota.',
    use:'Las listas sirven para guardar resultados de pedidos, notas o productos y después recorrerlos o resumirlos.',
    prompt:'Elige qué posición consultar en la misma lista.',
    options:[['Índice 0','Lista: [6, 8, 10]','Leer notas[0]','6','En Python la primera posición es 0.'],['Índice 2','Lista: [6, 8, 10]','Leer notas[2]','10','La tercera posición es 2.']]
  },
  '2:funciones': {
    situation:'En varias partes de una tienda necesitas calcular cuánto stock queda después de una venta. Puedes darle un nombre a ese cálculo y reutilizarlo.',
    terms:[['Función','Un conjunto de instrucciones con nombre que puedes ejecutar cuando lo necesites.'],['Parámetro','Un nombre que recibe un dato al utilizar la función.'],['return','En Python significa «devolver»: entrega un resultado a quien llamó a la función.']],
    problem:'La función restante(stock, venta) devuelve stock − venta. ¿Qué ocurre al llamarla con 8 y 3?',
    steps:['La llamada restante(8, 3) entrega 8 como stock y 3 como venta.','La función calcula 8 − 3 = 5.','return devuelve 5 al lugar desde el que se llamó.'],
    result:'El resultado es 5. La misma función puede recibir otros valores sin volver a escribir la regla.',
    use:'Las funciones permiten reutilizar una validación o cálculo en varias operaciones de una aplicación.',
    prompt:'Cambia los datos de entrada y observa el valor devuelto.',
    options:[['8 unidades, venta de 3','stock 8 · venta 3','restar venta al stock','5','restante(8, 3) devuelve 5.'],['10 unidades, venta de 2','stock 10 · venta 2','restar venta al stock','8','restante(10, 2) devuelve 8.']]
  },
  '3:direccion': {
    situation:'Dos programas quieren hablar: uno de ellos debe encontrar el equipo y el servicio adecuado. La dirección y el puerto cumplen tareas diferentes.',
    terms:[['Dirección IP','Una etiqueta numérica que permite identificar un destino en una red.'],['Puerto','Un número que identifica un punto de comunicación de un servicio en un equipo.'],['127.0.0.1','Una dirección especial que apunta al propio equipo; sirve para hacer pruebas locales.']],
    problem:'Un catálogo escucha en 127.0.0.1:8100. ¿A dónde debe conectarse el programa que quiere consultarlo?',
    steps:['Lee 127.0.0.1: la conexión se queda en el mismo equipo.','Lee 8100: es el puerto en el que espera el catálogo.','El cliente usa ambos datos para intentar llegar a ese servicio.'],
    result:'Debe conectar con 127.0.0.1 y el puerto 8100. Que el puerto sea correcto no garantiza que el programa esté encendido.',
    use:'Al probar una API o una aplicación de red en tu computadora, localhost o 127.0.0.1 te permite apuntar a tu propio equipo y el puerto distingue el servicio.',
    prompt:'Dos servicios del mismo equipo esperan en puertos distintos.',
    options:[['Catálogo','127.0.0.1 · puerto 8100','Elegir equipo y servicio','Catálogo','El puerto 8100 identifica el destino de este ejemplo.'],['Otro servicio','127.0.0.1 · puerto 9000','Elegir equipo y servicio','Servicio del puerto 9000','La dirección es la misma, pero el puerto cambia el destino.']]
  },
  '3:socket': {
    situation:'Quieres escribir dos programas que se intercambien datos. Cada programa necesita una herramienta que le permita utilizar los mecanismos de comunicación del sistema.',
    terms:[['Socket','Un extremo de comunicación que un programa utiliza para enviar o recibir datos.'],['Cliente','En este ejemplo, el programa que inicia la comunicación.'],['Servidor','En este ejemplo, el programa que espera para atender conexiones o mensajes.']],
    problem:'En Python, canal = socket.socket(...) crea un socket y guarda la referencia en canal. ¿Ya se conectó con otro programa?',
    steps:['Se crea el extremo de comunicación y se guarda con el nombre canal.','Para TCP, un cliente todavía debe llamar a connect con una dirección y un puerto.','Cuando termina, puede llamar a canal.close() para cerrar ese extremo.'],
    result:'Crear el socket por sí solo no conecta con nadie. La clase y la conexión son pasos distintos.',
    use:'Usarás sockets directamente para aprender protocolos o integrarte con dispositivos; al consumir una API común, una biblioteca de HTTP normalmente los gestiona por ti.',
    prompt:'Distingue preparar el canal de conectar.',
    options:[['Crear socket','canal = socket.socket(...)','Preparar un extremo','Todavía no conectado','Crear la herramienta no inicia una conversación TCP.'],['Solicitar conexión','canal.connect((dirección, puerto))','Intentar contactar un servidor TCP','Conexión solicitada','Puede fallar si no hay nadie escuchando o la red no permite llegar.']]
  },
  '3:turnos': {
    situation:'Una caja envía pedidos a la cocina. La cocina tiene que estar disponible para que una caja pueda encontrarla e iniciar la conversación.',
    terms:[['TCP','Un protocolo de transporte que ofrece una conexión y un flujo ordenado de bytes entre programas.'],['Cliente','El programa que inicia esta conexión; aquí es la caja.'],['Servidor','El programa que espera y acepta conexiones; aquí es la cocina.']],
    problem:'La caja quiere enviar PEDIDO 42 a la cocina. ¿Quién espera y quién inicia la conexión?',
    steps:['La cocina abre el servicio en una dirección y un puerto y queda a la espera.','La caja, como cliente, inicia una conexión con esos datos.','La cocina acepta; la caja envía PEDIDO 42 y la cocina puede responder RECIBIDO 42.'],
    result:'La cocina sigue siendo servidor aunque responda. Los dos extremos pueden enviar datos después de conectar.',
    use:'Si una impresora de red ya ofrece un servicio TCP, normalmente programas un cliente que se conecta. Si creas el servicio que atiende a muchas cajas, programas el servidor.',
    prompt:'En cada caso identifica quién inicia y quién espera.',
    options:[['Pedir a una impresora','Impresora disponible · aplicación necesita imprimir','La aplicación conecta a la impresora','Aplicación: cliente','La impresora ya ofrece el servicio.'],['Crear el catálogo','Varias pantallas consultarán un catálogo','El catálogo espera las conexiones','Catálogo: servidor','Cada pantalla inicia su propia consulta.']]
  },
  '3:flujo': {
    situation:'Una caja envía PEDIDO 42 a la cocina por TCP, pero la primera lectura solo devuelve PEDI. Necesitas saber si ya llegó el pedido completo.',
    terms:[['Byte','Una unidad de información formada por ocho bits.'],['Flujo de bytes','Una secuencia ordenada de datos; una lectura puede entregar solo una parte o juntar varios mensajes.'],['Delimitador','Una marca acordada que indica el final de un mensaje; en este ejemplo, un salto de línea.']],
    problem:'La caja envía PEDIDO 42 seguido de un salto de línea. La cocina lee primero PEDI y luego DO 42 con ese salto.',
    steps:['Guarda PEDI. Todavía no hay marca de final.','Añade DO 42 y detecta el salto de línea acordado.','Une los fragmentos y procesa el pedido completo: PEDIDO 42.'],
    result:'Una lectura de TCP no equivale necesariamente a un mensaje. La aplicación usa la marca acordada para separar los pedidos.',
    use:'Esto importa al hablar directamente con un lector o una impresora mediante TCP. En una API web, la biblioteca HTTP suele encargarse de delimitar los mensajes.',
    prompt:'Comprueba si ya apareció el final acordado.',
    options:[['Solo llegó PEDI','Fragmento: PEDI','Buscar el salto de línea','Seguir leyendo','Aún no apareció la marca de final.'],['Llegó el resto','PEDI + DO 42 + salto de línea','Unir hasta la marca','PEDIDO 42 completo','Ahora sí hay un mensaje completo.']]
  },
  '3:muestras': {
    situation:'Un sensor envía temperaturas frecuentes a una pantalla. Algunas lecturas pueden llegar tarde o no llegar; una lectura más nueva puede reemplazar a la anterior.',
    terms:[['UDP','Un protocolo de transporte que envía mensajes independientes sin establecer primero una conexión como TCP.'],['Datagrama','Cada mensaje independiente enviado mediante UDP.'],['Número de muestra','Un número que la aplicación añade para reconocer el orden en que se tomaron las medidas.']],
    problem:'El panel muestra la muestra 3, de 21 °C. Después recibe la muestra 2, de 19 °C. ¿Cuál conserva?',
    steps:['La muestra 3 ya está en pantalla y su número es 3.','La muestra recibida tiene número 2; se tomó antes.','El panel programado para mostrar la más reciente conserva la muestra 3.'],
    result:'Permanece 21 °C. UDP no garantiza por sí solo que todos los mensajes lleguen ni que lleguen en orden; la aplicación decide cómo manejarlos.',
    use:'UDP puede servir para medidas frecuentes o comunicación en tiempo real cuando una actualización nueva reemplaza a otra. Para facturación, necesitas mecanismos que eviten perder registros.',
    prompt:'Decide qué hace el panel con cada lectura recibida.',
    options:[['Llega una anterior','Ya está la muestra 3 · llega la 2','Comparar los números','Conservar muestra 3','La 2 es más antigua aunque haya llegado después.'],['Llega una nueva','Ya está la muestra 3 · llega la 5','Comparar los números','Mostrar muestra 5','La 5 se tomó después; la 4 podría haberse perdido.']]
  },
  '4:contrato': {
    situation:'Una pantalla necesita mostrar el stock de un producto, pero el dato vive en otro programa: el catálogo de la tienda.',
    terms:[['API','Interfaz de programación de aplicaciones: un acuerdo para que un programa use datos o funciones de otro.'],['Petición','El mensaje con el que un programa solicita una operación.'],['Respuesta','El mensaje que devuelve el otro programa con el resultado o un error.'],['Interfaz','La parte que otro programa puede usar. Una API también puede existir dentro de un teléfono o una biblioteca, sin usar internet.']],
    problem:'La pantalla quiere conocer el stock del producto 7. ¿Cómo usa el acuerdo del catálogo?',
    steps:['La pantalla prepara una petición para consultar el producto 7.','El catálogo busca la ficha siguiendo las reglas de su API.','Devuelve una respuesta con el stock o con una explicación de que la ficha no existe.'],
    result:'La pantalla usa el resultado sin necesitar conocer cómo guarda internamente el catálogo sus datos.',
    use:'Consumirás APIs cuando una aplicación consulte pagos, productos o mapas. Crearás una API cuando otro programa necesite usar tu servicio.',
    prompt:'Compara consultar y ofrecer el catálogo.',
    options:[['La pantalla consulta','Necesita el stock del producto 7','Envía una petición','Consume la API','Usa un servicio que ya existe.'],['El catálogo responde','Recibe una consulta del producto 7','Busca la ficha y contesta','Ofrece la API','Implementa el acuerdo que otros programas utilizan.']]
  },
  '4:viaje': {
    situation:'Una persona pulsa «Ver producto» y su navegador necesita pedir los datos al catálogo. Veamos el recorrido completo sin saltarnos quién hace qué.',
    terms:[['Cliente','El programa que inicia la petición; en este caso, la pantalla.'],['Servidor','El programa que recibe la petición y prepara una respuesta. Un mismo programa puede ser servidor en una conversación y cliente de otro servicio en otra.'],['HTTP','Protocolo de transferencia de hipertexto: un conjunto de reglas para expresar peticiones y respuestas en la web.']],
    problem:'La pantalla solicita el producto 7 a un catálogo web. ¿Qué viaja en cada dirección?',
    steps:['La pantalla, como cliente, envía una petición HTTP al catálogo.','El servidor la recibe, busca el producto y prepara el resultado.','La respuesta vuelve al cliente, que puede mostrar el producto.'],
    result:'La petición viaja del cliente al servidor y la respuesta regresa. El servidor no es necesariamente otra computadora: también puede estar en tu propio equipo.',
    use:'Dibujar este viaje ayuda a encontrar dónde revisar cuando una pantalla no muestra datos: solicitud, servicio o respuesta.',
    prompt:'Sigue las flechas de la comunicación.',
    options:[['Primera flecha','Pantalla → catálogo','Pedir producto 7','Petición','La pantalla inicia la consulta.'],['Flecha de vuelta','Catálogo → pantalla','Devolver el resultado','Respuesta','El catálogo devuelve datos o un error.']]
  },
  '4:direccion': {
    situation:'El catálogo tiene muchos productos. La pantalla necesita pedir una ficha concreta e indicar qué quiere hacer con ella.',
    terms:[['Ruta','La parte de la dirección que identifica un recurso dentro de un servicio; por ejemplo, /productos/7.'],['Método HTTP','La acción indicada en la petición, por ejemplo GET para consultar.'],['Endpoint','Punto de acceso: una operación disponible en una dirección; para entender este ejemplo, léelo como método más ruta.'],['{id} y ?','En la documentación, {id} es un espacio para un identificador real. Después de ? pueden aparecer filtros, como ?estado=listo.'],['DELETE','Método HTTP que suele solicitar la eliminación de un recurso según el contrato del servicio.']],
    problem:'La documentación indica GET /productos/7. ¿Qué representa cada parte?',
    steps:['GET indica que se solicita una lectura.','/productos señala la colección de productos.','/7 identifica la ficha 7 dentro de esa colección.'],
    result:'GET /productos/7 consulta la ficha 7 según el contrato de este catálogo. GET y la ruta cumplen funciones diferentes.',
    use:'Leer método y ruta por separado te permite construir solicitudes correctas y entender la documentación de una API.',
    prompt:'Cambia el identificador sin cambiar la acción.',
    options:[['Producto 7','GET /productos/7','Consultar la ficha 7','Lee el producto 7','GET indica lectura y 7 identifica la ficha.'],['Producto 9','GET /productos/9','Consultar la ficha 9','Lee el producto 9','La acción es igual; cambió la ficha solicitada.']]
  },
  '4:rest': {
    situation:'Una tienda quiere consultar, crear o modificar productos usando una API web. El diseño debe dejar claro qué recurso se trata y qué acción se solicita.',
    terms:[['Recurso','La cosa que la API representa, como una ficha de producto.'],['REST','Un estilo de diseño para sistemas en red que organiza, entre otras cosas, el acceso a recursos mediante una interfaz uniforme.'],['GET y POST','Métodos HTTP: GET suele consultar; POST suele enviar datos para crear o procesar algo según el contrato.'],['PATCH','Método HTTP usado para solicitar cambios parciales de un recurso cuando el servicio lo admite.'],['Peticiones sin estado de sesión','Cada petición incluye la información necesaria para procesarla. El servidor puede seguir guardando los productos o pedidos.']],
    problem:'La API del ejemplo ofrece GET /productos/7 y POST /productos. ¿Cuál se usa para leer la ficha 7?',
    steps:['Identifica la intención: leer una ficha existente.','La ruta /productos/7 señala la ficha solicitada.','GET indica la lectura; POST /productos tiene otra operación definida por el catálogo.'],
    result:'Usa GET /productos/7 para esa consulta. El significado exacto de cada operación siempre se confirma en la documentación.',
    use:'Diseñar recursos y acciones de forma consistente ayuda a otras personas a integrar y mantener tu servicio.',
    prompt:'Compara las dos acciones de este catálogo.',
    options:[['Consultar una ficha','GET /productos/7','Leer un recurso existente','Consulta','La ruta identifica el producto 7.'],['Crear una ficha','POST /productos + datos','Enviar datos de un producto','Creación solicitada','El catálogo decide si acepta los datos y responde.']]
  },
  '4:mensajes': {
    situation:'El catálogo responde a una consulta. Para saber si funcionó y qué producto devolvió necesitas leer distintas partes de la respuesta.',
    terms:[['Código de estado HTTP','Un número que comunica el resultado general de la petición; 200 indica éxito y 404 que no se encontró lo solicitado.'],['Cabecera','Una etiqueta con información adicional sobre el mensaje, como el tipo de contenido.'],['Cuerpo','La parte del mensaje que transporta el contenido, por ejemplo los datos de un producto.'],['JSON','Un formato de texto para representar datos, por ejemplo {"cantidad":2}.'],['201 y Location','201 suele indicar que se creó un recurso. La cabecera Location puede indicar su dirección.']],
    problem:'El catálogo responde con estado 200 y un cuerpo que contiene stock: 4. ¿Qué indica cada dato?',
    steps:['El estado 200 indica que la petición se atendió con éxito.','El cuerpo contiene el dato de la aplicación: quedan 4 unidades.','Una cabecera puede indicar el formato del cuerpo, por ejemplo application/json.'],
    result:'200 describe el resultado de HTTP; 4 es una cantidad del producto. No significan lo mismo.',
    use:'Separar estado, cabeceras y cuerpo ayuda a diagnosticar si faltan datos, hay un error o el formato es distinto del esperado.',
    prompt:'La misma consulta puede tener resultados diferentes.',
    options:[['Ficha encontrada','Estado 200 · stock 4','Leer estado y cuerpo','Consulta correcta, 4 unidades','El número 4 es un dato del producto.'],['Ficha inexistente','Estado 404','Leer el estado','No se encontró','El servidor respondió, pero no encontró lo solicitado.']]
  },
  '4:familias': {
    situation:'Al buscar cómo conectar sistemas puedes encontrar API web, bibliotecas, REST o GraphQL. Esas palabras describen aspectos diferentes, no una única lista de rivales.',
    terms:[['API de biblioteca','Funciones que usa tu programa desde una biblioteca instalada.'],['API web','Una interfaz a la que accedes mediante la red, a menudo usando HTTP.'],['REST y GraphQL','Dos formas de diseñar o consultar APIs; GraphQL usa un lenguaje de consulta para pedir campos definidos por el servicio.'],['RPC','Llamada a procedimiento remoto: una forma de pedir una operación por su nombre y sus datos de entrada.'],['Acceso privado','Una API privada o de socios restringe quién puede usarla; también puede ser web y usar REST.']],
    problem:'Necesitas consultar productos de otra aplicación por internet. ¿Qué debes mirar primero?',
    steps:['Comprueba que el servicio ofrece una API accesible por red.','Lee su documentación para conocer cómo autenticarte y qué operaciones admite.','Sigue el formato que ofrece: por ejemplo, rutas de una API REST o consultas GraphQL.'],
    result:'Una API web describe dónde se accede; REST o GraphQL describen formas de organizar o pedir datos. Una biblioteca también puede tener su propia API.',
    use:'En un trabajo real no eliges solo por el nombre: revisas el contrato, los datos disponibles y las necesidades de la aplicación.',
    prompt:'Clasifica dos situaciones distintas.',
    options:[['Función instalada','Tu programa llama una función de una biblioteca','Usar una interfaz en el mismo programa','API de biblioteca','La interfaz expone funciones utilizables desde tu código.'],['Catálogo remoto','Tu programa envía una consulta por internet','Usar una interfaz por la red','API web','Todavía debes leer qué formato y operaciones admite.']]
  },
  '4:avisos': {
    situation:'Una tienda necesita saber cuándo un pedido está listo. Puede preguntar periódicamente o recibir un aviso cuando ocurre el cambio.',
    terms:[['Consulta periódica','La aplicación pregunta cada cierto tiempo si hubo cambios.'],['Evento','Un hecho que ocurrió, como «pedido preparado».'],['Webhook','Un aviso que un servicio envía a una dirección preparada por otro programa cuando sucede un evento.'],['WebSocket y SSE','WebSocket permite mensajes en ambos sentidos por una conexión abierta. SSE permite que el servidor envíe novedades al cliente en un sentido.']],
    problem:'El catálogo avisa al sistema de entregas cuando el pedido 42 está listo. ¿Quién envía el aviso?',
    steps:['El sistema de entregas prepara una dirección para recibir avisos y la registra.','El catálogo detecta que el pedido 42 está listo.','El catálogo envía un mensaje a esa dirección; el receptor comprueba el aviso y actúa.'],
    result:'El catálogo inicia el aviso en este ejemplo. Para usarlo en producción hay que verificar su origen y gestionar posibles reintentos.',
    use:'Los avisos son útiles para pagos o pedidos, cuando interesa reaccionar a cambios sin consultar continuamente.',
    prompt:'Compara quién inicia cada intercambio.',
    options:[['Consultar periódicamente','La pantalla pregunta cada minuto','¿Está listo el pedido?','La pantalla inicia','Puede recibir la misma respuesta varias veces.'],['Recibir un aviso','El catálogo detecta el cambio','Envía un aviso al receptor','El catálogo inicia','El receptor necesita una dirección preparada para recibirlo.']]
  },
  '4:acceso': {
    situation:'Dos personas usan un catálogo. Una puede consultar los productos; otra también tiene permiso para cambiar los precios.',
    terms:[['Autenticación','Comprobar quién se presenta, por ejemplo mediante credenciales.'],['Autorización','Comprobar qué acciones tiene permiso para realizar esa identidad.'],['Credencial','Un dato usado para demostrar identidad, como una contraseña o una clave de acceso.'],['401 y 403','En HTTP, 401 suele indicar que faltan credenciales válidas; 403 que el servidor rechaza la operación por falta de permiso u otra política.'],['OAuth 2.0','Un marco para delegar acceso limitado a una aplicación sin entregarle la contraseña de la cuenta.']],
    problem:'Una persona inició sesión correctamente e intenta cambiar un precio. Su cuenta solo permite consultar.',
    steps:['La autenticación confirma qué cuenta hizo la petición.','El servicio comprueba los permisos de esa cuenta para cambiar precios.','La cuenta solo puede consultar, por lo que la modificación se rechaza.'],
    result:'Haber iniciado sesión no concede automáticamente permiso para cualquier acción.',
    use:'Necesitas ambas comprobaciones al proteger pedidos, cuentas y operaciones administrativas de una API.',
    prompt:'Compara dos permisos sobre la misma operación.',
    options:[['Cuenta de lectura','Identidad confirmada · permiso de consulta','Intentar cambiar un precio','Rechazar cambio','La identidad es válida, pero no tiene ese permiso.'],['Cuenta administradora','Identidad confirmada · permiso para modificar','Intentar cambiar un precio','Permitir según la regla','La cuenta tiene el permiso requerido en este ejemplo.']]
  },
  '5:j1': {
    situation:'Una tienda guarda clientes en una tabla y necesita mostrar solo los nombres de quienes tienen 18 años o más.',
    terms:[['Base de datos','Un sistema para guardar y consultar información organizada.'],['Tabla','Una colección de registros organizados en filas y columnas.'],['SQL','Lenguaje de consulta estructurado: permite pedir o modificar datos en muchas bases de datos.']],
    problem:'La tabla tiene Ana, 17 años; Beto, 20; y Carla, 25. Queremos nombres con edad ≥ 18.',
    steps:['La consulta SELECT nombre FROM clientes pide la columna nombre de la tabla clientes.','WHERE edad >= 18 añade la condición de edad mínima.','Ana no cumple; Beto y Carla sí cumplen y aparecen en el resultado.'],
    result:'El resultado contiene Beto y Carla. La tabla conserva también a Ana: esta consulta solo selecciona filas.',
    use:'Consultar datos es habitual en catálogos, pedidos e informes. Siempre debes comprobar qué filas elige una condición.',
    prompt:'Cambia la edad mínima de la consulta.',
    options:[['Mínimo 18','Ana 17 · Beto 20 · Carla 25','Elegir edad ≥ 18','Beto y Carla','Ana queda por debajo del límite.'],['Mínimo 21','Ana 17 · Beto 20 · Carla 25','Elegir edad ≥ 21','Carla','Solo Carla cumple esa condición.']]
  },
  '5:proyecto': {
    situation:'Vas a construir un catálogo para que una pantalla consulte productos. Necesitas distinguir el programa que pide de aquel que busca y responde.',
    terms:[['Cliente','El programa que inicia una solicitud; aquí, la pantalla de la tienda.'],['Servidor','El programa que recibe la solicitud y ofrece el catálogo.'],['GET /productos/7','Una petición HTTP que, según este proyecto, consulta la ficha con identificador 7.']],
    problem:'La pantalla pide GET /productos/7 y la ficha existe con stock 4. ¿Qué hace el servicio?',
    steps:['Recibe la petición y reconoce la ruta /productos/7.','Busca la ficha con identificador 7 en su almacenamiento.','Prepara una respuesta de éxito con la información de la ficha.'],
    result:'La pantalla recibe la ficha y puede mostrar 4 unidades. Si la ficha no existe, el servicio responde según su contrato, por ejemplo con 404.',
    use:'Este es el recorrido que implementarás al crear tu primera API: recibir, buscar, decidir y responder.',
    prompt:'Compara una ficha existente con una inexistente.',
    options:[['Existe la ficha 7','GET /productos/7 · ficha encontrada','Buscar y responder','200 con datos','El cuerpo puede contener el stock.'],['No existe la ficha 9','GET /productos/9 · ficha ausente','Buscar y responder','404','La respuesta indica que no se encontró.']]
  },
  '5:guardar': {
    situation:'Creas un producto y después reinicias el servidor. Quieres que siga existiendo cuando vuelvas a consultarlo.',
    terms:[['Memoria temporal','Espacio que usa un programa mientras se ejecuta; sus datos pueden desaparecer al terminar.'],['Persistencia','Capacidad de guardar información para recuperarla más adelante.'],['SQLite','Un sistema de base de datos que puede almacenar sus tablas en un archivo del equipo.']],
    problem:'Guardas el producto 1 en SQLite, reinicias el servicio y consultas otra vez el producto 1.',
    steps:['El servicio escribe los datos del producto en la base de datos.','El proceso se detiene y vuelve a iniciarse.','El servicio consulta el mismo archivo y recupera la ficha.'],
    result:'Si aparece la misma ficha tras el reinicio, comprobaste ese caso de persistencia. Conviene probar también otros errores y respaldar los datos.',
    use:'Persistir productos y pedidos evita depender únicamente de la memoria de un proceso que puede detenerse.',
    prompt:'Compara dónde se guardó la ficha.',
    options:[['Solo memoria','Producto en una variable temporal','Reiniciar el programa','Puede perderse','La variable del proceso anterior deja de existir.'],['Archivo SQLite','Producto guardado en la base','Reiniciar y consultar','Puede recuperarse','El servicio debe volver a abrir el archivo correcto.']]
  },
  '5:pruebas': {
    situation:'Tu catálogo debe aceptar stock cero y rechazar cantidades negativas. Antes de darlo por terminado necesitas comprobar ambas reglas.',
    terms:[['Prueba','Una comprobación que compara lo observado con lo que se esperaba.'],['Resultado esperado','El comportamiento que debería ocurrir según la regla.'],['Git','Una herramienta que conserva un historial de versiones del proyecto.']],
    problem:'¿Cómo compruebas la regla del stock con los valores 0 y −1?',
    steps:['Anota antes de ejecutar: 0 debe aceptarse y −1 debe rechazarse.','Envía cada valor por separado al programa y observa su respuesta.','Compara lo observado con lo esperado; corrige la regla si no coinciden.'],
    result:'Una prueba en el límite y otra por debajo comprueban comportamientos distintos. Guardar una versión con Git conserva el cambio, pero no garantiza que esté libre de errores.',
    use:'Esta forma de probar es útil al modificar validaciones de productos, pagos o permisos antes de compartir el proyecto.',
    prompt:'Selecciona un caso de prueba y mira qué se espera.',
    options:[['Stock 0','Entrada: 0','Aplicar la regla del catálogo','Aceptar','El límite cero está permitido.'],['Stock −1','Entrada: −1','Aplicar la regla del catálogo','Rechazar','Un stock negativo incumple la regla.']]
  }
};

// Las clases complementarias también tienen ejemplos y pruebas independientes de sus preguntas.
const courseSupplementMaterials={
  a1:{
    situation:'Vas a comprar marcadores. Antes de calcular, necesitas separar los datos conocidos de la respuesta que te piden.',
    terms:[['Entrada','Un dato que ya conoces o recibes, como la cantidad de marcadores.'],['Proceso','Las operaciones que haces con esos datos.'],['Salida','El resultado que quieres encontrar.']],
    problem:'Compras 5 marcadores a R$ 7 cada uno. ¿Cuánto cuesta toda la compra?',
    steps:['Las entradas son 5 marcadores y R$ 7 por marcador.','Multiplica cantidad por precio: 5 × 7 = 35.','Escribe la respuesta con unidad: R$ 35.'],
    result:'La salida es el precio total, no la cantidad de marcadores.',use:'Separar entrada, proceso y salida ayuda a preparar instrucciones para un programa.',
    prompt:'Identifica qué resultado se pide en cada situación.',options:[['Precio de la compra','3 marcadores · R$ 2 cada uno','Multiplicar 3 × 2','R$ 6','La salida es dinero.'],['Cantidad de objetos','3 marcadores · R$ 2 cada uno','Contar marcadores','3 marcadores','La salida ahora es una cantidad, no un precio.']]
  },
  a2:{
    situation:'Una tienda cobra entradas y una tasa fija. El orden de las operaciones cambia el resultado.',
    terms:[['Paréntesis','Agrupan las operaciones que deben resolverse primero.'],['Multiplicación y división','En una cuenta sin paréntesis se resuelven antes que las sumas y restas.'],['Mismo nivel','Entre operaciones de igual prioridad, se avanza de izquierda a derecha.']],
    problem:'Calcula 4 × 8 + 5, donde las entradas cuestan R$ 8 cada una y la tasa fija es R$ 5.',
    steps:['Primero calcula 4 × 8 = 32.','Después añade la tasa una vez: 32 + 5 = 37.','El pago es R$ 37.'],
    result:'El resultado cambia si los paréntesis agrupan otra operación.',use:'Estas reglas permiten calcular totales sin cobrar por error una tasa fija varias veces.',
    prompt:'Prueba la misma cuenta con y sin paréntesis.',options:[['Sin paréntesis','2 × 3 + 4','Primero multiplicar','10','2 × 3 = 6; después 6 + 4 = 10.'],['Con paréntesis','2 × (3 + 4)','Primero resolver el paréntesis','14','3 + 4 = 7; después 2 × 7 = 14.']]
  },
  a3:{
    situation:'Un recibo muestra precios con centavos. Al sumar o restar, cada cifra debe conservar su posición respecto a la coma.',
    terms:[['Decimal','Un número que puede representar partes de una unidad.'],['Centavo','La centésima parte de un real: 100 centavos forman R$ 1.'],['Coma decimal','Separa las unidades de sus partes en esta escritura: R$ 2,50 son 2 reales y 50 centavos.']],
    problem:'Compras tres cuadernos a R$ 12,50 cada uno. ¿Cuánto pagas?',
    steps:['Cada cuaderno cuesta 1.250 centavos.','Multiplica 1.250 × 3 = 3.750 centavos.','Divide por 100: 3.750 centavos son R$ 37,50.'],
    result:'El total es R$ 37,50.',use:'Trabajar con centavos ayuda a comprender el cálculo de precios y cambio.',
    prompt:'Suma precios cuidando las comas.',options:[['R$ 2,50 + R$ 1,25','250 centavos y 125 centavos','Sumar 250 + 125','R$ 3,75','375 centavos equivalen a R$ 3,75.'],['R$ 2,50 + R$ 0,75','250 centavos y 75 centavos','Sumar 250 + 75','R$ 3,25','325 centavos equivalen a R$ 3,25.']]
  },
  a4:{
    situation:'Una etiqueta muestra un descuento. Hay que distinguir el dinero que se resta del importe que aún queda por pagar.',
    terms:[['Porcentaje','Una cantidad por cada cien: 20 % equivale a 20 de cada 100.'],['Descuento','La parte que se resta del precio original.'],['Precio final','El precio original menos el descuento calculado.']],
    problem:'Una compra cuesta R$ 35 y tiene 20 % de descuento. ¿Cuánto se paga?',
    steps:['20 % equivale a 20/100, es decir 0,20.','Calcula el descuento: 35 × 0,20 = R$ 7.','Resta el descuento: 35 − 7 = R$ 28.'],
    result:'Se ahorran R$ 7 y se pagan R$ 28.',use:'En una tienda o aplicación de ventas necesitas guardar por separado descuento y precio final.',
    prompt:'Compara dos rebajas del mismo precio.',options:[['50 % de R$ 40','Precio R$ 40','Descontar la mitad','Pagar R$ 20','El descuento es R$ 20.'],['10 % de R$ 40','Precio R$ 40','Descontar una décima parte','Pagar R$ 36','El descuento es R$ 4.']]
  },
  a5:{
    situation:'Un repartidor anota la duración de varias entregas y quiere obtener una medida que las resuma.',
    terms:[['Media o promedio','La suma de varios valores dividida por cuántos valores hay.'],['Suma','La reunión de todas las cantidades del ejemplo.'],['Cantidad de valores','El número de observaciones, usado como divisor.']],
    problem:'Tres entregas tardaron 8, 10 y 12 minutos. ¿Cuál fue la media?',
    steps:['Suma las duraciones: 8 + 10 + 12 = 30.','Cuenta tres entregas.','Divide 30 entre 3: el promedio es 10 minutos.'],
    result:'10 minutos resume estas tres entregas, aunque ninguna regla obliga a que cada una tardara exactamente eso.',use:'Las medias ayudan a resumir tiempos o notas, pero conviene mirar los valores originales también.',
    prompt:'Calcula el promedio de dos medidas.',options:[['4 y 8 minutos','Dos entregas: 4 y 8','Sumar 12 y dividir entre 2','6 minutos','Hay dos valores, así que se divide entre 2.'],['6 y 8 minutos','Dos entregas: 6 y 8','Sumar 14 y dividir entre 2','7 minutos','El total se reparte entre dos observaciones.']]
  },
  a6:{
    situation:'Doblas una hoja y las capas se duplican. Una potencia ofrece una forma breve de escribir multiplicaciones repetidas.',
    terms:[['Base','El número que se multiplica por sí mismo.'],['Exponente','El número pequeño que indica cuántas veces aparece la base como factor.'],['Potencia','La expresión que reúne base y exponente, por ejemplo 2³.']],
    problem:'Partiendo de una capa, la duplicas tres veces. ¿Cuántas capas obtienes?',
    steps:['Primera duplicación: 1 × 2 = 2.','Segunda: 2 × 2 = 4.','Tercera: 4 × 2 = 8; se escribe 2³ = 2 × 2 × 2 = 8.'],
    result:'Tres duplicaciones producen 8 capas en este modelo.',use:'Las potencias aparecen al contar combinaciones binarias y capacidades de direcciones de red.',
    prompt:'Añade una multiplicación por 2.',options:[['Dos duplicaciones','Una capa inicial','1 × 2 × 2','4 capas','2² = 4.'],['Tres duplicaciones','Una capa inicial','1 × 2 × 2 × 2','8 capas','2³ = 8.']]
  },
  a7:{
    situation:'Los números 507 y 57 contienen las cifras 5 y 7, pero representan cantidades diferentes porque la posición importa.',
    terms:[['Cifra','Cada símbolo con el que escribimos un número, del 0 al 9.'],['Valor posicional','La cantidad que representa una cifra según el lugar que ocupa.'],['Cero','Una cifra que puede indicar que no hay unidades en una posición.']],
    problem:'Descompón 507 en centenas, decenas y unidades.',
    steps:['El 5 ocupa las centenas: representa 500.','El 0 ocupa las decenas: aporta 0.','El 7 ocupa las unidades: aporta 7; 500 + 0 + 7 = 507.'],
    result:'El cero conserva la posición: 507 no equivale a 57.',use:'Entender posiciones prepara para leer números binarios, donde cada posición también tiene un valor.',
    prompt:'Compara cuánto vale la cifra 5.',options:[['En 507','5 está en las centenas','5 × 100','500','El cero conserva la posición de las decenas.'],['En 57','5 está en las decenas','5 × 10','50','La misma cifra vale algo distinto por su posición.']]
  },
  b3:{
    situation:'Cuatro luces están sobre columnas de valor 8, 4, 2 y 1. Una luz encendida aporta el valor de su columna.',
    terms:[['Binario','Una forma de escribir números usando solo 0 y 1.'],['Bit','Una cifra binaria; puede ser 0 o 1.'],['Posición','Lugar de la cifra; aquí sus valores, de izquierda a derecha, son 8, 4, 2 y 1.']],
    problem:'¿Qué cantidad representa 0101 con columnas 8, 4, 2 y 1?',
    steps:['La primera cifra es 0: no aporta 8.','La segunda es 1: aporta 4. La tercera es 0: no aporta 2.','La última es 1: aporta 1; 4 + 1 = 5.'],
    result:'0101 representa 5 en este ejemplo.',use:'Los bits permiten representar datos; leer sus posiciones es la base para comprender direcciones y operaciones binarias.',
    prompt:'Enciende una combinación de luces.',options:[['0101','Columnas 8 · 4 · 2 · 1','Sumar 4 + 1','5','Solo las columnas con 1 aportan valor.'],['0011','Columnas 8 · 4 · 2 · 1','Sumar 2 + 1','3','Las dos luces de la derecha están encendidas.']]
  },
  b4:{
    situation:'Una máquina dispone de tarjetas con valores 8, 4, 2 y 1. Quieres elegir una combinación que sume cierta cantidad.',
    terms:[['Binario','Representación numérica que usa las cifras 0 y 1.'],['Bit','Una de esas cifras: 1 indica que se utiliza esa posición y 0 que no.'],['Conversión','Cambiar la forma de escribir una cantidad sin cambiar su valor.']],
    problem:'Representa 10 usando cuatro posiciones de valor 8, 4, 2 y 1.',
    steps:['Toma 8: falta 2.','No necesitas 4, pero sí 2; ya completaste 10.','No necesitas 1. Las posiciones elegidas son 1, 0, 1, 0.'],
    result:'10 en decimal se escribe 1010 en binario de cuatro posiciones.',use:'Convertir y comprobar posiciones sirve al estudiar cómo se representan datos y direcciones.',
    prompt:'Construye una cantidad con las tarjetas.',options:[['Cantidad 5','Tarjetas 8 · 4 · 2 · 1','Elegir 4 y 1','0101','4 + 1 = 5.'],['Cantidad 11','Tarjetas 8 · 4 · 2 · 1','Elegir 8, 2 y 1','1011','8 + 2 + 1 = 11.']]
  },
  b5:{
    situation:'Dos personas obtienen escrituras binarias distintas para una cantidad. Puedes comprobar cada una sumando los valores de sus posiciones.',
    terms:[['Binario','Una escritura numérica con 0 y 1.'],['Decimal','La escritura habitual basada en diez cifras, del 0 al 9.'],['Comprobación inversa','Volver desde la representación obtenida hasta la cantidad original.']],
    problem:'Comprueba si 1011 representa 11, usando posiciones 8, 4, 2 y 1.',
    steps:['El primer 1 aporta 8 y el siguiente 0 no aporta 4.','Los dos últimos 1 aportan 2 y 1.','Suma 8 + 2 + 1 = 11 y compara con la cantidad buscada.'],
    result:'La escritura 1011 sí representa 11.',use:'Comprobar en el camino de vuelta permite detectar una posición encendida por error.',
    prompt:'Verifica dos escrituras distintas.',options:[['0101','Columnas 8 · 4 · 2 · 1','4 + 1','5','Es una representación de 5.'],['0111','Columnas 8 · 4 · 2 · 1','4 + 2 + 1','7','Es una representación de 7.']]
  },
  d1:{
    situation:'Quieres que un programa escrito en C muestre un saludo en la pantalla de una terminal.',
    terms:[['C','Un lenguaje para escribir programas.'],['Terminal','Una ventana donde puedes ejecutar programas y leer su salida de texto.'],['printf','Una función de C que muestra texto o valores siguiendo un formato. En printf("%d", 7), %d indica dónde mostrar el entero 7.']],
    problem:'La instrucción printf("Hola"); aparece en un programa C preparado para ejecutarse. ¿Qué muestra?',
    steps:['El texto entre comillas es Hola.','printf lo envía a la salida de texto.','El punto y coma marca el final de la instrucción en C.'],
    result:'Aparece Hola. El programa completo también necesita las declaraciones y estructura correspondientes.',use:'Mostrar valores durante una prueba te ayuda a entender qué está haciendo un programa.',
    prompt:'Cambia el texto de la instrucción.',options:[['Saludo','printf("Hola");','Mostrar el texto entre comillas','Hola','El punto y coma termina la instrucción.'],['Aviso','printf("Listo");','Mostrar el texto entre comillas','Listo','El mensaje cambió, la función es la misma.']]
  },
  d2:{
    situation:'En C, una división entre números enteros puede dar un resultado distinto de la división decimal que esperabas.',
    terms:[['Entero','Un número sin parte decimal, como 15 o 2.'],['División entera','En C, dividir dos enteros descarta la parte fraccionaria del resultado.'],['Número decimal','Un valor que puede tener parte fraccionaria; en el código de C se usa un punto, como 15.0. double es un tipo que puede guardar un valor decimal, pero asignarle el resultado de dos enteros no recupera la fracción ya descartada.']],
    problem:'Compara 15 / 2 con 15.0 / 2 en C.',
    steps:['En 15 / 2, ambos valores son enteros: se obtiene 7.','En 15.0 / 2, el primer valor tiene tipo decimal: el resultado es 7.5.','La operación se decide con los tipos de sus valores antes de guardar el resultado.'],
    result:'Los mismos números matemáticos pueden producir resultados diferentes según cómo estén representados en C.',use:'Conviene revisar los tipos al calcular promedios o proporciones para no perder la parte fraccionaria.',
    prompt:'Compara dos formas de dividir 11 entre 2.',options:[['11 / 2','Ambos valores son enteros','División entera en C','5','Se descarta la parte fraccionaria.'],['11.0 / 2','El primer valor es decimal','División decimal en C','5.5','Se conserva la parte fraccionaria.']]
  },
  d3:{
    situation:'Quieres comprobar si una variable contiene una cantidad, pero un signo diferente podría cambiarla en lugar de compararla.',
    terms:[['Variable','Un nombre que guarda un valor.'],['Asignación =','Guarda el valor de la derecha en la variable de la izquierda.'],['Comparación ==','Pregunta si dos valores son iguales sin cambiar la variable. En C, una asignación dentro de if también cambia la variable; el valor asignado 0 se interpreta como falso.']],
    problem:'La variable unidades vale 4. Compara unidades == 3 con unidades = 3 en C.',
    steps:['unidades == 3 pregunta si 4 es igual a 3: la respuesta es falsa y unidades sigue valiendo 4.','unidades = 3 guarda 3 en unidades.','Después de la asignación, el valor anterior 4 fue reemplazado.'],
    result:'Un solo signo igual guarda; dos signos iguales comparan.',use:'Distinguirlos evita cambiar el stock accidentalmente dentro de una condición.',
    prompt:'Elige una operación sobre unidades = 4.',options:[['Comparar','unidades vale 4','unidades == 3','Falso · sigue valiendo 4','La comparación no modifica el valor.'],['Asignar','unidades vale 4','unidades = 3','Ahora vale 3','La asignación reemplaza el valor.']]
  },
  d4:{
    situation:'Un programa C guarda varias notas en casillas consecutivas. Para leer una nota necesita indicar la posición correcta.',
    terms:[['Arreglo','Una colección de elementos del mismo tipo; también se llama array en inglés.'],['Índice','El número de la posición que se desea leer.'],['Índice inicial','En C el primer elemento está en la posición 0.']],
    problem:'El arreglo notas contiene {5, 7, 9}. ¿Dónde está el 9?',
    steps:['notas[0] es el primer elemento: 5.','notas[1] es el segundo: 7.','notas[2] es el tercero: 9.'],
    result:'Para leer 9 usa notas[2]. notas[3] queda fuera de este arreglo de tres elementos.',use:'Leer fuera del arreglo puede causar errores; contar desde cero es esencial al recorrer datos.',
    prompt:'Consulta dos posiciones válidas.',options:[['Posición 0','notas = {5, 7, 9}','Leer notas[0]','5','El primer índice es 0.'],['Posición 2','notas = {5, 7, 9}','Leer notas[2]','9','La tercera posición tiene índice 2.']]
  },
  g1:{
    situation:'Escribes una nota y se apaga el equipo. El resultado depende de si los cambios se guardaron en un almacenamiento persistente.',
    terms:[['RAM','Memoria de trabajo que conserva datos de programas mientras el equipo está funcionando; normalmente pierde su contenido al apagarse.'],['Almacenamiento','Un dispositivo, como un SSD, que puede conservar archivos después de apagar.'],['Guardar','Pedir a la aplicación que escriba los cambios en el archivo de almacenamiento.']],
    problem:'Escribes una línea, guardas el archivo y cierras el programa. ¿Cómo la recuperas?',
    steps:['La aplicación recibe el texto mientras trabajas.','Al guardar, escribe los cambios en el archivo seleccionado.','Al volver a abrir ese archivo puedes leer lo que se guardó.'],
    result:'Los cambios guardados suelen persistir. Las aplicaciones pueden tener recuperación automática, pero no conviene asumirla.',use:'La diferencia entre memoria temporal y almacenamiento es esencial para diseñar programas que conserven datos.',
    prompt:'Compara si se guardaron los cambios.',options:[['Guardado','La nueva línea se escribió en el archivo','Cerrar y volver a abrir','La línea puede recuperarse','Se consulta el archivo guardado.'],['Sin guardar','La línea solo está en la sesión del editor','Apagar antes de guardar','Puede perderse','Una función de recuperación automática podría cambiar el resultado.']]
  },
  g2:{
    situation:'Quieres que otra persona lea un informe en Linux sin darle permiso para modificarlo.',
    terms:[['Permiso de lectura (r)','Permite leer el contenido de un archivo; en esta suma vale 4.'],['Permiso de escritura (w)','Permite modificarlo; vale 2.'],['Permiso de ejecución (x)','Permite ejecutar un archivo cuando corresponde; vale 1.']],
    problem:'¿Qué número representa lectura y ejecución, sin escritura?',
    steps:['Lectura aporta 4.','Ejecución aporta 1. Escritura no se incluye.','Suma 4 + 1 = 5.'],
    result:'El dígito 5 representa lectura y ejecución. Los permisos se establecen por propietario, grupo y otros.',use:'Elegir permisos adecuados reduce cambios accidentales y accesos innecesarios.',
    prompt:'Suma los permisos elegidos.',options:[['Solo lectura','Lectura 4','4','4 · r--','No incluye escritura ni ejecución.'],['Lectura y ejecución','Lectura 4 · ejecución 1','4 + 1','5 · r-x','No incluye escritura.']]
  },
  h1:{
    situation:'Una dirección de red tiene un sufijo como /24. Ese número indica el tamaño de su prefijo de red, no el número de puerto.',
    terms:[['IPv4','Una forma de dirección de red compuesta por 32 bits, normalmente escrita con cuatro números separados por puntos.'],['Bit','Una cifra que puede ser 0 o 1.'],['Prefijo /24','Indica que los primeros 24 bits forman el prefijo de red; los restantes identifican posiciones dentro de ese espacio de direcciones.']],
    problem:'Una dirección IPv4 termina en /24. ¿Cuántos bits quedan fuera del prefijo?',
    steps:['IPv4 tiene 32 bits en total.','El prefijo ocupa 24.','Resta 32 − 24 = 8 bits restantes.'],
    result:'Quedan 8 bits fuera del prefijo. Esto no es un número de puerto.',use:'Leer prefijos ayuda a entender si dos direcciones pertenecen a una misma red configurada.',
    prompt:'Cambia el tamaño del prefijo.',options:[['Prefijo /16','32 bits en total','32 − 16','16 bits restantes','La mitad de los bits queda fuera del prefijo.'],['Prefijo /28','32 bits en total','32 − 28','4 bits restantes','Un prefijo mayor deja menos bits restantes.']]
  },
  h2:{
    situation:'Una aplicación consulta un catálogo y otra envía mediciones frecuentes. Elegir cómo transportar los datos depende de qué pérdida o espera tolera cada caso.',
    terms:[['TCP','Protocolo de transporte que ofrece un flujo ordenado de bytes y retransmite datos perdidos mientras la conexión funciona.'],['UDP','Protocolo de transporte de mensajes independientes, llamados datagramas, sin garantía propia de entrega u orden.'],['Fiabilidad de la aplicación','Reglas adicionales, como confirmar que una venta se guardó, que puede necesitar un programa aunque use TCP.']],
    problem:'Compara una consulta de catálogo con un panel que recibe temperaturas cada segundo.',
    steps:['El catálogo necesita recibir correctamente los datos solicitados; TCP suele ser una opción adecuada.','El panel puede preferir una lectura nueva a esperar una antigua perdida; UDP puede servir si la aplicación tolera esas pérdidas.','En ambos casos la aplicación decide qué hacer con la información y sus errores.'],
    result:'El protocolo depende del uso. TCP tampoco cifra automáticamente: para eso se necesita una capa de seguridad adicional.',use:'Al integrar sensores o servicios debes pensar si importan cada dato, el orden y el tiempo de espera.',
    prompt:'Compara dos necesidades.',options:[['Catálogo','Necesitas recibir la ficha solicitada','Considerar entrega ordenada','TCP suele encajar','La aplicación aún debe comprobar la respuesta.'],['Medida en directo','Una medida nueva sustituye a una perdida','Considerar datagramas independientes','UDP puede encajar','La aplicación debe tolerar pérdidas o añadir sus controles.']]
  },
  i1:{
    situation:'Un equipo se conecta a una red y después abre un sitio por su nombre. La configuración del equipo y la búsqueda de una dirección son tareas diferentes.',
    terms:[['Dirección IP','Una etiqueta numérica utilizada para localizar una interfaz en una red.'],['DHCP','Protocolo que puede entregar automáticamente configuración de red a un equipo.'],['DNS','Sistema que permite consultar datos asociados a nombres de dominio, entre ellos direcciones IP.']],
    problem:'El portátil recibe una dirección para la red y luego pregunta qué dirección corresponde a ejemplo.com.',
    steps:['El equipo puede recibir su propia configuración de red mediante DHCP.','Al buscar ejemplo.com, hace una consulta DNS si necesita resolver el nombre.','Con una dirección obtenida puede intentar conectar con el servicio.'],
    result:'DHCP configura el equipo; DNS ayuda a encontrar destinos por nombre. También existen configuraciones manuales y respuestas guardadas.',use:'Separar estas funciones ayuda a investigar si falla la conexión del equipo o la búsqueda de un nombre.',
    prompt:'Identifica qué tarea corresponde a cada sistema.',options:[['Configurar el portátil','El equipo necesita parámetros de red','Solicitar configuración automática','DHCP','Puede entregar dirección y otros parámetros.'],['Buscar un sitio','La aplicación conoce ejemplo.com','Consultar registros del nombre','DNS','Puede devolver una dirección asociada al nombre.']]
  },
  i2:{
    situation:'Una captura de red muestra el tamaño total de una trama y también la cantidad de datos que contiene un segmento TCP. No son la misma medida.',
    terms:[['Captura','Un registro de información que viajó por una red.'],['Cabecera','Información que acompaña a los datos para indicar cómo transportarlos.'],['tcp.len','En Wireshark, un campo que indica cuántos bytes de datos TCP contiene el segmento.']],
    problem:'En una captura, Length indica 74 bytes y tcp.len indica 20. ¿Qué representan?',
    steps:['Length informa el tamaño total de la trama según lo registrado en la captura.','tcp.len indica 20 bytes de datos TCP.','La diferencia incluye información adicional del transporte y la red; su composición depende de la captura.'],
    result:'Los 20 bytes de datos están dentro del total de 74; no se deben sumar como si fueran medidas independientes.',use:'Al analizar una captura, identificar cada campo ayuda a distinguir contenido de información de transporte.',
    prompt:'Compara dos campos de una misma captura.',options:[['Length','Trama registrada: 74 bytes','Leer el tamaño total','74 bytes','Incluye más que los datos TCP.'],['tcp.len','Segmento con 20 bytes de datos TCP','Leer solo los datos TCP','20 bytes','Es una parte del total capturado.']]
  },
  j2:{
    situation:'Alquilas una máquina virtual para instalar tu catálogo. Aunque la computadora física pertenece a un proveedor, tú sigues administrando parte del servicio.',
    terms:[['Nube','Servicios informáticos que se usan mediante la red y se proporcionan bajo demanda.'],['Máquina virtual','Un equipo creado mediante software, con su propio sistema operativo.'],['IaaS','Infraestructura como servicio: el proveedor ofrece recursos como máquinas virtuales; el reparto exacto de responsabilidades depende del contrato.']],
    problem:'En este ejemplo el proveedor mantiene el equipo físico y tú administras el sistema operativo de la máquina virtual. ¿Quién lo actualiza?',
    steps:['El proveedor mantiene la infraestructura física según el servicio contratado.','Tú instalas y administras el sistema operativo de la máquina virtual.','En este ejemplo también te corresponde aplicar sus actualizaciones.'],
    result:'El servicio está en la nube, pero no todas las tareas de administración pasan automáticamente al proveedor.',use:'Antes de publicar una aplicación, lee qué mantiene el proveedor y qué debes configurar, actualizar y respaldar tú.',
    prompt:'Compara las dos responsabilidades de este ejemplo.',options:[['Equipo físico','Máquina virtual alquilada','Mantener la infraestructura física','Proveedor','Ese trabajo forma parte del servicio supuesto aquí.'],['Sistema invitado','Sistema operativo que administras','Aplicar sus actualizaciones','Cliente','El contrato concreto puede repartir tareas de otra manera.']]
  }
};

function courseMaterialFromFocus(id){
  if(courseSupplementMaterials[id])return courseSupplementMaterials[id];
  const lesson=byId[id],focus=FOCUS[id],example=lesson.editorial.example;
  return {
    situation:focusSituations[id],
    terms:lesson.theory.slice(0,3).map((description,index)=>['Idea '+(index+1),description]),
    problem:example.problem,
    steps:example.steps.map(([title,description])=>title+' '+description),
    result:example.lesson,
    use:focus.goal,
    walkthrough:true
  };
}
function courseSectionNavigation(questionTarget){
  const targets=['lesson-situation','lesson-concepts','lesson-example','lesson-practice',questionTarget];
  const labels=['Situación','Conceptos','Ejemplo','Práctica','Preguntas'];
  return '<nav class="pixel-lesson-nav" aria-label="Pasos de la clase">'+targets.map((id,i)=>
    '<button type="button" data-lesson-jump="'+id+'">'+(i+1)+' · '+labels[i]+'</button>').join('')+'</nav>';
}
function courseBindSectionNavigation(){
  const material=$('.lesson-material');
  if(!material?.children)return;
  const tabs=$$('[data-lesson-jump]');
  const pages=[[],[],[],[]];
  let section=0;
  for(const child of material.children){
    const i=tabs.findIndex(tab=>tab.dataset.lessonJump===child.id);
    if(i>=0&&i<4)section=i;
    pages[section].push(child);
  }
  const quiz=$('#course-questions')||$('#focus-ready')?.parentElement;
  const video=$('.course-video-section');
  const bottom=$('.course-bottom');
  const controls=document.createElement('nav');
  controls.className='shin-step-controls';
  controls.setAttribute('aria-label','Avanzar por la clase');
  controls.innerHTML='<button type="button">Anterior</button><span aria-live="polite"></span><button type="button" class="camp-primary">Siguiente paso</button>';
  (video||material).after(controls);
  let active=0;
  const mentor=$('.course-page .dojo-mentor'),portrait=mentor?.querySelector('img');
  const mentorName=mentor?.querySelector('strong'),brief=mentor?.querySelector('p');
  const initialBrief=brief?.textContent;
  const [prev,status,next]=controls.children;
  function show(i,focus){
    active=i;
    if(portrait){
      const practice=i>=3;
      portrait.src=practice?deskPhotos.dojo_sakura:deskPhotos.dojo_kakashi;
      mentorName.textContent=practice?'Entrenamiento con Sakura':'Encargo de Kakashi';
      brief.textContent=i===3?'Predice lo que ocurrirá. Después cambia un dato y compara el resultado.':i===4?'Resuelve las tres preguntas para abrir la siguiente lección.':initialBrief;
    }
    material.hidden=i===4;
    pages.forEach((group,n)=>group.forEach(el=>el.hidden=i!==n));
    if(quiz)quiz.hidden=i!==4;
    if(video)video.hidden=i!==3;
    if(bottom)bottom.hidden=i!==4;
    tabs.forEach((tab,n)=>tab.setAttribute('aria-pressed',String(i===n)));
    prev.disabled=i===0;
    next.hidden=i===4;
    status.textContent='Paso '+(i+1)+' de 5';
    next.textContent=i===3?'Ir a las preguntas':'Siguiente paso';
    if(focus){
      const target=i===4?quiz:pages[i][0];
      if(target){target.tabIndex=-1;target.focus();target.scrollIntoView({block:'start'});}
    }
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>show(i,true));
  prev.onclick=()=>show(Math.max(0,active-1),true);
  next.onclick=()=>show(Math.min(4,active+1),true);
  show(0,false);
}
function courseMaterialMarkup(stage,unit){
  const material=courseMaterials[stage+':'+unit.id]||(FOCUS[unit.id]?courseMaterialFromFocus(unit.id):null);
  if(!material)return '';
  const options=material.options||[];
  const visual=material.walkthrough
    ? '<p>Recorre el ejemplo anterior paso a paso. Puedes retroceder para revisar cada decisión.</p><div class="lesson-walkthrough"><p id="lesson-step-output" aria-live="polite"></p><div class="lesson-explore-buttons"><button type="button" id="lesson-step-prev">← Paso anterior</button><button type="button" id="lesson-step-next">Siguiente paso →</button></div></div>'
    : '<p>'+esc(material.prompt)+'</p><div class="lesson-explore-buttons" aria-label="Elige una situación">'+options.map((o,i)=>'<button type="button" data-lesson-option="'+i+'" aria-pressed="'+(i===0)+'">'+esc(o[0])+'</button>').join('')+'</div><div class="lesson-flow" aria-live="polite"><div><span>1 · Datos</span><strong id="lesson-input">'+esc(options[0][1])+'</strong></div><div><span>2 · Qué hacemos</span><strong id="lesson-action">'+esc(options[0][2])+'</strong></div><div><span>3 · Resultado</span><strong id="lesson-output">'+esc(options[0][3])+'</strong></div></div><p id="lesson-explanation" class="lesson-explanation">'+esc(options[0][4])+'</p>';
  return '<section class="course-block lesson-material"><h2 id="lesson-situation" tabindex="-1">1. ¿Qué está pasando?</h2><p>'+esc(material.situation)+'</p>'+ 
    '<h2 id="lesson-concepts" tabindex="-1">2. Conceptos que necesitas</h2><dl class="course-definitions">'+material.terms.map(([term,description])=>'<dt>'+esc(term)+'</dt><dd>'+esc(description)+'</dd>').join('')+'</dl>'+ 
    '<div class="new-worked"><strong>Una forma de imaginarlo</strong><p>'+esc(unit.analogy)+'</p></div>'+
    '<h2 id="lesson-example" tabindex="-1">3. Ejemplo resuelto, paso a paso</h2><p>'+esc(material.problem)+'</p><ol class="course-steps">'+material.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><p class="lesson-result"><strong>Resultado:</strong> '+esc(material.result||'Sigue las decisiones anteriores para llegar al resultado.')+'</p>'+ 
    '<h2>4. ¿Para qué lo usarás?</h2><p>'+esc(material.use)+'</p>'+
    '<h2 id="lesson-practice" tabindex="-1">5. Prueba tú</h2>'+visual+
    (FOCUS[unit.id]?focusExtraLab(unit.id)+focusMiniLab(unit.id):'')+
    (unit.source?'<p class="course-note"><a href="'+esc(unit.source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(unit.source.label)+'</a></p>':'')+'</section>';
}
function courseBindMaterial(stage,unit){
  const material=courseMaterials[stage+':'+unit.id]||(FOCUS[unit.id]?courseMaterialFromFocus(unit.id):null);
  if(!material)return;
  if(material.walkthrough){
    let index=0;
    const previous=$('#lesson-step-prev'),next=$('#lesson-step-next'),output=$('#lesson-step-output');
    if(!previous||!next||!output)return;
    const draw=()=>{output.textContent='Paso '+(index+1)+' de '+material.steps.length+': '+material.steps[index];previous.disabled=index===0;next.disabled=index===material.steps.length-1;};
    previous.onclick=()=>{if(index>0){index--;draw();}};
    next.onclick=()=>{if(index<material.steps.length-1){index++;draw();}};
    draw();return;
  }
  $$('[data-lesson-option]').forEach(button=>button.onclick=()=>{
    const option=material.options[Number(button.dataset.lessonOption)];
    if(!option)return;
    $$('[data-lesson-option]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    $('#lesson-input').textContent=option[1];$('#lesson-action').textContent=option[2];
    $('#lesson-output').textContent=option[3];$('#lesson-explanation').textContent=option[4];
  });
}

// El curso reúne las explicaciones, los videos y las actividades en una sola ruta.
const courseExtra = {
  or:{
    title:'OR significa «O»',goal:'Decidir si basta con cumplir una de dos condiciones.',
    rule:'OR significa «O». El resultado es verdadero si se cumple al menos una condición. También es verdadero si se cumplen las dos.',
    analogy:'Puedes entrar con un billete impreso o con uno en el teléfono. Cualquiera de los dos sirve. Llevar ambos también sirve.',
    example:'Si hay tarjeta (1) o efectivo (1), puedes pagar. Si no tienes ninguno (0 y 0), no puedes pagar.',
    alternatives:['Piensa en dos puertas de entrada. Puedes pasar por cualquiera. Tener ambas abiertas también permite entrar.'],
    video:'logica',
    questions:[
      {type:'choice',prompt:'La tienda acepta tarjeta O efectivo. Solo tienes efectivo. ¿Puedes pagar?',options:['Sí','No'],answer:0,why:'Una de las alternativas se cumple.',hint:'Busca si al menos una de las dos condiciones es verdadera.'},
      {type:'choice',prompt:'Tienes tarjeta y efectivo. ¿Qué ocurre con tarjeta OR efectivo?',options:['Es verdadero','Es falso porque hay dos'],answer:0,why:'OR también admite que ambas condiciones se cumplan.',hint:'OR inclusivo necesita al menos una, y dos también cumplen ese mínimo.'},
      {type:'choice',prompt:'¿Cuándo es falso tarjeta OR efectivo?',options:['Cuando faltan las dos','Cuando tienes las dos','Cuando tienes una'],answer:0,why:'Si no se cumple ninguna alternativa, el resultado es falso.',hint:'Busca el caso sin ninguna opción disponible.'}
    ]
  },
  not:{
    title:'NOT significa «NO»',goal:'Invertir una condición verdadera o falsa.',
    rule:'NOT significa «NO». Cambia verdadero por falso y falso por verdadero. Afecta a la condición que aparece a su lado.',
    analogy:'Si una puerta está cerrada, «la puerta no está cerrada» es falso. Si está abierta, esa misma frase es verdadera.',
    example:'agotado = verdadero. Entonces NOT agotado es falso. Cuando agotado es falso, NOT agotado es verdadero.',
    alternatives:['Imagina un cartel que dice «prohibido si no tienes entrada». Primero responde si tienes entrada y después invierte la respuesta.'],
    video:'logica',
    questions:[
      {type:'choice',prompt:'Si agotado es verdadero, ¿cuánto vale NOT agotado?',options:['Verdadero','Falso'],answer:1,why:'NOT invierte el valor verdadero.',hint:'Invierte el valor que ya conoces.'},
      {type:'choice',prompt:'Si bloqueado es falso, ¿cuánto vale NOT bloqueado?',options:['Verdadero','Falso'],answer:0,why:'NOT convierte falso en verdadero.',hint:'Una puerta que no está bloqueada está disponible.'},
      {type:'choice',prompt:'La regla permite entrar si NO está cerrado. La puerta está cerrada. ¿Se permite entrar?',options:['Sí','No'],answer:1,why:'La condición «no está cerrado» es falsa.',hint:'Primero identifica el estado y luego aplica NO.'}
    ]
  },
  funciones:{
    title:'Funciones: una tarea con entrada y salida',goal:'Seguir qué recibe y qué devuelve una función.',
    rule:'Una función reúne instrucciones bajo un nombre. Puede recibir datos, llamados parámetros, y devolver un resultado con return.',
    analogy:'Una máquina de tickets recibe un importe y devuelve un comprobante. Para usarla no necesitas volver a construirla cada vez.',
    example:'def restante(stock, venta): return stock - venta. Si recibe 8 y 3, devuelve 5.',
    alternatives:['Piensa en una receta que recibe dos cantidades y entrega el resultado. El nombre permite repetir los mismos pasos con otros datos.'],
    video:'funcion',
    questions:[
      {type:'num',prompt:'restante(10, 4) devuelve 10 − 4. ¿Qué número devuelve?',answer:6,why:'La función resta 4 de 10.',hint:'Sustituye stock por 10 y venta por 4.'},
      {type:'choice',prompt:'En restante(stock, venta), ¿qué son stock y venta?',options:['Datos que recibe la función','El resultado final','Nombres de archivos'],answer:0,why:'Son parámetros para recibir valores.',hint:'Mira qué información necesita la función antes de calcular.'},
      {type:'choice',prompt:'¿Para qué sirve return?',options:['Para devolver un resultado','Para reiniciar el ordenador','Para abrir una página web'],answer:0,why:'return entrega el valor calculado a quien llamó la función.',hint:'Fíjate en el dato que sale después del cálculo.'}
    ]
  },
  proyecto:{
    title:'Construir el servicio del catálogo',goal:'Distinguir la pantalla que consulta del programa que atiende.',
    rule:'El servicio del catálogo recibe peticiones, interpreta la ruta, aplica reglas y prepara una respuesta. Tu pantalla puede consultar ese servicio con HTTP.',
    analogy:'La ventanilla recibe una solicitud y busca la ficha en el archivo. El visitante solo necesita saber cómo pedirla.',
    example:'GET /productos/7 pide la ficha 7. El servicio busca ese identificador y responde 200 si lo encuentra o 404 si no existe.',
    alternatives:['Dibuja dos cajas: aplicación y catálogo. Traza una flecha con GET /productos/7 y otra con el resultado.'],
    video:'ficha',
    questions:[
      {type:'choice',prompt:'¿Qué hace el servidor del catálogo cuando recibe GET /productos/7?',options:['Busca la ficha 7 y responde','Conecta un cable al monitor','Borra todos los productos'],answer:0,why:'La petición identifica una ficha que el servicio debe consultar.',hint:'Separa quién pregunta de quién busca la ficha.'},
      {type:'choice',prompt:'Si la ficha 7 no existe, ¿qué respuesta indica que no se encontró?',options:['404','201','Una dirección IP'],answer:0,why:'404 indica que el recurso solicitado no se encontró.',hint:'Recuerda el código que muestra una ruta sin ficha.'},
      {type:'choice',prompt:'La pantalla muestra la ficha recibida. ¿Dónde se decidieron los colores de la pantalla?',options:['En la aplicación que la presenta','En el número del puerto','En el método GET'],answer:0,why:'La presentación la decide la aplicación que dibuja la pantalla.',hint:'Distingue los datos recibidos de su presentación.'}
    ]
  },
  guardar:{
    title:'Guardar para volver después',goal:'Distinguir memoria temporal de un archivo de base de datos.',
    rule:'Persistencia significa guardar información para recuperarla más adelante. SQLite es una base de datos que puede guardar sus tablas en un archivo del equipo.',
    analogy:'Una nota que mantienes de memoria puede olvidarse al salir. Una nota escrita en un cuaderno puede leerse al regresar.',
    example:'Creas el producto 1 y lo guardas en SQLite. Reinicias el servidor y consultas /productos/1. Si aparece la misma ficha, comprobaste que se conservó.',
    alternatives:['Imagina dos cajas: una se vacía al apagar el programa y otra conserva un archivo. ¿En cuál guardarías el pedido?'],
    video:'sql',
    questions:[
      {type:'choice',prompt:'¿Qué significa que una ficha sea persistente?',options:['Puedes recuperarla después de reiniciar','Aparece una sola vez en pantalla','Siempre tiene unidades'],answer:0,why:'La información continúa disponible después de reiniciar.',hint:'Piensa en volver a abrir el cuaderno.'},
      {type:'choice',prompt:'¿Qué deberías hacer para comprobar que un producto quedó guardado?',options:['Reiniciar y consultar la misma ficha','Cambiar el color de la página','Consultar una ficha diferente'],answer:0,why:'Repetir la consulta después de reiniciar comprueba ese comportamiento.',hint:'Usa el mismo identificador antes y después.'},
      {type:'choice',prompt:'¿Qué guarda una tabla en una base de datos?',options:['Filas de información con campos','Solo imágenes de ventanas','El cable de red'],answer:0,why:'Las filas contienen los registros y los campos describen sus datos.',hint:'Una ficha de producto puede ser una fila.'}
    ]
  },
  pruebas:{
    title:'Demostrar que tu cambio funciona',goal:'Preparar una prueba concreta y guardar una versión del proyecto.',
    rule:'Una prueba compara un resultado observado con uno esperado. Git guarda versiones del trabajo para que puedas revisar los cambios.',
    analogy:'Antes de entregar una cerradura, pruebas la llave correcta y otra que no debería abrirla. Después anotas qué reparaste.',
    example:'La regla acepta stock cero y rechaza cantidades negativas. Prueba 0 y −1 por separado. Anota qué respuesta esperas antes de ejecutar.',
    alternatives:['Dibuja una tabla con entrada, resultado esperado y resultado observado. Llénala para cada caso.'],
    video:'git',
    questions:[
      {type:'choice',prompt:'Para comprobar que se admite stock cero, ¿qué valor probarías?',options:['0','Solo 5','Solo −1'],answer:0,why:'El valor 0 comprueba exactamente el límite descrito.',hint:'Busca el valor que menciona la regla.'},
      {type:'choice',prompt:'Si stock negativo debe rechazarse, ¿qué resultado esperas para −1?',options:['Que se rechace','Que se cree el producto sin revisar','Que se apague el equipo'],answer:0,why:'El caso negativo comprueba el otro lado del límite.',hint:'Lee la regla sobre cantidades negativas.'},
      {type:'choice',prompt:'¿Para qué sirve guardar una versión con Git?',options:['Para conservar un cambio en el historial','Para garantizar que no existan errores','Para encender el servidor'],answer:0,why:'El historial permite revisar y recuperar cambios.',hint:'Piensa en un registro de versiones del proyecto.'}
    ]
  }
};
courseExtra.ventana = {
  title:'TCP: cuánto puedes enviar',
  goal:'Calcular cuánto espacio queda cuando TCP respeta al receptor y a la red.',
  rule:'TCP numera los bytes que envía. Una confirmación indica desde qué número el receptor espera continuar. La ventana de recepción limita lo que acepta el receptor y la ventana de congestión limita los datos pendientes en la red.',
  analogy:'Piensa en llenar una bandeja pasando por un pasillo. El tamaño de la bandeja limita lo que acepta el receptor. La capacidad del pasillo limita lo que puede circular sin atascarse.',
  example:'En el ejercicio, ACK = 14.001 y el próximo byte es 15.000. Los bytes 14.001 a 14.999 siguen pendientes: son 999. Con RWND de 3.000 y CWND de 2.000, quedan 1.001 bytes disponibles bajo el límite menor.',
  alternatives:['Escribe una columna para cada límite. Calcula el espacio libre restando los datos pendientes y después compara ambos resultados.'],
  video:'ventana',special:'tcp',
  questions:[
    {type:'choice',prompt:'Si ACK = 14.001, ¿qué byte espera recibir el receptor a continuación?',options:['14.001','14.000','15.001'],answer:0,why:'El ACK indica el siguiente número de secuencia esperado.',hint:'Lee el ACK como «espero este byte a continuación».'},
    {type:'num',prompt:'ACK = 14.001 y el próximo byte que se enviará es 15.000. ¿Cuántos bytes enviados siguen sin confirmar en este ejemplo?',answer:999,why:'15.000 − 14.001 = 999 bytes.',hint:'Resta el primer byte pendiente del siguiente byte que se enviará.'},
    {type:'choice',prompt:'RWND = 8.000, CWND = 5.000 y hay 2.000 bytes pendientes. ¿Cuántos bytes adicionales caben en el modelo simplificado?',options:['6.000','5.000','3.000','8.000'],answer:2,why:'El límite menor es 5.000. Al restar los 2.000 pendientes quedan 3.000.',hint:'Compara las dos ventanas y resta a la menor los bytes ya enviados.'}
  ],
  source:{label:'RFC 9293 · TCP y números de secuencia',url:'https://www.rfc-editor.org/rfc/rfc9293.html'}
};
const courseClinicalQuestions={
  direccion:[
    {type:'text',prompt:'En 127.0.0.1:8100, ¿qué número identifica el servicio?',answer:'8100',why:'8100 es el número de puerto.',hint:'Busca el número situado después de los dos puntos.'},
    {type:'choice',prompt:'¿Qué identifica 127.0.0.1 en esta práctica?',options:['El propio equipo','La cantidad de productos','El precio'],answer:0,why:'127.0.0.1 apunta al mismo equipo.',hint:'La dirección responde a qué equipo se envían los datos.'},
    {type:'choice',prompt:'El catálogo escucha en 8000. ¿Qué puerto eliges para llamarlo?',options:['8000','2525','Cualquier número'],answer:0,why:'El cliente necesita el puerto donde escucha ese servicio.',hint:'Busca el número que publicó el catálogo.'}
  ],
  socket:[
    {type:'text',prompt:'Si escribes canal = socket.socket(...), ¿qué nombre usarías antes de .close()?',answer:'canal',why:'El objeto creado quedó guardado en la variable canal.',hint:'Busca el nombre a la izquierda del signo igual.'},
    {type:'choice',prompt:'¿Para qué utiliza un programa un socket?',options:['Para comunicarse con otro programa','Para pintar una ventana','Para sumar precios automáticamente'],answer:0,why:'El socket es un extremo de comunicación.',hint:'Piensa en el teléfono preparado para una llamada.'},
    {type:'choice',prompt:'Crear un socket, por sí solo, ¿significa que ya hay una conversación?',options:['No, todavía falta establecer la comunicación','Sí, siempre hay una conversación'],answer:0,why:'Crear el extremo y conectar son acciones distintas.',hint:'Tener el teléfono a mano no inicia una llamada.'}
  ]
};
const courseSupplement = {
  1:['a1','a2','a3','a4','a5','a6','a7'],
  2:['b3','b4','b5','d1','d2','d3','d4','g1','g2'],
  3:['h1','h2','i1','i2'],
  4:[],
  5:['j2']
};
const courseSupplementRooms = {
  1:['caja','logica','bucle'],
  2:['binario','primera-terminal','permisos','respaldo'],
  3:['dns','servicio','captura','registros'],
  4:[],
  5:['sql']
};
function courseFocus(id,video){
  const item=FOCUS[id],lesson=byId[id];
  return {id,title:item.title,goal:item.goal,rule:id==='b2'?item.rule.replace('Hoy nos centramos solo en AND; OR («O») y NOT («NO») quedan para la clase completa.','En las siguientes lecciones verás OR («O») y NOT («NO»).'):item.rule,analogy:item.analogy,example:item.example,
    alternatives:item.alternatives,questions:item.checks.map(variants=>variants[0]),video,
    details:lesson.theory};
}
function courseClinical(id,video){
  const item=jrClinic(id);
  return {id,title:item.title.replace(/^\d+\s*·\s*/,''),goal:item.question,rule:item.concept,analogy:item.analogy,example:item.sample,
    alternatives:[id==='direccion'?'Separa la etiqueta del equipo de la etiqueta del servicio. Los dos datos trabajan juntos para llegar al destino correcto.':'Crear un objeto deja disponible una herramienta en el programa. Todavía necesitas usar esa herramienta para conectar o esperar.'],questions:courseClinicalQuestions[id],video,source:{label:item.source,url:item.url}};
}
function courseCase(id,video){
  const item=campusCases[id];
  const repair={
    turnos:'Dibuja ambos programas y marca cuál estaba esperando antes de que empezara el intercambio. Después sigue la dirección de cada mensaje.',
    flujo:'Escribe los trozos recibidos en una fila. Busca la marca de final que acordaron los programas antes de separarlos en pedidos.',
    muestras:'Escribe en una columna el número mayor que ya vio el panel. Compara ese número con cada lectura que llegue.'
  };
  return {id,title:item.title,goal:item.intro,rule:item.learn,analogy:item.analogy,example:item.frames.map(f=>f.join(' · ')).join('\n'),
    alternatives:[repair[id]],questions:item.qs.map(q=>({type:'choice',prompt:q[0],options:q[1],answer:q[2],why:q[3],hint:q[4]})),video};
}
function courseCafe(id,video){
  const item=cafeTopics.find(topic=>topic.id===id);
  const repair={
    contrato:'Haz una lista de lo que un programa pide y lo que el otro promete devolver. Después señala qué parte usa la pantalla.',
    viaje:'Traza dos flechas: una para la petición y otra para la respuesta. Marca quién inició la consulta.',
    direccion:'Separa la acción de la ruta y sustituye cada hueco por el identificador concreto antes de leerla de nuevo.',
    rest:'Toma una ficha y compara qué cambia si la consultas, creas o eliminas. La acción forma parte de la petición.',
    mensajes:'Separa la respuesta en estado, cabeceras y cuerpo. Pregunta qué información aporta cada parte.',
    familias:'Compara qué intercambia cada opción, dónde se ejecuta y qué aplicación la usa antes de elegir.',
    avisos:'Dibuja quién espera y quién envía un aviso cuando cambia el pedido. Compara esa secuencia con preguntar una y otra vez.',
    acceso:'Separa dos preguntas: quién se presenta y qué operación tiene permiso para hacer.'
  };
  return {id,title:item.title,goal:item.goal,rule:item.idea,analogy:item.alternate,example:item.example,
    alternatives:[repair[id]],questions:item.questions.map(q=>({type:'choice',prompt:q[0],options:q[1],answer:q[2],why:q[3],hint:item.alternate})),video};
}
function courseUnits(stage){
  if(stage===1)return [courseFocus('c1','algoritmo'),courseFocus('c2','variable'),courseFocus('b1','logica'),courseFocus('b2','logica'),
    {...courseExtra.or,id:'or'}, {...courseExtra.not,id:'not'}];
  if(stage===2)return [courseFocus('e1','python'),courseFocus('c3','python-if'),courseFocus('c4','python-for'),
    courseFocus('e2','python-for'),courseFocus('e3','python-listas'),{...courseExtra.funciones,id:'funciones'}];
  if(stage===3)return [courseClinical('direccion','tcp'),courseClinical('socket','mostrador'),courseCase('turnos','mostrador'),
    courseCase('flujo','tcp'),courseCase('muestras','muestras')];
  if(stage===4)return ['contrato','viaje','direccion','rest','mensajes','familias','avisos','acceso'].map((id,i)=>
    courseCafe(id,['ficha','http','rest','rest','http','ficha',null,null][i]));
  if(stage===5)return [courseFocus('j1','sql'),{...courseExtra.proyecto,id:'proyecto'}, {...courseExtra.guardar,id:'guardar'}, {...courseExtra.pruebas,id:'pruebas'}];
  return [];
}

function courseNormalize(raw){
  const result={};
  if(!isRecord(raw))return result;
  for(let stage=1;stage<=masteryLessons.length;stage++){
    const item=raw[stage],units=courseUnits(stage);
    if(!isRecord(item))continue;
    const solved={};
    // Conserva las respuestas de la antigua lección obligatoria, ahora opcional.
    const savedUnits=stage===3?[...units,{...courseExtra.ventana,id:'ventana'}]:units;
    for(const unit of savedUnits){
      const count=item.solved?.[unit.id];
      if(Number.isInteger(count)&&count>0)solved[unit.id]=Math.min(count,unit.questions.length);
    }
    result[stage]={
      unit:Number.isInteger(item.unit)?Math.max(0,Math.min(item.unit,units.length-1)):0,
      phase:['learn','practice','exam','done'].includes(item.phase)?item.phase:'learn',
      solved,at:campusDate(item.at)
    };
  }
  return result;
}
function courseMerge(left,right){
  const a=courseNormalize(left),b=courseNormalize(right),out={};
  for(let stage=1;stage<=masteryLessons.length;stage++){
    if(!a[stage]&&!b[stage])continue;
    if(!a[stage]||!b[stage]){out[stage]=a[stage]||b[stage];continue;}
    const newer=b[stage].at>a[stage].at?b[stage]:a[stage],solved={};
    const units=courseUnits(stage);
    const savedUnits=stage===3?[...units,{...courseExtra.ventana,id:'ventana'}]:units;
    for(const unit of savedUnits){
      const count=Math.max(a[stage].solved[unit.id]||0,b[stage].solved[unit.id]||0);
      if(count)solved[unit.id]=count;
    }
    out[stage]={...newer,solved};
  }
  return out;
}
function courseRecord(stage){
  const existing=campusState().courses[stage];
  if(existing)return existing;
  const units=courseUnits(stage),solved={};
  for(const unit of units){
    if(FOCUS[unit.id]&&(state.focus.completed[unit.id]||state.complete[unit.id]))solved[unit.id]=unit.questions.length;
    else if(FOCUS[unit.id]&&state.focus.sessions[unit.id]?.solved){
      const results=state.focus.sessions[unit.id].solved;
      const firstFalse=results.findIndex(value=>value!==true);
      const count=firstFalse<0?unit.questions.length:Math.min(firstFalse,unit.questions.length);
      if(count)solved[unit.id]=count;
    }else if(campusState().cases[unit.id]?.done)solved[unit.id]=unit.questions.length;
  }
  const first=units.findIndex(u=>(solved[u.id]||0)<u.questions.length);
  return {unit:first<0?units.length-1:first,phase:first<0?'practice':'learn',solved,at:0};
}
function courseSave(stage,patch){
  const courses=campusState().courses,old=courses[stage];
  courses[stage]={...courseRecord(stage),...patch,at:Date.now()};
  if(save())return true;
  if(old)courses[stage]=old;else delete courses[stage];
  return false;
}
function courseCompleteCount(stage,record){
  return courseUnits(stage).filter(unit=>(record.solved[unit.id]||0)>=unit.questions.length).length;
}
function courseGo(stage,patch){
  if(!courseSave(stage,patch))return;
  courseView(stage);
  window.scrollTo({top:0,behavior:'instant'});
  document.querySelector('#course-heading')?.focus({preventScroll:true});
}
function courseVideoMarkup(id){
  const v=campusExternal[id];
  if(!v)return '';
  const fragment=v.start!==undefined&&v.end!==undefined?' · Fragmento '+campusTime(v.end-v.start):'';
  const link='https://www.youtube.com/watch?v='+v.youtube+(v.start?'&t='+v.start+'s':'');
  return '<section class="course-video-section"><h2>Una explicación en video</h2><p>'+esc(v.look)+'</p>'+
    '<div class="new-youtube" id="course-player"><button type="button" class="new-play" id="course-play"><img src="'+deskPhotos[v.photo]+'" alt=""><span><b aria-hidden="true">▶</b> Ver video en esta clase</span></button></div>'+
    '<p class="course-video-caption">'+esc(v.title)+' · '+esc(v.author)+' · '+esc(v.language)+fragment+'</p>'+
    '<p class="course-video-caption">Usa CC para activar los subtítulos disponibles. <a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Abrir el video en YouTube</a></p></section>';
}
function courseBindVideo(id){
  if(!id||!$('#course-play'))return;
  const video=campusExternal[id];
  $('#course-play').onclick=()=>{
    const params=new URLSearchParams({rel:'0',hl:'es',cc_load_policy:'1',cc_lang_pref:'es',autoplay:'1'});
    if(video.start!==undefined)params.set('start',String(video.start));
    if(video.end!==undefined)params.set('end',String(video.end));
    const frame=document.createElement('iframe');
    frame.src='https://www.youtube-nocookie.com/embed/'+video.youtube+'?'+params.toString();
    frame.title=video.title+' · '+video.author;
    frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    frame.setAttribute('allowfullscreen','');
    frame.referrerPolicy='strict-origin-when-cross-origin';
    $('#course-player').replaceChildren(frame);
    frame.focus();
  };
}
function courseTcpLesson(){
  return '<section class="course-block"><h2>1. ¿Qué está sucediendo?</h2>'+
    '<p>Una computadora envía un archivo a otra. TCP necesita saber qué bytes ya envió, cuáles han sido confirmados y cuántos puede enviar antes de recibir más confirmaciones.</p>'+
    '<h2>2. Los conceptos que necesitas</h2><dl class="course-definitions">'+
    '<dt>Byte</dt><dd>Una unidad de información formada por ocho bits. Un archivo contiene muchos bytes.</dd>'+
    '<dt>SEQ · número de secuencia</dt><dd>Identifica la posición de los bytes en el flujo. En este ejercicio usaremos 15.000 como el número del próximo byte que el emisor enviará.</dd>'+
    '<dt>ACK · confirmación</dt><dd>Indica el siguiente byte que el receptor espera. ACK = 14.001 confirma de forma acumulada los bytes anteriores hasta el 14.000.</dd>'+
    '<dt>RWND · ventana de recepción</dt><dd>Es el espacio que el receptor anuncia al emisor. Ayuda a evitar que el receptor reciba más datos de los que puede aceptar.</dd>'+
    '<dt>CWND · ventana de congestión</dt><dd>Es un límite que mantiene el emisor sobre los datos pendientes de confirmación. Ayuda a regular la carga que introduce en la red.</dd></dl>'+
    '<h2>3. Dos límites distintos</h2><div class="course-tcp-analogy"><div><strong>El receptor · RWND</strong><p>Imagina una bandeja de capacidad limitada. El receptor anuncia cuánto espacio tiene.</p></div>'+
    '<div><strong>La red · CWND</strong><p>Imagina un pasillo por el que circulan cajas. El emisor limita cuántas mantiene sin confirmar para no sobrecargar el camino.</p></div></div>'+
    '<h2>4. El ejercicio, paso a paso</h2><p>Suponemos una secuencia continua de datos, sin números de secuencia que se reinicien.</p>'+
    '<div class="course-tcp-table"><table><caption>Datos del ejercicio</caption><tbody>'+
    '<tr><th scope="row">Último byte confirmado</th><td>14.000</td></tr><tr><th scope="row">ACK · próximo byte esperado</th><td>14.001</td></tr>'+
    '<tr><th scope="row">Próximo byte que se enviará</th><td>15.000</td></tr><tr><th scope="row">RWND · ventana de recepción</th><td>3.000 bytes</td></tr>'+
    '<tr><th scope="row">CWND · ventana de congestión</th><td>2.000 bytes</td></tr></tbody></table></div>'+
    '<div class="course-sequence" aria-label="Secuencia de bytes del ejemplo"><div><strong>Hasta 14.000</strong><span>Confirmados</span></div>'+
    '<div><strong>14.001 a 14.999</strong><span>999 pendientes</span></div><div><strong>15.000</strong><span>Próximo por enviar</span></div></div>'+
    '<ol class="course-steps"><li><strong>Cuenta lo pendiente.</strong> Desde 14.001 hasta 14.999 hay <strong>999 bytes</strong>. Se calcula 15.000 − 14.001 = 999.</li>'+
    '<li><strong>Comprueba la recepción.</strong> RWND es 3.000 bytes. Al restar los 999 pendientes quedan 2.001 bytes.</li>'+
    '<li><strong>Comprueba la congestión.</strong> CWND es 2.000 bytes. Al restar los 999 pendientes quedan 1.001 bytes.</li>'+
    '<li><strong>Elige el límite menor.</strong> En este modelo se pueden enviar <strong>1.001 bytes adicionales</strong>.</li></ol>'+
    '<div class="new-worked"><strong>¿De dónde sale 1.000?</strong><p>Si redondeas los 999 bytes pendientes a 1.000, el resultado aproximado es 1.000 bytes adicionales. Con los valores exactos del ejercicio son 1.001.</p></div>'+
    '<p class="course-note">El cálculo usa un modelo simplificado de datos pendientes. En una conexión real también influyen retransmisiones, tamaño de segmento y otras reglas de TCP.</p></section>'+
    '<section class="course-block"><h2>5. Prueba el simulador</h2><p>Cambia los números y observa cómo los bytes pendientes ocupan espacio en ambas ventanas.</p>'+
    '<div class="course-tcp-sim"><div class="course-tcp-inputs">'+
    '<label>ACK · siguiente byte esperado<input id="tcp-ack" type="number" min="0" max="100000000" step="1" value="14001"></label>'+
    '<label>Próximo byte que se enviará<input id="tcp-next" type="number" min="0" max="100000000" step="1" value="15000"></label>'+
    '<label>RWND · recepción (bytes)<input id="tcp-rwnd" type="number" min="0" max="100000000" step="1" value="3000"></label>'+
    '<label>CWND · congestión (bytes)<input id="tcp-cwnd" type="number" min="0" max="100000000" step="1" value="2000"></label></div>'+
    '<p id="tcp-error" role="alert"></p><div id="tcp-output" aria-live="polite"><p>Bytes pendientes <strong id="tcp-flight"></strong></p>'+
    '<div class="course-tcp-row"><span>Recepción · RWND</span><div class="course-tcp-bar"><span id="tcp-rwnd-used"></span></div><strong id="tcp-rwnd-free"></strong></div>'+
    '<div class="course-tcp-row"><span>Congestión · CWND</span><div class="course-tcp-bar"><span id="tcp-cwnd-used"></span></div><strong id="tcp-cwnd-free"></strong></div>'+
    '<div class="course-tcp-result"><span>Bytes adicionales en este modelo</span><strong id="tcp-send"></strong><code id="tcp-formula"></code></div></div>'+
    '<button type="button" id="tcp-reset">Restablecer ejercicio</button></div>'+
    '<p class="course-note">Para comparar con la aproximación de 1.000 pendientes, cambia el próximo byte a 15.001.</p>'+
    '<p>Fuentes técnicas: <a href="https://www.rfc-editor.org/rfc/rfc9293.html" target="_blank" rel="noopener noreferrer">RFC 9293 · TCP</a> y <a href="https://www.rfc-editor.org/rfc/rfc5681.html" target="_blank" rel="noopener noreferrer">RFC 5681 · Control de congestión</a>.</p></section>';
}
function courseBindTcp(){
  const ids=['ack','next','rwnd','cwnd'];
  const fields=Object.fromEntries(ids.map(id=>[id,$('#tcp-'+id)]));
  function draw(){
    const raw=Object.fromEntries(ids.map(id=>[id,fields[id].value]));
    const valid=ids.every(id=>/^\d+$/.test(raw[id])&&Number.isSafeInteger(Number(raw[id]))&&Number(raw[id])<=100000000);
    const values=Object.fromEntries(ids.map(id=>[id,Number(raw[id])]));
    const error=$('#tcp-error'),output=$('#tcp-output');
    if(!valid||values.next<values.ack){
      error.textContent='Escribe enteros entre 0 y 100.000.000. El próximo byte debe ser igual o mayor que el ACK.';
      output.hidden=true;return;
    }
    error.textContent='';output.hidden=false;
    const flight=values.next-values.ack,receive=Math.max(0,values.rwnd-flight),congestion=Math.max(0,values.cwnd-flight);
    const amount=Math.max(0,Math.min(values.rwnd,values.cwnd)-flight);
    const fmt=n=>n.toLocaleString('es-ES',{useGrouping:'always'})+' bytes';
    $('#tcp-flight').textContent=fmt(flight);
    $('#tcp-rwnd-free').textContent=fmt(receive)+' disponibles';
    $('#tcp-cwnd-free').textContent=fmt(congestion)+' disponibles';
    $('#tcp-rwnd-used').style.width=(values.rwnd?Math.min(100,100*flight/values.rwnd):0)+'%';
    $('#tcp-cwnd-used').style.width=(values.cwnd?Math.min(100,100*flight/values.cwnd):0)+'%';
    $('#tcp-send').textContent=fmt(amount);
    $('#tcp-formula').textContent='máx(0, mín('+values.rwnd+', '+values.cwnd+') − '+flight+') = '+amount;
  }
  ids.forEach(id=>fields[id].oninput=draw);
  $('#tcp-reset').onclick=()=>{for(const [id,value] of Object.entries({ack:14001,next:15000,rwnd:3000,cwnd:2000}))fields[id].value=String(value);draw();};
  draw();
}
function courseHeader(stage,record,units){
  const completed=courseCompleteCount(stage,record);
  return '<a class="course-exit" href="#/ruta">← Volver al plan de estudios</a>'+
    '<div class="course-progress"><span>Etapa '+stage+' de '+roadmapStages.length+' · '+esc(masteryLessons[stage-1].name)+'</span><span>'+completed+' de '+units.length+' lecciones</span></div>'+
    '<progress class="course-progress-bar" max="'+units.length+'" value="'+completed+'" aria-label="Lecciones completadas"></progress>';
}
function courseIndex(stage,record,units){
  const first=units.findIndex(u=>(record.solved[u.id]||0)<u.questions.length),last=first<0?units.length-1:first;
  return '<details class="course-index"><summary>Ver el orden de las lecciones</summary><ol>'+units.map((u,i)=>{
    const done=(record.solved[u.id]||0)>=u.questions.length,open=i<=last||!!campusState().mastery[stage];
    return '<li><button type="button" data-course-unit="'+i+'" '+(!open?'disabled':'')+'>'+(i+1)+'. '+esc(u.title)+' <span>'+(done?'Completada':open?'Disponible':'Bloqueada')+'</span></button></li>';
  }).join('')+'</ol></details>';
}
function courseBindIndex(stage){
  $$('[data-course-unit]').forEach(button=>button.onclick=()=>courseGo(stage,{unit:Number(button.dataset.courseUnit),phase:'learn'}));
}
function courseQuestion(stage,record,unit){
  const host=$('#course-question'),solved=record.solved[unit.id]||0,total=unit.questions.length;
  if(solved>=total){
    host.innerHTML='<div class="course-question-done"><strong>✓ Las '+total+' preguntas están resueltas.</strong><p>Puedes volver a leer esta lección antes de seguir.</p></div>';
    const next=$('#course-next');if(next){next.hidden=false;next.disabled=false;}
    return;
  }
  const q=unit.questions[solved];
  host.innerHTML='<p class="new-kicker">Pregunta '+(solved+1)+' de '+total+'</p><h3>'+esc(q.prompt)+'</h3>'+
    '<form id="course-form"><fieldset><legend>'+(q.type==='choice'?'Elige una respuesta':'Escribe tu respuesta')+'</legend>'+
    (q.type==='choice'?q.options.map((option,i)=>'<label class="course-choice"><input type="radio" name="answer" value="'+i+'"><span>'+esc(option)+'</span></label>').join(''):
      '<input name="answer" type="text" inputmode="'+(q.type==='num'?'decimal':'text')+'" autocomplete="off" aria-label="Tu respuesta">')+
    '</fieldset><button class="camp-primary" type="submit">Comprobar respuesta</button></form><div id="course-feedback" role="status"></div>';
  if(['turnos','flujo','muestras'].includes(unit.id)&&localTutorPage()){
    campusTutorStatus().then(status=>{
      if(!status?.disponible||!host.isConnected||(courseRecord(stage).solved[unit.id]||0)!==solved)return;
      const button=document.createElement('button');button.type='button';button.textContent='Pedir otra pista al tutor local';
      button.className='course-ai';host.append(button);
      button.onclick=async()=>{
        button.disabled=true;const feedback=$('#course-feedback');feedback.textContent='El tutor está eligiendo una pista…';
        try{
          const answer=await campusTutorAnswer({caso:unit.id,pregunta:solved+1});
          if(host.isConnected&&(courseRecord(stage).solved[unit.id]||0)===solved)feedback.textContent='Tutor local · '+answer;
        }catch{
          if(host.isConnected&&(courseRecord(stage).solved[unit.id]||0)===solved)feedback.textContent=q.hint;
        }finally{button.disabled=false;}
      };
    });
  }
  $('#course-form').onsubmit=event=>{
    event.preventDefault();
    const raw=String(new FormData(event.currentTarget).get('answer')??'').trim();
    const feedback=$('#course-feedback');
    if(!raw){feedback.textContent='Elige o escribe una respuesta para comprobarla.';return;}
    let correct;
    if(q.type==='num'){const value=Number(raw.replace(',','.'));correct=Number.isFinite(value)&&Math.abs(value-q.answer)<1e-9;}
    else if(q.type==='choice')correct=raw===String(q.answer);
    else correct=raw.toLowerCase().replace(/\s/g,'')===String(q.answer).toLowerCase().replace(/\s/g,'');
    if(!correct){
      const alternate=unit.alternatives?.[0]||unit.analogy;
      feedback.innerHTML='<div class="course-repair"><strong>Vamos a mirarlo de otra manera</strong><p>'+esc(alternate)+'</p><p>'+esc(q.hint)+'</p></div>';
      return;
    }
    const latest=courseRecord(stage),results={...latest.solved,[unit.id]:solved+1};
    const oldCompletion=state.focus.completed[unit.id],oldReviews=state.focus.reviews[unit.id];
    const oldCase=campusState().cases[unit.id];
    if(solved+1===total&&FOCUS[unit.id]&&!oldCompletion){
      const now=Date.now();
      state.focus.completed[unit.id]={at:now,assisted:false,checks:total};
      if(!Array.isArray(oldReviews))state.focus.reviews[unit.id]=[1,3,7,14].map(day=>({at:now+day*86400000,done:false}));
    }
    if(solved+1===total&&campusCases[unit.id]&&!oldCase?.done){
      const now=Date.now();
      campusState().cases[unit.id]={...(oldCase||campusNewCase()),step:4,done:now,at:now,reviews:[]};
    }
    if(!courseSave(stage,{solved:results})){
      if(oldCompletion===undefined)delete state.focus.completed[unit.id];else state.focus.completed[unit.id]=oldCompletion;
      if(oldReviews===undefined)delete state.focus.reviews[unit.id];else state.focus.reviews[unit.id]=oldReviews;
      if(oldCase===undefined)delete campusState().cases[unit.id];else campusState().cases[unit.id]=oldCase;
      return;
    }
    host.querySelectorAll('input,button').forEach(el=>el.disabled=true);
    feedback.innerHTML='<div class="course-correct"><strong>✓ Correcto</strong><p>'+esc(q.why)+'</p><button type="button" id="course-continue">'+(solved+1===total?'Continuar':'Siguiente pregunta')+'</button></div>';
    $('#course-continue').onclick=()=>{
      courseQuestion(stage,courseRecord(stage),unit);
      const target=host.querySelector('h3')||$('#course-next');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
    };
    $('#course-continue').focus();
  };
}
function courseLearn(stage,record,units){
  const index=record.unit,unit=units[index],solved=record.solved[unit.id]||0,done=solved>=unit.questions.length;
  const key=FOCUS[unit.id]?unit.id:'curso-'+stage+'-'+unit.id;
  const main=courseMaterialMarkup(stage,unit);
  shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,record,units)+courseIndex(stage,record,units)+
    '<header class="course-title"><p class="new-kicker">Lección '+(index+1)+' de '+units.length+'</p><h1 id="course-heading" tabindex="-1">'+esc(unit.title)+'</h1>'+
    '<button type="button" class="course-skip" id="course-skip">Ya lo conozco · Ir a las preguntas</button></header>'+
    mentorPanel('dojo_kakashi','Encargo de Kakashi',unit.goal)+lessonNote(key)+courseSectionNavigation('course-questions')+
    main+courseVideoMarkup(unit.video)+
    '<section class="course-block" id="course-questions"><h2>6. Comprueba si lo entendiste</h2>'+
    '<p>Resuelve las tres preguntas. Si una respuesta no encaja, verás otra explicación antes de intentarlo de nuevo.</p><div id="course-question"></div></section>'+
    '<nav class="course-bottom" aria-label="Navegación de la lección">'+(index>0?'<button type="button" id="course-prev">← Lección anterior</button>':'<a href="#/ruta">Salir y guardar</a>')+
    '<button type="button" class="camp-primary" id="course-next" '+(done?'':'disabled')+'>'+(index+1===units.length?'Concluir y abrir el reto':'Concluir y avanzar a la siguiente lección')+'</button></nav></article>');
  courseBindIndex(stage);courseBindVideo(unit.video);courseBindMaterial(stage,unit);
  bindLessonNote(key);
  courseBindSectionNavigation();
  if(FOCUS[unit.id])bindFocus(unit.id);
  $('#course-skip').onclick=()=>document.querySelector('[data-lesson-jump="course-questions"]').click();
  courseQuestion(stage,record,unit);
  if(index>0)$('#course-prev').onclick=()=>courseGo(stage,{unit:index-1,phase:'learn'});
  $('#course-next').onclick=()=>courseGo(stage,index+1===units.length?{phase:'practice'}:{unit:index+1,phase:'learn'});
}
function coursePractice(stage,record,units){
  const lesson=masteryLessons[stage-1],id=lesson.practice,sim=simulations[id];
  const complete=!!state.academy.junior.simulations[id];
  shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,record,units)+
    '<header class="course-title"><p class="new-kicker">Después de las lecciones · Reto práctico</p><h1 id="course-heading" tabindex="-1">'+esc(sim.title)+'</h1><p>'+esc(sim.idea)+'</p></header>'+
    mentorPanel('dojo_sakura','Entrenamiento con Sakura',sim.mission)+'<section class="course-block">'+
    '<div class="ls-workbench course-workbench"><section class="ls-controls"><h2>Prueba tus datos</h2><div id="ls-controls"></div></section>'+
    '<section class="ls-output"><h2>Resultado</h2><pre id="ls-result" aria-live="polite">Aquí verás el resultado al enviar tu intento.</pre></section></div>'+
    '<p id="course-practice-status" role="status">'+(complete?'✓ Reto resuelto. Puedes repetirlo.':'Resuelve el encargo para continuar.')+'</p><div id="ls-extra"></div></section>'+
    '<nav class="course-bottom" aria-label="Navegación del reto"><button id="course-review" type="button">← Volver a la última lección</button>'+
    '<button id="course-to-exam" type="button" class="camp-primary" '+(complete?'':'hidden')+'>Ir a la comprobación final</button></nav></article>');
  const result=$('#ls-result'),status=$('#course-practice-status'),next=$('#course-to-exam');
  function show(message,passed=false){
    result.textContent=message;
    if(!passed)return;
    if(!state.academy.junior.simulations[id]){
      state.academy.junior.simulations[id]=Date.now();
      if(!save()){delete state.academy.junior.simulations[id];return;}
      status.textContent='✓ Reto resuelto · Ganaste 10 puntos.';
    }else status.textContent='✓ Reto resuelto. Puedes continuar.';
    next.hidden=false;
  }
  simulationActivities[id]($('#ls-controls'),show,$('#ls-extra'));
  $('#course-review').onclick=()=>courseGo(stage,{unit:units.length-1,phase:'learn'});
  next.onclick=()=>courseGo(stage,{phase:'exam'});
}
function courseExam(stage,record,units){
  const lesson=masteryLessons[stage-1];
  if(!state.academy.junior.simulations[lesson.practice])return courseGo(stage,{phase:'practice'});
  const saved=campusState().attempt;
  let answers=saved?.stage===stage?[...saved.answers]:[];
  function store(){
    const old=campusState().attempt;
    campusState().attempt={stage,answers:[...answers],at:Date.now()};
    if(save())return true;
    campusState().attempt=old;return false;
  }
  function draw(){
    if(answers.length===lesson.questions.length)return finish();
    const index=answers.length,q=lesson.questions[index];
    shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,courseRecord(stage),units)+
      '<header class="course-title"><p class="new-kicker">Comprobación final · Pregunta '+(index+1)+' de '+lesson.questions.length+'</p>'+
      '<h1 id="course-heading" tabindex="-1">'+esc(q.q)+'</h1><p>Para abrir la siguiente etapa necesitas acertar las cuatro preguntas en un mismo intento.</p></header>'+
      '<form class="camp-paper mastery-question" id="course-exam-form"><fieldset><legend>Elige una respuesta</legend>'+
      q.options.map((option,i)=>'<label><input type="radio" name="answer" value="'+i+'" required><span>'+esc(option)+'</span></label>').join('')+
      '</fieldset><button type="submit" class="camp-primary">'+(index===lesson.questions.length-1?'Ver resultado':'Siguiente pregunta')+'</button></form>'+
      '<nav class="course-bottom"><button type="button" id="course-back-practice">← Volver al reto práctico</button><a href="#/ruta">Salir y guardar</a></nav></article>');
    $('#course-back-practice').onclick=()=>courseGo(stage,{phase:'practice'});
    $('#course-exam-form').onsubmit=event=>{
      event.preventDefault();const selected=event.currentTarget.querySelector('input:checked');if(!selected)return;
      answers.push(Number(selected.value));if(!store()){answers.pop();return;}
      draw();$('#course-heading')?.focus({preventScroll:true});
    };
  }
  function finish(){
    const wrong=lesson.questions.map((q,i)=>answers[i]===q.ok?null:q).filter(Boolean);
    if(!wrong.length){
      const old=campusState().mastery[stage],attempt=campusState().attempt;
      campusState().mastery[stage]=old||Date.now();campusState().attempt=null;
      if(!courseSave(stage,{phase:'done'})){
        if(old)campusState().mastery[stage]=old;else delete campusState().mastery[stage];
        campusState().attempt=attempt;return;
      }
      return courseFinish(stage,courseRecord(stage),units);
    }
    campusState().attempt=null;save();
    shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,courseRecord(stage),units)+
      '<header class="course-title"><p class="new-kicker">Resultado · '+(lesson.questions.length-wrong.length)+' de '+lesson.questions.length+'</p>'+
      '<h1 id="course-heading" tabindex="-1">Vamos a repasar</h1><p>Para abrir la siguiente etapa necesitas cuatro aciertos en un mismo intento. Puedes revisar estas pistas y probar de nuevo.</p></header>'+
      '<section class="camp-paper">'+wrong.map(q=>'<div class="mastery-help"><h3>'+esc(q.q)+'</h3><p>'+esc(q.tip)+'</p></div>').join('')+
      '<div class="camp-actions"><button class="camp-primary" id="course-retry">Intentarlo de nuevo</button><button id="course-review-lessons">Repasar las lecciones</button></div></section></article>');
    $('#course-retry').onclick=()=>{answers=[];draw();};
    $('#course-review-lessons').onclick=()=>courseGo(stage,{unit:0,phase:'learn'});
  }
  draw();
}
function courseFinish(stage,record,units){
  const lesson=masteryLessons[stage-1];
  const extras=courseSupplement[stage].length
    ?'<details class="course-detail"><summary>Lecciones adicionales para profundizar</summary><ul>'+courseSupplement[stage].map(id=>'<li><a href="#/enfoque/'+id+'">'+esc(byId[id].title)+'</a></li>').join('')+'</ul></details>':'';
  const rooms=courseSupplementRooms[stage].length
    ?'<details class="course-detail"><summary>Más prácticas de esta etapa</summary><ul>'+courseSupplementRooms[stage].map(id=>'<li><a href="#/sala/'+id+'">'+esc(academyRoomDef(id).title)+'</a></li>').join('')+'</ul></details>':'';
  const next=stage<masteryLessons.length
    ?'<a class="camp-primary" href="#/etapa/'+(stage+1)+'">Ir a la etapa '+(stage+1)+' · '+esc(masteryLessons[stage].name)+'</a>'
    :'<a class="camp-primary" href="#/etapa/6">Ir a la etapa 6 · Docker y entrega continua</a><a href="#/mi-api">Practicar mi API en Python</a><a href="#/certificado">Certificado del catálogo</a>';
  const notes=units.slice(0,5).map(unit=>'<li>'+esc(unit.rule)+'</li>').join('');
  shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,record,units)+
    '<header class="course-title"><p class="new-kicker">Etapa completada</p><h1 id="course-heading" tabindex="-1">Terminaste '+esc(lesson.name)+'</h1>'+
    '<p>Resolviste el reto y acertaste las cuatro preguntas. Tu avance y tus puntos están guardados en este navegador.</p></header>'+
    mentorPanel('dojo_win','Nueva etapa desbloqueada',roadmapStages[stage].name)+'<section class="camp-paper"><h2>Tu siguiente paso</h2>'+
    (stage<masteryLessons.length?'<p>La siguiente etapa ya está abierta. También puedes repasar esta cuando quieras.</p>':'<p>Ya puedes llevar un servicio a un contenedor. También puedes ejecutar las pruebas de tu catálogo y emitir el certificado de ese proyecto.</p>')+
    '<div class="camp-actions">'+next+'<button id="course-review-all">Repasar esta etapa</button></div></section>'+
    '<details class="course-detail"><summary>Guardar las ideas principales</summary><ol>'+notes+'</ol></details>'+extras+rooms+
    (stage===3?'<details class="course-detail"><summary>Otros temas y prácticas de redes</summary><p>Si quieres profundizar, puedes explorar las ventanas de TCP o ejecutar dos programas en tu equipo.</p><ul><li><a href="#/extra/ventana">Ventanas de TCP · opcional</a></li><li><a href="#/banco/tcp">Práctica TCP y UDP en mi equipo</a></li></ul></details>':'')+
    (stage===4?'<details class="course-detail"><summary>Consultar una API real en internet</summary><p>Envía una petición GET a un servicio con datos de ejemplo y observa su respuesta.</p><a href="#/http-real">Abrir consulta HTTP</a></details><details class="course-detail"><summary>Practicar la creación de un producto</summary><p>Sigue una misión guiada con pistas y un tutor local opcional.</p><a href="#/mision">Abrir misión del catálogo</a></details>':'')+
    '</article>');
  $('#course-review-all').onclick=()=>courseGo(stage,{unit:0,phase:'learn'});
}

function courseWindowExtra(){
  const stage=3,units=courseUnits(stage),record=courseRecord(stage),unit={...courseExtra.ventana,id:'ventana'};
  shellView('<article class="camp-page camp-reading course-page">'+courseHeader(stage,record,units)+
    '<header class="course-title"><p class="new-kicker">Clase opcional · Redes</p><h1 id="course-heading" tabindex="-1">'+esc(unit.title)+'</h1><p>'+esc(unit.goal)+'</p></header>'+
    courseTcpLesson()+courseVideoMarkup(unit.video)+
    '<section class="course-block"><h2>6. Comprueba si lo entendiste</h2><p>Estas preguntas son opcionales y no bloquean el recorrido.</p><div id="course-question"></div></section>'+
    '<nav class="course-bottom"><a id="course-next" href="#/etapa/3">← Volver a mi etapa</a></nav></article>');
  courseBindTcp();courseBindVideo(unit.video);courseQuestion(stage,record,unit);
}
function courseView(stage){
  const units=courseUnits(stage);
  if(!units.length)return navigate('#/ruta');
  if(!masteryUnlocked(stage))return masteryPreview(stage);
  let record=courseRecord(stage);
  const first=units.findIndex(unit=>(record.solved[unit.id]||0)<unit.questions.length);
  if(first>=0&&!campusState().mastery[stage]&&(record.unit>first||record.phase!=='learn')){
    if(!courseSave(stage,{unit:first,phase:'learn'}))return;
    record=courseRecord(stage);
  }
  if(record.phase==='done'&&!campusState().mastery[stage]){
    if(!courseSave(stage,{phase:'practice'}))return;
    record=courseRecord(stage);
  }
  if(record.phase==='practice')return coursePractice(stage,record,units);
  if(record.phase==='exam')return courseExam(stage,record,units);
  if(record.phase==='done')return courseFinish(stage,record,units);
  return courseLearn(stage,record,units);
}

function courseOpenLegacy(route,stage){
  const id=route.id,units=courseUnits(stage);
  let index=units.findIndex(unit=>unit.id===id);
  if(route.page==='video')index=units.findIndex(unit=>unit.video===id);
  if(index>=0){
    const record=courseRecord(stage);
    const preceding=units.slice(0,index).every(unit=>(record.solved[unit.id]||0)>=unit.questions.length);
    if(!preceding&&!campusState().mastery[stage]){
      return lockedContent(units[index].title,units[index].goal,'Primero concluye «'+units[index-1].title+'».','#/etapa/'+stage,'Continuar mi lección disponible');
    }
    courseSave(stage,{unit:index,phase:'learn'});
  }
  history.replaceState(null,'','#/etapa/'+stage);
  return courseView(stage);
}

function courseCertificateFace(record){
  if(record.version===1)return certFace(record);
  const date=new Intl.DateTimeFormat('es',{dateStyle:'long'}).format(record.at);
  return '<div class="field-diploma"><img src="'+fieldLogo+'" alt="Lince"><div>SHINOBI · FORMACIÓN TECNOLÓGICA</div>'+
    '<h1>Certificado de finalización</h1><p>Otorgado a</p><h2>'+esc(record.name)+'</h2>'+
    '<p>por completar las cinco etapas del recorrido, superar sus retos y comprobaciones, y presentar las doce pruebas del catálogo ejecutadas en su equipo.</p>'+
    '<small>Emitido el '+esc(date)+' · Registro local de aprendizaje de Shinobi</small></div>';
}
function courseCertificate(){
  const junior=state.academy.junior,record=junior.certificate;
  const ready=masteryLessons.every((_,i)=>!!campusState().mastery[i+1])&&jrTestCount()===JR.tests.length;
  const face=record?courseCertificateFace(record):'';
  shellView('<article class="jr-page field-cert"><a href="#/ruta">← Volver al plan de estudios</a>'+
    (record?face+'<div class="btn-row"><button class="btn" id="course-print">Imprimir o guardar como PDF</button><button class="btn outline" id="course-export">Descargar certificado HTML</button></div>':
    '<h1>Mi certificado Lince</h1><p>Para emitirlo, completa las cinco etapas y ejecuta las doce pruebas de tu catálogo en tu equipo. El certificado es un registro de finalización de Shinobi.</p>')+
    '<ol class="field-checklist">'+masteryLessons.map((lesson,i)=>'<li><strong>'+(i+1)+'. '+esc(lesson.name)+'</strong><span>'+(campusState().mastery[i+1]?'✓ Etapa completada':'Pendiente')+'</span><a href="#/etapa/'+(i+1)+'">'+(campusState().mastery[i+1]?'Repasar':'Abrir etapa')+'</a></li>').join('')+
    '<li><strong>Proyecto de catálogo</strong><span>'+jrTestCount()+'/'+JR.tests.length+' pruebas superadas</span><a href="#/mi-api">Abrir proyecto</a></li></ol>'+
    (!record&&ready?'<form id="course-issue"><label>Nombre para tu certificado<input required maxlength="80" id="course-name" autocomplete="name"></label><button class="btn">Emitir certificado</button></form>':'')+'</article>');
  if(!record&&ready)$('#course-issue').onsubmit=event=>{
    event.preventDefault();const name=$('#course-name').value.trim();
    if(!name){$('#course-name').focus();return;}
    if(!masteryLessons.every((_,i)=>!!campusState().mastery[i+1])||jrTestCount()!==JR.tests.length)return;
    junior.certificate={version:2,name,at:Date.now()};
    if(save())courseCertificate();else junior.certificate=null;
  };
  if(record){
    $('#course-print').onclick=()=>window.print();
    $('#course-export').onclick=()=>academyDownload('certificado-lince.html','<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Certificado Shinobi</title><style>'+fieldCertificateCSS+'</sty'+'le><main>'+courseCertificateFace(record)+'</main></html>','text/html;charset=utf-8');
  }
}

const campusSources={
  python:['Python · Cómo usar sockets','https://docs.python.org/es/3/howto/sockets.html','Servidor de escucha, conexión aceptada y lectura parcial de bytes.'],
  socket:['Python · Biblioteca socket','https://docs.python.org/es/3/library/socket.html','Operaciones de los dos programas que puedes ejecutar en tu equipo.'],
  tcp:['IETF · Especificación de TCP, § 2.2','https://www.rfc-editor.org/rfc/rfc9293.html#section-2.2','Por qué la aplicación recibe un flujo fiable y ordenado de bytes.'],
  udp:['IETF · Uso de UDP, §§ 3.3 y 3.4','https://www.rfc-editor.org/rfc/rfc8085.html#section-3.3','Pérdidas, duplicados, reordenación y decisiones de la aplicación.'],
  mdn:['MDN · Cómo funciona la web','https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works','La relación entre la aplicación cliente y el servicio que responde.'],
  http:['IETF · Semántica de HTTP','https://www.rfc-editor.org/rfc/rfc9110.html','Métodos, contenido y estados de las respuestas del catálogo.'],
  ies:['Institute of Education Sciences · Organizing Instruction and Learning','https://ies.ed.gov/ncee/wwc/PracticeGuide/1','Alternar ejemplos resueltos con problemas, recuperar de memoria y distribuir la práctica en el tiempo.'],
  w3c:['W3C WAI · Help Users Focus','https://www.w3.org/WAI/WCAG2/supplemental/objectives/o5-user-focus/','Controles para reducir distracciones y volver a la tarea después de una interrupción.'],
  steps:['W3C WAI · Make Each Step Clear','https://www.w3.org/WAI/WCAG2/supplemental/patterns/o1p04-clear-steps/','Una acción visible por paso e instrucciones que explican cómo completarlo.'],
  cast:['CAST · Offer action-oriented feedback','https://udlguidelines.cast.org/engagement/effort-persistence/feedback/','Cada error recibe una indicación específica que el estudiante puede poner a prueba.']
};
const campusPathNames=['Instrucciones y variables','Programación en Python','Redes y sockets','APIs y HTTP','Proyecto de catálogo'];
const campusPathGoals=['Sigue en papel cómo cambia el stock tras una venta.','Convierte el texto de un formulario en números que puedas sumar.','Conecta dos procesos y observa qué recibe cada uno.','Pide una ficha, interpreta la respuesta y corrige una ruta.','Guarda un producto y recupéralo después de reiniciar.'];
const campusCaseIds=Object.keys(campusCases);
const campusDate=n=>Number.isSafeInteger(n)&&n>0&&n<8640000000000000?n:0;
function emptyCampus(){return {cases:{},courses:{},mastery:{},attempt:null,httpDone:0,last:'',at:0,focus:false,focusAt:0};}
function normalizeCampus(raw){
  const out=emptyCampus();
  if(!isRecord(raw))return out;
  for(const id of campusCaseIds){
    const r=raw.cases?.[id];if(!isRecord(r))continue;
    const step=Number.isInteger(r.step)?Math.min(4,Math.max(0,r.step)):0;
    const done=step===4?campusDate(r.done):0;
    out.cases[id]={step:step===4&&!done?3:step,started:r.started===true,frame:Number.isInteger(r.frame)?Math.min(3,Math.max(0,r.frame)):0,done,at:campusDate(r.at),
      reviews:done&&Array.isArray(r.reviews)?r.reviews.map(campusDate).filter(t=>t>=done).slice(0,2):[]};
  }
  if(typeof raw.last==='string'&&/^#\/(?:caso|leccion|enfoque|taller|apis|prueba|sala|simular|desafio|mision|mi-api)(?:\/[a-z0-9-]{1,50})?$/.test(raw.last)){
    out.last=raw.last;out.at=campusDate(raw.at);
  }
  out.cloud=Object.fromEntries(cloudLessons.filter(l=>raw.cloud?.[l.id]===true).map(l=>[l.id,true]));
  out.courses=courseNormalize(raw.courses);
  if(isRecord(raw.mastery))for(let i=1;i<=masteryLessons.length;i++){
    const at=campusDate(raw.mastery[i]);if(at)out.mastery[i]=at;
  }
  const a=raw.attempt;
  if(isRecord(a)&&Number.isInteger(a.stage)&&a.stage>=1&&a.stage<=masteryLessons.length&&
     Array.isArray(a.answers)&&a.answers.length<=masteryLessons[a.stage-1].questions.length&&
     a.answers.every((n,i)=>Number.isInteger(n)&&n>=0&&n<masteryLessons[a.stage-1].questions[i].options.length)){
    out.attempt={stage:a.stage,answers:[...a.answers],at:campusDate(a.at)};
  }
  out.httpDone=campusDate(raw.httpDone);
  out.focus=raw.focus===true;out.focusAt=campusDate(raw.focusAt);
  return out;
}
function mergeCampus(x,y){
  const a=normalizeCampus(x),b=normalizeCampus(y),newer=b.at>a.at?b:a;
  const out={...newer,cases:{},focus:(b.focusAt>a.focusAt?b:a).focus,focusAt:Math.max(a.focusAt,b.focusAt)};
  for(const id of campusCaseIds){
    const left=a.cases[id],right=b.cases[id];
    if(!left&&!right)continue;
    if(!left||!right){out.cases[id]=left||right;continue;}
    const reviews=right.reviews.length>left.reviews.length?right.reviews:left.reviews.length>right.reviews.length?left.reviews:(right.reviews.at(-1)||0)>(left.reviews.at(-1)||0)?right.reviews:left.reviews;
    out.cases[id]={step:Math.max(left.step,right.step),done:left.done&&right.done?Math.min(left.done,right.done):left.done||right.done,started:left.started||right.started,frame:left.at>right.at?left.frame:right.frame,at:Math.max(left.at,right.at),reviews:[...reviews]};
  }
  out.cloud={...a.cloud,...b.cloud};
  out.courses=courseMerge(a.courses,b.courses);
  out.mastery={...a.mastery,...b.mastery};
  out.httpDone=Math.max(a.httpDone,b.httpDone);
  const leftAttempt=a.attempt,rightAttempt=b.attempt;
  out.attempt=!leftAttempt?rightAttempt:!rightAttempt?leftAttempt:rightAttempt.at>leftAttempt.at?rightAttempt:leftAttempt;
  return out;
}
const campusState=()=>state.academy.junior.campus;
const campusNewCase=()=>({step:0,done:0,at:0,reviews:[]});
function campusDueTime(record){
  if(!record?.done||record.reviews.length>=2)return 0;
  return (record.reviews[0]||record.done)+(record.reviews.length?7:1)*86400000;
}
const campusDue=()=>campusCaseIds.filter(id=>{const t=campusDueTime(campusState().cases[id]);return t>0&&t<=Date.now();});
function campusWriteCase(id,changes){
  const cases=campusState().cases,old=cases[id];
  cases[id]={...(old||campusNewCase()),...changes,at:Date.now()};
  if(save())return true;
  if(old)cases[id]=old;else delete cases[id];
  return false;
}
function campusLink(key){const [name,url]=campusSources[key];return '<a href="'+url+'" target="_blank" rel="noreferrer">'+esc(name)+' ↗</a>';}
function campusDestination(hash){
  const [,page,id]=hash.split('/');
  switch(page){
    case 'caso':return campusCases[id]?.title;
    case 'mision':return 'Mi primer producto';
    case 'mi-api':return 'Mi API de catálogo';
    case 'leccion':case 'enfoque':return byId[id]?.title;
    case 'taller':return jrClinic(id)?.title;
    case 'apis':return cafeTopics.find(t=>t.id===id)?.title||(id==='laboratorio'?'Laboratorio de la cafetería':'');
    case 'simular':return simulations[id]?.title;
    case 'sala':return ACADEMY.rooms.find(r=>r.id===id)?.title;
    case 'desafio':return jrCases[id]?.title;
    case 'prueba':return fieldTests[Number(id)-1]?.task;
    default:return '';
  }
}
function campusFinished(hash){
  const [,page,id]=hash.split('/'),junior=state.academy.junior;
  switch(page){
    case 'mision':return junior.productMission.step===4;
    case 'mi-api':return jrTestCount()===JR.tests.length;
    case 'leccion':return !!state.complete[id];
    case 'enfoque':return state.focus.sessions[id]?.phase==='done';
    case 'taller':return !!junior.learn[id]?.completed;
    case 'apis':return id==='laboratorio'?state.academy.cafe.mission.step===3:state.academy.cafe.checks[id]===3;
    case 'simular':return !!junior.simulations[id];
    case 'sala':return academyRoomSolved(id)===ACADEMY.rooms.find(r=>r.id===id)?.steps.length;
    case 'desafio':return !!junior.cases[id]?.completed;
    case 'prueba':return id==='5'?jrTestCount()===JR.tests.length:!!junior.field[id];
    default:return false;
  }
}
function campusBookmark(){
  const hash=location.hash,c=campusState();
  if(c.last!==hash&&campusDestination(hash)){c.last=hash;c.at=Date.now();save();}
}
function campusRecommendation(){
  const stage=masteryCurrent(),lesson=masteryLessons[stage-1],record=courseRecord(stage),units=courseUnits(stage);
  if(stage===masteryLessons.length&&campusState().mastery[stage]){
    const n=roadmapCurrent(),mission=chapterMissions(n).find(l=>!campusState().cloud?.[l.id]);
    return mission?{title:mission.title,detail:mission.situation,href:'#/nube/'+mission.id,tag:'Etapa '+n+' de '+roadmapStages.length+' · '+roadmapStages[n-1].name,label:'Continuar mi misión'}:
      {title:'Recorrido completado',detail:'Tus ocho etapas están disponibles para repasar.',href:'#/ruta',tag:'Mapa completado',label:'Ver mi mapa'};
  }
  const title=record.phase==='practice'?'Tu reto práctico':record.phase==='exam'?'Comprobación final':units[record.unit].title;
  const detail=record.phase==='practice'?'Pon a prueba lo aprendido en esta etapa.':record.phase==='exam'?'Continúa las preguntas finales de la etapa.':units[record.unit].goal;
  return {title,detail,href:'#/etapa/'+stage,tag:'Etapa '+stage+' de '+roadmapStages.length+' · '+lesson.name,label:record.at?'Continuar mi lección':'Empezar la primera lección'};
}
function campusHome(props){
  const rec=campusRecommendation(),current=roadmapCurrent(),score=deskScore();
  const done=roadmapStages.filter((_,i)=>stageStatus(i+1)==='Completada').length;
  const badges=deskBadges.filter(b=>score.total>=b.at),nextBadge=deskBadges[badges.length];
  const dueCase=campusDue().find(id=>masteryUnlocked(campusCases[id].stage));
  const dueFocus=focusDue().find(id=>masteryUnlocked(masteryStageForRoute({page:'enfoque',id})));
  return h('article',{className:'camp-page campus-new-home pixel-home'},
    h('section',{className:'pixel-hero','aria-labelledby':'pixel-home-title'},
      h('div',{className:'pixel-window-bar'},h('span',null,'SHINOBI / ACADEMIA DE TECNOLOGÍA'),h('span',{'aria-hidden':true},'■  ■  ■')),
      h('div',{className:'pixel-hero-inner'},
        h('div',{className:'pixel-hero-copy'},
          h('h1',{id:'pixel-home-title'},'Tu dojo de sistemas'),
          h('p',{className:'pixel-hero-description'},'Aprende programación, redes y APIs paso a paso. Cada clase te acerca a construir tu propio proyecto.'),
          h('div',{className:'pixel-actions'},h('a',{className:'camp-primary pixel-main-action',href:rec.href},rec.label),h('a',{className:'pixel-secondary',href:'#/ruta'},'Explorar la ruta'))),
        h('div',{className:'pixel-hero-art'},h('img',{src:deskPhotos.pixel_hero||JR.lince,alt:''}),h('span',{'aria-hidden':true,className:'pixel-art-label'},'Konohagakure')))),
    h('div',{className:'pixel-statusline'},h('span',null,'TU PARTIDA'),h('span',null,done+' / '+roadmapStages.length+' ETAPAS COMPLETADAS'),h('a',{href:'#/logros'},score.total+' PUNTOS')),
    (dueCase?h('a',{className:'new-review',href:'#/repaso/'+dueCase},'Repaso pendiente · '+campusCases[dueCase].title):
      dueFocus?h('button',{className:'new-review',onClick:()=>startFocusReview(dueFocus)},'Repaso pendiente · '+FOCUS[dueFocus].title):null),
    h('div',{className:'pixel-dashboard'},
      h('section',{className:'pixel-panel pixel-next'},h('div',{className:'pixel-panel-head'},h('span',null,'SIGUIENTE MISIÓN'),h('span',{'aria-hidden':true},'▦')),
        h('div',{className:'pixel-panel-body'},h('p',{className:'pixel-eyebrow'},rec.tag),h('h2',null,rec.title),h('p',null,rec.detail),h('a',{className:'pixel-text-link',href:rec.href},rec.label))),
      h('section',{className:'pixel-panel pixel-achievement'},h('div',{className:'pixel-panel-head'},h('span',null,'TU PROGRESO'),h('span',{'aria-hidden':true},'✦')),
        h('div',{className:'pixel-panel-body'},h('div',{className:'pixel-profile'},
          h('div',null,h('p',{className:'pixel-points'},score.total,h('span',null,' PUNTOS')),
            h('p',null,nextBadge?'Tu próxima insignia: '+nextBadge.name+' · '+nextBadge.at+' puntos.':'Has desbloqueado todas las insignias.')),
          h('img',{src:deskPhotos.dojo_win,alt:'',className:'pixel-avatar'})),
          h('progress',{max:nextBadge?.at||250,value:Math.min(score.total,nextBadge?.at||250),'aria-label':'Progreso hacia la próxima insignia'}),
          h('a',{className:'pixel-text-link',href:'#/logros'},'Ver mis logros')))),
    h('section',{className:'pixel-route-preview'},
      h('div',{className:'pixel-section-heading'},h('div',null,h('p',{className:'pixel-eyebrow'},'TU MAPA DE APRENDIZAJE'),h('h2',null,'Un paso a la vez.')),h('a',{href:'#/ruta'},'Ver ruta completa')),
      h('ol',{className:'pixel-stage-grid'},roadmapStages.map((item,i)=>{
        const n=i+1,status=stageStatus(n),active=n===current;
        return h('li',{key:n},h('a',{href:'#/etapa/'+n,className:'pixel-stage '+(active?'is-current ':'')+(status==='Bloqueada'?'is-locked':'')},
          h('span',{className:'pixel-stage-top'},h('strong',null,'0'+n),h('span',null,status==='Bloqueada'?'VISTA PREVIA':status==='Completada'?'COMPLETADA':'DISPONIBLE')),
          h('h3',null,item.name),h('p',null,item.outcome),h('span',{className:'pixel-stage-bottom'},status==='Bloqueada'?'Ver lo que aprenderás':status==='Completada'?'Volver a estudiar':'Continuar etapa')));
      }))),
    h('div',{className:'pixel-bottom-links'},h('a',{href:'#/diccionario'},'Diccionario'),h('a',{href:'#/biblioteca'},'Biblioteca'),h('a',{href:'#/certificado'},'Certificado')),
    props.children);
}

function campusHeader(label,title,desc=''){
  return '<header class="camp-head"><p class="camp-over">'+esc(label)+'</p><h1>'+esc(title)+'</h1>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</header>';
}
function campusStage(id){
  const stage=Number(id),lesson=masteryLessons[stage-1];
  if(!lesson)return navigate('#/ruta');
  if(!masteryUnlocked(stage))return masteryPreview(stage);
  const done=!!campusState().mastery[stage],practice=!!state.academy.junior.simulations[lesson.practice];
  const videos=Object.entries(campusExternal).filter(([,v])=>v.stage===stage).slice(0,3);
  const links=lesson.urls.map(url=>{
    const [,page,key]=url.split('/');
    const title=page==='leccion'?byId[key]?.title:page==='taller'?jrClinic(key)?.title:page==='caso'?campusCases[key]?.title:page==='apis'?cafeTopics.find(t=>t.id===key)?.title:page==='mision'?'Mi primer producto':page==='mi-api'?'Construir mi catálogo':page==='sala'?academyRoomDef(key)?.title:jrUnit(key)?.title;
    return '<li><a href="'+esc(url)+'">'+esc(title||'Abrir actividad')+'</a></li>';
  }).join('');
  shellView('<article class="camp-page camp-reading new-lesson"><a class="camp-back" href="#/ruta">Plan de estudios</a>'+
    campusHeader('Etapa '+stage+' de 5 · '+(done?'Completada':'En curso'),lesson.title,lesson.intro)+
    '<section class="new-lesson-block"><p class="new-kicker">La idea</p><h2>'+esc(lesson.name)+'</h2><p>'+esc(lesson.idea)+'</p>'+
    '<div class="new-worked"><strong>Un ejemplo</strong><p>'+esc(lesson.example)+'</p></div><h3>¿Cuándo lo usarás?</h3><p>'+esc(lesson.use)+'</p></section>'+
    '<section class="new-lesson-block"><div class="new-section-head"><div><p class="new-kicker">Para comprenderlo</p><h2>Clases y videos</h2></div><a href="#/videoteca">Toda la videoteca</a></div>'+
    '<ol class="new-resource-list">'+links+'</ol><div class="new-inline-videos">'+videos.map(([key,v])=>'<a href="#/video/'+key+'"><span>Video · '+esc(v.language)+'</span><strong>'+esc(v.title)+'</strong><small>'+esc(v.author)+'</small></a>').join('')+'</div></section>'+
    (stage===4?'<section class="new-lesson-block"><p class="new-kicker">En internet</p><h2>Consulta una API real</h2><p>Envía una petición GET y observa los datos que devuelve un servicio público.</p><a href="#/http-real">Abrir la práctica</a></section>':'')+
    '<section class="new-lesson-block new-checklist"><p class="new-kicker">Para avanzar</p><h2>Comprueba lo que aprendiste</h2><p>Resuelve el reto y responde cuatro preguntas. Necesitas acertarlas todas en un mismo intento. Puedes repasar y volver a intentarlo.</p>'+
    '<div class="new-check"><span>'+(practice?'✓':'1')+'</span><div><strong>'+esc(lesson.practiceLabel)+'</strong><p>'+(practice?'Reto resuelto. Puedes repetirlo.':'Cambia los datos, predice el resultado y compruébalo.')+'</p></div><a href="#/simular/'+lesson.practice+'">'+(practice?'Repetir':'Abrir reto')+'</a></div>'+
    '<div class="new-check"><span>'+(done?'✓':'2')+'</span><div><strong>Comprobación de la etapa</strong><p>'+(done?'Superada · 4 de 4':'Cuatro preguntas sobre situaciones nuevas.')+'</p></div><a href="#/dominio/'+stage+'">'+(done?'Practicar otra vez':'Comenzar')+'</a></div>'+
    '<details><summary>Practicar también en mi equipo</summary><p>Descarga un archivo de Python y compara el resultado de tu código con las pruebas.</p><a href="#/prueba/'+stage+'">Abrir las instrucciones</a></details></section></article>');
}
function masteryRoadmap(){
  const current=roadmapCurrent();
  shellView('<article class="camp-page pixel-map">'+
    '<header class="dojo-map-head"><img src="'+deskPhotos.pixel_hero+'" alt=""><div><p class="pixel-eyebrow">Plan de estudios</p><h1>Mapa de misiones</h1><p>De tu primer programa a operar un servicio en AWS. Cada etapa se abre cuando completas la anterior.</p></div></header>'+
    '<ol class="pixel-map-list">'+roadmapStages.map((lesson,i)=>{
      const n=i+1,status=stageStatus(n),active=n===current&&status==='Disponible';
      const missions=n>masteryLessons.length?chapterMissions(n):[];
      return '<li><a href="#/etapa/'+n+'" class="pixel-map-stage '+(active?'is-current ':'')+(status==='Bloqueada'?'is-locked':'')+'" '+(active?'aria-current="step"':'')+'>'+
        '<span class="pixel-map-number">0'+n+'</span><span class="pixel-map-copy"><span class="pixel-eyebrow">'+status+'</span><strong>'+esc(lesson.name)+'</strong><span>'+esc(lesson.outcome)+'</span></span><span class="pixel-map-action">'+(status==='Bloqueada'?'Vista previa':status==='Completada'?'Repasar':'Continuar')+'</span></a>'+
        (missions.length?'<details class="dojo-syllabus"><summary>'+missions.length+' misiones de esta etapa</summary><ol>'+missions.map(m=>'<li><a href="#/nube/'+m.id+'">'+esc(m.title)+'</a></li>').join('')+'</ol></details>':'')+'</li>';
    }).join('')+'</ol></article>');
}

function campusFocusControl(){
  return '<div class="camp-tools"><a href="#/estudio">← Guardar y salir</a><button id="camp-focus" aria-pressed="'+campusState().focus+'">'+(campusState().focus?'Salir de vista de lectura':'Vista de lectura')+'</button></div>';
}
function bindCampusFocus(){
  const btn=$('#camp-focus');if(!btn)return;
  const apply=()=>{document.documentElement.classList.toggle('camp-quiet',campusState().focus);btn.setAttribute('aria-pressed',String(campusState().focus));btn.textContent=campusState().focus?'Salir de vista de lectura':'Vista de lectura';};
  apply();btn.onclick=()=>{campusState().focus=!campusState().focus;campusState().focusAt=Date.now();save();apply();};
}
function campusTrace(c){
  return '<section class="camp-trace"><h3>Sigue el intercambio</h3><div class="camp-lanes">'+c.ends.map((e,i)=>'<div><small>'+esc(e)+'</small><code id="camp-lane-'+i+'"></code></div>').join('')+'</div><div id="camp-trace-text" aria-live="polite"></div><div class="camp-trace-controls"><button id="camp-prev">← Anterior</button><span id="camp-frame"></span><button id="camp-next">Siguiente →</button></div></section>';
}
function bindCampusTrace(c){
  let i=campusState().cases[router().id]?.frame||0;const draw=()=>{const f=c.frames[i];$('#camp-lane-0').textContent=f[0];$('#camp-lane-1').textContent=f[1];$('#camp-trace-text').textContent=f[2];$('#camp-frame').textContent=(i+1)+' / '+c.frames.length;$('#camp-prev').disabled=i===0;$('#camp-next').disabled=i===c.frames.length-1;};
  function move(to){i=to;const id=router().id;if(campusCaseIds.includes(id)&&router().page==='caso')campusWriteCase(id,{frame:i});draw();}
  $('#camp-prev').onclick=()=>move(Math.max(0,i-1));$('#camp-next').onclick=()=>move(Math.min(c.frames.length-1,i+1));draw();
}
function campusCaseView(id,options={}){
  if(!campusCaseIds.includes(id))return navigate('#/estudio');
  const c=campusCases[id];
  const r=campusState().cases[id]||campusNewCase(),review=options.review===true,repeat=Number.isInteger(options.repeat);
  const due=campusDueTime(r),reviewReady=review&&due>0&&due<=Date.now(),step=repeat?options.repeat:r.step;
  const q=reviewReady?c.reviews[r.reviews.length]:step>=1&&step<=3?c.qs[step-1]:null;
  const courseLink=id==='ficha'?'#/mision':id==='muestras'?'#/banco/udp':'#/banco/tcp';
  const linkTitle=id==='ficha'?'Crear mi primer producto':'Probarlo con Python';
  const source='<details class="camp-disclosure"><summary>Consultar las fuentes de este caso</summary>'+c.refs.map(k=>'<p>'+campusLink(k)+'</p>').join('')+'</details>';
  function next(){if(reviewReady||step===3)return campusCaseView(id,{done:true,focus:true});return campusCaseView(id,repeat?{repeat:step+1,focus:true}:{focus:true});}
  let body='';
  if(q){
    body='<section class="camp-paper camp-question"><p class="camp-over">'+(reviewReady?'Repaso de memoria · '+(r.reviews.length+1)+' de 2':'Comprobación '+step+' de 3')+'</p><h2 id="camp-current" tabindex="-1">'+esc(q[0])+'</h2><div class="camp-choices">'+q[1].map((a,i)=>'<button data-camp-answer="'+i+'">'+esc(a)+'</button>').join('')+'</div><div class="camp-feedback" role="status" id="camp-feedback"></div><button class="camp-primary" id="camp-continue" hidden>'+(reviewReady||step===3?'Cerrar el caso':'Siguiente pregunta')+' →</button><details class="camp-disclosure"><summary>Volver al ejemplo</summary><p>'+esc(c.analogy)+'</p>'+campusTrace(c)+'</details></section>';
  }else if(step===4||options.done){
    const target=campusCaseIds[campusCaseIds.indexOf(id)+1],when=campusDueTime(r);
    body='<section class="camp-paper"><p class="camp-over">Caso resuelto · 15 puntos</p><h2 id="camp-current" tabindex="-1">Llévalo al trabajo</h2><p>'+esc(c.use)+'</p><div class="camp-actions"><a class="camp-primary" href="'+courseLink+'">'+linkTitle+' →</a>'+(target?'<a href="#/caso/'+target+'">Siguiente caso →</a>':'')+'</div></section><section class="camp-paper"><h2>Tu próximo repaso</h2><p>'+(when?(when<=Date.now()?'Ya puedes intentar un caso nuevo de memoria.':'A partir del '+new Date(when).toLocaleDateString('es',{day:'numeric',month:'long'})+' encontrarás una situación nueva en Mi campus.'):'Has completado los dos repasos espaciados.')+'</p><div class="camp-actions">'+(when&&when<=Date.now()?'<a class="camp-primary" href="#/repaso/'+id+'">Hacer el repaso</a>':'')+'<button id="camp-repeat">Volver a practicar ahora</button></div></section>';
  }else{
    body='<section class="camp-paper"><h2 id="camp-current" tabindex="-1">'+esc(c.know)+'</h2><div class="camp-choices camp-level">'+['Empiezo de cero','Tengo una idea','Ya lo he usado'].map((s,i)=>'<button data-camp-level="'+i+'">'+s+'</button>').join('')+'</div><div id="camp-worked" hidden><h3>La idea</h3><p>'+esc(c.learn)+'</p><p>'+esc(c.analogy)+'</p>'+campusTrace(c)+'<p><strong>Cuándo lo usarías.</strong> '+esc(c.use)+'</p><button id="camp-predict" class="camp-primary">Probar mi criterio →</button></div></section>';
  }
  shellView('<article class="camp-page camp-reading">'+campusFocusControl()+campusHeader('Etapa '+c.stage+' · '+c.unit+' · '+c.minutes+' min',c.title,(!q&&step<4)?c.intro:'')+body+'<div class="camp-actions camp-related"><a href="#/video/'+c.film+'">Ver el corto explicado →</a><a href="#/etapa/'+c.stage+'">Programa de la etapa</a></div>'+source+'</article>');
  bindCampusFocus();
  if(options.focus)$('#camp-current').focus();
  if($('#camp-trace-text'))bindCampusTrace(c);
  if($('#camp-repeat'))$('#camp-repeat').onclick=()=>campusCaseView(id,{repeat:1,focus:true});
  function start(){if(!repeat&&!campusWriteCase(id,{step:1}))return;campusCaseView(id,repeat?{repeat:1,focus:true}:{focus:true});}
  $$('[data-camp-level]').forEach(b=>b.onclick=()=>{
    if(b.dataset.campLevel==='2')return start();
    if(!repeat&&!campusWriteCase(id,{started:true}))return;
    $('#camp-worked').hidden=false;$$('[data-camp-level]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    const h=$('#camp-worked h3');h.tabIndex=-1;h.focus();
  });
  if($('#camp-predict'))$('#camp-predict').onclick=start;
  if(r.started&&$('#camp-worked'))$('#camp-worked').hidden=false;
  if(!q)return;
  const feedback=$('#camp-feedback');
  if(localTutorPage())campusTutorStatus().then(status=>{
    if(!status?.disponible||!feedback.isConnected||reviewReady)return;
    const button=document.createElement('button');button.type='button';button.textContent='Pedir otra analogía a mi IA local';button.className='camp-ai';feedback.after(button);
    button.onclick=async()=>{button.disabled=true;feedback.textContent='Tu modelo está eligiendo otra forma de explicarlo…';try{const msg=await campusTutorAnswer({caso:id,pregunta:step});if(feedback.isConnected&&$('#camp-continue').hidden)feedback.textContent='IA local · '+msg;}catch{if(feedback.isConnected&&$('#camp-continue').hidden)feedback.textContent=q[4];}finally{button.disabled=false;}};
  });
  $('#camp-continue').onclick=next;
  $$('[data-camp-answer]').forEach(b=>b.onclick=()=>{
    const ok=Number(b.dataset.campAnswer)===q[2],feedback=$('#camp-feedback');
    feedback.textContent=(ok?'✓ ':'Prueba con otra idea. ')+(ok?q[3]:q[4]);feedback.classList.toggle('good',ok);
    if(!ok){b.setAttribute('aria-pressed','true');return;}
    if(reviewReady){if(!campusWriteCase(id,{reviews:[...r.reviews,Date.now()]}))return;}
    else if(!repeat&&!campusWriteCase(id,step===3?{step:4,done:Date.now()}:{step:step+1}))return;
    $$('[data-camp-answer]').forEach(x=>x.disabled=true);$('#camp-continue').hidden=false;$('#camp-continue').focus();
  });
}

const campusMediaIds=Object.keys(campusExternal);
const campusLength=id=>{const f=campusExternal[id];return f?.start!==undefined&&f?.end!==undefined?f.end-f.start:0;};
function campusTime(seconds){return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');}
function campusVideos(){
  shellView('<article class="camp-page new-videos">'+campusHeader('Videos de otros docentes','Videoteca','Elige un tema y mira una explicación. Después podrás aplicar la idea en una actividad del campus.')+
    '<p>Los videos se reproducen con YouTube. Usa el botón CC y los ajustes del reproductor para elegir subtítulos cuando estén disponibles.</p>'+
    '<div class="camp-filters" role="group" aria-label="Filtrar videos por tema">'+['Todos','Fundamentos','Python','Redes','APIs','Proyecto'].map(t=>'<button type="button" data-camp-topic="'+t+'">'+t+'</button>').join('')+'</div><div class="camp-video-grid" id="camp-videos"></div></article>');
  let topic='Todos';
  function draw(){
    $$('[data-camp-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.campTopic===topic)));
    $('#camp-videos').innerHTML=campusMediaIds.filter(id=>topic==='Todos'||campusExternal[id].topic===topic).map(id=>{
      const f=campusExternal[id],open=masteryUnlocked(f.stage);
      const label=open?(campusLength(id)?'Fragmento · '+campusTime(campusLength(id)):'Video completo'):'Vista previa · etapa '+f.stage;
      return '<a class="camp-video-card" href="#/video/'+id+'"><div class="camp-thumb"><img src="'+deskPhotos[f.photo]+'" alt=""><span>'+esc(label)+'</span><b aria-hidden="true">'+(open?'▶':'○')+'</b></div><div><small>'+esc(f.topic)+' · '+esc(f.language)+'</small><strong>'+esc(f.title)+'</strong><small>'+esc(f.author)+'</small></div></a>';
    }).join('');
  }
  $$('[data-camp-topic]').forEach(b=>b.onclick=()=>{topic=b.dataset.campTopic;draw();});draw();
}
let campusCleanPlayer=null;
function campusVideo(id){
  if(!Object.hasOwn(campusExternal,id))return navigate('#/videoteca');
  const f=campusExternal[id],fragment=campusLength(id);
  const original='https://www.youtube.com/watch?v='+f.youtube+(f.start?'&t='+f.start+'s':'');
  const params=new URLSearchParams({rel:'0',hl:'es',cc_load_policy:'1',cc_lang_pref:'es',autoplay:'1'});
  if(f.start!==undefined)params.set('start',String(f.start));
  if(f.end!==undefined)params.set('end',String(f.end));
  const embed='https://www.youtube-nocookie.com/embed/'+f.youtube+'?'+params.toString();
  shellView('<article class="camp-page camp-reading new-video"><a class="camp-back" href="#/videoteca">Videoteca</a>'+
    campusHeader(f.topic+' · '+f.language+(fragment?' · Fragmento '+campusTime(fragment):''),f.title,'Por '+f.author)+
    '<p><strong>Mientras lo ves.</strong> '+esc(f.look)+'</p><div class="new-youtube" id="camp-player"><button type="button" class="new-play" id="camp-play"><img src="'+deskPhotos[f.photo]+'" alt=""><span><b aria-hidden="true">▶</b> Reproducir en YouTube</span></button></div>'+
    '<p class="new-video-help">Para activar subtítulos, usa CC en el reproductor. Su disponibilidad y traducción dependen de YouTube y del autor.</p>'+
    '<p>Si el video no se reproduce aquí, puedes <a href="'+esc(original)+'" target="_blank" rel="noopener noreferrer">abrirlo en YouTube</a>.</p>'+
    '<div class="new-worked"><strong>Después del video</strong><p>'+esc(f.after)+'</p><a href="'+esc(f.href)+'">Ir a la actividad relacionada</a></div></article>');
  $('#camp-play').onclick=()=>{
    const player=$('#camp-player'),iframe=document.createElement('iframe');
    iframe.src=embed;iframe.title=f.title+' · '+f.author;
    iframe.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen','');
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    player.replaceChildren(iframe);
    iframe.focus();
    campusCleanPlayer=()=>{iframe.removeAttribute('src');};
  };
}
function campusBench(mode){
  const udp=mode==='udp',id=udp?'muestras':'turnos';
  shellView('<article class="camp-page camp-reading"><a class="camp-back" href="#/etapa/3">← Volver a la etapa de redes</a>'+campusHeader('Banco de redes · Python 3.9+','Dos programas en tu equipo','Cada terminal representa un programa distinto. Ambos hablan con 127.0.0.1, la dirección de tu propio equipo.')+
    '<nav class="camp-tabs" aria-label="Elegir práctica"><a href="#/banco/tcp" '+(!udp?'aria-current="page"':'')+'>TCP · Caja y cocina</a><a href="#/banco/udp" '+(udp?'aria-current="page"':'')+'>UDP · Sonda y panel</a></nav>'+
    '<section class="camp-paper"><h2>'+(udp?'Publicar y recibir una lectura':'Enviar una comanda y recibir el acuse')+'</h2><p>'+(udp?'Observarás una muestra tardía y otra que el emisor omite a propósito. Podrás cambiar el orden para comprobar en qué se basa la pantalla.':'El servidor prepara el puerto y acepta una conexión. El cliente envía un pedido en dos escrituras y lee la confirmación de la cocina.')+'</p><label class="camp-os">Sistema de tu equipo <select id="camp-os"><option value="python3">Linux o macOS</option><option value="py -3">Windows</option></select></label><ol class="camp-list"><li><strong>Prepara la carpeta</strong><p>Guarda el archivo en una carpeta nueva. Abre dos terminales en esa carpeta. En cada una podrás escribir un comando.</p><button id="camp-download">Descargar redes_lince.py</button></li><li><strong>Terminal 1 · '+(udp?'Abre el panel':'Abre la cocina')+'</strong><pre id="camp-cmd-1"></pre><p>Espera a que aparezca «'+(udp?'Panel listo':'Cocina lista')+'». Deja esta terminal abierta.</p></li><li><strong>Terminal 2 · '+(udp?'Inicia la sonda':'Envía el pedido desde la caja')+'</strong><pre id="camp-cmd-2"></pre><p>'+(udp?'Vuelve a la terminal 1. Deberías ver que el panel conserva la lectura 3 cuando llega la 2 y acaba mostrando 22 °C.':'Busca «Caja: RECIBIDO 42» y comprueba que la cocina anotó el pedido en la primera terminal.')+'</p></li><li><strong>Cambia una cosa y predice qué ocurrirá</strong><p>'+(udp?'En LECTURAS, intercambia las parejas (3, 21) y (2, 19). Vuelve a ejecutar ambos programas. ¿Se descarta ahora la muestra 2?':'Vuelve a ejecutar solo la caja cuando la cocina ya se haya cerrado. ¿En qué se diferencia ese resultado de una conexión que sí recibió respuesta?')+'</p></li></ol><details class="camp-disclosure"><summary>Si un comando falla</summary><p>Si el sistema no encuentra Python, instala Python 3 gratis desde python.org. Si el puerto está ocupado, añade <code>--puerto 8770</code> al final de ambos comandos. Para salir mientras esperas, pulsa Ctrl+C.</p></details></section><div class="camp-actions"><a href="#/caso/'+id+'">Volver al caso guiado →</a><a href="#/prueba/3">Prueba de la etapa de redes →</a></div></article>');
  function commands(){const prefix=$('#camp-os').value+' redes_lince.py ';$('#camp-cmd-1').textContent=prefix+(udp?'panel':'cocina');$('#camp-cmd-2').textContent=prefix+(udp?'sonda':'caja');}
  $('#camp-os').onchange=commands;commands();
  $('#camp-download').onclick=()=>academyDownload('redes_lince.py',campusPython,'text/x-python;charset=utf-8');
}
function campusMethod(){
  shellView('<article class="camp-page camp-reading"><a class="camp-back" href="#/estudio">← Mi campus</a>'+campusHeader('El método de estudio','Cómo se estudia en Lince')+
    '<section class="camp-paper"><h2>Si dispones de cuatro minutos</h2><ol class="camp-list"><li><strong>Elige una duda que puedas poner a prueba.</strong><p>En el primer reto decides cuántos cuadernos quedan después de recibir y vender unidades. Si ya conoces el concepto, puedes ir directo a las preguntas.</p></li><li><strong>Mira un intercambio y después predice otro.</strong><p>Avanza el diagrama a tu ritmo. Cierra el ejemplo e intenta responder sin mirarlo. Si te equivocas, la pista te propone otra situación para razonar.</p></li><li><strong>Deja una marca para volver.</strong><p>Puedes salir después de una pregunta. Mi campus guarda tu actividad en este navegador. La vista de lectura aparta el menú y la búsqueda mientras haces un caso.</p></li><li><strong>Prueba a recordarlo en otro momento.</strong><p>Después de completar el caso, aparece un ejemplo nuevo al cabo de un día. El segundo repaso llega siete días después de resolver el primero. Puedes volver aunque hayan pasado semanas y conservas los puntos que ganaste.</p></li></ol></section>'+
    '<section class="camp-paper"><h2>Fuentes del método</h2>'+['ies','w3c','steps','cast'].map(k=>'<p>'+esc(campusSources[k][2])+' '+campusLink(k)+'</p>').join('')+'</section><section class="camp-paper"><h2>Referencias técnicas</h2>'+['python','tcp','udp','mdn','http'].map(k=>'<p>'+esc(campusSources[k][2])+' '+campusLink(k)+'</p>').join('')+'</section><section class="camp-paper"><h2>Videos y autores</h2><p>Los videos de la videoteca pertenecen a sus respectivos docentes y se reproducen desde YouTube. Cada ficha indica su autor y enlaza al video original.</p></section></article>');
}
function campusExtras(r){
  let url='',text='';
  if(r.page==='taller'&&['direccion','socket','flujo','datagrama'].includes(r.id)){
    url='#/caso/'+({flujo:'flujo',datagrama:'muestras'}[r.id]||'turnos');text='Ver cuándo lo usarías · Caso de redes';
  }else if(r.page==='salas'&&r.id==='redes'){url='#/banco/tcp';text='Banco de redes · Ejecuta un cliente y un servidor en tu equipo';}
  else if(r.page==='ruta'&&r.id==='redes'){url='#/etapa/3';text='Practicar con la caja, la cocina y el panel de temperatura';}
  if(url){const section=document.createElement('a');section.className='camp-context';section.href=url;section.textContent=text+' →';const target=document.querySelector('#page h1');const anchor=target?.closest('header')||target;if(anchor)anchor.after(section);}
}

const savedData=data.progress;
let pendingPart=null;

const empty=()=>({v:2,focus:emptyFocus(),academy:emptyAcademy(),complete:{},answers:{},notes:{},status:{},due:{},last:'a1',theme:'dark',history:[],practice:{},drafts:{},stagePages:{},updated:Date.now()});
function migrate(o){
  const base=empty();
  return {
    ...base,
    ...o,
    v:2,
    theme:(o&&o.theme)?o.theme:'dark',
    complete:{...(o?.complete||{})},
    answers:{...(o?.answers||{})},
    practice:{...(o?.practice||{})},
    notes:{...(o?.notes||{})},
    status:{...(o?.status||{})},
    drafts:{...(o?.drafts||{})},
    due:{...(o?.due||{})},
    focus:normalizeFocus(o?.focus),
    academy:normalizeAcademy(o?.academy)
  };
}
function load(){
  try{
    const current=localStorage.getItem(NEWKEY);
    localStorage.removeItem(STORAGE);
    localStorage.removeItem(PREVIOUS_KEY);
    if(current)return migrate(JSON.parse(current));
  }catch(e){}
  return migrate(savedData);
}

let state=load(), stageFilter='Todos', practiceFilter='Todas', query='', lessonPart=jrSavedPhase(router().id);
let boardStep=0, boardShowAll=false, jrLastLesson=null;
let binaryWidth=4, binaryBits=[1,1,0,1];
let logicA=1, logicB=0;
let simStep=0, simLang='c';
let chmodBits=[1,1,1, 1,0,1, 1,0,1]; // 755
let cidrPrefix=24;
let pktLayer=3;
let sqlMode='ge18';
let cloudModel='iaas';
let extraExercise=null;
let term=['Aula Clara · Simulación local segura (no modifica tu equipo).','Escribe help para ver los comandos disponibles.'];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], shell=$('#app');

function save(){
  state.updated=Date.now();
  try{if(jrTestCount()===JR.tests.length)state.academy.junior.projectMilestone=true;
    localStorage.setItem(NEWKEY,JSON.stringify(state));
    const counter=document.querySelector('#lx-wallet-score');
    if(counter){const before=Number(counter.textContent),points=deskScore().total;counter.textContent=points;
      if(points>before && !deskRoot)notify('+'+(points-before)+' puntos de práctica');}
    return true;}
  catch(e){notify('El navegador no pudo guardar el progreso. Usa Exportar JSON en Preferencias.');return false;}
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function inline(s){
  return esc(s)
    .replace(/&lt;strong&gt;/g,'<strong>').replace(/&lt;\/strong&gt;/g,'</strong>')
    .replace(/&lt;em&gt;/g,'<em>').replace(/&lt;\/em&gt;/g,'</em>')
    .replace(/&lt;code&gt;/g,'<code>').replace(/&lt;\/code&gt;/g,'</code>');
}
const icon=(name)=>{
  const common={
    home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    route:'<path d="M4 6h16M4 12h16M4 18h11"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5.5"/>',
    notebook:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    terminal:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3M12 15h5"/>',
    book:'<path d="M12 20c-3-2-6-2-10-2V4c4 0 7 0 10 2 3-2 6-2 10-2v14c-4 0-7 0-10 2ZM12 6v14"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    download:'<path d="M12 3v12m-4-4 4 4 4-4M5 18v3h14v-3"/>'
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${common[name]||common.book}</svg>`;
};

function pct(){return Math.round(Object.keys(state.complete).filter(id=>byId[id]).length/lessons.length*100);}
function countDone(){return Object.keys(state.complete).filter(id=>byId[id]).length;}
function nextId(){return lessons.find(l=>!state.complete[l.id])?.id||state.last||'a1';}
function lessonUrl(id){return `#/leccion/${id}`;}
function router(){const h=location.hash||'#/inicio';const route=h.replace(/^#\//,'').split('/');return {page:route[0]||'inicio',id:route[1]};}
function navigate(url){
  if(location.hash!==url){location.hash=url;return;}
  if(pendingPart!==null){lessonPart=pendingPart;pendingPart=null;}
  window.scrollTo({top:0});render();
}
function notify(msg){
  let t=$('#toast');
  if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.append(t);}
  t.textContent=msg;t.hidden=false;clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.hidden=true,3400);
}
let navMoreOpen=false;
const navDescriptions={
  estudio:'Retoma tu clase y prueba un experimento.',ruta:'Elige un tema y sigue sus clases.',
  enfoque:'Empieza con una sola idea y compruébala.',
  salas:'Practica un caso después de estudiarlo.',
  diccionario:'Busca una palabra que no entiendas.',
  inicio:'Retoma una sesión corta.',
  practica:'Vuelve a lo que quieres recordar.',
  'mi-api':'Construye y prueba tu catálogo.',
  atlas:'Observa conceptos con diagramas.',
  tarjetas:'Recuerda términos con preguntas breves.',
  biblioteca:'Encuentra libros y lecturas para profundizar.',
  cuaderno:'Consulta tus notas guardadas.',
  proyectos:'Desarrolla y registra tus ideas.',
  laboratorio:'Prueba comandos en una terminal simulada.',
  fuentes:'Consulta de dónde viene el contenido.',
  ajustes:'Cambia el tema o guarda tu progreso.'
};
function sideLink(id,label,ico,href,badge=''){
  const part=router().page;
  const selected=part===id||({etapa:'ruta',nube:'ruta',apunte:'ruta',caso:'ruta',repaso:'ruta',video:'videoteca',banco:'salas',sala:'salas',experimentos:'salas'}[part]===id);
  return `<a ${selected?'aria-current="page"':''} class="nav-link ${selected?'active':''}" href="${href}"><span class="nav-link-main">${icon(ico)}<span class="nav-link-copy"><span>${label}</span><small>${esc(navDescriptions[id]||'')}</small></span></span>${badge?`<span class="nav-badge">${badge}</span>`:''}</a>`;
}

function shellView(body,opts={}){
  document.documentElement.classList.remove('camp-quiet');
  if(campusCleanPlayer){campusCleanPlayer();campusCleanPlayer=null;}
  if(deskRoot){deskRoot.unmount();deskRoot=null;}
  if(deskFigureRoot){deskFigureRoot.unmount();deskFigureRoot=null;}
  const r=router();
  const dueCount=dueList().length, mapProgress=jrTotals();
  const titles={etapa:'Plan de estudios',caso:'Seminario',repaso:'Repaso de memoria',banco:'Banco de redes',experimentos:'Experimentos',video:'Corto de estudio',videoteca:'Videoteca',metodo:'Método de estudio',estudio:'Mi campus',logros:'Mi colección',simular:'Simuladores',mision:'Mi primer producto',desafio:'Desafío del tema',taller:'Clase aplicada','mi-api':'Proyecto de catálogo',apis:'Curso visual de APIs',salas:'Salas prácticas',sala:'Entorno de práctica',atlas:'Atlas visual',diccionario:'Diccionario de conceptos',tarjetas:'Mis tarjetas de repaso',biblioteca:'Biblioteca comentada',proyectos:'Proyectos de aplicación',enfoque:'Una idea · a tu ritmo',inicio:'Tu siguiente pequeño paso',ruta:'Mapa de estudio',leccion:'Clase paso a paso',practica:'Taller de ejercicios',cuaderno:'Mi cuaderno',laboratorio:'Laboratorio Linux',fuentes:'Biblioteca',ajustes:'Preferencias'};
  shell.innerHTML=`<div class="shell ${opts.focus?'is-focused':''}">
    <aside class="sidebar" id="sidebar" aria-label="Menú de estudio"><button type="button" id="jr-close-menu" class="btn outline mobile-menu">Cerrar menú</button>
      <a class="brand" href="#/estudio">
        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqCxkAByvCN9THAACAAElEQVR42uy9d5gkV3X3//nequ6e7p4cd3Znc87aXUm7klYJISEkchA5mZxMMGCSwWBMcsBgGzBgMJhkDDbYRIGEUM5plVebc5rdnTzdXff8/qiq7p7Zxe/7e19JO36t+zwz091TVV117z35e84RU3xk57ZgkUAGGOUdA6f6lp4c/xcjt7AFJKiAjXr8UJnK4Oipvq3fO8JT8aW5ua0AzjmXcbJx88bI1mMnPTYIHQRWkFzTSGQHGhe1MfTI0VM2YU+O/7sREIDRaIE1hJ35w8MDJyeOwtw2cMK85SzyFYUuGt36xK97cComKWxvwMyCIBOcKacL5NxYprVwNNtZsHL/6KRjc2Ag556ecRozdFSNeaLjU5frPDlOPooLWhHWgnghsM0iP1g6OgxR7Zjc3DaC5gYp42bL8XRJXebZJSmqHBt7wu/ZnYqJ8gRkcmEF7DbAgK8q4LPIlhXnt6m4sL167Nijx3FBUDbYA7xHRleYOxV3/eT4vxmF+a14I2PonRhdvX2Fvb4cwXj8/4YF7QSz2wgyWhg2uI9LfBtoM7MbXcaVKqUnnjjgFEkQf3SU8pFRsu35iMjfK6cjwDuBF+HkkG1p6CmOuIYclYExMu0NAEec9DrEYsHV2Y68Lx95Uor8dxiFBa2MPPcY2YfzrwReA3x6aKB8aHTrMfJziuR6mpD59kzoXi2nz0ucLePTVom+Iak0suUofrBySu79lBBIOsr9o2Q68xSzeqQc2SaJZwi9ENMGM3a70HZkO/LmiQgVloEO4N0Yj8rpgaA1R+XoqeEsT47/vZGf04gLM2Qfym+Q9EU5/c77yj8hWbY1j/kMTna20BeQ3gyMAG+2iB+5UDby6Km1N08pgQCU+8ewlhxhmNtuPtoGuhhYiXgqkhCbnIISEkhjwEuB04BfyenYk1Jkao9cVxGwTuBvkZYBnwhc+DAGiDyBfy3orwWnI46A3ha48D8jyow8euxU3/6pJxCIiSRoyWIVe5RAQ8BGoB1xPmg6xm3AEGIQOA84FzFqkf0225G3cv+TUmQqjsLcVhaePZ3+3UNvxng96H7EXwBDQp0SHwe9H+gilhwfsyj6ZzNvo1uOn+rbB6YIgQCUj46R6WwA8/dIKgAbkDLAaYglwC1y7iDGHOBCYJ6k63Buz5NSZGqOXFeB/t2DyzH+AuhC+pdMJfsj76JpiM8hvUZSVsgkfc2MT0muPLLl2Km+9eo4JQRSmNNK2JJTtiPv8i5vmpWlcmSccv8Ymc6Cx7hX4kyk+QiTtFhoqZn9DlQGnktsjxjGLzPtDf5JKTK1RmF+K74USWHwXqTLEePAFyIXHZD0d8AVyaEBcDPYOyQdrbc5CvNaybQ2uLA1p2xb3sr/U9y8KJ4YBW591KGnuChoKi5tpzCzHat45HTY0F9iHJYB4BEXg/4aswHEQYtj688ysUbSKXmMJ8fvH3IOlwtWAVcgHFK/SYeE/gp4PoYRgyOOAp+Wc3uicpmgt4WmJe0UFrQVFbgLFAZPk3MNcqdmjU9NoLAlg8tlPDCKeKXQG/GUlLGdClzZzDDYLjQLOAOwhAgWA21Au6BL0ChxKMjqatfU8KRHa4qM/IJWwjDAzN6G9Izk4/2CXsSLMIKESTrDvgP2BTMiFziCDHmMp8npE6AlGP/qMsFhP16hcnz8CX+WU0IgleOlOA7SkR/FuA2xDvgwaJmZbfU+OhC4wBMHBy9FtCEBJsRisFaQQwhosEg/VqCRJ22RqTFyHQ2Y+W7QR0EzEAYUgeVAJnnvgD0Y75XcriiKJBeslPTnoA9JbBV6r3PsGj8wyPiB4VPyLKc8DpLtyI8DNwC9wCuBpznnKsD9VvG75Vwn4ty60xxSkEwyQCviRqHNpewYDJ3KJ3pyqDUgU2zA0NMFbwQCJCPG/QWQOHgNB/bNSqX0dedc3jn3OtAXBBcAV2P2Nond5YGI0pFTQxwwBbxYdURyCzBX0jmgC5E6cO4WwT7gOYimSacqEdM54NDwcP+v8oUWKv1PvBh+ctRGYXoLvuLlAveHSBsS4qgfIrYf+0EfckFwVHIfEfqwRA9wDcab5dwOX/KM7Tm17t5TY6RPvgkfARwG+yBwM5DHeJPga4aVgGuIJ7Y22ar+Aji7UGzrcG5KPM7/6KFABNlgmqSz6j+u+zEMgV0H1i/0FeCdiCLwIMYfIW2dfl47IzuOnerHmRoEMrjlOOYN0BbgQ8BeIEA8R9LfAo8QB5JSirDqH8kjzRNaILlTBOB/cgCQB8kBWgbMBfxJjhIwLrhX6C+BFyMywBGMDysT3GVRhUe+tvlUPw0wBVSsdJSPjpFta8CPR9sVOiHORzhgDmIakCdWp2rKVfzHks9vV+DuLA2OwqnBtf2PH9nuIkFDCMaLgKfXBDwTfbRiDKkXsSH5jwGfs8j/A97s9+UGnYoxJSRIOoa3HMU1hBh8DfgVsRQxYvduM1CnWk2Y8wzotKEHD5Prbfr/96VPjsdsBIUMUSXKSJwuMTlwUS/9C8DyhAEGGNfi7e/kFA1vmVrJcFOKQADKw2PI6TjwVxj7hZxSQ+/ksaL000X5hW0FF0wZofg/bjg5JLUbLEp5WLI4Rr39SFVuCOgHPoNzB6Ny9P/vC5+IZzrVNzB5lPaOYFFEpVK5AfgWycRKSmOvdcPiiTczoM9Jbe7JqPqpGbk41VxoGtBtpEzthPXQpNc/wPxv8Z6xKVhvYMoRCMDIo8cIw9BjfA3YnNynTg4pseSXtQMdAnhSy3riR4aEQtQLNMXMS5jZZOmRDgHbDb5ozpUrbmqiIKYkgQCYGTOWdW8GfkBtgieptvGKJG+KYN0mppDr4X/QSAkEmw7kYqUqFv7/xVnfHx8b24Q3xh+ZmiiIKUsgI5uPsuehQxj8K7DHMNVYUfJqInPKGXSBnvRinYIRZLPICcR0TmRRJzPY92J8ryHXwKnOGvyvxpQlEADzHov8g4ZdzeRJPtHkCzF16AQH15PjiRhhPkMmlwejq+7jyapVytEEdi0WPWgnDZVMnTGlCaQ0NowLXAX4CUYig5P5Td/UTHdJtCsICLNPlj15okcQhIwdP+aI0dYTR30cPf49BvpPXFBmfGqL+ylNIJVdpViNMm4GtmCmRLet40QT5MXS8th4mGnLn+pb/x835BwKgsY449N+72FJkHen4EYBIzunNrp0ShMIgEUGkR0Q3EsNjzWZMNIVWRUEQY9zLsYGPzmeuBH7SvoQc4kNRDiZshvHPh62yO+P4UVTe0x5Ahk7NozLBhHwAL+PNcXL4CXNAZ0uOTTwpCvriRqZrnxMHzFAsScG605Gl9T0LKEHXCE7Ho2WT/Wt/y/HlCeQyEpYZBhsA8qcOPPUfVaQuDTyZRWmN5/qW/8fMzItOXwlygAXEzt8ITXIE2hQlbOJCLHdysbY0NRWr+C/AYHQT2qFjxLnpsfjBMehSAyWiwIXLDhVOcz/E0difywCzqJKFFV7w2ofxe4rYAzsv8Pum/q32LSwjfE4z+MMRANQz40SY70KCTUz5pvx3CAIaZjzpBR5vEd+fgtBLovg2Yi+qrCYACoV3mI3IyIE1geqqKmn/f/8i5+gMeUJxJzIm+8ELkpJYVmXyNZMjIQpVT1bDnhupVzuDLJP2iGP9wiCAD9e6kV6PsiRYrDqRLyTsbzTE8onwXXONwv7NPW339S+w6a+JixmSecBK7yZz2UyvH1jB+fOTKrmqypBUnblgTWSnisnCgunPpf67zoKC9twLgB4IbBS1QSpWvJnZMbyDs+7z2mitZjHzHvEfGQXGEbrso5T/Rj/5ZjSBKJiloxcBvQCRAHBjBl9dua6s+yNa4xpjch7lIJ+4pMwRA7prRjz3JO2yOM2JBFFlfkGbzAskxS6UhUQZFhTDt54uufstaexeNEi85hhljXjuU7kbGoH0qc2gRgQmV9EXKvXPGYrFs5Xz5y1WtnrePUKT1ifW1h76Q1bZcY7zfts8Ukp8piP4sJ28JaV9HaJpdSkh1WFudAVy9GF85y19q1gzbLVslglMDPOMs/SqR4KmbIE0rKslSie5EsRMwTmkNYtnE+xrY8g18RLV3guXQje0qJZUJeGaxKvlPQc50Rh8ZNE8liNhlnNuEyAnJ6L9Jq6AgGQ/Iq8cfoM402nQzHfoFzbHNYsnE8uzGKxlO8x6akR0Lqs81Q/0u8dU5NAMmBRQIg1m3GZGc4MmooF1ixZLFfoVrZluloaIt61IWJJF0TVynKG4mGgFqSPGrbSSTQseDJR5P925JqyBIUMPooWIL3PoLkuMGgA3mBaI3r3elNnQ0QUtsk19mnp3Fnq7GxTnRv48kygZgP4wql+spOPqUkg5SrscxXYaZh57z0ze3q0cPZcyLVZtnuVlT3MaTH90QZTW154pLoMNiE8sqXAX5i3mWGQJegunOqn+289wulN4K1H6C+ANYBPhHcV/tOQgbeuN9b3GVElkhpnQ7aNGd09zJ0xw7wldGS2yhurvAf+8VQ/2cnHlCSQpsXt+Ng9dYGhttSRu2z+POtoLmLeE3SsJMjkMLAL5njesMaTiZ9mklYrQ7pE0l8Y1p5/Esj4fzyKC9sw7wuIjwHPYsJc1zJ1nr/E6wVL4vcuCMj1rIEgR2NDhkUzZ1CHwWoDnhJ5oymamirwlCQQEA5rJC5DKSSCMGDt0iVkMyHmywTNc3HFXoQpkOeVqz3PWWx4b4oh8FXPVgp5eL6kjxo0FhdPbdfiVBzFRW0gss7pHYJX1bIMYukhSR50zkzjrWd4ywVm3nuUbSHTvQrkCIOQJXPm4pxL/Y7COD8TuEZFU3MrTr27mk4qrBchVkixdyTf0GAr5s+HpFqcK3ST6T6NuGYD5EPPO86MOGsGRL4q8qn764hrxX4UrFhc8iSR/O+O4sI28GQl/RHwQSCnScnPkcGCduN9Z3umNcbEIzPCtoWETX0QV89k8dw5amhoSF3BZrDcm803o4bimkJj6hHISNX+WEfSJMfM6GlvZ+6MXsz7pHB+RrkZ58qFBcyMKEK9TaYPnhuxqEN4O2n8IwO8DfQhzPLFJz1b/8tRWNhO5AkI9Cbgg6CiJbUYYvSIzJB1Fszef1bE8i4jsqTejwstN2MjyjRigDfPzO4eWpuaa6UxzTowOw2I679PsTHlCKSxux1KkTDOJCkk6r1nzozpdLa21ZRe84Tty3DN87EoAozIw/Iu48PnVuhpjL0pyagWLZPICt4p9BFMjcVFT0qS3zeKC9uQtzCIieNPDYomfCLiJWJzopAx3nFmxPlzUs3WzLyhwjQyPeuAGEtqZnS0NjOtoz05TiCFoDWuuZFC29TDzk05AgEgdK3Ayqr1YNiiWX0q5DJQ96EyzWRnXogpxlwpxjpo4yzTu9dHFDMJkVjVSZ86GHPAuyQ+gVlzcdGTkmTySGyOjEL3Fkl/LmhNCvjVwk0SoYNXrfK8YEkV2Z44fI3c9LNxjb2Y+SpcrinfwMyebrM68INhy/3xwYLLTj0da+oRiIRBl0FvmpYWBE4LZ80icK5WttrAzJObeR6ZtgVxw4nkaQx49hLP69d4wtopNdhvPDIGb5bjExLtjUs6aOhrPNVPPyVG46J2ZGqQ3DuAPyOOdZwQ9DbguUsSD2LaMypGmsjlu2mYfbGUMK8USZrJZJg5bVqagZgu8WyDDqZg0b+pRSDZdDNrVlwIzszAGrI55s7ohRpUlPhIT1DoobDkCsJcQxUiZwahQ69d43nR0jqwjxlmVr2GIAS9GfRVjAVhYwPF+S2nehZO3cgFNC7uwFArTh8H/jTpy5JWgavC3ryJjTNjx0hjLi0dAHG3PCk//3LCtvlmdWArSQTO0dfTRVwBM46HIHUiTZeYajtyit1OqcpYZhNXcwczFQt5eto7VC+WIQU2iIY5l5Cbc0lCTlUasULG9I71Xk+Z7ZN8hOTElEhipcsRd839R8xWh7ks/xPtkty8ZprmtoLZdIm/Ie7ZkSfJdkpSak2KczuWd3k+eE6FacVqSo6JuFRT2LWawuIXIBcSOyGNWlVMo6e9jTAIsFoeVZ60isAUa18xpQgk096AQiExUxCkGVHNjUVam5omciNiFavSvxkrDdGw+GW4thWYtwm4986C8cGNntN6YiO+Dq9VX5zfgHOBb0eRf57Hwv9J2K38/Fae9+YX4L2djvRN4OWo2i4NqFXKiAz6muHDGyMWtceMRgmAwRvmmmbSuOKVICgf30aMblciveMLtbe0KpvJ1GlUlhU2HQmmWDxkSt1NprmByv4KoBlJfBDDrKWxSGM+W1ftJ2lS5LJYeYChGz7C4D1fJ2ibj8u1VKlAZkRmzGsz/mSjZ2YzVUmiujRpUqsfVgBfDZze76TmxiWd5Nb8v11jq3FRG4HD/efXfvxcie8gnlrrv1JjIjHDEc05eO9ZEetnWJL/rFSQo0yBTPcqG9p6Jf3XfEh++JAIchNKu5t5WhobyeWyqqtF7szoI3DkOhtO9ZRMGFOKQIKMI2xzGUFHtW6+GU3FomUzGajOs5JK4pDpOR3XcyZDm69k5OH/QNGwEmlfnf7IYG2v570bPE05YTaJOKhaixGiDfgw4m/B5uRKzeQXtJ7qqXnMR3Z2B42L20GuEefehfRlpIWQ6ERUDetqydfQmV6/JuKyBV5VvUs16eL8GCNbfsnI5p+R7VpNpmfthFSdNKhbyOXIZrIwUWPuHNx6AOWmlo41pQgkSbXJUl+dz1BjQ4PCIDxJzR8D8xQWPYem5S+yIJDJKnV1k9PrGt7gsoWeN6yJCNwJJfiFIUuLDEgZ4OXAdyyyjZ6I/5eCioWFrWSLDuTmIb6I9AmgizrimDjJ8T+etxT+YA0KXCqisQQ1HVvxFhHIU1z0HBqXXhFPrZ24arlMhkwQ1LpZxOTYUuxtC11maqVJTykCSThSxuIORNVyJrlslskNOi3hcWYGQcEaV7+W4rIXg0KzKv9LD06S1R28erXnWQs9dabKicMsbskunY34dhhmX2/ecv8vxEuKC9uxsonIXwj2HeDlSFlSS1q16sapvRZ5tGGG6Z3rvQqZSSXhkr+xDzigsOAZalr9OsgUawj4SUSSyQSEYTBp+lUECzS1duQUIxBIvUqu+g7IZLIoruNTt3CJ0Zcmr2Uaya94rWUXPA8IaquomirggWIO3r3Bs3YaRL76HakyXeuLFDM/b8YsGX8t6eNAR3FxOw2z/nsSSnFRO8iyQTZ4DXFzovVAtZJCXNp1IkbHmzGr2fjjszzTCp5oUjTELHXGQ3bWRRRXvwWXm1SeN836TGY4cM7CILDq98b/b7CIYKqVa5pSBJJ0KIrfnFSfOsk5yW9JKMipccVrKCy+Arlskp5eOy7JxWVGs/G+syOmNWLe0g5WJ7ls/LUW58Pr3UjfAK0IGwOKC9r47zIy89tpWtKBc+pwzv054m8QM4h5xsl2pEiyoBqz6F1nGat7PN5SX0Z1QRLvryM3+xIaT3sTLtsEcSu2upn8PV+hCa8zBApcfmpF06cUgcT5gHiqHT7ixahUKjFcoS7nAKr+E/zoIY3uvJbxvTdRGdqt/IJnkl/0gtjLVedsT68ZGZwx3Xjb6UZDSDV2Uv0b+yTTTZIaoQ54Jmbfskq00QIXwzGm+CguaKchI8yYA3zZ4J2xOnNS4qjGkNL5fckKz+ULfBWyU7XK01fOkZ93KY3LXoQf69f4gTsoH7wNKw8zuY9nGscyM1WxWLUVrQnwKTSmlMsgwexUkMapOQFVqVSSGMgkAy7Fu4UNlI9v18gj/44vDdLQ1IYLC5DAHGqivLYgBjx/mef+w47v3y+cpZZKvSyxdNUs+R0hTsP4hoMPG+6HxUXt0fAj/ad66k46CgvbGB0dp1Bs2Ah82uLKh5PLtaavE8srySk3OHem8frTPKGqDvZq/DvFW4Gj0v8Iwzd/jPLYMXOFbvKLr1DYvmzCl9QFVCzynoqf1LDTGJe3yE+xdghTi0Biy7mC02hdeT5Gx0vylu5RSJfIEmbvMkWal11BQ/dyhu//JuX9tyaqgJvghpx4NjSEXm9eB5sOBnbfQRTUhw4n31vtc4+Yb2Z/D3SBfbm4qL0y1YikuKgNfJl8IfdcxF8Dc+CEbjWa9EYJmkQzmo13ro/oLFg9KjphLarZ3ZUypSMP4xxkp62jsPKNhG2LJ61T3XdIjJcrlMuVyZM8DL6Cf1KC/P7hwczKchxTEsmTxODoCOVKRC6TqWHY64ClqbjOdp9GpnUuo5t/yNgjPyQaGyDWjKzm2IeqkPAGM1uMPzzT6z2/kQ2OxxErpDqRUyPVOvS8R7SD/ZlQFvEPjYvbx4EAs8DiJAnnVGXIBkQS3oxyZbQUVboamHb3YXb/b3Q+buxrIKhUqDQ2BeZcKCwQFiAFcfIlZp4IzCMiSZHMZC77IsQngRnEdfZOrGw8WW4KsgG8ca1nzTQSTdMmHF+HiIu1rEyehnmXW2HJS3D5zqrzxJjcUVJI0uh42cZLperVkn8PeFNFlalVB2hKEUg0ViE3qzGK+kv7oTpzNjA4xOh4iaZCQeY8SpC8Ve9IWqTXRyjTRGHpq3DN8xi+5yv4wZ1xRUxqe75+0cyMi+YYL1sh/cMd8UfpL1XXz+rpo2r6gFqAj2M8HRgEcoisUCgRIrnkAhFmJUMlxECYzx0Ph+zosfkd+xrhkMEBsIOC40gVoAXoBHoQvRg9FWgRtEu0YMoRE2aOWO80OUoWV78vGYyaFAJnCbXy+43xeltZcVITXDLP89wl9VnLUM8eqoqYeZRtprj81TTMe4YIsrVzrFY/IyGMKtZkaHiYUqlMjSwF4nhhbosffuToqd6GE8aUIpDKQInM8TISe1PvuSQGh4YZGh6ip63ZSuVI+/uPMau7nXpVq1ZIPJYWDX0XEBZ7GbrzC5QP3UOqbtVxzJQQFMjzqlVw027H3ftFMBFcV49HSsnLzExCnhhod5ElXFa/D7Jd/3lN3zOgglkJGEYaJI7mN2EUgQaMjMU84Pf62Wofpe7pWiDcSLqfVpEJaTvtEzm1N5jdYrxpbUQxY3hLwyI28YsVz2JQ6FFx9RvJzbwwXodJtp7V3dfuQ0fobG2lmJUdG+inVCpNnqq9pYMjRIOlJ3bT/S/GlPJiVcbG4xfSLqCcBieGx8c4PjwKiH/+2c+54Z67CNzvj7jGFmdE2LaYpg0fIjv9LIzfL7ojoKdovGmt0ZSrZUtbArAziydqZrPRkjO8meLaEDWEvSQf1y0gIubYnvj9xB8pqh4TE2mAVEB0I+YjFgG9iCZEmBRZm3jd5EfVa+LB0utGCeFaSjCRoShCDSGa3QINQQ3TlgwzwzIOXrM6Yklnvd1R62aQEodkBE0zaDzjj8jNfAoTnL8nYRDOwS333sc//+JKzGU4OjSiik3QLcuCHXgoH59a/dKnFIEQu1wB2w4MQ8x9RsslDg8Mcs1dm/S3P/ghve1tTLY367t5Vj+xiKBxBo1nvJds73rwvi4CP9GnGJlxwRzP5Qu8fCplavsfD7x6ZWTffHZkf3yWt6fMNTqKcQajj280TXWM92Ud5/Umq1jcOaZOGij5inRL2aQf0mPSUKclUPMo+bF60OUkCWWIyFAhi9b2envr6ZF95bLIPrKxQi5M5WINshYZbJzl7TmLvE3CqtUZ3GbgccVea1z3R2SnbbCUmZzgAJwwRE97K3/3re/wm5tv49DAEL4us0fYCLADsylXuGFKqViMQaID7REcNNEG8qVSmZvvvofrbruLkaER+qZNqzU7qNcfqDcUkiJZPiIo9NC09u0MlgYoH34gCWTVvjbVDHKB8ZpVxk27xY7jEKiaBUTFY3uGA71+esTyrohXRsaWo/DrLXD1joDN/VLJqhxHdU4BWzstUmdTwO4B2DcIx0bBPNTQM4Ym7q7UZWeyVByIYga6G4y+JpPD7NZ9jlKcn4QlEXDvY5NrZgs6b5bnaQuMFV2e5oxoCOEHDwR2fDyVBbHSaAbteeO1p0U0N5CkBdS59JQY6+ZRrpXi6rco272uLq/89y1ozePV29NLySI+8ZWv0tXRjkVVE16gI8AeQWxFTaExtQgE0k11GGk72GLMsLLnWz/5GYePHmPxwjm0NjVOxAOdcA2P4ZALEu3DEzbNonHdOxm8+c+IBnelW1n1dmhksKDD89IV0mdvdLFEqlv//cMwWsacTLnQs6ILlneil68wrt3p7EePBNx1QCpVIDkbb9Ccd3zqKUYos239XrfsEb/cLO49GOtHVWXcUix+7HGFWNXpa8GetsBr4yzPog7UljH+4TZ0/a7EyeSqCWA2vw2evTjS0xd4ZrVAqJT3G+VI7B4UkUEgxXnhibr4zAWRndHriXydYJ08v2EDxRWvItd7VmrMxNRoHvOVNK5+4oLGiGy1t7fYXZsfJrMlxCX2jQkZ7JLZ4ZPgGk/5mHIEEo1HZGc2jVYOjT4MelqSrcah40fxMmvM58mGIZg/CYgh3s2VgR2U9t6EecMVOgmbegmK0wnbF1JY8Robuu2v8JURUvGTMOvkfOM5iz2/fFTcuR9CR9U0Hx73Vqp4xWiIeGMBdBbNnr/Mc9E848qtjm/d63jwcKxmuQBdv0f8YkvFXrbMa0U3rOoxe+5S+N69Tl+9WwyXT/IcxBv7knne3nVWxMKO+PNAsLnf8a9bArwzySCKoKcRXrjM9MKlnr6mKDHWY2JIadwbNjRqcUKli5/KG9bXbLxkpZFxSnvcnXRu83MuIT/7Uqx0nGj4oMpDe4lGDiJfJtuzlrB96UkwO7ETJRtAPgjxkVG2qIp8SxTRh8aODw9lilOv6uWUI5CR3cdw+RCw+4g9OkLCSfhKhYYwtCCOM0wKAibDIGiaSdgxwPD936F88E7CTAaX74B8jwXFGZBrx8ojkzy+tUBAT9F4+UrPA4cd5RQD71GImTvJ1vEgmVlLzrhiqXF2n+ef7wv4wcOO42MQlYwf3uO5ZJbRWpBF3tSRh7evj8wL/d0tCWrM1SRJbBOYPn5BhZ4mqPhYVfGG/fA+sWcAnJNCwbl9EW9eZ6yZZjjFmZM1YTTh6eTSmUtctZJ43jLPwg4wSxxcE+JLyYlh3iwaY+DWT2DDe4lGjlh5dEiuZT5NK15B0LLgv7BBIHSyXJipQn/qIises00NbY0M7jh8qrffifd9qm/ghKFqHOo+gwFJLYmKYIbIhKFc3cpLLuZSFlWJRQrIdq8h07aQ8a0/Y+Sh7zB+dDvWvwMnSUE4wR072b70wFPnev7tkYAbdlgMMDWsq8mpIeOZgNlLqCy1AQxjZqvxgXPg9Olmn7leerQfHj4a6P4j3s5v9KpEiWfMGS9eFtlvHg10/xHF9OFjREFjDr1+bWS9TRaXCTMIHDowIrtqO/iyp6UAr1trvGJFRGtDLC2qcdTqkyXPaLLAGd3NDhco9hwYzOkwe94ST5C4vuqJP7Y9iM2IaJSx7VeaWVIiPMhTWPAs8ktfQlicNpGYALkg8QLGcStJBIGrc6ZU/ezDwAMnxPinyJhaXiyIK7vH7tXtgj2YpYVcJaGyj/A+9gc5OYbHxtm6b1/V01LzTnqUaaRh8RU0bvgIma41OBfiwsAmWh7J4RPTR2griBcvjci52FB3odPCTqplhNKMOpcwfudSjhxvUjPj4jkRf3NJZGfPwobM2e92iigynGLNu+KhqwiXL05imVH8Xd45VnUbp3V5lb3SOJsks3sPih3DgfW1wJ9ujHjjam/NOcynFSuSlA7nRKzeJz+KV3teh9GQc7HM83DZ3EizW9JKL/W2R9U5lhTfNUtsDrnidBrX/iGNa95KWOxlcjEN5Nhx8AhDY6VEKBqR94xXKtSDHZP9t9eMzWYkfsupNaYegQDeR0RR5ZAZ902cezE8Nk45qiAzhsfG+dy//Cv3btkax0VSF256uHnMPNmedbSc81Hyi54NLjuBGiZG1WuvK944Z5Zx2gwRBY5i1ljU5lMPjwUOAgcjZbHjuGO8IpxUTY/wFruGV/Uaf3mJtwv7IrtjDzZQSqDgCeZJoLP7jOYwqeYpzDlsQ59ZMTQSwIDJySoeXbvV6MlHfPbiCs9eaqYgNuRrfuE4V/zwMJbcEy72V+ANZjV6OjOeCjC9VXb5gvg7UiTipLhgfGWZCZNAuZ61NG/4CA1zLxdBJnaAT7DpRRBkuG/bDj77z99mYHgE4RkvjWt4fLym1tZyQe43bwf9FO3FNiUJZPTIEGEmU8G4CfDV5GhgYHhYI2VTxRuf//Z3+c5Pf8G8GX1Mjgxb/ZYxIyh003ja21Rc9UYp15Yq2BOcYdWu0on3qK3BeNaieJLmN0UsbDNFJuSkyMTV2wPe/ouAt/7MsXuQ6lWSkIUBVCLoLXh9/DyveZ1i73CKg43DId5geqNpZjMkBg45jBVdRhBUY5YADJfEYAU+em7EWdPNPGZKdm4a0XSCQ0Pwjp87/vg3jpv2ODwOEfdz7MqbVndEiiLjwnnGoq5qvhPVyiN1YT8Q5k1GSG7uZTSt/5AynSt1ggiun3sfMaeni3/9+a/53Le+SzkyRsYrDAzXQ+CVBq9uy+QypdKxkVO97U46pp4NAtjRCtZlILsddByshSQudvT4gPUPjnDHQ5v5wvd+pHkzeultb8ZXMUBMcM1Wg3AWoSBLftELCJpmaOSuL1p5YEcVVlSFcVcZW7xZzuqtMKfguGyh0dMUM9tjI2Zfvi3Q9x4OODYGZ/Z6OvNxBRVIEYqxKWrIvIdZLcZb13q8t5rJo1jZa8wai7rEff3CvFlL1jOzxarhRLMYPlnxZi9bCet6TVHiqK6iOuJrWeTjHJeyOf37owHX74MXLIx43VrRkfcUM8ZzlsFNe8WFfRGhjEhVtbH+6atXVqaJwpIXWX7RC1CYx6zCRNnLBM3JW0RPaxOdTU186Yc/Yc3q05jVM43jxwZqKxSfPiy403tP5ejUiqCnY2plyNeNTEceYFzwTIPeVP5XyhVmT+vmn37+M7bu2a0NK5bzoosvrEFPJniZYhUjCAKCIKjuyqB5NmHrPMqH7pWNH68a7Cd48A3yIZYP4aJ5RmtejFXgL28M+Ke7RSmCTChet85rfW8cpZeb4BtLI+F4oK0B2vJ1eElDZkbGwZ4Bcd2OWOzM7zRevNQrG8SHppjiXICmN9qEx6x3NiRhCOVDKBHohr0Bo2OeO/cY/WNwzkwjExjTmqAhFBtnGg2hTbhInVdQZobCAk2r32ANC1+IC0ICCSenye0PJs0coRO/veMu7t26ld0HD5ILM3b1zbekkj22iKTtwF8DA6WhkSkXJIQpKkEgMdTR4UDcA5yW8vdKFPHF7/+QQwPHFASOGdOnkc3kYj0h3egSgQsoVSL2Hz3Kjn0H2HngIHsOHiQaGWDDDGNl0y5s/Fh9jYITmaIgm4EXrIy5daVi/PsDjh885ITDzBtn93qeMb+SQvOl1IMpiHzV21p1+ytFS1oKsoyN/HktnpxkIyZmtqJCJrE/4nhmQmlpODD+nTZcDmJoiaqKkkmXz/d25Vava7cZQej4z21iSTe8YqUn6+DlKz3ZIBY9lih8dYDG2nT4EqO7r+fWR/dxy96QsNDKtI4OZnZ3M3fGNHra2shlMngfJc6V+ORsJsv03h5zoeOeBx5i/74DRNVFSqW9PWjYAdCUNNBhChNIeWCMXGvBm3ErsldAzQO878ghS6r1WVtzCy7IKKqU4s0WBBw8epxr77qbX99yG3c9+BC79x9UJRq3tb1lXrqozIwAyv0WYz1O7ruvGjBOkInTDRkcl374cMBoGZzEadOM950T0d4Qb8pUQh0cght2w4WzoSlrhqtiplRrI17bhd5gWhM05mFkBPU1Glkn+cQm0CQ4TeohdUApgl9sc1rcbjavjapq39rgec/6CoeHHA/2Q6ls/Mt9jkvmi75mTxBXEY0f1pSql6pt3yReEVUo77uFmaVb2Lvf8f3NGW7eE+KUpa+nizVLFnHJhvWcu2Y1Pe1t4GN3uwsytDW3IG94Rbb38OFYuqYMIv6CW50LS+MDU9P+gKlMIAdGybYWAB4ERjAKprQyjZMlOKVCNocUV3YfGRvnZzfewld//BO764GHGR0fR86xsA1es9rzjEWelmyANzuJoxeYnB1VdSLFv/rHHPtGRGsDXDLP9KZ1njktCVuP2+viPfr6XY6v3ivefUbEm9YlmfYTEOM2Ic3OE2Oh2ovSoRGjN28TC1jU3Vp6hdT9euUW6X3XBHZRX6RPX2wUMoZcLBRWdJv99dO8Pn+r45ptsGdU7B2G2S1QEZwwB1VBmibnp2IvoKkBLl2INs729tNHy3z1joiHtu/koe3b+fE1v2PF/Pm8+hmX8dwLz6OpWEDOUczkUGQWZ8bUGSnxjI4Cd+A9pd1Dp3q7/d4xZQmkML8N54R5vxLUcILCW8MrSRg79x/m09/4Fj+66hpGy+NIjmIu4JkLI9601pjXGocZKt7iZMX0emaaLEVS6Ens3an9r6fo+dhGWWuDsaonBjdG3lLd3wTaOyj7xTancgQ/ejjgWUsizWyO+8kkae8T87qTjdqYNboLsMVBb7FOXqRogeSkajAUNDQuvntfwHBJuulAYFuPGau6DV+1to3FHfAXF0Xcsgu2Doq5zUYcM6lOQNWeODElIHE6JHQSGRSyphcvh9OnRXz5zoCfbgkZL0fccf+DbHpwM7+95Q4+/MZXs2jWzBiBnwZ1T6BGC0lsy9z8Jsa3DDIVx9QkEAcuFBb5VqTnIUIm4dsTuIKGR0fY9OgW3vP5L3LDHXcn/3TMaIK3nhHx7IUVGkJRScLEVfO9GiVW9b0jVneGx0VkojETqyFpMY6GEC6eH+cxWNxqCbk0Nx4Ch20+jA4Mxrim3UOOO/Z5ZjXXa1Upf56oaGUD1FPw1hCIzmICyK/PuEv+1Iu+R44EPNDvyAiOj0mb9sOKziRnTKlKahSz8NT5AB6fXiF1WJmoeBEGEBJ74nwVKllzCNb7wyMz5rfDx8+vsKbH8Xd3OPYOiHIU8aPfXsOu/kP81TveZqPjY3XeBCYTSRb0AvP2g0yYHRk/1Xvu94ypSSANVcfKMsRKm0Ac8dIZMRZp05ZtXHf3Jm68954YymBw5gzT+zZEtqbX8D6uDDjZ1LA6cZ+qMo/0Sz/b7Lhpl9gww/OO9VHND5UcH0XUdk0iOdJUQwk7Ni7KkZlApYpxx2545sIafqZKF5NMkcDB9GIsSVrzCVS2DtJfFXSqhjy4/4AxOOKR4njLoZE4gh55q4dUJWmLUJcGmzoSJLDvPhDqzn3GGb3i/NnGjCZLgk+TJoqalIkQuYzxkhUR89s8f369495DAUEgbr3vAd71l1+grakpFk+/R50VrEHMRbqfHDAFqWRKEohrcDFn9nY60Fr3L6MutVUmrrr5VsqlStyQxcHli4wPnBMxvRgD/uJjT/iK6ieB4MgIfHeT+JcHA3YNQC6A15zmCRwpGnayQZBKjWpVhvhDI5+BwAmfkPTOQTEexddkwrHExKWaSOkpmtobZE25E8Ewtfz46lexe9DwhoUuJoxig+GEfDVwOAmRNdH9jIhzXmY2ej69xfGfDwcs7DRetMTznCVGa84T1T/gpBhTSr9n9nk+dzF86ibH1TuFM7jzgQcJg0B1jXJO8kTWBawR3E9OMD718O5TMpLe0NrE2NERAStR3T1O3umCSiVS4iXiimURHzuvwvSiJ2bilraumHBO9eGd2HZU/PFvHJ+72bH7eOxyff5Sz3mzk26tSSUcJlvJtaA7aRGcyJSk5SIvodBRkktsgrrKptWRbpz4/O6iWU8xTomtdWyqP7IuBVjgwwBlAwhETp7Zxbg0aOqVqs+xVC0xNn0pM1NkaMOMiOcvMbzEw4fgk9eLD1zl2HZMBBMMtrp7ocYzIhPz2o1PXVDhuQujBKyoWAolxa2pPXwqBwEykk4LMxkaOqdm+7spSSAuDMg0NeSBORMwQinepG69TDHHfumKiPefVYm5XgppnbCtJ5bNdA629Dved1XIVdsdcnFRh3P6PG9fF5GfJFtrXFhpngdlD+PRhPCBFnTABXOTBPLIUyRKikDUniNIPcKWRjNiKulpxOa2y7JhXeBSKaevM9QNvBctmXi3RwbLOj0rp8WFFuIHjUk4shR0WFduIh5VIsxljLeeEXHu7NjlEZn45TbHH18VsPlI3KhTmjgR9TidNBDaWfR8+JyI5y/x5oIqnmCC7K1DDaUXnVsaG88E4RTLtU3GlIykZzsLCNokvQXRQ81zTrUCcjKc0EtXeN67IYp7f6BJq1m/2WrrcmjI8aFrQm7aI4IgxkRtmGH86XkRs1pibpqeqboYZBydh0ePiC/f7jStEbqLJkvU/tAZ81pNW47A8TG4YnHEur405CLGK+KuAyG5wJTP1KpHgjReMQ2VYEVP/JlLondRJLt7f8BYJLU3WHXXRRHcuDsuOPH+czzLuquPh1y8uA8ccrppT8DslvjeJus5aRSzKQurOj0PHoLdgyJ0YvcAbD0qNs42GrOTzZET9VYzyIXizF50aNTxYL+r/aMuXlpVuuInOQj8AKlUPjJ6qrfeCWNqEkhXEUQn8DqJtqoGq4kr4w2eszDSB86JaM6dxBas12pU0+IjE5+/NeA/Nsf6V+jg8oWeP9kYMae15tqtRv6UrGtCNDfuEn98VcDeIXj5Kk8+TFWgmHW35eH82XDRfDhvrsiFcdPLckX84z2Oj1yfYazk7awZPobJm6oEHAh6m2pk7iTdvs/x9t+E3LATzuw1tTbE4KxpTWYb+uD5S0yrempPnVosZnB8FH30moA9I47V3Vg+Q71Bk8oyDOgowOm9Yv8QbBuI72vXAFQi46w+j5OsjjhOgB8kPIJ8Bk6fhnYNSo/068SQTl2oUOKIxHclRkuHnySQ/62R7SyAqUviNYiW+uQkUgSEoQtmRfrouRU6CuKEHsWkh05cmdCJm/c4/uLmgHIEc9uMt5zueds6T1fRJlRYS3le6j1yEjfvFh/4Xcjm445LF8EzFvqqrlE9XKKYhRlNkKmDiN2zz/HxawM7OhbDVp6+APLZxNCXlAmgvSCFLhUfUuThS7c7btwjDg5CV8HrjBlWvZ9pjdBWFyWq00iFScUs3Hog5MePBhwZgXXTLCXoGjCnjoF0FMS5c6AYYlv7YTBy2jYUsLbHM6vFau63Whz+xCkHClljdTc8eAh2DjhO1tUg4TdHMb6DGJqKBDIlbZC6kiAnjXh7D6u6PR/e6OlpBO9TPZtqD5jUOk/+Y0accTRWgR8/JHobjT9aH/G1yyr2ypXeipnEiEjvIf2y5PudYGs/9onrnO08jmVltrg1TsurVj7XROWuUmcvYOJ3ewKOlITzxnhEShnVreqIg4+pUeKBsYrY3A/Ox9CYu48EVjGlSY3ylmYC1u67xk/iGMjqLo8vG/92v/jcjY7RcrW4quo3uCQijNYGs7ecYXzlWcbLVhkhxg/uF2NlyXy1rYdV2Y9VL1adt8hgepPng+dELGyzqlevfiQJB4FginUFqY0pSSDJzEcW27p1/zB5b0xr9HzgnMjmtZlFE6LdwskIHQyMi4cOi7HyBLOQsQp2+QL4xrM8bznd25yW5NJVCGESmp9EIWOlmJM/cEQE3siZZ2aTP+nC1yNW0jEWwabD1cw+a8ximUDVej+p9Ikfk6rrpxRhY4rd3pJxYDhgqOSSna3670mjMjW/WCIVFrR4y1ns9P63RwN+tT0kbaNW5+OrPn+URJpWTTM+fl5k/3hZxGnTxEikGJyWaK4jZXFoKE55DlzdRRLQYuSNFd3GB8+J6MhPihPW3qQF8abkmJIEEq+0SqBx6piiGRQy8I4zI86cEQezUkmROmT7R8SPHgr4u9sc4+WIXOCTjKDY6dmYNc6fEzGtGHN+n2I/0iq67sR7cYrtjl9sEUHi9i02YNOaEj5eV4Su5jirOVoFlCNxbCTGayTeLhVDU90JiameqkexJM2FRks22U7erFQxK0cTITDVS0yStkmRB2Y0Q7EgcNi4x75+j2P3QJqSS2zQJHdfbZGCWeQ9wmv1NM8rV3tacvX7Os7Vv3MffH1TwCNHQ8ziGEh6jHNxRswFc423rIvRw+mT1kVoxg3KU7HkD0xRAkk40Bhxxb3kw/jPFcsjnr04yftGOBeXzOwfc3zvgZDX/mfA9zYZz1xQ4bQeiLUI1TYd6bl1W7lahcFDteaiiBOxsUoku3Krs6FxEuwWKuTiQm7GpJ06acRWUwIDjzyGkXXG2TMiMkFcWDT1yZ7s1GIWLWw1WWSYR43yyoU1aqwShp3s6+NPmhtEMac4GO+Nhw4a1+6OXdWp0EnOT+qt+hhalriCfSIRUn0smUPLBWYXzYfmnOOPrnR87BrHXfuFN5EJVC2M5824YrnnWYutJiqU+j4YBSufdPKmwJiSBJL6jEhVLEORN86YHvHGtZ5cmMgYYQcH4bv3BfbGX2X46A0hjXnxyQsiVnbFRRHqU6BV1WTq1JJUA3MZguY54PIyH1HP1o+NwX2HHc4lbFNx9DLl0PUbJ7nfCX+lWPLNavIqe3R6n2njTJ9UQp0ch0yYelXjgQtnGS154Z1YPR0as6kHihoq0arp8PVfboAFshgykWh+FY/dvk9W8S42A7zFlfFBrjBNLt9d5UB1Di+qSEul6BsjlPG8RRV7w6qKXbVd9vpfhPbR60Pu2B/n6ZO0PSzmjD88I2Jlh6W9IZPZpSzw/0XFoFM6ppwXq2lRO1S8I3BvAq4AAg90FYyPnhuxtDMODA6Oi588LH3yOsf3HxB7B6VnLPR87PwKs5tJouAki1mLf0x24ddseqfCoherYeFz4y07flSKxnDAgUH47v2O4bISYIgpJ+OZC7w68jbpwklDjepn8Y0EDppyYqhkvGWtZ2F7KsVUdys1D3N6895Qb5OUz4jGBnjDOlNHvkoJNYzZhMtQJVtJHB6R/esDaKis1BpWS8502UKUCzxyGQVti5Vf/CIKS19K5fADVIb3S+7k/LMORVmNSC7uMFb2GLcdCLh6h9PVW+CRg9DSIKa3OLIBNGU9nXm4bperBlgFbTg9ai64L9feQGmKxUKmFIEUF7YSNGTxZs9DfBrUDDEk5C1neD1/qdfAGLpyS6DP3BzwvQdCdg/FQa0XL6vo/WdHdOYT/FTV6q3FFeuxsVXHk0hg9RFRZZzi4hcpN+NcZXrXE+QaFQ3u0cDQsP5jS4bjo5YW0DHMuHSBqa+lhkKv37QmEYYJ6jeRNNMb4WnzTbOamXhDiQeMOglHqusJAhcXhbt4HnQ21JAbhiTnkoD8pDBR8toJth2VfvigKEeqJgjMbYNnzPfku5ZQXPlaFZe9imz3OlX6H9D4o/+GWVQLktRRX52nriqIU6kysxlWdxmPHIQtR6WH+x3X7HJsOy7aMkZnARZ2iaFxcfteSQ4D8oLlMrsBuf1ha0C5f+q0QJgyBJKf34wLM1gUbQT+HqkP8N6kjbM879rgdc9Bx2dvCvnHuwO29seEUMzAG0/3eueZFZqycUAuHROkRZVYUrxG2n1ASU0rx/jwYcKmPjIdSwgKPWR6TifsXEmmMsw1m/Zq+9FIzsXxwooTZ/WZlnYm+RdVdSrelNftdghZcy6xfRJfZiYgzR2qGar1VEztOnJ1sc4kiFjvhxaoHIlfb4GOQuzSnRy/cw5u2uv4xbagCsWNIs/FS1t51mUvVmHVGwg7V8uFeawywuDdXyY6vi2uEwQCj6yWKzAZFl1VdmPzhu6CsX66cXAk0PYhx1gF7jsgrtom9g07eoqwrtfYdNCxZwhcrKl2AYsxrnEuOB60QaV/avQqnBIEkpsOQb4RzPokfQl0GokgaMsZL1sR8ettgf7q5sDuP+xSOIlac6Z3b/D6g9U+LulfXar4uhPiIilRuBDX0EHYvoTs9LPI9Z1Hpu98sjM2ku1aiWtoJ2yeVVXhg2IPxRlnEOaaufa+hxmvlCUHkUnTimYbZ06o5I4kwkB2/XbHd+4SG2aaCpmYONLcEgNKZXTnXqmQRcVszVBOqVqCMADzNfspTh1P5VPM3394n/j5ZnjmEiMT1JFc8qoSxTbavYddjPTFNGtajz705ndq3qqno0wjmI/ZeWUErEJu+tnKzTxPmd4zyXQsxRW6kcuAL2GVserDnqRZkADaC3BOHxxLXO0AoxVx7wF01RZAjjXTjbv2ifGo6vybi2iT9Gu5bLl0eGqk4U4JAsn3tiNokPQxxPOoxSFUzKB7Dzpdu8tRimLunLgu9SfneZ6/OEp98Fa/XjUl2SQnwsZpZKZvoGHh88kvfRn5+c8iN+NcMl2nEbYtImxdSLZzFWHz7LpAm+LSmS7D0sUraG5p4aZ77mF8rIQMymXTJfPNCtma5ZDgKjQwKn3xdpHLSOv7Uk291nfxgYOOt18Z6ngl4OyZVktQUhxrKEWO324TYWC05GLkQL13IZC49wB85HcBy7rhafOtHrYsLFYd9w3K/u5mdGwsDvL1dHXwmXe9g4vWny3vfaKnCfAoaCDTuYJM+1LCtoVk2peS6VpDbvrZZGddSHbaBlxxRpx3Pn4cohLUJ9wLU1J5spCBDdNjV/q9B0XkY9jMUMVx+36xox8qkTRSmVAEZonEocrI8G0NPc1Twh455QTSuKgDshH44DXAB1A1R0UCRiJpoKSk9BlEPk4j/bMLjYvm1LVETfCxShVnHwmXJdO5Qg2LX0hh2avIzXkaYdsiXK415ohQDedaWtc8vtjEm5RwzrF6wTwKuQZu3XSfxkslhiuOM/uMea1e9aqdGVQi2c+2BmzqD7Whz9NTiMvupgR05baQn20PtK0f1vR4ZrXW/FeBc/zno4H++OqAbEacPd3LsAkce6QkPn1TwJ37xXMWe86YkVRIrEMFBhJXbQ/0o4cdPjK6Wlv1qbe/Uc+94LyJ1pjq2m1W+9En82I+rn8c5HCFLjJdq8j2nU2mYymSw48ewvxYnI9TN3VmWDY0zpjuacqhew45RqOkSIsZ/WNiLKqb6fj8rLA1Lszcp9BtyTTlKJ/ielmnlEDy85pwYQCRWw/8DaIrnS7qDMLU+DSD9X3wqadErO31acQiPkGppm4WZovK9Z5J08rXqrj85ZbrXovLtUguOAGKMiFKRz2qzmrvJTCPE6xdspC25mZu2fSABsbLFHOwcXoUe4fSoh3Jqb/aHmjrUahEYuPMtDJ83G76zgOBrt8pRkc9bTnj3Dkx8Tg59g86few6Z7sGRVceLp5rCoOau9VJ/GaL+MpdjiAQL1oesaDNUuR8FSw1WhZ/d1fIw0dhVm+3PvOHb+G5F2yc8LzJ5E146vrATr2a6hR751yYI9M8i4aZ5ynXtRKnitnYYXxUmpgsYqbAwWnTTNOLcM8+abCkFKZM7UZqsWCgGbHUIq5WoP5TLUVOaUZhELd17kH6BGIucSn8evhDddok47IFxh+fHTGzhcSXPsHrL2E2Yk3a7J5C2a9V/nAHuf7tZAORzRUtDDMEzhGEIZkwUBg4cmFALpshm8kShnFhNMzw5usiCb56L4FzvOaZl1LIN/DRr36Da3Yc1avW97EwswvvK1U5VMzEm1veuHoLvGip05qeShw3CcXCdk8OGHGOR4dko5WIfOgJnbHpAGw+5HFetDYYmSBJlk1iD0Ml8cOHHKNlaMlDV7E+IpKgWZy4+1BBN+0ps3j2TD79ltdz8foz656pLk9EMdFJSZ/qyFOpVBgvlxgvlSlVIsqVCpVKRBRFVKIyFW+MR57RYc/I+IW0hQWbqysVMpbEZKvINgE8c5GnqwCfvCngvoMQ1C/exCChx1gH9n7z9rbiovaxU9mD/pQRSHFhKz6KQhcE70RcSIrHkSZElY04XfVlKzxvPT1Sa0MtL7waPU4sWIQyNkJ526/46ZW/4oaDWTs0EDdgyuQyCp3DhQFhGBIGgWXCkHwuR0tTkY62VnrbO5jZ3cXc6b2aM72X3q5umot5gqSOjre0emLIiy+9lK6uXn3ob/+Wq0bP4LQNXQzf/w388BFzQUDooNF5mcn6x+DKR2F1FziHvMHyTmP1NLhhrxj3STfOxB28d8RZxUlZPGf0eALFRbPTAOU9+8Ud+2OEbIMzmjJJzaEkXuhyTbhZl/KTe3ewfLHnM29/C+sWzMUn/dkkl0S5xWgp4tCxfnbs3cf2vXtt+/797D5wUIePHuP40BAjY2OMlUqUSmWLYgKxivdYgCqVyFpV0tMXea5YDmFzGUxpC5BJQiIuBv7XxYg/u9Zx/e64wXvtgHrUJF7wIqTrnDLfLCxsZWTzsVOyT08JgRQXt8V6rdkzgTdi5qiji3RmPTH8+q3ryrxkWdylyCd49JQ3VWMaydkZF3H6dM/a3ogf3DfOp28IOF4BjSWCwFX7edT0CZd4kSLDGTTkc9ba2sys7h6tW7qYjWtO47SF8+nt7CAIM/hET7/kjLV0fuA9fPcXv+Fw63l0b5jO8Tu/hAYexTlHMYhrdyFx424xUHK0F+JIcmuD8e6zjN2/MbqyEbkgzgb0JrIheCc7e5Y4b5apEtU8YCCu2eFsoBTrx9nAyDpLqmR5graFNK/6A+4+2k5L19V89W1XMG/GNHxUwQUOAceHhnhw525u2nQ/t266n4d37eTAoSOMDI0S4TFnVa+AJKqFj11SAyzJpJehZ67wvP10ozmHxusBCExQBAComLGw3fjsRZ7P3Rby44dFJarqyXUsT4bUiPHByMp3u8Ddk5nbRHnbE18a6JTYILnOIsBCpC8hza4jjqpV4A0WtGN/en7EcxZFCurDzJP4UzqUxDr2D4l/2hTy9TsdR8cw51xqjconxedc4jFV4KrvQ0EQiLL3HB8aYce+g7rtvgf4xe+u51c338KOQ4dobmqmu7WZMAjwvsL0jnZWL1lEGEBzxzxy09ZhIwfMD+3VLXsddx1AoRMj5jhvNvQ1JXgkk01vMpZ1wMpuY0ZzXAkldGZlk7b3i/duiDS3NU2jjR96YFz25bscB4Ziv0JnEV641KupwdEw52Ka1r2LsGM54+VxLj1zLb2dHZh5nAL2HR3k+7+5ij//6jf44g9+xC9vupkHt22n/9gAkfeEihmE5OScSwzvtJxXGphXXAQuZlR65Hig+w+K9qyntxgjBqir2lgdlhK5aMwaZ/eZcoG496AYjxLjMXbUp2zLEJ1C00C/DINg/FTYI084gTQtbkdxTaSPIS6nBnWeYDJvnAV/fmGFDdN9tQgBSYDgRLhIXFyg4uHKrY6PXxfwn5udDZaSxjZO+AgVcw1cfPZ6tRSLOnjkqLySeqEGUcXrknmm954Vaf1005J2qbfF4ULHwGjEvqPHuPW+B/j5765j6649TOvuZlpHG2aexnyeQkODmVkcR+lahQ3t0jWbdnPnAck5UZJjYbuxpjsxnhRH2Ge2GDOaY4HmXKwptjUY5/WZZjf7aqQ6LtQgtvSjb25yjEdxNffWrNcLV2bVseL5FFe+HlfoAoy2pkYaslmcoH9giH/+6S/5yJe+zPd+9Uu27t1HpTRuPQU4o89xwWz0rEWeK5Z7LW3zum1vHTgq+TNr2jTOX7uaUqnC0aGhNE5J5OHRw/C77VBBLOlEjbkaiKYuBj9hZANYN83UWzRtOiQGS6p5wmpHG2IeYg+Buz3b9sRDUZ5QAmlc3Ba35oIXIj5I2hU7iSybQTaEl6zw/Mm5EXNbksoiNYRcDU2RQCaUSII9g+ILtwV84XbHroHEBUbs9/WGFnXCn772pbz/9W/Us88/h8bGIndsfoRyqYx8vGOftcTsFasilnTCWX2mS+bBMxdBYxZu2S18ydvI8JjuevBhrrr9diLvWTJnDg0NWayaGGKmbKPC9qX85vYHdMfOI4ShI4qwzlzEhXNr8Qrn4lYJRppAGGs2Aagpm+zAOjRK4OC2vY7/eDhpCuKgtZDVy57/SvWc9rK4OVDcN7d6zg333Mcf/80X+doP/p29+w9hkZmCgHNmw19e5HnpCs8Fs71WdZst7fQUs+I/Hg00Vq4BEp961nr+/gPv5bXPvJRzVi3RwR13auvBISJzVYfAqHfctt/x0BFpTouYVqwV5/59OEQHLO30rOiGR/vF/uEqjqX+lAywGO9vwGlf2JWhfPiJK6D1hBFIdmaGINsA2HzQ3yJmo3Q148hgax794Rmet53hacnFWWhp8GzCpNVnDEpcv0P8yW8dv94qyl7VZKDIQ0MGnrkg4qPnwVOf8myy7Qsp5rKsWrRY1955Nzt275VzTgSys/qMNT1pvDpulVYI4dod4sbdZpdfeAlvfPlr9ci2zew6sI8b7r7XNu/Yo1ULF9DR2pJWmBcYQa5JjZ2zuX7TJjs+MIQZtDTA0+cbGWdpPSJNwAJbleBVe+x6vylcs9PZdbsCBBYEjte84ApdfumLFATZajDSKc6F+fp//sw+8MV/4J4HH9ZpS1fyoT98L8cHj7Nzz25a8+KlK6Ex45XE6PEG/ePix48GGhmP/VD5TIY/f+sbOWf1KkCa1tLA6ZXf0GpH2DoQcHxcci4pU+bR1iNw/Y641cOijlov+JMSSYrhaoENM0z7h8S243VtUmsT0InUI7NfOntiVa0nDO7eUGzCmc8IvQuxilSLTZA+c9vgUxd6e+1pnmxQhUSncb8ahmSCC9jxowcd7/m1uOdAUn3Ex4TlQUu7TJ+8INKfP8W0oN1UGR8gSZGiqVBg/fIVVUPdzBgcIyG+WlR+tIw9dMAbkXHh2efxihe82BYuWmgIi8oRP7nqGt7w8U9z1yOPygVBdWm9N8457TT+6KUvI6MQvNnAuGysIpPqGKvVAvCpjFScwJRiFZO9FKsth0bACyLvuWDtGr3tiheQDTNVZLCTY2hsnE/907fso1/6CgcPH8FlAluxYgUve+4VnLX2TGRme44aewd8nPKiajCcwfG4Yryc8N4zq7eXFfPmEFVKoIDIe4qZCq9dB1+8NOKS+d6C1Hni4/zZ3YPiT34nvnaXo1xJ14p0QSftDBGZMbvN+NRFXq9ZHacz2ERV2gNPB73MFNC8qO2J2rZPjARpm99CJbbenoH4CFJDXBdRMkPr+8z+/MJIZ81IGgBWDQ44mcyNZ1x8d5Pj0zeKY2Nx6Z54skVTDl68wviTjRXWz7AktuHJdq0i7FwBiMBJDvj59TdSisqkXaCetjDel96T2D7ip1sdW44am7c9ar+7/Qbdeu8dVEpxjo8LnHYfPmx3b92itUuWqLe9TXH0OV7gBTOms2nzFh7evlNNOenZS0wtueqeqYfJ1lIjqZOadRvKCfvlo+Kefca0rnb9xbvextLZMxVVc/Ido6USn/7Wt/niD36o8nhyj5J2HdjDdbfcYFdd91tGy+Nks9Ll8+KcfouvrUBwxx7pZ4/EG9TMePaF5/G8iy6oinIbP2al7T/FKkP0NsGFc6Azjzb3w/FxkngKlLy4fZ/IZ8TqnpqqZSeRJSnRNISwfrrRnod7DjqGyxPgMxnEHJn/JU5Hn6gCD0+IBKmEAc6sG3gPqJUYoiM52TMWefuLiyqs7DYmOPxUD66q5gPFCw5cuwM+d4sYGk8m3mI2s2qa8RcXV/jQ2RVmNqXQ99gHE40dVdzQwIgiz9olCzhrzUoiM5zEjkHHwHjcWSkFW4SBMa1JpkzArgO79evrr7bhgaGqF0eho7kYcM+DD9sf//Xf2o49e0gr/ZsZLY0F/cGzL1NzIS8/UQLWW8FVS0M186mW6lG3pyo4vDcuP2sD65cvS6rLxypnlDQX+vK//NBC5y3bECTgAuzYsWN21U2/49CxIwbQnI0RwJZ0AE21w0ePBpQq8eft7a0878JzFSTcDAw/1g/lYTnFxbsLWeOVq7x96emep86FFIvlgPEKfOl2Z9ftdFaH0zRNJpJExTQgm0EvX+X1yQsizWxCUVSFOHjEMqS3BkRB85InRoo87gTSuriNJotk0uuQziLxsIcyXrEy0scviDSj2eTNLG0UUz+B9TGOdBqPjcJX7xT9YzFK1iz2irxomefvnlbmaXM9gRJ3qmrnRYO7MF+JS5yYp6nYyCsuv4zGYgEXwpaj4t59tZMks9CZbZhu5DPOnHOE6Q4ATM56msUnzqtwZlfEdbfdzSe//h0bKkXEyQ5GFEWctXo5p69aBhnkHHW9QlWliXpjvE4fqUfrx/MQQHtnKy+85EJlnJS2xnVByC9vvIXPfet7ZMujvH9DhacvhEjV2AVhEJoLnTzS8g7PtMY06zWWlv0jjlsPxFUmo0rEpWefxZkrVsRVY5J7igZ3y1dGk2RDJbveWNVj/NXFEW8/PYrTDjw4g/4R+Ke7Yy9VzaSounPrQV9pQ1IDuGS+8dmnepZ0xOkEqu2LV3iCp5gczfOaebzH40ogS4BIYtAFa0BvRgRxZNz0xrWed6+v0JKrTr5SjaLmeLcJ1JEmON22z3HXAREQ2xuteXjf2Z6PnBfR15zAUKrI2pRBCRvajR8/lq4Q3oyLzjyDS885h8h7BkaM/3hQjJZIErjjXfCUuV4XzEaVCEu7FVsgshnjlcvLPHNhxEfOM1va7fjRddfxo2uuTXzWceSspamNS849l0zocLF0kqWcYLJQmZiaXa2Xask9Zyxi+YL5rF68NInfGU7Gjv0H+Oy3v8fI6BBvPsP00mUVXre8rPnNUVx+CAxvqkRGTwt6xRqLc9sT/cYJbtiB7tnnkTx9Pd284TnPoiGbrd6gmSc6uhl8JW09XU1XqZjRnDPedobn4+d7eotGFBmBTHcddDxwxCWRc6v9TioFVNEQKeaOuMXCWX2ev7rEs3paNc/HgC4z3ivv26pFxx7H8bh+Q2lxGwEWGvoA0lNNWC6EN6/zeuM6T0MYezlCl+Z3O0pesWFS33ZsQqhVfPNex50HYj2suxE+cm6FFy7zhCm5nwjGjXPJ/ZjC9uUEcb6HJJHLZJnT28vVN93OsYEB9g05FneYFnbUMnXzGbSyy+gfMg4NmcKMs3md4s1rKrpiSUQmED1N0rQWx1U70cPbd3Hh2lV0tLSAHM4FmIlbb/8dT5s5Sj6kyron+ucmoTMUG8vpznCS3b5P9C06T5edvT617/FRZJ///g/58bXX8Zyl6I/OhjBE7Q2wohv6S45jY+C81/xW413rPU+Z4+OMWoE36fCI9NmbA7Ydg2wY8r5XvZRnnXt21fiXhJUGGH3oe9jYYVSVpLVuWGl6/OJOWNAm7j4ojpVFyaSZzXBG2ug0nVlXe2hvDk+AI+5YFwYxTXc3opVdnvsOSQeGHbFlxEzQrojgjnx7lvH+xw/x+7gRSPviFioKQLrYpI8A+VDwxnURbzvDKxegwXGxvV/cvi/gF9sC/uU+cXDItLzTJzkeJ3o8BsfFV++AfUNYZ1H86XmRnrHA14QQ9cp7TBzjUdKOwJdkBGqYcVZc0kMO855pHW20t7bo2jvu0rGRsrYPB5w9W3QVTBFQ8VhzFjbONp4y13j2UvTKVbFTIagr4rDzmPTLLY49+4/S3NjEeetOT/ZQHBy887bfcU53P/lM1Tc3gTDqJckEZ09dBbxHj2W0cM0zWDV/DmYoCEM2bdnGn37pqwyMjrJ6eqCL58ZZVgb0NcMl8+Ap84zLFpleusrstGlWn+Wo8Uh8/mbHzx+NCfIll13Ce175ErKZsCa25SgfvIOxLf+B957BccgExmSnVKozzWszFrbDzXsdR0egMeO5ZK4RuGq0t6pXOkH/iPjCreLXW4x9I46SdzhERqivyVjWadyxRxwewSRlJM0KxK9w7tj442iwP24EEnY1IqwF9JfAKufwL17h9epVxiNHpH97OOArdwX62p3Svz/idN3eQIWM6fWrK3QW6jZG3UaSHAeGxLc2OStFxns2eJ63pNpFsM5/XjvdOdg/JH7yACzscMpUjpDpXmNBsRcsUsodl86dQzYMufWBB9g77NlyzLGkzWjPpTByI5eBaU3S9CajEJq8xUiV0Elb+6WP/86x41hsqB4eGuTis8+mvbEBM2/C2L/lFpYX95IN66pI1Id3Jtx7/C4OoFpVFTtWLjBn9bPo6+lJ9P9Af/ejH+uqW24lAHYcQ90NxpJ2T+hiMgmdMa1o6m2CxqyURhrMxMCY9JV7Qr71QEC57Ll0wxl88m1vorOltVYjRYJojLH7vwWDj3LdTsdDh8TSzompAvXPYcDMZqMpNK7fCUEoPWOhqZBJojW1RAYhUcjAyDj8wz1Ov9gS8IvN4tdbxP0HpeOjxpwWbE2v5879juMlAXRjNmSV0WuyXY2Ujjw+UuRxIZDmBS1YECL0QoO3eyOY22o6bZr45/sDvna302+3i50D2EgkeR9znE9fWGFpO3XG9YRAAIHE9uOy7z8onr04sjev8wQuUcaUxhAm3IoZkHHim/dnuONQqLWdY5Z3o4Q9p4MLEZIpdk+uXbqYlpYW7nroIe7fNcTNO4wMMKMJNTUIF0gVn1TEsRiT5CTuPRjw8esct++N88YVOI4NDzGrp9vOWLIwriklCI7eQWe0NcmBr3+4Ewlk4lPEnztBobGFnmWX09TUhkDb9u7lE1/9BkePH5cMjZeNO/dCU062qDNO2/Xe4c1hFldADENRisSdu8WnrkX/+iAoCHnexRfwqbe8ib7ODrxZrEYByDG+5zoG7v8Rv9zs+dydIZfNj5jdEuPEzOpjFknmpI9dlfPbYKjseOB4yGVzPW0NNdVZdWtswPw2ozkn3bRLjJTgyJi4/xBcvV1ctdNRxllH3rTlqDPz5oC5uMw1SPsfr+Dh40Ig2e5GhHWB/goxT8iPlNDNu2H7cVFOMsliHVg0Z9GHzvGcOzOFlkzYMtU/TsZ9B8VDB+Gj51XoLKiqAaO4y3DgkvhFmo4gkQ9F2Rx/c6vjkUMwL7uH7rZWMh1LVQeTJQhC1i1ZzOLZs9i+czf37zzCNds9dx4KOFYOVSqLwdF4wfcPOW7fI337/oDP3+p46HBSYDZhn5VyxYaHRrj83LMtny/IuYDC0Vvg+GaUUMgE4pgQOqx76qqeH1+42NhsHYufIZdtxOH5/i9+zQ9/dbVSzJkEIxVx88GQew4GdmwQSpFT2TuOjqJdg0437HT6yh3oi7ejew8a09o6+MOXvJAP/sGr6Glvj71WydxJDhvawaGb/56v33SIT90YMKcdXrsmIkAWHyoFLp37JGiY0EkuI5Z2O27ZC8vbI/U1x49WH+MiiVMKWNwuHR2V7j0UB0xdkql1bFx27wG0/VjcUi+5wVZQ2VfsV9nOgpX7H3sieczh7o0LW+Od7/2zDFsH8ghKMaZKgVnsCUo0CCf08lVmT5vv5S0pKnWCZksVCF2qeL1oOTarRfKGpc29hezIsHTNrtjQfNlymNZsoBh+tKG3wuImx5VbxPajJfvDge/qhS/to3HGGUSW4LcTr9DTzzqT1fPn8aOrf8e/XXMtD+zYwR03jpLznmJg5Boc4xUYHIOyA2dWyyhMEoUCOe55eDM333s/l5+3kciJbCCNkRxS78xOSWGCN8vqSzjUCMlHyJcRcGxohP+49gYi8xa6tNyi5MwYKxm/3YauecRZU85obABfMUYiY9gcuAwzO7t4/mWn87KnP401i+bhnIuh/NWyKw6NH+GR6/6Rv/zZdn7yaIiA5y+q0BjGDYQS/mI/fDijsbLn3OkVZjRbtSKLyaynGOlZczzjFUtqCqRJcZbCeBNqNLKh5y1nwCNHA27aDS5JGnGYDFSKEode1d3Js12grwH3PObUweMgQXJdRTCbBnxWYnad5lOR6E9WMSMgQlo/w/P+syoUM1bNjNZJtI00lhQ4WDmNuANUnL1pgaRHjsCHf+v0jTtlm/vh8kWou1gryVPMQDZw3LA35OCI03XbR9m760HmzehVV9fMKodOax02NRZZv3IFzzjvHDauXsn8GdNpaW4lW2yBfCNmGYIgUBAGRJUI732cDmkpO5RKlTIN+TyXbFgvR4XSzqtUOb4N5GoPmBJW/GP1ptSEnLvk9uQy5GZdqEyhk5vue5Av/fu/U0miaQb4yMt7TxAGNGQyNObzNLa2qdjaQUfHNC2et4BLztrAG577LN718pfywqc+hZk9nbXks8QmC4KAkaF+fvSjL/OB71/PNTuVpA573rymQjao1eIqRfCZ66Vv3g237xWz2sW81toCxhVg4sJ3CYqgThc+kRc256Cv2fjdDmmknLSEN0xxL5GKpEyyd5MUXY0Bv8525O2xVrUeUwnSuLAtZSnPBK3DbATxKGY3StwgdMTDXyMtNSPqzJveti6iM5+0EBAnZBOmc5hO45y2E6XMvkH46HWhbtotc0BLzmhpSOqbV6v1i8sWma7fFdlPHhajlUD/fNNebt7+Od78kpfx/Kc+lbamAlECAjMD8xEdjUWeevoanrJuDeVKhdGyZ6RUZmR4SMOjIxwdHGbfwYPs2L+P+7fu4O5HHmH3/oPykccF4sZN97HrUL/N7WxUNHa0mk88Mfeb2pPWC45UwYpfmSH5SklWHsEr4Ne33aHB4WELTGaR0dTaqGXz59rqBfNZNHcOfV1ddLU009zcTKGhQD4bUshlyGWzOCV2AnEhjJiBWxwkNOOOBx6yv//ut/jFDbcyEsU4/O68541rIloaJF/DdJJx0Jo1DMf9Rx0fuR4+99SI07qjmIkBnUWr5vmcnCzSGYjL+p8+3fTylWZfuC0BP8QT9++GfRu0EjgfsQFjBnCFSf8suOsxpY7HmkCcc2DWauISzH4CfA/sJvPRgbIyPuvsbcD8pBCTrljmWT/D4uevA6ed2OG15j5MNpdqx4rvbXLcslcWOhGZWV+zqSVr8rUqH2YYhRDedrrXtqOOTUfiAgmb9/bzgb//Mj+9/mZe8+zLOX/dGlqKRcxHcdHmdAMBYRDQHGZoKeSgtbFqZ8fpdTBeNu05fMS+/qN/4+9/8EO8h1279uq2ezfZvPNXQamfOMpTJyFU/zdFTsZXtYRz1k+CRWP44f0c6j/CtbfcZlQM72BeX48+80fvZv3KFTQ3ZAiS9rJxK4UalsOotSZIv1gSzsVAxEd27uQ7v/i1/cuVv2HfocM4xam9uRDeeoZnw4x0k9eEQEZiXrtga6ydbe+HL94Cf3VxXJM3vf00jqVq4iBMEJPEc2BJAtvLVppu2YvduBOCOMPtosDpb834ojf/NYwFSBdjvAB4th8dv7txQasNPXrsMdvTj6mKlesqYmbNoE2Y/wdz2pQ9NjpkhawFsnkGf2XQ6022sjtu19ycM9VEO5rMWas2dLIRq7aoi/XQoVLA52912ns8jigj6XlL44y19Py6/aWOAra8G+45IB0cjnMZvPds2bWLX914C7c98BAj4+O0NDbSXCyQCcPJqCiZWQ2vVYWIxR6sjpYmzc/u01W33abDw0a5UqG7vZ0Ll7ZrbOtPwZdrgbK6+2PizSp93mRHpR2dJfPk2uZwX38jX/nhT4gswmUcbzq7Ra96zgtoyMfZV564y45PXcVJGYXqPDpH4AKQGBgZ4dYHHuZLP/yxffIfv8mvbriJ4dFRnIvj/g2heONa06tW+zQBc5KVGDtefrMjoBLFzX76R40L5knTGqstHkUKHD7ZMzPxeiYoZozOBrh6h6MUAU4dgGWs8itJlUolOtS77O23DB669SeSjil0h+Vc5bFUsx5TAslbkSgsD1OyfZStMrT1KA19TRw3kYW3GFwBZtkA3r2hwunTfbXRywnWaLqrE+HqFJcI3TccO2azSSBxYMzp2/fJjo3FEeEFnfCesyJ15OsuUcfAPNDbBGt6TDuOynYNKa1WonKlYlv37OE3t9zGr268Sfdt2cbA6BhhNkOxIU8um6Eue5eJpBxTivdlMjt/wuChR7lhXyAJmpqb9PRFOXTgpsS3c5JNVgsdTtx6qZNOaaaIETa0cM2+Rn56402YiQXNEe88bVDtPfPiCvWQumgnhOadcwRBgDc4fHyAOx7ezPev/A1//Z3v2Zd++CNuuOtuBoaGzMWFHRR5U2ce3rne9OrVnmxok3ZzEjs36CqKB/sdjx6FAEHguGS+mNuaVoSJg7z5TA0/N2GhJxFcaoH3NcP+YXH3wRiqIphl6FqP9vzBw0f5xUO/I8wzaqXybl+pVKxSoTzw2JUtfUxVrGNHDsGRiZ9FcrSI+ZHZy8FcZEQX9kU8dU4kS+fb6racUdUq6iOtB4fF9x9wXLMNPnY+tqI7Jq5ixrSkw9g15DSzEPG+DV7zWlNfUm0Zq7vPxSrCsi7jry+J+NYm4wcPOA6NygIXp+56H7F191627NrDD359Fd3t7SyfN5dzTlvFuWtOY9m82eSz2QQLpbovCbDSADbwKM9YZPzgQc8jh2D/gf30b7/FOvGakOSR3tnJuOgEgGbCKRyGOUrHtvHog06VUkTgxLMWefU1RVY+eCfZWReCggm2nBJ37aFjx7n5vvv53e13cuv997Ntz14Gh4bx5mNVyjmD2E0bYpzZZ7z1dK8NMywuhlJ3a9XcsGQ0Zo13rIs4dFzc2+/oyJt15RM11aShcfGxaxxz2o2XrPB05/3EtlITVIfa3YcBvGKV57pdjp3HMCemIb0uK3/nt5e1l3mgn5Hdj18k/XGtatK+rJWRKCDjKs8FFpnhW3LoFau9NeUSKHq9R9xOvIZzsPmQ+Ph1zm7cIzpyRi7lZIJC1uzD5xrPWWbMbzbmttaqf6TBtVovj0SnNyNCdBXhneu9XTDb+PYmp2t2OgaSnIakSDVR5Nl74BC79x3g1zfdQntrC085Yx3vfcVLWDx7ZlqrKJaCLqR8+D7Gj++ip+B52mzjkQNOw/0HbHDvfrW3VH3BnGCm20k/nTwEojJ8yA5vO26VsrGg0/OMxRBmhO+/R9HIAYLGmZhFVeHpzezn193A5777fe7fsoXRsfEEZeBwTjgLsBj4Kedi5vGipZ7LFpraG+pbRydptEqbCirJW4j988u6jC883ey2/dDb6JmXFLMzZIFg1wD8+5aAm/cFfPCsslZ0+eT8+hlInzMeHrSwzexFSz1/ebNS8PCzyuiroFsfz/0LjzNYMddVIHS+29AnEH3e5J++wOuVq3xSJb22YSZoG4AUT+r+QccHrpZu3B0f39WIXrLM05yrZao2N8DCNq+2hvhEJWGn8Yp4sD/g6u0h+44bM5vjNNoaPcZ2z4xmdOEcY3WXZ6QEe4ZExVJLISnElsCHRsfG2LR1KzsPHuKSs86K0a7piMYY2fQNSsceRXK058VV2xy5rNcLllTUmKszP06uUZ24QxIwxsSDjRt3et19WHr1atPF87y8oWhsCJdrJew+Tel+C1xotz/4EG/+5Gd5ePt2zFs1qQlqDgZDzG01Xrc64n1nec6ZZWoIEyt/IiyaRw457jkQl0htytWVRFXczWp5l6evua4zZ/J9V26B7cdgz3G4/7A4Y7qnI18XVp8Aa669l9D0RuOG3U4HR8CJRozjncH4r9XRyOjhxw+s+LjB3Wcsa6bshTcuMWO1eXxHHl6+Mjb6mDAvaWA0gXcn6JHI4Bt3w82Jh8oiozmIvVFp17Q4twNFPs1ejaXFnuPwkavFq/8z4ANXw9fujDvL1qwSQewlkk/ySc6djf7q4kifuiDSwjbDR5Z2WkpC/yAnQhdw072b7P4t2yyQJbB2KB+6l/Khu3Eu1kfmt2Pnz/bWUYDmBksyIOz3T1pdaMDq39eGxZoWmt4iZraLSxfWuuKaeca3Xyk/uJPEmwAYv7n1DvYePpQY5fUuwLhDcM7BS5Z7vvKMCm9a5+lpNEXesJOI9MjDd++FN/8i4NU/C/nMjQF7ByDOTImV5chTbW6aInwzIbQXnZlBoLig9d/fGTJWqT1oLSQkq392b3FL7SuW+jj4EVPt84/63FKvxzel6XG7+jAhWUfem15gkIvMuHCuZ2WPpdmbMatXHfNQjVcGgWzXccfPH1VtY0n0tcaVwycsnU1QAmxwHPvk9c5+8IA4OhQ70dfOdDTmqDsu1c2rjh15IJ8Vz17s+fzFEWf2pjWpJpoJ5r2ND49xbHAwMYbj1gFjj/7YrDRgiUeVTGA8Y7Fx+jSjmKnuF5twE5Nenxg/q7PTEv1CgkUdpsvnec1rie/OSXLOyQ/vYXzbz6pE6w2OHDuetK5NGgDVaIrGrPFH6yv24Y0Vm99qaZfGquNENeqLMyydWDE9gDBg11H4xzvEn1wtOzRc7V5VFY71axQoxrSl2Hhn8NstYtPBuMqjpfRcTyx153vQ0+Z5LWw34ubbzPboWSUL6Fza8nht48ePQCJzRGg10tkga8uL5y2OlHFUfZak81iVGolHMMlUeqjfcXA0aUJvcd2oM2bGnV/T/ktV2ZMoCs4Z1+0WV+92CoM4yDStIeIZC+M2CSf6GWsj/bhssKjT82dP8ayalrT2THdUsurZhiwtzS2YAuRCSruvs9K+26qptiSNL9dOM168zNfARumohSGq3rpqdtSkQ+oaGSZza6zo9LxsmScIasemW2psx5WUj9wPQQYXhGpraZWLceZxFCRJQ8wG0lvP9LxilVfGxXn49QK9fota3R2dO8uzsNXw3nCBuHaH4183xQckzxlnB0I9kdnyTk9DAJakCA6UpVv3u5qrPOlEnLaRnjAXBtMajWctir8zdvTzvIag0h25x8+UflwIpGdlO4OjAQbPBLq8YRtnmZ3Wk0TMqbmvrDr1VqeDxMcdGDQqHuEkLzGn1dv5M2N9e4I+UreIkYdbd8F4CXAik4FXrjaWtKcFr3+PCZwsDgnaIzJY1GG8c73RnNMEzciE2ltbmN4eQ8IrA9tt5KHvYdHYhOtLqJg1zW6dpFhNuhjJg0/YlHXUMfE+Y97Qljeb1Vrf0z3N5BV+tJ/RB7+DHz+GMOZP7yYTBBOkoPdm58+O7KUrvEI30cap669YexZqZkhX3vPKZRUawqQLLuKmPWK0QjX/nzT2ktyYN9PaXs/Sjhog1UtsPxZDVeqfLxEy1c2hOkq7bIExuwViULVWRabzK17MmPl47OTHiUDGI0dbMeow46lG7Gl65mKvfCaNEifcol7RtokrIlB3wQi8WcXLWovibWcYs5uZUIpzMqcTqCFAUcXIBfDqNfCK1b/Hk2r1+09pq5DEKIeKwfoZEeunW6JTGymOcMncuZrW2Uk0fpyRTV8nGtgei7g6dczi2geGrFofqvp9v8cUqe0FnfwfkOYvMTEqUef/krPywTttbPO/YlGZZfPn09baQhI8N8CKDXDFMqMxU9Wo0h9LMmAmC7TarQietdjz2tURWXkqCJ8J0qBukvNvdeIvnr/OIrxhndFWjOEkvmKWl69vFp/sDdX61qctqJNHm9VqumiOJy6+bw0YT2trKLtSS9vjsZUfBy/WEshQwMw2Gnqr92TW9MY56LmgFhNMZ8R78eDRIsWsI+sqyZQAhtoLcGzM0VU0/nBdmcvm+wTnp2p18shqui+Jb76rMa0IH/GylZ5CZuIOS92UgaqR+WrEvhb/i9G9ucA4XhK/2+WqCy6J1z3veWxctUxD9/8zY1t+WuO81aiXqnrRwFjSO7xWRK12IxO3eAqZPDmBJOd473R4JC6Kp5NdL+E1lWNbCBqnq6V3Nb+77U627dqNk5N30vIe8YbTKmSTNZlsN6QxoROCt8kBmQDW9Bq9BSMIAz1joWdll08cJ3Vul+SOUsKZ14ZmNMLewdj7+AenRcxprd2/gEOlRo6XRVsuwltadSIpJulQMYRfb5PGyshJxYp3P/Gm42MfHoVfPrbb+TEnkO6eNo6WcmRD/3rDLhLYq1d7zu6LAYZJnV2TIOMcv9kacNvoMs7sGcBFo9WwiFlcJ+m8uXDZAs/iDosDycnC7R8U/3Kf+PrdjqGKWNFVUwE6C3D+HGNJR1wTy4gZUpAo2MfHHVuPwn39gd11wHHffjRShs7GGC1sNcGOGYxXxC+3B5SjuFxQb0cnH3j1y2k6ej3D930T86UUTKYJ0kzSSMXpe/c7zW0xNWUn2Z6a8KtuI6Zu2Akf1faoiX99IC4C3VlIDp9gVCcn+HEqx7aosWc5B0dCXXvHHXKB5BHnzfRcNt/Hbm+lsMN4jEeyrcccuwelY+OOUkUKHOQCJVFwwxsWSKzoQZctMJZ21KFCk8cJgxh+kwIUUxm3qNPsafONZy6K89eTqUtgRp5yYRb/9FAr3cEROvPJsqbSxENrg3TvQbHlmDOJJoxbPHqw88ZxBo/+F17C/4PxmFs3FRztuVJryWuj99Bb9GycWROfSmR35LGrtorP3t3IB16ymrDycJoPknJRAZYJ4twCSzLXAsTD/Y6PXCNu2+UpJS0NXrAkIQBTdSHSulpOsZ57/yFx9Y6Qm3YaO4+bDVZiKXHODPG6tVaTRCSKc+IJLoZGDs8QMZVdcs4G+vyDDG76B4hG6rh9lf9Xt8nPHxG37oaXr6xTIuoVyfpRByCoprsmeMJYz4jxi6Ezjg6jf7jF+NTTpHymigergzaaSQHR4B4G7vhbLjntFXx95gx27dsHFU9XzuOUdhWpg7o7oCLduRe+ebc4NCaa86KvyVjbY2zsi3vV5+vS1QN5knhhgjyOX2w66AgcLGiNvys+IZbAHcX4va9NSnVWuosOigv4418+ymeeji3uMMqRpchLChlvT5svrtnp8J4GExd158v/dtw1Gxx9TPfzY2uDdELFi8izGGOpgV/fB3NajEr6gIrLU/70EacP/NrL5Xp0xsLZwpfrUKw1aW+WZFFJFjjsyLDxZ9eKW/cJFzgyDua11CqapHkTFtv2cTWR3eJ9v3a8/qcBX7wdu+uA7PCoaM143rs+4vOXRpwz0whr2PgaoSiuuqLI4yNPZ3sHLzi9g/KDX8ePH6fmA54oGATsOw7/dCc05aCQjf9vdURQTxhpslb1oPr+JfV2ixnmvdpz8OvtjvsOOQKn+j1eJTUzk8lR7n+QvqM/5Skr5xNVYldvcy5mKDZB4sUTmM+gF68wPnmRsbTTtP0YXLdTfOEW8br/dLzjlwG/2RZQ8XEWoa+7f1kMGh0Yhz+5PsOr/iPgCzeL4XHMOUxxhnO1WVCytNVpNIQvDXPWsjncN1jkA7/N6J79VYPLYkCW2ZnTPTOKlsJ9NvaPhdMiHDQ9pjv6sSWQOY15yjEHPwPRmgvFhXPMckFtV4xXxHfuC/jzW0IOjok1C+bT1RiCeavWoanXYFO/HxDIuHo73LLbCBJY9LQWcfF8qx6TIqkDGXsHxWduCnjLLwN+8khS+iY5aEUP/M2lpteuNTVmYw9XXcJWzYEkcIGDwOE9XDzHsXT4Z0Qjh0HBCb7bmtItbt3reGjA0dgQQ7yr3FJ1ZdAmnVfl5zWHXj1xKG6DAE0FMaBQV25zVorSHhIJi002XBq4kwN/8Bae1vogrQ0BhM6CrJtg59TNeKrz6/QZps9dHPHiJZ4wib8MlQOu2hnwnqud3n91qHv3BxMcJWmMrxzByKjn4KDx5dvFNzc5cFV7UVWIb71SmvCFSnmUlfPmqm9at27fZbz3V47b9wWEgZMkRV7qKZit6zViwDJzvLE88jB99hQmkLGmAh25KDTpHG8E0xpjw80sNupKXnz5dsenrpOODpty+Yw2rl2trEowAbrmUUOruWwLqTvdzGw8ghv2hZTl8BKZAF6zOrKVCabHrLZA12wXb/mF4x/vgmNjEAZJDz4Pa3uMv7go4qy+hO9Z/SbRRAo1ODomRixgVoezlyw4ZBo9ZFa/peq4f/rKm7hxX0DZQ6nkrVyJPUNKvTOqnTERBVgXO0hQIKnlC+BcfHzFgzzcsss4mrQUN0Pma6GE9KrmoVSOWNl0kEsWYJE3jo+YWd3TTh5msdTvKMAHzo74g9WeMOMggCCIu+z++GF4088d39kUF6l2iQSOPDRmjHmNFfBG5AK+91DI5v5aTCudeDW0WdDQiktSCGJmUaanrZGFvX3gPY8cc/rQtSG/2xlgPo7+hwE6b7a3bAyHaTLj7JFSAJnHNmj4mBJIGcdoFHQDq7w3VnR4pjfFzHJgHD53a8CX7w4YrQCRp7XYxJqly6qrG7sDI1xxBsWVb4jbNasa9tVoCfYeS6opFuAPz4h4+XJf3VCxrSG+fa94z28c9xxIvIXJBvAGS7qMP7vQs6TDFPlqQtLJLbvYqLeHD5mNjEf2shWe5d0RCQzDsBOZPEZVxXhgn0cVs4HR+PlyYYzpqvi47lNkjtA5MkmSRX3sMBOQJIApUVtjysqGMcDw8ICH8Qp7BuDgqKupmDUaq7up+PuLOeOlyyq0B569Rz2VqO6I6oMkvuDk2bxBMWe848yIFy5J6o8l3ChwYu+w+OSNAX9xS8ixMVeVvg1ZeMbCWLWUgwND6Hc7hPdK22FLGGGuTfllr4VcJ5bghcxH5F2JVQvn4oK4MPnWI6b3X+n4j4eSXgsu7szVlUuYozi7OV8pjJcfW7/TY2qklz0Im2/GDIf5M/ugmBMHB+EzNzh+9Eg8ec6JSjliVnc3M3t68IcfSkqzeoKW2TSve7chp2jkYFyCIKnLEAait9Hsgj7Pq0/znDcrDnKlsKGxSHz5DsdX7oqLKgSpPp5ANNoL0vvO8SzrSlWqk4cN66ml4sU9B6Ul7d6euSCqHWHC8LVapPXOKBMHBj0HB0TgAg6OB9y139h81OnhfnFkzFHx0JiDuW1ieVvEwjZPZ2PsHD40LLYfF/cdCXjkMAyOGwpEa86Y14JOmxax5TggMVwRB0eM5cSJX+CTctVJ30JJEG+qyMyWdHounifbMSiNVYxCpq5o+EkMsNS2zmeMt66t8NDBkDv2WbUHi1OsGXxzk+zISKgPnlOmoxBf6qkLjJf0wzfvhfK4t4cPeMqeGqIBp/LQfssX+1Rc84cM3fV5MXYobkZkFdYsXWwN+Ryl8TLO0IER+MSNISV5e8GSirqKXovaHHuGZAEs9V4zEJunJIHkMnEuc2C20oym5gZY0WUcGTb75A0B//5w1ezGHJhDS+bPo6VYYPxgRTKzTNtcGs/8Y8KOVRp99N/MyiOyOvnfEMIHNxrFrKcYxjp9FFfWUKkCf3+746t3x5uv3iOVMsfnLo7Y2OeJairVCWSRMtHYFS0Oj4iHjge8YnWZ7ryIoiR+5gIF+S4o9OAaWnFhA1YaJBraC8P7GRwdY1xZglB66Ci8+VcZjo+muffJd0kIT07G9CbHvE4RmLG939g77BiOFJfgiZv+xRVZvVlzLsA7EYRQ8WhgLMKUIWjqsqA4A9fQKovK2Pgx/PA+opFDJivjLe7DeMVq6eM3hxwYKTGnmbREUhy9qM8VkFUNssjDtKLxpjUR7z4S2EhlAlswvPEfj2AQ8JHzYmR1PvD2jtMjRSXx/U1G6BLiSNfEwPyoouE9NCx4Ni6TYez2z1IeH8HkmD9rDi2NTRwYPZyWAOLoGPbJ6x2j4wEvXlZhTS9cswszo9PDQrMpSiCFuY0cHZpBU2HXUu9xfc3mmwLPn10b8ONHa6I35b6Bc6yYP48wECUFuHy3CmveTtixCsCikYNxRUJV5QDI6G6s6TRpyZjIi29tcvzjPTFx1IUCLFETrK/J9MIlZi51k9XIQYnvMXWUxvX5E2P4rgPQnIvs4rmG4eUyjeR61pLrO4dMx3JcQwcKMrHBbhVs/Dh2/BGag18TZG+BSoVSCcZJgpNOJ6gyZXNsHxBbB+KPXRIHcdS5npM8RBMaLMebWc6MyMh0rlHT+mei1mVyuXZwAbGyXsaPHaXc/xCVvdcyvu9Wq4wNsrobLWlDmw6Kuc2WdnKo2+6Jn7Ye/KIYA3bOLLPz5sBPN0Oo1A2Qog/ETx8N6G6SvWdDrI4Vw4j3b3ScOzuBxteepvrCjx0CIDt9I355P+P3fh1Tlp62FnpaW9l/4FCCv4pV5sEx+OubHVkXsqrHU8iIsYryJhZ79POGpoCxwXr8yhQgEAtCWhp35SPTAgTTm4zv3O/48SM1Mydx4xmgXCbLghnTkEW4XAuFla8l23M6WARm+NEjqvd1pqkjsXVcEwGBE1duE1+6K0gwPRMlAcQewgvmGfPaYregaiGSJHhrE8VJomqUK3DdoxHn9hpdxQx0nk5h8QvIdJ2GggZq1mZyLZdB+S5c4zTmXrCSGT97H0cf3lzd8FUfdP1ItkpMDHXBRpuk79Q9UC3wL1pbm1m68bVk+1bifVIcGosJNghwjb3kmvqU6zvPcofv0cjDP0AHb+fs7ordss24dA7/X3vnHWfHWd3973lm7r3bV9pV75LVLMuSe8eAMWAgEJyEFjqE4oSAIXRISCB0gsGmB/yCjYts427Zlm1ZxZasYlld2iLtrna1ve/evW3mOe8fM3PvXUkkJMgyxjmfj+WV9t6ZZ555zvOc8ju/g+sWV8kHwbzA39Z8sjQadmlMeeMiyxNNjuSsjhteRGB9616HhTXwlqU+GCHhKFcusOLbAp9fMPeCqsWO9aAh11dizpX4uSQSK9fKsjJmTZ3Kzrr64ncjAoxmRf9jiyPvW+lRU6K0jYqIsnRiKsXwtCrSIycnH3LyFAQBqxNEmO0Y2N9j9Ol0ETV58OpVwph5RXmZzpgyRVQtsckriZuA6CqYA180MxKR4kYLqWhRSR5W0tAvXLfVMJgJfQ49Zi0JWpYwcsV8n7jxyfn5JEGBECJ/ySi8GpR+9KcMR4bQt5xVTmLZ31Ky8GokVhHiyGz01OEq1zxWxPoeU2sn8tdXXMH+usb8YjhRKCCfPQ3GVMxmFBFYFKm5FCLfKL4qb7j8UpYtXIj1i2yecYekgvqIuBKber5W1Swj3XAPy3tv5d69QwykDdMrfXwKOhmhbsJoWEh0XejtvHKKlVmVhkODhShP9KINAW3oT7YZVk6ysnSS4muAawutVs17NqGtZTPDYD3BxBC3hLKFVwfXdB2dNW1aASJQINMTERhIw4073cDMDi61YCiRKAMZO1nr+uQoyOT8epwM1IqIdiYjiIBGJ3SbKjVAqaoysaKC2qrK4A24JYVrBYapqp+VPNg3v/EW1opI0MHoF88KDX3gcOyGG8Cxfasyq1pYNCmhJCZKPFEFsWokUYXEKxE3gZhYyAbpo34O/DTGpsl0j3H68jFWXnkVpYtfg5oYqja/UxZGVJyjC34Sa/m7N72B/v5+fvvIGgZHhtEi86k4ax4ph0YYm2MyC4W7aBhAspQlEvK6yy7hs+9+JyWxeHQyjhsP+dkKvivWE4mVU7r07brErWX50Xs1NaFUSmZV4ZtSUSeumLiIcQJMh5dF/RSaHVFyw2h2ED8zxETN6KJqTw50KTFH1DhmnNNnUFr6lf/cLvrVV0HCjfYBiRDbFE2VYrMSVHwEYxcnjgYJR5kxeRJGCvgfwBM4ojDLCPGRTNEZrjpTYQKif2IKks6DZSYrUl6EXhBBfITfoXoHyg2gpWqV6ooKysvK8rt5fkXk6XbNOAbSYzdfB9jYjD5ySHAK+z/WWowINdVVnDZ7ti6fP49Lly+UheedJiVl1YhbDk48oEkTIehBRlD4JE64ug3ixFhuLV99dUrKEzE0D1srggadaC60sMNXV5TzlY/+HVe97FIe2fwM2/cd4HBrG70DgwFRgom89TygtnhN5y8Y1tMzsbqK+bNmcvaSxVxx/jm84pyzqCwvx1r7+8cTXkMiSgxVQQzVi1/HF794hZQmErhiUT9srSyChmZuYMyZ0Hm3gbJk+tHUAO+f2ERi/QEOtjRLW0+3JtNpsKomTOAYgTVNRt7U4XP5HMUP5674kB8XWg6mLFSRwvE/rbZWHeNgrY3mxBP4mgizgE8BE4vWW63CFJD2k7KuOVkKMpJ/OZOBePiERpQkwo+M8A1rOQO0NIJVVJWXkYjF83MTTl6UJlNx45KvMtIIBqF5VMdoVvS2vYbRjGBE1VortROqOO/M5bzqggs4Z+liptZOJJ1KUWKHieX6yLbvxR/rwWYHVXMprJcGmwsXkEFNDOOWqMQrsbGJ8tzgdJaecREVpZMKOmwcBoaHcV2HytIyVG2ACDYG39piSl1UlZjrcvnZK7hs5ZkMJ5Mc6ephzeYt3Hj3fbT1dGOOz9KNO19UlQlVVbztta/mr654BYvmzGZCZQWOMVjrhzZQ/sRRBBwxYjUy+A1jqZSmPZ+JVVUiWmDT861l+7OPy+nxw2iqG7Fp1E+jfhasDXo7OHHEKUFiFUh8AqZkEm7lLC46+1yWrnwF1rg0t7XJ5l079IlNW2Vf/WHGMml1Yq6MqtH7D4lcPCunhiJbQqOWhREfcsQ9VhRyDp9oQlW1uI6jWesH60JwgNScVZ/9xpG3fvsQ8C2QuUFUgjKQKSeM3b+gClIuGEdQT6docE0RGAa+im9/7ItkgAkoCUJK17KSEhzHKZoSDc1sRcSIiZUXfBBBxMQCU8FmRVTYetSwrdfBcZVZk6fKay+5iMvPXqGVlVU0d/XIrY+uYX99A81HOvnb00f1YxdmUPUkos8lH+EvdiSCQ8WqSF9S+OYjpXzm0zOYNWUq1vNUBHoGBuWab3ybBbNm8PV/+ChxRzjYdIT9LUd41QXnU1UWmYuFlLHvBw1tqsrKWHHafM48bT7nL1vKx793XQhBH6cl+YPAquqEygr51sev4S2vvpKYEzTwVMCPfA4xBdMEIZnJsu7ZHcyeMpkzT5uHtR7/cfOtsvVAHT/78ueZVTsRBTFiaO3s4oe/uJ5/vaifqlK0UJ0YRgtMuNlbJIS5qCLEXJcnj1bod3ZNllnTZ7B05iyWL5jPxR/+AO2dXazZ8qw8tWeX9g0Ps6FF2NMlrJgSNho08TDdns4fJ+KWEd4sj8SLPJTKslJcx5FMNt9z3QEqW9/xPdJDmVUl1Yl+lBsUFotIXIKe6n9aChKriWPExSdXI4oDOgD8s6j+XIWIxauCInh9wA8bnR8RuFtFVQJLPTFBQqNcxCQoWfhmvI5NeCOtmvaEe/cpVhO85pKzWbnoNPqGR/jBras4dOQow+kxfN8nIvydUBoA6Hw1jOuuECyH/KmvUb9LC8m0oT+pZLK5EDlEPns8qbpKJ0+YiCHoh/6jVXdz25o13P7tf+e1F5wXdJ6NaMnVizAwwcIOzaFXnHcOn3jHO+Qz3/u+emqL8axRhE3UKu983VW85corMAQNQYvZUIJQrxOiEDw1xrC/+Qgf/fZ39ZVnrZRffvmzuG6MmokTmVIzIV+PEu0LY5kMXcOWjG+IOVaCYtyoJX3EYxnOSz55AaqeljIsza0p9tc38ai1xF1XamsmsHTBPFaevlTfv2CurN+2nR27D+oTjciKKcFJ75ZOFHfGy4P6fS8dTE1pLYhznGumqJQl4sQcp2BzBttZCb6SqHTxVR9z4KOi/AxYrMIkCSDG5BNeL7SCGIlj4oqX00qBUZSvqm9/rka80fp+KpbUApRQaGyH6zhaIJ8p7B3hm8epmI7jxlCU0tPeqKXzr2KobZ06RqQzKWxrh/JYnMaWI7Jxxw6S6XSwG4Xv0hGDGsSJiU6pVBzxKESBo9pboxIrQ+JVYkprMWWTRRK1mFgl800t3zhrCmcsWpjfrRWhpqqSH3zmk7jGwXEC0+DqV72CqZMmsmz+/BClqtzxyBqO9vVxzV+9ibKSxPgqW8D3ff7yZRdy1yPL2Lh7N44Y8qE5RK1anTtzmrz7L67CdUyoWJLPB4kInlVueuAhstm0fvAvX4/EHU6bNYtPvO2tLJ49EzdWghH4yF9fjeflKIlH1q9ifY8FM6byxWs/z4zKLkrsADYzKHasGzvWhWYHwUsGQYsILZDHn4mUuRBXS1oEibko0DM4SPdzO3Xj7l1MqKikpqSSuBuTLW0eKd9qdRywKS2Zc4VgYpLcfwuKYMqnI+KEvk/wfM25fw0AADGSSURBVBrG0uKu0cDSGIefERCSmSHKYxOhzKwjYz8G+iuQWhHBqYnj92T+NBREVOh/tpOKpbVGlf/A2p8QKsexH41+8HxfLKpGRU5kM7qVsxEngVO7jPIz3omf6sXLpiWmwu4eQ681eEOD9A4PYFwT2PKSN/6Jskqug1QmNIAvSBynrAanciZu5XxM9Txxq+aoUzYVE58guKVB9MZmKReHSzWO9dJY3wvroYJoSkkslvcLVZUrzj+LK85bAeIEbOkqbNy1l/ojTbzn9a+hvKTkGMhXYHvXVlfzkbe/lZ3NTZocHo0mQlWtiMK73nAVS+bOxrcWTjBJ2VyOx7dswbce73rD64jFYGJFiXz6b98ahJsDC09cserG3MjsDx1xpTQR56JzLqBUcohxEScO1kO9JDY9gJ88ijfUhD/UjD/cgp/sCJgjPYv4BtcKAYwlfKqIb8vC4MCwDPiDIEabkg5HRmBlmSWbTWGzI5QteQu5/gPkuvfiVs3Jz03elghfpOsYHMcEahPtoErQX6odkt4AZadNZNq82se7W/u/hOq8ZR98Oc9++0FORqrwpCiIYwwVCyYaUblH0V0Ykx2tK+IgDSz+XESfLAKZbE7ValSUEG5OhWInUz4dZ8JCys98v5rSyfgjbWA9sh6ytUPIatBKDBtECMNChACxqyq+7yOuobq8jOpJ00ksWk7ppBW4ExchJbUqYsDPBLtmshOvd496Y114yS4kM8jQWJYvPJEhVj6N6679h4DxvRANAoJwplUb7nZBpAcJKiX/9cPvI5XJMKl6Ava4kz54Squir734Yt75mtfy89vvUmLB+P2cz2suPJ8PvOmNImLyeK/onI1oP8sScb537T+AqlQk4sEmkA/0BkaKEcGGlZz5ZDnCWM7jszf8jKHOBr7+6hJqqishUYNTNhm3YgamfBruxMVB8tbE0NwYfrJdvP4D5Lp2UpY5QGmiDz9MLJmCMZCvNTbGKEYY9oUD/SorJvvqez7Wy2BKJ1G+/P0kd/4cp3JG0bgLf4bF0FGIJrq+KpIRIDLexw4N0BX4YHcozHzuukeEuPnj7auTpiBqUMWq1Y2ei5pi1Y3nN/YMEto2IoymkuJ5OeJuSVFOIVwCqpjEBMqWvZdYzRnB3quqBpXBDHqgm4DtTRCNfO0oqe1AZXkZy+bM5YpLLuKV553FitmTKCmrQr003vBhvLZ1eIOH8UbbsWPdqtkR8LNBVAjFFchmhOaDQt1gGe9/w+t4+blnBz5AqMFpTzl0pIU5UydTWV6uSkhXSsDgMaW6EpFqbEB8WpyEG5dDSTjCZ9/9dhkYGODuDRuwKJecu4Kvf+KjTJ5YrUF4M+/PHgewnDmpFghOC8dIfn2CkMqkOXS0nXkzZlBRmiDi+TTG4WBTAw+s28D8RB9+lyU7pAFMRwzGcRG3DFMyAad8Gk71PNyJi3CrF5KY+1pK5r6G5ad38R8LW1m9ZQcbtm2jtasbz/OCPI8WApAi4Puwtxt984IoMRr4Z7Ha0yk78z2YRPVxwIEo4JXzrfhatMUIvqCjx05m8tAgQBZoOhlr+qQqyPCRvCl1vNYW3uioIJ6KxkWEwdEk6VyOstJSRAsZQYmy0k6C2LRziWAXYhwcx2hvEmnv9zFqQg8e8a1FVGXujOm89vJLeOMrXsEZ8+fhWzhytJmRxgc1l2zAH20Tm+rG5tKAxWpYuGRMfld2JEgwxsTl7FkVjCVqOdLeiZ4bqbDiGpdNu/fy0W98k3/5wHv0Pa9/LVYMew630Hy0nSvOO5uyRJDsyubSeL4N/JBjJkhQsapMrpnIFz70Ad1ad5CO3l4+8fa/Ztm82Xi+T9G2X7QeAgpUwVKSSIA45HyPR57ZQe2ECZx/+hIcUdY/u4OPffc6vvb3H+Vdr30VQb48YGloPNJK7YQqzpvpUZ4YwqofUpIKqI/mRvBzI/gjR9DOLYjEMIkKlfIZmIp5mNplLDvtXC457xIGBrpk/bM7uOeJ9WzbtY/hsTGcmBsVZCm+cqgLUjmhvEREHDf0awzxKecGJ2QYkh6/aIR0Nofn+XkSG1E8kOFAw0KVeB7leSWvBiCXf7EDCGlByhBhcHiE4bE0tdXV2KLkgVU/v8uMW0smhhiHnjHVkXRwelixuPEYK+Yv4C2veiWvvvAs4rESdh1u5as//xVb9uzDS3Xwn68ZYnaVBUywhUpAaZ3fb9WCcTGJCcSq5+JUn0ZFxVy+fMUSpHIOE0sN+NkwMBwQNs+bNo13vOZKzly0CBA839Prb71dHtu8hXu+/y3OWboE37f88JZV7Dl0mB989lPUVFVS1KCxKD/uUF5WKXGJYXy0urwSFQfw84dFfvsQIZXN8YUbfoprDN/4+DWUJOJ09vfwuetvYMncOdz8b/9MaSLBaTNn8bYrX8myefOKcv0W9TK8+RWXcdn5F2JGm6gc3k22rw4dbUbHOvFzqaCwy0Rx34AFyGaGsalBtHe/DjQ8wSc2TJJE1VxetvwMvfSs5Vz/2WulvqmFOx5fz5PPPUd3f39Q72eR7lFlLIdWVcQQN6GEMcMAeuaEeqS4Juh8pSEsLZnOaM7zKFCvkBUYgudfOU6NghCFL7UfZUSh1oAOjSbpHRzUBTOmCYAxDq2d3Rw41MSVF59HsUOLKjglWFyGcyJZY9RmfV2+dKG896+u1ouWL5fWjnZuWHUvT+/YRWtPD5lsFrUwb7JD3DU4TtBjL3C2QyyVk8CpmCmxSWdobPIK3AlLMWVTAopzb0wT2RHZ3lyvdxw8jJce4z1vfJ3UVFdj1bJgxmT+7UPvBTFiQV3HlXe97jVcdMbpLJgxI6jNUEtJaQnV1VUhivfEZrGgDA4PMjSWxFMrA8mUSqAgRZ8piBGhvLyMqMTKqmVqzUS+9P73UlNVSSIeRxUWzZnB16/5EGJcrA2SocPJJDfeez8WwyVnLuG806ZgJr+BskVXY/00/mA92e4dkuvdo/5IC5pLFrnMgBgcI5icpbe/X+v3dbN+0zapqixn2Wnz9FUXnc+7r/5Lefsb38jvHlvDA4+vk/6hYR2zjmSswbglmFjFOL8KAqDn6vVPsWDGJM5ceJpGjWyHR0fJeV7EumKANJGCnAI5JQoSIlkHFe0G5iOiyVSK5vZ2ufD0JYgqvrX6i3sfpLGpmcvPP1sSrluE2VUkVg5uOYPZfq2dXCtvvvQyLjvnHOpa27j2u9/lwKHDJMdSSOgwOmKwApqzWBuFACyKiymfTmzKWcSnX4JbswwTr0BzSbyRVjKdm/AG6pVUh0iqVx94cozrN2WIOYbBZJLPf+C9lMRcrC0qniJobPPyc8/iFeeeFaBqbcB6fc1b/kqsGuKOFk4PKSwNx3EZSSa56f4H6B0awKqyas1jcv6ShUybVKPjaNUCB42Ea/jKhz8IQMwR1PokHMM7Xntl5K8VIXADxKyIIev5/GjV3Xz35lvIpnN88pKYLn55JU7FFJzq+eLULCNWs4SyZe8DtXhDDWTbNkq24xn8kXawvhjHqDHg+So27eOIwTjoaDrFM3v3y9YDB6i5937OW7pMrjz3HM768Hy9d90GaWw9QNpmROKVSKxifOiYIOx937oN+H6Wn3zpc5TFg4ha30A/vto8fFlgQGDgZCYDX3AFUQuiMoJoM8KFEIQoDxxuxr4qWCRb9h3gljWPUllSSvfAsM6ZOkkIs8aiiolVQOkUpk515b0LX6cdne187rob6OjrBRP0G3ScArlbXrV8G7C0O2XEa5cQm/VK4tPOw5RMxKYHNNe1lWz3DryBBvyxTmwuqYKK6xgFw6vnCXftgo408rPf3UPMjfGJd7yFyrKSfA/DCF1kI3bpguLgmihEOR6daIJoG7sPNfHDW27n3jVrsWIRIzz45FMMDgzrp9//bi5ZuYK4Qz6DHmGO465DgG0M7HcVCcPBRRIa7o4RkuksP77zd1x/2+14uRynTbT6ugUpvFQKm+4i27NHlYfElFTjTlhAfOrZEp96PuXLP0jp4reTbd9MuuVR7FADaEayWYOXtaIaYOYC/y0wjvv7h3hkw1M8vnGTLp4zh8suOJuFc6dhYhugZAoSr5DxwzQMj45yuL2NAy1N+sBTm3j7FS9HVaWtt199a3Hy/aLlqMDgf4U8e9EpCFkfv8TxRNkX/ZNaZV/DIdI5H9Ty8zvvoburh9FECXsbG2Te9Cl4NkrQgbgJEjWLGc1t5df33Ss9PT3gR+C48FP5OQt2aV8siZISSmaeTcXZb8KpWY76KXJdO8h0PKO5/gPYVDf4OSKAZAD7MOpr0FJ56bRy3nHpZK7b0EU6m+W6W27jcNtRPvPed7J0/twgwBDthuP4liXEYdp8PjSIEDl4ns+BI0dYteZx7npyHa1HOwjxHwF2UlXX73iOfa0t+sbLLpV3XfVqVi5ZTEk8EdZ86Hhz7bgWAMHvjHEQMTS2HeUHv72N2x99lKznkSiN88FXTmbptA78XAZb8DWCAqvO7eS6dpBK3Ik7cSGJGZcQn3oBidmX4/XtkdTh+9T27wz8ZccJ4/OF+gEJQ7wW2N/SzMGONlkyZ7q+/RXl4lQtACcxbrTGCC3tHbS0HSU1lpYf3XybXnr6ImZOm6ltXd3BaWxMlAM4NKkklupJnwIHhFOkICNNA1QsrQVkF2gKSIgI9S2t9A0Ncailhcee2oyDIZVJ8/TO3bzukosYF9QUh/jE+Qx1rqK7ywS7VRHSr3i9+NaSiMd51aXnc81fvZkFZ8xHxjoYO3Azmc5n8EeOBiDF6Osm4iUKi07VCk45iannUnbaVfzdpXNZ1/kdnt27D88qdz72BDvrG3jXG17LX1x+GfOmT9OE60TI5ACvESICjAQF2L619I8k2VlXz0Mbn2bN5i20dncF5pAX9DWPJ+Jo1pLzc+BAb/8A/++eB3how1O86qILeNPlL+O8ZaczeUK1uCFwKqIvidApUWFZNudxpLNbVj+9id/ccz8Hm1tCtIjl4jPP5J0f/Ccqx/bLWP3vNNu7HzQ4vYorUGxmOK8sUjKJ2NTzSMy9kspzPi1zpuzlnMZH6NyxT7xsLthYjqtpB8d1sFZpO9IqmWSMxORlhD2/Ch8TYVdjI4PJURwR9jYc4p51m/m7v/kbWjs7NaI7CjNeB7rTObzePyMFIf8C9aBCL8osY0Q7+3vZWVevDz+1WQZTo7iOAyps3rOPgZFRJlZWBOZD6Kg71fMpLavEMBqitiX8PeFiCRbMkjlz+Ng7/opXXXI5LW3N9Gz7IaX92/EywyGdhkHF5AstIqQRqqpiJD71PEoW/o24k8/CxEqZ5bh86l3v5Jqvfp3R0SSOMTS2tvLVn/2KX9//kF688kwuPGMZS+bNoba6WuJusHOnPU8Hhkakse2o7qyrkx0H66lvbmFweASAsrJSZkyexNmLF3HR2SuZN3064udo7ellR0Mj2/bspbm1Q7v6B+S3Dz3MvY+vY9Gc2Zy//HTOXnY6p82aSW1VFYlYDBGjWd+jb2CAxrYOtuzdw+Y9e2g+2k4u4wXoX4Ls/Sff+XYmT5ouVmdQOeks0ocfItV4L6R7whyFFiVuA0W0Y734TatJt64jPnk55QvexLc+9y+8fPMz/OSWW6SxpVWN40SwywKVQMg164qltHIKbs2i46pnsjmPTbv24Pm+usaIFeXOtWs598yV2tbRKUFmBQGSqO5FhFTvyJ+XgoSzchRoRJgtiKYyGf3N/atlT30DTgjVNBgamlr0wOFmLjt7hfi+H65dH6d8GhMnzcdlJ35QRFOAhVvVkpI4b73qKvm7q9+sbUdb+cd//yaNTXvkV1eN6KJawJg8riXfezraddWKSVRTuvitJBb8hUiiOqiBUMX6OV574Xm8541v4Cer7gxRLIF6NXd00HS0nVUPP6bl5WWUJxISj8VUXEMmm2NkZFRHkmOSU4trDFUVFSxfuIDzlp3OKy44l3OXLGbm1CmUxBOgfoCUNC5Z39LZ0yPP1TWwcecuntm9R5ra2tnV0MBz9fXEHnpIy2IlUp4ooSQRR4whpz4jw6OaTKXEV4sRUTEGJ8gg4rgOH/6bq7n87JUFNHBigpQtexfxKWcxtvvnZHt252u0tMh6DU5bB/wMXtd2Wo8c4MdN53DV5a/j51/6DP951wNy74YNZL3cuOpJVcAqiRKomLESKZ1K8ZlnRGjt6mbbnn1IyPrjOIa6lmb+86676BscjAyFEFwi9ZxCOWUKEpaIJEE3A6+M/umJLVux1s9PqoAOj47K2m3PcslZZ1LsW0i8nNlLLqU0tpeRbKF3nrWWGVMm80/vfTcL58zl+7feymObNjMyPMrEEjTluePdg8JbB1SwFrd6LuUrryE27ULAHFfXEXcM1/7t2zjYfITHtzwTggvDbErAs8NockxGRkYpKYlLojRB3HGpnVDN0nlzmT9nlp61ZLGcuXAhi2fPZMrECcRD88Oq4nu58CEF8a04KLMmT9I5U6fwhssukf7hYeqPtLGroYF9hw7RcOQIHV29OpJMycDYKJ7nkc5mA8Y6Jb/hREhi3/f5i0su4SN/fXWQcS+qUQNwJ6+k4qJ/JvncT8i0rjvWCiqIBL5UaizDoxs2cfcTz3LVyy7kfVdfzYrly/nBb2/Wnr7+oF12oeJDystKqJx9ARi30J+NoI7mmT37ONLZmW+cCkIu67F644YwSSjRq9qD0HWK/PNgXk7VjXLtw8RnVAM8oso1QDUQQrjzkx+sSiM8sW07H/mbNzN5QmX+ZaoKUxeeT3XN3Qx3dBN837J0wXw+/f730nS0je999Wva0dsb9AR3HdRY8VU1SkMUYxYUJVCO06g4/59wa5eH4cdC2U70eavK1Noavvr3H6azt4e9DYdwjCH0N/KdLOOxGF/8uw9y2TkrSMRcKkrLqC4vp7KshFgs6B1nQ8yUZ23RNn0cDh8LYsPFVFtdxaUrzuCylcvJ+R6jyTEZGBlleGyMjKes376Db914I571IhhWHp/iq8+KRafxlQ99gJrKCqxGPCZF91QfUzaV8vM+CW6cbPOaAhG1FOYsKnhLZSxWDRmb474NG9l6sI73vPFN+sUPvp/rbr6VlqPtgZIGMQ8mz5hP9fQzNMCLhaF7EVLZLA9v2kw2l9XQr4oge+Q8L18PFEyHblTInYoEYSTPbwfEIsmMeFE8fy9wAAIGnnBzUCk6yI0xerClmS1796mRAlOeKtTWTGHmtOl5bq0lc+fKW19zJbetfli+c+Ov6ertC3b3sNlezoeUj8gJMMOi4FTMouL8a4uUI3hHEawkej+CYH2fM0+bz7c+/g/Mmz4NG9anR9cSEF8tU2pquPCMZZy5YJ7MmzZFJlSUi2Mc8T0f37cRE3uYGQ+fetzoxneKD9apYq3F930MQlVFBfOmT9OVCxfqxctPp6KsjFzOy1eKREO31sq8GdP5xsevCdpWh7D5cSn6AkkVJjGBirM/Rnz2yykwyh/zOQKyOC9qI20MnV09fPdXv+KhJzfwtitfJbOmTCEA+wZp2elTZ2ppWfW4zd+Ioa6llU2796gTKUd+JopmIKDC6wPZhAqjTX2cKjllCgKAb1FhANXHCHC4kUTLJFosMjaW5t6160lnoxBs8KYqy0pZMmcu1rNMrKzijKWL+M1DD7F2y9Yg3xHlfcN1m/NhODMuO1JIocXKKD/zfcQmrShSjqIvc9ymjvV9Lj97Jd/51MeZNXVqBGAM9EPB830aW1vxvBy+b0P28eiGMu6i4zMjBUUsXkTjC4gKo4poQa21ZDIZ9jY0YMOxRN+0vjJ9yiS+9Y8f5WVnrSA6jbTo6seZnmqR+ATKVl6DW3P6CbP/RpSxXEBQHQ0kIh1Zs3kLdz2xVlecvoTyirJ8odWcKZOJucUI28D4un/dRu3q6Y38jOgxZdwjKyIie0HrTlX+I/+sp/Jmo40DAQpXeUCVLoqqpI6pJ8IA67Y+y57GQ0H74nDXcx2Xs5ctJRaPqZfzdM3GTdra3oljzPhdMRRfRQdSoT+vhRSCqiU+5wrisy7/vRCQ4FInwF+qctUlF/Mfn/4kc6dNL9REhmmAA4cPSzqTkeJs77Hx6OIVkPeGfs/LL3zm+EMQERkaTbL/0KHQVg9ATAoyrbaGb3/877nq4gvGo2VVx913vMoEc+NUzKTszA+ISVRDQEYVkNWF/w2khZx3DAJXRNyYQ1N7Oxt37FANSYxd19XF8+ZoobQ4OHWOdPVw//oNeSzS7185alV1jRgzwrHJ0OdZTu0JQv5l70HYQBGTWmFTVUdU9hsxu3uGhsw96zaqF8I2Ij6qlYsXaU11NaPpFKlMJnCUNfQJZdyN1LfQNRr4hcV985zyGZQuvBox8d8zyuMb9BXD1I1xWDx3LjOmTil8QFBjROuamrV7YBAjpoBOjp5Rxg/xRFJowiDH3F+P2/ONMdrU0alNR9sxjhOdw6qK1lRVMXf6TBxn/DMWlmnxOKIrK0GLTJ/4tPNILHh9WPcueWsHhJ6xsCnq+J0tKvjR5FhK0qm0qK9SUVomi+fNK3Z4EOC+9Ru1sa3VuK5zyDHm10COY1kbApqAdhF5CFVGGwaev8V5Ajn1CpK1iJGsqNwJpI7ZFkWQnDFyg+M63zKG1P1r13Hw8GHCCm+sKvOnT5N5M2Zg1epxfGw6bnUJQMdIQKydN6VBEnOvxK2ef4IRFhbmsTt2tMs7xrB17z4+9NWvs2Xv3iAZGNwbg9DW3cPew81qwgx1sZJQGEPRD+NPkWO5PU4wi3mbVER4Zs9+BkZGtKAawb/vP9zER/79mzy5fUcQVQq/m2eFY7zSH6uOYCg57S9xqucGJmi4v1gVOkcjjFi+6VDxn3m4mfUt02prmD11SvhcQWOjlo4OveXB1fg5L+c45non5n4GkXXIcWtSUNZhOXiCyrPnXU65gow1D4b7jD4BbJaAxDBaPwaRfeKYBxJu/EGDWX3kaIe5ZfUafCXoBEPAN3XO6UsCWLTmc78qx5vvCtA+KmS8gjlhEjWamHlZ3rc5pmDtmJ1axl3MMYadDY3843e+x9Y9e49tLgVAKpPRddt34PlePm5mimsdIiTheEv7GAk+c+xZImGiM/qXkWSSJ7Zs1SLeqGilihjDgcNNXPvd63h61z4CRzgKXXP8TkLBD4rmxCmfTnzWK0P9CMaUs0rbSHEAg6i1R/hnobG7RVm6YD6TqirFWj+Ix4jR2x9fx4HmFuOIeSLuOLfkstkBEfkpkBw/DzKqcIcKuSh3cyrllCsIEDCkGxkE+YVCMpg0CBRF7xvuH+lIpVPJmON8x8Sclns2bJTdh4+EYVWLI8olK1dQEk+Mj/0U9rD8vmwEjo5K0F3KgGCJT1qGUzU7srvIZHMh8FBPuFijfzIitHb38sUbfsq+xkO4zvjp05BHUkRYu3W7HuloJ8o4tPX2M5LOnsiP4JjNd9zPRaceENw/nQ0aDjki7Kxv5Nn9+8UEeY/i+EQwZuNwuK2dz1//Uw62tBadJCcaRQE5nPU8UB9VK/GZl4lTPjUsElRGMqptw5LfkAqB4ChmXdhxjDGce/pSErGgkaIRdO+hJm5a/bDBSFM8Ef+30XR2QBCMsl5gB4QGg2JAN6uyXlUZO3TKUO55eUEUJHVoINpyVqOsDSYCUB3Asqa8vITJU2rp39e1NRaPf7u9tzf9i7t+J6lMSqNajnOWLJLZ06aioXLJ8fZB3iXpTqJtI9Hqd4hPP0/ELUOMoW9oiI07d4a5AfIp9mNFRMjkfL7/29t56rmd+URcweknv0yMiBxubZMHntoCToLhsRQ/uOl2uvr7x7U9y4/0RKfICYZhHJdHn97KfWvXIcaQVeF3T25gYHg4OkWj0RdK5wV1HKO76uv5xo2/0aFkqmiuxgeTC1FEw5Y9e+nsC6JLTvV8EtPPDYi6LNoxDB2jx+YSi5Gi0UwqVRVlnHv6EoJQlCGT8/jZXXdLS+vRZMxx/r1vd8czE6urcI1D1vcGFVZTiMWNodxohGH8k8PW/j+VF0RBADLDGUBGUP0R0E+4roxQJ2I4tKGOaefMoTxRepOLuf3+tRtY88x2jHHVWmXGpIlctOIMUdX/emkJjOVE6vtE1CrWKcepXgSAFZdfr36Mrr4+4o4zPlxQ+DpR1GX1ps3c9sijUeSSQDtP4FwoeNbn1kcfo7Wnn237DuqDa9fryPCAStF+Oy6GdYzjPP6HcAGrT3IsyY/uvEc7+of02QN1ev+69ePYGeUE3wyCCkZXb9zE7Y8+VjyA4/RQANcYBoeT/OqBNeTUAXFxJq0IqEQUGvuFweMYdfK2al7brCrzZ81k8dzZYq3FGKNrtu2Qe9dvtCWx2C9rq6punXX+PNq2HKZvb2eQv1LWgfSDGFGeFNXVqEY156dcXjAFyXUkg1SxypMod4UZ2r0lsVh/1L2o46EW0ulUsrKk9F/GMumHf3jbHXKkqxsjaNx19DUXX6QliZJ8dKoo55Y3q4Ug2rKnW/B8xSmdJE7ZZAw+67Zv56aHH2berDkBZLxokRYn8YwxdPUP8eNVdzE6lm/7fCJ/RwmRdY4YDjQ06o9/e6s+sO4p7RoZ1ObOnjA4VhTql2KDaPxFo4RewUcwjPme7j18mFWrH+Ynt66iq7c3qIA89hJFzlHwGEI2l9Of3XUPdUda1UR1+MfeNWyFN2/2LO7esI5HNz2FwcOtXohTUoMI7Os1ZP3fYy3mxx6M/2VnrWBSdTUihiOdXfzHb25hdDR558Sq8q+lM+l027bmY796CNU2VPtBvo8xw6qnNrRbLC+YggCMNvShhhzwfVXdg1I/kk6riRhHpwt/edXLSWbSbZVlZZ/YfbD+qetvWWXS2SyqwgXLz2TB7NlhF6ZQtKAY0f9EYH+vMJRRSVTPwCmtoaNvkG/98teMDAxTUz2BqPNs0dcKERkR7lu/UZ87cEDDAqhxypHP/0VI1qKx3PzAQ3L/uvV4amXLvv1BaJTjKWmOjyIds7uL4Ck0t3fg5XL85Pbf8ejmZ3Aip2LclyVSVi1WFGOMHG47yk0PPhzAXIoes6j0C1VlQmUl2WSG7/zyN7R2duFWzSZRM0dSOdjVldfz/L1F8kGS6BJaXlrCK847J+DW9S03rLrb7DxY/2BZPP7poeGxvvZnW0+wKnRQVY+g3O5iNojCaMPgqV+cobygCgLBq7TYOoEvA7uNCH0HuvK//9V3b2fxjGlkMpnG0ljsH+56/MmnVj2+XtS4TJ9Uy5UXnh92Djgu7BP1xcQIHBk2crAXnJJqEIebHnmMLQf2UZaIU+KaIidCii0lRITuwSFuf/RRcl4hiiKFrVeKorKRyRUYa0ZIZjMMJkcwCuu3Pacd/SME4d//LpRbuFEwDkPf8Ch7DzZgROgeHiSTy0lI6h19iMgNkfFHUT7/I8A9a9ezv6klCHqcyIsAjRmjCTemzx1q1F899AjWKUFKp1Lfa6WhPyAKzQcBj4syBDSpi+bM5qwlS9Va5c7H13HP+vWPVleUX+vG3KNf/+y/HveojmjA2gEPAD/M4XvD9b0v6Pp8wRVkpL6POA4uZrWDPOHK8UPa+tguLjtjGR2DQ3sGk8n3/fye++99es8BdRzD6y8+X2sqq8SqHtt6vOA1ijCaE13XYtS45bq7ro5f3/uAqqKxRCzkkzpxHltEWLd9ByEkv1h3IjjgCLCHkL6OcQcYRWaa0NDaysNPPUXIBs1YNheG9o+PYkV/SWWyKAG38O76epo6jgYJSBl3yoV/Foj5wr8XfSayvAxHe3q4e+06/OjkLcruR18QARMLEo+3rn5Et+/dA/FKnmwWBjMy7rQIv5Qt+lkBvfLC83RabS1bDtTrT++4a1VXT++HjvZ0Hf7n93+Ua9770ePmOjuQRayxrjU3uyr1cfuCL88XXkEABut7Gazv9Ybqe9ODdSfeMe6/40ne/vorEdcc2rZ370dvvPe+Gw8ebsqdtWi+ueSsM/O7feg5tCAcJZ97U0SVTe0uHdlqfvnAI9p6tAOj4FurfpGJOz5rKaQyWe5bt17TmcyxHxGUNPANVN8I3FlQDtE8fBEIWeo153nyy9/dw+HWVhw3wf0bN7N13/4CNL1YRUTwPI87Hl9L30iabC7H3Y8/QXJsLN8KopBQyX85yDOorlX0V0B2PIym4KCtfmoTbd09x0TVik4TDXr4CtDZ2cNPVt1DT7qEzZ3uiYA5SUFuAobDHIhMrp0or7/kAnOk/ah32+o1v9yyfds/xmJO66/f9nn+/mNfPOE7TnWNMnKoj6HG3vRgQy/9jT2neikeJ38SCvKHyu0/vReTqWDh1OndN99xz6ee3Lrtn3yVlne84SqpKC/NJ8iAe4HfUGTai6DNg45e90idrn56kzphY/F0OkMqm2U8MiqcHGOoP9LKlt17xlX3Bv8TH+HHiF4vjjkiIp8S9K4o3FrAHeYVRUyQ3ZYf3naXjKUzbN+9lx/+dhUj6RwiIZYsXH7GGNp6+7npwdV09fawdV8dDz+1SU/QT4Si51SU+1T5MMonRbkByB6btzciHG5t043P7SpKYI6bLMnksmTSGREF4zo8vu1ZvvNQHQf7neJmUhquoXUI3wOaEIyP5WXnnmPmzZzVv377s//2i1vv/MzK05f3Du/t4X3f+coLvYz+R/KiUhCAofpDND7TwAffevXox/7haz8eSWfffv7Kc548/4zl6vs+qpoT2IJyE0ozRdt61kNufXI7fQODYkxgpqQzWUaTo8eghAqy4dmd2tM/EPEyRb80gj4oyLcFk3Ya+kG0E+Ra4EEpALkiCGP+L8YxuuqxtfqbBx7U0dGkPrH9WZ7Ytp0oEBUlMEQMT27bwcFDh2lsaeZHd96lfcND0TiKpdh5ug/l74EmgSTI14DbKITLQoSJaCabY+3W7ZrJFZj9ChcTRsZSjKVSUfBBkukxVj21m7HMuESkAfpRvcF4XiNQpwoVJaXm1Rdd1GLckmt+cNNt3/7yNR8Y2fXk7hd66fyv5EWnIJH86obb+ea3P8vMGQu3zJo2891zpk77Zdx1PUFGBJodMQ0Id1CcwRICPqt8HbtIOpuVnnEJvOg3wlg6y4Znn8PPc2CFmUZlD8qXQfs0m2PQs/g5C9Chqp8B3UTxsitEklQETWcz+t2bbtVn9u8j6+f0l3ffQ9/gYMEhRxkaHeGetU+STmf55T0P6BNbt+GYcUo6Lssn8AjwSYQOawOWQkRHUL4qyFMiUV4viCMYgZ119XT2D4TEEoW5FYHewSFJZTIiYagjIi4puFj5aV2F6npbXqbAEaxSESvZXpFIvGvKgkvu/MrHPuJ/5Us/fKGXy/9aXrQKAvCFz30Hp3ouMy+/tP3p5579IqpPAsMI3TZYSzcS1DAXJ33zfgmBX6AtncdXcRoxdPT2caDpcLF5JSAjwNdVZL/6MHo4gD+MNQ7g2xwipkHhWmB/iBAoOkvyeF7p7R+gpaMDR4Rndu5l7dYd4X0Chpste/fzXEMdalQ37dxFNp3JRxHGJSAUg7Ie5R9F5IjNwVhDP2P1/YFzb0wzwmdQDoHmxyNiONrVzcGm5pDNZLy0tLeTyWbGA7UKNw1NK9kFfBdjsjadAaHXOGZgYHTkK+/8wpef+st3XsXVf/PxF3qZ/FHyolYQCHb6uMY51N7er/A9NRwWY9LGCDheg8BNIF7UeyP6WvR931rqWo5oACwsJAjFCHUtLXT392PyiTgxwAMI94My2jC+sm2sfgjf93CMux34EtAX3stDoyhXGDTIE0VDOpflzrVPMppKh3AMX+96bC0jI6PjRiuB5AjoN0OsErtQPqHCIS+ZY+xwYUyjB/tR32JizhbgW4KkKeQNSWUz7G44VJy5CRKrqtQ1txTIs6O5G8d+JxngpyI0+Z6NeoOkReRWY5zHShMl3H/roy/08vij5UWvIAAtO5twjUGF9YL8p6pmURDfBbhRYJ0GO94x3wwS3wcONzOSTBUSJ0FWn72NjaQz+V1URGgX4XoRSZefsI4ExhoGsNbHBL7I9wFPlAMC94+rWgpdeFXFEdEtu/fpnsYmjbkx3Xu4hbVbt6spoJyj4K2PcqOqbiHg42kGPiVGdlvPkmo9Hsw3Ut+HzfoAq4BHKTpNrcKBpmbNel7xuEim0uw93FQ4qcJgWb5uOYAT34/qbWqFXGsEzJL9Aj/01c8NHuh+oZfFSZE/CwUBGN7fi6s25yr3ONYOOmoR66FKlypfF+gset78gjBGpOloux7p7MJI1MRbyXkeB5tawr6e+fDxqrjjbjNi6Nrf8XvHMnKwFwUf9McCDwPtwGcFWSMqplAgHzLMiTAwNMz67dvIpMe45aGHtHugXwsOe0SvIHeJ8BWgG2UY5Z8z8ZK16vuMNQ783vFYzwdhBPQ6EekiYksGjnR0kkxnwkiCqBFDW1cvDS1HxtH3FIlBOYTqNxEZcZMpJCZI0sdBNorSYOwJrLIXqfzZKAjAwIF+Bg72ZgYO9vv9B/oYrh+MQqcbgJ+JFPUTCEWAvqEh2XGwLlo3IEIynaG1qys8VdQAR0W4Oed7tkr++2kL4C8yrPA9hX2e7zWBfg7YR7SLS/6GqoLuajysz+yv1wc2PpXvZiYRCAueRPULXjbdqzCmwg3A7YlM+r+tsks2DhBWcz0N3B3pmxGhd3BQh5Oj+Z70IoYdBw/S0z9QwGmJaOE0YUyUbyZi8edULYNtSXKjWUaaBxg82JMbqutl6AXOfp9M+bNSkBPJSF0v4ogV4SfAo8cB40E8z2P99h1EyUARw8hYht6hYUXyZs4jrjG7jQit+zr/2/sm6/vCFgi6BdVfihVEnD3A54EuVTUS1v4RIjb2H26R62+/W7r7B0ILLE/5vwflkyq0YFwH5WHgehW80fo/jOEj1TYMKr7AzUCXhCbnaGpMRkZH81G8jOfp+md3aM7LFTLlxbxL6G9VuTWbzZGs6/+D7v1ilj97BQHwraKqvah+GTgoiFOsJY4xsm3ffmlq7xDHOCJidDiZ1JHR0TChISkReSDnq++U/OHGQ7K+n9yAzXnDUucNY621WJ/VKN8A0gEneyF519rRwRObNwVNZzSfhOsF+RLG7MbzwYqP1Qew2q0nymn/HvFGclH28llgQ5RySWWyOjyWESFggW862s6mnbuIOCiLTg4Dsk6Vr4mQGvkzOiX+K3lJKMhYXV/A3iDuTgJQZA+Fo0RFRI9297B22w7EOCoijI6OaDqV0TAB3ugYZ6vrGPp2/M+cz0z3AOmOXrI9A4zW9WICjutfgtwUWjoSMd5Yaws5l6CSNYfyA1QfwlpGGwYYOzSgycb+dDIM5f5PxHHAR7MiPAp4IPjWl1Q2S4TSeXzLdtq6utXkwVaqwWlDHehnjZG2YtDmn7u8JBQEYLRhAOt5eBn/XuA7ChG4SiHAZD248WntHx5BUJKpFDkvF9k/T8+ePrUzHov90ePIpn0UxoBvIGyFsLd0McwluKsBHkT1R6jakYN//I49sLcHJ9CEzQgdQQ2WksvlEKB/aEQe2LABa30J+j9KqBwyAHxFxGxXhfQLVLz0QshLRkEAkg19uCWOBf2JwC8IyOsEUMcYfe7AQZ7cthXB4vme4AhixBPYcri1VZ3MH895mWkewPo+xpgjIP8CdBLy1IcfUQKEfr2ofBWRIXsSd2xjDEZMM8o+FFHfYjVorLlu+w6eO1gnIcshBJGzFKrfwOMu9ZWToagvJnlJKQjAyIFeQMZQ/hW4icDEEhEhOZbS396/WodHR4OmOMHxMSKOqXNjDu11Jye2P9YwEFzfOI+jfF9Vs0rEmCUCmlT4prqyS62SPIlkBTFxGBxNprDs0pDY2nVjDCUz3PzQIzqWShXKoFR90OsFfiSu+i8Vv6NYXnIKAkGeApEBkC8gch8gqohjDJv27JMnnt1DLFYCvgpov4h0ijHFPTX/+DEc6EW9rKra/xR4gqDMMHDMlXtRXYVn+UOjVH+oDDZ1U1ZWAg6HMHjGNZpwjT66abNu2rO70MYukN+K8k0gPXzw1PHh/inJS1JBAGIpH4RulE+p6iPRQTKWzfCzu+9lJJ0lVhJHLaPq+Un1Tn5dtOZ8xJhBhetAegEHOAR8DyRl+cOjVH+o+LmoCld6QLySkhJJptP87I47SY2ltAiScxvI51VkeLjupakcAM4ff4kXp6SG0iQmxFAxQ8DTIrIEYZERoaOrG0Fo7e4yY2OpowZ+A5rK9KZO6hhyAxncSaVYpMWoTgHOE/iauO59+D7J/2GU6g8RrVbipaWgOketvnViRVVsLJvliW1bQ+JDEYE7Qa8FuhVLtjd9Kl7Jn6S8ZBUEINufoXxiBeLKoIhsBTkTmG9VaWprI5VKo1Y7EW7BMWOZnrGTPoZcb4qS2lJFtQWREuAGrE2OPg/KAUAK4pPLQJkPvC2Xy8UaWlo05+eCYLPK/SJyLdDpZOIM/wlU9b2Q8pI1sSIZaOzBtQYfbQD9MPCwKKSzGbwgelSmqiX6PLKK+9ZilQZVPq+W7rC25PmWhAgm62U1nckIFl+CIrNr1OpR8YXBpo4//i4vcjl1PQr/hKWvrouqRRNQx2kU5SMq8gOBqwls8WoVmahK2/N1/1SApbLA4Cl54MC1mYCKG26RFuXXwOdAB0Zewj7HsfKSP0EiGW4YRLKKIm0oH0Pl/ymSU6QaZP6fCz61bN6EiKtnNkIMZQTlu6h+TtGBXPfJNyNfzPKS9kGOlcxAimzfGPFJpaPAkyAecDFouzjuE251jFz/i9thTUwuA6sOItegzAA+p9ZeBzKWrO/HS790YCR/iPzfCXICGa3rA9URVf+bYTRnhvW9KnFe/PuJIqjIpIBDTj+klhsR4yUb/vyRuf8b+fOwG54nqVhUA4qokSUERU/DyZOcuDvVUr64FpQa0JqMbxtjxiHV+OJ+pudTXvxb4vMo2f4UzsRSVOlVz2ZUBK//5OZCTrWUzooj4qXE1f54XEkeHHyhh/R/8n/yf/Jilf8PDMgU/k8s+/kAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTEtMjVUMDA6MDc6NDMrMDA6MDA188WjAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTExLTI1VDAwOjA3OjQzKzAwOjAwRK59HwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMS0yNVQwMDowNzo0MyswMDowMBO7XMAAAAAASUVORK5CYII=" alt="" width="43" height="43">
        <span><span class="brand-name">Shinobi</span><span class="brand-sub">Campus de tecnología</span></span>
      </a>
      <div>
        <div class="nav-label">Para estudiar</div>
        <nav class="nav" aria-label="Herramientas principales">
          ${sideLink('estudio','Mi campus','home','#/estudio')}
          ${sideLink('ruta','Plan de estudios','route','#/ruta')}
          ${sideLink('diccionario','Diccionario','book','#/diccionario')}
          ${sideLink('logros','Mis logros','check','#/logros')}
        </nav>
        <details class="nav-more" id="nav-more" ${navMoreOpen?'open':''}>
          <summary>Herramientas <span aria-hidden="true">⌄</span></summary>
          <nav class="nav" aria-label="Herramientas">
            ${sideLink('biblioteca','Biblioteca','notebook','#/biblioteca')}
            ${sideLink('cuaderno','Mi cuaderno','notebook','#/cuaderno')}
            ${sideLink('certificado','Certificado','check','#/certificado')}
            ${sideLink('ajustes','Preferencias','settings','#/ajustes')}
          </nav>
        </details>
      </div>
      <div class="side-progress">
        <div class="spread"><strong>Tu mapa</strong><span class="big tabular">${Math.round(mapProgress.done/mapProgress.total*100)}%</span></div>
        <div class="progress" style="margin:9px 0"><span style="width:${mapProgress.done/mapProgress.total*100}%"></span></div>
        <div class="small muted">${mapProgress.done} de ${mapProgress.total} actividades completadas</div>
        <div style="margin-top:11px"><a class="btn smallbtn" style="width:100%" href="${focusUrl(focusRecommended())}">Un pequeño paso ${icon('arrow')}</a></div>
      </div>
    </aside>
    <div class="workspace">
      <header class="topbar">
        <div class="flex">
          <button class="iconbutton mobile-menu" data-action="toggle-menu" aria-expanded="false" aria-controls="sidebar" aria-label="Abrir menú">${icon('menu')}</button>
          <div><strong class="small">Academia Shinobi</strong><div class="sub">${esc(titles[r.page]||'Aprendizaje')}</div></div>
        </div>
        <div class="topbar-right"><a class="lx-wallet" href="#/logros" title="Ver mi colección"><span id="lx-wallet-score">${deskScore().total}</span> pts</a>
          <input class="search" id="search" type="search" placeholder="Buscar una clase…" value="${esc(query)}" aria-label="Buscar temas">
          <button class="iconbutton" data-action="theme" title="Cambiar modo claro/oscuro" aria-label="Cambiar tema">${icon(state.theme==='dark'?'sun':'moon')}</button>
        </div>
      </header>
      <main class="page ${opts.narrow?'narrow':''}" id="page">${fieldTrail()}${simulationLessonLink()}${body}</main>
    </div>
  </div>`;
  document.documentElement.dataset.theme=state.theme;
  jrBindMenu();
  mountFieldPhoto(r);
  $('#nav-more').addEventListener('toggle',e=>{navMoreOpen=e.currentTarget.open;});
  $('[data-action="theme"]')?.addEventListener('click',()=>{state.theme=state.theme==='light'?'dark':'light';save();render();});
  $('#search').oninput=ev=>{
    query=ev.target.value;
    if(query.trim()&&router().page!=='ruta'){
      location.hash='#/ruta';
      requestAnimationFrame(()=>{const el=$('#search');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}});
    }else if(router().page==='ruta'){
      const cursor=ev.target.selectionStart;
      renderRoute();
      const el=$('#search');el?.focus();el?.setSelectionRange(cursor,cursor);
    }
  };
}

const introduction=(title,text,k='CAPÍTULO')=>`<div class="hgroup"><div class="kicker">${k}</div><h1>${esc(title)}</h1><p class="lead">${esc(text)}</p></div>`;

function heroGraphic(){
  return `<svg class="hero-graphic" viewBox="0 0 280 185" aria-hidden="true">
    <rect x="8" y="14" width="264" height="156" rx="18" fill="#122636" stroke="#2c536e" stroke-width="2"/>
    <text x="26" y="42" font-size="11" font-weight="800" fill="#63d9b8" font-family="sans-serif">PIZARRA PASO A PASO</text>
    <text x="26" y="72" font-size="15" fill="#eef8f6" font-family="monospace">1) 8  4  2  1</text>
    <text x="26" y="98" font-size="15" fill="#9eb8c7" font-family="monospace">2) 1  1  0  1₂</text>
    <line x1="26" y1="112" x2="215" y2="112" stroke="#335b75" stroke-width="1.5"/>
    <text x="26" y="138" font-size="16" font-weight="800" fill="#63d9b8" font-family="monospace">3) 8 + 4 + 1 = 13₁₀ ✓</text>
  </svg>`;
}

function tile(l){
  const done=!!state.complete[l.id];
  const isNext=l.id===nextId();
  const p=l.pre.filter(id=>!state.complete[id]);
  return `<button class="lesson-tile ${isNext?'is-next':''}" data-open="${l.id}">
    <div class="lesson-meta">
      <span><i class="dot ${done?'completed':isNext?'next':''}"></i><strong>${l.id.toUpperCase()}</strong> · ${l.minutes} min</span>
      <span class="pill ${done?'done':isNext?'warn':''}">${done?'✓ Completada':isNext?'Siguiente':p.length?'Base: '+p.join(', ').toUpperCase():'Disponible'}</span>
    </div>
    <strong>${esc(l.title)}</strong>
    <div class="small muted">${esc(l.why)}</div>
  </button>`;
}

function dueList(){
  const now=Date.now();
  return Object.entries(state.due||{}).filter(([id,arr])=>Object.hasOwn(byId,id)&&Array.isArray(arr)).flatMap(([id,arr])=>Array.isArray(arr)?arr.filter(x=>x&&Number.isFinite(x.at)&&!x.done&&x.at<=now).map(x=>({id,at:x.at})):[]).filter(x=>byId[x.id]).sort((a,b)=>a.at-b.at);
}
function schedule(id){
  const now=Date.now();
  state.due[id]=[1,3,7,14].map(day=>({at:now+day*86400000,done:false}));
  save();
}
function extraHeader(l){
  const needed=l.pre.filter(id=>!state.complete[id]);
  return needed.length?`<div class="prereq"><strong>💡 Antes de empezar, conviene tener clara la base:</strong> ${needed.map(id=>`<a href="${lessonUrl(id)}">${esc(id.toUpperCase())} · ${esc(byId[id]?.title||id)}</a>`).join(' · ')}.</div>`:'';
}

function renderLesson(id, tab=undefined){
  const l=byId[id];
  if(!l){navigate('#/ruta');return;}
  if(jrLastLesson!==id){
    jrLastLesson=id;boardStep=0;boardShowAll=false;simStep=0;extraExercise=null;
    simLang=id.startsWith('e')?'py':id.startsWith('c')?'pasos':'c';
  }
  if(tab!==undefined)lessonPart=tab;
  state.last=id;state.stagePages['lesson-'+id]=lessonPart;save();
  const parts=['1. Comprender','2. Tablero paso a paso','3. Explorar en vivo','4. Practicar','5. Explicar'];
  let section='';
  if(lessonPart===0)section=lessonTheory(l);
  if(lessonPart===1)section=lessonExample(l);
  if(lessonPart===2)section=lessonExplorer(l);
  if(lessonPart===3)section=lessonExercises(l);
  if(lessonPart===4)section=lessonRecall(l);

  shellView(`<div class="reader">
    <div class="spread small">
      <a href="#/ruta/${jrTopicForLesson(id).id}" class="tag">← Volver al tema del mapa</a>
      <span class="pill ${state.complete[id]?'done':''}">${state.complete[id]?'✓ Clase completada':'En estudio'}</span>
    </div>
    <div class="kicker" style="margin-top:16px">${esc(jrTopicForLesson(id).title)} · CLASE ${esc(l.id.toUpperCase())} · ${l.minutes} MIN</div>
    <h1>${esc(l.title)}</h1>
    <p class="lead">${esc(l.why)}</p>
    <div class="focus-link-strip"><span>¿Prefieres empezar con algo pequeño?</span><a class="btn outline smallbtn" href="${focusUrl(id)}">Una idea · tres preguntas →</a></div>
    ${extraHeader(l)}
    <div class="btn-row"><a class="tag small" href="#/desafio/${jrTopicForLesson(id).id}">Desafío de este tema →</a></div>
    ${jrLessonResources(l)}
    ${['h2','i1','j2'].includes(l.id)?cafeBanner():''}
    <details class="scratchpad">
      <summary><span>📝 Bloc de apuntes rápidos de esta clase</span><span class="small muted">Se guarda automáticamente</span></summary>
      <div class="scratchpad-body">
        <textarea id="quick-note" placeholder="Anota aquí tus fórmulas, reglas o dudas mientras estudias esta lección...">${esc(state.notes[id]||'')}</textarea>
      </div>
    </details>
    <nav class="lesson-progress" aria-label="Fases de la clase">
      ${parts.map((t,i)=>`<button class="lesson-tab ${i===lessonPart?'selected':''} ${i<lessonPart?'complete':''}" data-part="${i}">${t}</button>`).join('')}
    </nav>
    <section class="reading-card">${section}</section>
    <div class="step-actions">
      <button class="btn outline" data-step="prev" ${lessonPart===0?'disabled':''}>← Fase anterior</button>
      <span class="small muted tabular">Fase ${lessonPart+1} de 5</span>
      <button class="btn" data-step="next" ${lessonPart===4?'disabled':''}>Siguiente fase →</button>
    </div>
  </div>`,{narrow:true});

  $('#quick-note')?.addEventListener('input',ev=>{state.notes[id]=ev.target.value;save();});
  $$('[data-part]').forEach(b=>b.onclick=()=>{lessonPart=+b.dataset.part;renderLesson(id);});
  $$('[data-step]').forEach(b=>b.onclick=()=>{lessonPart=Math.min(4,Math.max(0,lessonPart+(b.dataset.step==='next'?1:-1)));renderLesson(id);window.scrollTo(0,0);});
  bindLessonSection(l);
}

function renderBlock(b){
  const [k,s]=b;
  if(k==='h')return `<h3>${esc(s)}</h3>`;
  if(k==='tip')return `<div class="alex-tip"><div class="alex-tip-title">💡 Para tener en cuenta</div><div>${inline(s)}</div></div>`;
  if(k==='trap')return `<div class="alex-trap"><div class="alex-trap-title">⚠️ ¡Ojo con la trampa!</div><div>${inline(s)}</div></div>`;
  if(k==='bridge'){
    const [left,right]=s.split('|Python:');
    return `<details class="jr-source"><summary>Comparar esta idea en C y Python</summary><div class="bridge-grid"><div class="bridge-col"><span>En C</span>${esc((left||'').replace(/^C:\s*/,''))}</div><div class="bridge-col"><span>En Python</span>${esc((right||'').replace(/^Python:\s*/,'').replace(/\\n/g,'\n'))}</div></div></details>`;
  }
  return `<p>${inline(s)}</p>`;
}

function lessonTheory(l){
  const x=l.editorial;
  return `<div class="reader-body">
    <div class="chapter-n">FASE 01 / COMPRENDER DESDE CERO</div>
    <h2>La idea clara antes de operar</h2>
    <p class="muted">Empieza por las palabras del ejemplo. Si ya las conoces, puedes cerrar este apartado.</p>
    ${lessonVocabulary(l)}${['h1','h2','j2'].includes(l.id)?'<p class="jr-try"><a href="#/taller/direccion">Primera vez en redes · entender IP, puerto, socket, TCP y UDP paso a paso →</a></p>':''}
    ${x.blocks.map(renderBlock).join('')}
    ${l.peek?`<details class="context"><summary class="tag" style="cursor:pointer">👀 Vistazo rápido en código (solo para ir reconociéndolo)</summary><p style="margin-top:10px"><code>${esc(l.peek)}</code></p></details>`:''}
    <div class="explain"><strong>Punto de control antes del tablero:</strong> ¿Podrías resumir con tus propias palabras cuál es la regla principal que acabamos de ver? Si ya la tienes clara, pasa al ejemplo resuelto paso a paso.</div>
  </div>`;
}

function lessonExample(l){
  const x=l.editorial;
  const steps=x.example.steps;
  const visibleCount=boardShowAll?steps.length:Math.min(steps.length,boardStep+1);
  return `<div class="reader-body">
    <div class="chapter-n">FASE 02 / TABLERO PASO A PASO</div>
    <h2>Observa cómo se resuelve sin saltos</h2>
    <p><strong>Ejercicio modelo:</strong> ${esc(x.example.problem)}</p>
    <div class="visual-plate">${drawVisual(l)}</div>
    <div class="chalkboard">
      <div class="chalkboard-head">
        <span class="chalkboard-title">📐 Pizarra guiada · ${boardShowAll?'Todos los pasos visibles':`Paso ${visibleCount} de ${steps.length}`}</span>
        <div class="btn-row">
          <button class="board-btn" id="board-toggle-all">${boardShowAll?'Modo paso a paso':'Ver pizarra completa'}</button>
        </div>
      </div>
      ${steps.slice(0,visibleCount).map((t,i)=>`
        <div class="board-step ${(!boardShowAll&&i===visibleCount-1)?'current':''}">
          <span class="num">${i+1}</span>
          <div><strong>${esc(t[0])}</strong><p>${esc(t[1])}</p></div>
        </div>
      `).join('')}
      <div class="board-controls">
        <div class="btn-row">
          <button class="board-btn" id="board-prev" ${boardShowAll||visibleCount<=1?'disabled':''}>← Paso anterior</button>
          <button class="board-btn primary" id="board-next" ${boardShowAll||visibleCount>=steps.length?'disabled':''}>${visibleCount>=steps.length?'✓ Tablero completado':'Siguiente paso →'}</button>
        </div>
        ${visibleCount>=steps.length&&!boardShowAll?`<button class="board-btn" id="board-reset">Repetir desde el paso 1</button>`:''}
      </div>
    </div>
    <div class="explain"><strong>💡 Conclusión clave del ejercicio:</strong> ${esc(x.example.lesson)}</div>
  </div>`;
}

function lessonExplorer(l){
  let body='';
  const id=l.id;
  if(['b3','b4','b5'].includes(id)) body=bitsExplorer();
  else if(id==='a6') body=powersExplorer();
  else if(id==='a7') body=decimalPlaceExplorer();
  else if(id==='a1'||id==='a2'||id==='a3'||id==='a4'||id==='a5') body=mathExplorer(id);
  else if(id==='b1'||id==='b2') body=logicExplorer(id);
  else if(/^[cde][1-4]$/.test(id)) body=codeDebuggerExplorer(id);
  else if(id==='g1') body=hardwareExplorer();
  else if(id==='g2') body=chmodExplorer();
  else if(id==='h1') body=cidrExplorer();
  else if(id==='h2') body=networkChoice(id);
  else if(id==='i1') body=networkChoice(id);
  else if(id==='i2') body=wiresharkExplorer();
  else if(id==='j1') body=sqlExplorer();
  else if(id==='j2') body=cloudExplorer();

  return `<div class="chapter-n">FASE 03 / EXPLORAR Y MANIPULAR</div>
    <h2>Experimenta en vivo antes de los ejercicios</h2>
    <p class="lead">Toca los botones, cambia valores y observa qué pasa por dentro. No hay nota aquí: es tu mesa de pruebas.</p>
    ${body}`;
}

function bitsExplorer(){
  return `<div class="visual-plate">
    <div class="spread">
      <h3>Tarjetas binarias interactivas</h3>
      <div class="btn-row">
        <button class="chip ${binaryWidth===4?'active':''}" data-bwidth="4">4 bits (Nibble)</button>
        <button class="chip ${binaryWidth===8?'active':''}" data-bwidth="8">8 bits (1 Byte / Octeto IP)</button>
      </div>
    </div>
    <p class="small muted">Haz clic sobre cada tarjeta para encender (1) o apagar (0) su bit y ver cómo se suma su valor posicional.</p>
    <div class="posrow" id="bits-container"></div>
    <div class="card" style="text-align:center;margin-top:14px">
      <div class="small muted">Número binario representado</div>
      <strong class="tabular" style="font-size:28px;color:var(--primary)" id="bits-value"></strong>
      <div class="tabular" style="font-size:15px;margin-top:4px" id="bits-sum"></div>
    </div>
    <div class="btn-row" style="margin-top:14px">
      <button class="btn outline smallbtn" data-bits="0">Apagar todas (0)</button>
      <button class="btn outline smallbtn" data-bits="10">Mostrar 10</button>
      <button class="btn outline smallbtn" data-bits="13">Mostrar 13</button>
      <button class="btn outline smallbtn" data-bits="random">🎲 Número aleatorio</button>
    </div>
  </div>`;
}

function drawBits(){
  const node=$('#bits-container');if(!node)return;
  const weights=binaryWidth===8?[128,64,32,16,8,4,2,1]:[8,4,2,1];
  while(binaryBits.length<binaryWidth)binaryBits.unshift(0);
  if(binaryBits.length>binaryWidth)binaryBits=binaryBits.slice(-binaryWidth);
  node.innerHTML=weights.map((w,i)=>`<button class="bitcard ${binaryBits[i]?'active':''}" data-toggle-bit="${i}" aria-pressed="${!!binaryBits[i]}">
    <div class="bulb">${binaryBits[i]?'● ON':'○ OFF'}</div>
    <strong class="tabular">${binaryBits[i]}</strong>
    <small class="tabular">Peso ${w}</small>
  </button>`).join('');
  const bits=binaryBits.join('');
  const amount=binaryBits.reduce((a,b,i)=>a+b*weights[i],0);
  $('#bits-value').textContent=bits+'₂';
  const activeTerms=weights.map((w,i)=>binaryBits[i]?w:null).filter(x=>x!==null);
  $('#bits-sum').textContent=(activeTerms.length?activeTerms.join(' + '):'0')+' = '+amount+'₁₀';
  $$('[data-toggle-bit]').forEach(b=>b.onclick=()=>{binaryBits[+b.dataset.toggleBit]=1-binaryBits[+b.dataset.toggleBit];drawBits();});
}

function powersExplorer(){
  return `<div class="visual-plate">
    <h3>Escalera interactiva de Potencias de 2</h3>
    <p class="small muted">Pulsa los botones para subir o bajar el exponente y ver por qué 2⁰ = 1.</p>
    <div id="pow-display" class="card" style="text-align:center;margin:14px 0"></div>
    <div class="btn-row" style="justify-content:center">
      <button class="btn outline smallbtn" id="pow-down">÷ 2 (Bajar exponente)</button>
      <button class="btn smallbtn" id="pow-up">× 2 (Subir exponente)</button>
    </div>
  </div>`;
}

function decimalPlaceExplorer(){
  return `<div class="visual-plate">
    <h3>Descomponedor posicional decimal</h3>
    <p class="small muted">Escribe cualquier número entre 0 y 999 para ver cuánto aporta cada columna:</p>
    <input class="answer" id="dec-place-in" type="number" min="0" max="999" value="507" style="max-width:180px">
    <div id="dec-place-out"></div>
  </div>`;
}

function hardwareExplorer(){
  return `<div class="visual-plate">
    <h3>Simulador CPU ↔ RAM ↔ SSD</h3>
    <p class="small muted">Prueba qué pasa con tus datos en cada componente al trabajar y al apagar el equipo:</p>
    <div class="btn-row" style="margin:12px 0">
      <button class="btn outline smallbtn" data-hw="open">1. Abrir editor</button>
      <button class="btn outline smallbtn" data-hw="type">2. Escribir sin guardar</button>
      <button class="btn outline smallbtn" data-hw="save">3. Guardar (Ctrl+S)</button>
      <button class="btn danger smallbtn" data-hw="off">4. Apagar PC</button>
    </div>
    <div id="hw-state" class="cards">
      <div class="card"><strong>CPU</strong><p class="small muted" style="margin-top:6px">En reposo esperando instrucciones.</p></div>
      <div class="card"><strong>RAM (Volátil)</strong><p class="small muted" style="margin-top:6px">Vacía (sin programas abiertos).</p></div>
      <div class="card"><strong>SSD (Persistente)</strong><p class="small muted" style="margin-top:6px">Contiene el sistema Linux y tus archivos guardados.</p></div>
    </div>
  </div>`;
}

function chmodExplorer(){
  const u=chmodBits[0]*4+chmodBits[1]*2+chmodBits[2]*1;
  const g=chmodBits[3]*4+chmodBits[4]*2+chmodBits[5]*1;
  const o=chmodBits[6]*4+chmodBits[7]*2+chmodBits[8]*1;
  const sym=['r','w','x','r','w','x','r','w','x'].map((c,i)=>chmodBits[i]?c:'-').join('');
  const groups=[['Propietario (u)',0],['Grupo (g)',3],['Otros (o)',6]];
  return `<div class="visual-plate">
    <h3>Calculadora Visual de Permisos Linux (chmod)</h3>
    <p class="small muted">Marca o desmarca r (4), w (2) y x (1) para cada grupo y mira cómo se calcula el número octal:</p>
    <div class="cards" style="margin-top:12px">
      ${groups.map(([label,off])=>`<div class="card">
        <strong>${label}</strong>
        <div style="margin-top:10px;display:grid;gap:6px">
          <label class="choice" style="margin:0;padding:7px 10px"><input type="checkbox" data-cbit="${off}" ${chmodBits[off]?'checked':''}> Leer (r = 4)</label>
          <label class="choice" style="margin:0;padding:7px 10px"><input type="checkbox" data-cbit="${off+1}" ${chmodBits[off+1]?'checked':''}> Escribir (w = 2)</label>
          <label class="choice" style="margin:0;padding:7px 10px"><input type="checkbox" data-cbit="${off+2}" ${chmodBits[off+2]?'checked':''}> Ejecutar (x = 1)</label>
        </div>
      </div>`).join('')}
    </div>
    <div class="card" style="text-align:center;margin-top:14px">
      <div class="small muted">Comando equivalente</div>
      <strong class="tabular" style="font-size:26px;color:var(--primary);font-family:var(--mono)">chmod ${u}${g}${o} archivo.sh</strong>
      <div class="tabular" style="font-family:var(--mono);margin-top:4px">ls -l → -${sym}</div>
    </div>
    <div class="btn-row" style="margin-top:12px">
      <button class="btn outline smallbtn" data-cpreset="755">Preset 755 (scripts)</button>
      <button class="btn outline smallbtn" data-cpreset="644">Preset 644 (documentos)</button>
      <button class="btn outline smallbtn" data-cpreset="600">Preset 600 (privado)</button>
    </div>
  </div>`;
}

function cidrExplorer(){
  const hostBits=32-cidrPrefix;
  const total=Math.pow(2,hostBits);
  const usable=hostBits>=2?total-2:0;
  return `<div class="visual-plate">
    <h3>Visualizador de 32 bits IPv4 y Prefijo CIDR</h3>
    <label class="small">Prefijo de red seleccionado: <strong>/${cidrPrefix}</strong> (Red: ${cidrPrefix} bits · Hosts: ${hostBits} bits)</label>
    <input type="range" id="cidr-range" min="16" max="30" value="${cidrPrefix}" style="width:100%;margin:10px 0">
    <div class="cidr-bits">
      ${Array.from({length:32},(_,i)=>`<span class="cbit ${i<cidrPrefix?'net':'host'}">${i<cidrPrefix?'R':'H'}</span>`).join('')}
    </div>
    <div class="cards">
      <div class="card"><strong>Bits de Host</strong><div class="tabular" style="font-size:22px;font-weight:800;color:var(--mint)">32 − ${cidrPrefix} = ${hostBits}</div></div>
      <div class="card"><strong>Direcciones totales</strong><div class="tabular" style="font-size:22px;font-weight:800">2<sup>${hostBits}</sup> = ${total}</div></div>
      <div class="card"><strong>Hosts utilizables</strong><div class="tabular" style="font-size:22px;font-weight:800;color:var(--primary)">${total} − 2 = ${usable}</div></div>
    </div>
  </div>`;
}

function wiresharkExplorer(){
  const layers=[
    ['Ethernet (14 B)','Contiene direcciones MAC origen y destino de la tarjeta de red local.'],
    ['IPv4 (20 B)','Contiene dirección IP origen e IP destino para enrutar entre redes.'],
    ['TCP (20 B)','Contiene puerto origen, puerto destino (ej. 23 Telnet) y secuencia.'],
    ['Datos TCP (1 B)','Este byte es la carga útil de TCP. Wireshark indica TCP Segment Len: 1.'],
    ['Relleno (5 B)','El relleno se añade al final de la trama. El ejemplo tiene 60 bytes capturados sin los 4 bytes de comprobación final (FCS).']
  ];
  return `<div class="visual-plate">
    <h3>Inspector de Trama Wireshark (Length = 60 vs tcp.len = 1)</h3>
    <p class="small muted">Haz clic en cada bloque del paquete para ver qué parte corresponde a cabeceras y cuál es el dato útil:</p>
    <div class="pkt-bar">
      ${layers.map((ly,i)=>`<button class="pkt-seg ${pktLayer===i?'active':''}" data-pkt="${i}"><strong>${ly[0]}</strong></button>`).join('')}
    </div>
    <div class="explain"><strong>${layers[pktLayer][0]}:</strong> ${layers[pktLayer][1]}</div>
  </div>`;
}

function sqlExplorer(){
  const rows=[{id:1,nombre:'Ana',edad:17},{id:2,nombre:'Bruno',edad:20},{id:3,nombre:'Carla',edad:25}];
  const match=r=>sqlMode==='all'?true:sqlMode==='gt20'?r.edad>20:r.edad>=18;
  const queryText=sqlMode==='all'?'SELECT nombre FROM clientes;':sqlMode==='gt20'?'SELECT nombre FROM clientes WHERE edad > 20;':'SELECT nombre FROM clientes WHERE edad >= 18;';
  return `<div class="visual-plate">
    <h3>Simulador Visual de Consulta SQL</h3>
    <div class="btn-row" style="margin:10px 0">
      <button class="chip ${sqlMode==='ge18'?'active':''}" data-sql="ge18">WHERE edad >= 18</button>
      <button class="chip ${sqlMode==='gt20'?'active':''}" data-sql="gt20">WHERE edad > 20</button>
      <button class="chip ${sqlMode==='all'?'active':''}" data-sql="all">Sin WHERE (todas)</button>
    </div>
    <div class="sim-console" style="margin-bottom:12px">${queryText}</div>
    <table class="truth">
      <thead><tr><th>id</th><th>nombre (SELECT)</th><th>edad</th><th>¿Pasa el WHERE?</th></tr></thead>
      <tbody>
        ${rows.map(r=>`<tr class="${match(r)?'row-hit':''}"><td>${r.id}</td><td><strong>${r.nombre}</strong></td><td>${r.edad}</td><td>${match(r)?'✓ Sí entra':'✗ Descartada'}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function cloudExplorer(){
  const models={
    onprem:['On-Premise (Tu propio servidor)',['Aplicaciones y Datos','Sistema Operativo y Parches','Servidores Virtuales','Hardware físico y Red'],[]],
    iaas:['IaaS (Ej. VM en la nube)',['Aplicaciones y Datos','Sistema Operativo invitado (Linux)','Firewall y actualizaciones del SO'],['Hipervisor y Servidores físicos','Red y centro de datos']],
    paas:['PaaS (Plataforma gestionada)',['Tu Código y tus Datos'],['Sistema Operativo y Parches','Runtime, Servidores y Hardware']],
    saas:['SaaS (Software terminado)',['Configuración de tu cuenta y uso'],['Aplicación completa','Sistema Operativo, Servidores y Red']]
  };
  const [title,you,prov]=models[cloudModel];
  return `<div class="visual-plate">
    <h3>Responsabilidad compartida en la Nube</h3>
    <div class="btn-row" style="margin:10px 0">
      ${Object.entries(models).map(([k,v])=>`<button class="chip ${cloudModel===k?'active':''}" data-cloud="${k}">${k.toUpperCase()}</button>`).join('')}
    </div>
    <h4>${title}</h4>
    <div class="cards two">
      <div class="card" style="border-color:var(--mint)"><strong>🧑 Administras TÚ</strong><ul style="margin:8px 0 0;padding-left:18px">${you.map(x=>`<li class="small">${x}</li>`).join('')}</ul></div>
      <div class="card" style="border-color:var(--primary)"><strong>☁️ Administra el PROVEEDOR</strong><ul style="margin:8px 0 0;padding-left:18px">${prov.length?prov.map(x=>`<li class="small">${x}</li>`).join(''):'<li class="small muted">Nada (todo corre por tu cuenta)</li>'}</ul></div>
    </div>
  </div>`;
}

/* Exercises & Extra Random Practice (Phase 4) */
function lessonExercises(l){
  const tasks=l.editorial.tasks;
  const graded=tasks.filter(t=>t[0]!=='open').length;
  const correct=tasks.filter((t,i)=>state.practice[`${l.id}#${i}`]?.correct).length;
  return `<div class="chapter-n">FASE 04 / PRACTICAR POR NIVELES</div>
    <h2>Ejercicios escalonados (de fácil a reto)</h2>
    <p class="muted">Resuelve primero por tu cuenta en papel o mentalmente. Si te equivocas o pides pista, te mostramos el razonamiento paso a paso.</p>
    <div class="context"><p><strong>Tu avance en esta clase:</strong> <span id="jr-graded-count">${correct}</span> de ${graded} ejercicios comprobables resueltos. Completa al menos 2 (incluyendo uno de los 3 primeros) para registrar la clase como completada.</p></div>
    ${['b1','b2'].includes(l.id)?'<p class="jr-try">En los ejercicios de sí/no, 1 significa verdadero y 0 significa falso. También puedes escribir «sí» o «no».</p>':''}
    <details class="jr-source"><summary>Ver un ejemplo resuelto antes de practicar</summary><p>${esc(l.editorial.example.problem)}</p><ol>${l.editorial.example.steps.map(([a,b])=>`<li><strong>${esc(a)}</strong> ${esc(b)}</li>`).join('')}</ol></details>
    ${tasks.map((t,i)=>taskView(l,t,i)).join('')}
    <div class="card soft" style="margin-top:22px">
      <div class="spread">
        <div><strong>🎲 ¿Quieres practicar un ejercicio extra similar?</strong><div class="small muted">Comprueba la idea de esta clase en otro caso.</div></div>
        <button class="btn outline smallbtn" id="gen-extra">Generar ejercicio extra</button>
      </div>
      ${extraExercise?`<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)">
        <strong>${esc(extraExercise.q)}</strong>
        <div class="btn-row" style="margin-top:8px">
          <input class="answer" id="extra-in" style="max-width:200px;margin:0" placeholder="Tu resultado" value="${esc(extraExercise.user||'')}">
          <button class="btn smallbtn" id="check-extra">Comprobar</button>
        </div>
        ${extraExercise.checked?`<div class="feedback ${extraExercise.ok?'':'warn'}"><strong>${extraExercise.ok?'✓ ¡Excelente!':'Revisa el cálculo:'}</strong><div>${esc(extraExercise.expl)}</div></div>`:''}
      </div>`:''}
    </div>`;
}

function getTaskEntry(l,i){return state.practice[`${l.id}#${i}`]||{};}

function taskView(l,t,i){
  const [type,q,ans,h0,expl]=t;
  const hint=type==='open'?'Escribe tu hipótesis y un ejemplo. Después compara tu explicación con los criterios.':type==='choice'?'Compara cada opción con la regla que vimos en la Fase 1 y recuerda evitar la trampa típica.':h0;
  const k=`${l.id}#${i}`, s=getTaskEntry(l,i), val=String(state.drafts[k]??''), choices=type==='choice'?ans:null;
  let input='';
  if(type==='num'||type==='text')input=`<input class="answer" data-field="${i}" value="${esc(val)}" placeholder="Escribe tu respuesta aquí..." aria-label="Respuesta al ejercicio ${i+1}">`;
  else if(type==='choice')input=`<div role="radiogroup">${choices.map((opt,j)=>`<label class="choice"><input type="radio" name="choice-${l.id}-${i}" data-field="${i}" value="${j}" ${val===String(j)?'checked':''}><span>${esc(opt)}</span></label>`).join('')}</div>`;
  else input=`<textarea class="answer large" data-field="${i}" placeholder="Escribe tu procedimiento paso a paso con tus propias palabras...">${esc(val)}</textarea>`;

  const feedback=s.checked?`<div class="feedback ${s.correct||s.open?'':'warn'}">
    <strong>${s.open?'📋 Rúbrica de autoevaluación':s.correct?'✓ ¡Correcto! Buen razonamiento.':'✗ Todavía no coincide — revisemos por qué:'}</strong>
    <div>${esc(s.open?ans:s.correct?expl:(s.message||hint))}</div>
    ${s.correct||s.open?'':`<button class="hint" data-action="reveal" data-task="${i}">Ver solución completa paso a paso</button><div id="expl-${i}" hidden style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1)">${esc(type==='choice'?`Respuesta correcta: ${ans[t[3]]}. ${expl}`:expl)}</div>`}
  </div>`:'';

  return `<article id="task-${i}" class="task ${s.checked?(s.open?'':s.correct?'correct':'wrong'):''}">
    <div class="spread">
      <span class="kicker">EJERCICIO ${i+1} DE ${l.editorial.tasks.length}</span>
      <span class="pill ${s.correct?'done':''}">${s.correct?'✓ Resuelto':'Pendiente'}</span>
    </div>
    <h3>${esc(q)}</h3>
    ${input}
    <div class="task-actions">
      ${type==='open'?`<button class="btn smallbtn" data-check="${i}">Ver criterios de revisión</button><button class="btn outline smallbtn" data-copy="${i}">Copiar para revisar</button>`:`<button class="btn smallbtn" data-check="${i}">Comprobar respuesta</button>`}
      <button class="hint" data-hint="${i}">💡 Pedir pista</button>
    </div>
    <div id="hint-${i}" class="context" style="margin-top:12px" ${state.hints?.[k]?'':'hidden'}><p><strong>Pista:</strong> ${esc(hint)}</p></div>
    ${feedback}
  </article>`;
}

function bindLessonSection(l){
  if(lessonPart===1){
    const steps=l.editorial.example.steps;
    $('#board-toggle-all')?.addEventListener('click',()=>{boardShowAll=!boardShowAll;renderLesson(l.id,1);});
    $('#board-prev')?.addEventListener('click',()=>{boardStep=Math.max(0,boardStep-1);renderLesson(l.id,1);});
    $('#board-next')?.addEventListener('click',()=>{boardStep=Math.min(steps.length-1,boardStep+1);renderLesson(l.id,1);});
    $('#board-reset')?.addEventListener('click',()=>{boardStep=0;renderLesson(l.id,1);});
  }
  if(lessonPart===2){
    bindJuniorExplorer(l.id);drawBits();
    $$('[data-bwidth]').forEach(b=>b.onclick=()=>{binaryWidth=Number(b.dataset.bwidth);drawBits();
      $$('[data-bwidth]').forEach(el=>{const active=Number(el.dataset.bwidth)===binaryWidth;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});});
    $$('[data-bits]').forEach(b=>b.onclick=()=>{
      const maxVal=(1<<binaryWidth)-1;
      const v=b.dataset.bits==='random'?Math.floor(Math.random()*(maxVal+1)):Number(b.dataset.bits);
      const weights=binaryWidth===8?[128,64,32,16,8,4,2,1]:[8,4,2,1];
      binaryBits=weights.map(w=>(v&w)?1:0);
      drawBits();
    });
    // Powers explorer
    let powExp=3;
    const renderPow=()=>{
      const el=$('#pow-display');if(!el)return;
      const val=Math.pow(2,powExp);
      const mult=powExp===0?'1 (la base 2 elevada a 0 vale 1)':Array(powExp).fill('2').join(' × ')+' = '+val;
      el.innerHTML=`<div class="small muted">Exponente actual</div><strong style="font-size:32px;color:var(--primary)">2<sup>${powExp}</sup> = ${val}</strong><div class="small" style="margin-top:6px">${mult}</div>`;
    };
    renderPow();
    $('#pow-up')?.addEventListener('click',()=>{powExp=Math.min(8,powExp+1);renderPow();});
    $('#pow-down')?.addEventListener('click',()=>{powExp=Math.max(0,powExp-1);renderPow();});

    // Decimal place explorer
    const renderDecPlace=()=>{
      const inp=$('#dec-place-in'), out=$('#dec-place-out');if(!inp||!out)return;
      const n=inp.valueAsNumber;if(!Number.isInteger(n)||n<0||n>999){out.textContent='Escribe un entero entre 0 y 999.';return;}
      const c=Math.floor(n/100), d=Math.floor((n%100)/10), u=n%10;
      out.innerHTML=`<div class="posrow"><div class="poscell"><small>Centenas (×100)</small><strong>${c}</strong><small>${c*100}</small></div><div class="poscell"><small>Decenas (×10)</small><strong>${d}</strong><small>${d*10}</small></div><div class="poscell"><small>Unidades (×1)</small><strong>${u}</strong><small>${u}</small></div></div><p class="small" style="text-align:center"><strong>${c*100} + ${d*10} + ${u} = ${n}</strong></p>`;
    };
    renderDecPlace();
    $('#dec-place-in')?.addEventListener('input',renderDecPlace);

    // Discount explorer
    const renderDisc=()=>{
      const rp=$('#rng-p'), rd=$('#rng-d'), out=$('#disc-out');if(!rp||!rd||!out)return;
      const p=Number(rp.value), d=Number(rd.value);
      $('#lbl-p').textContent=p; $('#lbl-d').textContent=d;
      const rebaja=(p*d/100), final=p-rebaja;
      out.innerHTML=`<div class="posrow"><div class="poscell"><small>Precio Original</small><strong>R$ ${p}</strong></div><div class="poscell"><small>Descuento (${d}%)</small><strong style="color:var(--warning)">− R$ ${rebaja}</strong></div><div class="poscell"><small>Precio Final</small><strong style="color:var(--mint)">R$ ${final}</strong></div></div>`;
    };
    renderDisc();
    $('#rng-p')?.addEventListener('input',renderDisc);
    $('#rng-d')?.addEventListener('input',renderDisc);

    // Code debugger simulator
    $$('[data-simlang]').forEach(b=>b.onclick=()=>{simLang=b.dataset.simlang;simStep=0;renderLesson(l.id,2);});
    $('#sim-next')?.addEventListener('click',()=>{simStep++;renderLesson(l.id,2);});
    $('#sim-reset')?.addEventListener('click',()=>{simStep=0;renderLesson(l.id,2);});

    // Hardware simulator
    const hwStates={
      open:['Ejecuta el binario del editor.','Carga el editor en RAM (ocupando memoria activa).','Lee el programa desde el SSD sin borrarlo.'],
      type:['Procesa tus teclas al instante.','Guarda tus párrafos nuevos SOLO en RAM (¡peligro si se apaga!).','Todavía tiene la versión vieja sin tus cambios nuevos.'],
      save:['Ordena escribir el archivo al disco.','Mantiene el documento abierto y sincronizado.','¡Guardado! Ahora el SSD conserva todos tus cambios.'],
      off:['Apagada (sin energía).','¡Borrada por completo! Todo lo no guardado se perdió.','Intacto: conserva todo lo que guardaste antes de apagar.']
    };
    $$('[data-hw]').forEach(b=>b.onclick=()=>{
      const s=hwStates[b.dataset.hw];
      $('#hw-state').innerHTML=`<div class="card"><strong>CPU</strong><p class="small muted" style="margin-top:6px">${s[0]}</p></div><div class="card"><strong>RAM (Volátil)</strong><p class="small muted" style="margin-top:6px">${s[1]}</p></div><div class="card"><strong>SSD (Persistente)</strong><p class="small muted" style="margin-top:6px">${s[2]}</p></div>`;
    });

    // Chmod explorer
    $$('[data-cbit]').forEach(cb=>cb.onchange=()=>{chmodBits[+cb.dataset.cbit]=cb.checked?1:0;renderLesson(l.id,2);});
    $$('[data-cpreset]').forEach(b=>b.onclick=()=>{
      const code=b.dataset.cpreset;
      chmodBits=code.split('').flatMap(d=>{const n=Number(d);return [(n&4)?1:0,(n&2)?1:0,(n&1)?1:0];});
      renderLesson(l.id,2);
    });

    // CIDR explorer
    $('#cidr-range')?.addEventListener('input',e=>{cidrPrefix=Number(e.target.value);
      const host=e.target.closest('.visual-plate'),temp=document.createElement('div');temp.innerHTML=cidrExplorer();
      for(const sel of ['label','.cidr-bits','.cards'])host.querySelector(sel).innerHTML=temp.querySelector(sel).innerHTML;});

    // Wireshark packet layers
    $$('[data-pkt]').forEach(b=>b.onclick=()=>{pktLayer=+b.dataset.pkt;renderLesson(l.id,2);});

    // SQL mode
    $$('[data-sql]').forEach(b=>b.onclick=()=>{sqlMode=b.dataset.sql;renderLesson(l.id,2);});

    // Cloud model
    $$('[data-cloud]').forEach(b=>b.onclick=()=>{cloudModel=b.dataset.cloud;renderLesson(l.id,2);});
  }
  if(lessonPart===3){
    $$('[data-field]').forEach(el=>{
      const edit=()=>{
        const i=Number(el.dataset.field),key=l.id+'#'+i;
        state.drafts[key]=el.value;
        if(state.practice[key]?.checked){
          delete state.practice[key];
          const card=el.closest('.task');card.querySelector('.feedback')?.remove();
          card.classList.remove('correct','wrong');const pill=card.querySelector('.pill');pill.classList.remove('done');pill.textContent='Pendiente';
          $('#jr-graded-count').textContent=l.editorial.tasks.filter((_,idx)=>getTaskEntry(l,idx).correct).length;
        }
        save();
      };
      el.addEventListener(el.type==='radio'?'change':'input',edit);
    });
    $$('[data-check]').forEach(b=>b.onclick=()=>checkTask(l,+b.dataset.check));
    $$('[data-hint]').forEach(b=>b.onclick=()=>{$(`#hint-${b.dataset.hint}`).hidden=false;state.hints=state.hints||{};state.hints[`${l.id}#${b.dataset.hint}`]=true;save();});
    $$('[data-action="reveal"]').forEach(b=>b.onclick=()=>{const e=$(`#expl-${b.dataset.task}`);e.hidden=!e.hidden;});
    $$('[data-copy]').forEach(b=>b.onclick=()=>copyForReview(l,+b.dataset.copy));
    $('#gen-extra')?.addEventListener('click',()=>{extraExercise=makeExtraProblem(l.id);renderLesson(l.id,3);});
    $('#check-extra')?.addEventListener('click',()=>{
      if(!extraExercise)return;
      const val=$('#extra-in')?.value||'';
      const num=parseNumeric(val);
      extraExercise.user=val;
      extraExercise.checked=true;
      extraExercise.ok=extraExercise.text?String(val).trim().toLowerCase()===String(extraExercise.ans).toLowerCase():Number.isFinite(num)&&Math.abs(num-extraExercise.ans)<0.0001;
      renderLesson(l.id,3);
    });
  }
  if(lessonPart===4){
    $('#review-note').value=state.academy.junior.reflections[l.id]??state.notes[l.id]??'';
    $('#review-note').oninput=ev=>{state.academy.junior.reflections[l.id]=ev.target.value;save();};
    $('#copy-review').onclick=()=>copyReview(l);
    $('#finish').onclick=()=>finish(l);
    $('#back-to-practice').onclick=()=>renderLesson(l.id,3);
  }
}

function parseNumeric(v){
  let s=String(v??'').trim().replace(/^R\$\s*/i,'').replace(/\s*(reais|bytes|bits|°C)$/i,'').trim();
  if(/^[+-]?\d{1,3}(?:\.\d{3})+,\d+$/.test(s))s=s.replaceAll('.','');
  else if(/^[+-]?\d{1,3}(?:,\d{3})+\.\d+$/.test(s))s=s.replaceAll(',','');
  return parseFocusNumber(s);
}
function normalText(s){return String(s).replace(/^0b/i,'').replace(/[\s_]/g,'').toLowerCase();}

function checkTask(l,i){
  const t=l.editorial.tasks[i], val=String(state.drafts[`${l.id}#${i}`]??'');
  if(t[0]==='open'){
    state.practice[`${l.id}#${i}`]={checked:true,correct:false,open:true};
    save();notify('Criterios de revisión mostrados.');
    return renderLesson(l.id,3);
  }
  let correct=false;
  const ans=t[2];
  if(t[0]==='num'){let n=parseNumeric(val);if(['b1','b2'].includes(l.id)&&[0,1].includes(ans)){const w=academyFold(val.trim());if(['si','verdadero','verdadera'].includes(w))n=1;if(['no','falso','falsa'].includes(w))n=0;}correct=Number.isFinite(n)&&Math.abs(n-ans)<0.0001;}
  if(t[0]==='text'){correct=normalText(val)===normalText(ans);}
  if(t[0]==='choice'){correct=String(val)===String(t[3]);}
  const k=`${l.id}#${i}`;
  state.practice[k]={checked:true,correct,message:correct?'':t[0]==='choice'?'Esa opción cae en una confusión habitual. Revisa la pista o despliega la solución razonada.':t[3]};
  save();renderLesson(l.id,3);
  document.getElementById(`task-${i}`)?.scrollIntoView({behavior:'smooth',block:'center'});
}

function lessonRecall(l){
  const correct=l.editorial.tasks.filter((t,i)=>getTaskEntry(l,i).correct).length;
  const first3=l.editorial.tasks.slice(0,3).some((t,i)=>getTaskEntry(l,i).correct);
  const ready=correct>=2&&first3;
  const done=!!state.complete[l.id];
  return `<div class="chapter-n">FASE 05 / EXPLICAR PARA DOMINAR</div>
    <h2>La prueba final: explícalo tú</h2>
    <p>Si puedes explicarlo con sencillez sin mirar los apuntes, ya lo aprendiste de verdad. Responde estas preguntas clave:</p>
    <div class="visual-plate"><ol style="margin:0;padding-left:20px">${l.editorial.recall.map(q=>`<li style="margin:10px 0;font-weight:600">${esc(q)}</li>`).join('')}</ol></div>
    <h3>Tu resumen con tus palabras</h3>
    <p class="small muted">Anota la regla principal, cómo se resuelve un ejemplo y qué trampa debes evitar:</p>
    <textarea class="notes" id="review-note" placeholder="Escribe aquí tu explicación (se guarda automáticamente en Mi cuaderno)..."></textarea>
    <div class="btn-row" style="margin-top:12px"><button class="btn outline smallbtn" id="copy-review">Copiar mi explicación para revisarla en el chat</button></div>
    <hr class="divider">
    <div class="explain"><strong>Registro de práctica:</strong> ${correct} de ${l.editorial.tasks.filter(t=>t[0]!=='open').length} ejercicios comprobables correctos. ${ready?'¡Listo! Ya cumples el criterio para registrar esta clase como completada y programar sus repasos espaciados.':'Resuelve al menos 2 ejercicios (uno de los 3 primeros) para desbloquear el registro de clase completada.'}</div>
    <div class="btn-row">
      <button class="btn mint" id="finish" ${!ready&&!done?'disabled':''}>${done?'✓ Reforzar y reprogramar repasos':'✓ Registrar clase completada'}</button>
      <button class="btn outline" id="back-to-practice">Volver a los ejercicios</button>
    </div>`;
}

function finish(l){
  state.complete[l.id]=Date.now();
  schedule(l.id);
  save();notify('Clase completada y repasos programados.');
  navigate(fieldTrail()?'#/ruta':'#/ruta/'+jrTopicForLesson(l.id).id);
}

async function copyText(text){
  try{await navigator.clipboard.writeText(text);notify('Copiado al portapapeles.');}
  catch{const area=document.createElement('textarea');area.value=text;document.body.append(area);area.select();document.execCommand('copy');area.remove();notify('Texto listo para pegar.');}
}
function copyForReview(l,i){
  const t=l.editorial.tasks[i];
  copyText(`Clase: ${l.title} (${l.id.toUpperCase()}).\nEjercicio: ${t[1]}\nMi respuesta:\n${state.drafts[`${l.id}#${i}`]||'(sin escribir)'}\nPor favor corrígeme paso a paso.`);
}
function copyReview(l){
  copyText(`Repaso de ${l.title} (${l.id.toUpperCase()}).\nMi explicación:\n${state.academy.junior.reflections[l.id]??state.notes[l.id]??'(sin notas)'}\nDime si mi explicación es clara o qué detalle me falta.`);
}

function viewPractice(){
  const list=lessons.filter(l=>practiceFilter==='Todas'||l.stage===practiceFilter), due=dueList();
  shellView(`
    ${introduction('Taller de ejercicios y repasos','La memoria se consolida volviendo a resolver problemas después de unos días. Aquí tienes tus repasos programados y el acceso directo a los ejercicios de cada tema.','PRÁCTICA ESPACIADA')}
    <div class="academy-related"><strong>Prácticas con un entorno que responde</strong><p>Aplica los conceptos en ${ACADEMY.rooms.length} salas con ${ACADEMY.rooms.reduce((n,r)=>n+r.steps.length,0)} tareas comprobables.</p><div class="btn-row"><a class="btn outline smallbtn" href="#/salas">Abrir salas prácticas →</a><a class="btn outline smallbtn" href="#/proyectos">Crear un proyecto →</a></div></div>
    <div style="margin-bottom:20px">${focusReviewCard()}</div>
    <div class="card">
      <div class="spread"><strong>Repasos espaciados disponibles</strong><span class="pill ${due.length?'warn':'done'}">${due.length} pendientes</span></div>
      <p class="muted small" style="margin:8px 0 14px">Se activan automáticamente a los 1, 3, 7 y 14 días de dominar cada lección.</p>
      ${due.length?due.slice(0,12).map(r=>`<div class="spread" style="padding:11px 0;border-top:1px solid var(--line)"><a class="tag" href="${lessonUrl(r.id)}">${esc(r.id.toUpperCase())} · ${esc(byId[r.id].title)}</a><button class="btn outline smallbtn" data-review="${r.id}">✓ Repaso hecho</button></div>`).join(''):'<div class="small muted">¡Al día! No tienes repasos vencidos hoy.</div>'}
    </div>
    <div class="section-title"><h2>Ir directo a los ejercicios por módulo</h2></div>
    <div class="toolbar">
      <button class="chip ${practiceFilter==='Todas'?'active':''}" data-practice="Todas">Todos</button>
      ${STAGES.map(s=>`<button class="chip ${practiceFilter===s?'active':''}" data-practice="${esc(s)}">${esc(s.split(' · ')[1])}</button>`).join('')}
    </div>
    <div class="lesson-grid">
      ${list.map(l=>{
        const solved=l.editorial.tasks.filter((t,i)=>state.practice[`${l.id}#${i}`]?.correct).length;
        return `<button class="lesson-tile" data-practice-open="${l.id}">
          <div class="lesson-meta"><span><strong>${l.id.toUpperCase()}</strong></span><span class="pill ${solved===l.editorial.tasks.length?'done':''}">${solved}/${l.editorial.tasks.length} resueltos</span></div>
          <strong>${esc(l.title)}</strong>
          <span class="small muted">${esc(l.why)}</span>
        </button>`;
      }).join('')}
    </div>
  `);
  bindFocusReviews();
  $$('[data-practice]').forEach(b=>b.onclick=()=>{practiceFilter=b.dataset.practice;viewPractice();});
  $$('[data-practice-open]').forEach(b=>b.onclick=()=>{pendingPart=3;navigate(lessonUrl(b.dataset.practiceOpen));});
  $$('[data-review]').forEach(b=>b.onclick=()=>{const a=state.due[b.dataset.review]||[],t=a.find(q=>!q.done&&q.at<=Date.now());if(t)t.done=true;save();viewPractice();});
}

const dbName='aula-clara-cuaderno-local';
function db(){return new Promise((res,rej)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('photos'))r.result.createObjectStore('photos',{keyPath:'id'});};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function photos(){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos').objectStore('photos').getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function addPhoto(file,id){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos','readwrite').objectStore('photos').put({id:crypto.randomUUID?.()||String(Date.now()),lesson:id,file,created:Date.now()});r.onsuccess=res;r.onerror=()=>rej(r.error);});}
async function rmPhoto(id){const d=await db();return new Promise((res,rej)=>{const r=d.transaction('photos','readwrite').objectStore('photos').delete(id);r.onsuccess=res;r.onerror=()=>rej(r.error);});}

let noteLesson='b3';
function viewNotebook(){
  shellView(`
    ${introduction('Mi cuaderno de estudio','Todos los apuntes que escribes dentro de las lecciones se centralizan aquí. También puedes guardar fotos de tus ejercicios hechos a mano en papel.','CUADERNO PERSONAL')}
    <div class="card">
      <label class="small muted" for="note-lesson">Selecciona la lección</label>
      <select class="answer" id="note-lesson">${noteCatalog().map(l=>`<option value="${l.id}" ${noteLesson===l.id?'selected':''}>${esc(l.id.toUpperCase())} · ${esc(l.title)}</option>`).join('')}</select>
      <label class="small muted" for="note-text">Tus apuntes y fórmulas</label>
      <textarea class="notes" id="note-text" placeholder="Escribe aquí tus notas, ejemplos propios o dudas..."></textarea>
      ${state.academy.junior.reflections[noteLesson]?`<details class="jr-source"><summary>Mi explicación final</summary><p>${esc(state.academy.junior.reflections[noteLesson])}</p></details>`:''}
      <div class="btn-row" style="margin-top:14px">
        <button class="btn outline smallbtn" id="copy-note">Copiar apuntes</button>
        <button class="btn smallbtn" id="open-noted">Ir a esta lección →</button>
      </div>
      <hr class="divider">
      <label class="btn outline smallbtn" for="photo-upload">📷 Adjuntar foto de cuaderno en papel</label>
      <input type="file" accept="image/*" id="photo-upload" hidden>
      <p class="short-note" style="margin-top:10px">Las fotos se almacenan localmente en tu navegador.</p>
      <div id="photo-gallery" class="photos"></div>
    </div>
  `);
  $('#note-lesson').onchange=e=>{noteLesson=e.target.value;viewNotebook();};
  $('#note-text').value=state.notes[noteLesson]||'';
  $('#note-text').oninput=e=>{state.notes[noteLesson]=e.target.value;save();};
  $('#copy-note').onclick=()=>copyText(state.notes[noteLesson]||'');
  $('#open-noted').onclick=()=>navigate(noteCatalog().find(l=>l.id===noteLesson)?.url || '#/cuaderno');
  $('#photo-upload').onchange=async e=>{
    const f=e.target.files?.[0];if(!f)return;
    if(f.size>8*1024*1024){notify('Selecciona una imagen menor de 8 MB.');return;}
    try{await addPhoto(f,noteLesson);notify('Foto guardada en tu cuaderno local.');refreshPhotos();}
    catch{notify('No fue posible guardar la imagen.');}
  };
  refreshPhotos();
}
async function refreshPhotos(){
  const container=$('#photo-gallery');if(!container)return;
  try{
    const ps=(await photos()).filter(p=>p.lesson===noteLesson);
    if(!ps.length){container.innerHTML='<div class="small muted">Aún no hay fotos adjuntas en este tema.</div>';return;}
    container.innerHTML='';
    ps.forEach(p=>{
      const d=document.createElement('div');
      const u=URL.createObjectURL(p.file);
      d.innerHTML=`<img alt="Foto de apuntes"><button class="btn outline smallbtn" style="margin-top:6px;width:100%">Eliminar foto</button>`;
      d.querySelector('img').src=u;
      d.querySelector('img').onclick=()=>window.open(u,'_blank');
      d.querySelector('button').onclick=async()=>{if(confirm('¿Eliminar esta fotografía local?')){await rmPhoto(p.id);refreshPhotos();}};
      container.append(d);
    });
  }catch{container.innerHTML='<div class="small muted">No se pudieron cargar las fotos locales.</div>';}
}

const commands={
  help:'Comandos disponibles: pwd, ls, ls -l, cd, mkdir, cat apuntes.txt, chmod 755 saludo.py, ip addr, ss -lnt, free -h, clear.',
  pwd:'/home/estudiante',
  ls:'apuntes.txt  laboratorio/  saludo.py',
  'ls -l':'-rw-r--r-- 1 estudiante estudiante 123 apuntes.txt\ndrwxr-xr-x 2 estudiante estudiante 4096 laboratorio\n-rw-r--r-- 1 estudiante estudiante  85 saludo.py',
  'cat apuntes.txt':'Regla de oro chmod:\nr (leer) = 4 | w (escribir) = 2 | x (ejecutar) = 1\n755 = rwxr-xr-x',
  'free -h':'              total        used        free      available\nMem:          7.7Gi       2.1Gi       4.2Gi       5.2Gi\nSwap:         2.0Gi          0B       2.0Gi',
  'ip addr':'1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: enp0s3: <UP> mtu 1500\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global enp0s3',
  'ss -lnt':'State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port\nLISTEN  0       128     127.0.0.1:8765       0.0.0.0:*'
};
function labResponse(c){
  state.academy.freeTerminal??=academyFreshModel('libre');
  const result=academyTerminal(state.academy.freeTerminal,c);
  if(c.trim()==='clear')term=[];
  save();return result.output;
}
function viewLab(){
  shellView(`
    ${introduction('Terminal segura de práctica','Familiarízate con la lectura de comandos Linux y redes sin riesgo de tocar archivos reales de tu computadora.','LABORATORIO SIMULADO')}
    <div class="cards two">
      <div class="card">
        <h3>Comandos rápidos de prueba</h3>
        <p class="small muted">Haz clic en cualquier botón para ejecutarlo en la consola y observar su salida simulada:</p>
        <div class="btn-row">
          <button class="btn outline smallbtn" data-lab="pwd">pwd</button>
          <button class="btn outline smallbtn" data-lab="ls -l">ls -l</button>
          <button class="btn outline smallbtn" data-lab="free -h">free -h</button>
          <button class="btn outline smallbtn" data-lab="ip addr">ip addr</button>
          <button class="btn outline smallbtn" data-lab="ss -lnt">ss -lnt</button>
          <button class="btn outline smallbtn" data-lab="cat apuntes.txt">cat apuntes.txt</button>
        </div>
      </div>
      <div class="card">
        <h3>Cómo leer las salidas</h3>
        <p class="small muted">• En <code>ip addr</code>, <code>127.0.0.1/8</code> es tu interfaz local (loopback) y <code>/24</code> es el prefijo de red.<br>• En <code>ss -lnt</code>, <code>LISTEN</code> indica un puerto TCP esperando conexiones locales.</p>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="terminal" id="terminal-output"></div>
      <form id="term-form" style="margin-top:12px;display:flex;gap:8px">
        <input class="terminal-entry" id="term-input" placeholder="Escribe un comando (ej. help, ip addr, chmod 600 apuntes.txt)" autocomplete="off">
        <button class="btn" type="submit">Ejecutar</button>
      </form>
    </div>
  `);
  const draw=()=>{$('#terminal-output').textContent=term.join('\n\n');$('#terminal-output').scrollTop=$('#terminal-output').scrollHeight;};
  const exec=c=>{const a=labResponse(c);term.push('$ '+c+(a?'\n'+a:''));if(term.length>30)term=term.slice(-30);draw();};
  draw();
  $('#term-form').onsubmit=e=>{e.preventDefault();const v=$('#term-input').value;if(!v.trim())return;$('#term-input').value='';exec(v);};
  $$('[data-lab]').forEach(b=>b.onclick=()=>exec(b.dataset.lab));
}

function viewSources(){
  shellView(`
    ${introduction('Fuentes de las clases','Documentación y referencias del currículo original. La biblioteca ampliada incluye recomendaciones, pautas de lectura y plataformas de práctica.','CONSULTA EXTERNA')}<div class="btn-row" style="margin-bottom:24px"><a class="btn outline" href="#/biblioteca">Abrir libros y recursos →</a></div>
    <div class="source-grid">${data.refs.map(([name,description,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗<small>${esc(description)}</small></a>`).join('')}</div>
  `);
}

function downloadJSON(){
  const blob=new Blob([JSON.stringify({...state,v:2},null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='aula-clara-progreso.json';
  document.body.append(a);a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  a.remove();
}
function validImport(v){return isRecord(v)&&[1,2].includes(v.v)&&isRecord(v.complete)&&isRecord(v.answers)&&['notes','status','due','practice','drafts','stagePages','focus','academy'].every(k=>v[k]===undefined||isRecord(v[k]))&&(!v.history||Array.isArray(v.history));}
function viewSettings(){
  shellView(`
    ${introduction('Preferencias y respaldo de progreso','Tus clases completadas, respuestas y notas se guardan en este navegador. Exporta un JSON periódicamente para tener respaldo.','AJUSTES LOCALES')}
    <div class="cards two">
      <div class="card">
        <h3>Copia de seguridad (JSON)</h3>
        <p class="small muted">Descarga tus avances, sesiones breves y notas. Al importar, se combinan con los actuales. Las notas diferentes se conservan juntas.</p>
        <div class="btn-row">
          <button class="btn" id="export-data">${icon('download')} Exportar progreso</button>
          <label class="btn outline" for="import-data">Importar JSON</label>
          <input type="file" accept="application/json,.json" id="import-data" hidden>
        </div>
      </div>
      <div class="card">
        <h3>Tema visual</h3>
        <p class="small muted">Alterna entre el modo papel claro y el modo pizarra oscura.</p>
        <button class="btn outline" id="toggle-theme">Cambiar a modo ${state.theme==='light'?'oscuro':'claro'}</button>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <h3>Reiniciar progreso</h3>
      <p class="small muted">Borra todas las lecciones completadas y notas guardadas en este navegador.</p>
      <button class="btn danger smallbtn" id="clear-state">Reiniciar todo el progreso</button>
    </div>
  `);
  $('#export-data').onclick=downloadJSON;
  $('#toggle-theme').onclick=()=>{state.theme=state.theme==='light'?'dark':'light';save();viewSettings();};
  $('#clear-state').onclick=()=>{if(confirm('¿Seguro que deseas borrar todo tu progreso guardado?')){const previous=state;state={...empty(),theme:previous.theme};if(save())navigate('#/estudio');else state=previous;}};
  $('#import-data').onchange=async e=>{
    try{
      const d=JSON.parse(await e.target.files[0].text());
      if(!validImport(d))throw Error('Formato inválido');
      const previous=state;state=mergeProgress(state,migrate(d));if(!save()){state=previous;return;}notify('Progreso combinado. Tus avances y notas están guardados.');navigate('#/estudio');
    }catch{notify('El archivo seleccionado no es un respaldo válido de Shinobi.');}
  };
}

// Guided sessions are authored, local exercises, not an AI evaluator.
function emptyFocus(){return {sessions:{},completed:{},reviews:{},reflections:{},attempts:[],last:null};}
function isRecord(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function normalizeFocus(raw){
  const out=emptyFocus();
  if(!isRecord(raw))return out;
  for(const key of ['completed','reviews','reflections']){
    if(isRecord(raw[key]))for(const id of Object.keys(FOCUS))if(Object.hasOwn(raw[key],id))out[key][id]=raw[key][id];
  }
  if(isRecord(raw.sessions))for(const id of Object.keys(FOCUS)){
    const s=raw.sessions[id];if(!isRecord(s))continue;
    const phases=['level','learn','question','feedback','repair','done','paused'];
    out.sessions[id]={...newFocusSession(),...s,
      phase:phases.includes(s.phase)?s.phase:'level',
      index:Math.max(0,Math.min(2,Math.trunc(Number(s.index)||0))),
      variant:Math.max(0,Math.trunc(Number(s.variant)||0)),
      solved:[0,1,2].map(i=>s.solved?.[i]===true),
      response:typeof s.response==='string'?s.response:'',
      level:[0,1,2].includes(s.level)?s.level:null};
    if(out.sessions[id].phase==='done'&&!out.sessions[id].solved.every(Boolean))out.sessions[id].phase='learn';
  }
  out.attempts=Array.isArray(raw.attempts)?raw.attempts.filter(a=>isRecord(a)&&Object.hasOwn(FOCUS,a.lesson)&&Number.isFinite(a.at)&&typeof a.correct==='boolean'):[];
  out.last=Object.hasOwn(FOCUS,raw.last)?raw.last:null;
  return out;
}
function newFocusSession(level=null,variant=0){return {level,phase:level===null?'level':'learn',index:0,variant,solved:[false,false,false],response:'',hint:false,assisted:false,questionAssisted:false,repairs:0,updated:Date.now(),started:Date.now(),review:false};}
function focusUrl(id){return `#/enfoque/${id}`;}
function focusSession(id){return state.focus.sessions[id]??(state.focus.sessions[id]=newFocusSession());}
function touchFocus(id){state.focus.last=id;focusSession(id).updated=Date.now();save();}
function focusRecommended(){
  const id=state.focus.last,s=state.focus.sessions[id];
  return id&&s&&s.phase!=='done'?id:nextId();
}
function focusDue(){
  return Object.keys(FOCUS).filter(id=>Array.isArray(state.focus.reviews[id])&&state.focus.reviews[id].some(x=>!x.done&&Number.isFinite(x.at)&&x.at<=Date.now()));
}
function focusReviewCard(){
  const due=focusDue();
  return `<div class="card"><h2>Volver también es aprender</h2><p class="small muted">Una idea vuelve mejor cuando intentas recordarla otro día.</p>${due.length?due.slice(0,3).map(id=>`<div class="review-row"><span>${esc(FOCUS[id].title)}</span><button class="btn outline smallbtn" data-focus-review="${id}">Repasar</button></div>`).join(''):`<p class="small muted">${Object.keys(state.focus.completed).length?'Tus próximos repasos aparecerán aquí. No necesitas hacer otra sesión ahora.':'Al completar tu primer paso, tendrás repasos a 1, 3, 7 y 14 días.'}</p>`}<a href="#/practica" class="tag small">Ver ejercicios y repasos →</a></div>`;
}
function bindFocusReviews(){
  $$('[data-focus-review]').forEach(b=>b.onclick=()=>startFocusReview(b.dataset.focusReview));
}
function startFocusReview(id){
  const old=state.focus.sessions[id];
  if(old&&old.phase!=='done'&&old.review){navigate(focusUrl(id));return;}
  const fresh=newFocusSession(old?.level??1,(old?.variant||0)+1);
  fresh.phase='question';fresh.review=true;
  state.focus.sessions[id]=fresh;touchFocus(id);navigate(focusUrl(id));
}
function viewFocusHome(){
  const id=focusRecommended(),m=FOCUS[id],s=state.focus.sessions[id],proofs=Object.keys(state.focus.completed).length;
  const active=s&&s.phase!=='done',done=!!state.focus.completed[id]&&!active;
  const weeklyDays=new Set(state.focus.attempts.filter(a=>a.at>=Date.now()-7*86400000).map(a=>new Date(a.at).toLocaleDateString())).size;
  const label=active?'Retomar mi pequeño paso':done?'Continuar la clase':'Empezar con una idea';
  shellView(`
    <div class="spread" style="margin-bottom:24px"><span class="kicker">TU ESPACIO PARA APRENDER</span><span class="small muted">A tu ritmo · Sin conexión</span></div>
    <section class="start-hero">
      <div><span class="pill done">${active?'Tu punto de vuelta está guardado':'Un comienzo pequeño cuenta'}</span>
        <h1>Hoy, una idea.<br><em>A tu ritmo.</em></h1>
        <p class="lead">No hace falta resolver todo hoy. Entiende una cosa, pruébala y decide si te apetece seguir.</p>
        <p class="start-topic">${active?'Retoma':done?'Tu siguiente paso':'Para empezar'}: ${esc(m.title)}</p>
        <div class="btn-row"><a class="btn" href="${done?lessonUrl(id):focusUrl(id)}">${label} ${icon('arrow')}</a></div>
        <div class="quiet-caption">${done?'Ya practicaste la idea inicial. La clase completa te espera.':'3–5 min orientativos. Puedes parar después de una pregunta.'}</div>
      </div>
      <div class="step-art" aria-label="El recorrido: una idea, tres comprobaciones, una pausa o siguiente paso">
        <div class="art-top">UN PASO CON PRINCIPIO Y FINAL</div><div class="art-path">
          <div><span class="circle first">1</span><span><strong>Una idea</strong><small>Con un ejemplo cercano</small></span></div>
          <div><span class="circle">2</span><span><strong>La pruebas tú</strong><small>Una pregunta cada vez</small></span></div>
          <div><span class="circle">3</span><span><strong>Te llevas algo</strong><small>Y eliges cuándo seguir</small></span></div>
        </div>
      </div>
    </section>
    ${cafeBanner()}<div class="spread small"><a class="tag" href="#/ruta">Abrir el mapa interactivo de desarrollo →</a><a class="focus-plain-link" href="${lessonUrl(id)}">Abrir la clase completa</a></div>
    ${academyHomeBlock()}
    <div class="home-bottom"><div class="card"><h2>Lo que ya has practicado</h2>
      <div class="proof-count"><strong>${proofs}</strong><span>${proofs===1?'idea con sus tres comprobaciones':'ideas con sus tres comprobaciones'}<br>${weeklyDays} ${weeklyDays===1?'día con práctica':'días con práctica'} en los últimos 7 días</span></div>
      <p class="small muted">Tu avance se queda contigo aunque hagas una pausa. Las clases completas llevan su propio registro.</p>
      <a class="tag small" href="#/ruta">${countDone()} de ${lessons.length} clases registradas →</a>
    </div>${focusReviewCard()}</div>
    <details class="home-details"><summary>Hoy me cuesta empezar</summary><p>Hazlo más pequeño: entra, elige lo que ya sabes y lee una sola idea. Si respondes una pregunta, ya tendrás un punto concreto desde el que volver. Si necesitas parar, también puedes.</p><a class="btn outline smallbtn" href="${focusUrl(id)}">Solo voy a abrir el primer paso</a></details>
    <p class="footer-source">Se guarda en este navegador. Si vienes de otro archivo, exporta allí tu progreso y usa <a href="#/ajustes">Importar JSON</a> aquí.</p>
  `);
  bindFocusReviews();
}
function focusProof(s){
  const count=s.solved.filter(Boolean).length;
  return `<div class="focus-proof"><div class="proof-dots" aria-hidden="true">${s.solved.map(ok=>`<i class="${ok?'proven':''}"></i>`).join('')}</div><span>${count}/3 comprobadas</span></div>`;
}
function focusMiniLab(id){
  const kind=FOCUS[id].lab;
  if(!kind)return '';
  const inner=kind==='bits'?`<p>Enciende o apaga tarjetas y observa qué suma cambia. 1 activa una tarjeta; 0 la deja apagada.</p><div class="focus-bits">${[8,4,2,1].map((v,i)=>`<button class="focus-bit" data-focus-bit="${v}" aria-label="Tarjeta de valor ${v}" aria-pressed="${i===1||i===3}"><small>VALE ${v}</small><strong>${i===1||i===3?1:0}</strong></button>`).join('')}</div><div class="focus-lab-output" id="focus-lab-output" aria-live="polite">0101 = 4 + 1 = 5</div>`:
    kind==='mean'?`<p>Cambia las cantidades de tres vasos. El promedio es lo que tendría cada vaso al repartir el total por igual.</p><div class="focus-lab-controls">${[2,4,6].map((v,i)=>`<label>Vaso ${i+1}<input type="number" min="0" max="30" step="1" data-focus-mean value="${v}"></label>`).join('')}</div><div class="focus-lab-output" id="focus-lab-output" aria-live="polite">12 ÷ 3 = 4 por vaso</div>`:
    `<p>Cada clic ejecuta una asignación. Observa cómo se reemplaza el valor anterior.</p><div class="focus-lab-output" id="focus-lab-output" aria-live="polite">saldo = 10</div><div class="focus-lab-controls"><button class="btn outline smallbtn" id="focus-add">saldo = saldo + 2</button><button class="btn ghost smallbtn" id="focus-reset-lab">Volver a 10</button></div>`;
  return `<details class="focus-lab"><summary>Prueba con tus manos · opcional</summary>${inner}</details>`;
}
function focusExtraLab(id){
  const labs={
    b1:`<p>Una actividad admite personas de 18 años o más. Cambia la edad y compara las dos reglas.</p><label>Edad <input type="number" id="focus-lab-age" min="0" max="120" value="18"></label><p id="focus-extra-output" role="status">18 &gt; 18: no · 18 ≥ 18: sí</p>`,
    b2:`<p>La tienda vende si hay stock y el producto está publicado. Cambia los dos requisitos.</p><label><input type="checkbox" id="focus-lab-stock" checked> Hay stock</label><br><label><input type="checkbox" id="focus-lab-published"> Está publicado</label><p id="focus-extra-output" role="status">No se puede vender. Falta cumplir al menos un requisito.</p>`,
    e1:`<p>El formulario entrega texto. Cambia el dato y observa si puedes sumarle 1 como número entero.</p><label>Texto recibido <input type="text" id="focus-lab-text" value="20" maxlength="20"></label><p id="focus-extra-output" role="status">El texto «20» se convierte en 20. Al sumar 1 obtienes 21.</p>`,
    h2:`<p>En esta simulación se envían los mensajes 1, 2 y 3. Elige cómo llegaron para observar qué puede ver el receptor.</p><label>Recepción <select id="focus-lab-packets"><option value="ordered">1, 2, 3</option><option value="missing">1, 3</option><option value="outoforder">3, 1, 2</option></select></label><p id="focus-extra-output" role="status">Llegaron los tres en orden. Este es un resultado posible en ambos transportes.</p>`,
    j1:`<p>Una tabla tiene a Ana, 17 años, Beto, 20 y Carla, 25. Cambia la edad mínima para elegir filas.</p><label>Edad mínima <select id="focus-lab-minage"><option>18</option><option>21</option><option>26</option></select></label><p id="focus-extra-output" role="status">edad ≥ 18 → Beto y Carla</p>`
  };
  return labs[id]?`<details class="focus-lab" open><summary>Laboratorio breve · prueba antes de responder</summary>${labs[id]}</details>`:'';
}
function focusLearn(id,s,m){
  const stage=masteryStageForRoute({page:'enfoque',id});
  const unit=courseFocus(id,{h1:'tcp',h2:'muestras'}[id]);
  return `<div class="eyebrow">${s.level===2?'Una comprobación antes de seguir':'Solo esta idea por ahora'}</div><h1 id="focus-heading" tabindex="-1">${esc(m.title)}</h1>
    <p class="lead">Al terminar: ${esc(m.goal)}</p>
    ${lessonNote(id)}
    ${courseSectionNavigation('focus-ready')}
    ${courseMaterialMarkup(stage,unit)}
    ${cafeRelatedPicture(id)}
    ${courseVideoMarkup({h1:'tcp',h2:'muestras'}[id])}
    <div class="btn-row"><button class="btn primary-focus" id="focus-ready">${s.solved.some(Boolean)?'Volver a la pregunta pendiente':'Voy a probarlo'}</button></div>
    <p class="small muted" style="margin:14px 0 0">Tres comprobaciones, de una en una. Puedes pedir ayuda en cualquier momento.</p>`;
}
function currentFocusQuestion(id,s){return FOCUS[id].checks[s.index][s.variant%FOCUS[id].checks[s.index].length];}
function focusQuestion(id,s,m){
  const q=currentFocusQuestion(id,s);
  return `<div class="eyebrow">${s.review?'Repaso · recuerda sin mirar':'Te toca a ti'} · ${s.index+1} de 3</div><h1 id="focus-heading" tabindex="-1">${esc(q.prompt)}</h1>
    <form id="focus-form" novalidate><fieldset class="focus-answer"><legend>${q.type==='choice'?'Elige una respuesta':'Escribe tu respuesta'}</legend>
      ${q.type==='choice'?q.options.map((option,i)=>`<label class="focus-choice"><input type="radio" name="focus-answer" value="${i}" ${s.response===String(i)?'checked':''}><span>${esc(option)}</span></label>`).join(''):`<label for="focus-response" class="small muted">${q.type==='num'?'Número · puedes usar coma o punto decimal':'Respuesta'}</label><input class="focus-input" id="focus-response" name="focus-answer" type="text" inputmode="${q.type==='num'?'decimal':'text'}" autocomplete="off" spellcheck="false" value="${esc(s.response)}">`}
    </fieldset><div id="focus-error" class="focus-answer-error" role="alert"></div>
    ${s.hint?`<div class="focus-callout" role="status"><strong>Una pista</strong><p>${esc(q.hint)}</p></div>`:''}
    <div class="btn-row"><button class="btn primary-focus" id="focus-submit" type="submit" ${s.response.trim()===''?'disabled':''}>Comprobar mi respuesta</button><button class="btn ghost" id="focus-hint" type="button">${s.hint?'Ver otra explicación':'Dame una pista'}</button></div></form>
    <div class="focus-footer"><button id="focus-dont-know">Todavía no lo sé</button><button id="focus-read-again">Volver a la idea</button></div>`;
}
function focusRepair(id,s,m){
  const q=currentFocusQuestion(id,s);
  return `<div class="eyebrow">Vamos por otro camino</div><h1 id="focus-heading" tabindex="-1">${s.askedHelp?'Lo miramos de otra forma.':'Ese resultado aún no encaja.'}</h1>
    <p class="lead">${s.repairs>1?'Hagamos una sola cosa: reconstruir la idea. También puedes dejarla aquí y volver con más calma.':'Esta respuesta nos señala qué conviene volver a mirar.'}</p>
    <div class="focus-callout"><strong>Otra manera de entenderlo</strong><p>${esc(m.alternatives[(Math.max(1,s.repairs)-1)%m.alternatives.length])}</p></div>
    <p><strong>En qué fijarte:</strong> ${esc(q.hint)}</p>
    <div class="btn-row"><button class="btn primary-focus" id="focus-retry">Probar otro ejemplo</button><button class="btn outline" data-focus-pause>Hacer una pausa</button></div>
    <p class="small muted" style="margin:16px 0 0">Seguimos con la comprobación ${s.index+1}. Las anteriores se conservan.</p>`;
}
function focusFeedback(id,s,m){
  const q=currentFocusQuestion(id,s);
  return `<div class="focus-success-mark" aria-hidden="true">✓</div><div class="eyebrow">${s.questionAssisted?'Resuelto con apoyo · también cuenta':'Comprobación resuelta'}</div>
    <h1 id="focus-heading" tabindex="-1">${['Ese paso ya lo hiciste tú.','Ya puedes usar la idea.','Has completado las tres.'][s.index]}</h1>
    <p>${esc(q.why)}</p><div class="focus-saved">${s.solved.filter(Boolean).length} de 3 comprobaciones resueltas. ${s.questionAssisted?'Puedes volver a probar sin ayuda en el repaso.':'Has aplicado el concepto a este ejemplo.'}</div>
    <div class="btn-row"><button class="btn primary-focus" id="focus-next">${s.index===2?'Guardar y ver mi chuleta':'Ir a la siguiente pregunta'}</button><button class="btn outline" data-focus-pause>Dejarlo aquí por ahora</button></div>`;
}
function focusDone(id,s,m){
  const evidence=state.focus.completed[id];
  return `<div class="focus-success-mark" aria-hidden="true">✓</div><div class="eyebrow">Un paso terminado</div><h1 id="focus-heading" tabindex="-1">Ahora tienes algo concreto.</h1>
    <p class="lead">Practicaste: ${esc(m.goal)} ${evidence?.assisted?'En esta sesión utilizaste apoyo; el repaso servirá para probar de nuevo.':''}</p>
    <h2>Tu chuleta de cinco líneas</h2><ol class="focus-cheat">${m.cheat.map(line=>`<li>${esc(line)}</li>`).join('')}</ol>
    <details class="focus-extra"><summary>Un reto para volver dentro de tres días</summary><p>${esc(m.challenge)}</p><label for="focus-reflection" class="small">Tu explicación, cuando vuelvas</label><textarea id="focus-reflection" class="review-prompt" placeholder="Aquí podrás reconstruir la idea sin mirar la chuleta…">${esc(state.focus.reflections[id]||'')}</textarea><p class="small muted">Se guarda como reflexión; no recibe una corrección automática.</p><button class="btn outline smallbtn" id="focus-copy-review">Copiar para revisar con un tutor</button></details>
    <div class="focus-saved">${s.review?'Repaso registrado.':'Repasos disponibles a 1, 3, 7 y 14 días.'} Esto registra la idea inicial; la clase completa conserva su propio avance.</div>
    <div class="btn-row"><button class="btn primary-focus" id="focus-stop">Por hoy, hecho</button><a class="btn outline" href="#/etapa/${masteryStageForRoute({page:'enfoque',id})}">Volver a mi etapa</a></div>
    <details class="focus-extra"><summary>Quiero repetir las comprobaciones</summary><p>El avance ya guardado se conserva. Probarás con otro juego de ejemplos.</p><button class="btn outline smallbtn" id="focus-repeat">Practicar otra vez</button></details>`;
}
function focusPaused(id,s,m){
  const next=s.resumePhase==='feedback'?'leer la explicación del último resultado':s.resumePhase==='question'?`retomar la pregunta ${s.index+1}`:s.resumePhase==='repair'?'probar otro ejemplo':'continuar con la idea inicial';
  return `<div class="eyebrow">Pausa con un punto de vuelta</div><h1 id="focus-heading" tabindex="-1">Puedes dejarlo aquí.</h1><p class="lead">Tu avance queda guardado. No tienes que empezar de cero la próxima vez.</p><div class="focus-callout"><strong>Cuando vuelvas</strong><p>${esc(m.title)}<br>Tu próximo paso: ${esc(next)}.</p></div><div class="btn-row"><button class="btn primary-focus" id="focus-resume">Retomar este paso</button><a class="btn outline" href="#/inicio">Volver al inicio</a></div><p class="small muted" style="margin:16px 0 0">También puedes cerrar este archivo y abrirlo después en el mismo navegador.</p>`;
}
let focusRescueOpen=false;
const focusSubjects={
  "a1": "cómo identificar los datos de un problema",
  "a2": "el orden en que se hacen las operaciones",
  "a3": "las cantidades con decimales",
  "a4": "cómo calcular un descuento",
  "a5": "cómo calcular un promedio",
  "a6": "las potencias",
  "a7": "las unidades, decenas y centenas",
  "b1": "la diferencia entre «mayor que» y «mayor o igual que»",
  "b2": "la condición «y» (AND)",
  "b3": "cómo leer un número binario",
  "b4": "cómo escribir una cantidad en binario",
  "b5": "cómo comprobar una conversión de binario a decimal",
  "c1": "los algoritmos, o instrucciones ordenadas",
  "c2": "las variables, donde un programa guarda valores",
  "c3": "cómo un programa elige entre dos caminos",
  "c4": "los bucles, que repiten instrucciones",
  "d1": "cómo mostrar un mensaje en C",
  "d2": "la división de números enteros en C",
  "d3": "cómo comparar y asignar valores en C",
  "d4": "cómo elegir una posición en un arreglo de C",
  "e1": "la diferencia entre texto y números en Python",
  "e2": "cómo usar range para contar en Python",
  "e3": "las listas de Python",
  "g1": "la diferencia entre memoria y almacenamiento",
  "g2": "los permisos para leer, escribir y ejecutar archivos",
  "h1": "cómo distinguir la red y el equipo en una dirección IP",
  "h2": "TCP y UDP, dos formas de enviar datos",
  "i1": "DNS y DHCP, dos servicios que ayudan a los equipos a comunicarse",
  "i2": "cómo distinguir los datos de un mensaje de la información que lo acompaña",
  "j1": "cómo elegir filas de una tabla con SQL",
  "j2": "qué te corresponde cuidar cuando alquilas un servidor en la nube"
};
const focusSituations={
  "a1": "Compras tres cuadernos y pagas con un billete. El mismo recibo sirve para dos preguntas distintas: cuánto costó la compra y cuánto cambio recibirás.",
  "a2": "Una tienda cobra cuatro entradas más una tasa fija. Decidirás qué parte de la cuenta hacer primero.",
  "a3": "Un artículo cuesta 3,75 reales y otro 2,50. Leerás el recibo para saber cuánto pagas entre los dos.",
  "a4": "Una camiseta cuesta 80 reales y tiene un 25 % de descuento. Distinguirás el dinero que ahorras del que pagas.",
  "a5": "Un repartidor tarda 8, 10 y 12 minutos en tres entregas. Buscarás un solo tiempo para describir esas entregas.",
  "a6": "Una hoja se dobla por la mitad varias veces. Seguirás cómo cambia el número de capas después de cada doblez.",
  "a7": "Un precio de 507 reales y otro de 57 usan las mismas cifras 5 y 7. Verás qué cambia cuando aparece el cero.",
  "b1": "Una entrada está reservada para personas de 18 años o más. Vas a decidir qué pasa si alguien cumple 18 hoy.",
  "b2": "Una tienda solo permite vender un producto si está publicado y queda al menos una unidad. Probarás qué ocurre cuando se cumple una sola condición.",
  "b3": "Cuatro luces pueden estar encendidas o apagadas. Usarás el dibujo de sus posiciones para leer la cantidad que representan.",
  "b4": "Tienes cuatro tarjetas con los valores 8, 4, 2 y 1. Elegirás cuáles encender para representar un pedido de diez unidades.",
  "b5": "Dos personas leen 1011 y obtienen resultados diferentes. Revisarás sus cuentas para decidir cuál encaja con las posiciones.",
  "c1": "Quieres que otra persona calcule un descuento siguiendo tus instrucciones. Vas a ordenar los pasos para que sepa qué hacer primero.",
  "c2": "Una caja registradora empieza con 10 reales. Cuando entra otro pago, el programa necesita recordar el nuevo saldo.",
  "c3": "Un sistema muestra un mensaje distinto según la nota del alumno. Seguirás solo el camino que corresponde a su nota.",
  "c4": "Hay tres ventas que sumar. Seguirás cada vuelta del programa para ver si contó la última.",
  "d1": "Quieres que un programa escrito en C salude en pantalla. Leerás la línea que produce ese saludo.",
  "d2": "Hay siete piezas y dos cajas. Predecirás qué número devuelve C si haces la división usando solo enteros.",
  "d3": "El programa debe comprobar si hay cinco unidades en stock. Revisarás la diferencia entre consultar esa cantidad y cambiarla.",
  "d4": "Un programa guarda tres notas en casillas consecutivas. Elegirás qué casilla consultar para leer la última nota.",
  "e1": "Una persona escribe su edad en un formulario. Verás qué necesita Python para sumarle un año.",
  "e2": "Quieres imprimir números de turno en Python. Seguirás la cuenta para descubrir en qué turno se detiene.",
  "e3": "Guardas tres notas en una lista de Python. Leerás sus valores para calcular la media.",
  "g1": "Escribes una nota y se apaga el equipo. Compararás lo que pasa antes y después de guardar el archivo.",
  "g2": "Quieres que un compañero pueda leer un informe sin modificarlo. Elegirás los permisos para ese caso.",
  "h1": "Dos equipos tienen direcciones parecidas. Leerás la parte que identifica su red para saber si comparten el mismo segmento.",
  "h2": "Un programa pide un catálogo y otro envía medidas de temperatura. Verás cómo puede llegar la información en cada caso.",
  "i1": "Un portátil acaba de conectarse y quieres abrir una página por su nombre. Distinguirás quién le da una dirección al portátil y quién busca la dirección de la página.",
  "i2": "Una captura de red muestra 72 bytes en total. Separarás lo que pesa el envío completo de los datos que lleva dentro.",
  "j1": "Tienes una tabla de clientes y necesitas solo los nombres de los mayores de edad. Leerás una consulta que selecciona esas filas.",
  "j2": "Alquilas un servidor para tu catálogo. Decidirás quién se ocupa del equipo físico y quién actualiza el sistema instalado."
};
function renderFocus(id,moveFocus=false){
  if(!Object.hasOwn(FOCUS,id)){navigate('#/inicio');return;}
  const s=focusSession(id),m=FOCUS[id];
  state.focus.last=id;save();
  let body='';
  if(s.phase==='level')body=`<div class="eyebrow">Inicio de la clase</div><h1 id="focus-heading" tabindex="-1">¿Qué sabes sobre ${esc(focusSubjects[id])}?</h1><p class="focus-goal">${esc(focusSituations[id])}</p><div class="focus-choices">${[['Empiezo de cero','Ver una explicación y un ejemplo.'],['Tengo algo de idea','Repasar la idea con un ejemplo breve.'],['Ya lo he practicado','Ir directamente a la primera pregunta.']].map(([label,detail],i)=>`<button class="focus-choice" data-focus-level="${i}"><span class="choice-letter" aria-hidden="true">${i+1}</span><span><strong>${label}</strong><small>${detail}</small></span></button>`).join('')}</div>`;
  if(s.phase==='learn')body=focusLearn(id,s,m);
  if(s.phase==='question')body=focusQuestion(id,s,m);
  if(s.phase==='repair')body=focusRepair(id,s,m);
  if(s.phase==='feedback')body=focusFeedback(id,s,m);
  if(s.phase==='done')body=focusDone(id,s,m);
  if(s.phase==='paused')body=focusPaused(id,s,m);
  shellView(`<div class="focus-nav"><a href="#/etapa/${masteryStageForRoute({page:'enfoque',id})}">← Volver a mi etapa</a></div>
    <div class="focus-context"><span>${esc(id.toUpperCase())} · ${esc(byId[id].title)}</span>${focusProof(s)}</div>
    <section class="focus-card" aria-label="Sesión de una idea">${body}</section>
    ${!['level','paused','done'].includes(s.phase)?`<div class="focus-footer"><span>Sin reloj. A tu ritmo.</span><button id="focus-rescue-toggle" aria-expanded="${focusRescueOpen}">Hoy me está costando</button><button data-focus-pause>Guardar y pausar</button></div>${focusRescueOpen?`<aside class="focus-rescue"><p>No necesitas terminar las tres ahora. Puedes mirar otra explicación o guardar un punto para volver.</p><div class="btn-row"><button class="btn outline smallbtn" id="focus-smaller">Explícamelo de otra forma</button><button class="btn outline smallbtn" data-focus-pause>Guardar mi punto y pausar</button></div></aside>`:''}`:''}
  `,{focus:true});
  bindFocus(id);
  courseBindVideo({h1:'tcp',h2:'muestras'}[id]);
  if(s.phase==='learn'){bindLessonNote(id);courseBindMaterial(masteryStageForRoute({page:'enfoque',id}),courseFocus(id));courseBindSectionNavigation();}
  if(moveFocus){window.scrollTo(0,0);$('#focus-heading')?.focus({preventScroll:true});}
}
function focusRepairNow(id,askedHelp=false){
  const s=focusSession(id);s.phase='repair';s.repairs++;s.assisted=true;s.questionAssisted=true;s.askedHelp=askedHelp;touchFocus(id);renderFocus(id,true);
}
function parseFocusNumber(value){
  const raw=String(value).trim().replace(/−/g,'-');
  if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw))return NaN;
  return Number(raw.replace(',','.'));
}
function submitFocus(id){
  const s=focusSession(id);if(s.phase!=='question')return;
  const q=currentFocusQuestion(id,s),raw=s.response.trim();
  if(!raw)return;
  let correct=false;
  if(q.type==='num'){
    const value=parseFocusNumber(raw);
    if(!Number.isFinite(value)){$('#focus-error').textContent='Escribe un número, sin unidades. Puedes usar coma o punto para los decimales.';return;}
    correct=Math.abs(value-q.answer)<1e-9;
  }else if(q.type==='choice')correct=raw===String(q.answer);
  else correct=raw.toLowerCase().replace(/\s/g,'')===String(q.answer).toLowerCase().replace(/\s/g,'');
  state.focus.attempts.push({id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,lesson:id,question:s.index,variant:s.variant,response:raw,correct,assisted:s.questionAssisted||s.hint,at:Date.now()});
  if(correct){s.solved[s.index]=true;s.phase='feedback';touchFocus(id);renderFocus(id,true);}
  else focusRepairNow(id,false);
}
function completeFocus(id){
  const s=focusSession(id);if(!s.solved.every(Boolean))return;
  const now=Date.now();
  state.focus.completed[id]={at:now,assisted:s.assisted,checks:3};
  if(s.review&&Array.isArray(state.focus.reviews[id])){
    state.focus.reviews[id]=state.focus.reviews[id].map(r=>r.at<=now?{...r,done:true,reviewedAt:now}:r);
  }else if(!Array.isArray(state.focus.reviews[id]))state.focus.reviews[id]=[1,3,7,14].map(day=>({at:now+day*86400000,done:false}));
  s.phase='done';touchFocus(id);renderFocus(id,true);
}
function bindFocus(id){
  const s=focusSession(id),m=FOCUS[id];
  $$('[data-focus-level]').forEach(b=>b.onclick=()=>{s.level=+b.dataset.focusLevel;s.phase=s.level===2?'question':'learn';touchFocus(id);renderFocus(id,true);});
  $('#focus-ready')?.addEventListener('click',()=>{s.phase='question';touchFocus(id);renderFocus(id,true);});
  const answer=$('#focus-response');
  answer?.addEventListener('input',()=>{s.response=answer.value;touchFocus(id);$('#focus-submit').disabled=!s.response.trim();$('#focus-error').textContent='';});
  $$('input[name="focus-answer"][type=radio]').forEach(r=>r.onchange=()=>{s.response=r.value;touchFocus(id);$('#focus-submit').disabled=false;});
  $('#focus-form')?.addEventListener('submit',e=>{e.preventDefault();submitFocus(id);});
  $('#focus-hint')?.addEventListener('click',()=>{if(s.hint){focusRepairNow(id,true);return;}s.hint=true;s.assisted=true;s.questionAssisted=true;touchFocus(id);renderFocus(id);$('#focus-hint')?.focus();});
  $('#focus-dont-know')?.addEventListener('click',()=>focusRepairNow(id,true));
  $('#focus-read-again')?.addEventListener('click',()=>{s.assisted=true;s.questionAssisted=true;s.phase='learn';touchFocus(id);renderFocus(id,true);});
  $('#focus-retry')?.addEventListener('click',()=>{s.variant++;s.response='';s.hint=false;s.phase='question';touchFocus(id);renderFocus(id,true);});
  $('#focus-next')?.addEventListener('click',()=>{
    if(s.phase!=='feedback'||!s.solved[s.index])return;
    if(s.index===2){completeFocus(id);return;}
    s.index++;s.response='';s.hint=false;s.questionAssisted=false;s.phase='question';touchFocus(id);renderFocus(id,true);
  });
  $$('[data-focus-pause]').forEach(b=>b.onclick=()=>{if(s.phase!=='paused')s.resumePhase=s.phase;s.phase='paused';focusRescueOpen=false;touchFocus(id);renderFocus(id,true);});
  $('#focus-resume')?.addEventListener('click',()=>{s.phase=['learn','question','feedback','repair','level'].includes(s.resumePhase)?s.resumePhase:'learn';touchFocus(id);renderFocus(id,true);});
  $('#focus-rescue-toggle')?.addEventListener('click',()=>{focusRescueOpen=!focusRescueOpen;renderFocus(id);$('#focus-rescue-toggle')?.focus();});
  $('#focus-smaller')?.addEventListener('click',()=>{focusRescueOpen=false;focusRepairNow(id,true);});
  $('#focus-stop')?.addEventListener('click',()=>navigate('#/inicio'));
  $('#focus-repeat')?.addEventListener('click',()=>startFocusReview(id));
  $('#focus-reflection')?.addEventListener('input',e=>{state.focus.reflections[id]=e.target.value;touchFocus(id);});
  $('#focus-copy-review')?.addEventListener('click',()=>copyText(`Tema: ${m.title}\nReto: ${m.challenge}\nMi explicación: ${state.focus.reflections[id]||'(pendiente)'}\nRevisa mi razonamiento paso a paso. Si hay un error, usa otra analogía y una pregunta cada vez.`));
  $$('[data-focus-bit]').forEach(b=>b.onclick=()=>{
    b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));b.querySelector('strong').textContent=b.getAttribute('aria-pressed')==='true'?'1':'0';
    const buttons=$$('[data-focus-bit]'),active=buttons.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>+x.dataset.focusBit);
    $('#focus-lab-output').textContent=`${buttons.map(x=>x.getAttribute('aria-pressed')==='true'?'1':'0').join('')} = ${active.length?active.join(' + '):'0'} = ${active.reduce((a,b)=>a+b,0)}`;
  });
  $$('[data-focus-mean]').forEach(el=>el.oninput=()=>{
    const values=$$('[data-focus-mean]').map(x=>x.value===''?NaN:Number(x.value));
    if(values.some(x=>!Number.isFinite(x)||x<0||x>30||!Number.isInteger(x))){$('#focus-lab-output').textContent='Usa cantidades enteras de 0 a 30.';return;}
    const sum=values.reduce((a,b)=>a+b,0);$('#focus-lab-output').textContent=`${sum} ÷ 3 = ${(sum/3).toLocaleString('es',{maximumFractionDigits:2})}${sum%3?' (aprox.)':''} por vaso`;
  });
  $('#focus-lab-age')?.addEventListener('input',e=>{
    const raw=e.target.value,age=Number(raw),out=$('#focus-extra-output');
    if(raw===''||!Number.isInteger(age)||age<0||age>120){out.textContent='Introduce una edad entera de 0 a 120.';return;}
    out.textContent=age+' > 18: '+(age>18?'sí':'no')+' · '+age+' ≥ 18: '+(age>=18?'sí':'no');
  });
  const updateSale=()=>{
    const stock=$('#focus-lab-stock').checked,published=$('#focus-lab-published').checked;
    $('#focus-extra-output').textContent=stock&&published?'Sí se puede vender. Se cumplen ambos requisitos.':'No se puede vender. Falta cumplir al menos un requisito.';
  };
  $('#focus-lab-stock')?.addEventListener('change',updateSale);
  $('#focus-lab-published')?.addEventListener('change',updateSale);
  $('#focus-lab-text')?.addEventListener('input',e=>{
    const value=e.target.value.trim();
    if(!/^[+-]?\d{1,6}$/.test(value)){$('#focus-extra-output').textContent='Para esta prueba, escribe un número entero de hasta seis cifras.';return;}
    $('#focus-extra-output').textContent='El texto «'+value+'» se convierte en '+Number(value)+'. Al sumar 1 obtienes '+(Number(value)+1)+'.';
  });
  $('#focus-lab-packets')?.addEventListener('change',e=>{
    const descriptions={ordered:'Llegaron los tres en orden. Este es un resultado posible en ambos transportes.',missing:'Falta el mensaje 2 por ahora. UDP no garantiza que llegue. TCP puede retransmitir datos perdidos mientras la conexión siga funcionando.',outoforder:'La aplicación recibe datagramas UDP que pueden llegar desordenados. TCP presenta sus bytes en orden a la aplicación.'};
    $('#focus-extra-output').textContent=descriptions[e.target.value];
  });
  $('#focus-lab-minage')?.addEventListener('change',e=>{
    const age=Number(e.target.value),names=[['Ana',17],['Beto',20],['Carla',25]].filter(row=>row[1]>=age).map(row=>row[0]);
    $('#focus-extra-output').textContent='edad ≥ '+age+' → '+(names.join(' y ')||'ninguna fila');
  });
  let balance=10;
  $('#focus-add')?.addEventListener('click',()=>{const before=balance;balance+=2;$('#focus-lab-output').textContent=`${before} + 2 → saldo = ${balance}`;});
  $('#focus-reset-lab')?.addEventListener('click',()=>{balance=10;$('#focus-lab-output').textContent='saldo = 10';});
}

// Import merges records. Conflicting notes stay visible; older sessions are archived.
function mergeProgress(current,incoming){
  const result=migrate({...current,...incoming});
  for(const key of ['answers','status','drafts','stagePages'])result[key]={...(incoming[key]||{}),...(current[key]||{})};
  result.complete={...current.complete};
  for(const [id,at] of Object.entries(incoming.complete||{}))result.complete[id]=Math.max(Number(current.complete[id])||0,Number(at)||0);
  result.notes={...current.notes};
  for(const [id,text] of Object.entries(incoming.notes||{})){
    const old=result.notes[id];result.notes[id]=old&&text&&old!==text&&!String(old).includes(String(text))?`${old}\n\n— Nota importada —\n${text}`:old||text;
  }
  result.practice={...incoming.practice,...current.practice};
  for(const [id,entry] of Object.entries(incoming.practice||{}))if(entry.correct&&!current.practice?.[id]?.correct)result.practice[id]=entry;
  const mergeDue=(a,b)=>Object.fromEntries([...new Set([...Object.keys(a||{}),...Object.keys(b||{})])].map(id=>{
    const map=new Map();for(const r of [...(Array.isArray(a?.[id])?a[id]:[]),...(Array.isArray(b?.[id])?b[id]:[])])if(Number.isFinite(r.at))map.set(r.at,{...r,done:!!r.done||!!map.get(r.at)?.done});return [id,[...map.values()].sort((x,y)=>x.at-y.at)];
  }));
  result.due=mergeDue(current.due,incoming.due);
  result.history=[...(current.history||[]),...(incoming.history||[])].filter((x,i,a)=>a.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))===i);
  const a=normalizeFocus(current.focus),b=normalizeFocus(incoming.focus);
  result.focus={...a,reviews:mergeDue(a.reviews,b.reviews),attempts:[...new Map([...b.attempts,...a.attempts].map(x=>[x.id||JSON.stringify(x),x])).values()]};
  result.focus.sessions={...b.sessions,...a.sessions};result.focus.completed={...b.completed,...a.completed};result.focus.reflections={...b.reflections,...a.reflections};
  result.focusArchive=[...(current.focusArchive||[]),...(incoming.focusArchive||[])];
  for(const id of Object.keys(FOCUS)){
    if(a.sessions[id]&&b.sessions[id]&&JSON.stringify(a.sessions[id])!==JSON.stringify(b.sessions[id])){
      const incomingNewer=(b.sessions[id].updated||0)>(a.sessions[id].updated||0);
      result.focusArchive.push({lesson:id,at:Date.now(),session:incomingNewer?a.sessions[id]:b.sessions[id]});
      if(incomingNewer)result.focus.sessions[id]=b.sessions[id];
    }
    if((b.completed[id]?.at||0)>(a.completed[id]?.at||0))result.focus.completed[id]=b.completed[id];
    if(a.reflections[id]&&b.reflections[id]&&a.reflections[id]!==b.reflections[id]&&!a.reflections[id].includes(b.reflections[id]))result.focus.reflections[id]=`${a.reflections[id]}\n\n— Reflexión importada —\n${b.reflections[id]}`;
  }
  result.focus.last=a.last||b.last;result.theme=current.theme;result.last=current.last||incoming.last;
  result.academy=academyMerge(current.academy,incoming.academy);
  return result;
}


// All room actions operate on these local models. No commands reach the OS or network.
const ROOM_CLIENTS=[
 {id:1,nombre:'Ana',edad:17,activo:1},{id:2,nombre:'Beto',edad:20,activo:1},
 {id:3,nombre:'Carla',edad:25,activo:0},{id:4,nombre:'Diego',edad:18,activo:1},
 {id:5,nombre:'Eva',edad:16,activo:0},{id:6,nombre:'Fabio',edad:32,activo:1}
];
const ROOM_PACKETS=[
 {id:1,protocol:'DNS',source:'192.0.2.20',target:'192.0.2.53',length:78,tcp:null,info:'Consulta A: portal.aula.test',detail:'Solicita un registro de dirección IPv4 para el nombre. No tiene campo TCP Segment Len.'},
 {id:2,protocol:'TCP',source:'192.0.2.20:51000',target:'192.0.2.80:80',length:60,tcp:0,info:'SYN · inicio',detail:'Solicita iniciar la conexión. Este ejemplo no lleva datos de aplicación.'},
 {id:3,protocol:'TCP',source:'192.0.2.80:80',target:'192.0.2.20:51000',length:60,tcp:0,info:'SYN, ACK · respuesta',detail:'Responde al intento de inicio de la conexión.'},
 {id:4,protocol:'TCP',source:'192.0.2.20:51000',target:'192.0.2.80:80',length:60,tcp:0,info:'ACK · confirmación',detail:'Confirma el intercambio inicial. Carga TCP vacía en este ejemplo.'},
 {id:5,protocol:'TCP',source:'192.0.2.20:51000',target:'192.0.2.80:80',length:72,tcp:18,info:'Datos de aplicación · petición',detail:'18 bytes de datos TCP dentro de una trama reportada de 72 bytes. Tamaños sintéticos sin opciones.'},
 {id:6,protocol:'TCP',source:'192.0.2.80:80',target:'192.0.2.20:51000',length:94,tcp:40,info:'Datos de aplicación · respuesta',detail:'La respuesta contiene 40 bytes de datos TCP en este ejemplo.'}
];
function academyFreshModel(id){
  const fs={};const dir=p=>fs[p]={kind:'dir',mode:'755'};
  ['/', '/home','/home/alumno','/home/alumno/laboratorio','/home/alumno/proyectos','/home/alumno/proyectos/entrega','/var','/var/log','/etc'].forEach(dir);
  const file=(p,content,mode='644')=>fs[p]={kind:'file',content,mode};
  file('/home/alumno/bienvenida.txt','Bienvenido a Aula Clara.\nTu siguiente pista está en proyectos/instrucciones.txt.\n');
  file('/home/alumno/proyectos/instrucciones.txt','Proyecto de práctica local.\nLa entrega se encuentra en el subdirectorio entrega.\nBusca CODIGO en resultado.txt.\n');
  file('/home/alumno/proyectos/entrega/resultado.txt','Entrega revisada.\nCODIGO: AULA{RUTAS_CLARAS}\n');
  file('/home/alumno/secreto.txt','Token ficticio de la sala: solo para el propietario.\n','666');
  file('/home/alumno/copia.sh','#!/bin/sh\n# Script de ejemplo: esta sala no ejecuta scripts.\n','644');
  file('/home/alumno/informe.txt','Informe de práctica\nVentas: 120\nVersión: 1\n');
  file('/home/alumno/apuntes.txt','Permisos: r = 4, w = 2, x = 1.\nCada grupo suma sus propios permisos.\n');
  file('/home/alumno/saludo.py','print("Hola, Aula Clara")\n');
  file('/var/log/acceso.log','09:00 GET / 200\n09:01 GET /manual-viejo 404\n09:02 GET /privado 401\n09:03 GET /manual-viejo 404\n09:04 GET /informe 500\n09:05 GET /salud 200\n');
  return {fs,cwd:'/home/alumno',seen:{},log:[],net:{ip:'192.0.2.20',gateway:'192.0.2.1',dns:id==='dns'?'0.0.0.0':'192.0.2.53',web:id!=='servicio',port:id==='servicio'?8080:80},
    bits:0,sql:{draft:'SELECT * FROM clientes;',last:null,error:''},packets:{selected:0,filter:'',draft:'',error:''},
    trace:{values:[2,4,6],draft:'2, 4, 6',limit:'short',cursor:0,total:0,rows:[],error:''},
    gate:{age:17,paid:true,join:'or',op:'>=',last:null,suite:null},
    checkout:{draft:{qty:'3',unit:'12,50',discount:'0',shipping:'0',payment:'50'},last:null,error:''},
    editorDraft:'Informe de práctica\nVentas: 120\nVersión: 1\n',restorePending:false};
}
function academyPath(cwd,path){
  if(path==='~'||!path)return '/home/alumno';
  if(path.startsWith('~/'))path='/home/alumno/'+path.slice(2);
  const parts=(path.startsWith('/')?path:cwd+'/'+path).split('/'),out=[];
  for(const part of parts){if(!part||part==='.')continue;if(part==='..')out.pop();else out.push(part);}
  return '/'+out.join('/');
}
function academyMode(mode){return String(mode).split('').map(n=>{const v=Number(n);return `${v&4?'r':'-'}${v&2?'w':'-'}${v&1?'x':'-'}`;}).join('');}
function academySeen(m,key){m.seen[key]=Date.now();}
function academyTerminal(m,raw){
  const command=raw.trim();
  const args=(command.match(/"(?:[^"\\]|\\.)*"|'[^']*'|[^\s]+/g)||[]).map(x=>/^['"]/.test(x)?x.slice(1,-1):x);
  if(!args.length)return {ok:false,output:'Escribe un comando.'};
  const fail=output=>({ok:false,output}),ok=output=>({ok:true,output});
  const path=arg=>academyPath(m.cwd,arg),node=arg=>m.fs[path(arg)];
  const read=arg=>{const n=node(arg);return n?.kind==='file'&&(+n.mode[0]&4)?n:null;};
  const record=(key,output)=>{academySeen(m,key);return ok(output);};
  const [cmd,...rest]=args;
  if(cmd==='help')return ok('Entorno simulado, sin conexiones ni comandos en tu equipo.\n\nArchivos: pwd, ls, ls -l, cd RUTA, cat ARCHIVO, grep TEXTO ARCHIVO, mkdir CARPETA, cp ORIGEN DESTINO, diff ARCHIVO ARCHIVO, chmod NNN ARCHIVO.\nRed: ip addr, ip route, ss -lnt, ping DESTINO, dig portal.aula.test, curl [-I] URL.\nControles de esta sala: config dns DIRECCION, service start web, service stop web, service status web.\nclear limpia solo esta vista. No hay tuberías, expansión de variables ni ejecución de scripts.');
  if(cmd==='clear'&&rest.length===0){m.log=[];return ok('Vista de consola limpiada. El estado del entorno se conserva.');}
  if(cmd==='pwd'&&!rest.length){academySeen(m,'pwd');return record('pwd:'+m.cwd,m.cwd);}
  if(cmd==='cd'&&rest.length<=1){const p=path(rest[0]);if(m.fs[p]?.kind!=='dir')return fail('No existe ese directorio en el entorno simulado.');m.cwd=p;return record('cd:'+p,'Directorio actual: '+p);}
  if(cmd==='ls'&&(rest.length===0||rest.length===1&&['-l','-a','-la','-al'].includes(rest[0]))){
    const prefix=m.cwd==='/'?'/':m.cwd+'/',entries=Object.entries(m.fs).filter(([p])=>p.startsWith(prefix)&&p!==m.cwd&&!p.slice(prefix.length).includes('/')).sort((a,b)=>a[0].localeCompare(b[0]));
    const flags=rest[0]||'',long=flags.includes('l'),all=flags.includes('a');
    academySeen(m,'ls:'+m.cwd);if(long)academySeen(m,'ls-l:'+m.cwd);
    if(all)entries.unshift([prefix+'.',m.fs[m.cwd]],[prefix+'..',m.fs[path('..')]]);
    if(long&&m.fs['/home/alumno/secreto.txt']?.mode==='600'&&m.fs['/home/alumno/copia.sh']?.mode==='700')academySeen(m,'verifiedModes');
    return ok(entries.filter(([p])=>all||!p.slice(prefix.length).startsWith('.')).map(([p,n])=>long?`${n.kind==='dir'?'d':'-'}${academyMode(n.mode)} alumno alumnos ${n.kind==='file'?new TextEncoder().encode(n.content).length:0} ${p.slice(prefix.length)}`:p.slice(prefix.length)+(n.kind==='dir'?'/':'')).join('\n')||'(directorio vacío)');
  }
  if(cmd==='cat'&&rest.length===1){const n=read(rest[0]);if(!n)return fail('Archivo no encontrado, no es texto o falta permiso de lectura para el propietario.');const p=path(rest[0]);
    if(p==='/home/alumno/informe.txt'&&m.restorePending){academySeen(m,'restored');m.restorePending=false;}
    return record('cat:'+p,n.content);
  }
  if(cmd==='grep'&&rest.length===2){const n=read(rest[1]);if(!n)return fail('No se puede leer ese archivo.');return record('grep:'+path(rest[1])+':'+rest[0],n.content.split('\n').filter(line=>line.includes(rest[0])).join('\n')||'(sin coincidencias literales)');}
  if(cmd==='mkdir'&&rest.length===1){const p=path(rest[0]),parent=p.slice(0,p.lastIndexOf('/'))||'/';if(m.fs[p])return fail('Esa ruta ya existe.');if(m.fs[parent]?.kind!=='dir')return fail('No existe el directorio superior.');m.fs[p]={kind:'dir',mode:'755'};return record('mkdir:'+p,'Directorio creado en el entorno: '+p);}
  if(cmd==='chmod'&&rest.length===2&&/^[0-7]{3}$/.test(rest[0])){const n=node(rest[1]);if(!n)return fail('La ruta no existe.');n.mode=rest[0];return record('chmod:'+path(rest[1])+':'+rest[0],`Permisos actualizados: ${rest[0]} (${academyMode(rest[0])}). Comprueba con ls -l.`);}
  if(cmd==='cp'&&rest.length===2){const n=read(rest[0]);if(!n)return fail('No se puede leer el origen.');let dest=path(rest[1]);if(m.fs[dest]?.kind==='dir')dest+='/'+path(rest[0]).split('/').pop();const parent=dest.slice(0,dest.lastIndexOf('/'))||'/';if(m.fs[parent]?.kind!=='dir')return fail('El directorio de destino no existe.');if(dest===path(rest[0]))return fail('Origen y destino son el mismo archivo.');if(m.fs[dest]?.kind==='dir')return fail('El destino es un directorio.');m.fs[dest]={...n};
    if(dest==='/home/alumno/informe.txt'){m.editorDraft=n.content;if(path(rest[0])==='/home/alumno/copias/informe.txt')m.restorePending=true;}
    return record('cp:'+path(rest[0])+':'+dest,'Copia creada en '+dest);
  }
  if(cmd==='diff'&&rest.length===2){const a=read(rest[0]),b=read(rest[1]);if(!a||!b)return fail('Se necesitan dos archivos de texto legibles.');const equal=a.content===b.content;return record('diff:'+(equal?'equal':'different'),equal?'Sin diferencias: el contenido coincide.':`Los contenidos son diferentes.\n--- ${rest[0]}\n${a.content}\n+++ ${rest[1]}\n${b.content}`);}
  if(cmd==='ip'&&rest.join(' ')==='-br addr')return record('ip addr',`lo   UNKNOWN   127.0.0.1/8\neth0 UP        ${m.net.ip}/24`);
  if(cmd==='ip'&&['addr','a'].includes(rest.join(' ')))return record('ip addr',`1: lo\n    inet 127.0.0.1/8\n2: eth0\n    inet ${m.net.ip}/24\nDatos del escenario, no de tu equipo.`);
  if(cmd==='ip'&&rest.join(' ')==='route')return record('ip route',`default via ${m.net.gateway} dev eth0\n192.0.2.0/24 dev eth0`);
  if(cmd==='free'&&(!rest.length||rest.join(' ')==='-m'))return record('free -h',rest.length?'Memoria (MiB)    total 8192    usada 2048    libre 6144':'Memoria (KiB)    total 8388608    usada 2097152    libre 6291456');
  if(cmd==='free'&&rest.join(' ')==='-h')return record('free -h','Memoria del escenario (datos sintéticos):\n              total   used   free\nMem:           8Gi    2Gi    6Gi\nNo corresponde a la memoria de tu equipo.');
  if(cmd==='ss'&&rest.join(' ')==='-lnt'){
    academySeen(m,'ss -lnt');if(m.net.web)academySeen(m,'listen:web');return ok('State    Local Address:Port\n'+(m.net.web?`LISTEN   ${m.net.port===8080?'127.0.0.1':'192.0.2.80'}:${m.net.port}`:'(sin puertos TCP en escucha en este escenario)'));
  }
  if(cmd==='config'&&rest.length===2&&rest[0]==='dns'){
    if(!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(rest[1])||rest[1].split('.').some(v=>+v>255))return fail('Introduce una dirección IPv4 válida.');m.net.dns=rest[1];return record('config:dns:'+rest[1],'Servidor DNS del escenario actualizado a '+rest[1]+'. Repite la consulta.');
  }
  if(cmd==='dig'&&rest.length===1){academySeen(m,'dig:'+rest[0]);if(rest[0]!=='portal.aula.test')return fail('Este nombre no está definido en la sala. No se realizan consultas externas.');if(m.net.dns!=='192.0.2.53')return fail('Consulta sin respuesta: servidor DNS del escenario no configurado correctamente.');return record('dig:'+rest[0]+':ok',`SERVER: ${m.net.dns}\nportal.aula.test. 300 IN A 192.0.2.80`);}
  if(cmd==='ping'&&rest.length===1){let dest=rest[0];if(dest==='portal.aula.test'){if(m.net.dns!=='192.0.2.53')return fail('No se pudo resolver el nombre en este escenario.');dest='192.0.2.80';}if(!['192.0.2.80','192.0.2.1','127.0.0.1'].includes(dest))return fail('Destino no definido en el entorno. No se envían paquetes reales.');return record('ping:'+dest+':ok',`Respuesta simulada de ${dest}: 1 solicitud, 1 respuesta.\nEsta prueba no verifica por sí sola un servicio HTTP.`);}
  if(cmd==='service'&&rest.length===2&&rest[1]==='web'&&['start','stop','status'].includes(rest[0])){if(rest[0]!=='status')m.net.web=rest[0]==='start';return record('service:'+rest[0],`Servicio web del escenario: ${m.net.web?'activo':'detenido'}. Puerto configurado: ${m.net.port}.`);}
  if(cmd==='curl'&&(rest.length===1||rest.length===2&&rest[0]==='-I')){
    const headers=rest[0]==='-I';let u;try{u=new URL(rest[headers?1:0]);}catch{return fail('Usa una URL completa, por ejemplo http://portal.aula.test.');}
    if(u.protocol!=='http:'||u.username||u.password)return fail('Este modelo admite HTTP sin credenciales y solo los destinos definidos.');
    if(!['portal.aula.test','192.0.2.80','127.0.0.1'].includes(u.hostname))return fail('Destino no definido en el entorno. No hay conexiones externas.');
    if(u.hostname==='portal.aula.test'&&m.net.dns!=='192.0.2.53')return fail('No se pudo resolver portal.aula.test.');
    if(!m.net.web||Number(u.port||80)!==m.net.port||(m.net.port===8080&&u.hostname!=='127.0.0.1'))return fail('Conexión rechazada por el escenario: revisa servicio, dirección y puerto.');
    const found=['/','/salud'].includes(u.pathname),code=found?200:404;
    academySeen(m,`curl:${u.hostname}:${code}`);if(!headers)academySeen(m,`curl:${u.hostname}:${code}:body`);
    const body=found?(m.net.port===8080?'Bienvenido al servicio local.\nAULA{SERVICIO_LOCAL}':'Portal de práctica disponible.\nEstado: correcto.'):'No se encontró ese recurso en el escenario.';
    return ok(`HTTP/1.1 ${code} ${found?'OK':'Not Found'}\nContent-Type: text/plain; charset=utf-8${headers?'':'\n\n'+body}`);
  }
  return fail('Comando o sintaxis no soportados en este modelo. Escribe help para ver lo que puedes ejecutar.');
}
function academyRunSql(raw,source=ROOM_CLIENTS){
  const error=message=>({ok:false,error:message});
  const query=raw.trim().replace(/;\s*$/,'');
  const match=/^SELECT\s+(.+?)\s+FROM\s+clientes(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+([a-z_]\w*)(?:\s+(ASC|DESC))?)?\s*$/i.exec(query);
  if(!match)return error('Este laboratorio admite SELECT sobre clientes, WHERE con comparaciones y AND, y ORDER BY simple. Revisa la sintaxis.');
  const cols=['id','nombre','edad','activo'];let rows=source.map(r=>({...r}));
  if(match[2]){
    const parts=match[2].split(/\s+AND\s+/i),predicates=[];
    for(const part of parts){const c=/^([a-z_]\w*)\s*(>=|<=|<>|!=|=|>|<)\s*(?:'((?:[^']|'')*)'|(-?\d+(?:\.\d+)?))$/i.exec(part.trim());
      if(!c||!cols.includes(c[1].toLowerCase()))return error('Filtro no soportado. Usa una columna válida, una comparación y un número o texto entre comillas simples.');
      const field=c[1].toLowerCase(),value=c[3]!==undefined?c[3].replace(/''/g,"'"):Number(c[4]);
      if(typeof rows[0]?.[field]!==typeof value&&rows.length)return error('En este modelo, nombre se compara con texto y las otras columnas con números.');
      predicates.push(r=>{const a=r[field];return c[2]==='='?a===value:['!=','<>'].includes(c[2])?a!==value:c[2]==='>'?a>value:c[2]==='<'?a<value:c[2]==='>='?a>=value:a<=value;});
    }
    rows=rows.filter(r=>predicates.every(p=>p(r)));
  }
  if(match[3]){const field=match[3].toLowerCase();if(!cols.includes(field))return error('Columna de ordenación desconocida.');const direction=match[4]?.toLowerCase()==='desc'?-1:1;rows.sort((a,b)=>(a[field]<b[field]?-1:a[field]>b[field]?1:0)*direction);}
  const sourceIds=rows.map(r=>r.id),select=match[1].trim(),aggregate=/^(COUNT|SUM|AVG)\s*\(\s*(\*|[a-z_]\w*)\s*\)$/i.exec(select);
  if(aggregate){const fn=aggregate[1].toUpperCase(),field=aggregate[2].toLowerCase();if(match[3])return error('Este modelo no combina agregación con ORDER BY.');
    if(fn==='COUNT'&&field!=='*')return error('En esta sala usa COUNT(*).');
    if(fn!=='COUNT'&&(!cols.includes(field)||field==='nombre'))return error('SUM y AVG requieren una columna numérica de la tabla.');
    const value=fn==='COUNT'?rows.length:rows.length?(rows.reduce((n,r)=>n+r[field],0)/(fn==='AVG'?rows.length:1)):null;
    return {ok:true,query:raw,columns:[`${fn}(${field})`],rows:[[value]],sourceIds,aggregate:fn,value};
  }
  const selected=select==='*'?cols:select.split(',').map(s=>s.trim().toLowerCase());
  if(!selected.length||selected.some(c=>!cols.includes(c))||new Set(selected).size!==selected.length)return error('Selecciona *, o columnas conocidas sin repetir: id, nombre, edad, activo.');
  return {ok:true,query:raw,columns:selected,rows:rows.map(r=>selected.map(c=>r[c])),sourceIds,aggregate:null};
}
function academyTraceLimit(t){return Math.max(0,t.values.length-(t.limit==='short'?1:0));}
function academyTraceStep(t){if(t.cursor>=academyTraceLimit(t))return;const i=t.cursor,value=t.values[i];t.total+=value;t.rows.push({i,value,total:t.total});t.cursor++;}
function academyGateResult(g,age=g.age,paid=g.paid){const ageOK=g.op==='>='?age>=18:age>18;return g.join==='and'?ageOK&&paid:ageOK||paid;}
function academyCheckout(d){
  const qty=parseFocusNumber(d.qty),discount=parseFocusNumber(d.discount);
  const money=v=>/^(?:\d+)(?:[.,]\d{1,2})?$/.test(String(v).trim())?Math.round(parseFocusNumber(v)*100):NaN;
  const unit=money(d.unit),shipping=money(d.shipping),payment=money(d.payment);
  if(!Number.isInteger(qty)||qty<1||qty>1000||!Number.isInteger(discount)||discount<0||discount>100||[unit,shipping,payment].some(x=>!Number.isFinite(x)||x<0||x>10000000))return {ok:false,error:'Usa cantidad entera de 1 a 1000, descuento entero de 0 a 100 e importes no negativos con hasta dos decimales (máximo 100 000).'};
  const subtotal=qty*unit,saving=Math.round(subtotal*discount/100),total=subtotal-saving+shipping;
  return {ok:true,qty,unit,discount,shipping,payment,subtotal,saving,total,change:payment-total};
}
function academyCheckCondition(check,m){
  const [kind,a,b]=check;
  if(kind==='seen')return !!m.seen[a];
  if(kind==='cwd')return m.cwd===a;
  if(kind==='mode')return m.fs[a]?.mode===b;
  if(kind==='verifiedModes')return !!m.seen.verifiedModes&&m.fs['/home/alumno/secreto.txt']?.mode==='600'&&m.fs['/home/alumno/copia.sh']?.mode==='700';
  if(kind==='directory')return m.fs[a]?.kind==='dir';
  if(kind==='fileContains')return m.fs[a]?.kind==='file'&&m.fs[a].content.includes(b);
  if(kind==='sameFiles')return m.fs[a]?.kind==='file'&&m.fs[b]?.kind==='file'&&m.fs[a].content===m.fs[b].content;
  if(kind==='dns')return m.net.dns===a;
  if(kind==='web')return m.net.web===a;
  if(kind==='packet')return m.packets.selected===a;
  if(kind==='packetFilter')return m.packets.filter===a;
  if(kind==='bits')return m.bits===a;
  if(kind==='traceAt')return m.trace.cursor===a&&m.trace.total===b;
  if(kind==='traceEnd')return m.trace.limit===a&&m.trace.cursor===academyTraceLimit(m.trace)&&m.trace.total===b;
  if(kind==='traceValues')return JSON.stringify(m.trace.values)===JSON.stringify(a);
  if(kind==='gateCase')return !!m.gate.last&&Object.entries(a).every(([key,value])=>m.gate.last[key]===value)&&m.gate.last.join===m.gate.join&&m.gate.last.op===m.gate.op&&m.gate.last.age===m.gate.age&&m.gate.last.paid===m.gate.paid;
  if(kind==='gateSuite')return m.gate.join==='and'&&m.gate.op==='>='&&m.gate.suite?.every(r=>r.actual===r.expected)&&m.gate.suite.length===3;
  if(kind==='checkout')return m.checkout.last?.ok&&Object.entries(a).every(([key,value])=>m.checkout.last[key]===value)&&academyCheckout(m.checkout.draft).ok&&Object.entries(a).every(([key,value])=>academyCheckout(m.checkout.draft)[key]===value);
  if(kind==='sql'){
    const q=m.sql.last;if(!q?.ok||q.query.trim()!==m.sql.draft.trim())return false;
    const ids=q.sourceIds.slice().sort((a,b)=>a-b).join(','),columns=q.columns.join(',');
    if(a==='all')return ids==='1,2,3,4,5,6'&&columns==='id,nombre,edad,activo'&&!q.aggregate;
    if(a==='names')return ids==='1,2,3,4,5,6'&&columns==='nombre'&&!q.aggregate;
    if(a==='adultNames')return ids==='2,3,4,6'&&columns==='nombre'&&!q.aggregate;
    if(a==='activeAdultNames')return ids==='2,4,6'&&columns==='nombre'&&!q.aggregate;
    if(a==='adultCount')return ids==='2,3,4,6'&&q.aggregate==='COUNT'&&q.value===4;
  }
  return false;
}


let academyGraphicSerial=0;
function academyVisualDefaults(){return {percent:25,bits:13,grade:6,permissions:[6,4,0],network:0,payload:1,threshold:18,operator:'>=',memory:{saved:1,working:null}};}
function academyDiagram(id,values={}){
  const v={...academyVisualDefaults(),...values},uid='ac-diagram-'+(++academyGraphicSerial);
  const ink='var(--ink)',muted='var(--muted)',line='var(--line)',mint='var(--focus-accent)',soft='var(--focus-soft)',panel='var(--panel)',blue='var(--primary)',amber='var(--warning)';
  const rect=(x,y,w,h,fill=panel,stroke=line,r=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const text=(x,y,s,size=15,fill=ink,anchor='start',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
  const arrow=(x1,y1,x2,y2,color=mint)=>`<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2" marker-end="url(#${uid}-arrow)"/>`;
  const label=(x,y,s,color=mint)=>text(x,y,s,12,color,'start',700);
  let content='',desc='';
  if(id==='matematicas'){
    const p=v.percent;desc=`Cien casillas: ${p} representan el descuento. Sobre 100 reales, ahorras ${p} y pagas ${100-p}.`;
    content=label(34,32,'UNA CANTIDAD, CIEN PARTES');
    for(let i=0;i<100;i++)content+=rect(36+(i%10)*23,53+Math.floor(i/10)*23,18,18,i<p?mint:panel,i<p?mint:line,4);
    content+=rect(320,52,358,215,panel)+text(344,88,'Un precio de R$ 100',21,ink,'start',600)+text(344,129,`${p} % de descuento`,18,mint)+text(344,167,`Ahorras R$ ${p}`,16,muted)+text(344,216,`Pagas R$ ${100-p}`,29,ink,'start',600)+text(36,307,'La parte que quitas y la parte que pagas son cantidades distintas.',13,muted);
  }else if(id==='binario'){
    const weights=[128,64,32,16,8,4,2,1];desc=`Ocho bits representan ${v.bits}. Cada tarjeta encendida aporta su peso; las demás aportan cero.`;
    content=label(32,34,'CADA POSICIÓN TIENE SU PROPIO VALOR');
    weights.forEach((w,i)=>{const on=!!(v.bits&w),x=30+i*85;content+=rect(x,71,73,139,on?soft:panel,on?mint:line)+text(x+36.5,102,w,16,muted,'middle')+text(x+36.5,160,on?'1':'0',40,on?mint:muted,'middle',600)+text(x+36.5,191,on?`+${w}`:'+0',14,on?mint:muted,'middle');});
    content+=text(360,265,weights.filter(w=>v.bits&w).join(' + ')+' = '+v.bits,24,ink,'middle',600)+text(360,301,'La suma de los pesos activos da el valor decimal.',14,muted,'middle');
  }else if(id==='algoritmos'){
    const passed=v.grade>=6;desc=`Una nota de ${v.grade} se compara con 6. Se sigue la rama ${passed?'aprobado':'repasar'} y después se continúa.`;
    content=rect(32,100,135,66,panel)+text(99,126,'Leer nota',16,ink,'middle',600)+text(99,151,v.grade,20,blue,'middle',600)+arrow(170,133,232,133)+`<path d="M310 72 L388 133 L310 194 L232 133 Z" fill="${soft}" stroke="${mint}"/>`+text(310,139,'nota ≥ 6',18,ink,'middle',600);
    content+=arrow(388,118,468,74,passed?mint:line)+label(414,78,'SÍ',passed?mint:muted)+rect(473,38,190,68,passed?soft:panel,passed?mint:line)+text(568,80,'Aprobado',20,passed?mint:muted,'middle',600);
    content+=arrow(388,150,468,213,!passed?amber:line)+label(415,211,'NO',!passed?amber:muted)+rect(473,185,190,68,!passed?'var(--light-warn)':panel,!passed?amber:line)+text(568,226,'Repasar',20,!passed?amber:muted,'middle',600)+text(34,292,'Una condición elige una rama. No se ejecutan las dos.',15,muted);
  }else if(id==='memoria'){
    const m=v.memory;desc=`Almacenamiento: versión ${m.saved}. RAM: ${m.working===null?'sin documento cargado':'versión '+m.working}. Guardar copia la versión de trabajo al almacenamiento.`;
    content=label(28,32,'TRABAJAR Y CONSERVAR SON FUNCIONES DIFERENTES')+rect(28,81,190,150,panel)+rect(264,81,190,150,m.working===null?panel:soft)+rect(500,81,190,150,panel);
    content+=text(123,117,'SSD',25,blue,'middle',700)+text(123,145,'Almacenamiento',14,muted,'middle')+text(123,191,`Versión ${m.saved}`,22,ink,'middle',600);
    content+=arrow(222,140,258,140)+arrow(258,181,222,181,blue)+text(359,117,'RAM',25,mint,'middle',700)+text(359,145,'Trabajo temporal',14,muted,'middle')+text(359,191,m.working===null?'Sin cargar':`Versión ${m.working}`,22,ink,'middle',600);
    content+=arrow(459,157,494,157)+text(595,117,'CPU',25,blue,'middle',700)+text(595,150,'Ejecuta',16,muted,'middle')+text(595,176,'instrucciones',16,muted,'middle')+text(28,282,'Al apagar, el modelo pierde la copia en RAM y conserva lo guardado.',14,muted);
  }else if(id==='permisos'){
    desc=`Permisos ${v.permissions.join('')}: propietario, grupo y otros, sumando lectura 4, escritura 2 y ejecución 1 por separado.`;
    content=label(34,32,'TRES GRUPOS · TRES OPERACIONES');
    ['Propietario','Grupo','Otros'].forEach((name,i)=>{const x=30+i*230,n=v.permissions[i];content+=rect(x,61,210,205,panel)+text(x+105,95,name,19,ink,'middle',600);[4,2,1].forEach((w,j)=>{const on=!!(n&w);content+=rect(x+18+j*60,117,54,55,on?soft:panel,on?mint:line,10)+text(x+45+j*60,152,['r','w','x'][j],24,on?mint:muted,'middle',600)+text(x+45+j*60,197,w,15,muted,'middle');});content+=text(x+105,244,n,30,mint,'middle',600);});
    content+=text(360,303,`${v.permissions.join('')} = ${v.permissions.map(academyModeDigit).join('  ')}`,21,ink,'middle',600);
  }else if(id==='redes'){
    const s=v.network;desc=['El cliente dispone de dirección, prefijo y puerta de enlace.','DNS relaciona portal.aula.test con una dirección.','El cliente llega al servidor y a su puerto.','HTTP intercambia una petición y una respuesta.'][s];
    content=label(27,30,['01 · CONFIGURAR EL EQUIPO','02 · CONSULTAR EL NOMBRE','03 · CONECTAR CON EL SERVICIO','04 · PEDIR EL CONTENIDO'][s]);
    content+=rect(30,90,175,112,soft,mint)+text(117,130,'Cliente',23,ink,'middle',600)+text(117,159,'192.0.2.20',15,muted,'middle')+rect(272,90,175,112,panel)+text(359,130,'Router',23,ink,'middle',600)+text(359,159,'Puerta de enlace',13,muted,'middle')+rect(514,90,175,112,s>=2?soft:panel,s>=2?mint:line)+text(601,130,'Servidor',23,ink,'middle',600)+text(601,159,'192.0.2.80:80',15,muted,'middle');
    content+=arrow(209,143,267,143,s>=2?mint:line)+arrow(451,143,509,143,s>=2?mint:line)+rect(272,243,175,54,s===1?soft:panel,s===1?mint:line)+text(359,276,'DNS · nombres',17,ink,'middle',600);
    if(s===1)content+=arrow(120,208,267,269);
    if(s===3)content+=`<path d="M600 80 L600 56 L118 56 L118 80" stroke="${blue}" stroke-width="2" fill="none" marker-end="url(#${uid}-arrow)"/>`+text(359,77,'petición / respuesta HTTP',13,blue,'middle');
    content+=text(30,232,'Dirección ≠ nombre ≠ puerto',14,muted);
  }else if(id==='paquetes'){
    const n=v.payload,padding=Math.max(0,60-(54+n)),total=54+n+padding;desc=`Ejemplo Ethernet: trama ${total} bytes, datos TCP ${n} bytes y relleno ${padding} bytes. Sin opciones y sin FCS.`;
    content=label(30,31,'LA ENVOLTURA TAMBIÉN OCUPA ESPACIO');
    const chunks=[['Ethernet',14,blue],['IPv4',20,blue],['TCP',20,blue],['Datos TCP',n,mint],['Relleno',padding,muted]];
    chunks.forEach(([name,size,color],i)=>{const x=30+i*138;content+=rect(x,84,128,115,name==='Datos TCP'?soft:panel,color)+text(x+64,119,name,16,color,'middle',600)+text(x+64,164,`${size} B`,25,ink,'middle',600);});
    content+=text(30,241,`Length: ${total} B`,24,ink,'start',600)+text(360,241,`TCP Segment Len: ${n} B`,23,mint,'start',600)+text(30,286,'Modelo sin opciones, sin FCS y con mínimo de 60 B. Dibujo no a escala.',13,muted);
  }else if(id==='sql'){
    const rows=ROOM_CLIENTS,passed=rows.filter(r=>r.edad>=v.threshold);desc=`La condición edad mayor o igual a ${v.threshold} selecciona ${passed.length} de ${rows.length} filas. La tabla original se conserva.`;
    content=label(29,32,'FROM: LA TABLA')+label(420,32,`WHERE edad ≥ ${v.threshold}`)+rect(28,51,280,246,panel)+rect(410,51,280,246,panel);
    content+=text(47,79,'nombre',15,muted)+text(222,79,'edad',15,muted)+text(429,79,'SELECT nombre',15,mint);
    rows.forEach((r,i)=>{const y=111+i*31;content+=text(47,y,r.nombre,16)+text(238,y,r.edad,16,muted,'middle');});
    passed.forEach((r,i)=>{content+=rect(422,90+i*31,255,28,soft,'none',6)+text(434,110+i*31,r.nombre,16,mint);});
    if(!passed.length)content+=text(429,119,'Sin filas que cumplan',15,muted);
    content+=arrow(316,170,402,170)+text(360,157,'filtrar',12,muted,'middle');
  }else{
    const values=[17,18,19];desc=`Comparar ${v.operator} 18: el caso 18 ${v.operator==='>='?'coincide':'no coincide'} con el requisito de admitir desde 18.`;
    content=label(31,32,'ELIGE CASOS QUE DISTINGAN LAS REGLAS')+text(360,79,`Regla actual: edad ${v.operator} 18`,25,ink,'middle',600);
    values.forEach((age,i)=>{const expected=age>=18,actual=v.operator==='>='?age>=18:age>18,same=expected===actual,x=30+i*230;content+=rect(x,110,210,155,same?soft:'var(--light-warn)',same?mint:amber)+text(x+105,151,`${age} años`,23,ink,'middle',600)+text(x+105,187,`Esperado: ${expected?'sí':'no'}`,15,muted,'middle')+text(x+105,216,`Observado: ${actual?'sí':'no'}`,15,same?mint:amber,'middle')+text(x+105,246,same?'Coincide':'Revisar el límite',14,same?mint:amber,'middle',700);});
    content+=text(360,302,'El caso exactamente igual al límite revela la diferencia.',14,muted,'middle');
  }
  return `<svg class="academy-diagram" viewBox="0 0 720 330" role="img" aria-labelledby="${uid}-title ${uid}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${uid}-title">${esc(ACADEMY.guides.find(g=>g.id===id)?.title||'Comprobar una regla')}</title><desc id="${uid}-desc">${esc(desc)}</desc><defs><marker id="${uid}-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0,0 L7,3.5 L0,7" fill="context-stroke"/></marker></defs><g font-family="system-ui, sans-serif">${content}</g></svg>`;
}
function academyModeDigit(n){return `${n&4?'r':'-'}${n&2?'w':'-'}${n&1?'x':'-'}`;}
function academyVisualControls(id,v){
  if(id==='matematicas')return `<label>Descuento: <output id="visual-value">${v.percent} %</output><input type="range" id="visual-range" min="0" max="100" value="${v.percent}"></label><p>Cambia el porcentaje y predice cuánto quedará antes de mirar el recibo.</p>`;
  if(id==='binario')return `<div class="atlas-bit-controls">${[128,64,32,16,8,4,2,1].map(w=>`<button class="chip ${v.bits&w?'active':''}" data-atlas-bit="${w}" aria-pressed="${!!(v.bits&w)}">${w}</button>`).join('')}</div><p>Activa pesos. Cada clic cambia un bit y vuelve a calcular la cantidad.</p>`;
  if(id==='algoritmos')return `<label>Nota: <output id="visual-value">${v.grade}</output><input type="range" id="visual-range" min="0" max="10" value="${v.grade}"></label><p>Observa qué rama cambia cuando la nota pasa de 5 a 6.</p>`;
  if(id==='memoria')return `<div class="btn-row"><button class="btn outline smallbtn" data-memory="load">Cargar</button><button class="btn outline smallbtn" data-memory="edit" ${v.memory.working===null?'disabled':''}>Editar en RAM</button><button class="btn outline smallbtn" data-memory="save" ${v.memory.working===null?'disabled':''}>Guardar</button><button class="btn outline smallbtn" data-memory="off">Apagar</button></div><p>Prueba editar y apagar sin guardar. Después repite guardando: compara la versión que recuperas.</p>`;
  if(id==='permisos')return `<div class="atlas-permissions">${['Propietario','Grupo','Otros'].map((group,i)=>`<fieldset><legend>${group}</legend>${[4,2,1].map((w,j)=>`<label><input type="checkbox" data-permission-group="${i}" data-permission-weight="${w}" ${v.permissions[i]&w?'checked':''}>${['Leer','Escribir','Ejecutar'][j]}</label>`).join('')}</fieldset>`).join('')}</div>`;
  if(id==='redes')return `<div class="toolbar">${['Configurar','Resolver nombre','Conectar','Solicitar página'].map((s,i)=>`<button class="chip ${v.network===i?'active':''}" data-network-step="${i}">${i+1}. ${s}</button>`).join('')}</div><p>Selecciona una etapa para identificar su responsabilidad. Es una secuencia conceptual simplificada.</p>`;
  if(id==='paquetes')return `<label>Datos TCP: <output id="visual-value">${v.payload} B</output><input type="range" id="visual-range" min="0" max="40" value="${v.payload}"></label><p>El relleno solo completa el mínimo del ejemplo. No se convierte en datos TCP.</p>`;
  if(id==='sql')return `<label>Edad mínima: <output id="visual-value">${v.threshold}</output><input type="range" id="visual-range" min="0" max="35" value="${v.threshold}"></label><p>La tabla de origen no cambia al mover el filtro: cambia el resultado.</p>`;
  return `<label>Comparación que implementa la regla <select id="visual-operator"><option value=">=" ${v.operator==='>='?'selected':''}>Mayor o igual (>=)</option><option value=">" ${v.operator==='>'?'selected':''}>Mayor que (>)</option></select></label><p>El requisito es aceptar desde 18. Cambia la comparación e identifica qué prueba deja de coincidir.</p>`;
}


function emptyAcademy(){return {junior:jrEmpty(),cafe:cafeEmpty(),rooms:{},guides:{},books:{},terms:{saved:{},reviews:{}},projects:{},roomArchive:[],freeTerminal:null};}
function academyRoomDef(id){return ACADEMY.rooms.find(r=>r.id===id);}
function academyGuideDef(id){return ACADEMY.guides.find(g=>g.id===id);}
function academyNewRoom(id){return {step:0,solved:{},drafts:{},hints:{},feedback:{},notes:'',model:academyFreshModel(id),updated:Date.now()};}
function academyNormalizeModel(id,raw){
  const base=academyFreshModel(id);if(!isRecord(raw))return base;
  const m={...base,...raw};
  m.fs={...base.fs};
  if(isRecord(raw.fs))for(const [path,node] of Object.entries(raw.fs))if(path.startsWith('/')&&isRecord(node)&&['file','dir'].includes(node.kind)&&/^[0-7]{3}$/.test(node.mode)&&(node.kind==='dir'||typeof node.content==='string'))m.fs[path]={...node};
  m.cwd=m.fs[raw.cwd]?.kind==='dir'?raw.cwd:base.cwd;
  m.seen=isRecord(raw.seen)?{...raw.seen}:{};
  m.log=Array.isArray(raw.log)?raw.log.filter(x=>isRecord(x)&&typeof x.command==='string'&&typeof x.output==='string').slice(-100):[];
  m.net={...base.net,...(isRecord(raw.net)?raw.net:{})};m.net.web=m.net.web===true;
  m.bits=Number.isInteger(raw.bits)&&raw.bits>=0&&raw.bits<=255?raw.bits:0;
  m.sql={...base.sql,...(isRecord(raw.sql)?raw.sql:{})};if(typeof m.sql.draft!=='string')m.sql.draft=base.sql.draft;
  if(m.sql.last&&(!Array.isArray(m.sql.last.sourceIds)||!Array.isArray(m.sql.last.columns)||typeof m.sql.last.query!=='string'))m.sql.last=null;
  m.packets={...base.packets,...(isRecord(raw.packets)?raw.packets:{})};if(!['','tcp','dns','tcp.len == 0'].includes(m.packets.filter))m.packets.filter='';
  m.trace={...base.trace,...(isRecord(raw.trace)?raw.trace:{})};
  if(!Array.isArray(m.trace.values)||m.trace.values.length<1||m.trace.values.length>8||m.trace.values.some(n=>!Number.isInteger(n)||n<0||n>100))m.trace.values=[2,4,6];
  if(!['short','full'].includes(m.trace.limit))m.trace.limit='short';
  m.trace.cursor=Math.max(0,Math.min(academyTraceLimit(m.trace),Math.trunc(Number(m.trace.cursor)||0)));
  m.trace.total=m.trace.values.slice(0,m.trace.cursor).reduce((a,b)=>a+b,0);m.trace.rows=[];
  let sum=0;for(let i=0;i<m.trace.cursor;i++){sum+=m.trace.values[i];m.trace.rows.push({i,value:m.trace.values[i],total:sum});}
  m.gate={...base.gate,...(isRecord(raw.gate)?raw.gate:{})};m.gate.join=m.gate.join==='and'?'and':'or';m.gate.op=m.gate.op==='>'?'>':'>=';m.gate.age=Math.min(100,Math.max(0,Number(m.gate.age)||0));m.gate.paid=m.gate.paid===true;
  m.checkout={...base.checkout,...(isRecord(raw.checkout)?raw.checkout:{}),draft:{...base.checkout.draft,...(isRecord(raw.checkout?.draft)?raw.checkout.draft:{})}};
  m.editorDraft=typeof raw.editorDraft==='string'?raw.editorDraft:base.editorDraft;
  return m;
}
function normalizeAcademy(raw){
  const a=emptyAcademy();if(!isRecord(raw))return a;
  for(const room of ACADEMY.rooms){const r=raw.rooms?.[room.id];if(!isRecord(r))continue;
    const fresh=academyNewRoom(room.id),solved={};for(let i=0;i<room.steps.length;i++)if(isRecord(r.solved?.[i])&&Number.isFinite(r.solved[i].at))solved[i]={...r.solved[i]};
    a.rooms[room.id]={...fresh,...r,solved,drafts:isRecord(r.drafts)?r.drafts:{},hints:isRecord(r.hints)?r.hints:{},feedback:isRecord(r.feedback)?r.feedback:{},notes:typeof r.notes==='string'?r.notes:'',model:academyNormalizeModel(room.id,r.model)};
    const frontier=room.steps.findIndex((_,i)=>!solved[i]);a.rooms[room.id].step=Math.max(0,Math.min(frontier===-1?6:frontier,Math.trunc(Number(r.step)||0)));
  }
  for(const g of ACADEMY.guides)if(isRecord(raw.guides?.[g.id])){
    const old=raw.guides[g.id],visual={...academyVisualDefaults(),...(isRecord(old.visual)?old.visual:{})};
    visual.memory={...academyVisualDefaults().memory,...(isRecord(visual.memory)?visual.memory:{})};
    if(!Array.isArray(visual.permissions)||visual.permissions.length!==3||visual.permissions.some(n=>!Number.isInteger(n)||n<0||n>7))visual.permissions=[6,4,0];
    a.guides[g.id]={...old,chapter:Math.max(0,Math.min(3,Math.trunc(Number(old.chapter)||0))),read:isRecord(old.read)?old.read:{},notes:typeof old.notes==='string'?old.notes:'',visual};
  }
  for(const b of ACADEMY.books)if(isRecord(raw.books?.[b.id])&&['pending','reading','consulted'].includes(raw.books[b.id].status))a.books[b.id]={...raw.books[b.id]};
  for(const t of ACADEMY.terms){if(raw.terms?.saved?.[t.id]===true)a.terms.saved[t.id]=true;if(isRecord(raw.terms?.reviews?.[t.id]))a.terms.reviews[t.id]={...raw.terms.reviews[t.id]};}
  for(const p of ACADEMY.projects)if(isRecord(raw.projects?.[p.id])){const r=raw.projects[p.id];a.projects[p.id]={...r,text:typeof r.text==='string'?r.text:p.starter,checks:[0,1,2,3].map(i=>r.checks?.[i]===true)};}
  a.junior=jrNormalize(raw.junior);a.cafe=cafeNormalize(raw.cafe);
  a.roomArchive=Array.isArray(raw.roomArchive)?raw.roomArchive:[];
  a.freeTerminal=raw.freeTerminal?academyNormalizeModel('libre',raw.freeTerminal):null;
  return a;
}
function academyMerge(aRaw,bRaw){
  const a=normalizeAcademy(aRaw),b=normalizeAcademy(bRaw),out=emptyAcademy();
  out.junior=jrMerge(a.junior,b.junior);out.cafe=cafeMerge(a.cafe,b.cafe);
  out.roomArchive=[...a.roomArchive,...b.roomArchive];
  const mergeText=(x,y)=>!x?y:!y||x===y||x.includes(y)?x:`${x}\n\n— Contenido importado —\n${y}`;
  for(const r of ACADEMY.rooms){const x=a.rooms[r.id],y=b.rooms[r.id];if(!x&&!y)continue;if(!x||!y){out.rooms[r.id]=x||y;continue;}
    const newer=(y.updated||0)>(x.updated||0)?y:x,older=newer===x?y:x;
    out.rooms[r.id]={...newer,solved:{...older.solved,...newer.solved},drafts:{...older.drafts,...newer.drafts},hints:{...older.hints,...newer.hints},notes:mergeText(x.notes,y.notes)};
    if(JSON.stringify(x.model)!==JSON.stringify(y.model))out.roomArchive.push({id:r.id,at:Date.now(),record:older});
  }
  for(const key of ['guides','books','projects'])for(const id of new Set([...Object.keys(a[key]),...Object.keys(b[key])])){
    const x=a[key][id],y=b[key][id];out[key][id]=!x?y:!y?x:(y.updated||0)>(x.updated||0)?y:x;
    if(x&&y&&key==='guides')out[key][id]={...out[key][id],read:{...x.read,...y.read},notes:mergeText(x.notes,y.notes)};
    if(x&&y&&key==='projects')out[key][id]={...out[key][id],text:mergeText(x.text,y.text),checks:[0,1,2,3].map(i=>x.checks[i]||y.checks[i])};
  }
  out.terms.saved={...b.terms.saved,...a.terms.saved};
  for(const id of new Set([...Object.keys(a.terms.reviews),...Object.keys(b.terms.reviews)])){const x=a.terms.reviews[id],y=b.terms.reviews[id];out.terms.reviews[id]=!x?y:!y?x:(y.at||0)>(x.at||0)?y:x;}
  out.freeTerminal=a.freeTerminal||b.freeTerminal;
  return normalizeAcademy(out);
}
function academyRoomRecord(id){return state.academy.rooms[id]??(state.academy.rooms[id]=academyNewRoom(id));}
function academyRoomSolved(id){return Object.keys(state.academy.rooms[id]?.solved||{}).length;}
function academySaveRoom(id){academyRoomRecord(id).updated=Date.now();return save();}
function academyGuideRecord(id){return state.academy.guides[id]??(state.academy.guides[id]={chapter:0,read:{},notes:'',visual:academyVisualDefaults(),updated:Date.now()});}
function academyDownload(name,body,type='text/markdown;charset=utf-8'){
  const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function academyFold(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}


let academyRoomFilter='Todas',academyRoomQuery='',academyGuideFilter='Todos';
let academyTermQuery='',academyTermCategory='Todas',academyTermSaved=false,academyTermLimit=24;
let academyLibrarySection='books',academyBookFilter='Todos',academyBookLanguage='Todos';
let academyFlash=null;

function academyHomeBlock(){
  const done=ACADEMY.rooms.filter(r=>academyRoomSolved(r.id)===r.steps.length).length;
  return `<section class="academy-home"><div class="section-title"><div><div class="kicker">APRENDER HACIENDO</div><h2>Más caminos para entenderlo</h2></div><a class="tag small" href="#/proyectos">Crear un proyecto →</a></div><div class="academy-portals">
    <a class="academy-portal" href="#/salas">${icon('terminal')}<strong>Salas prácticas</strong><small>${ACADEMY.rooms.length} misiones · ${done} completadas</small></a>
    <a class="academy-portal" href="#/atlas">${icon('route')}<strong>Atlas visual</strong><small>${ACADEMY.guides.length} capítulos ilustrados e interactivos</small></a>
    <a class="academy-portal" href="#/diccionario">${icon('book')}<strong>Diccionario</strong><small>${ACADEMY.terms.length} términos · español, portugués e inglés</small></a>
    <a class="academy-portal" href="#/biblioteca">${icon('notebook')}<strong>Biblioteca comentada</strong><small>${ACADEMY.books.length} libros y ${ACADEMY.resources.length} recursos</small></a>
  </div></section>`;
}
function academyIntro(title,description,kicker,number,caption){return `<div class="academy-intro"><div><div class="kicker">${esc(kicker)}</div><h1>${esc(title)}</h1><p class="lead">${esc(description)}</p></div>${number!==undefined?`<div class="academy-stamp"><strong>${number}</strong>${esc(caption)}</div>`:''}</div>`;}
function viewAcademyAtlas(id){
  if(id){if(!academyGuideDef(id)){navigate('#/atlas');return;}viewAcademyGuide(id);return;}
  shellView(`${academyIntro('Verlo, moverlo, entenderlo.','Capítulos ampliados con ilustraciones que responden a tus decisiones. Lee por partes, cambia un dato y comprueba si ocurre lo que esperabas.','ATLAS VISUAL',ACADEMY.guides.length,'capítulos con imágenes')}
    ${cafeBanner()}<div class="academy-grid">${ACADEMY.guides.map(g=>`<article class="academy-tile"><a class="academy-cover" href="#/atlas/${g.id}" aria-label="Abrir capítulo ${esc(g.title)}">${academyDiagram(g.id)}</a><div class="academy-tile-body"><div class="academy-meta"><span>${esc(g.category)}</span><span>${Object.keys(state.academy.guides[g.id]?.read||{}).length}/4 leídas por ti</span></div><h2>${esc(g.title)}</h2><p>${esc(g.subtitle)}</p><div class="btn-row"><a class="btn outline" href="#/atlas/${g.id}">Abrir capítulo →</a></div></div></article>`).join('')}</div>`);
}
function viewAcademyGuide(id,focus=false){
  const g=academyGuideDef(id),r=academyGuideRecord(id),part=g.sections[r.chapter];
  shellView(`<div class="academy-reading"><div class="academy-breadcrumb"><a href="#/atlas">← Atlas visual</a><span>${esc(g.category)} · 4 partes</span></div><div class="kicker">COMPRENDER CON IMÁGENES</div><h1>${esc(g.title)}</h1><p class="lead">${esc(g.subtitle)}</p>
    <figure class="academy-figure"><div class="academy-figure-sheet" id="atlas-image">${academyDiagram(id,r.visual)}</div><figcaption>Ilustración interactiva del concepto. En pantallas pequeñas puedes desplazar el diagrama horizontalmente.</figcaption><div class="academy-controls" id="atlas-controls">${academyVisualControls(id,r.visual)}</div></figure>
    <nav class="chapter-nav" aria-label="Partes del capítulo">${g.sections.map((s,i)=>`<button data-chapter="${i}" class="${i===r.chapter?'active':''}" ${i===r.chapter?'aria-current="step"':''}><span>${r.read[i]?'✓ LEÍDA':'PARTE '+(i+1)}</span>${esc(s.title)}</button>`).join('')}</nav>
    <section class="academy-chapter"><div class="kicker">PARTE ${r.chapter+1} DE 4</div><h2 id="academy-chapter-heading" tabindex="-1">${esc(part.title)}</h2>${part.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}
      <div class="btn-row"><button class="btn outline" id="chapter-prev" ${r.chapter===0?'disabled':''}>← Anterior</button><button class="btn" id="chapter-read">${r.read[r.chapter]?'Lectura registrada':'Marcar esta parte como leída'}</button><button class="btn outline" id="chapter-next" ${r.chapter===3?'disabled':''}>Siguiente →</button></div><p class="small muted" style="margin-top:12px">Este registro indica lo que has leído; las comprobaciones prácticas están en las salas.</p>
    </section>
    <details class="academy-example"><summary style="cursor:pointer;font-weight:600">Un ejemplo resuelto, con comprobación</summary><h3 style="margin-top:18px">${esc(g.example.problem)}</h3><ol>${g.example.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><strong>Comprobación:</strong> ${esc(g.example.check)}</p></details>
    <section class="academy-recall"><h2>Reconstrúyelo sin mirar</h2><ol>${g.questions.map(q=>`<li>${esc(q)}</li>`).join('')}</ol><label class="small" for="guide-notes">Tu explicación y dudas</label><textarea id="guide-notes" class="academy-note" placeholder="Escribe tu razonamiento. Se guarda como apunte, sin calificación automática.">${esc(r.notes)}</textarea></section>
    <div class="academy-related"><strong>Ahora puedes probarlo en una sala</strong><div class="btn-row">${g.rooms.map(id=>`<a class="btn outline smallbtn" href="#/sala/${id}">${esc(academyRoomDef(id).title)} →</a>`).join('')}</div></div>
    <div class="academy-source-links">Para contrastar y profundizar: ${g.sources.map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`).join('')}</div></div>`,{narrow:true});
  const saveGuide=()=>{r.updated=Date.now();save();};
  $$('[data-chapter]').forEach(b=>b.onclick=()=>{r.chapter=+b.dataset.chapter;saveGuide();viewAcademyGuide(id,true);});
  $('#chapter-prev').onclick=()=>{if(r.chapter>0)r.chapter--;saveGuide();viewAcademyGuide(id,true);};
  $('#chapter-next').onclick=()=>{if(r.chapter<3)r.chapter++;saveGuide();viewAcademyGuide(id,true);};
  $('#chapter-read').onclick=()=>{r.read[r.chapter]=Date.now();saveGuide();viewAcademyGuide(id,true);};
  $('#guide-notes').oninput=e=>{r.notes=e.target.value;saveGuide();};
  const drawVisual=()=>{$('#atlas-image').innerHTML=academyDiagram(id,r.visual);saveGuide();};
  $('#visual-range')?.addEventListener('input',e=>{const key={matematicas:'percent',algoritmos:'grade',paquetes:'payload',sql:'threshold'}[id];r.visual[key]=+e.target.value;$('#visual-value').textContent=e.target.value+(id==='matematicas'?' %':id==='paquetes'?' B':'');drawVisual();});
  $$('[data-atlas-bit]').forEach(b=>b.onclick=()=>{r.visual.bits^=+b.dataset.atlasBit;const on=!!(r.visual.bits&+b.dataset.atlasBit);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));drawVisual();});
  $$('[data-permission-group]').forEach(el=>el.onchange=()=>{const i=+el.dataset.permissionGroup,w=+el.dataset.permissionWeight;r.visual.permissions[i]=el.checked?r.visual.permissions[i]|w:r.visual.permissions[i]&~w;drawVisual();});
  $$('[data-network-step]').forEach(b=>b.onclick=()=>{r.visual.network=+b.dataset.networkStep;$$('[data-network-step]').forEach(x=>x.classList.toggle('active',x===b));drawVisual();});
  $$('[data-memory]').forEach(b=>b.onclick=()=>{const m=r.visual.memory;if(b.dataset.memory==='load')m.working=m.saved;if(b.dataset.memory==='edit'&&m.working!==null)m.working++;if(b.dataset.memory==='save'&&m.working!==null)m.saved=m.working;if(b.dataset.memory==='off')m.working=null;$$('[data-memory]').forEach(x=>{if(['edit','save'].includes(x.dataset.memory))x.disabled=m.working===null;});drawVisual();});
  $('#visual-operator')?.addEventListener('change',e=>{r.visual.operator=e.target.value;drawVisual();});
  if(focus){$('#academy-chapter-heading').focus({preventScroll:true});$('#academy-chapter-heading').scrollIntoView({block:'center'});}
}

function viewAcademyDictionary(){
  const saved=Object.keys(state.academy.terms.saved).filter(id=>state.academy.terms.saved[id]).length;
  shellView(`${academyIntro('Que una palabra no te frene.','Definiciones en español, equivalencias en portugués e inglés, ejemplos y confusiones frecuentes. Guarda lo que quieras practicar con tarjetas.','DICCIONARIO VIVO',ACADEMY.terms.length,'términos explicados')}
    <div class="academy-tools"><label class="academy-sr-only" for="dictionary-search">Buscar término, traducción o ejemplo</label><input type="search" id="dictionary-search" value="${esc(academyTermQuery)}" placeholder="Busca por ejemplo: variable, arquivo, payload…"><label class="academy-sr-only" for="dictionary-category">Área del diccionario</label><select id="dictionary-category" class="academy-select">${['Todas',...new Set(ACADEMY.terms.map(t=>t.category))].map(c=>`<option ${c===academyTermCategory?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
    <div class="toolbar"><button class="chip ${!academyTermSaved?'active':''}" id="dictionary-all">Todos los términos</button><button class="chip ${academyTermSaved?'active':''}" id="dictionary-saved">Mis términos (${saved})</button><button class="btn outline smallbtn" id="dictionary-review" ${!saved?'disabled':''}>Practicar mis tarjetas →</button></div>
    <p id="dictionary-count" class="small muted" aria-live="polite"></p><div class="dictionary-grid" id="dictionary-grid"></div><div class="btn-row" style="margin-top:20px"><button class="btn outline" id="dictionary-more">Mostrar más términos</button></div>`);
  const draw=()=>{
    const q=academyFold(academyTermQuery),terms=ACADEMY.terms.filter(t=>(academyTermCategory==='Todas'||t.category===academyTermCategory)&&(!academyTermSaved||state.academy.terms.saved[t.id])&&academyFold(`${t.es} ${t.pt} ${t.en} ${t.definition} ${t.example}`).includes(q));
    $('#dictionary-count').textContent=`${terms.length} ${terms.length===1?'término encontrado':'términos encontrados'}. Mostrando ${Math.min(academyTermLimit,terms.length)}.`;
    $('#dictionary-grid').innerHTML=terms.length?terms.slice(0,academyTermLimit).map(t=>`<article class="term-card" id="term-${t.id}"><div class="spread"><span class="kicker">${esc(t.category)}</span><button class="term-save" data-save-term="${t.id}" aria-pressed="${!!state.academy.terms.saved[t.id]}">${state.academy.terms.saved[t.id]?'✓ Guardado':'Guardar término'}</button></div><h2>${esc(t.es)}</h2><div class="term-translations">PT · ${esc(t.pt)}<br>EN · ${esc(t.en)}</div><p>${esc(t.definition)}</p><p class="term-example"><strong>Por ejemplo:</strong> ${esc(t.example)}</p><details><summary>Una confusión que conviene evitar</summary><p>${esc(t.trap)}</p><a href="${t.course?cafeLink(t.course):'#/atlas/'+t.guide}" class="tag small">Ver el capítulo ilustrado →</a></details></article>`).join(''):'<div class="dictionary-empty">No hay coincidencias. Prueba otra palabra, otra área o guarda tus primeros términos desde la vista completa.</div>';
    $('#dictionary-more').hidden=terms.length<=academyTermLimit;
    $$('[data-save-term]').forEach(b=>b.onclick=()=>{const id=b.dataset.saveTerm;state.academy.terms.saved[id]=!state.academy.terms.saved[id];save();const total=Object.values(state.academy.terms.saved).filter(Boolean).length;$('#dictionary-saved').textContent=`Mis términos (${total})`;$('#dictionary-review').disabled=!total;draw();$(`[data-save-term="${id}"]`)?.focus({preventScroll:true});});
  };
  $('#dictionary-search').oninput=e=>{academyTermQuery=e.target.value;academyTermLimit=24;draw();};$('#dictionary-category').onchange=e=>{academyTermCategory=e.target.value;academyTermLimit=24;draw();};
  $('#dictionary-all').onclick=()=>{academyTermSaved=false;academyTermLimit=24;viewAcademyDictionary();};$('#dictionary-saved').onclick=()=>{academyTermSaved=true;academyTermLimit=24;viewAcademyDictionary();};$('#dictionary-more').onclick=()=>{academyTermLimit+=24;draw();};
  $('#dictionary-review').onclick=()=>{academyFlash={ids:ACADEMY.terms.filter(t=>state.academy.terms.saved[t.id]).sort((a,b)=>(state.academy.terms.reviews[a.id]?.due||0)-(state.academy.terms.reviews[b.id]?.due||0)).slice(0,5).map(t=>t.id),index:0,revealed:false};navigate('#/tarjetas');};draw();
}
function viewAcademyFlash(){
  if(!academyFlash)academyFlash={ids:ACADEMY.terms.filter(t=>state.academy.terms.saved[t.id]).slice(0,5).map(t=>t.id),index:0,revealed:false};
  const s=academyFlash,t=ACADEMY.terms.find(t=>t.id===s.ids[s.index]);
  shellView(`<div class="academy-breadcrumb"><a href="#/diccionario">← Diccionario</a><span>Recuperar antes de releer</span></div><section class="dictionary-flash">${t?`<div class="kicker">TARJETA ${s.index+1} DE ${s.ids.length}</div><h1>${esc(t.es)}</h1><p>Explica qué significa y pon un ejemplo antes de mostrar la respuesta.</p>${s.revealed?`<div class="reveal"><p><strong>${esc(t.definition)}</strong></p><p>${esc(t.example)}</p><p class="small muted">${esc(t.trap)}</p></div><p class="small muted">Autoevalúa tu recuerdo. Esto programa otro repaso; no es una calificación automática de tu explicación.</p><div class="btn-row"><button class="btn" data-flash-grade="yes">Lo recordé</button><button class="btn outline" data-flash-grade="again">Quiero repasarlo</button></div>`:`<button class="btn" id="flash-reveal">Mostrar definición y ejemplo</button>`}`:`<div class="focus-success-mark" aria-hidden="true">✓</div><h1>${s.ids.length?'Una pequeña ronda terminada.':'Guarda tu primer término.'}</h1><p>${s.ids.length?'Tus autoevaluaciones quedan guardadas y determinan cuándo conviene volver a estas tarjetas.':'Abre el diccionario y marca las palabras que quieras recordar.'}</p><a class="btn" href="#/diccionario">Volver al diccionario</a>`}</section>`,{narrow:true});
  $('#flash-reveal')?.addEventListener('click',()=>{s.revealed=true;viewAcademyFlash();});
  $$('[data-flash-grade]').forEach(b=>b.onclick=()=>{if(!s.revealed||!t)return;const old=state.academy.terms.reviews[t.id],remembered=b.dataset.flashGrade==='yes',level=remembered?Math.min(3,(old?.level??-1)+1):0;state.academy.terms.reviews[t.id]={at:Date.now(),level,due:Date.now()+[1,3,7,14][level]*86400000,remembered,selfAssessed:true};save();s.index++;s.revealed=false;viewAcademyFlash();});
}

function viewAcademyLibrary(){
  const consulted=Object.values(state.academy.books).filter(b=>b.status==='consulted').length;
  shellView(`${academyIntro('Leer con una pregunta en mente.','Elige una lectura acorde a tu momento. Cada ficha propone por dónde empezar y una tarea para convertir lo leído en práctica.','BIBLIOTECA COMENTADA',ACADEMY.books.length,'libros seleccionados')}
    <div class="toolbar"><button class="chip ${academyLibrarySection==='books'?'active':''}" data-library="books">Libros (${ACADEMY.books.length})</button><button class="chip ${academyLibrarySection==='resources'?'active':''}" data-library="resources">Plataformas y documentación (${ACADEMY.resources.length})</button><a class="chip" href="#/fuentes">Fuentes de las clases</a></div>
    <p class="small muted">Las fichas se guardan en el HTML. Los enlaces abren el sitio del autor, editorial o plataforma y necesitan conexión; los libros completos no están incorporados.</p>
    ${academyLibrarySection==='books'?`<div class="academy-tools"><label for="book-topic" class="small">Área</label><select id="book-topic" class="academy-select">${['Todos',...new Set(ACADEMY.books.map(b=>b.topic))].map(x=>`<option ${x===academyBookFilter?'selected':''}>${esc(x)}</option>`).join('')}</select><label for="book-language" class="small">Idioma</label><select id="book-language" class="academy-select">${['Todos',...new Set(ACADEMY.books.map(b=>b.language))].map(x=>`<option ${x===academyBookLanguage?'selected':''}>${esc(x)}</option>`).join('')}</select></div><div id="book-grid" class="book-grid"></div><p class="book-caption" id="book-progress">${consulted} libros marcados por ti como consultados. No necesitas terminarlos todos ni leerlos en paralelo.</p>`:
      `<div class="resource-list">${ACADEMY.resources.map(r=>`<article class="resource-row"><div><span class="kicker">${esc(r.topic)}</span><h3>${esc(r.title)}</h3><div class="small muted">${esc(r.language)} · ${esc(r.access)}</div><p><strong>Cuándo:</strong> ${esc(r.when)}</p><p><strong>Qué hacer allí:</strong> ${esc(r.task)}</p></div><a class="btn outline smallbtn" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a></article>`).join('')}</div>`}`);
  $$('[data-library]').forEach(b=>b.onclick=()=>{academyLibrarySection=b.dataset.library;viewAcademyLibrary();});
  if(academyLibrarySection!=='books')return;
  const draw=()=>{const books=ACADEMY.books.filter(b=>(academyBookFilter==='Todos'||b.topic===academyBookFilter)&&(academyBookLanguage==='Todos'||b.language===academyBookLanguage));$('#book-grid').innerHTML=books.length?books.map(b=>`<article class="book-card"><div class="spread"><span class="kicker">${esc(b.topic)}</span><span class="pill">${esc(b.level)}</span></div><h2>${esc(b.title)}</h2><div class="author">${esc(b.author)}</div><div class="small muted">${esc(b.language)} · ${esc(b.access)}</div><p style="margin-top:16px">${esc(b.why)}</p><div class="book-guide"><strong>Por dónde empezar</strong><p>${esc(b.start)}</p></div><div class="book-guide"><strong>Tu pequeña práctica</strong><p>${esc(b.practice)}</p></div><a class="btn outline smallbtn" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">Autor o editorial ↗</a><label for="book-status-${b.id}" class="academy-sr-only">Estado de lectura de ${esc(b.title)}</label><select id="book-status-${b.id}" class="academy-select" data-book-status="${b.id}">${[['pending','Me interesa'],['reading','Lo estoy leyendo'],['consulted','Ya lo consulté']].map(([val,label])=>`<option value="${val}" ${(state.academy.books[b.id]?.status||'pending')===val?'selected':''}>${label}</option>`).join('')}</select></article>`).join(''):'<div class="dictionary-empty">No hay libros con esa combinación de área e idioma.</div>';
    $$('[data-book-status]').forEach(el=>el.onchange=()=>{state.academy.books[el.dataset.bookStatus]={status:el.value,updated:Date.now()};save();$('#book-progress').textContent=`${Object.values(state.academy.books).filter(b=>b.status==='consulted').length} libros marcados por ti como consultados. Es tu registro personal de lectura.`;});};
  $('#book-topic').onchange=e=>{academyBookFilter=e.target.value;draw();};$('#book-language').onchange=e=>{academyBookLanguage=e.target.value;draw();};draw();
}

function viewAcademyProjects(id){
  if(id){const p=ACADEMY.projects.find(p=>p.id===id);if(!p){navigate('#/proyectos');return;}viewAcademyProject(p);return;}
  shellView(`${academyIntro('Construye algo que puedas explicar.','Cuatro encargos con entregables, casos de prueba y una rúbrica. Guarda tu borrador y expórtalo para revisarlo con un tutor.','PROYECTOS DE APLICACIÓN',ACADEMY.projects.length,'proyectos guiados')}
    <div class="cards two">${ACADEMY.projects.map(p=>`<article class="card"><div class="kicker">${esc(p.category)}</div><h2 style="font-family:var(--serif);font-weight:400">${esc(p.title)}</h2><p class="small muted">${esc(p.brief)}</p><p class="small muted">${state.academy.projects[p.id]?.checks.filter(Boolean).length||0}/4 criterios revisados por ti</p><a class="btn outline" href="#/proyectos/${p.id}">Abrir encargo →</a></article>`).join('')}</div>`);
}
function viewAcademyProject(p){
  const r=state.academy.projects[p.id]??(state.academy.projects[p.id]={text:p.starter,checks:[false,false,false,false],updated:Date.now()});
  shellView(`<div class="academy-reading"><div class="academy-breadcrumb"><a href="#/proyectos">← Proyectos</a><span>${esc(p.category)}</span></div><div class="kicker">UN ENCARGO CON CRITERIOS CLAROS</div><h1>${esc(p.title)}</h1><p class="lead">${esc(p.brief)}</p><section class="academy-chapter"><h2>Qué vas a entregar</h2><ol>${p.deliverables.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h2>Casos que conviene comprobar</h2><div class="academy-table-wrap"><table class="academy-table"><thead><tr><th>Situación</th><th>Criterio esperado</th></tr></thead><tbody>${p.cases.map(([x,y])=>`<tr><td style="white-space:normal">${esc(x)}</td><td style="white-space:normal">${esc(y)}</td></tr>`).join('')}</tbody></table></div><label for="project-editor" class="small">Tu entrega, código y evidencias</label><textarea id="project-editor" class="academy-note project-editor">${esc(r.text)}</textarea><p class="small muted" style="margin-top:10px">Borrador guardado automáticamente. El texto y el código no se ejecutan ni se califican aquí.</p><h2>Revisa tu trabajo</h2><ul class="project-rubric">${p.rubric.map((x,i)=>`<li><label><input type="checkbox" data-project-check="${i}" ${r.checks[i]?'checked':''}><span>${esc(x)}</span></label></li>`).join('')}</ul><p class="small muted" id="project-count">${r.checks.filter(Boolean).length}/4 criterios revisados por ti.</p><div class="btn-row"><button class="btn" id="project-export">Descargar mi entrega</button><button class="btn outline" id="project-copy">Copiar para revisión</button></div></section><div class="academy-related"><strong>Preparación práctica</strong><div class="btn-row">${p.rooms.map(id=>`<a class="btn outline smallbtn" href="#/sala/${id}">${esc(academyRoomDef(id).title)}</a>`).join('')}</div></div></div>`,{narrow:true});
  const persist=()=>{r.updated=Date.now();save();};
  const document=()=>`# ${p.title}\n\n${p.brief}\n\n## Mi entrega\n\n${r.text}\n\n## Autoevaluación (no es una calificación automática)\n\n${p.rubric.map((x,i)=>`- [${r.checks[i]?'x':' '}] ${x}`).join('\n')}\n\nRevisa las evidencias, los resultados esperados y los límites de mi explicación.\n`;
  $('#project-editor').oninput=e=>{r.text=e.target.value;persist();};$$('[data-project-check]').forEach(el=>el.onchange=()=>{r.checks[+el.dataset.projectCheck]=el.checked;persist();$('#project-count').textContent=`${r.checks.filter(Boolean).length}/4 criterios revisados por ti.`;});
  $('#project-export').onclick=()=>academyDownload(`aula-clara-proyecto-${p.id}.md`,document());$('#project-copy').onclick=()=>copyText(document());
}


function academyTable(columns,rows){return `<div class="academy-table-wrap"><table class="academy-table"><thead><tr>${columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(row=>`<tr>${row.map(v=>`<td>${v===null?'NULL':esc(v)}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${columns.length}">Sin filas</td></tr>`}</tbody></table></div>`;}
function academyWorkspace(room,r){
  const m=r.model;let body='',title='',description='';
  if(['terminal','backup'].includes(room.tool)){
    title='Terminal de la sala';description='Archivos y red de práctica; estado guardado en este navegador.';
    body=`<div class="room-quick">${['pwd','ls','ls -l','help'].map(c=>`<button data-room-command="${c}" title="Preparar el comando ${c}">${c}</button>`).join('')}</div><div class="room-console" id="room-console" role="log" aria-label="Salida de la terminal simulada"><div>alumno@aula · ${esc(m.cwd)}<br>Escribe help para ver el subconjunto disponible.</div>${m.log.map(x=>`<div class="console-command">$ ${esc(x.command)}</div><pre class="console-output ${x.ok?'':'console-error'}">${esc(x.output)}</pre>`).join('')}</div>
      <form class="room-terminal-form" id="room-terminal-form"><label for="room-command">$</label><input id="room-command" aria-label="Comando para la terminal simulada" placeholder="Escribe un comando…" spellcheck="false" autocomplete="off"><button type="submit" class="btn">Ejecutar</button></form>
      ${room.tool==='backup'?`<div class="room-workspace-body"><label for="room-editor">Editor de /home/alumno/informe.txt</label><textarea id="room-editor" class="academy-note" spellcheck="false">${esc(m.editorDraft)}</textarea><button class="btn outline smallbtn" id="room-write-file" style="margin-top:10px">Guardar en el archivo simulado</button></div>`:''}
      <div class="room-help"><details><summary>Cómo funciona este entorno</summary><p>pwd, cd, ls, cat, grep, mkdir, cp, diff y chmod trabajan sobre los archivos de esta sala. grep busca texto literal. Los comandos de red consultan un escenario definido. config y service son controles educativos del modelo. No hay tuberías, scripts, acceso a archivos del equipo ni conexiones externas.</p></details></div>`;
  }else if(room.tool==='sql'){
    title='Mesa de consultas SQL';description='Motor local para el subconjunto indicado.';
    body=`<div class="room-workspace-body"><details open><summary class="small" style="cursor:pointer;font-weight:600">Tabla de origen: clientes</summary>${academyTable(['id','nombre','edad','activo'],ROOM_CLIENTS.map(r=>[r.id,r.nombre,r.edad,r.activo]))}</details><label for="room-sql">Tu consulta</label><textarea id="room-sql" class="room-sql-editor" spellcheck="false">${esc(m.sql.draft)}</textarea><div class="btn-row" style="margin-top:10px"><button class="btn" id="room-run-sql">Ejecutar consulta</button></div><div id="sql-status" role="status" class="academy-inline-error">${esc(m.sql.error||'')}</div>${m.sql.last?`<p class="small muted">Último resultado calculado · ${m.sql.last.rows.length} ${m.sql.last.rows.length===1?'fila':'filas'}</p>${academyTable(m.sql.last.columns,m.sql.last.rows)}`:''}<details class="room-help"><summary>Qué SQL admite esta sala</summary><p>SELECT de columnas o *, FROM clientes, WHERE con =, !=, &lt;&gt;, &lt;, &gt;, &lt;=, &gt;= y AND. Textos entre comillas simples. COUNT(*), SUM y AVG de una columna numérica. ORDER BY de una columna, con ASC o DESC, sin agregación. No se implementan JOIN, OR, aliases, subconsultas ni cambios de datos.</p></details></div>`;
  }else if(room.tool==='packets'){
    title='Inspector de captura sintética';description='Seis eventos de ejemplo; no captura tráfico.';
    const p=m.packets,selected=ROOM_PACKETS.find(x=>x.id===p.selected),visible=ROOM_PACKETS.filter(x=>p.filter==='tcp'?x.protocol==='TCP':p.filter==='dns'?x.protocol==='DNS':p.filter==='tcp.len == 0'?x.protocol==='TCP'&&x.tcp===0:true);
    body=`<div class="room-workspace-body"><form id="room-filter-form"><label for="room-packet-filter">Filtro de visualización</label><input id="room-packet-filter" value="${esc(p.draft)}" placeholder="tcp, dns o tcp.len == 0" spellcheck="false"><button class="btn outline smallbtn" type="submit" style="margin-top:9px">Aplicar filtro</button></form><p class="academy-inline-error" role="status">${esc(p.error)}</p><p class="small muted">${visible.length} de ${ROOM_PACKETS.length} eventos visibles</p><div class="academy-table-wrap"><table class="academy-table"><thead><tr><th>N.º</th><th>Protocolo</th><th>Length</th><th>Información</th></tr></thead><tbody>${visible.map(x=>`<tr class="${p.selected===x.id?'selected':''}"><td><button data-packet="${x.id}" aria-label="Inspeccionar paquete ${x.id}">${x.id}</button></td><td>${x.protocol}</td><td>${x.length} B</td><td>${esc(x.info)}</td></tr>`).join('')}</tbody></table></div>${selected?`<div class="room-packet-detail"><strong>Paquete ${selected.id} · ${esc(selected.info)}</strong><dl><dt>Length</dt><dd>${selected.length} bytes</dd><dt>TCP Segment Len</dt><dd>${selected.tcp===null?'No corresponde':selected.tcp+' bytes'}</dd><dt>Origen</dt><dd>${esc(selected.source)}</dd><dt>Destino</dt><dd>${esc(selected.target)}</dd></dl><p>${esc(selected.detail)}</p></div>${selected.tcp!==null?academyDiagram('paquetes',{payload:selected.tcp}):''}`:'<p class="small muted">Selecciona el número de un evento para inspeccionar sus campos.</p>'}</div>`;
  }else if(room.tool==='bits'){
    title='Panel de ocho bits';description='Cada interruptor añade el valor de su posición.';
    body=`<div class="room-workspace-body"><div class="room-bits">${[128,64,32,16,8,4,2,1].map(w=>`<button data-room-bit="${w}" aria-label="Bit de peso ${w}" aria-pressed="${!!(m.bits&w)}"><small>PESO ${w}</small><strong>${m.bits&w?1:0}</strong></button>`).join('')}</div><div class="room-result" aria-live="polite">${m.bits.toString(2).padStart(8,'0')}<br><strong>${m.bits} en decimal</strong></div><p class="small muted">Pesos activos: ${[128,64,32,16,8,4,2,1].filter(w=>m.bits&w).join(' + ')||'ninguno'}.</p><button class="btn outline smallbtn" id="room-bits-clear">Apagar todas las tarjetas</button></div>`;
  }else if(room.tool==='trace'){
    title='Trazador de esta suma';description='Modelo del programa mostrado; no ejecuta código arbitrario.';
    const t=m.trace,limit=t.limit==='short'?'len(notas) - 1':'len(notas)',done=t.cursor>=academyTraceLimit(t);
    body=`<div class="room-workspace-body"><div class="room-trace-controls"><label for="trace-values">Notas, de 1 a 8 enteros entre 0 y 100</label><input id="trace-values" value="${esc(t.draft)}" spellcheck="false"><div class="btn-row"><button class="btn outline smallbtn" id="trace-apply">Aplicar lista</button></div><label for="trace-limit">Límite de la repetición</label><select id="trace-limit"><option value="short" ${t.limit==='short'?'selected':''}>len(notas) - 1</option><option value="full" ${t.limit==='full'?'selected':''}>len(notas)</option></select></div><p class="academy-inline-error" role="status">${esc(t.error)}</p><pre class="room-code">notas = [${t.values.join(', ')}]\ntotal = 0\nfor i in range(${limit}):\n    total = total + notas[i]\nprint(total)</pre><div class="btn-row"><button class="btn" id="trace-step" ${done?'disabled':''}>Paso</button><button class="btn outline smallbtn" id="trace-run" ${done?'disabled':''}>Hasta el final</button><button class="btn ghost smallbtn" id="trace-reset">Volver al inicio</button></div>${academyTable(['Índice i','Dato añadido','Total'],t.rows.map(row=>[row.i,row.value,row.total]))}<div class="room-result" aria-live="polite">total = ${t.total}<br><span class="small">${done?'Fin de la repetición':`Siguiente índice: ${t.cursor}`}</span></div></div>`;
  }else if(room.tool==='gate'){
    title='Regla de acceso y casos de prueba';description='Requisito: desde 18 años Y pago realizado.';
    const g=m.gate;
    body=`<div class="room-workspace-body"><div class="room-form-grid"><div><label for="gate-age">Edad</label><input type="number" min="0" max="100" id="gate-age" value="${g.age}"></div><div><label for="gate-operator">Comparación</label><select id="gate-operator"><option value=">=" ${g.op==='>='?'selected':''}>Mayor o igual (>=)</option><option value=">" ${g.op==='>'?'selected':''}>Mayor que (>)</option></select></div><div><label for="gate-join">Unión</label><select id="gate-join"><option value="or" ${g.join==='or'?'selected':''}>OR · O</option><option value="and" ${g.join==='and'?'selected':''}>AND · Y</option></select></div><div><label for="gate-paid">Pago realizado</label><input id="gate-paid" type="checkbox" ${g.paid?'checked':''} style="width:22px;height:22px;accent-color:var(--focus-accent)"></div></div><div class="room-code" id="gate-expression">edad ${esc(g.op)} 18 ${g.join.toUpperCase()} pago</div><div class="btn-row"><button class="btn" id="gate-run">Probar caso</button><button class="btn outline smallbtn" id="gate-suite">Comprobar tres casos</button></div><div class="room-result" id="gate-result" aria-live="polite">${g.last?g.last.result?'Acceso permitido':'Acceso denegado':'Caso pendiente de probar'}</div>${g.suite?academyTable(['Edad','Pago','Esperado','Observado'],g.suite.map(x=>[x.age,x.paid?'sí':'no',x.expected?'permitir':'denegar',(x.actual===x.expected?'✓ ':'Revisar: ')+(x.actual?'permitir':'denegar')])):''}<p class="small muted">El panel calcula la regla que has elegido. Una salida debe compararse con el requisito antes de considerarla correcta.</p></div>`;
  }else if(room.tool==='checkout'){
    title='Recibo calculado en centavos';description='Descuento sobre productos; envío añadido después.';
    const c=m.checkout,fmt=n=>(n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
    body=`<div class="room-workspace-body"><form id="checkout-form"><div class="room-form-grid">${[['qty','Cantidad'],['unit','Precio por unidad (R$)'],['discount','Descuento (%)'],['shipping','Envío (R$)'],['payment','Pago recibido (R$)']].map(([key,label])=>`<div><label for="checkout-${key}">${label}</label><input type="text" inputmode="decimal" id="checkout-${key}" data-checkout="${key}" value="${esc(c.draft[key])}"></div>`).join('')}</div><button class="btn" type="submit" style="margin-top:15px">Calcular recibo</button></form><p class="academy-inline-error" role="status">${esc(c.error)}</p>${c.last?.ok?`<div class="room-receipt" aria-live="polite"><div><span>Subtotal</span><span>${fmt(c.last.subtotal)}</span></div><div><span>Descuento (${c.last.discount} %)</span><span>− ${fmt(c.last.saving)}</span></div><div><span>Envío</span><span>+ ${fmt(c.last.shipping)}</span></div><div class="receipt-total"><span>Total</span><span>${fmt(c.last.total)}</span></div><div><span>Pago</span><span>${fmt(c.last.payment)}</span></div><div><span>${c.last.change<0?'Falta pagar':'Cambio'}</span><span>${fmt(Math.abs(c.last.change))}</span></div></div><p class="small muted">Cuenta de productos: ${c.last.qty} × ${c.last.unit} = ${c.last.subtotal} centavos. El ahorro se redondea al centavo más cercano.</p>`:'<p class="small muted">Introduce los datos y calcula para obtener un recibo verificable.</p>'}</div>`;
  }
  return `<aside class="room-workspace" aria-label="Entorno de práctica"><div class="room-workspace-head"><span>${esc(title)}</span><span class="pill done">Simulado</span></div>${body}<div class="room-help">${esc(description)}</div></aside>`;
}
function viewAcademyRoom(id,focus=false,toolFocus=null){
  const room=academyRoomDef(id);if(!room){navigate('#/salas');return;}
  const r=academyRoomRecord(id);if(r.step===6&&academyRoomSolved(id)===6){viewAcademyRoomComplete(room,r);return;}
  const index=Math.min(5,r.step),task=room.steps[index],solved=!!r.solved[index],count=academyRoomSolved(id),feedback=r.feedback[index];
  const frontier=room.steps.findIndex((_,i)=>!r.solved[i]);
  shellView(`<div class="academy-breadcrumb"><a href="#/etapa/${masteryUnitStage[jrRoomOwner(room.id)?.id]||1}">← Volver a mi etapa</a><a href="#/ruta/${jrRoomOwner(room.id).id}">Repasar los conceptos del tema →</a></div>
    <div class="academy-room-head"><div><div class="kicker">${esc(room.category)} · SALA GUIADA</div><h1>${esc(room.title)}</h1><p>${esc(room.scenario)}</p></div><div class="room-status"><div><strong>${count}/6</strong>tareas comprobadas</div><div class="academy-progress"><span style="width:${count/6*100}%"></span></div></div></div>
    <details class="small muted"><summary style="cursor:pointer">Bases recomendadas y lo que vas a practicar</summary><p style="margin-top:12px">${room.lessons.map(id=>`<a href="${lessonUrl(id)}">${esc(byId[id]?.title||id)}</a>`).join(' · ')}</p><p>${room.skills.map(esc).join(' · ')}</p></details>
    <nav class="room-tabs" aria-label="Tareas de la sala">${room.steps.map((t,i)=>`<button data-room-step="${i}" class="${i===index?'current':''} ${r.solved[i]?'completed':''}" ${i>frontier&&frontier!==-1?'disabled':''} ${i===index?'aria-current="step"':''} title="${esc(t.title)}">${r.solved[i]?'✓ ':''}${i+1}. ${i===index?'Ahora':r.solved[i]?'Hecha':'Tarea'}</button>`).join('')}</nav>
    <div class="room-layout"><section class="room-task"><div class="kicker">TAREA ${index+1} DE 6</div><h2 id="room-task-title" tabindex="-1">${esc(task.title)}</h2>${task.teach.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="room-objective"><strong>Tu objetivo</strong>${esc(task.task)}</div>
      <form id="room-task-form" novalidate>${task.kind==='choice'?`<fieldset class="room-options"><legend>Elige una respuesta</legend>${task.options.map((o,i)=>`<label><input type="radio" name="room-answer" value="${i}" ${String(r.drafts[index]??'')===String(i)?'checked':''}><span>${esc(o)}</span></label>`).join('')}</fieldset>`:task.kind!=='action'?`<label for="room-answer">${task.kind==='num'?'Tu respuesta numérica · coma o punto decimal':'Tu respuesta'}</label><input class="room-answer" id="room-answer" name="room-answer" type="text" inputmode="${task.kind==='num'?'decimal':'text'}" autocomplete="off" spellcheck="false" value="${esc(r.drafts[index]||'')}">`:''}
      <div class="btn-row"><button class="btn" type="submit">${task.kind==='action'?'Comprobar lo que hice':'Comprobar respuesta'}</button>${task.hints.length?`<button class="btn ghost smallbtn" type="button" id="room-hint" ${(r.hints[index]||0)>=task.hints.length?'disabled':''}>${r.hints[index]?'Otra pista':'Necesito una pista'}</button>`:''}</div></form>
      ${r.hints[index]?`<ol class="room-hints">${task.hints.slice(0,r.hints[index]).map(h=>`<li>${esc(h)}</li>`).join('')}</ol>`:''}
      ${feedback?`<div class="room-feedback ${feedback.ok?'good':'try'}" role="status" id="room-feedback" tabindex="-1">${esc(feedback.message)}</div>`:''}
      ${solved?`<div class="btn-row"><button class="btn" id="room-next">${index===5?'Ver mi recorrido completo':'Siguiente tarea →'}</button></div><p class="small muted" style="margin-top:12px">Comprobación guardada${r.solved[index].assisted?' · usaste pistas':''}.</p>`:''}
      <details style="margin-top:24px"><summary class="small" style="cursor:pointer">Mis observaciones de esta sala</summary><label for="room-notes" class="academy-sr-only">Apuntes de la sala</label><textarea id="room-notes" class="academy-note" style="margin-top:12px" placeholder="Qué observé, qué cambié y cómo lo comprobé…">${esc(r.notes)}</textarea></details></section>${academyWorkspace(room,r)}</div>
    <div class="room-bottom"><a href="#/etapa/${masteryUnitStage[jrRoomOwner(room.id)?.id]||1}">Guardar y volver a mi etapa</a><button class="btn ghost smallbtn" id="room-reset-environment">Reiniciar solo el entorno</button></div>`);
  bindAcademyRoom(room,r);
  if(focus){$('#room-task-title').focus({preventScroll:true});$('#room-task-title').scrollIntoView({block:'start'});}
  if(toolFocus)$('#'+toolFocus)?.focus({preventScroll:true});
  const consoleEl=$('#room-console');if(consoleEl)consoleEl.scrollTop=consoleEl.scrollHeight;
}
function academyCheckTask(room,r){
  const i=r.step,task=room.steps[i];if(!task)return;
  const raw=String(r.drafts[i]??'').trim();
  if(task.kind!=='action'&&!raw){r.feedback[i]={ok:false,message:'Escribe o elige una respuesta antes de comprobar.'};academySaveRoom(room.id);viewAcademyRoom(room.id);$('#room-feedback')?.focus({preventScroll:true});return;}
  if(task.kind==='num'&&!Number.isFinite(parseFocusNumber(raw))){r.feedback[i]={ok:false,message:'Escribe un número sin unidades. Se admiten coma o punto decimal.'};academySaveRoom(room.id);viewAcademyRoom(room.id);return;}
  const evidence=task.checks.every(check=>academyCheckCondition(check,r.model));
  let correct=task.kind==='action'||task.kind==='num'&&Math.abs(parseFocusNumber(raw)-task.answer)<1e-9||task.kind==='choice'&&raw===String(task.answer)||task.kind==='text'&&task.answer.some(x=>academyFold(x).trim()===academyFold(raw).trim());
  correct=correct&&evidence;
  r.attempts??=[];r.attempts.push({step:i,at:Date.now(),correct,response:raw,assisted:!!r.hints[i]});
  if(correct){r.solved[i]={at:Date.now(),assisted:!!r.hints[i]};r.feedback[i]={ok:true,message:task.kind==='action'?'El estado del entorno coincide con el objetivo. Puedes señalar lo que cambiaste y continuar.':'La respuesta coincide con los datos del ejercicio y las comprobaciones requeridas.'};}
  else r.feedback[i]={ok:false,message:!evidence?'Todavía falta una acción o una comprobación del entorno. Revisa el objetivo, aplica los cambios y ejecuta de nuevo la consulta o prueba solicitada.':'Esa respuesta no coincide todavía con el ejercicio. Vuelve a los datos, prueba otra vez o abre una pista.'};
  academySaveRoom(room.id);viewAcademyRoom(room.id);$('#room-feedback')?.focus({preventScroll:true});$('#room-feedback')?.scrollIntoView({block:'nearest'});
}
function bindAcademyRoom(room,r){
  const id=room.id,m=r.model,i=r.step;
  const refresh=(focusId=null)=>{academySaveRoom(id);viewAcademyRoom(id,false,focusId);};
  $$('[data-room-step]').forEach(b=>b.onclick=()=>{const next=+b.dataset.roomStep,frontier=room.steps.findIndex((_,j)=>!r.solved[j]);if(frontier!==-1&&next>frontier)return;r.step=next;academySaveRoom(id);viewAcademyRoom(id,true);});
  $('#room-answer')?.addEventListener('input',e=>{r.drafts[i]=e.target.value;academySaveRoom(id);});
  $$('input[type=radio][name="room-answer"]').forEach(el=>el.onchange=()=>{r.drafts[i]=el.value;academySaveRoom(id);});
  $('#room-task-form').onsubmit=e=>{e.preventDefault();academyCheckTask(room,r);};
  $('#room-hint')?.addEventListener('click',()=>{r.hints[i]=Math.min(room.steps[i].hints.length,(r.hints[i]||0)+1);refresh('room-hint');});
  $('#room-next')?.addEventListener('click',()=>{if(!r.solved[i])return;r.step=Math.min(6,i+1);if(r.step===6&&academyRoomSolved(id)===6)r.completedAt??=Date.now();academySaveRoom(id);viewAcademyRoom(id,true);});
  $('#room-notes')?.addEventListener('input',e=>{r.notes=e.target.value;academySaveRoom(id);});
  $('#room-reset-environment').onclick=()=>{if(confirm('¿Reiniciar los archivos, la consola y los controles de esta sala? Tus tareas comprobadas y apuntes se conservan.')){r.model=academyFreshModel(id);refresh();}};
  $$('[data-room-command]').forEach(b=>b.onclick=()=>{$('#room-command').value=b.dataset.roomCommand;$('#room-command').focus();});
  $('#room-terminal-form')?.addEventListener('submit',e=>{e.preventDefault();const command=$('#room-command').value.trim();if(!command)return;const result=academyTerminal(m,command);m.log.push({command,...result,at:Date.now()});m.log=m.log.slice(-100);refresh('room-command');});
  $('#room-editor')?.addEventListener('input',e=>{m.editorDraft=e.target.value;academySaveRoom(id);});
  $('#room-write-file')?.addEventListener('click',()=>{m.fs['/home/alumno/informe.txt'].content=m.editorDraft;m.log.push({command:'[editor] guardar informe.txt',output:'Archivo de trabajo actualizado dentro de la sala.',ok:true,at:Date.now()});refresh('room-editor');});
  $('#room-sql')?.addEventListener('input',e=>{m.sql.draft=e.target.value;m.sql.error='Consulta editada; pulsa Ejecutar para recalcular.';academySaveRoom(id);$('#sql-status').textContent=m.sql.error;});
  $('#room-run-sql')?.addEventListener('click',()=>{const result=academyRunSql(m.sql.draft);m.sql.last=result.ok?result:null;m.sql.error=result.ok?'':result.error;refresh('room-sql');});
  $('#room-packet-filter')?.addEventListener('input',e=>{m.packets.draft=e.target.value;academySaveRoom(id);});
  $('#room-filter-form')?.addEventListener('submit',e=>{e.preventDefault();let f=m.packets.draft.trim().toLowerCase().replace(/\s+/g,' ');if(/^tcp\.len\s*==\s*0$/.test(f))f='tcp.len == 0';if(['','dns','tcp','tcp.len == 0'].includes(f)){m.packets.filter=f;m.packets.error='';}else m.packets.error='Filtro no soportado. Usa vacío, dns, tcp o tcp.len == 0.';refresh('room-packet-filter');});
  $$('[data-packet]').forEach(b=>b.onclick=()=>{m.packets.selected=+b.dataset.packet;refresh();$(`[data-packet="${m.packets.selected}"]`)?.focus({preventScroll:true});});
  $$('[data-room-bit]').forEach(b=>b.onclick=()=>{const weight=+b.dataset.roomBit;m.bits^=weight;refresh();$(`[data-room-bit="${weight}"]`)?.focus({preventScroll:true});});
  $('#room-bits-clear')?.addEventListener('click',()=>{m.bits=0;refresh('room-bits-clear');});
  const traceReset=()=>{m.trace.cursor=0;m.trace.total=0;m.trace.rows=[];m.trace.error='';};
  $('#trace-values')?.addEventListener('input',e=>{m.trace.draft=e.target.value;academySaveRoom(id);});
  $('#trace-apply')?.addEventListener('click',()=>{const text=m.trace.draft.trim(),values=text.split(',').map(s=>Number(s.trim()));if(!/^\d+(?:\s*,\s*\d+)*$/.test(text)||values.length>8||values.some(n=>n<0||n>100)){m.trace.error='Usa de 1 a 8 enteros entre 0 y 100, separados por comas.';}else{m.trace.values=values;traceReset();}refresh('trace-values');});
  $('#trace-limit')?.addEventListener('change',e=>{m.trace.limit=e.target.value;traceReset();refresh('trace-limit');});
  $('#trace-step')?.addEventListener('click',()=>{academyTraceStep(m.trace);refresh('trace-step');});
  $('#trace-run')?.addEventListener('click',()=>{while(m.trace.cursor<academyTraceLimit(m.trace))academyTraceStep(m.trace);refresh();});
  $('#trace-reset')?.addEventListener('click',()=>{traceReset();refresh('trace-reset');});
  const gateChanged=()=>{m.gate.last=null;m.gate.suite=null;academySaveRoom(id);$('#gate-result').textContent='Caso pendiente de probar';$('#gate-expression').textContent=`edad ${m.gate.op} 18 ${m.gate.join.toUpperCase()} pago`;};
  $('#gate-age')?.addEventListener('input',e=>{const n=Number(e.target.value);m.gate.age=e.target.value!==''&&Number.isFinite(n)?Math.min(100,Math.max(0,n)):null;gateChanged();});
  $('#gate-paid')?.addEventListener('change',e=>{m.gate.paid=e.target.checked;gateChanged();});
  $('#gate-operator')?.addEventListener('change',e=>{m.gate.op=e.target.value;gateChanged();});
  $('#gate-join')?.addEventListener('change',e=>{m.gate.join=e.target.value;gateChanged();});
  $('#gate-run')?.addEventListener('click',()=>{if(m.gate.age===null){$('#gate-result').textContent='Introduce una edad válida.';return;}m.gate.last={age:m.gate.age,paid:m.gate.paid,join:m.gate.join,op:m.gate.op,result:academyGateResult(m.gate)};refresh('gate-run');});
  $('#gate-suite')?.addEventListener('click',()=>{m.gate.suite=[{age:17,paid:true,expected:false},{age:18,paid:true,expected:true},{age:20,paid:false,expected:false}].map(x=>({...x,actual:academyGateResult(m.gate,x.age,x.paid)}));refresh('gate-suite');});
  $$('[data-checkout]').forEach(el=>el.oninput=()=>{m.checkout.draft[el.dataset.checkout]=el.value;academySaveRoom(id);});
  $('#checkout-form')?.addEventListener('submit',e=>{e.preventDefault();const result=academyCheckout(m.checkout.draft);m.checkout.last=result.ok?result:null;m.checkout.error=result.ok?'':result.error;refresh();});
}
function viewAcademyRoomComplete(room,r){
  const assisted=Object.values(r.solved).filter(x=>x.assisted).length;
  shellView(`<div class="academy-breadcrumb"><a href="#/etapa/${masteryUnitStage[jrRoomOwner(room.id)?.id]||1}">← Volver a mi etapa</a><span>6/6 tareas comprobadas</span></div><section class="room-complete"><div class="focus-success-mark" aria-hidden="true">✓</div><div class="kicker">UN RECORRIDO CON EVIDENCIA</div><h1>${esc(room.title)}</h1><p>Has completado las seis tareas del escenario${assisted?`, con pistas en ${assisted}`:''}. Estas son las habilidades que has practicado:</p><ul>${room.skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><div class="room-feedback good">Cada tarea se comprobó con las respuestas o el estado del entorno requerido. Esta práctica local no acredita el dominio completo de una materia.</div><h2 style="font-family:var(--serif);font-weight:400">Tu informe de práctica</h2><label for="room-final-notes" class="small">Qué observaste, qué cambiaste y cómo lo verificaste</label><textarea class="academy-note" id="room-final-notes">${esc(r.notes)}</textarea><div class="btn-row" style="margin-top:18px"><button class="btn" id="room-export">Descargar mi informe</button><a class="btn outline" href="#/salas">Elegir otra sala</a></div><div class="btn-row" style="margin-top:14px"><button class="btn ghost smallbtn" id="room-revisit">Volver a revisar las tareas</button><a class="tag small" href="#/atlas/${room.guide}">Profundizar con el capítulo ilustrado</a></div></section>`,{narrow:true});
  $('#room-final-notes').oninput=e=>{r.notes=e.target.value;academySaveRoom(room.id);};
  $('#room-revisit').onclick=()=>{r.step=0;academySaveRoom(room.id);viewAcademyRoom(room.id,true);};
  $('#room-export').onclick=()=>academyDownload(`aula-clara-sala-${room.id}.md`,`# ${room.title}\n\nEntorno: simulación local de Aula Clara.\n\n## Tareas comprobadas\n\n${room.steps.map((s,i)=>`- [x] ${s.title}${r.solved[i]?.assisted?' (con pistas)':''}`).join('\n')}\n\n## Mi razonamiento\n\n${r.notes||'(Sin apuntes todavía)'}\n\n## Registro del entorno\n\n${r.model.log.map(x=>`Comando: ${x.command}\n${x.output}`).join('\n\n')}\n`);
}


function render(){
  const r=router();
  if(r.page==='nube')return cloudTrack(r.id);
  if(r.page==='apunte')return openNotedCourse(r.id);
  if(r.page==='etapa'&&/^([6-8])$/.test(r.id)){
    const stage=Number(r.id);
    if(stage>roadmapCurrent())return previewStage(stage);
    history.replaceState(null,'',stageMissionsUrl(stage));
    return cloudTrack(router().id);
  }
  if(['etapa','dominio','prueba'].includes(r.page)&&!(/^[1-5]$/.test(r.id)))return navigate('#/ruta');
  const required=masteryStageForRoute(r);
  if(r.page!=='etapa'&&required>1&&!masteryUnlocked(required))return previewStage(required);
  const legacyPages=['leccion','enfoque','taller','caso','repaso','apis','video','videoteca','salas','simular','dominio','guia-api','experimentos'];
  const supplement=courseSupplement[required]||[];
  const optionalLesson=['leccion','enfoque'].includes(r.page)&&supplement.includes(r.id);
  const extraPages=['sala','atlas','laboratorio','prueba','desafio','extra','http-real','banco','mision','mi-api','practica','proyectos','tarjetas'];
  if((optionalLesson||r.page==='repaso'||extraPages.includes(r.page))&&!stagePassed(required)){
    const topic=optionalLesson?byId[r.id].title:'Práctica complementaria';
    return lockedContent(topic,masteryLessons[required-1].outcome,'Este material de ampliación se abre al superar la comprobación de la etapa '+required+'.','#/etapa/'+required,'Continuar mi etapa');
  }
  if(optionalLesson){
    const earlier=supplement.slice(0,supplement.indexOf(r.id));
    const pending=earlier.find(id=>!state.focus.completed[id]&&!state.complete[id]);
    if(pending)return lockedContent(byId[r.id].title,'Lectura complementaria','Primero completa «'+byId[pending].title+'».','#/enfoque/'+pending,'Abrir la lectura anterior');
  }
  if(r.page==='repaso'&&campusCases[r.id])return campusCaseView(r.id,{review:true});
  if(r.page==='enfoque'&&state.focus.completed[r.id]&&state.focus.sessions[r.id]?.review)return renderFocus(r.id);
  if((r.page==='ruta'&&r.id)||legacyPages.includes(r.page)){
    const stage=['videoteca','salas','experimentos'].includes(r.page)&&!r.id?masteryCurrent():required;
    if(!masteryUnlocked(stage))return masteryPreview(stage);
    if((r.page==='leccion'||r.page==='enfoque')&&courseSupplement[stage]?.includes(r.id)){
      if(r.page==='leccion')history.replaceState(null,'','#/enfoque/'+r.id);
      return renderFocus(r.id);
    }
    return courseOpenLegacy(r,stage);
  }
  if(r.page==='http-real')return masteryHttpLab();
  if(r.page==='certificado')return courseCertificate();
  if(r.page==='ruta'&&!r.id&&!query.trim())return masteryRoadmap();
  if(r.page==='inicio')return viewStudyDesk();
  if(r.page==='enfoque')return renderFocus(r.id||focusRecommended(),true);
  if(r.page==='extra'&&r.id==='ventana')return courseWindowExtra();
  if(r.page==='etapa')return courseView(Number(r.id));
  if(r.page==='caso')return campusCaseView(r.id);
  if(r.page==='repaso')return campusCaseView(r.id,{review:true});
  if(r.page==='videoteca')return campusVideos();
  if(r.page==='video')return campusVideo(r.id);
  if(r.page==='banco')return campusBench(r.id);
  if(r.page==='metodo')return campusMethod();
  if(r.page==='experimentos')return viewStudyDesk();
  if(r.page==='simular')return viewSimulation(r.id);
  if(r.page==='mision')return viewProductMission();
  if(r.page==='prueba')return viewFieldTest(r.id);
  if(r.page==='certificado')return viewCertificate();
  if(r.page==='estudio'||r.page==='logros')return viewStudyDesk();
  if(r.page==='guia-api')return viewApiPath();
  if(r.page==='desafio')return viewJuniorCase(r.id);
  if(r.page==='taller')return viewJuniorClinic(r.id);
  if(r.page==='mi-api')return viewApiProject();
  if(r.page==='apis')return viewCafe(r.id);
  if(r.page==='salas')return viewAcademyRooms();
  if(r.page==='sala')return viewAcademyRoom(r.id);
  if(r.page==='atlas')return viewAcademyAtlas(r.id);
  if(r.page==='diccionario')return viewAcademyDictionary();
  if(r.page==='tarjetas')return viewAcademyFlash();
  if(r.page==='biblioteca')return viewAcademyLibrary();
  if(r.page==='proyectos')return viewAcademyProjects(r.id);
  if(r.page==='ruta')return renderRoute();
  if(r.page==='leccion')return renderLesson(r.id);
  if(r.page==='practica')return viewPractice();
  if(r.page==='cuaderno')return viewNotebook();
  if(r.page==='laboratorio')return viewLab();
  if(r.page==='fuentes')return viewSources();
  if(r.page==='ajustes')return viewSettings();
  navigate('#/inicio');
}
window.addEventListener('hashchange',event=>{
  lessonPart=pendingPart===null?jrSavedPhase(router().id):pendingPart;pendingPart=null;window.scrollTo({top:0,behavior:'instant'});render();
  if(event.oldURL.includes('#/ruta')&&location.hash.startsWith('#/ruta/')&&matchMedia('(max-width:700px)').matches){
    $('#jr-station-panel')?.scrollIntoView({block:'start',behavior:'instant'});
  }
});
document.addEventListener('click',event=>{const b=event.target.closest?.('[data-open]');if(b)navigate(lessonUrl(b.dataset.open));});
window.addEventListener('DOMContentLoaded',()=>{if(!location.hash){location.hash='#/estudio';}render();});
})();
