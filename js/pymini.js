const PyMini=(()=>{"use strict";class ue extends Error{constructor(t,n,r){super(n),this.pyType=t,this.line=r||0,this.exc=null,this.args=null}}class gr extends Error{}class Gi extends Error{}const c=(e,t,n)=>new ue(e,t,n),I=Symbol("done");function Q(){}Q.prototype=Object.create(null);const jn=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);let Ra=1;const La=new WeakMap;function gn(e){let t=La.get(e);return t===void 0&&(t=Ra++,La.set(e,t)),t}const yr=e=>"0x"+(0x7f3a5c000000+gn(e)*48).toString(16),p=Object.create(null);class w{constructor(t){this.items=t}typ(){return this.cls||p.tuple}}w.prototype.cls=null;class Te{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}get length(){const{start:t,stop:n,step:r}=this;return r>0n?t<n?(n-t+r-1n)/r:0n:t>n?(t-n-r-1n)/-r:0n}typ(){return p.range}}class ${constructor(){this.m=new Map}typ(){return this.cls||p.dict}}class Eu{constructor(t,n){this.ns=t,this[0]=n}get 1(){return this.ns[this[0]]}set 1(t){this.ns[this[0]]=t}*[Symbol.iterator](){yield this[0],yield this[1]}}const qs=e=>typeof e=="string"&&e.charCodeAt(0)!==0;class Ki{constructor(t){this.ns=t,this.more=new Map}get size(){let t=this.more.size;for(const n in this.ns)this.ns[n]!==void 0&&t++;return t}has(t){return qs(t)?this.ns[t]!==void 0:this.more.has(t)}get(t){return qs(t)?this.ns[t]!==void 0?new Eu(this.ns,t):void 0:this.more.get(t)}set(t,n){return qs(t)?this.ns[t]=n[1]:this.more.set(t,n),this}delete(t){if(!qs(t))return this.more.delete(t);const n=this.ns[t]!==void 0;return delete this.ns[t],n}clear(){for(const t of Object.keys(this.ns))delete this.ns[t];this.more.clear()}*keys(){for(const t of Object.keys(this.ns))this.ns[t]!==void 0&&(yield t);yield*this.more.keys()}*values(){for(const t of this.keys())yield this.get(t)}*[Symbol.iterator](){for(const t of this.keys())yield[t,this.get(t)]}}function Ut(e){const t=new $;return t.m=new Ki(e),t.ns=e,t}$.prototype.cls=null,$.prototype.d=null;class K{constructor(t){this.m=new Map,this.frozen=!!t,this.t=[null,null,null,null,null,null,null,null],this.mask=7,this.fill=0,this.finger=0}typ(){return this.cls||(this.frozen?p.frozenset:p.set)}}K.prototype.cls=null,K.prototype.d=null;class q{constructor(t,n){this.re=t,this.im=n}typ(){return this.cls||p.complex}}q.prototype.cls=null,q.prototype.d=null;class C{constructor(t,n){this.a=t,this.mut=!!n}typ(){return this.cls||(this.mut?p.bytearray:p.bytes)}}C.prototype.cls=null,C.prototype.d=null;class Ie{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}typ(){return p.slice}}class ve{constructor(t,n,r,s,i,o,a){this.name=t,this.qualname=t,this.P=n,this.defaults=r,this.kwdefaults=s,this.body=i,this.parent=o,this.node=a,this.ce=null,this.d=null,this.doc=null}typ(){return p.function}}class ke{constructor(t,n,r){this.name=t,this.fn=n,this.meth=!!r}typ(){return p.builtin_function_or_method}}ke.prototype.dflt=!1,ke.prototype.self=void 0,ke.prototype.of="";class tn{constructor(t,n,r){this.self=t,this.name=n,this.fn=r}typ(){return p.builtin_function_or_method}get of(){return k(this.self)+"."}}class tt{constructor(t,n){this.self=t,this.f=n}typ(){return p.method}}class Se{constructor(t,n){this.next=t,this.name=n||"iterator"}typ(){return Yi(this.name)}}class He{constructor(t,n){this.name=t,this.attrs=n}typ(){return p.module}}class H{constructor(t,n,r,s){this.name=t,this.qualname=t,this.module="builtins",this.bases=n,this.d=r||new Q,this.meta=s||null,this.mro=[this],this.user=!1,this.layout="object",this.fast=null,this.doc=null,this.ann=null}typ(){return this.meta||p.type}get cls(){return this.meta!==null&&this.meta.user?this.meta:null}}class oe{constructor(t){this.cls=t,this.d=new Q}typ(){return this.cls}}class ge extends oe{constructor(t,n){super(t),this.v=n,yn=!0}}let yn=!1;const de=e=>e instanceof ge?e.v:e;class yt{constructor(t,n,r,s){this.fget=t,this.fset=n,this.fdel=r,this.doc=s,this.name=null}typ(){return p.property}}class xt{constructor(t){this.f=t}typ(){return p.staticmethod}}class ze{constructor(t){this.f=t}typ(){return p.classmethod}}class Fs{constructor(t,n){this.start=t,this.obj=n}typ(){return p.super}}class Ye{constructor(t,n){this.d=t,this.kind=n}typ(){return p["dict_"+this.kind]}}class rt{constructor(t,n){this.origin=t,this.args=n}typ(){return p.GenericAlias}}class Et{constructor(t){this.args=t}typ(){return p.UnionType}}class wr{constructor(t,n){this.name=t,this.type=n}typ(){return p[this.type]}}const Zr=new wr("Ellipsis","ellipsis"),te=new wr("NotImplemented","NotImplementedType"),Hi=Object.create(null);function Yi(e){return Hi[e]||(Hi[e]=new H(e,[p.object]))}let g=null;const wt=()=>typeof performance<"u"?performance.now():Date.now();function Ne(){if(++g.steps>g.maxSteps)throw new gr;if((g.steps&8191)===0&&wt()-g.t0>g.maxMs)throw new gr}function Wt(e){if(!g||!e)return;const t=g.steps;if((g.steps+=e)>g.maxSteps)throw new gr;if(t>>13!==g.steps>>13&&wt()-g.t0>g.maxMs)throw new gr}function Ae(e){switch(typeof e){case"bigint":return p.int;case"number":return p.float;case"boolean":return p.bool;case"string":return p.str;case"undefined":return p.NoneType}return e===null?p.NoneType:Array.isArray(e)?e.cls||p.list:e.typ()}const k=e=>Ae(e).name,me=e=>typeof e=="object"&&e!==null&&!!e.cls,ku=/[\uD800-\uDFFF]/;let Jr="",Qr=null,Xi="",Zi=null;function nn(e){if(e.length<2)return null;if(e===Jr)return Qr;if(e===Xi){const n=Zi;return Xi=Jr,Zi=Qr,Jr=e,Qr=n,n}const t=ku.test(e)?Array.from(e):null;return Xi=Jr,Zi=Qr,Jr=e,Qr=t,t}const $e=e=>{const t=nn(e);return t?t.length:e.length};function Nu(e){const t=e[0]==="-"?"-":"+";let n=e.replace(/^[+-]/,"");return n.length<2&&(n="0"+n),t+n}function rn(e){if(Number.isNaN(e))return"nan";if(e===1/0)return"inf";if(e===-1/0)return"-inf";if(e===0)return Object.is(e,-0)?"-0.0":"0.0";const t=Math.abs(e);if(t>=1e16||t<1e-4){const[r,s]=e.toExponential().split("e");return r+"e"+Nu(s)}let n=String(e);return n.includes(".")||(n+=".0"),n}const Iu=/[\p{C}\p{Z}]/u;function za(e,t){const n=e.codePointAt(0);return e===`
`?"\\n":e==="	"?"\\t":e==="\r"?"\\r":n<32||n===127?"\\x"+n.toString(16).padStart(2,"0"):e===" "?e:t&&n>126||Iu.test(e)?n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0"):e}function st(e,t){const n=e.includes("'")&&!e.includes('"')?'"':"'";let r=n;for(const s of e)s==="\\"?r+="\\\\":s===n?r+="\\"+n:s<" "||s>"~"?r+=za(s,t):r+=s;return r+n}function Ji(e,t="b"){let n=!1,r=!1;for(const o of e)o===39?r=!0:o===34&&(n=!0);const s=r&&!n?'"':"'";let i=t+s;for(const o of e)o===92?i+="\\\\":o===s.charCodeAt(0)?i+="\\"+s:o===10?i+="\\n":o===13?i+="\\r":o===9?i+="\\t":o<32||o>=127?i+="\\x"+o.toString(16).padStart(2,"0"):i+=String.fromCharCode(o);return i+s}const Ba=10n**4290n;function br(e){const t=g?g.maxDigits:4300;if(t>0&&(e>=Ba||e<=-Ba)){if(St(e)>t*3.33+8)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);const n=e.toString();if(n.length-(e<0n?1:0)>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);return n}return e.toString()}const Qi=new Set;function Ct(e,t,n,r){if(Qi.has(e))return t+"..."+n;Qi.add(e);try{return t+r()+n}finally{Qi.delete(e)}}function Z(e){switch(typeof e){case"bigint":return br(e);case"number":return rn(e);case"boolean":return e?"True":"False";case"string":return st(e);case"undefined":return"None"}if(e===null)return"None";if(e.cls){const t=Me(e.cls,"__repr__");if(t!==void 0&&!t.dflt)return Pa(t,e,"__repr__")}return Array.isArray(e)?Ct(e,"[","]",()=>e.map(Z).join(", ")):Ds(e)}function ie(e){if(typeof e=="string")return e;if(typeof e=="object"&&e!==null&&e.cls){const t=Me(e.cls,"__str__");if(t!==void 0&&!t.dflt)return Pa(t,e,"__str__");if(e instanceof ge&&typeof e.v=="string")return e.v;if(e.cls===p.mappingproxy)return Z(on(e))}return Z(e)}function Pa(e,t,n){const r=L(e instanceof ve||e.meth?new tt(t,e):e,e instanceof ve||e.meth?[]:[t],null);if(typeof de(r)!="string")throw c("TypeError",`${n} returned non-string (type ${k(r)})`);return de(r)}const eo=e=>Number.isInteger(e)&&Math.abs(e)<1e16?String(e):rn(e);function ja(e){const t=eo(e.im)+"j";return e.re===0&&!Object.is(e.re,-0)?t:"("+eo(e.re)+(e.im>=0||Number.isNaN(e.im)||Object.is(e.im,0)?"+":"")+t+")"}function Ds(e){if(e instanceof w)return Ct(e,"(",")",()=>e.items.map(Z).join(", ")+(e.items.length===1?",":""));if(e instanceof $)return Ct(e,e.cls===p.mappingproxy?"mappingproxy({":"{",e.cls===p.mappingproxy?"})":"}",()=>[...e.m.values()].map(([t,n])=>Z(t)+": "+Z(n)).join(", "));if(e instanceof K){const t=k(e);if(!e.m.size)return t+"()";const n=Ct(e,"{","}",()=>Zs(e).map(Z).join(", "));return t==="set"?n:`${t}(${n})`}return e instanceof q?ja(e):e instanceof Te?e.step===1n?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof C?e.mut?`${k(e)}(${Ji(e.a)})`:Ji(e.a):e instanceof Ie?`slice(${Z(e.start)}, ${Z(e.stop)}, ${Z(e.step)})`:e instanceof ve?`<function ${e.qualname} at ${yr(e)}>`:e instanceof ke?e.meth?`<method '${e.name}' objects>`:`<built-in function ${e.name}>`:e instanceof tn?`<built-in method ${e.name} of ${k(e.self)} object at ${yr(e)}>`:e instanceof tt?`<bound method ${e.f.qualname||e.f.name} of ${Z(e.self)}>`:e instanceof He?`<module '${e.name}' (built-in)>`:e instanceof H?e.module==="builtins"?`<class '${e.qualname}'>`:`<class '${e.module}.${e.qualname}'>`:e instanceof Se?e.rep?e.rep():`<${e.name} object at ${yr(e)}>`:e instanceof Ye?Ct(e,`dict_${e.kind}([`,"])",()=>J(e).map(Z).join(", ")):e instanceof yt?`<property object at ${yr(e)}>`:e instanceof xt?`<staticmethod(${Z(e.f)})>`:e instanceof ze?`<classmethod(${Z(e.f)})>`:e instanceof Fs?`<super: <class '${e.start.name}'>, <${k(e.obj)} object>>`:e instanceof rt?to(e.origin)+"["+e.args.map(to).join(", ")+"]":e instanceof Et?e.args.map(to).join(" | "):e instanceof wr?e.name:e instanceof ge?Z(e.v):e instanceof oe?`<${e.cls.module==="builtins"?"":e.cls.module+"."}${e.cls.qualname} object at ${yr(e)}>`:typeof e.repr=="function"?e.repr():"<object>"}const to=e=>e instanceof H?e.module==="builtins"?e.qualname:e.module+"."+e.qualname:e===null?"None":e===Zr?"...":Z(e),ae=e=>typeof e=="bigint"||typeof e=="boolean",ye=e=>typeof e=="bigint"||typeof e=="number"||typeof e=="boolean",W=e=>typeof e=="boolean"?e?1n:0n:e,Gt=e=>e<0n?-e:e;function ut(e){if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;const t=Number(e);if(!Number.isFinite(t))throw c("OverflowError","int too large to convert to float");return t}function St(e){if(e=Gt(e),e===0n)return 0;const t=e.toString(16);return(t.length-1)*4+(32-Math.clz32(parseInt(t[0],16)))}function Rs(e,t){const n=e/t;return e%t!==0n&&e<0n!=t<0n?n-1n:n}function Ls(e,t){const n=e%t;return n!==0n&&n<0n!=t<0n?n+t:n}function Tu(e,t){let n=e%t;return n!==0?n<0!=t<0&&(n+=t):n=t<0?-0:0,n}function Su(e,t){const n=e%t;let r=(e-n)/t;if(n&&t<0!=n<0&&(r-=1),r){const s=Math.floor(r);return r-s>.5?s+1:s}return 0*(e/t)||0*Math.sign(e/t)}function Au(e,t){const n=Number(e),r=Number(t);if(Math.abs(n)<=9007199254740992&&Math.abs(r)<=9007199254740992)return n/r;const s=e<0n!=t<0n,i=Gt(e),o=Gt(t),a=BigInt(Math.max(0,64-(St(i)-St(o)))),l=(i<<a)/o,u=(i<<a)%o;let f=Number(l|(u?1n:0n))/2**Number(a);if(!Number.isFinite(f)&&(f=Number(l)*2**-Number(a),!Number.isFinite(f)))throw c("OverflowError","integer division result too large for a float");return s?-f:f}function Ou(e,t){if(t<0n){if(e===0n)throw c("ZeroDivisionError","zero to a negative power");return Math.pow(ut(e),Number(t))}if(e===0n||e===1n)return t===0n?1n:e;if(e===-1n)return t%2n===0n?1n:-1n;if(BigInt(St(e))*t>4000000n)throw c("MemoryError","this number would be gigantic (more than a million digits)!");return e**t}function zs(e,t){const n=t<0n?0:Number(t);if((typeof e=="string"||Array.isArray(e)?e.length:e instanceof C?e.a.length:e.items.length)*n>4e6)throw c("MemoryError","that would be way too long!");if(typeof e=="string")return e.repeat(n);const s=Array.isArray(e)?e:e instanceof C?e.a:e.items,i=[];for(let o=0;o<n;o++)for(const a of s)i.push(a);return e instanceof C?new C(i,e.mut):Array.isArray(e)?i:new w(i)}const Va=e=>e instanceof q?e:new q(ut(e),0);function no(e,t){return new q(e.re*t.re-e.im*t.im,e.re*t.im+e.im*t.re)}function ro(e,t){const n=Math.abs(t.re),r=Math.abs(t.im);if(n>=r){if(n===0)throw c("ZeroDivisionError","division by zero");const s=t.im/t.re,i=t.re+t.im*s;return new q((e.re+e.im*s)/i,(e.im-e.re*s)/i)}if(r>=n){const s=t.re/t.im,i=t.re*s+t.im;return new q((e.re*s+e.im)/i,(e.im*s-e.re)/i)}return new q(NaN,NaN)}function Ua(e,t){if(t.im===0&&Number.isInteger(t.re)&&Math.abs(t.re)<=100){let o=Math.abs(t.re),a=new q(1,0),l=e;for(;o>0;)o&1&&(a=no(a,l)),o>>=1,o&&(l=no(l,l));return t.re<0?ro(new q(1,0),a):a}if(t.re===0&&t.im===0)return new q(1,0);if(e.re===0&&e.im===0){if(t.im!==0||t.re<0)throw c("ZeroDivisionError","zero to a negative or complex power");return new q(0,0)}const n=Math.hypot(e.re,e.im),r=Math.atan2(e.im,e.re);let s=Math.pow(n,t.re),i=r*t.re;return t.im!==0&&(s/=Math.exp(r*t.im),i+=t.im*Math.log(n)),new q(s*Math.cos(i),s*Math.sin(i))}function $u(e,t,n){const r=Va(t),s=Va(n);switch(e){case"+":return new q(r.re+s.re,r.im+s.im);case"-":return new q(r.re-s.re,r.im-s.im);case"*":return no(r,s);case"/":return ro(r,s);case"**":return Ua(r,s)}return te}const Wa={"+":"add","-":"sub","*":"mul","/":"truediv","//":"floordiv","%":"mod","**":"pow","@":"matmul","&":"and","|":"or","^":"xor","<<":"lshift",">>":"rshift"};function Xe(e,t,n){const r=typeof t,s=typeof n;if((r==="bigint"||r==="boolean")&&(s==="bigint"||s==="boolean")){const i=W(t),o=W(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0n)throw c("ZeroDivisionError","division by zero");return Au(i,o);case"//":if(o===0n)throw c("ZeroDivisionError","division by zero");return Rs(i,o);case"%":if(o===0n)throw c("ZeroDivisionError","division by zero");return Ls(i,o);case"**":return Ou(i,o);case"&":return r==="boolean"&&s==="boolean"?t&&n:i&o;case"|":return r==="boolean"&&s==="boolean"?t||n:i|o;case"^":return r==="boolean"&&s==="boolean"?t!==n:i^o;case"<<":if(o<0n)throw c("ValueError","negative shift count");if(o>4000000n)throw c("MemoryError","shift too large");return i<<o;case">>":if(o<0n)throw c("ValueError","negative shift count");return i>>o}}else if((r==="number"||r==="bigint"||r==="boolean")&&(s==="number"||s==="bigint"||s==="boolean")){const i=ut(t),o=ut(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0)throw c("ZeroDivisionError","division by zero");return i/o;case"//":if(o===0)throw c("ZeroDivisionError","division by zero");return Su(i,o);case"%":if(o===0)throw c("ZeroDivisionError","division by zero");return Tu(i,o);case"**":{if(i===0&&o<0)throw c("ZeroDivisionError","zero to a negative power");if(i<0&&!Number.isInteger(o)&&Number.isFinite(o))return Ua(new q(i,0),new q(o,0));const a=Math.pow(i,o);if(!Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o))throw c("OverflowError","(34, 'Numerical result out of range')");return i===1||o===0?1:a}}}else if(r==="string"&&s==="string"&&e==="+")return t+n;return Mu(e,t,n)}function Bs(e,t,n){const r=c("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${k(t)}' and '${k(n)}'`);return r.a=t,r.b=n,r}function Mu(e,t,n){if(me(t)||me(n)){const i=vu(e,t,n);if(i!==te)return i}if(t instanceof ge||n instanceof ge)return Cu(e,t,n);const r=typeof t,s=typeof n;switch(e){case"+":if(Array.isArray(t)&&Array.isArray(n))return t.concat(n);if(t instanceof w&&n instanceof w)return new w(t.items.concat(n.items));if(t instanceof C&&n instanceof C)return new C(t.a.concat(n.a),t.mut);if(r==="string")throw c("TypeError",`can only concatenate str (not "${k(n)}") to str`);if(Array.isArray(t))throw c("TypeError",`can only concatenate list (not "${k(n)}") to list`);if(t instanceof w)throw c("TypeError",`can only concatenate tuple (not "${k(n)}") to tuple`);break;case"*":{const i=r==="string"||Array.isArray(t)||t instanceof w||t instanceof C,o=s==="string"||Array.isArray(n)||n instanceof w||n instanceof C;if(i&&ae(n))return zs(t,W(n));if(o&&ae(t))return zs(n,W(t));if(i&&!(n instanceof q)&&!me(n))throw c("TypeError",`can't multiply sequence by non-int of type '${k(n)}'`);if(o&&!(t instanceof q)&&!me(t))throw c("TypeError",`can't multiply sequence by non-int of type '${k(t)}'`);break}case"%":if(r==="string")return Bo(t,n);if(t instanceof C)return new C(Array.from(Bo(qe(t.a),n,!0),i=>i.charCodeAt(0)&255),t.mut);break;case"|":case"&":case"-":case"^":{const i=Vn(t),o=Vn(n);if(i&&o)return Pu(e,i,o,t instanceof K?t.frozen:!1);if(e==="|"&&t instanceof $&&n instanceof $){const a=on(t);for(const l of n.m.values())be(a,l[0],l[1]);return a}if(e==="|"&&Ga(t)&&Ga(n))return new Et([...t instanceof Et?t.args:[t],...n instanceof Et?n.args:[n]]);break}}if(t instanceof q&&(ye(n)||n instanceof q)||n instanceof q&&ye(t)){const i=$u(e,t,n);if(i!==te)return i;throw Bs(e,t,n)}throw Bs(e,t,n)}function Cu(e,t,n){const r=de(t),s=de(n),i=l=>typeof l=="string",o=l=>i(l)||Array.isArray(l)||l instanceof w||l instanceof C,a=l=>ye(l)||l instanceof q;if(e==="%"&&i(r))return Bo(r,n);if(a(r)&&a(s)||e==="+"&&i(r)&&i(s)||e==="*"&&(o(r)&&ae(s)||ae(r)&&o(s))||e==="%"&&r instanceof C)return Xe(e,r,s);throw e==="+"&&i(r)?c("TypeError",`can only concatenate str (not "${k(n)}") to str`):e==="+"&&Array.isArray(r)?c("TypeError",`can only concatenate list (not "${k(n)}") to list`):e==="+"&&r instanceof w?c("TypeError",`can only concatenate tuple (not "${k(n)}") to tuple`):e==="*"&&o(r)?c("TypeError",`can't multiply sequence by non-int of type '${k(n)}'`):e==="*"&&o(s)?c("TypeError",`can't multiply sequence by non-int of type '${k(t)}'`):Bs(e,t,n)}const Ga=e=>e instanceof H||e===null||e instanceof Et||e instanceof rt;function Vn(e){if(e instanceof K)return e;if(e instanceof Ye&&e.kind!=="values"){const t=new K(!1);return Er(t,e),t}return null}function vu(e,t,n){const r="__"+Wa[e]+"__",s="__r"+Wa[e]+"__",i=Ae(t),o=Ae(n),a=i.user?F(i,r):void 0;let l=o!==i&&o.user?F(o,s):void 0;if(l!==void 0&&a!==void 0&&pe(o,i)){const u=z(l,n,[t]);if(u!==te)return u;l=void 0}if(a!==void 0){const u=z(a,t,[n]);if(u!==te)return u}else if(l!==void 0&&t instanceof ge&&n instanceof ge&&ye(t.v)&&ye(n.v)&&!pe(o,i))return te;if(l!==void 0){const u=z(l,n,[t]);if(u!==te)return u}return te}function wn(e,t){const n=typeof t;if(e==="not")return!V(t);if(e==="-"){if(n==="bigint"||n==="number")return-t;if(n==="boolean")return t?-1n:0n;if(t instanceof q)return new q(-t.re,-t.im)}else if(e==="+"){if(ye(t))return W(t);if(t instanceof q)return t}else if(ae(t))return~W(t);if(me(t)){const r=F(t.cls,e==="-"?"__neg__":e==="+"?"__pos__":"__invert__");if(r!==void 0)return z(r,t,[]);if(t instanceof ge&&ye(t.v)&&(e!=="~"||ae(t.v)))return wn(e,t.v)}throw c("TypeError",`bad operand type for unary ${e}: '${k(t)}'`)}function Ue(e,t){if(e===t)return!0;const n=typeof e,r=typeof t;return n==="object"&&e!==null||r==="object"&&t!==null?qu(e,t):n==="string"||r==="string"?!1:ye(e)&&ye(t)?W(e)==W(t):!1}function bn(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n]&&!Ue(e[n],t[n]))return Wt(n),!1;return Wt(e.length),!0}function qu(e,t){if(me(e)||me(t)){const n=so("==",e,t);if(n!==te)return V(n);if(e instanceof ge||t instanceof ge)return Ue(de(e),de(t))}if(Array.isArray(e))return Array.isArray(t)&&bn(e,t);if(e instanceof w)return t instanceof w&&bn(e.items,t.items);if(e instanceof $){if(!(t instanceof $)||e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ct(t,n[0]);if(r===void 0||r!==n[1]&&!Ue(n[1],r))return!1}return!0}if(e instanceof K||e instanceof Ye){const n=Vn(e),r=Vn(t);return!n||!r?e instanceof Ye&&t instanceof Ye&&e.kind==="values"?e===t:!1:n.m.size===r.m.size&&Nn(n,r)}if(e instanceof Te){if(!(t instanceof Te))return!1;const n=e.length;return n!==t.length?!1:n===0n||e.start===t.start&&(n===1n||e.step===t.step)}if(e instanceof q||t instanceof q){const n=e instanceof q?e:ye(e)?new q(ut(e),0):null,r=t instanceof q?t:ye(t)?new q(ut(t),0):null;return!!n&&!!r&&n.re===r.re&&n.im===r.im}return e instanceof C?t instanceof C&&bn(e.a,t.a):e instanceof Ie?t instanceof Ie&&Ue(e.start,t.start)&&Ue(e.stop,t.stop)&&Ue(e.step,t.step):e instanceof tt?t instanceof tt&&e.self===t.self&&e.f===t.f:e instanceof tn?t instanceof tn&&e.self===t.self&&e.name===t.name:e instanceof rt?t instanceof rt&&e.origin===t.origin&&bn(e.args,t.args):!1}function Fu(e,t){const n=de(e),r=de(t);return ye(n)&&ye(r)||typeof n=="string"&&typeof r=="string"||Array.isArray(n)&&Array.isArray(r)||n instanceof w&&r instanceof w||n instanceof K&&r instanceof K||n instanceof $&&r instanceof $||n instanceof C&&r instanceof C}const Du={"<":">",">":"<","<=":">=",">=":"<=","==":"==","!=":"!="},Ka={"<":"__lt__",">":"__gt__","<=":"__le__",">=":"__ge__","==":"__eq__","!=":"__ne__"};function so(e,t,n){const r=Ae(t),s=Ae(n),i=Ka[e],o=Ka[Du[e]];let a=s.user?F(s,o):void 0;if(a!==void 0&&s!==r&&pe(s,r)){const u=z(a,n,[t]);if(u!==te)return u;a=void 0}const l=r.user?F(r,i):void 0;if(l!==void 0){const u=z(l,t,[n]);if(u!==te)return u}else if(r.user&&r.layout!=="object"&&r.layout!=="exc"&&(a!==void 0||e==="!=")&&Fu(t,n))return Gn(e,Es(t),Es(n));if(a!==void 0){const u=z(a,n,[t]);if(u!==te)return u}if(e==="!="&&l===void 0){const u=r.user?F(r,"__eq__"):void 0;if(u!==void 0){const f=z(u,t,[n]);if(f!==te)return!V(f)}}return te}function Ru(e,t){if(me(e)||me(t)){const n=so("!=",e,t);if(n!==te)return V(n)}return!Ue(e,t)}function Ps(e,t,n){return e==="<"?t<n:e==="<="?t<=n:e===">"?t>n:t>=n}function Un(e,t,n){const r=typeof t,s=typeof n;return(r==="bigint"||r==="number")&&(s==="bigint"||s==="number")||r==="string"&&s==="string"?Ps(e,t,n):ye(t)&&ye(n)?Ps(e,W(t),W(n)):Lu(e,t,n)}function Lu(e,t,n){if(me(t)||me(n)){const i=so(e,t,n);if(i!==te)return V(i)}if(t instanceof ge||n instanceof ge){const i=de(t),o=de(n);if(ye(i)&&ye(o)||typeof i=="string"&&typeof o=="string")return Un(e,i,o)}if(Array.isArray(t)&&Array.isArray(n))return Wn(e,t,n);if(t instanceof w&&n instanceof w)return Wn(e,t.items,n.items);if(t instanceof C&&n instanceof C)return Wn(e,t.a,n.a);const r=t instanceof K||t instanceof Ye&&t.kind!=="values"?Vn(t):null,s=r&&(n instanceof K||n instanceof Ye&&n.kind!=="values")?Vn(n):null;if(r&&s){const i=r.m.size,o=s.m.size;switch(e){case"<=":return i<=o&&Nn(r,s);case"<":return i<o&&Nn(r,s);case">=":return i>=o&&Nn(s,r);case">":return i>o&&Nn(s,r)}}throw c("TypeError",`'${e}' not supported between instances of '${k(t)}' and '${k(n)}'`)}function Wn(e,t,n){const r=Math.min(t.length,n.length);for(let s=0;s<r;s++)if(t[s]!==n[s]&&!Ue(t[s],n[s]))return Un(e,t[s],n[s]);return Ps(e,t.length,n.length)}function js(e,t){return e===t?!0:typeof e==typeof t&&(typeof e=="bigint"||typeof e=="number")&&e===t}function xn(e,t){if(typeof e=="string"){if(typeof de(t)!="string")throw c("TypeError",`'in <string>' requires string as left operand, not ${k(t)}`);return e.includes(de(t))}if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__contains__");if(n!==void 0)return V(z(n,e,[t]));if(e instanceof ge&&typeof e.v=="string")return xn(e.v,t);if(F(e.cls,"__iter__")!==void 0||e instanceof oe&&!(e instanceof ge))return Vs(e,t)}if(Array.isArray(e))return Ha(e,t);if(e instanceof w)return Ha(e.items,t);if(e instanceof $)return Ks(e,t);if(e instanceof K)return Xs(e,t);if(e instanceof Te){if(t instanceof ge&&F(t.cls,"__eq__")===void 0&&(t=t.v),!ye(t))return Vs(e,t);let n=W(t);if(typeof n=="number"){if(!Number.isInteger(n))return!1;n=BigInt(n)}const{start:r,stop:s,step:i}=e;return(i>0n?n<r||n>=s:n>r||n<=s)?!1:(n-r)%i===0n}if(e instanceof Ye){if(e.kind==="keys")return Ks(e.d,t);if(e.kind==="items"){if(!(t instanceof w)||t.items.length!==2)return!1;const n=ct(e.d,t.items[0]);return n!==void 0&&Ue(n,t.items[1])}return Vs(e,t)}if(e instanceof C){if(ae(t))return e.a.includes(Number(W(t)));if(t instanceof C)return qe(e.a).includes(qe(t.a));throw c("TypeError",`a bytes-like object is required, not '${k(t)}'`)}if(e===null||typeof e!="object"||e instanceof ge||e instanceof ve||e instanceof ke)throw c("TypeError",`argument of type '${k(e)}' is not a container or iterable`);return Vs(e,t)}function Ha(e,t){for(let n=0;n<e.length;n++)if(e[n]===t||Ue(t,e[n]))return Wt(n),!0;return Wt(e.length),!1}function Vs(e,t){const n=ee(e);for(let r=n();r!==I;r=n())if(Ne(),r===t||Ue(t,r))return!0;return!1}function Gn(e,t,n){switch(e){case"==":return Ue(t,n);case"!=":return Ru(t,n);case"in":return xn(n,t);case"not in":return!xn(n,t);case"is":return js(t,n);case"is not":return!js(t,n)}return Un(e,t,n)}function V(e){switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0;case"undefined":return!1}if(e===null)return!1;if(e.cls){const t=F(e.cls,"__bool__");if(t!==void 0){const r=z(t,e,[]);if(typeof r!="boolean")throw c("TypeError",`__bool__ should return bool, returned ${k(r)}`);return r}if(F(e.cls,"__len__")!==void 0)return gt(e)>0n;if(e instanceof ge)return V(e.v)}return Array.isArray(e)?e.length>0:e instanceof w?e.items.length>0:e instanceof $||e instanceof K?e.m.size>0:e instanceof Te?e.length>0n:e instanceof q?e.re!==0||e.im!==0:e instanceof C?e.a.length>0:e instanceof Ye?e.d.m.size>0:!0}let En=0,sn=0;const Us=(1n<<61n)-1n;function es(e){sn=e>>>0,En=Math.floor(e/4294967296)>>>0}function io(e){const t=BigInt.asUintN(64,e);sn=Number(t&0xffffffffn),En=Number(t>>32n)}const ts=()=>BigInt.asIntN(64,BigInt(En)<<32n|BigInt(sn));function oo(e){let t=Gt(e)%Us;return e<0n&&(t=-t),t===-1n?-2n:t}const it=new DataView(new ArrayBuffer(8));function ao(e){it.setFloat64(0,e);const t=it.getUint32(0),n=it.getUint32(4),r=t>>>20&2047;let s=BigInt(t&1048575)*4294967296n+BigInt(n);return r&&(s+=1n<<52n),[e<0?-s:s,(r||1)-1075]}function lo(e){if(Number.isInteger(e))return Math.abs(e)<9007199254740992?BigInt(e===-1?-2:e):oo(BigInt(e));if(!Number.isFinite(e))return Number.isNaN(e)?0n:e>0?314159n:-314159n;const[t,n]=ao(e);let r=Gt(t)%Us*((1n<<BigInt((n%61+61)%61))%Us)%Us;return e<0&&(r=-r),r===-1n?-2n:r}function Ya(e){let t=2166136261,n=2538058380;for(let r=0;r<e.length;r++){const s=e.charCodeAt(r);t=Math.imul(t^s,16777619),n=Math.imul(n^s,1540483477),n^=n>>>15}sn=t>>>0,En=n>>>0,sn===4294967295&&En===4294967295&&(sn=4294967294)}let fo=0,uo=0;function Xa(e,t,n,r){const s=t&65535,i=t>>>16,o=r&65535,a=r>>>16,l=s*a+i*o,u=s*o+l%65536*65536;uo=u>>>0,fo=i*a+Math.floor(l/65536)+Math.floor(u/4294967296)+Math.imul(e,r)+Math.imul(t,n)>>>0}function Ws(e){let t=668265263,n=374761413;for(let i=0;i<e.length;i++){co(e[i]),Xa(En,sn,3266489917,668265295);const o=n+uo;n=o>>>0,t=t+fo+(o>4294967295?1:0)>>>0;const a=(t<<31|n>>>1)>>>0,l=(n<<31|t>>>1)>>>0;Xa(a,l,2654435761,2246822535),t=fo,n=uo}const r=(375633078^e.length)>>>0,s=n+r;n=s>>>0,t=t+668265263+(s>4294967295?1:0)>>>0,t===4294967295&&n===4294967295&&(t=0,n=1546275796),En=t,sn=n}function zu(e){const t=(1n<<64n)-1n,n=s=>(s^89869747n^s<<16n&t)*3644798167n&t;let r=0n;for(const s of e.m.values())r^=n(BigInt(s[1])<<32n|BigInt(s[2]));return r^=(BigInt(e.m.size)+1n)*1927868237n&t,r^=r>>11n^r>>25n,r=r*69069n+907133923n&t,r===t&&(r=590923713n),BigInt.asIntN(64,r)}function co(e){switch(typeof e){case"bigint":if(e>=-9007199254740991n&&e<=9007199254740991n){const t=Number(e);es(t===-1?-2:t);return}io(oo(e));return;case"boolean":es(e?1:0);return;case"number":if(Number.isInteger(e)&&Math.abs(e)<9007199254740992){es(e===-1?-2:e);return}io(lo(e));return;case"string":Ya(e);return;case"undefined":es(4238894112);return}if(e===null){es(4238894112);return}if(e instanceof w&&!(e.cls&&F(e.cls,"__hash__")!==void 0)){Ws(e.items);return}io(kn(e))}function kn(e){if(typeof e!="object"||e===null||e instanceof w&&!e.cls)return co(e),ts();if(e.cls){const t=Me(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${k(e)}'`);if(t!==void 0&&!t.dflt){let n=z(t,e,[]);if(!ae(n))throw c("TypeError","__hash__ method should return an integer");return n=W(n),n>=-(2n**63n)&&n<2n**63n&&n!==-1n?n:oo(n)}if(F(e.cls,"__eq__")!==void 0)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof ge)return kn(e.v);if(e instanceof w)return Ws(e.items),ts()}if(Array.isArray(e)||e instanceof $||e instanceof K&&!e.frozen||e instanceof C&&e.mut||e instanceof Ie)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof K)return zu(e);if(e instanceof q){const t=(1n<<64n)-1n;let n=BigInt.asUintN(64,lo(e.re))+1000003n*BigInt.asUintN(64,lo(e.im))&t;return n=BigInt.asIntN(64,n),n===-1n?-2n:n}return e instanceof C?(Ya(qe(e.a)),ts()):e instanceof Te?(Ws([e.length,e.start,e.step]),ts()):BigInt(gn(e))*1000003n%2305843009213693951n}const ns=Symbol("custom");function rs(e){switch(typeof e){case"bigint":return e;case"string":return e.charCodeAt(0)===0?"\0"+e:e;case"boolean":return e?1n:0n;case"number":return Number.isInteger(e)?BigInt(e):"\0f"+e;case"undefined":return"\0N"}return e===null?"\0N":e instanceof w&&!e.cls?Za(e.items):Bu(e)}function Za(e){let t="\0t";for(let n=0;n<e.length;n++){const r=rs(e[n]);if(typeof r=="bigint")t+="i"+r+";";else if(typeof r=="string")t+="s"+r.length+":"+r;else return ns}return t}function Bu(e){if(e.cls){const t=Me(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${k(e)}'`);if(t!==void 0&&!t.dflt||F(e.cls,"__eq__")!==void 0)return kn(e),ns;if(e instanceof w)return Za(e.items);if(e instanceof ge)return rs(e.v);if(!(e instanceof C||e instanceof q))return"\0o"+gn(e)}if(Array.isArray(e)||e instanceof $||e instanceof K&&!e.frozen||e instanceof C&&e.mut||e instanceof Ie)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof K){const t=[];for(const n of e.m.values()){const r=n[4];if(typeof r=="symbol")return ns;t.push(typeof r=="bigint"?"i"+r+";":"s"+r.length+":"+r)}return"\0F"+t.sort().join("")}if(e instanceof q)return e.im===0?rs(e.re):"\0c"+e.re+","+e.im;if(e instanceof C)return"\0b"+qe(e.a);if(e instanceof Te){const t=e.length;return"\0r"+t+(t===0n?"":t===1n?","+e.start:","+e.start+","+e.step)}return e instanceof tt?"\0m"+gn(e.self)+","+gn(e.f):"\0o"+gn(e)}function Ja(e,t,n){const r="\0h"+kn(t)+"#",s=e.hc||(e.hc=new Map),i=s.has(r)?s.get(r):-1;let o=-1;for(let a=0;a<=i;a++){const l=e.get(r+a);if(l===void 0){o<0&&(o=a);continue}if(l[0]===t||Ue(l[0],t))return r+a}return n?(o<0&&(o=i+1,s.set(r,o)),r+o):null}function Gs(e,t,n){let r;try{r=rs(t)}catch(s){throw Qa(s,t,"a dict key")}return r===ns?Ja(e,t,n):r}function Kn(e,t,n){let r;try{r=rs(t)}catch(s){throw Qa(s,t,"a set element")}return r===ns?Ja(e,t,n):r}function Qa(e,t,n){return e instanceof ue&&Tr(e)===p.TypeError?c("TypeError",`cannot use '${k(t)}' as ${n} (${Oo(e)})`):e}function ct(e,t){const n=e.m.get(Gs(e.m,t,!1));return n===void 0?void 0:n[1]}function Ks(e,t){return e.m.has(Gs(e.m,t,!1))}function be(e,t,n){const r=Gs(e.m,t,!0),s=e.m.get(r);s!==void 0?s[1]=n:e.m.set(r,[t,n])}function xr(e,t){const n=Gs(e.m,t,!1);return n!==null&&e.m.delete(n)}function on(e){const t=new $;for(const n of e.m.values())be(t,n[0],n[1]);return t}function ss(e){const t=new $;for(const[n,r]of e)be(t,n,r);return t}const Kt={dummy:!0};function el(e,t,n,r){let s=r&t,i=n,o=r,a=-1;for(;;){const l=s+9<=t?s+9:s;for(let u=s;u<=l;u++){const f=e[u];if(f===null)return a>=0?a:u;f===Kt&&a<0&&(a=u)}o=(o>>>5|i<<27)>>>0,i>>>=5,s=s*5+1+o&t}}function Hs(e,t){let n=8;for(;n<=t;)n*=2;const r=e.t,s=new Array(n).fill(null),i=n-1;for(let o=0;o<r.length;o++){const a=r[o];if(a!==null&&a!==Kt){const l=el(s,i,a[1],a[2]);s[l]=a,a[3]=l}}e.t=s,e.mask=i,e.fill=e.m.size}function tl(e,t,n,r,s){const i=el(e.t,e.mask,r,s),o=e.t[i]===Kt,a=[t,r,s,i,n];e.t[i]=a,e.m.set(n,a),o||(e.fill++,e.fill*5>=e.mask*3&&Hs(e,e.m.size>5e4?e.m.size*2:e.m.size*4))}function an(e,t){const n=Kn(e.m,t,!0);return e.m.has(n)?!1:(co(t),tl(e,t,n,En,sn),!0)}function Ys(e,t){const n=typeof t[4]=="string"&&t[4].startsWith("\0h")?Kn(e.m,t[0],!0):t[4];return e.m.has(n)?!1:(tl(e,t[0],n,t[1],t[2]),!0)}const Xs=(e,t)=>e.m.has(Kn(e.m,t,!1));function _o(e,t){return e.m.has(typeof t[4]=="string"&&t[4].startsWith("\0h")?Kn(e.m,t[0],!1):t[4])}function po(e,t){const n=e.m.get(t);return n===void 0?!1:(e.t[n[3]]=Kt,e.m.delete(t),!0)}const mo=(e,t)=>po(e,Kn(e.m,t,!1));function is(e){e.m.clear(),e.t=[null,null,null,null,null,null,null,null],e.mask=7,e.fill=0}function os(e){const t=[];for(const n of e.t)n!==null&&n!==Kt&&t.push(n);return t}const Zs=e=>os(e).map(t=>t[0]);function as(e,t){const n=t.m.size;if(!(t===e||n===0)){if((e.fill+n)*5>=e.mask*3&&Hs(e,(e.m.size+n)*2),e.fill===0&&e.mask===t.mask&&t.fill===n&&!t.m.hc){for(let r=0;r<=t.mask;r++){const s=t.t[r];if(s!==null){const i=[s[0],s[1],s[2],r,s[4]];e.t[r]=i,e.m.set(s[4],i)}}e.fill=n;return}for(let r=0;r<=t.mask;r++){const s=t.t[r];s!==null&&s!==Kt&&Ys(e,s)}}}function Er(e,t){if(t instanceof K){as(e,t);return}if(t instanceof $){const r=t.m.size;(e.fill+r)*5>=e.mask*3&&Hs(e,(e.m.size+r)*2);for(const s of t.m.values())an(e,s[0]);return}const n=ee(t);for(let r=n();r!==I;r=n())Ne(),an(e,r)}function vt(e,t){const n=new K(t);return as(n,e),n}function Hn(e,t){const n=new K(t);return Er(n,e),n}function Nn(e,t){for(const n of e.m.values())if(!_o(t,n))return!1;return!0}function ls(e,t,n){const r=new K(n);if(e===t)return vt(e,n);if(t instanceof K){let i=e,o=t;if(o.m.size>i.m.size){const a=i;i=o,o=a}for(const a of os(o))_o(i,a)&&Ys(r,a);return r}const s=ee(t);for(let i=s();i!==I&&!(Xs(e,i)&&(an(r,i),r.m.size>=e.m.size));i=s());return r}function Js(e,t){if(e===t){is(e);return}if(t instanceof K){const n=t.m.size>>3>e.m.size?ls(e,t,!1):t;for(const r of os(n))po(e,typeof r[4]=="string"&&r[4].startsWith("\0h")?Kn(e.m,r[0],!1):r[4])}else{const n=ee(t);for(let r=n();r!==I;r=n())mo(e,r)}e.fill-e.m.size>e.mask>>2&&Hs(e,e.m.size>5e4?e.m.size*2:e.m.size*4)}function nl(e,t,n){const r=t instanceof K||t instanceof $?t.m.size:-1;if(r<0||e.m.size>>2>r){const o=vt(e,n);return Js(o,t),o}const s=new K(n),i=t instanceof K?t:Hn(t,!1);for(const o of os(e))_o(i,o)||Ys(s,o);return s}function Qs(e,t){if(e===t){is(e);return}const n=t instanceof K?t:Hn(t,!1);for(const r of os(n)){const s=typeof r[4]=="string"&&r[4].startsWith("\0h")?Kn(e.m,r[0],!1):r[4];po(e,s)||Ys(e,r)}}function Pu(e,t,n,r){switch(e){case"|":{const s=vt(t,r);return as(s,n),s}case"&":return ls(t,n,r);case"-":return nl(t,n,r);case"^":{const s=vt(n,r);return Qs(s,t),s}}return te}function ju(e){if(!e.m.size)throw It("pop from an empty set");let t=e.finger&e.mask;for(;e.t[t]===null||e.t[t]===Kt;)t++,t>e.mask&&(t=0);const n=e.t[t];return e.t[t]=Kt,e.m.delete(n[4]),e.finger=t+1,n[0]}function rl(e,t){if(!t||e.length<3){const r=new K(!1);for(const s of e)an(r,s);return r}const n=new K(!0);for(const r of e)an(n,r);return vt(n,!1)}function ee(e){if(Array.isArray(e)&&!e.cls){let t=0;return()=>t<e.length?e[t++]:I}if(typeof e=="string"){const t=nn(e);let n=0;return t?()=>n<t.length?t[n++]:I:()=>n<e.length?e[n++]:I}if(e!==null&&typeof e=="object"){if(e.cls){const t=Vu(e);if(t)return t}if(Array.isArray(e)){let t=0;return()=>t<e.length?e[t++]:I}if(e instanceof w){const t=e.items;let n=0;return()=>n<t.length?t[n++]:I}if(e instanceof Te){let t=e.start;const{stop:n,step:r}=e;if(r===1n&&t>=-9007199254740991n&&n<=9007199254740991n){let s=Number(t);const i=Number(n);return()=>s<i?BigInt(s++):I}return r>0n?()=>{if(t<n){const s=t;return t+=r,s}return I}:()=>{if(t>n){const s=t;return t+=r,s}return I}}if(e instanceof Se)return e.next;if(e instanceof Qe)return()=>xc(e);if(e instanceof $)return ho(e.m,0,"dictionary");if(e instanceof K){const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==Kt)return s[0]}return I}}if(e instanceof Ye)return ho(e.d.m,e.kind==="keys"?0:e.kind==="values"?1:2,"dictionary");if(e instanceof C){const t=e.a;let n=0;return()=>n<t.length?BigInt(t[n++]):I}if(e instanceof H&&e.iterMembers){const t=e.iterMembers();let n=0;return()=>n<t.length?t[n++]:I}}throw c("TypeError",`'${k(e)}' object is not iterable`)}function ho(e,t,n){const r=e.values(),s=e.size;return()=>{if(e.size!==s)throw c("RuntimeError",`${n} changed size during iteration`);const i=r.next();return i.done?I:t===0?i.value[0]:t===1?i.value[1]:new w([i.value[0],i.value[1]])}}function Vu(e){const t=F(e.cls,"__iter__");if(t!==void 0){const n=z(t,e,[]);if(n===e&&!F(e.cls,"__next__"))throw c("TypeError",`iter() returned non-iterator of type '${k(n)}'`);if(!me(n))return ee(n);const r=F(n.cls,"__next__");if(r===void 0)throw c("TypeError",`iter() returned non-iterator of type '${k(n)}'`);return()=>{try{return z(r,n,[])}catch(s){if(s instanceof ue&&_s(s))return I;throw s}}}if(e instanceof ge&&typeof e.v=="string")return ee(e.v);if(e instanceof oe){const n=F(e.cls,"__getitem__");if(n!==void 0){let r=0n;return()=>{try{return z(n,e,[r++])}catch(s){if(s instanceof ue&&(Ze(s,p.IndexError)||_s(s)))return I;throw s}}}throw c("TypeError",`'${k(e)}' object is not iterable`)}return null}function J(e){if(Array.isArray(e)&&!e.cls)return e.slice();if(e instanceof w&&!e.cls)return e.items.slice();const t=ee(e),n=[];for(let r=t();r!==I;r=t())Ne(),n.push(r);return n}function In(e){return Array.isArray(e)&&!e.cls?e:e instanceof w&&!e.cls?e.items:J(e)}function ei(e){const t=In(e);return(Array.isArray(e)&&!e.cls||e instanceof w&&!e.cls)&&Wt(t.length),t}const qe=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode.apply(null,e.slice(n,n+8192));return t},sl=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),Uu=["**=","//=",">>=","<<=","..."],Wu=["**","//","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","@=","->","<<",">>",":=","<>"],Gu="+-*/%<>=()[]{},:.;@&|^~!",il=/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y,ti=/[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/y,ol=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),Ku=new Set(["<",">","==",">=","<=","!="]),Hu={BULLET:"•","DEGREE SIGN":"°","EM DASH":"—","EN DASH":"–","HORIZONTAL ELLIPSIS":"…","NO-BREAK SPACE":" ","MULTIPLICATION SIGN":"×","DIVISION SIGN":"÷","PLUS-MINUS SIGN":"±",INFINITY:"∞","SQUARE ROOT":"√","NOT EQUAL TO":"≠","LESS-THAN OR EQUAL TO":"≤","GREATER-THAN OR EQUAL TO":"≥","ALMOST EQUAL TO":"≈","GREEK SMALL LETTER PI":"π","GREEK SMALL LETTER ALPHA":"α","GREEK SMALL LETTER BETA":"β","GREEK SMALL LETTER THETA":"θ","GREEK CAPITAL LETTER DELTA":"Δ","GREEK CAPITAL LETTER SIGMA":"Σ","GREEK CAPITAL LETTER OMEGA":"Ω","MICRO SIGN":"µ","COPYRIGHT SIGN":"©","REGISTERED SIGN":"®","TRADE MARK SIGN":"™","EURO SIGN":"€","POUND SIGN":"£","YEN SIGN":"¥","CENT SIGN":"¢","SECTION SIGN":"§","PILCROW SIGN":"¶","MIDDLE DOT":"·","CHECK MARK":"✓","HEAVY CHECK MARK":"✔","BALLOT X":"✗","BLACK STAR":"★","WHITE STAR":"☆","BLACK HEART SUIT":"♥",SNOWMAN:"☃","WHITE SMILING FACE":"☺","RIGHTWARDS ARROW":"→","LEFTWARDS ARROW":"←","UPWARDS ARROW":"↑","DOWNWARDS ARROW":"↓","FULL BLOCK":"█","LIGHT SHADE":"░","BOX DRAWINGS LIGHT HORIZONTAL":"─","BOX DRAWINGS LIGHT VERTICAL":"│","LATIN SMALL LETTER E WITH ACUTE":"é","LATIN SMALL LETTER A WITH GRAVE":"à","LATIN SMALL LETTER N WITH TILDE":"ñ","LATIN SMALL LETTER SHARP S":"ß","GRINNING FACE":"😀","THUMBS UP SIGN":"👍",FIRE:"🔥",SPARKLES:"✨","PARTY POPPER":"🎉",ROCKET:"🚀","RED APPLE":"🍎","ROBOT FACE":"🤖",SPACE:" ","LINE FEED":`
`,"CHARACTER TABULATION":"	",NULL:"\0",SNAKE:"🐍","HEAVY BLACK HEART":"❤"};function ni(e,t,n){const r=o=>c("SyntaxError",`(unicode error) can't decode ${o}`,n);let s="";for(let o=0;o<e.length;o++){const a=e[o];if(a!=="\\"){if(t&&a.charCodeAt(0)>127)throw c("SyntaxError","bytes can only contain ASCII literal characters",n);s+=a;continue}const l=e[++o];switch(l){case`
`:break;case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"\\":s+="\\";break;case"'":s+="'";break;case'"':s+='"';break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"x":{const u=e.substr(o+1,2);if(!/^[0-9a-fA-F]{2}$/.test(u))throw r("a truncated \\xXX escape");s+=String.fromCharCode(parseInt(u,16)),o+=2;break}case"u":case"U":{if(t){s+="\\"+l;break}const u=l==="u"?4:8,f=e.substr(o+1,u);if(!new RegExp(`^[0-9a-fA-F]{${u}}$`).test(f))throw r(`a truncated \\${l} escape`);const _=parseInt(f,16);if(_>1114111)throw r("an illegal Unicode character");s+=String.fromCodePoint(_),o+=u;break}case"N":{if(t){s+="\\N";break}const u=/^\{([^}]*)\}/.exec(e.slice(o+1));if(!u)throw r("a malformed \\N character escape");const f=Hu[u[1].toUpperCase()];if(f===void 0)throw r(`the character name '${u[1]}' (this game knows only common names)`);s+=f,o+=u[0].length;break}default:if(l>="0"&&l<="7"){let u=o,f=0;for(;u<e.length&&u<o+3&&e[u]>="0"&&e[u]<="7";)f=f*8+(e.charCodeAt(u++)-48);s+=String.fromCharCode(f),o=u-1;break}s+="\\"+(l===void 0?"":l)}}if(!t)return s;const i=[];for(let o=0;o<s.length;o++)i.push(s.charCodeAt(o)&255);return i}function al(e){return String(e).replace(/\r\n?/g,`
`).replace(/\t/g,"    ").replace(/ /g," ").replace(/[“”]/g,'"').replace(/[‘’]/g,"'")}function fs(e){e=al(e),e.endsWith(`
`)||(e+=`
`);const t=[],n=[0],r=[],s=e.length;let i=0,o=1,a=!0,l=0;const u=(E,N,y=o)=>t.push({type:E,value:N,line:y,p:l,q:i}),f=(E,N=o)=>c("SyntaxError",E,N),_=E=>c("SyntaxError","unterminated string literal (a closing quote is missing)",E);function d(){const E=e[i],N=e.substr(i,3)===E+E+E;for(i+=N?3:1;;){if(i>=s)throw _(o);const y=e[i];if(y==="\\"){i+=2;continue}if(N?e.substr(i,3)===E+E+E:y===E){i+=N?3:1;return}if(y===`
`){if(!N)throw _(o);o++}i++}}function h(E){const N=e[i],y=e.substr(i,3)===N+N+N,O=o,M=E.includes("r"),G=E.includes("f"),Ee=E.includes("b");i+=y?3:1;const Bn=i;let Yr=0,mn;for(;;){if(i>=s)throw _(O);const Ve=e[i];if(Yr>0){if(Ve==='"'||Ve==="'"){d();continue}Ve==="{"||Ve==="["||Ve==="("?Yr++:Ve==="}"||Ve==="]"||Ve===")"?Yr--:Ve===`
`&&o++,i++;continue}if(y?e.substr(i,3)===N+N+N:Ve===N){mn=e.slice(Bn,i),i+=y?3:1;break}if(Ve===`
`){if(!y)throw _(O);o++}if(Ve==="\\"){e[i+1]===`
`&&o++,i+=2;continue}if(G&&Ve==="{"){if(e[i+1]==="{"){i+=2;continue}Yr=1}else if(G&&Ve==="}"&&e[i+1]==="}"){i+=2;continue}i++}G?u("FSTR",{text:mn,raw:M,at:Bn},O):Ee?u("BYTES",M?Array.from(mn,Ve=>Ve.charCodeAt(0)&255):ni(mn,!0,O),O):u("STR",M?mn:ni(mn,!1,O),O)}for(;i<s;){if(a){a=!1;let M=0,G=i;for(;G<s&&(e[G]===" "||e[G]==="\f");)e[G]===" "&&M++,G++;if(G>=s){i=G;break}if(e[G]===`
`||e[G]==="#"){for(;G<s&&e[G]!==`
`;)G++;i=G+1,o++,a=!0;continue}if(e[G]==="\\"&&e[G+1]===`
`)i=G;else{const Ee=n[n.length-1];if(M>Ee)n.push(M),u("INDENT",M);else if(M<Ee){for(;M<n[n.length-1];)n.pop(),u("DEDENT",M);if(M!==n[n.length-1])throw c("IndentationError","unindent does not match any outer indentation level",o)}i=G;continue}}l=i;const E=e[i];if(E===`
`){r.length===0&&(u("NEWLINE",""),a=!0),i++,o++;continue}if(E===" "||E==="\f"){i++;continue}if(E==="#"){for(;i<s&&e[i]!==`
`;)i++;continue}if(E==="\\"){if(e[i+1]===`
`){i+=2,o++;continue}throw f("unexpected character after line continuation character")}if(E>="0"&&E<="9"||E==="."&&e[i+1]>="0"&&e[i+1]<="9"){il.lastIndex=i;const M=il.exec(e)[0];i+=M.length;const G=M.replace(/_/g,"");if((e[i]==="j"||e[i]==="J")&&!/[A-Za-z0-9_]/.test(e[i+1]||"")&&!/^0[xob]/i.test(G)){i++,u("IMAG",parseFloat(G));continue}ti.lastIndex=i;const Ee=ti.exec(e);if(Ee&&Ee.index===i&&!sl.has(Ee[0]))throw f(`invalid number '${M}${Ee[0]}' — did you forget a * between ${M} and ${Ee[0]}?`);if(/^0[xob]/i.test(G)){if(G.length<3)throw f(`invalid number '${M}'`);u("NUM",BigInt(G))}else if(/[.eE]/.test(G))u("NUM",parseFloat(G));else{if(G.length>1&&G[0]==="0"&&/[1-9]/.test(G))throw f("leading zeros in numbers are not allowed (write 7 instead of 07)");u("NUM",BigInt(G))}continue}if(/[A-Za-z_À-￿]/.test(E)){ti.lastIndex=i;const M=ti.exec(e)[0],G=e[i+M.length];if((G==='"'||G==="'")&&/^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(M)){i+=M.length,h(M.toLowerCase());continue}i+=M.length,u(sl.has(M)?"KW":"NAME",M);continue}if(E==='"'||E==="'"){h("");continue}let N=null;const y=e.substr(i,3),O=e.substr(i,2);if(Uu.includes(y)?N=y:Wu.includes(O)?N=O:Gu.includes(E)&&(N=E),!N)throw f(E==="$"||E==="?"||E==="`"?`invalid character '${E}' — Python doesn't use it`:`invalid character '${E}' in your code`);if(N==="<>")throw f("invalid syntax — use != for 'not equal'");if(N==="!")throw f("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");if("([{".includes(N))r.push({ch:N,line:o});else if(")]}".includes(N)){const M=r.pop(),G={")":"(","]":"[","}":"{"}[N];if(!M)throw f(`unmatched '${N}' — there is no opening bracket for it`);if(M.ch!==G)throw f(`closing bracket '${N}' does not match opening bracket '${M.ch}'${M.line!==o?" on line "+M.line:""}`)}i+=N.length,u("OP",N)}if(r.length){const E=r[r.length-1];throw c("SyntaxError",`'${E.ch}' was never closed`,E.line)}const b=t[t.length-1];for(b&&b.type!=="NEWLINE"&&b.type!=="DEDENT"&&u("NEWLINE","");n.length>1;)n.pop(),u("DEDENT",0);return u("EOF",""),t}function ll(e,t,n){let r=0;for(;t<e.length;t++){const s=e[t];if(s==='"'||s==="'"){const i=e.substr(t,3)===s+s+s;for(t+=i?3:1;t<e.length&&!(i?e.substr(t,3)===s+s+s:e[t]===s);)t+=e[t]==="\\"?2:1;i&&(t+=2);continue}if("([{".includes(s))r++;else if(r>0&&")]}".includes(s))r--;else if(r===0&&n(s,t))return t}return-1}function fl(e,t,n,r){const s=[];let i=0,o="";const a=()=>{o&&(s.push(t?o:ni(o,!1,n)),o="")};for(;i<e.length;){const l=e[i];if(l==="\\"&&!t){if(e[i+1]==="N"&&e[i+2]==="{"){const u=e.indexOf("}",i);o+=e.slice(i,u+1),i=u+1;continue}o+=e.substr(i,2),i+=2;continue}if(l==="{"){if(e[i+1]==="{"){o+="{",i+=2;continue}const u=ll(e,i+1,M=>M==="}");if(u<0)throw c("SyntaxError","f-string: expecting '}'",n);const f=e.slice(i+1,u);let _=ll(f,0,(M,G)=>M===":"||M==="!"&&f[G+1]!=="=");_<0&&(_=f.length);let d=f.slice(0,_),h=f.slice(_),b="",E="",N=_;if(h[0]==="!"){if(b=h[1],!"rsa".includes(b||"?"))throw c("SyntaxError","f-string: invalid conversion character (use !r, !s or !a)",n);h=h.slice(2),N+=2}h[0]===":"&&(E=h.slice(1),N++);let y="";const O=/^(.*[^=!<>])=(\s*)$/s.exec(d);if(O&&(y=d,d=O[1],!b&&!E&&(b="r")),!d.trim())throw c("SyntaxError","f-string: empty expression not allowed",n);y&&(o+=y),a(),s.push({e:ul(d,n,r+i+1),conv:b,spec:E.includes("{")?fl(E,t,n,r+i+1+N):t?E:ni(E,!1,n)}),i=u+1}else if(l==="}"){if(e[i+1]==="}"){o+="}",i+=2;continue}throw c("SyntaxError","f-string: single '}' is not allowed",n)}else o+=l,i++}return a(),s}function ul(e,t,n){const r=fs("("+e+")");for(const o of r)o.line=t,o.p+=n-1,o.q+=n-1;r[0].added=!0,r.findLast(o=>o.type==="OP"&&o.value===")").shown=n===void 0?"the end of the expression":"'}'";const s=new kr(r),i=s.parseStarList(!0);if(s.tok.type!=="NEWLINE"&&s.tok.type!=="EOF")throw c("SyntaxError","f-string: invalid expression",t);return i.p=n+e.length-e.trimStart().length,i.q=n+e.trimEnd().length,i}const cl=new Set(["Def","Lambda","Class","Comp"]);function Tn(e){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){let n=!1;for(const r of e)Tn(r)&&(n=!0);return n}if(e.k==="Yield"||e.k==="YieldFrom"||e.k==="Await")return Tn(e.e),e.y=!0,!0;if(e.k==="Comp"){let n=!1;for(const r of e.gens)r.isAsync&&(n=!0),Tn(r.iter)&&(n=!0),Tn(r.ifs)&&(n=!0);return Tn(e.elt)&&(n=!0),e.value&&Tn(e.value)&&(n=!0),n&&e.kind!=="gen"?(e.y=!0,!0):!1}if(cl.has(e.k))return!1;let t=(e.k==="With"||e.k==="For")&&e.isAsync===!0;for(const n in e){if(n==="line"||n==="k"||n==="y")continue;const r=e[n];r&&typeof r=="object"&&Tn(r)&&(t=!0)}return t&&e.k&&(e.y=!0),t}class kr{constructor(t){this.toks=t,this.i=0,this.loops=0,this.fns=[]}get tok(){return this.toks[this.i]}peek(t=1){return this.toks[Math.min(this.i+t,this.toks.length-1)]}next(){return this.toks[this.i++]}isOp(t){const n=this.tok;return n.type==="OP"&&n.value===t}isKw(t){const n=this.tok;return n.type==="KW"&&n.value===t}isName(t){const n=this.tok;return n.type==="NAME"&&n.value===t}isCompFor(){return this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for"}eatOp(t){return this.isOp(t)?(this.i++,!0):!1}eatKw(t){return this.isKw(t)?(this.i++,!0):!1}fail(t,n=this.tok){return c("SyntaxError",t,n.line)}span(t,n){return t.p=n,t.q=this.toks[this.i-1].q,t}expectOp(t,n){if(!this.eatOp(t))throw this.fail(n||`expected '${t}'`)}expectName(t="a name"){const n=this.tok;if(n.type==="NAME")return this.i++,n.value;throw n.type==="KW"?this.fail(`'${n.value}' is a Python keyword, so it can't be used as a name`):this.fail(`expected ${t} here`)}curFunc(){for(let t=this.fns.length-1;t>=0;t--)if(this.fns[t].kind!=="class")return this.fns[t];return null}describe(t){return t.shown?t.shown:t.type==="NEWLINE"?"the end of the line":t.type==="EOF"?"the end of the program":t.type==="STR"||t.type==="FSTR"||t.type==="BYTES"?"a string":t.type==="NUM"||t.type==="IMAG"?`the number ${t.value}`:`'${t.value}'`}unexpected(){const t=this.tok;return t.type==="INDENT"?c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line):t.type==="OP"&&t.value==="="?this.fail("invalid syntax — '=' stores a value; to compare two things use '=='"):t.type==="NAME"||t.type==="NUM"||t.type==="STR"||t.type==="FSTR"?this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`):this.fail(`invalid syntax near ${this.describe(t)}`)}parseProgram(){const t=[];for(;this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}t.push(...this.parseStatement())}return t}parseStatement(){const t=this.tok;if(t.type==="INDENT")throw c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line);if(t.type==="OP"&&t.value==="@")return[this.parseDecorated()];if(t.type==="KW")switch(t.value){case"if":return[this.parseIf()];case"while":return[this.parseWhile()];case"for":return[this.parseFor(!1)];case"def":return[this.parseDef([],!1)];case"class":return[this.parseClass([])];case"try":return[this.parseTry()];case"with":return[this.parseWith(!1)];case"async":{const n=this.peek();if(n.type==="KW"&&n.value==="def")return this.i++,[this.parseDef([],!0)];if(n.type==="KW"&&(n.value==="for"||n.value==="with")){const r=this.curFunc();if(!r||!r.async)throw this.fail(`'async ${n.value}' can only be used inside an 'async def' function`);return this.i++,[n.value==="for"?this.parseFor(!0):this.parseWith(!0)]}throw this.fail("'async' must be followed by def, for or with")}case"elif":case"else":throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);case"except":case"finally":throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`)}return t.type==="NAME"&&t.value==="match"&&this.isMatchStmt()?[this.parseMatch()]:this.parseSimpleLine()}isMatchStmt(){const t=this.peek();if((t.type==="NEWLINE"||t.type==="OP"&&"=.,)]}:".includes(t.value)&&t.value!=="("&&t.value!=="["&&t.value!=="{")&&!(t.type==="OP"&&(t.value==="("||t.value==="["||t.value==="{"||t.value==="-")))return!1;let n=this.i+1;for(;n<this.toks.length&&this.toks[n].type!=="NEWLINE"&&this.toks[n].type!=="EOF";)n++;const r=this.toks[n-1],s=this.toks[n+1],i=this.toks[n+2];return!!(r&&r.type==="OP"&&r.value===":"&&s&&s.type==="INDENT"&&i&&i.type==="NAME"&&i.value==="case")}parseSimpleLine(){const t=[this.parseSmall()];for(;this.eatOp(";")&&!(this.tok.type==="NEWLINE"||this.tok.type==="EOF");)t.push(this.parseSmall());if(this.tok.type==="NEWLINE")this.i++;else if(this.tok.type!=="EOF")throw this.unexpected();return t}dotted(t){let n=this.expectName(t);for(;this.eatOp(".");)n+="."+this.expectName(t);return n}parseSmall(){const t=this.tok,n=t.line;if(t.type==="KW")switch(t.value){case"pass":return this.i++,{k:"Pass",line:n};case"break":case"continue":if(this.i++,!this.loops)throw this.fail(`'${t.value}' can only be used inside a loop`,t);return{k:t.value==="break"?"Break":"Continue",line:n};case"return":{if(this.i++,!this.curFunc()||this.fns[this.fns.length-1].kind==="class")throw this.fail("'return' can only be used inside a function (def)",t);return{k:"Return",value:this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";")?null:this.parseStarList(!1),line:n}}case"global":case"nonlocal":{if(this.i++,t.value==="nonlocal"&&!this.curFunc())throw this.fail("nonlocal declaration not allowed at module level",t);const i=[this.expectName()];for(;this.eatOp(",");)i.push(this.expectName());return{k:t.value==="global"?"Global":"Nonlocal",names:i,line:n}}case"import":{this.i++;const i=[];do{const o=this.dotted("a module name"),a=this.eatKw("as")?this.expectName():null;i.push({name:o,as:a})}while(this.eatOp(","));return{k:"Import",names:i,line:n}}case"from":{this.i++;let i=0;for(;this.isOp(".")||this.isOp("...");)i+=this.tok.value.length,this.i++;const o=this.isKw("import")?"":this.dotted("a module name");if(!this.eatKw("import"))throw this.fail("expected 'import' (like: from math import sqrt)");const a=[];if(this.eatOp("*"))a.push({name:"*",as:null});else{const l=this.eatOp("(");do{if(l&&this.isOp(")"))break;const u=this.expectName(),f=this.eatKw("as")?this.expectName():null;a.push({name:u,as:f})}while(this.eatOp(","));l&&this.expectOp(")")}return{k:"ImportFrom",mod:o,level:i,names:a,line:n}}case"raise":{if(this.i++,this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Raise",exc:null,cause:null,line:n};const i=this.parseTest(),o=this.eatKw("from")?this.parseTest():null;return{k:"Raise",exc:i,cause:o,line:n}}case"del":{this.i++;const i=[];do{if(this.tok.type==="NEWLINE"||this.isOp(";"))break;const o=this.parseOr();this.checkDel(o),i.push(o)}while(this.eatOp(","));if(!i.length)throw this.fail("'del' needs something to delete (like: del a[0])");return{k:"Del",targets:i,line:n}}case"assert":{this.i++;const i=this.parseTest(),o=this.eatOp(",")?this.parseTest():null;return{k:"Assert",test:i,msg:o,line:n}}}if(t.type==="NAME"&&t.value==="type"&&this.peek().type==="NAME"&&this.peek(2).type==="OP"&&(this.peek(2).value==="="||this.peek(2).value==="[")){this.i++;const i=this.expectName(),o=this.isOp("[")?this.parseTypeParams():null;return this.expectOp("="),{k:"TypeAlias",name:i,tparams:o,value:this.parseTest(),line:n}}if(t.type==="NAME"&&t.value==="print"&&["STR","NAME","NUM","FSTR"].includes(this.peek().type))throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");const r=this.isKw("yield")?this.parseYield():this.parseStarList(!1);if(this.isOp("=")){const i=[r];for(;this.eatOp("=");)i.push(this.isKw("yield")?this.parseYield():this.parseStarList(!1));const o=i.pop();for(const a of i)this.checkTarget(a,!1,!0);if(o.k==="Starred")throw c("SyntaxError","can't use a starred expression here",o.line);return{k:"Assign",targets:i,value:o,line:n}}if(this.isOp(":")){if(r.k!=="Name"&&r.k!=="Attr"&&r.k!=="Index")throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");this.i++;const i=this.parseTest(),o=this.eatOp("=")?this.isKw("yield")?this.parseYield():this.parseStarList(!1):null;return{k:"AnnAssign",target:r,ann:i,value:o,line:n}}const s=this.tok;if(s.type==="OP"&&ol.has(s.value))return this.i++,this.checkTarget(r,!0),{k:"AugAssign",target:r,op:s.value.slice(0,-1),value:this.isKw("yield")?this.parseYield():this.parseStarList(!1),line:n};if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return{k:"Expr",e:r,line:n}}parseTypeParams(){this.expectOp("[");const t=[],n=new Set;for(;!this.isOp("]");){const r=this.eatOp("**")?"**":this.eatOp("*")?"*":"",s=this.expectName("a type parameter name");if(n.has(s))throw this.fail(`duplicate type parameter '${s}'`);n.add(s);const i={name:s,kind:r,bound:null,dflt:null};if(this.eatOp(":")){if(r)throw this.fail(`cannot use bound with ${r==="*"?"TypeVarTuple":"ParamSpec"}`);i.bound=this.parseTest()}if(this.eatOp("=")&&(r==="*"&&this.isOp("*")&&this.i++,i.dflt=this.parseTest()),t.push(i),!this.eatOp(","))break}if(!t.length)throw this.fail("Type parameter list cannot be empty");return this.expectOp("]","expected ']' to close the type parameters"),t}checkTarget(t,n,r){if(t.k==="Name"||t.k==="Index"||t.k==="Attr"){if(t.k==="Name"&&t.id==="__debug__")throw c("SyntaxError","cannot assign to __debug__",t.line);return}if(!n&&(t.k==="Tuple"||t.k==="List")){let s=0;for(const i of t.items)if(i.k==="Starred"){if(++s>1)throw c("SyntaxError","multiple starred expressions in assignment",t.line);this.checkTarget(i.e)}else this.checkTarget(i);return}throw t.k==="Starred"?c("SyntaxError","a starred assignment target must be in a list or tuple (like: a, *b = ...)",t.line):t.k==="Call"?c("SyntaxError","can't assign to a function call — did you mean '==' to compare?",t.line):t.k==="Num"||t.k==="Str"||t.k==="FStr"||t.k==="Bytes"||t.k==="Imag"||t.k==="Const"&&r?c("SyntaxError","can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)",t.line):t.k==="Const"?c("SyntaxError",`cannot assign to ${t.v===null?"None":t.v===!0?"True":t.v===!1?"False":"Ellipsis"}`,t.line):t.k==="Compare"?c("SyntaxError","can't assign to a comparison — did you mean '==' to compare?",t.line):n&&(t.k==="Tuple"||t.k==="List")?c("SyntaxError","'+=' and the like work on one variable at a time",t.line):c("SyntaxError","can't assign to this expression — maybe you meant '==' to compare?",t.line)}checkDel(t){if(!(t.k==="Name"||t.k==="Index"||t.k==="Attr")){if(t.k==="Tuple"||t.k==="List"){t.items.forEach(n=>this.checkDel(n));return}throw c("SyntaxError","can't delete this — 'del' works on names, items like a[0], and attributes",t.line)}}expectColon(t){if(!this.eatOp(":"))throw this.isOp("=")?this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)"):this.fail(`expected ':' at the end of the '${t}' line`)}parseBlock(t,n){if(this.expectColon(t),this.tok.type==="NEWLINE"){if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after '${t}' on line ${n} (add 4 spaces at the start of the next line)`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}r.push(...this.parseStatement())}return this.tok.type==="DEDENT"&&this.i++,r}return this.parseSimpleLine()}parseIf(){const t=this.next(),n=t.line;if(this.isOp(":"))throw this.fail(`the '${t.value}' needs a condition before the ':' (like: ${t.value} x > 0:)`);const r=this.parseNamed(),s=this.parseBlock(t.value,n);let i=[];if(this.isKw("elif"))i=[this.parseIf()];else if(this.isKw("else")){const o=this.next().line;if(!this.isOp(":"))throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");i=this.parseBlock("else",o)}return{k:"If",test:r,body:s,orelse:i,line:n}}parseLoopBody(t,n){this.loops++;try{return this.parseBlock(t,n)}finally{this.loops--}}parseLoopElse(){if(!this.isKw("else"))return[];const t=this.next().line;return this.parseBlock("else",t)}parseWhile(){const t=this.next().line;if(this.isOp(":"))throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");const n=this.parseNamed(),r=this.parseLoopBody("while",t);return{k:"While",test:n,body:r,orelse:this.parseLoopElse(),line:t}}parseFor(t){const n=this.next().line,r=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");const s=this.parseStarList(!1),i=this.parseLoopBody("for",n);return{k:"For",target:r,iter:s,body:i,orelse:this.parseLoopElse(),isAsync:t,line:n}}parseTargetList(){const t=[this.parseTargetItem()];let n=!1;for(;this.isOp(",")&&(n=!0,this.i++,!(this.isKw("in")||this.isOp("=")));)t.push(this.parseTargetItem());if(!n){if(t[0].k==="Starred")throw c("SyntaxError","a starred target must be in a list or tuple",t[0].line);return t[0]}const r={k:"Tuple",items:t,line:t[0].line};return this.checkTarget(r),r}parseTargetItem(){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseTargetItem(),line:n}}if(this.isOp("(")||this.isOp("[")){const n=this.tok.value,r=n==="("?")":"]",s=this.next().line,i=[];let o=!1;for(;!this.isOp(r)&&(i.push(this.parseTargetItem()),!!this.eatOp(","));)o=!0;if(this.expectOp(r),n==="("&&!o&&i.length===1)return i[0];const a={k:n==="("?"Tuple":"List",items:i,line:s};return this.checkTarget(a),a}const t=this.parseAtomExpr();return this.checkTarget(t),t}parseParams(t,n){const r={args:[],posonly:0,vararg:null,kwonly:[],kwarg:null},s=new Set,i=u=>{if(s.has(u))throw this.fail(`duplicate parameter '${u}' in the function definition`);s.add(u)},o=u=>{n&&this.eatOp(":")&&(this.isOp("*")&&this.i++,(r.ann||(r.ann=[])).push({name:u,e:this.parseTest()}))};let a=!1,l=!1;for(;!this.isOp(t);){if(r.kwarg)throw this.fail("nothing can come after **kwargs");if(this.eatOp("/")){if(a||r.posonly||!r.args.length)throw this.fail("'/' must come after at least one parameter and before '*'");r.posonly=r.args.length}else if(this.eatOp("**"))r.kwarg=this.expectName("a parameter name"),i(r.kwarg),o(r.kwarg);else if(this.eatOp("*")){if(a)throw this.fail("'*' can appear only once among the parameters");a=!0,this.tok.type==="NAME"&&(r.vararg=this.next().value,i(r.vararg),o(r.vararg))}else{const u=this.expectName("a parameter name");i(u),o(u);let f=null;if(this.eatOp("=")&&(f=this.parseTest()),a)r.kwonly.push({name:u,def:f});else{if(f)l=!0;else if(l)throw this.fail("a parameter without a default value cannot follow one with a default value");r.args.push({name:u,def:f})}}if(!this.eatOp(","))break}if(a&&!r.vararg&&!r.kwonly.length)throw this.fail("a bare '*' must be followed by keyword-only parameters");return r}parseDef(t,n){const r=this.next().line,s=this.expectName("a function name"),i=this.isOp("[")?this.parseTypeParams():null;this.expectOp("(","expected '(' after the function name");const o=this.parseParams(")",!0);this.expectOp(")","expected ')' to close the parameter list"),this.eatOp("->")&&(o.ann||(o.ann=[])).push({name:"return",e:this.parseTest()});const a=this.loops,l={kind:"def",gen:!1,async:n};this.loops=0,this.fns.push(l);let u;try{u=this.parseBlock("def",r)}finally{this.loops=a,this.fns.pop()}const f={k:"Def",name:s,params:o,body:u,decorators:t,isGen:l.gen,isAsync:n,line:r,doc:_l(u),tparams:i};return(l.gen||n)&&Tn(u),f}parseClass(t){const n=this.next().line,r=this.expectName("a class name"),s=this.isOp("[")?this.parseTypeParams():null;let i=[],o=[];if(this.eatOp("(")){const u=this.parseCallArgs(n);i=u.args,o=u.kwargs}const a=this.loops;this.loops=0,this.fns.push({kind:"class"});let l;try{l=this.parseBlock("class",n)}finally{this.loops=a,this.fns.pop()}return{k:"Class",name:r,bases:i,keywords:o,body:l,decorators:t,line:n,doc:_l(l),tparams:s}}parseDecorated(){const t=[];for(;this.isOp("@");){if(this.i++,t.push(this.parseNamed()),this.tok.type!=="NEWLINE")throw this.fail("expected a new line after the decorator");for(;this.tok.type==="NEWLINE";)this.i++}if(this.isKw("def"))return this.parseDef(t,!1);if(this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="def")return this.i++,this.parseDef(t,!0);if(this.isKw("class"))return this.parseClass(t);throw this.fail("a decorator (@...) must be followed by 'def' or 'class'")}parseTry(){const t=this.next().line,n=this.parseBlock("try",t),r=[];let s=[],i=[],o=!1;for(;this.isKw("except");){const a=this.next().line,l=this.eatOp("*");let u=null,f=null;if(this.isOp(":"))o=!0;else{if(o)throw this.fail("a plain 'except:' must be the last one");if(u=this.parseTest(),this.isOp(",")){const _=[u];for(;this.eatOp(",");)_.push(this.parseTest());u={k:"Tuple",items:_,line:a}}this.eatKw("as")&&(f=this.expectName())}r.push({type:u,name:f,body:this.parseBlock("except",a),line:a,star:l})}if(this.isKw("else")){if(!r.length)throw this.fail("an 'else' after 'try' needs an 'except' before it");const a=this.next().line;s=this.parseBlock("else",a)}if(this.isKw("finally")){const a=this.next().line;i=this.parseBlock("finally",a)}if(!r.length&&!i.length)throw this.fail("expected 'except' or 'finally' after the 'try' block");return{k:"Try",body:n,handlers:r,orelse:s,finalbody:i,line:t}}parseWithItem(){const t=this.parseTest(),n=this.eatKw("as")?this.parseTargetItem():null;return{ctx:t,target:n}}parseWith(t){const n=this.next().line;let r=null;if(this.isOp("(")){const s=this.i;try{for(this.i++,r=[];!this.isOp(")")&&(r.push(this.parseWithItem()),!!this.eatOp(",")););if(this.expectOp(")"),!this.isOp(":")||!r.length)throw 0}catch{this.i=s,r=null}}if(!r)for(r=[this.parseWithItem()];this.eatOp(",");)r.push(this.parseWithItem());return{k:"With",items:r,body:this.parseBlock("with",n),isAsync:t,line:n}}parseMatch(){const t=this.next().line,n=this.parseStarList(!0);if(this.expectColon("match"),this.tok.type!=="NEWLINE")throw this.unexpected();if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after 'match' on line ${t}`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}if(!this.isName("case"))throw this.fail("expected 'case' inside the 'match' block");const s=this.next().line,i=this.parsePatterns(),o=this.eatKw("if")?this.parseNamed():null;r.push({pattern:i,guard:o,body:this.parseBlock("case",s),line:s})}if(this.tok.type==="DEDENT"&&this.i++,!r.length)throw this.fail("a 'match' needs at least one 'case'");return{k:"Match",subject:n,cases:r,line:t}}parsePatterns(){const t=this.parseStarPattern();if(!this.isOp(",")){if(t.p==="star")throw this.fail("a star pattern must be inside a sequence pattern");return t}const n=[t];for(;this.eatOp(",")&&!(this.isOp(":")||this.isKw("if"));)n.push(this.parseStarPattern());return{p:"seq",items:n}}parseStarPattern(){if(this.eatOp("*")){const t=this.expectName();return{p:"star",name:t==="_"?null:t}}return this.parsePattern()}parsePattern(){let t=this.parseOrPattern();if(this.eatKw("as")){const n=this.expectName();t={p:"as",pat:t,name:n}}return t}parseOrPattern(){const t=[this.parseClosedPattern()];for(;this.eatOp("|");)t.push(this.parseClosedPattern());return t.length===1?t[0]:{p:"or",alts:t}}parseLiteralPattern(){const t=this.tok,n=t.line;let r;if(this.isOp("-")){this.i++;const s=this.tok;if(s.type==="NUM")this.i++,r={k:"Num",v:-s.value,line:n};else if(s.type==="IMAG")this.i++,r={k:"Imag",v:-s.value,line:n};else throw this.fail("expected a number after - in the pattern")}else t.type==="NUM"?(this.i++,r={k:"Num",v:t.value,line:n}):t.type==="IMAG"&&(this.i++,r={k:"Imag",v:t.value,line:n});if((this.isOp("+")||this.isOp("-"))&&this.peek().type==="IMAG"){const s=this.next().value,i=this.next();r={k:"BinOp",op:s,l:r,r:{k:"Imag",v:i.value,line:n},line:n}}return r}parseClosedPattern(){const t=this.tok,n=t.line;if(t.type==="NUM"||t.type==="IMAG"||this.isOp("-"))return{p:"lit",e:this.parseLiteralPattern()};if(t.type==="STR"||t.type==="BYTES")return{p:"lit",e:this.parseAtom()};if(t.type==="FSTR")throw this.fail("an f-string can't be used as a pattern");if(t.type==="KW"&&(t.value==="None"||t.value==="True"||t.value==="False"))return this.i++,{p:"single",v:t.value==="None"?null:t.value==="True"};if(t.type==="NAME"){this.i++;let r={k:"Name",id:t.value,line:n},s=!1;for(;this.eatOp(".");)s=!0,r={k:"Attr",obj:r,name:this.expectName(),line:n};if(this.isOp("(")){this.i++;const i=[],o=[];for(;!this.isOp(")");){if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const a=this.next().value;this.i++,o.push({name:a,pat:this.parsePattern()})}else{if(o.length)throw this.fail("positional patterns must come before keyword patterns");i.push(this.parsePattern())}if(!this.eatOp(","))break}return this.expectOp(")"),{p:"class",cls:r,args:i,kwargs:o}}return s?{p:"value",e:r}:t.value==="_"?{p:"wild"}:{p:"capture",name:t.value}}if(this.isOp("(")||this.isOp("[")){const r=this.next().value,s=r==="("?")":"]",i=[];let o=!1;for(;!this.isOp(s)&&(i.push(this.parseStarPattern()),!!this.eatOp(","));)o=!0;if(this.expectOp(s),r==="("&&i.length===1&&!o){if(i[0].p==="star")throw this.fail("a star pattern must be inside a sequence");return i[0]}return{p:"seq",items:i}}if(this.isOp("{")){this.i++;const r=[],s=[];let i=null;for(;!this.isOp("}");){if(this.eatOp("**")){i=this.expectName(),this.eatOp(",");break}let o;const a=this.tok;if(a.type==="NUM"||a.type==="IMAG"||this.isOp("-"))o=this.parseLiteralPattern();else if(a.type==="STR"||a.type==="BYTES")o=this.parseAtom();else if(a.type==="KW"&&(a.value==="None"||a.value==="True"||a.value==="False"))this.i++,o={k:"Const",v:a.value==="None"?null:a.value==="True",line:a.line};else if(a.type==="NAME"){if(this.i++,o={k:"Name",id:a.value,line:a.line},!this.isOp("."))throw this.fail("a mapping pattern key must be a literal or a dotted name like Color.RED");for(;this.eatOp(".");)o={k:"Attr",obj:o,name:this.expectName(),line:a.line}}else throw this.fail("a mapping pattern key must be a literal or a dotted name");if(this.expectOp(":"),r.push(o),s.push(this.parsePattern()),!this.eatOp(","))break}return this.expectOp("}"),{p:"map",keys:r,pats:s,rest:i}}throw this.fail(`invalid pattern near ${this.describe(t)}`)}atExprEnd(){const t=this.tok;return t.type==="NEWLINE"||t.type==="EOF"||t.type==="OP"&&(")]}=;:".includes(t.value)||ol.has(t.value))}parseStarList(t){const n=this.tok.line,r=this.parseStarItem(t);if(!this.isOp(","))return r;const s=[r];for(;this.eatOp(",")&&!(this.atExprEnd()||this.isKw("in"));)s.push(this.parseStarItem(t));return{k:"Tuple",items:s,line:n}}parseTestList(){return this.parseStarList(!1)}parseStarItem(t){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseBin(0),line:n}}return t?this.parseNamed():this.parseTest()}parseNamed(){const t=this.tok;if(t.type==="NAME"&&this.peek().type==="OP"&&this.peek().value===":=")return this.i+=2,{k:"NamedExpr",target:{k:"Name",id:t.value,line:t.line},value:this.parseTest(),line:t.line};const n=this.parseTest();if(this.isOp(":="))throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");return n}parseYield(){const t=this.next(),n=this.curFunc();if(!n||this.fns[this.fns.length-1].kind==="class")throw this.fail("'yield' can only be used inside a function (def)",t);if(n.kind==="lambda")throw this.fail("'yield' inside a lambda is not supported in this game",t);if(n.gen=!0,this.eatKw("from")){if(n.async)throw this.fail("'yield from' can't be used inside an 'async def' function",t);return{k:"YieldFrom",e:this.parseTest(),line:t.line}}return this.atExprEnd()||this.isOp(")")?{k:"Yield",e:null,line:t.line}:{k:"Yield",e:this.parseStarList(!1),line:t.line}}parseTest(){if(this.isKw("lambda"))return this.parseLambda();const t=this.tok.line,n=this.parseOr();if(this.isKw("if")){this.i++;const r=this.parseOr();if(!this.eatKw("else"))throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");return{k:"IfExp",test:r,body:n,orelse:this.parseTest(),line:t}}return n}parseLambda(){const t=this.next().line,n=this.parseParams(":",!1);this.expectOp(":"),this.fns.push({kind:"lambda"});let r;try{r=this.parseTest()}finally{this.fns.pop()}return{k:"Lambda",params:n,body:r,line:t}}parseOr(){let t=this.parseAnd();for(;this.isKw("or");){const n=this.next().line;t=this.span({k:"BoolOp",op:"or",l:t,r:this.parseAnd(),line:n},t.p)}return t}parseAnd(){let t=this.parseNot();for(;this.isKw("and");){const n=this.next().line;t=this.span({k:"BoolOp",op:"and",l:t,r:this.parseNot(),line:n},t.p)}return t}parseNot(){if(this.isKw("not")){const t=this.next().line;return{k:"Unary",op:"not",e:this.parseNot(),line:t}}return this.parseComparison()}parseComparison(){const t=this.tok.line,n=this.parseBin(0),r=[],s=[];for(;;){const i=this.tok;let o=null;if(i.type==="OP"&&Ku.has(i.value))o=i.value,this.i++;else{if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value==="<")throw this.fail("'=<' is not an operator — write '<=' instead");if(i.type==="KW"&&i.value==="in")o="in",this.i++;else if(i.type==="KW"&&i.value==="not"&&this.peek().type==="KW"&&this.peek().value==="in")o="not in",this.i+=2;else if(i.type==="KW"&&i.value==="is")this.i++,o=this.eatKw("not")?"is not":"is";else break}r.push(o),s.push(this.parseBin(0))}return r.length?{k:"Compare",first:n,ops:r,rest:s,line:t}:n}parseBin(t){const n=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]];if(t===n.length)return this.parseFactor();let r=this.parseBin(t+1);for(;;){const s=this.tok;if(s.type!=="OP"||!n[t].includes(s.value))return r;this.i++,r=this.span({k:"BinOp",op:s.value,l:r,r:this.parseBin(t+1),line:s.line},r.p)}}parseFactor(){if(this.isOp("-")||this.isOp("+")||this.isOp("~")){const t=this.next(),n=this.parseFactor();return t.value==="-"&&n.k==="Num"?{k:"Num",v:-n.v,line:t.line}:{k:"Unary",op:t.value,e:n,line:t.line}}return this.parsePower()}parsePower(){let t;if(this.isKw("await")){const n=this.next(),r=this.curFunc();if(!r||!r.async)throw this.fail("'await' can only be used inside an 'async def' function",n);r.gen=!0,t=this.span({k:"Await",e:this.parseAtomExpr(),line:n.line},n.p)}else t=this.parseAtomExpr();if(this.isOp("**")){const n=this.next();return{k:"BinOp",op:"**",l:t,r:this.parseFactor(),line:n.line}}return t}parseAtomExpr(){let t=this.parseAtom();for(;;){const n=this.tok;if(n.type!=="OP")break;if(n.value==="("){this.i++;const r=this.parseCallArgs(n.line);t=this.span({k:"Call",fn:t,args:r.args,kwargs:r.kwargs,line:n.line},t.p)}else if(n.value==="[")this.i++,t={k:"Index",obj:t,idx:this.parseSubscript(),line:n.line},this.expectOp("]","expected ']'"),this.span(t,t.obj.p);else if(n.value===".")this.i++,t={k:"Attr",obj:t,name:this.expectName("a name after the dot"),line:n.line},this.span(t,t.obj.p);else break}return t}parseCallArgs(t){const n=[],r=[];let s=!1;for(;!this.isOp(")");){if(this.eatOp("*")){if(s)throw this.fail("*iterable must come before **mapping in a call");n.push({star:!0,e:this.parseTest()})}else if(this.eatOp("**"))s=!0,r.push({name:null,e:this.parseTest()});else if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const i=this.next().value;if(this.i++,r.some(o=>o.name===i))throw this.fail(`keyword argument repeated: ${i}`);r.push({name:i,e:this.parseTest()})}else{if(r.length)throw this.fail(s?"a positional argument cannot come after **kwargs":"a positional argument cannot come after a keyword argument");let i=this.parseNamed();if(this.isCompFor()&&(i=this.span(this.parseComprehension(i,"gen"),i.p),n.length||this.isOp(",")&&this.peek().type==="OP"&&this.peek().value!==")"))throw this.fail("a generator expression must be in its own brackets when the call has more arguments");n.push({e:i})}if(!this.eatOp(","))break}if(!this.isOp(")"))throw this.isOp("=")?this.fail("invalid syntax — use '==' to compare inside brackets"):this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");return this.i++,{args:n,kwargs:r}}parseSlicePart(){const t=this.tok.line;let n=null,r=null,s=null;return!this.isOp(":")&&(n=this.isOp("*")?this.parseStarItem(!0):this.parseNamed(),!this.isOp(":"))?n:(this.i++,!this.isOp("]")&&!this.isOp(":")&&!this.isOp(",")&&(r=this.parseTest()),this.eatOp(":")&&!this.isOp("]")&&!this.isOp(",")&&(s=this.parseTest()),{k:"Slice",lo:n,hi:r,step:s,line:t})}parseSubscript(){const t=this.tok.line,n=this.parseSlicePart();if(!this.isOp(","))return n;const r=[n];for(;this.eatOp(",")&&!this.isOp("]");)r.push(this.parseSlicePart());return{k:"Tuple",items:r,line:t}}parseComprehension(t,n,r){const s=[];for(;this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for";){const o=this.eatKw("async");this.i++;const a=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in'");const l=this.parseOr(),u=[];for(;this.isKw("if");)this.i++,u.push(this.parseOrNoCond());s.push({target:a,iter:l,ifs:u,isAsync:o})}const i={k:"Comp",kind:n,elt:t,gens:s,line:t.line};return r&&(i.value=r),i}parseOrNoCond(){return this.isKw("lambda")?this.parseLambda():this.parseOr()}parseStrings(){const t=this.tok.line,n=[];let r=!1,s=null,i=0;for(;this.tok.type==="STR"||this.tok.type==="FSTR"||this.tok.type==="BYTES";){const a=this.next();if(a.type==="BYTES"){s=(s||[]).concat(a.value);continue}i++,a.type==="STR"?n.push(a.value):(r=!0,n.push(...fl(a.value.text,a.value.raw,a.line,a.value.at)))}if(s&&i)throw c("SyntaxError","cannot mix bytes and nonbytes literals",t);if(s)return{k:"Bytes",v:s,line:t};if(!r)return{k:"Str",v:n.join(""),line:t};const o=[];for(const a of n)typeof a=="string"&&typeof o[o.length-1]=="string"?o[o.length-1]+=a:o.push(a);return{k:"FStr",parts:o.filter(a=>a!==""),line:t}}parseAtom(){const t=this.tok,n=t.line;switch(t.type){case"NUM":return this.i++,{k:"Num",v:t.value,line:n};case"IMAG":return this.i++,{k:"Imag",v:t.value,line:n};case"NAME":return this.i++,{k:"Name",id:t.value,line:n};case"STR":case"FSTR":case"BYTES":return this.parseStrings();case"KW":if(t.value==="True"||t.value==="False"||t.value==="None")return this.i++,{k:"Const",v:t.value==="None"?null:t.value==="True",line:n};if(t.value==="lambda")return this.parseLambda();throw t.value==="yield"?this.fail("a 'yield' inside an expression needs brackets around it: (yield x)"):t.value==="else"||t.value==="elif"?this.fail(`'${t.value}' must start its own line`):this.fail(`'${t.value}' can't be used here`);case"OP":if(t.value==="...")return this.i++,{k:"Const",v:Zr,line:n};if(t.value==="("){if(this.i++,this.eatOp(")"))return{k:"Tuple",items:[],line:n};if(this.isKw("yield")){const i=this.parseYield();return this.expectOp(")"),i}const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a generator expression");const i=this.parseComprehension(r,"gen");return this.expectOp(")"),i}if(this.eatOp(")")){if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return r.k==="NamedExpr"?r:this.span(Object.assign({},r,{paren:!0}),t.p)}const s=[r];for(;this.eatOp(",")&&!this.isOp(")");)s.push(this.parseStarItem(!0));if(t.added&&!this.isOp(")"))throw this.unexpected();return this.expectOp(")","expected ')' — did you forget a comma or a closing bracket?"),{k:"Tuple",items:s,line:n}}if(t.value==="["){if(this.i++,this.eatOp("]"))return{k:"List",items:[],line:n};const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a list comprehension");const i=this.parseComprehension(r,"list");return this.expectOp("]"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("]");)s.push(this.parseStarItem(!0));return this.expectOp("]","expected ']' — did you forget a comma between list items?"),{k:"List",items:s,line:n}}if(t.value==="{"){if(this.i++,this.eatOp("}"))return{k:"Dict",keys:[],vals:[],line:n};if(this.isOp("**"))return this.parseDictRest(n,[],[]);const r=this.parseStarItem(!0);if(r.k!=="Starred"&&this.eatOp(":")){const i=this.parseTest();if(this.isCompFor()){const o=this.parseComprehension(r,"dict",i);return this.expectOp("}"),o}return this.parseDictRest(n,[r],[i])}if(this.isCompFor()){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a set comprehension");const i=this.parseComprehension(r,"set");return this.expectOp("}"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("}");)s.push(this.parseStarItem(!0));return this.expectOp("}","expected '}' — did you forget a comma, or a ':' between a key and its value?"),{k:"Set",items:s,line:n}}if(t.value==="=")throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");if(t.value==="*")throw this.fail("a '*' can't be used here");break;case"NEWLINE":case"EOF":throw this.fail("invalid syntax — the line ended, but something is missing at the end");case"INDENT":throw c("IndentationError","unexpected indent",n)}throw this.unexpected()}parseDictRest(t,n,r){if(n.length&&!this.eatOp(","))return this.expectOp("}","expected '}' or a comma"),{k:"Dict",keys:n,vals:r,line:t};for(;!this.isOp("}");){if(this.eatOp("**"))n.push(null),r.push(this.parseBin(0));else{const s=this.parseTest();if(!this.isOp(":"))throw this.fail("expected ':' between the key and its value");if(this.i++,n.push(s),r.push(this.parseTest()),this.isKw("for"))throw this.fail("a dict comprehension must have just one key: value before the for")}if(!this.eatOp(","))break}return this.expectOp("}","expected '}' — did you forget a comma between the pairs?"),{k:"Dict",keys:n,vals:r,line:t}}}for(const e of["parseStarList","parseStarItem","parseNamed","parseYield","parseTest","parseLambda","parseOr","parseAnd","parseNot","parseComparison","parseBin","parseFactor","parsePower","parseAtomExpr","parseSlicePart","parseSubscript","parseStrings","parseAtom"]){const t=kr.prototype[e];kr.prototype[e]=function(n,r){const s=this.i,i=t.call(this,n,r);return i&&i.p===void 0&&this.i>s&&(i.p=this.toks[s].p,i.q=this.toks[this.i-1].q),i}}function _l(e){const t=e[0];return t&&t.k==="Expr"&&t.e.k==="Str"?t.e.v:null}const Yn=0,go=1,Nr=2,ri=3,Yu=4;class Xn{constructor(t,n){this.kind=t,this.parent=n,this.bound=new Set,this.globals=new Set,this.nonlocals=new Set,this.names=[],this.locals=null}}const Ht=(e,t)=>({k:"Name",id:e,line:t});function yo(e,t){const n=new Xn(t?"dyn":"module",null),r=[n];kt(n,e,r);for(const s of r)s.locals=new Set([...s.bound].filter(i=>!s.globals.has(i)&&!s.nonlocals.has(i)));for(const s of r)for(const i of s.names)Zu(s,i);return e}function At(e,t){e.bound.add(t.id),e.names.push(t)}function kt(e,t,n){for(const r of t)Xu(e,r,n)}function Xu(e,t,n){switch(t.k){case"Expr":ce(e,t.e,n);break;case"Assign":ce(e,t.value,n);for(const r of t.targets)ln(e,r,n);break;case"AugAssign":ln(e,t.target,n),ce(e,t.value,n);break;case"AnnAssign":t.value&&ce(e,t.value,n),t.target.k==="Name"?(t.value||e.kind!=="module")&&At(e,t.target):ln(e,t.target,n);break;case"If":case"While":ce(e,t.test,n),kt(e,t.body,n),kt(e,t.orelse,n);break;case"For":ce(e,t.iter,n),ln(e,t.target,n),kt(e,t.body,n),kt(e,t.orelse,n);break;case"Return":t.value&&ce(e,t.value,n);break;case"Def":{for(const i of t.decorators)ce(e,i,n);const r=t.tparams?bo(e,t.tparams,n):e;dl(e,t.params,n,r),t.target=Ht(t.name,t.line),At(e,t.target);const s=new Xn("function",r);n.push(s),wo(t.params).forEach(i=>s.bound.add(i)),kt(s,t.body,n),t.scope=s;break}case"Class":{for(const i of t.decorators)ce(e,i,n);const r=t.tparams?bo(e,t.tparams,n):e;for(const i of t.bases)ce(r,i.e,n);for(const i of t.keywords)ce(r,i.e,n);t.target=Ht(t.name,t.line),At(e,t.target);const s=new Xn("class",r);n.push(s),kt(s,t.body,n);break}case"Global":for(const r of t.names)e.globals.add(r);break;case"Nonlocal":for(const r of t.names)e.nonlocals.add(r);break;case"Import":for(const r of t.names)r.target=Ht(r.as||r.name.split(".")[0],t.line),At(e,r.target);break;case"ImportFrom":for(const r of t.names){if(r.name==="*"){if(e.kind!=="module"&&e.kind!=="dyn")throw c("SyntaxError","'import *' is only allowed at the top level of a program",t.line);continue}r.target=Ht(r.as||r.name,t.line),At(e,r.target)}break;case"Try":kt(e,t.body,n);for(const r of t.handlers)r.type&&ce(e,r.type,n),r.name&&(r.target=Ht(r.name,r.line),At(e,r.target)),kt(e,r.body,n);kt(e,t.orelse,n),kt(e,t.finalbody,n);break;case"Raise":t.exc&&ce(e,t.exc,n),t.cause&&ce(e,t.cause,n);break;case"Del":for(const r of t.targets)ln(e,r,n);break;case"Assert":ce(e,t.test,n),t.msg&&ce(e,t.msg,n);break;case"With":for(const r of t.items)ce(e,r.ctx,n),r.target&&ln(e,r.target,n);kt(e,t.body,n);break;case"Match":ce(e,t.subject,n);for(const r of t.cases)Zn(e,r.pattern,n),r.guard&&ce(e,r.guard,n),kt(e,r.body,n);break;case"TypeAlias":{t.target=Ht(t.name,t.line),At(e,t.target);const r=new Xn("function",t.tparams?bo(e,t.tparams,n):e);n.push(r),ce(r,t.value,n);break}}}function wo(e){const t=e.args.map(n=>n.name);e.vararg&&t.push(e.vararg);for(const n of e.kwonly)t.push(n.name);return e.kwarg&&t.push(e.kwarg),t}function bo(e,t,n){const r=new Xn("function",e);n.push(r);for(const s of t)r.bound.add(s.name),s.bound&&ce(r,s.bound,n),s.dflt&&ce(r,s.dflt,n);return r}function dl(e,t,n,r){for(const s of t.args)s.def&&ce(e,s.def,n);for(const s of t.kwonly)s.def&&ce(e,s.def,n);if(t.ann)for(const s of t.ann)ce(r||e,s.e,n);t.simple=!t.vararg&&!t.kwarg&&!t.kwonly.length}function ln(e,t,n){switch(t.k){case"Name":At(e,t);break;case"Tuple":case"List":for(const r of t.items)ln(e,r,n);break;case"Starred":ln(e,t.e,n);break;case"Attr":ce(e,t.obj,n);break;case"Index":ce(e,t.obj,n),ce(e,t.idx,n);break;default:ce(e,t,n)}}function Zn(e,t,n){switch(t.p){case"capture":t.target=Ht(t.name,0),At(e,t.target);break;case"star":t.name&&(t.target=Ht(t.name,0),At(e,t.target));break;case"as":Zn(e,t.pat,n),t.target=Ht(t.name,0),At(e,t.target);break;case"or":for(const r of t.alts)Zn(e,r,n);break;case"seq":for(const r of t.items)Zn(e,r,n);break;case"map":for(const r of t.keys)ce(e,r,n);for(const r of t.pats)Zn(e,r,n);t.rest&&(t.target=Ht(t.rest,0),At(e,t.target));break;case"class":ce(e,t.cls,n);for(const r of t.args)Zn(e,r,n);for(const r of t.kwargs)Zn(e,r.pat,n);break;case"lit":case"value":ce(e,t.e,n);break}}function ce(e,t,n){if(!(t===null||typeof t!="object")){if(Array.isArray(t)){for(const r of t)ce(e,r,n);return}switch(t.k){case"Name":e.names.push(t);return;case"Num":case"Str":case"Const":case"Bytes":case"Imag":return;case"NamedExpr":{ce(e,t.value,n);let r=e;for(;r.kind==="comp";)r=r.parent;if(r.kind==="class")throw c("SyntaxError","assignment expression within a comprehension cannot be used in a class body",t.line);r.bound.add(t.target.id),e.names.push(t.target);return}case"Lambda":{dl(e,t.params,n);const r=new Xn("function",e);n.push(r),wo(t.params).forEach(s=>r.bound.add(s)),ce(r,t.body,n),t.lbody=[{k:"Return",value:t.body,line:t.line}],t.scope=r;return}case"Comp":{ce(e,t.gens[0].iter,n);const r=new Xn("comp",e);n.push(r),t.gens.forEach((s,i)=>{i&&ce(r,s.iter,n),ln(r,s.target,n);for(const o of s.ifs)ce(r,o,n)}),ce(r,t.elt,n),t.value&&ce(r,t.value,n);return}case"List":case"Tuple":case"Set":t.st=t.items.some(r=>r.k==="Starred");break;case"Call":t.simple=!t.args.some(r=>r.star)&&!t.kwargs.some(r=>r.name===null);break}for(const r in t){if(r==="line"||r==="k"||r==="y")continue;const s=t[r];s!==null&&typeof s=="object"&&ce(e,s,n)}}}function xo(e,t,n){for(;e;e=e.parent)if(e.kind!=="class"){if(e.kind==="module"||e.kind==="dyn"||e.globals.has(t))return-1;if(e.locals.has(t))return n;n++}return-1}function Zu(e,t){const n=t.id;if(e.kind==="module"){t.sc=Yn;return}if(e.kind==="dyn"){t.sc=Yu;return}if(e.globals.has(n)){t.sc=Yn;return}if(e.kind==="class"){t.sc=ri,t.up=e.nonlocals.has(n)||!e.locals.has(n)?xo(e.parent,n,1):-1;return}if(e.nonlocals.has(n)){const s=xo(e.parent,n,1);if(s<0)throw c("SyntaxError",`no binding for nonlocal '${n}' found`,t.line);t.sc=Nr,t.up=s;return}if(e.locals.has(n)){t.sc=go;return}const r=xo(e.parent,n,1);r>=0?(t.sc=Nr,t.up=r):t.sc=Yn}const Sn=1,Ju=2,Je=3,P=new Q,qt=(e,t,n,r)=>({vars:e,parent:t,isClass:n,ret:null,f:r});function An(e){if(g.outLen+=e.length,g.outLen>2e5)throw new Gi;g.out.push(e)}const Jn=2,Qu=1;function ec(e,t,n){if(Math.abs(e.length-t.length)*Jn>n)return n+1;let r=Array.from({length:t.length+1},(s,i)=>i*Jn);for(let s=1;s<=e.length;s++){const i=[s*Jn],o=e[s-1];for(let a=1;a<=t.length;a++){const l=t[a-1],u=o===l?0:o.toLowerCase()===l.toLowerCase()?Qu:Jn;i.push(Math.min(r[a-1]+u,r[a]+Jn,i[a-1]+Jn))}r=i}return r[t.length]}function Eo(e,t){let n=null,r=1/0;if(e.length<=40)for(const s of t){if(s===e)continue;const i=Math.min(Math.floor((s.length+e.length+3)*Jn/6),r-1),o=ec(e,s,i);o<=i&&(n=s,r=o)}return n}function Yt(e,t,n){const r=Eo(t,n);return c("TypeError",`${e}() got an unexpected keyword argument '${t}'${r===null?"":`. Did you mean '${r}'?`}`)}const ko=e=>e===null?"":`. Did you mean: '${e}'?`;function tc(e,t){let n=t,r=nc[e]||null;for(;n.parent&&!n.f&&!n.isClass;)n=n.parent;if(r===null&&n.vars.self!==void 0&&$r(n.vars.self,e)&&(r="self."+e),r===null){const s=[];for(let i=t;i;i=i.parent)s.push(...Object.keys(i.vars));r=Eo(e,s.concat(Object.keys(g.globals),Object.keys(Be)))}return e!=="sys"&&Lr[e]===void 0&&Ge[e]===void 0?ko(r):r===null?`. Did you forget to import '${e}'?`:`${ko(r)} Or did you forget to import '${e}'?`}function pl(e,t,n){const r=Be.dir.fn([e]),s=t[0]==="_"||n&&n.vars.self===e;return ko(Eo(t,s?r:r.filter(i=>i[0]!=="_")))}function ml(e){const t=e.hint||e.exc&&e.exc.hint;try{return t?t():""}catch{return""}}const nc={true:"True",false:"False",none:"None",null:"None",TRUE:"True",FALSE:"False",NONE:"None",Print:"print",PRINT:"print",Input:"input",INPUT:"input",Int:"int",INT:"int",elseif:"elif",elsif:"elif"};function No(e,t,n){const r=c("NameError",`name '${e}' is not defined`,n);return r.about={name:e},r.hint=()=>tc(e,t),r}const us=(e,t)=>{let n=e;for(;t>0;t--)n=n.parent;return n};function Qn(e,t){const n=e.id;let r;switch(e.sc){case go:if(r=t.vars[n],r!==void 0)return r;throw c("UnboundLocalError",`cannot access local variable '${n}' where it is not associated with a value`,e.line);case Yn:return r=g.globals[n],r!==void 0||(r=Be[n],r!==void 0)?r:gl(n,t,e.line);case Nr:if(r=us(t,e.up).vars[n],r!==void 0)return r;throw c("NameError",`cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,e.line);case ri:if(r=t.map?rc(t.map,n):t.vars[n],r!==void 0||e.up>0&&(r=us(t,e.up).vars[n],r!==void 0))return r;break;default:if(r=t.vars[n],r!==void 0)return r}return r=g.globals[n],r!==void 0||(r=Be[n],r!==void 0)?r:gl(n,t,e.line)}function hl(e){for(;e;e=e.parent)if(e.f&&e.f.ce!==null)return e.f.ce;return null}function gl(e,t,n){if(e==="__class__"){const r=hl(t);if(r!==null&&r.cls)return r.cls}throw No(e,t,n)}function rc(e,t){if(!e.cls)return ct(e,t);try{return we(e,t)}catch(n){if(n instanceof ue&&Ze(n,p.KeyError))return;throw n}}function ot(e,t,n){switch(e.sc){case Yn:g.globals[e.id]=t;return;case Nr:us(n,e.up).vars[e.id]=t;return;case ri:n.map&&(_t(n.map,e.id,t),t=Mf(n.map,e.id)),n.vars[e.id]=t;return;default:n.vars[e.id]=t}}function sc(e,t){if(e.sc===ri&&t.map){if(ct(t.map,e.id)===void 0)throw No(e.id,t,e.line);Pt(t.map,e.id),delete t.vars[e.id];return}const n=e.sc===Yn?g.globals:e.sc===Nr?us(t,e.up).vars:t.vars;if(n[e.id]===void 0)throw e.sc===go?c("UnboundLocalError",`cannot access local variable '${e.id}' where it is not associated with a value`,e.line):No(e.id,t,e.line);delete n[e.id]}const pt=(e,t)=>e?v(e,t):null;function v(e,t){let n,r,s;switch(e.k){case"Num":case"Str":case"Const":case"Val":return e.v;case"Name":return Qn(e,t);case"BinOp":return Xe(e.op,v(e.l,t),v(e.r,t));case"Call":return n=e.fn,n.k==="Attr"?(r=v(n.obj,t),r instanceof oe&&r.cls.user&&!r.cls.ga&&r.d[n.name]===void 0&&(s=Me(r.cls,n.name),s instanceof ve)?(n=On(e,t),n.unshift(r),Rt(s,n,$n(e,t))):ac(e,r,t)):(r=v(n,t),r instanceof ve?Rt(r,On(e,t),$n(e,t)):r instanceof ke&&!yn?(n=On(e,t),s=$n(e,t),s!==null&&So(r,s),r.fn(n,s)):L(r,On(e,t),$n(e,t)));case"Compare":for(n=v(e.first,t),s=0;s<e.ops.length;s++){if(r=v(e.rest[s],t),!Gn(e.ops[s],n,r))return!1;n=r}return!0;case"Attr":return et(v(e.obj,t),e.name);case"Index":return n=v(e.obj,t),r=e.idx,r.k==="Slice"?Zt(n,pt(r.lo,t),pt(r.hi,t),pt(r.step,t)):we(n,v(r,t));case"BoolOp":return n=v(e.l,t),e.op==="and"?V(n)?v(e.r,t):n:V(n)?n:v(e.r,t);case"Unary":return wn(e.op,v(e.e,t));case"IfExp":return V(v(e.test,t))?v(e.body,t):v(e.orelse,t);case"NamedExpr":return n=v(e.value,t),ot(e.target,n,t),n}return ic(e,t)}function ic(e,t){switch(e.k){case"List":return e.st?Io(e.items,t):e.items.map(n=>v(n,t));case"Tuple":return new w(e.st?Io(e.items,t):e.items.map(n=>v(n,t)));case"Dict":return oc(e,t);case"Set":return rl(e.st?Io(e.items,t):e.items.map(n=>v(n,t)),e.allConst===void 0?e.allConst=e.items.every(yl):e.allConst);case"FStr":return To(e.parts,t);case"Comp":return lc(e,t);case"Lambda":return Sl(e,t,"<lambda>");case"Imag":return new q(0,e.v);case"Bytes":return new C(e.v,!1);case"Slice":return new Ie(pt(e.lo,t),pt(e.hi,t),pt(e.step,t));case"Starred":throw c("SyntaxError","can't use starred expression here",e.line);case"Yield":case"YieldFrom":throw c("SyntaxError","'yield' outside function",e.line);case"Await":throw c("SyntaxError","'await' outside async function",e.line)}throw c("SyntaxError","unsupported expression",e.line)}const yl=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Bytes"||e.k==="Imag"||e.k==="Unary"&&(e.op==="-"||e.op==="+")&&(e.e.k==="Num"||e.e.k==="Imag")||e.k==="Tuple"&&!e.st&&e.items.every(yl);function Io(e,t){const n=[];for(const r of e)if(r.k==="Starred"){const s=v(r.e,t);for(const i of In(s))n.push(i)}else n.push(v(r,t));return n}function oc(e,t){const n=new $;for(let r=0;r<e.keys.length;r++){const s=e.keys[r];if(s===null){bt(n,v(e.vals[r],t));continue}const i=v(s,t);be(n,i,v(e.vals[r],t))}return n}function bt(e,t){if(t instanceof $&&!(t.cls&&F(t.cls,"keys"))){for(const n of t.m.values())be(e,n[0],n[1]);return}if(t instanceof $||me(t)){const n=J(xe(t,"keys",[],null));for(const r of n)be(e,r,we(t,r));return}throw c("TypeError",`'${k(t)}' object is not a mapping`)}function To(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=v(r.e,t);r.conv==="r"?s=Z(s):r.conv==="s"?s=ie(s):r.conv==="a"&&(s=Ir(s)),n+=vn(s,typeof r.spec=="string"?r.spec:To(r.spec,t))}return n}const Ir=e=>typeof e=="string"?st(e,!0):Z(e).replace(/[^\x00-\x7e]/gu,t=>za(t,!0));function On(e,t){const n=e.args,r=[];if(e.simple){for(let s=0;s<n.length;s++)r.push(v(n[s].e,t));return r}for(const s of n)if(s.star)for(const i of ei(v(s.e,t)))r.push(i);else r.push(v(s.e,t));return r}function $n(e,t){const n=e.kwargs;if(!n.length)return null;const r=new Q;for(const s of n){if(s.name!==null){r[s.name]=v(s.e,t);continue}const i=v(s.e,t),o=new $;bt(o,i);for(const[a,l]of o.m.values()){if(typeof de(a)!="string")throw c("TypeError","keywords must be strings");if(r[a]!==void 0)throw c("TypeError",`got multiple values for keyword argument '${a}'`);r[a]=l}}return r}function ac(e,t,n){const r=e.fn.name;if(t instanceof oe){const i=t.cls.user?Me(t.cls,r):void 0;if(i instanceof ve&&t.d[r]===void 0&&!t.cls.ga){const o=On(e,n);return o.unshift(t),Rt(i,o,$n(e,n))}if(i instanceof ke&&i.meth&&t.d[r]===void 0&&!t.cls.ga){const o=On(e,n),a=$n(e,n);return o.unshift(t),a!==null&&So(i,a),yn?si(i.fn,o,a):i.fn(o,a)}}else if(!(t!==null&&typeof t=="object"&&t.cls)){const i=xi(t),o=i!==null?i[r]:void 0;if(o!==void 0){const a=On(e,n),l=$n(e,n);return l!==null&&o.length<3&&cs(`${k(t)}.${r}`,l),yn?si((u,f)=>o(t,u,f||P),a,l):o(t,a,l||P)}}const s=et(t,r);return L(s,On(e,n),$n(e,n))}function cs(e,t){for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)}function So(e,t){e.fn.length<2&&e.name!=="__new__"&&cs(e.of+e.name,t)}function xe(e,t,n,r){if(!(e!==null&&typeof e=="object"&&e.cls)){const s=xi(e),i=s!==null?s[t]:void 0;if(i!==void 0)return yn?si((o,a)=>i(e,o,a||P),n,r):i(e,n,r||P)}return L(et(e,t),n,r)}function si(e,t,n){const r=g.steps;try{return e(t,n)}catch(s){if(!(s instanceof ue)||s.pyType!=="TypeError"||g.steps!==r||/^unhashable type|^cannot use '|\(\) (missing|takes|got) | expected .*, got \d+$/.test(s.message))throw s;let i=n,o=0;const a=t.map(l=>l instanceof ge?(o++,l.v):l);if(n){i=new Q;for(const l in n)n[l]instanceof ge&&o++,i[l]=de(n[l])}if(!o)throw s;try{return e(a,i)}catch(l){throw l instanceof ue&&l.pyType==="TypeError"?s:l}}}function lc(e,t){const n=ee(v(e.gens[0].iter,t)),r=qt(new Q,t.isClass?t.parent:t,!1,null);if(e.kind==="gen")return new Qe(null,r,"gen",()=>Ic(e,r,n),"<genexpr>");const s=e.kind==="list"?[]:e.kind==="set"?new K(!1):new $;return wl(e,0,r,n,s),s}function wl(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.ifs;e:for(let l=r();l!==I;l=r()){Ne(),at(i.target,l,n);for(let u=0;u<a.length;u++)if(!V(v(a[u],n)))continue e;if(!o)wl(e,t+1,n,ee(v(e.gens[t+1].iter,n)),s);else if(e.kind==="list")s.push(v(e.elt,n));else if(e.kind==="set")an(s,v(e.elt,n));else{const u=v(e.elt,n);be(s,u,v(e.value,n))}}}function Ao(e,t){if(e!==null&&typeof e=="object"&&!e.cls){if(Array.isArray(e))return e;if(e instanceof w)return e.items}if(ye(e)||e===null||e===void 0)throw c("TypeError",`cannot unpack non-iterable ${k(e)} object`);if(t<0)return J(e);const n=ee(e),r=[];for(let s=n();s!==I;s=n())if(r.push(s),r.length>t)throw c("ValueError",`too many values to unpack (expected ${t})`);return r}function fc(e,t,n){let r=-1;for(let a=0;a<e.length;a++)if(e[a].k==="Starred"){r=a;break}const s=e.length;if(r<0){const a=Ao(t,s);if(a.length!==s)throw a.length>s?c("ValueError",`too many values to unpack (expected ${s}, got ${a.length})`):c("ValueError",`not enough values to unpack (expected ${s}, got ${a.length})`);for(let l=0;l<s;l++)at(e[l],a[l],n);return}const i=Ao(t,-1),o=s-r-1;if(i.length<s-1)throw c("ValueError",`not enough values to unpack (expected at least ${s-1}, got ${i.length})`);for(let a=0;a<r;a++)at(e[a],i[a],n);at(e[r].e,i.slice(r,i.length-o),n);for(let a=0;a<o;a++)at(e[r+1+a],i[i.length-o+a],n)}function at(e,t,n){switch(e.k){case"Name":ot(e,t,n);return;case"Tuple":case"List":fc(e.items,t,n);return;case"Index":{const r=v(e.obj,n),s=e.idx;s.k==="Slice"?ps(r,pt(s.lo,n),pt(s.hi,n),pt(s.step,n),t):_t(r,v(s,n),t);return}case"Attr":ui(v(e.obj,n),e.name,t);return}throw c("SyntaxError","cannot assign here",e.line)}function bl(e,t){switch(e.k){case"Name":sc(e,t);return;case"Tuple":case"List":for(const n of e.items)bl(n,t);return;case"Index":{const n=v(e.obj,t),r=e.idx;r.k==="Slice"?Pt(n,new Ie(pt(r.lo,t),pt(r.hi,t),pt(r.step,t))):Pt(n,v(r,t));return}case"Attr":Kl(v(e.obj,t),e.name);return}throw c("SyntaxError","cannot delete this",e.line)}function xl(e,t,n){switch(e){case"|":as(t,n);break;case"&":{const r=ls(t,n,!1);t.m=r.m,t.t=r.t,t.mask=r.mask,t.fill=r.fill;break}case"-":Js(t,n);break;case"^":Qs(t,n);break}return t}const uc={"+":"__iadd__","-":"__isub__","*":"__imul__","/":"__itruediv__","//":"__ifloordiv__","%":"__imod__","**":"__ipow__","@":"__imatmul__","&":"__iand__","|":"__ior__","^":"__ixor__","<<":"__ilshift__",">>":"__irshift__"};function fn(e,t,n){if(t!==null&&typeof t=="object"){if(t.cls){const r=F(t.cls,uc[e]);if(r!==void 0){const s=z(r,t,[n]);if(s!==te)return s}}if(Array.isArray(t)){if(e==="+"){const r=In(n);for(let s=0,i=r.length;s<i;s++)t.push(r[s]);return t}if(e==="*"&&ae(n)){const r=zs(t,W(n));t.length=0;for(const s of r)t.push(s);return t}}else{if(t instanceof K&&!t.frozen&&n instanceof K&&"|&-^".includes(e))return xl(e,t,n);if(t instanceof $&&e==="|")return bt(t,n),t;if(t instanceof C&&t.mut&&e==="+"){for(const r of jt(n))t.a.push(r);return t}}}try{return Xe(e,t,n)}catch(r){throw r instanceof ue&&r.a===t&&r.b===n&&r.a!==void 0?Bs(e+"=",t,n):r}}function cc(e,t){const n=e.target;if(n.k==="Name"){const r=Qn(n,t);ot(n,fn(e.op,r,v(e.value,t)),t);return}if(n.k==="Attr"){const r=v(n.obj,t),s=et(r,n.name);ui(r,n.name,fn(e.op,s,v(e.value,t)));return}if(n.k==="Index"){const r=v(n.obj,t),s=n.idx;if(s.k==="Slice"){const o=pt(s.lo,t),a=pt(s.hi,t),l=pt(s.step,t);ps(r,o,a,l,fn(e.op,Zt(r,o,a,l),v(e.value,t)));return}const i=v(s,t);_t(r,i,fn(e.op,we(r,i),v(e.value,t)));return}throw c("SyntaxError","'+=' and the like need a variable, an item or an attribute on the left",e.line)}function lt(e,t){for(let n=0;n<e.length;n++){const r=Nt(e[n],t);if(r!==0)return r}return 0}function Nt(e,t){Ne(),g.line=e.line;let n,r,s,i;switch(e.k){case"Expr":return v(e.e,t),0;case"Assign":for(n=v(e.value,t),r=e.targets,s=0;s<r.length;s++)at(r[s],n,t);return 0;case"If":for(r=V(v(e.test,t))?e.body:e.orelse,s=0;s<r.length;s++)if((i=Nt(r[s],t))!==0)return i;return 0;case"Return":return t.ret=e.value?v(e.value,t):null,Je;case"For":n=ee(v(e.iter,t)),r=e.body;for(let o=n();o!==I;o=n()){for(e.target.k==="Name"?ot(e.target,o,t):at(e.target,o,t),i=0,s=0;s<r.length&&(i=Nt(r[s],t))===0;s++);if(i===Sn)return 0;if(i===Je)return Je;Ne()}return e.orelse.length?lt(e.orelse,t):0;case"While":for(r=e.body;V(v(e.test,t));){for(i=0,s=0;s<r.length&&(i=Nt(r[s],t))===0;s++);if(i===Sn)return 0;if(i===Je)return Je;g.line=e.line}return e.orelse.length?lt(e.orelse,t):0;case"AugAssign":return cc(e,t),0;case"Break":return Sn;case"Continue":return Ju;case"Pass":case"Global":case"Nonlocal":return 0}return _c(e,t)}function _c(e,t){switch(e.k){case"AnnAssign":return e.value?at(e.target,v(e.value,t),t):e.target.k!=="Name"&&v(e.target.obj,t),t.isClass&&e.target.k==="Name"&&(t.ann||(t.ann=[])).push({name:e.target.id,node:e.ann,has:!!e.value}),0;case"Def":{const n=e.decorators.map(s=>v(s,t));let r=Sl(e,t,e.name);if(e.tparams){const s=Oa(e.tparams,r.parent,e.line);r.parent=s,r.annEnv=s,r.tparams=s.tparams}for(let s=n.length-1;s>=0;s--)r=L(n[s],[r],null);return ot(e.target,r,t),0}case"Class":return $c(e,t),0;case"Try":return pc(e,t);case"Raise":throw $o(e,t);case"Del":for(const n of e.targets)bl(n,t);return 0;case"Assert":if(!V(v(e.test,t))){if(!e.msg)throw c("AssertionError","",e.line);const n=v(e.msg,t),r=c("AssertionError",ie(n),e.line);throw r.args=[n],r}return 0;case"With":return Tl(e,0,t);case"Match":return mc(e,t);case"Import":for(const n of e.names){const r=Jt(n.name,e.line);ot(n.target,n.as?r:Jt(n.name.split(".")[0],e.line),t)}return 0;case"ImportFrom":{if(e.level)throw c("ImportError","attempted relative import with no known parent package",e.line);const n=Jt(e.mod,e.line);for(const r of e.names){if(r.name==="*"){const i=n.attrs.__all__,o=i!==void 0?J(i):Object.keys(n.attrs).filter(a=>!a.startsWith("_"));for(const a of o)g.globals[a]=n.attrs[a];continue}let s=n.attrs[r.name];if(s===void 0)try{s=Jt(e.mod+"."+r.name,e.line)}catch{const o=c("ImportError",`cannot import name '${r.name}' from '${e.mod}'`,e.line);throw o.about={name:e.mod},o.hint=()=>pl(n,r.name,null),o}ot(r.target,s,t)}return 0}case"TypeAlias":{const n=t.isClass?t.parent:t,r=e.tparams?Oa(e.tparams,n,e.line):null;return ot(e.target,td(e.name,()=>v(e.value,qt(new Q,r||n,!1,null)),r?r.tparams:new w([])),t),0}}throw c("SyntaxError","unsupported statement",e.line)}function Tr(e){return e.exc?e.exc.cls:p[e.pyType]instanceof H&&p[e.pyType].layout==="exc"?p[e.pyType]:p.Exception}function Ze(e,t){return pe(Tr(e),t)}const _s=e=>Ze(e,p.StopIteration),El=e=>pe(e,p.NameError)?["name"]:pe(e,p.AttributeError)?["name","obj"]:pe(e,p.ImportError)?["name","path"]:null;function un(e,t){const n=new oe(e);return n.args=new w(t),n.cause=null,n.context=null,n.notes=null,n}function cn(e){return e.exc||(e.exc=un(Tr(e),e.args?e.args:e.message?[e.message]:[]),e.exc.hint=e.hint,e.exc.about=e.about),e.exc}function Mn(e,t){const n=new ue(e.cls.name,"",t);return n.exc=e,n}function Oo(e){if(!e.exc)return e.message;try{return ie(e.exc)}catch{return"<exception str() failed>"}}function Ft(e){if(e instanceof ue)return e;if(e instanceof Error&&!(e instanceof gr)&&!(e instanceof Gi)){const t=typeof e.message=="string"?e.message:"";if(t.indexOf("call stack")>=0||t.indexOf("too much recursion")>=0){g.deep=!0;const n=c("RecursionError","maximum recursion depth exceeded");return n.line=g.line,n}if(e instanceof RangeError){const n=c("MemoryError","a value got too big");return n.line=g.line,n}}return null}function $o(e,t){if(!e.exc){const s=g.excStack[g.excStack.length-1];return s||c("RuntimeError","No active exception to reraise",e.line)}let n=v(e.exc,t);if(n instanceof H){if(!pe(n,p.BaseException))return c("TypeError","exceptions must derive from BaseException",e.line);n=L(n,[],null)}if(!(n instanceof oe&&pe(n.cls,p.BaseException)))return c("TypeError","exceptions must derive from BaseException",e.line);if(e.cause){let s=v(e.cause,t);s instanceof H&&(s=L(s,[],null)),n.cause=s}const r=g.excStack[g.excStack.length-1];return r&&r.exc!==n&&!n.context&&(n.context=cn(r)),Mn(n,e.line)}function kl(e,t,n){if(!e.type)return!0;const r=v(e.type,n),s=r instanceof w?r.items:[r],i=Tr(t);for(const o of s){if(!(o instanceof H)||!pe(o,p.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",e.line);if(pe(i,o))return!0}return!1}function Nl(e,t,n){e.target&&ot(e.target,cn(t),n),g.excStack.push(t);try{return lt(e.body,n)}finally{if(g.excStack.pop(),e.target){const r=e.target.sc===Yn?g.globals:e.target.sc===Nr?us(n,e.target.up).vars:n.vars;delete r[e.target.id]}}}function ii(e,t,n){e===p.BaseExceptionGroup&&n.every(s=>pe(s.cls,p.Exception))&&(e=p.ExceptionGroup);const r=un(e,[t,n]);return r.d.message=t,r.d.exceptions=new w(n),r}function Il(e,t){if((o=>t.some(a=>pe(o.cls,a)))(e))return[e,null];if(!pe(e.cls,p.BaseExceptionGroup))return[null,e];const r=[],s=[];for(const o of e.d.exceptions.items){const[a,l]=Il(o,t);a&&r.push(a),l&&s.push(l)}const i=o=>{const a=ii(e.cls,e.d.message,o);return a.cause=e.cause,a.context=e.context,a};return[r.length?s.length?i(r):e:null,s.length?r.length?i(s):e:null]}function dc(e,t,n){const r=cn(t),s=!pe(r.cls,p.BaseExceptionGroup);let i=s?ii(p.BaseExceptionGroup,"",[r]):r;const o=[];for(const a of e.handlers){if(!i)break;const l=v(a.type,n),u=l instanceof w?l.items:[l];for(const h of u){if(!(h instanceof H)||!pe(h,p.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",a.line);if(pe(h,p.BaseExceptionGroup))throw c("TypeError","catching ExceptionGroup with except* is not allowed. Use except instead.",a.line)}const[f,_]=Il(i,u);if(!f)continue;i=_;const d=Mn(f,t.line);try{Nl(a,d,n)}catch(h){const b=Ft(h);if(!b)throw h;const E=cn(b);E!==f?o.push(E):i=i?ii(r.cls,r.d?r.d.message:"",[f,...i.d.exceptions.items]):f}}if(o.length)throw Mn(ii(p.BaseExceptionGroup,"",i?[...o,i]:o),t.line);if(i)throw s&&i.d.exceptions.items.length===1&&i.d.exceptions.items[0]===r?t:Mn(i,t.line);return 0}function pc(e,t){let n=0,r=!1;try{let s=null;try{n=lt(e.body,t)}catch(i){if(s=Ft(i),!s)throw r=!0,i}if(s&&e.handlers.length&&e.handlers[0].star)n=dc(e,s,t);else if(s){let i=null;for(const o of e.handlers)if(kl(o,s,t)){i=o;break}if(!i)throw s;n=Nl(i,s,t)}else n===0&&e.orelse.length&&(n=lt(e.orelse,t))}catch(s){throw Ft(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=lt(e.finalbody,t);if(s!==0)return s}}return n}function oi(e,t){if(e!==null&&typeof e=="object"&&e.cls)return Me(e.cls,t)}function Tl(e,t,n){if(t===e.items.length)return lt(e.body,n);const r=e.items[t],s=v(r.ctx,n),i=oi(s,"__enter__"),o=oi(s,"__exit__");if(i===void 0||o===void 0)throw c("TypeError",`'${k(s)}' object does not support the context manager protocol`,e.line);const a=z(i,s,[]);r.target&&at(r.target,a,n);let l;try{l=Tl(e,t+1,n)}catch(u){const f=Ft(u);if(!f)throw u;const _=cn(f);g.excStack.push(f);let d;try{d=V(z(o,s,[_.cls,_,null]))}finally{g.excStack.pop()}if(d)return 0;throw f}return z(o,s,[null,null,null]),l}function mc(e,t){const n=v(e.subject,t);for(const r of e.cases)if(Dt(r.pattern,n,t)&&(!r.guard||V(v(r.guard,t))))return lt(r.body,t);return 0}const hc=new Set(["bool","bytearray","bytes","dict","float","frozenset","int","list","set","str","tuple"]);function gc(e){return typeof e=="string"||e instanceof C||e instanceof $?null:Array.isArray(e)?e:e instanceof w?e.items:e instanceof Te||e instanceof oe&&e.cls.seqMatch?J(e):null}function Dt(e,t,n){switch(e.p){case"wild":return!0;case"capture":return ot(e.target,t,n),!0;case"lit":return Ue(t,v(e.e,n));case"single":return t===e.v;case"value":return Ue(t,v(e.e,n));case"as":return Dt(e.pat,t,n)?(ot(e.target,t,n),!0):!1;case"or":for(const r of e.alts)if(Dt(r,t,n))return!0;return!1;case"seq":{const r=gc(t);if(!r)return!1;const s=e.items.findIndex(a=>a.p==="star"),i=e.items.length;if(s<0){if(r.length!==i)return!1;for(let a=0;a<i;a++)if(!Dt(e.items[a],r[a],n))return!1;return!0}if(r.length<i-1)return!1;const o=i-s-1;for(let a=0;a<s;a++)if(!Dt(e.items[a],r[a],n))return!1;for(let a=0;a<o;a++)if(!Dt(e.items[s+1+a],r[r.length-o+a],n))return!1;return e.items[s].target&&ot(e.items[s].target,r.slice(s,r.length-o),n),!0}case"map":{if(!(t instanceof $))return!1;const r=[];for(let s=0;s<e.keys.length;s++){const i=v(e.keys[s],n);let o=ct(t,i);if(o===void 0&&t.cls)try{o=we(t,i)}catch{o=void 0}if(o===void 0||!Dt(e.pats[s],o,n))return!1;r.push(i)}if(e.target){const s=on(t);for(const i of r)xr(s,i);ot(e.target,s,n)}return!0}case"class":{const r=v(e.cls,n);if(!(r instanceof H))throw c("TypeError","called match pattern must be a class");if(!pe(Ae(t),r))return!1;if(e.args.length)if(!r.user&&hc.has(r.name)&&!F(Ae(t),"__match_args__")){if(e.args.length>1)throw c("TypeError",`${r.name}() accepts 1 positional sub-pattern (${e.args.length} given)`);if(!Dt(e.args[0],t,n))return!1}else{const s=Me(r,"__match_args__"),i=s===void 0?[]:In(s);if(e.args.length>i.length)throw c("TypeError",`${r.name}() accepts ${i.length} positional sub-pattern${i.length===1?"":"s"} (${e.args.length} given)`);for(let o=0;o<e.args.length;o++){let a;try{a=et(t,i[o])}catch(l){if(l instanceof ue&&Ze(l,p.AttributeError))return!1;throw l}if(!Dt(e.args[o],a,n))return!1}}for(const{name:s,pat:i}of e.kwargs){let o;try{o=et(t,s)}catch(a){if(a instanceof ue&&Ze(a,p.AttributeError))return!1;throw a}if(!Dt(i,o,n))return!1}return!0}}return!1}function Sl(e,t,n){const r=e.params,s=[];let i=null;for(const l of r.args)l.def&&s.push(v(l.def,t));for(const l of r.kwonly)l.def&&((i||(i=new Q))[l.name]=v(l.def,t));const o=t.isClass?t.parent:t,a=new ve(n,r,s,i,e.k==="Lambda"?e.lbody:e.body,o,e);return a.g=g.globals,t.isClass?(a.qualname=(t.vars.__qualname__||"")+"."+n,a.ce=t):t.f&&(a.qualname=t.f.qualname+".<locals>."+n),a.doc=e.doc===void 0?null:e.doc,r.ann&&(a.annP=r.ann,a.annEnv=t),a}const Mo=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Co(e){const t=e.map(n=>`'${n}'`);return t.length===1?t[0]:t.length===2?t.join(" and "):t.slice(0,-1).join(", ")+", and "+t[t.length-1]}function Al(e,t,n,r){const s=e.P,i=s.args,o=i.length,a=e.qualname+"()",l=Math.min(t.length,o);for(let d=0;d<l;d++)r[i[d].name]=t[d];if(t.length>o){if(s.vararg===null){const d=e.defaults.length,h=t.length,b=d?`from ${o-d} to ${o}`:String(o);throw c("TypeError",`${a} takes ${b} positional argument${o===1&&!d?"":"s"} but ${h} ${h===1?"was":"were"} given`)}r[s.vararg]=new w(t.slice(o))}else s.vararg!==null&&(r[s.vararg]=new w([]));let u=s.kwarg!==null?new $:null;if(n!==null)for(const d in n){let h=-1;for(let b=0;b<o;b++)if(i[b].name===d){h=b;break}if(h>=s.posonly){if(h<l)throw c("TypeError",`${a} got multiple values for argument '${d}'`);r[d]=n[d];continue}if(s.kwonly.some(b=>b.name===d)){r[d]=n[d];continue}if(u!==null){be(u,d,n[d]);continue}throw h>=0?c("TypeError",`${a} got some positional-only arguments passed as keyword arguments: '${i.slice(0,s.posonly).map(b=>b.name).filter(b=>b in n).join(", ")}'`):Yt(a.slice(0,-2),d,[...i.slice(s.posonly),...s.kwonly].map(b=>b.name))}const f=o-e.defaults.length;let _=null;for(let d=l;d<o;d++){const h=i[d].name;r[h]===void 0&&(d>=f?r[h]=e.defaults[d-f]:(_||(_=[])).push(h))}if(_)throw c("TypeError",`${a} missing ${Mo(_.length,"required positional argument")}: ${Co(_)}`);for(const d of s.kwonly)if(r[d.name]===void 0){const h=e.kwdefaults!==null?e.kwdefaults[d.name]:void 0;h!==void 0?r[d.name]=h:(_||(_=[])).push(d.name)}if(_)throw c("TypeError",`${a} missing ${Mo(_.length,"required keyword-only argument")}: ${Co(_)}`);u!==null&&(r[s.kwarg]=u)}function fe(e,t){const[,n,r]=/^(.*)\((.*)\)$/.exec(e),s=r.split(", "),i=s.indexOf("*"),o=_=>_.endsWith("="),a=_=>_.replace("=",""),l=i<0?s:s.slice(0,i),u=i<0?[]:s.slice(i+1),f={qualname:n,defaults:l.filter(o).map(()=>{}),kwdefaults:Object.fromEntries(u.map(_=>[a(_),null])),P:{args:l.map(_=>({name:a(_)})),kwonly:u.map(_=>({name:a(_)})),vararg:null,kwarg:null,posonly:0}};return(_,d)=>{if(!d&&_.length===l.length&&!u.length)return t(_);const h=new Q;return Al(f,_,d||null,h),t(f.P.args.map(b=>h[b.name]),h)}}function Ol(e,t,n){const r=e.P,s=new Q;if(r.simple&&n===null&&t.length===r.args.length){const i=r.args;for(let o=0;o<i.length;o++)s[i[o].name]=t[o]}else Al(e,t,n,s);return s}function yc(e,t,n){const r=qt(Ol(e,t,n),e.parent,!1,e),s=e.node;return s.isAsync&&s.agen===void 0&&(s.agen=!!s.isGen&&wc(s)),new Qe(e,r,s.isAsync?s.agen?"agen":"coro":"gen",()=>Nc(e,r),e.name)}function Rt(e,t,n){if(e.node.isGen||e.node.isAsync)return yc(e,t,n);const r=qt(Ol(e,t,n),e.parent,!1,e),s=e.body;if(++g.depth>=g.recLimit)throw g.depth--,c("RecursionError","maximum recursion depth exceeded");const i=g.frame,o=g.line,a=g.globals;g.frame=r,g.globals=e.g;try{for(let l=0,u;l<s.length;l++)if((u=Nt(s[l],r))!==0)return u===Je?r.ret:null;return null}catch(l){throw l instanceof RangeError?Ft(l):(l instanceof ue&&!l.line&&(l.line=g.line),l)}finally{g.depth--,g.frame=i,g.line=o,g.globals=a}}function wc(e){let t=!1;const n=r=>{if(!(t||r===null||typeof r!="object")){if(Array.isArray(r)){r.forEach(n);return}if(r.k==="Yield"||r.k==="YieldFrom"){t=!0;return}if(!cl.has(r.k))for(const s in r)s!=="line"&&n(r[s])}};return e.body.forEach(n),t}function L(e,t,n){if(e instanceof ve)return Rt(e,t,n);if(e instanceof ke||e instanceof tn)return n&&So(e,n),yn?si(e.fn,t,n):e.fn(t,n);if(e instanceof tt){const r=e.f,s=[e.self];for(let i=0;i<t.length;i++)s.push(t[i]);return r instanceof ve?Rt(r,s,n):L(r,s,n)}if(e instanceof H)return e.fast===null?Mc(e,t,n):(n&&e.fast.length<2&&cs(e.name,n),e.fast(t,n));if(e instanceof rt){const r=L(e.origin,t,n);return r instanceof oe&&r.d&&(r.d.__orig_class__=e),r}if(e!==null&&typeof e=="object"){if(e.cls){const r=F(e.cls,"__call__");if(r!==void 0)return z(r,e,t,n)}if(e instanceof xt)return L(e.f,t,n)}throw c("TypeError",`'${k(e)}' object is not callable`)}function z(e,t,n,r){if(e instanceof ve){const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return Rt(e,s,r||null)}if(e instanceof ke){if(!e.meth)return e.fn(n,r||null);const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return e.fn(s,r||null)}return L(Cn(e,t,Ae(t)),n,r||null)}class Qe{constructor(t,n,r,s,i){this.f=t,this.env=n,this.kind=r,this.start=s,this.name=i,this.it=null,this.state=0,this.ret=null,this.g=t?t.g:g.globals}typ(){return this.kind==="coro"?p.coroutine:this.kind==="agen"?p.async_generator:p.generator}}const $l=0,bc=1,ai=2,Xt=3;function Lt(e,t,n){if(e.state===Xt){if(t===1)throw n;return I}if(e.state===ai)throw c("ValueError",`${e.kind==="coro"?"coroutine":"generator"} already executing`);if(e.it===null){if(t===0&&n!==null&&n!==void 0)throw c("TypeError","can't send non-None value to a just-started generator");if(t===1)throw e.state=Xt,n;e.it=e.start()}if(++g.depth>=g.recLimit)throw g.depth--,c("RecursionError","maximum recursion depth exceeded");e.state=ai;const r=g.frame,s=g.line,i=g.globals;g.frame=e.env,g.globals=e.g;let o;try{o=t===1?e.it.throw(n):e.it.next(n)}catch(a){throw e.state=Xt,a instanceof ue&&_s(a)&&!(t===1&&a===n)?c("RuntimeError",`${e.kind==="coro"?"coroutine":"generator"} raised StopIteration`):a instanceof RangeError?Ft(a):a}finally{g.depth--,g.frame=r,g.line=s,g.globals=i,e.state===ai&&(e.state=bc)}return o.done?(e.state=Xt,e.ret=o.value,I):o.value}const xc=e=>Lt(e,0,null);function Sr(e){const t=c("StopIteration","");return e!=null&&(t.args=[e]),t}function Ec(e,t){const n=Lt(e,0,t);if(n===I)throw Sr(e.ret);return n}function kc(e,t){const n=Lt(e,1,t);if(n===I)throw Sr(e.ret);return n}function Ml(e){if(e.state===$l||e.state===Xt)return e.state=Xt,null;const t=Mn(un(p.GeneratorExit,[]),g.line);try{Lt(e,1,t)}catch(n){if(n===t||n instanceof ue&&(Ze(n,p.GeneratorExit)||_s(n)))return null;throw n}if(e.state!==Xt)throw c("RuntimeError","generator ignored GeneratorExit");return null}function*Cl(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.isAsync?xe(r,"__aiter__",[],null):null,l=i.isAsync?null:ee(r);for(;;){let u;if(a!==null)try{u=yield*Ar(xe(a,"__anext__",[],null))}catch(_){if(_ instanceof ue&&Ze(_,p.StopAsyncIteration))break;throw _}else if((u=l())===I)break;Ne(),at(i.target,u,n);let f=!0;for(const _ of i.ifs)if(!V(yield*_e(_,n))){f=!1;break}if(f)if(!o)yield*Cl(e,t+1,n,yield*_e(e.gens[t+1].iter,n),s);else if(e.kind==="list")s.push(yield*_e(e.elt,n));else if(e.kind==="set")an(s,yield*_e(e.elt,n));else{const _=yield*_e(e.elt,n);be(s,_,yield*_e(e.value,n))}}}function*Nc(e,t){return(yield*mt(e.body,t))===Je?t.ret:null}function*Ic(e,t,n){yield*vl(e,0,t,n)}function*vl(e,t,n,r){const s=e.gens[t],i=t+1===e.gens.length;e:for(let o=r();o!==I;o=r()){Ne(),at(s.target,o,n);for(const a of s.ifs)if(!V(v(a,n)))continue e;i?yield v(e.elt,n):yield*vl(e,t+1,n,ee(v(e.gens[t+1].iter,n)))}}function*mt(e,t){for(let n=0;n<e.length;n++){const r=e[n],s=r.y?yield*Tc(r,t):Nt(r,t);if(s!==0)return s}return 0}const _e=function*(e,t){return e.y?yield*Fo(e,t):v(e,t)};function*Tc(e,t){switch(Ne(),g.line=e.line,e.k){case"Expr":return yield*Fo(e.e,t),0;case"Assign":{const n=yield*_e(e.value,t);for(const r of e.targets)at(r,n,t);return 0}case"AnnAssign":return e.value&&at(e.target,yield*_e(e.value,t),t),0;case"AugAssign":{const n=e.target;if(n.k==="Name"){const i=Qn(n,t);return ot(n,fn(e.op,i,yield*_e(e.value,t)),t),0}if(n.k==="Attr"){const i=v(n.obj,t),o=et(i,n.name);return ui(i,n.name,fn(e.op,o,yield*_e(e.value,t))),0}const r=v(n.obj,t),s=v(n.idx,t);return _t(r,s,fn(e.op,we(r,s),yield*_e(e.value,t))),0}case"Return":return t.ret=e.value?yield*_e(e.value,t):null,Je;case"If":return V(yield*_e(e.test,t))?yield*mt(e.body,t):yield*mt(e.orelse,t);case"While":for(;V(yield*_e(e.test,t));){const n=yield*mt(e.body,t);if(n===Sn)return 0;if(n===Je)return Je;Ne()}return yield*mt(e.orelse,t);case"For":{const n=yield*_e(e.iter,t);if(e.isAsync){const s=xe(n,"__aiter__",[],null);for(;;){let i;try{i=yield*Ar(xe(s,"__anext__",[],null))}catch(a){if(a instanceof ue&&Ze(a,p.StopAsyncIteration))break;throw a}at(e.target,i,t);const o=yield*mt(e.body,t);if(o===Sn)return 0;if(o===Je)return Je}return yield*mt(e.orelse,t)}const r=ee(n);for(let s=r();s!==I;s=r()){at(e.target,s,t);const i=yield*mt(e.body,t);if(i===Sn)return 0;if(i===Je)return Je;Ne()}return yield*mt(e.orelse,t)}case"Try":{let n=0,r=!1;try{let s=null;try{n=yield*mt(e.body,t)}catch(i){if(s=Ft(i),!s)throw r=!0,i}if(s){let i=null;for(const o of e.handlers)if(kl(o,s,t)){i=o;break}if(!i)throw s;i.target&&ot(i.target,cn(s),t),g.excStack.push(s);try{n=yield*mt(i.body,t)}finally{g.excStack.splice(g.excStack.lastIndexOf(s),1)}}else n===0&&e.orelse.length&&(n=yield*mt(e.orelse,t))}catch(s){throw Ft(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=yield*mt(e.finalbody,t);if(s!==0)return s}}return n}case"With":return yield*ql(e,0,t);case"Match":{const n=yield*_e(e.subject,t);for(const r of e.cases)if(Dt(r.pattern,n,t)&&(!r.guard||V(v(r.guard,t))))return yield*mt(r.body,t);return 0}case"Raise":{if(e.exc&&e.exc.y){const n=yield*Fo(e.exc,t);throw $o({exc:{k:"Val",v:n},cause:e.cause,line:e.line},t)}throw $o(e,t)}case"Assert":if(!V(yield*_e(e.test,t)))throw c("AssertionError",e.msg?ie(v(e.msg,t)):"",e.line);return 0;case"Del":return Nt(e,t)}return Nt(e,t)}function*ql(e,t,n){if(t===e.items.length)return yield*mt(e.body,n);const r=e.items[t],s=yield*_e(r.ctx,n),i=e.isAsync,o=oi(s,i?"__aenter__":"__enter__"),a=oi(s,i?"__aexit__":"__exit__");if(o===void 0||a===void 0)throw c("TypeError",`'${k(s)}' object does not support the ${i?"asynchronous ":""}context manager protocol`,e.line);let l=z(o,s,[]);i&&(l=yield*Ar(l)),r.target&&at(r.target,l,n);let u;try{u=yield*ql(e,t+1,n)}catch(_){const d=Ft(_);if(!d)throw _;const h=cn(d);let b=z(a,s,[h.cls,h,null]);if(i&&(b=yield*Ar(b)),V(b))return 0;throw d}const f=z(a,s,[null,null,null]);return i&&(yield*Ar(f)),u}function*li(e){if(!(e instanceof Qe)){const r=ee(e);for(let s=r();s!==I;s=r())yield s;return null}let t=0,n=null;for(;;){let r;try{r=Lt(e,t,n)}catch(s){throw s}if(r===I)return e.ret;try{n=yield r,t=0}catch(s){if(s instanceof ue&&Ze(s,p.GeneratorExit))throw Ml(e),s;t=1,n=s}}}function*Ar(e){if(e instanceof Qe&&e.kind==="coro")return yield*li(e);if(e!==null&&typeof e=="object"&&e.cls){const t=F(e.cls,"__await__");if(t!==void 0)return yield*li(z(t,e,[]))}if(e instanceof Qe&&e.isIterCoro)return yield*li(e);throw c("TypeError",`'${k(e)}' object can't be awaited`)}class vo{constructor(t){this.v=t}}function*Sc(e,t,n){for(;;){const r=Lt(e,t,n);if(r===I)throw c("StopAsyncIteration","");if(r instanceof vo)return r.v;try{n=yield r,t=0}catch(s){t=1,n=s}}}const qo=(e,t,n,r)=>new Qe(null,e.env,"coro",()=>Sc(e,t,n),r);function*Ac(e){if(e.state===$l||e.state===Xt)return e.state=Xt,null;let t=1,n=Mn(un(p.GeneratorExit,[]),g.line);for(;;){let r;try{r=Lt(e,t,n)}catch(s){if(s instanceof ue&&(Ze(s,p.GeneratorExit)||Ze(s,p.StopAsyncIteration)))return null;throw s}if(r===I)return null;if(r instanceof vo)throw c("RuntimeError","async generator ignored GeneratorExit");try{n=yield r,t=0}catch(s){t=1,n=s}}}function Oc(e){switch(e.k){case"BinOp":return["l","r"];case"Unary":case"Starred":return["e"];case"Attr":return["obj"];case"Index":return e.idx.k==="Slice"?["obj"]:["obj","idx"];case"NamedExpr":return["value"]}return null}function*Fo(e,t){switch(e.k){case"Yield":{const r=e.e?yield*_e(e.e,t):null;return yield t.f!==null&&t.f.node.isAsync?new vo(r):r}case"YieldFrom":{const r=yield*_e(e.e,t);if(r instanceof Qe&&r.kind==="coro")throw c("TypeError","cannot 'yield from' a coroutine object in a non-coroutine generator");return yield*li((r instanceof Qe,r))}case"Await":return yield*Ar(yield*_e(e.e,t));case"BoolOp":{const r=yield*_e(e.l,t);return e.op==="and"?V(r)?yield*_e(e.r,t):r:V(r)?r:yield*_e(e.r,t)}case"IfExp":return V(yield*_e(e.test,t))?yield*_e(e.body,t):yield*_e(e.orelse,t);case"Compare":{let r=yield*_e(e.first,t);for(let s=0;s<e.ops.length;s++){const i=yield*_e(e.rest[s],t);if(!Gn(e.ops[s],r,i))return!1;r=i}return!0}case"List":case"Tuple":case"Set":{const r=[];for(const s of e.items)if(s.k==="Starred")for(const i of In(yield*_e(s.e,t)))r.push(i);else r.push(yield*_e(s,t));return e.k==="List"?r:e.k==="Tuple"?new w(r):rl(r,!1)}case"Dict":{const r=new $;for(let s=0;s<e.keys.length;s++){if(e.keys[s]===null){bt(r,yield*_e(e.vals[s],t));continue}const i=yield*_e(e.keys[s],t);be(r,i,yield*_e(e.vals[s],t))}return r}case"Call":{const r=e.fn;let s;r.k==="Attr"?s=et(yield*_e(r.obj,t),r.name):s=yield*_e(r,t);const i=[];for(const a of e.args){const l=yield*_e(a.e,t);if(a.star)for(const u of ei(l))i.push(u);else i.push(l)}let o=null;for(const a of e.kwargs){const l=yield*_e(a.e,t);if(o||(o=new Q),a.name!==null)o[a.name]=l;else{const u=new $;bt(u,l);for(const[f,_]of u.m.values())o[f]=_}}return L(s,i,o)}case"Comp":{const r=yield*_e(e.gens[0].iter,t),s=qt(new Q,t.isClass?t.parent:t,!1,null),i=e.kind==="list"?[]:e.kind==="set"?new K(!1):new $;return yield*Cl(e,0,s,r,i),i}case"FStr":{let r="";for(const s of e.parts){if(typeof s=="string"){r+=s;continue}let i=yield*_e(s.e,t);s.conv==="r"?i=Z(i):s.conv==="s"?i=ie(i):s.conv==="a"&&(i=Ir(i)),r+=vn(i,typeof s.spec=="string"?s.spec:To(s.spec,t))}return r}}const n=Oc(e);if(n){const r=Object.assign({},e);for(const s of n)r[s]={k:"Val",v:yield*_e(e[s],t)};return v(r,t)}throw c("SyntaxError","'yield' can't be used in this part of an expression in this game",e.line)}function Me(e,t){const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r].d[t];if(s!==void 0)return s}}function F(e,t){if(!e.user)return;const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r],i=s.d[t];if(i!==void 0){if(s.user)return i;if(i!==null&&s!==p.object)return}}}function pe(e,t){if(e===t)return!0;if(t instanceof w)return t.items.some(n=>pe(e,n));if(t instanceof Et)return t.args.some(n=>pe(e,n===null?p.NoneType:n));if(t instanceof H&&t.subhook){const n=t.subhook(e);if(n!==void 0)return n}return e.mro.includes(t)}const Fl=(e,t)=>pe(Ae(e),t);function zt(e){const t=e.bases.map(r=>r.mro.slice()).concat([e.bases.slice()]),n=[e];for(;;){const r=t.filter(i=>i.length);if(!r.length)return n;let s=null;for(const i of r){const o=i[0];if(!r.some(a=>a.indexOf(o)>0)){s=o;break}}if(!s)throw c("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${e.bases.map(i=>i.name).join(", ")}`);n.push(s);for(const i of r)i[0]===s&&i.shift()}}function Dl(e){let t="object";for(const n of e)if(n.layout!=="object"){if(t!=="object"&&t!==n.layout&&!(t==="exc"&&n.layout==="exc"))throw c("TypeError","multiple bases have instance lay-out conflict");t=n.layout}return t}function $c(e,t){const n=e.decorators.map(N=>v(N,t)),r=e.tparams?Oa(e.tparams,t.isClass?t.parent:t,e.line):null,s=r||t,i=[];for(const N of e.bases)N.star?i.push(...In(v(N.e,s))):i.push(v(N.e,s));const o=new Q;for(const N of e.keywords)if(N.name===null){const y=new $;bt(y,v(N.e,s));for(const[O,M]of y.m.values())o[O]=M}else o[N.name]=v(N.e,s);const a=new Q;a.__module__=g.globals.__name__!==void 0?g.globals.__name__:"__main__",a.__qualname__=t.isClass?t.vars.__qualname__+"."+e.name:t.f?t.f.qualname+".<locals>."+e.name:e.name,e.doc!==null&&e.doc!==void 0&&(a.__doc__=e.doc);const l=qt(a,r||(t.isClass?t.parent:t),!0,null);l.ann=null;const u=Rl(i);let f=o.metaclass;if(delete o.metaclass,f===void 0)for(const N of u)N.meta&&N.meta.user&&(f===void 0||pe(N.meta,f))&&(f=N.meta);const _=g.line;let d=null;if(f instanceof H&&f.user&&Me(f,"__prepare__")!==p.type.d.__prepare__){if(d=L(Vl(f,"__prepare__"),[e.name,new w(i)],Bt(o)?o:null),!(d instanceof $))throw c("TypeError",`${f.name}.__prepare__() must return a mapping, not ${k(d)}`);for(const N in a)_t(d,N,a[N]);for(const[N,y]of d.m.values())typeof N=="string"&&a[N]===void 0&&(a[N]=y)}l.map=d;const h=g.frame,b=g.body;g.frame=l;try{lt(e.body,l)}finally{g.frame=h}g.line=_,l.map=null,l.qual=a.__qualname__;let E;if(f!==void 0&&!(f instanceof H&&!f.user)){g.body=l;try{E=L(f,[e.name,new w(i),d!==null?d:Or(a)],Bt(o)?o:null)}finally{g.body=b}E instanceof H&&!l.cls&&(l.cls=E)}else E=Ll(e.name,u,a,f instanceof H&&f!==p.type?f:null,o,l);r&&E instanceof H&&(E.tparams=r.tparams,E.generic=!0);for(let N=n.length-1;N>=0;N--)E=L(n[N],[E],null);ot(e.target,E,t)}function Rl(e){const t=[];for(const n of e)if(n instanceof H)t.push(n);else if(n instanceof rt&&n.origin instanceof H)t.push(n.origin);else if(n!==null&&typeof n=="object"&&n.mroEntry)t.push(n.mroEntry);else throw c("TypeError",`bases must be types, not ${k(n)}`);return t}function Ll(e,t,n,r,s,i){t.length||(t=[p.object]);for(const l of t)if(l.final)throw c("TypeError",`type '${l.name}' is not an acceptable base type`);if(!r)for(const l of t){const u=l.meta;u&&(!r||pe(u,r))&&(r=u)}const o=new H(e,t,n,r&&r!==p.type?r:null);o.module=n.__module__||"__main__",o.qualname=n.__qualname__||e,delete n.__qualname__,o.user=!0;for(const l of t)l.user&&(l.subs||(l.subs=[])).push(o);if(o.mro=zt(o),o.layout=Dl(t),jn(n,"__slots__")){const l=n.__slots__,u=typeof l=="string"?[l]:J(l).map(d=>ie(d)),f=new Set(u);let _=!1;for(const d of o.mro.slice(1))if(d.user)if(d.slots)for(const h of d.slots)f.add(h);else _=!0;_||(o.slots=f)}n.__doc__!==void 0&&(o.doc=n.__doc__),o.ann=i?i.ann:null,i&&(i.cls=o),n.__new__ instanceof ve&&(n.__new__=new xt(n.__new__));for(const l of["__init_subclass__","__class_getitem__"])n[l]instanceof ve&&(n[l]=new ze(n[l]));jn(n,"__eq__")&&!jn(n,"__hash__")&&(n.__hash__=null);for(const l in n){const u=n[l];u instanceof yt&&u.name===null&&(u.name=l)}o.ga=!!F(o,"__getattribute__")||!!F(o,"__getattr__"),t.some(l=>l.seqMatch)&&(o.seqMatch=!0);for(const l of t)l.onSubclass&&l.onSubclass(o);for(const l in n){const u=n[l];if(u!==null&&typeof u=="object"&&u.cls){const f=F(u.cls,"__set_name__");f!==void 0&&z(f,u,[o,l])}}const a=zl(o,o,"__init_subclass__");if(a!==void 0&&a!==p.object.d.__init_subclass__)L(a instanceof ze?new tt(o,a.f):a,[],Bt(s)?s:null);else if(Bt(s))throw c("TypeError",`${e}.__init_subclass__() takes no keyword arguments`);return o}const Bt=e=>{for(const t in e)return!0;return!1};function Or(e){const t=new $;for(const n in e)e[n]!==void 0&&be(t,n,e[n]);return t}function Mc(e,t,n){if(e.meta&&e.meta.user){const r=F(e.meta,"__call__");if(r!==void 0)return z(r,e,t,n)}return Sf(e,t,n)}function zl(e,t,n){const r=t.mro;let s=r.indexOf(e);for(s++;s>0&&s<r.length;s++){const i=r[s].d[n];if(i!==void 0)return i}}function Cc(e){if(e.length>2)throw c("TypeError",`super() expected at most 2 arguments, got ${e.length}`);if(e.length>=1){const o=e[0],a=e.length>1?e[1]:null;if(!(o instanceof H))throw c("TypeError",`super() argument 1 must be a type, not ${k(o)}`);return new Fs(o,a)}let t=g.frame;for(;t&&!t.f;)t=t.parent;const n=t?t.f.P:null,r=n===null?null:n.args.length?n.args[0].name:n.vararg;let s=r?t.vars[r]:void 0;if(s instanceof w&&!n.args.length&&(s=s.items[0]),s===void 0)throw c("RuntimeError","super(): no arguments");const i=hl(t);if(i===null)throw c("RuntimeError","super(): __class__ cell not found");if(!i.cls)throw c("RuntimeError","super(): empty __class__ cell");return new Fs(i.cls,s)}function vc(e,t){const n=e.obj,r=n instanceof H&&pe(n,e.start),s=r?n:Ae(n),i=zl(e.start,s,t);if(i===void 0){if(t==="__class__")return p.super;throw c("AttributeError",`'super' object has no attribute '${t}'`)}return r?i instanceof ze?new tt(n,i.f):i instanceof xt?i.f:i:Cn(i,n,s)}function Bl(e){return e instanceof yt?!0:e!==null&&typeof e=="object"&&e.cls&&e.cls.user?F(e.cls,"__set__")!==void 0||F(e.cls,"__delete__")!==void 0:!1}function Cn(e,t,n){if(e instanceof ve)return new tt(t,e);if(e instanceof ke)return e.meth||e.bind?new tt(t,e):e;if(e instanceof yt){if(e.fget===null)throw c("AttributeError",`property '${e.name}' of '${n.name}' object has no getter`);return L(e.fget,[t],null)}if(e instanceof xt)return e.f;if(e instanceof ze)return new tt(n,e.f);if(e!==null&&typeof e=="object"&&e.cls&&e.cls.user){const r=F(e.cls,"__get__");if(r!==void 0)return z(r,e,[t,n])}return e}function fi(e,t,n){const r=c("AttributeError",`${e} has no attribute '${n}'`),s=g.frame;return r.about={name:n,obj:t},r.hint=()=>pl(t,n,s),r}const ds=(e,t)=>fi(`'${k(e)}' object`,e,t);function Pl(e,t){const n=e.cls;if(n.ga){const o=F(n,"__getattribute__");if(o!==void 0)try{return z(o,e,[t])}catch(a){const l=F(n,"__getattr__");if(l!==void 0&&a instanceof ue&&Ze(a,p.AttributeError))return z(l,e,[t]);throw a}}const r=Me(n,t);if(r!=null&&Bl(r))return Cn(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return Cn(r,e,n);const i=jl(e,t);if(i!==void 0)return i;if(n.ga){const o=F(n,"__getattr__");if(o!==void 0)return z(o,e,[t])}throw ds(e,t)}function qc(e,t){const n=Ae(e),r=Me(n,t);if(r!=null&&Bl(r))return Cn(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return Cn(r,e,n);const i=jl(e,t);if(i!==void 0)return i;throw ds(e,t)}function jl(e,t){switch(t){case"__class__":return e.cls;case"__dict__":return Do(e);case"__doc__":return e.cls.doc;case"__module__":if(e.cls.module==="builtins")break;return e.cls.module;case"real":case"imag":case"numerator":case"denominator":if(e.cls.layout!=="object"){const n=de(e);if(ye(n)||n instanceof q)return Hl(n,t)}}if(e.cls.layout==="exc"){switch(t){case"args":return e.args;case"__cause__":return e.cause===void 0?null:e.cause;case"__context__":return e.context===void 0?null:e.context;case"__traceback__":return null;case"__suppress_context__":return!!e.cause;case"__notes__":if(e.notes)return e.notes;break}if(t==="value"&&pe(e.cls,p.StopIteration))return e.args.items.length?e.args.items[0]:null;if(t==="code"&&pe(e.cls,p.SystemExit))return e.args.items.length===1?e.args.items[0]:e.args.items.length?e.args:null;const n=El(e.cls);if(n!==null&&n.includes(t))return e.about&&e.about[t]!==void 0?e.about[t]:null;if(t==="msg"&&pe(e.cls,p.ImportError))return e.args.items.length===1?e.args.items[0]:null}}function Do(e){return(e.d===null||e.d===void 0)&&(e.d=new Q),Ut(e.d)}function Fc(e,t){if(!(t instanceof $))throw c("TypeError",`__dict__ must be set to a dictionary, not a '${k(t)}'`);if(!(t.m instanceof Ki)){const n=t.m;t.ns=new Q,t.m=new Ki(t.ns);for(const[r,s]of n)t.m.set(r,s);t.m.hc=n.hc}e.d=t.m.ns}function et(e,t){if(e instanceof oe)return Pl(e,t);if(e instanceof He){const r=e.attrs[t];if(r!==void 0)return r;if(t==="__name__")return e.name;if(t==="__dict__")return Ut(e.attrs);if(t==="__doc__")return null;if(t==="__class__")return p.module;throw fi(`module '${e.name}'`,e,t)}if(e instanceof H)return Vl(e,t);if(e!==null&&typeof e=="object"&&e.cls)return Pl(e,t);const n=xi(e);if(n!==null){const r=n[t];if(r!==void 0)return new tn(e,t,r.length<3?s=>r(e,s,P):(s,i)=>r(e,s,i||P))}return e instanceof Fs?vc(e,t):Hl(e,t)}function Vl(e,t){const n=Me(e,t);if(n!==void 0){if(n instanceof xt)return n.f;if(n instanceof ze)return new tt(e,n.f);if(n!==null&&typeof n=="object"&&n.cls&&n.cls.user){const s=F(n.cls,"__get__");if(s!==void 0)return z(s,n,[null,e])}return n}switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__module__":return e.module;case"__mro__":return new w(e.mro.slice());case"__bases__":return new w(e.bases.slice());case"__base__":return e.bases.length?e.bases[0]:null;case"__dict__":return oa(Ut(e.d));case"__doc__":return e.doc;case"__class__":return Ae(e);case"__annotations__":return Ul(e);case"__type_params__":return e.tparams||new w([]);case"mro":return new ke("mro",()=>e.mro.slice());case"__subclasses__":return new ke("__subclasses__",()=>(e.subs||[]).slice());case"__members__":if(e.members)return e.members();break}const r=Me(e.meta||p.type,t);if(r!==void 0)return Cn(r,e,e.meta||p.type);throw fi(`type object '${e.name}'`,e,t)}function Ul(e){const t=new $;for(const n of e.mro.slice().reverse())if(!(n!==e||!n.ann))for(const r of n.ann){let s;try{s=v(r.node,qt(n.d,null,!0,null))}catch{s=r.node.k==="Name"?r.node.id:"?"}be(t,r.name,s)}return t}function ui(e,t,n){if(e instanceof oe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof H)){const r=e.cls.user?F(e.cls,"__setattr__"):void 0;if(r!==void 0){z(r,e,[t,n]);return}Gl(e,t,n);return}if(e instanceof H){const r=e.cls!==null?F(e.cls,"__setattr__"):void 0;r!==void 0?z(r,e,[t,n]):Wl(e,t,n);return}if(e instanceof ve){t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:t==="__defaults__"?e.defaults=n===null?[]:In(n).slice():(e.d||(e.d=new Q))[t]=n;return}if(e instanceof He){e.attrs[t]=n;return}if(e instanceof ke&&e.d){e.d[t]=n;return}throw c("AttributeError",`'${k(e)}' object has no attribute '${t}' and no __dict__ for setting new attributes`)}function Wl(e,t,n){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.name}'`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:e.d[t]=n,(t==="__getattr__"||t==="__getattribute__")&&(e.ga=!0)}function Gl(e,t,n){if(e instanceof H){Wl(e,t,n);return}const r=e.cls,s=Me(r,t);if(s instanceof yt){if(s.fset===null)throw c("AttributeError",`property '${s.name}' of '${r.name}' object has no setter`);L(s.fset,[e,n],null);return}if(s!==null&&typeof s=="object"&&s!==void 0&&s.cls&&s.cls.user){const i=F(s.cls,"__set__");if(i!==void 0){z(i,s,[e,n]);return}}if(r.layout==="exc"){if(t==="args"){e.args=new w(J(n));return}if(t==="__cause__"){e.cause=n;return}if(t==="__context__"){e.context=n;return}if(t==="__traceback__"||t==="__suppress_context__")return}if(t==="__class__"){if(!(n instanceof H))throw c("TypeError","__class__ must be set to a class");e.cls=n;return}if(t==="__dict__"&&!r.slots){Fc(e,n);return}if(r.slots&&!r.slots.has(t)&&!r.slots.has("__dict__"))throw c("AttributeError",`'${r.name}' object has no attribute '${t}' and no __dict__ for setting new attributes`);(e.d===null||e.d===void 0)&&(e.d=new Q),e.d[t]=n}function Kl(e,t){if(e instanceof oe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof H)){const n=e.cls.user?F(e.cls,"__delattr__"):void 0;if(n!==void 0){z(n,e,[t]);return}Ro(e,t);return}if(e instanceof H){const n=e.cls!==null?F(e.cls,"__delattr__"):void 0;n!==void 0?z(n,e,[t]):Ro(e,t);return}if(e instanceof ve&&e.d&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof He&&e.attrs[t]!==void 0){delete e.attrs[t];return}throw ds(e,t)}function Ro(e,t){if(e instanceof H){if(!e.user||e.d[t]===void 0)throw fi(`type object '${e.name}'`,e,t);delete e.d[t];return}const n=Me(e.cls,t);if(n instanceof yt){if(n.fdel===null)throw c("AttributeError",`property '${n.name}' of '${e.cls.name}' object has no deleter`);L(n.fdel,[e],null);return}if(!e.d||e.d[t]===void 0)throw ds(e,t);delete e.d[t]}function $r(e,t){try{return et(e,t),!0}catch(n){if(n instanceof ue&&Ze(n,p.AttributeError))return!1;throw n}}function Hl(e,t){if(t==="__class__")return Ae(e);if(typeof e=="bigint"||typeof e=="boolean")switch(t){case"real":case"numerator":return W(e);case"imag":return 0n;case"denominator":return 1n}else if(typeof e=="number"){if(t==="real")return e;if(t==="imag")return 0}else if(e instanceof q){if(t==="real")return e.re;if(t==="imag")return e.im}else if(e instanceof Te||e instanceof Ie){if(t==="start"||t==="stop"||t==="step")return e[t]}else if(e instanceof ve){switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__doc__":return e.doc;case"__module__":return e.g&&e.g.__name__!==void 0?e.g.__name__:"__main__";case"__globals__":return Ut(e.g||g.globals);case"__wrapped__":if(e.d&&e.d.__wrapped__!==void 0)return e.d.__wrapped__;break;case"__defaults__":return e.defaults.length?new w(e.defaults.slice()):null;case"__kwdefaults__":return e.kwdefaults?Or(e.kwdefaults):null;case"__dict__":return Do(e);case"__annotations__":if(e.d&&e.d.__annotations__!==void 0)return e.d.__annotations__;if(!e.annDict){const r=new $;if(e.annP)for(const s of e.annP)be(r,s.name,v(s.e,e.annEnv));e.annDict=r}return e.annDict;case"__closure__":return null;case"__type_params__":return e.tparams||new w([]);case"__code__":return new He("code",Object.assign(new Q,{co_name:e.name,co_argcount:BigInt(e.P.args.length),co_varnames:new w(wo(e.P))}));case"__get__":return new ke("__get__",r=>r[0]===null?e:new tt(r[0],e));case"__call__":return new ke("__call__",(r,s)=>Rt(e,r,s))}if(e.d){const r=e.d[t];if(r!==void 0)return r}}else if(e instanceof ke){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__doc__")return null;if(t==="__module__")return"builtins";if(t==="__self__")return null;if(t==="__call__")return e;if(e.d){const r=e.d[t];if(r!==void 0)return r}}else{if(e instanceof tt)return t==="__self__"?e.self:t==="__func__"?e.f:t==="__call__"?e:et(e.f,t);if(e instanceof tn){if(t==="__self__")return e.self;if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__module__")return null;if(t==="__call__")return e}else if(e instanceof yt){if(t==="fget"||t==="fset"||t==="fdel")return e[t];if(t==="__doc__")return e.doc;if(t==="__isabstractmethod__")return[e.fget,e.fset,e.fdel].some(r=>r!==null&&$r(r,t)&&V(et(r,t)));if(t==="getter"||t==="setter"||t==="deleter")return new ke(t,r=>new yt(t==="getter"?r[0]:e.fget,t==="setter"?r[0]:e.fset,t==="deleter"?r[0]:e.fdel,e.doc))}else if(e instanceof xt||e instanceof ze){if(t==="__func__"||t==="__wrapped__")return e.f;if(t==="__isabstractmethod__")return $r(e.f,t)&&V(et(e.f,t))}else if(e instanceof Qe){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="gi_running"||t==="cr_running")return e.state===ai;if(t==="gi_frame"||t==="cr_frame")return e.state===Xt?null:Zr}else{if(e instanceof rt)return t==="__origin__"?e.origin:t==="__args__"?new w(e.args):et(e.origin,t);if(e instanceof Et&&t==="__args__")return new w(e.args)}}if(t==="__doc__")return null;const n=Lo(e,t);if(n!==null)return n;throw ds(e,t)}const Yl=new Map;function Xl(e,t){if(e!==p.object&&Xl(p.object,t))return!0;for(const n of e.mro){if(n.user)continue;let r=Yl.get(n.name);if(r===void 0&&Yl.set(n.name,r=new Set((Dr[n.name]!==void 0?Dr[n.name]:/iterator$/.test(n.name)?"iter next length_hint":"").split(" "))),r.has(t))return!0}return!1}function Lo(e,t){if(!/^__[a-z_]+__$/.test(t)||!Xl(Ae(e),t.slice(2,-2)))return null;const n=/^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(t),r={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and:"&",or:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"},s=o=>new tn(e,t,o);if(n){const o=r[n[2]],a=ae(e)?ae:ye(e)?ye:e instanceof q?u=>ye(u)||u instanceof q:null,l=typeof e=="string"||Array.isArray(e)||e instanceof w||e instanceof C;return s(u=>{if(a!==null&&!a(de(u[0])))return te;if(l&&o==="*"&&Re(u[0])===null)throw c("TypeError",`'${k(u[0])}' object cannot be interpreted as an integer`);try{return n[1]?Xe(o,u[0],e):Xe(o,e,u[0])}catch(f){if(!l&&f instanceof ue&&f.pyType==="TypeError")return te;throw f}})}const i={__eq__:"==",__ne__:"!=",__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];if(i==="=="||i==="!=")return s(o=>{const a=de(o[0]),l=typeof e=="boolean"?p.int:Ae(e);return(typeof e=="number"?ye(a):e instanceof q?ye(a)||a instanceof q:l===p.int?ae(a):e instanceof K||e instanceof Ye&&e.kind!=="values"?Vn(a)!==null:Dr[l.name]!==void 0&&l.name!=="NoneType"?Ae(a)===l:e===a)?Gn(i,e,a):te});if(i)return s(o=>{try{return Gn(i,e,o[0])}catch(a){if(a instanceof ue&&a.pyType==="TypeError")return te;throw a}});switch(t){case"__len__":return s(()=>gt(e));case"__str__":return s(()=>ie(e));case"__repr__":return s(()=>Z(e));case"__hash__":return s(()=>kn(e));case"__bool__":return s(()=>V(e));case"__iter__":return s(()=>Zl(e));case"__next__":if(e instanceof Se||e instanceof Qe)return s(()=>Ql(e,void 0));break;case"__contains__":return s(o=>xn(e,o[0]));case"__getitem__":return s(o=>we(e,o[0]));case"__setitem__":return s(o=>(_t(e,o[0],o[1]),null));case"__delitem__":return s(o=>(Pt(e,o[0]),null));case"__neg__":return s(()=>wn("-",e));case"__pos__":return s(()=>wn("+",e));case"__abs__":return s(()=>L(Be.abs,[e],null));case"__int__":return s(()=>L(p.int,[e],null));case"__float__":return s(()=>L(p.float,[e],null));case"__index__":if(ae(e))return s(()=>W(e));break;case"__format__":return s(o=>vn(e,o[0]));case"__sizeof__":return s(()=>64n);case"__invert__":if(ae(e))return s(()=>wn("~",e));break;case"__complex__":return s(()=>e);case"__get__":return s(o=>o[0]===null?e:Cn(e,o[0],o.length>1?o[1]:Ae(o[0])));case"__set__":if(e instanceof yt)return s(o=>{if(e.fset===null)throw c("AttributeError",`property '${e.name}' of '${k(o[0])}' object has no setter`);return L(e.fset,[o[0],o[1]],null),null});break;case"__delete__":if(e instanceof yt)return s(o=>{if(e.fdel===null)throw c("AttributeError",`property '${e.name}' of '${k(o[0])}' object has no deleter`);return L(e.fdel,[o[0]],null),null});break;case"__iadd__":case"__imul__":case"__ior__":case"__iand__":case"__isub__":case"__ixor__":return s(o=>fn({a:"+",m:"*",o:"|",s:"-",x:"^"}[t==="__iand__"?"":t[3]]||"&",e,o[0]));case"__divmod__":case"__rdivmod__":if(ye(e))return s(o=>ye(de(o[0]))?L(Be.divmod,t==="__divmod__"?[e,o[0]]:[o[0],e],null):te);break;case"__round__":if(ye(e))return s(o=>L(Be.round,[e,...o],null));break;case"__trunc__":if(ye(e))return s(()=>Ei(e));break;case"__floor__":case"__ceil__":if(ye(e))return s(()=>ae(e)?W(e):Ei(t==="__floor__"?Math.floor(e):Math.ceil(e)));break;case"__init__":return s(()=>null);case"__reversed__":return s(()=>L(p.reversed,[e],null))}return null}function Zl(e){if(e instanceof Se||e instanceof Qe)return e;if(me(e)&&F(e.cls,"__next__")!==void 0&&F(e.cls,"__iter__")!==void 0){const t=z(F(e.cls,"__iter__"),e,[]);if(t!==null&&typeof t=="object"&&t.cls)return t}return new Se(ee(e),Jl(e))}function Jl(e){return typeof e=="string"?"str_ascii_iterator":Array.isArray(e)?"list_iterator":e instanceof w?"tuple_iterator":e instanceof Te?"range_iterator":e instanceof $?"dict_keyiterator":e instanceof K?"set_iterator":e instanceof C?"bytes_iterator":e instanceof Ye?e.kind==="items"?"dict_itemiterator":e.kind==="values"?"dict_valueiterator":"dict_keyiterator":"iterator"}function Ql(e,t){let n;if(e instanceof Se)n=e.next();else if(e instanceof Qe)n=Lt(e,0,null);else if(me(e)){const r=F(e.cls,"__next__");if(r===void 0)throw c("TypeError",`'${k(e)}' object is not an iterator`);if(t===void 0)return z(r,e,[]);try{return z(r,e,[])}catch(s){if(s instanceof ue&&_s(s))return t;throw s}}else throw c("TypeError",`'${k(e)}' object is not an iterator`);if(n===I){if(t!==void 0)return t;throw Sr(e instanceof Qe?e.ret:null)}return n}function Re(e){if(typeof e=="bigint")return e;if(typeof e=="boolean")return e?1n:0n;if(e instanceof ge&&ae(e.v))return W(e.v);if(me(e)){const t=F(e.cls,"__index__");if(t!==void 0){const n=z(t,e,[]);if(ae(n))return W(n)}}return null}function ht(e,t,n){let r;if(typeof e=="bigint")r=Number(e);else{const s=Re(e);if(s===null)throw c("TypeError",n==="string"?`string indices must be integers, not '${k(e)}'`:`${n} indices must be integers or slices, not ${k(e)}`);r=Number(s)}if(r<0&&(r+=t),r<0||r>=t||!Number.isSafeInteger(r))throw c("IndexError",`${n} index out of range`);return r}function It(e){const t=c("KeyError",Z(e));return t.args=[e],t}function we(e,t){if(Array.isArray(e)&&!e.cls){if(typeof t=="bigint"){let n=Number(t);if(n<0&&(n+=e.length),n>=0&&n<e.length)return e[n];throw c("IndexError","list index out of range")}return t instanceof Ie?Zt(e,t.start,t.stop,t.step):e[ht(t,e.length,"list")]}if(e instanceof $&&!e.cls){const n=ct(e,t);if(n!==void 0)return n;throw It(t)}if(typeof e=="string"){if(t instanceof Ie)return Zt(e,t.start,t.stop,t.step);const n=nn(e);return n?n[ht(t,n.length,"string")]:e[ht(t,e.length,"string")]}return Dc(e,t)}function Dc(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__getitem__");if(n!==void 0)return z(n,e,[t]);if(e instanceof ge&&typeof e.v=="string")return we(e.v,t);if(e instanceof $){const r=ct(e,t);if(r!==void 0)return r;const s=F(e.cls,"__missing__");if(s!==void 0)return z(s,e,[t]);throw It(t)}if(Array.isArray(e))return t instanceof Ie?Zt(e,t.start,t.stop,t.step):e[ht(t,e.length,"list")]}if(e instanceof w)return t instanceof Ie?Zt(e,t.start,t.stop,t.step):e.items[ht(t,e.items.length,"tuple")];if(e instanceof Te){if(t instanceof Ie)return Zt(e,t.start,t.stop,t.step);const n=ht(t,Number(e.length),"range object");return e.start+e.step*BigInt(n)}if(e instanceof C)return t instanceof Ie?Zt(e,t.start,t.stop,t.step):BigInt(e.a[ht(t,e.a.length,e.mut?"bytearray":"index")]);if(e instanceof H){const n=Me(e,"__class_getitem__");if(n!==void 0)return L(n instanceof ze?new tt(e,n.f):n,[t],null);if(!e.user||e.generic)return new rt(e,t instanceof w?t.items:[t]);throw c("TypeError",`type '${e.name}' is not subscriptable`)}if(e instanceof rt)return new rt(e.origin,t instanceof w?t.items:[t]);if(e instanceof Ye)throw c("TypeError",`'${k(e)}' object is not subscriptable`);if(e instanceof ke&&e.getitem)return e.getitem(t);throw c("TypeError",`'${k(e)}' object is not subscriptable`)}function _t(e,t,n){if(Array.isArray(e)&&!e.cls){if(t instanceof Ie){ps(e,t.start,t.stop,t.step,n);return}e[ht(t,e.length,"list assignment")]=n;return}if(e instanceof $&&!e.cls){be(e,t,n);return}if(e!==null&&typeof e=="object"&&e.cls){const r=F(e.cls,"__setitem__");if(r!==void 0){z(r,e,[t,n]);return}if(e instanceof $&&e.cls!==p.mappingproxy){be(e,t,n);return}if(Array.isArray(e)){t instanceof Ie?ps(e,t.start,t.stop,t.step,n):e[ht(t,e.length,"list assignment")]=n;return}}if(e instanceof C&&e.mut){if(t instanceof Ie){ps(e,t.start,t.stop,t.step,n);return}const r=Re(n);if(r===null||r<0n||r>255n)throw c(r===null?"TypeError":"ValueError",r===null?`'${k(n)}' object cannot be interpreted as an integer`:"byte must be in range(0, 256)");e.a[ht(t,e.a.length,"bytearray")]=Number(r);return}throw c("TypeError",`'${k(e)}' object does not support item assignment`)}function Pt(e,t){if(e!==null&&typeof e=="object"&&e.cls){const s=F(e.cls,"__delitem__");if(s!==void 0){z(s,e,[t]);return}}if(Array.isArray(e)||e instanceof C&&e.mut){const s=Array.isArray(e)?e:e.a;if(t instanceof Ie){const[i,o,a,l]=Mr(s.length,t.start,t.stop,t.step);if(a===1){l>0&&s.splice(i,l);return}const u=[];for(let f=0,_=i;f<l;f++,_+=a)u.push(_);u.sort((f,_)=>_-f).forEach(f=>s.splice(f,1));return}s.splice(ht(t,s.length,Array.isArray(e)?"list assignment":"bytearray"),1);return}if(e instanceof $&&e.cls!==p.mappingproxy){if(!xr(e,t))throw It(t);return}const n=k(e),r=/^(int|float|bool|complex|NoneType|function|method|builtin_function_or_method|type|module|mappingproxy|generator|zip|map|filter|enumerate|reversed|slice|\w+iterator)$/.test(n);throw c("TypeError",`'${n}' object ${r?"does not":"doesn't"} support item deletion`)}function ci(e,t,n,r){const s=Re(e);if(s===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");let i=s<-9007199254740991n?-1/0:s>9007199254740991n?1/0:Number(s);return i<0?(i+=t,i<n&&(i=n)):i>r&&(i=r),i}function Mr(e,t,n,r){let s=1;if(r!=null){const l=Re(r);if(l===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");if(l===0n)throw c("ValueError","slice step cannot be zero");s=l>9007199254740991n?9007199254740991:l<-9007199254740991n?-9007199254740991:Number(l)}let i,o;s>0?(i=t==null?0:ci(t,e,0,e),o=n==null?e:ci(n,e,0,e)):(i=t==null?e-1:ci(t,e,-1,e-1),o=n==null?-1:ci(n,e,-1,e-1));const a=s>0?o>i?Math.floor((o-i-1)/s)+1:0:i>o?Math.floor((i-o-1)/-s)+1:0;return[i,o,s,a]}function Zt(e,t,n,r){if(typeof e=="string"){const s=nn(e),i=s?s.length:e.length,[o,a,l,u]=Mr(i,t,n,r);if(l===1)return s?s.slice(o,a).join(""):e.slice(o,Math.max(o,a));let f="";for(let _=0,d=o;_<u;_++,d+=l)f+=s?s[d]:e[d];return f}if(e!==null&&typeof e=="object"&&e.cls){const s=F(e.cls,"__getitem__");if(s!==void 0)return z(s,e,[new Ie(t,n,r)]);if(e instanceof ge&&typeof e.v=="string")return Zt(e.v,t,n,r)}return ef(e,t,n,r)}function ef(e,t,n,r){if(typeof e=="string")return Zt(e,t,n,r);let s=Array.isArray(e)?e:e instanceof w?e.items:e instanceof C?e.a:null;if(e instanceof Te){const[f,,_,d]=Mr(Number(e.length),t,n,r),h=e.start+e.step*BigInt(f),b=e.step*BigInt(_);return new Te(h,h+b*BigInt(d),b)}if(!s)throw e instanceof $||e instanceof K?c("TypeError","unhashable type: 'slice'"):c("TypeError",`'${k(e)}' object is not subscriptable`);const[i,o,a,l]=Mr(s.length,t,n,r);let u;if(a===1)u=s.slice(i,Math.max(i,o));else{u=new Array(l);for(let f=0,_=i;f<l;f++,_+=a)u[f]=s[_]}return Array.isArray(e)?u:e instanceof C?new C(u,e.mut):new w(u)}function ps(e,t,n,r,s){if(e!==null&&typeof e=="object"&&e.cls){const i=F(e.cls,"__setitem__");if(i!==void 0){z(i,e,[new Ie(t,n,r),s]);return}}tf(e,t,n,r,s)}function tf(e,t,n,r,s){const i=Array.isArray(e)?e:e instanceof C&&e.mut?e.a:null;if(!i)throw c("TypeError",`'${k(e)}' object does not support item assignment`);const o=e instanceof C?jt(s):J(s),[a,l,u,f]=Mr(i.length,t,n,r);if(u===1){const _=Math.max(0,l-a);if(o.length>1e5){const d=i.splice(a,_);d.length=0;const h=i.splice(a);for(const b of o)i.push(b);for(const b of h)i.push(b)}else i.splice(a,_,...o);return}if(o.length!==f)throw c("ValueError",`attempt to assign sequence of size ${o.length} to extended slice of size ${f}`);for(let _=0,d=a;_<f;_++,d+=u)i[d]=o[_]}function gt(e){if(typeof e=="string")return BigInt($e(e));if(e!==null&&typeof e=="object"){if(e.cls){const t=F(e.cls,"__len__");if(t!==void 0){const n=z(t,e,[]);if(!ae(n))throw c("TypeError",`'${k(n)}' object cannot be interpreted as an integer`);const r=W(n);if(r<0n)throw c("ValueError","__len__() should return >= 0");return r}if(e instanceof ge&&typeof e.v=="string")return BigInt($e(e.v))}if(Array.isArray(e))return BigInt(e.length);if(e instanceof w)return BigInt(e.items.length);if(e instanceof $||e instanceof K)return BigInt(e.m.size);if(e instanceof Te)return e.length;if(e instanceof C)return BigInt(e.a.length);if(e instanceof Ye)return BigInt(e.d.m.size);if(e instanceof H&&e.iterMembers)return BigInt(e.iterMembers().length)}throw c("TypeError",`object of type '${k(e)}' has no len()`)}function jt(e){if(e instanceof C)return e.a.slice();if(typeof e=="string")throw c("TypeError","can't concat str to bytes");return J(e).map(t=>{const n=Re(t);if(n===null)throw c("TypeError",`'${k(t)}' object cannot be interpreted as an integer`);if(n<0n||n>255n)throw c("ValueError","bytes must be in range(0, 256)");return Number(n)})}const Rc=/^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;function _i(e,t){const n=Rc.exec(e);if(!n)throw c("ValueError",`Invalid format specifier '${e}' for object of type '${t}'`);const r={fill:n[1]===void 0?null:n[1],align:n[2]||null,sign:n[3]||null,z:!!n[4],alt:!!n[5],zero:!!n[6],width:n[7]?+n[7]:0,group:n[8]||null,prec:n[9]===void 0?null:n[9]===""?-1:+n[9],fgroup:n[10]||null,type:n[11]||""};if(r.prec===-1){if(!r.fgroup)throw c("ValueError","Format specifier missing precision");r.prec=null}if(r.zero&&r.fill===null&&(r.fill="0"),r.fill===null&&(r.fill=" "),r.width>4e6||r.prec!==null&&r.prec>4e6)throw c("ValueError","Too many decimal digits in format string");return r}function di(e,t,n,r){const s=$e(e);if(s>=t)return e;const i=t-s;if(r==="<")return e+n.repeat(i);if(r==="^"){const o=i>>1;return n.repeat(o)+e+n.repeat(i-o)}return n.repeat(i)+e}function nf(e,t,n,r){let s="",i=0,o=e.length;for(;;){if(o>0){i===n&&(s=t+s,i=0),s=e[--o]+s,i++;continue}if(s.length>=r)break;if(i===n&&(s=t+s,i=0,s.length>=r)){s="0"+s;break}s="0"+s,i++}return s}function rf(e,t,n,r,s,i){if(i==="="){const o=t.length+n.length+r.length+$e(s);return t+n+(e.width>o?e.fill.repeat(e.width-o):"")+r+s}return di(t+n+r+s,e.width,e.fill,i)}const pi=(e,t)=>e?"-":t.sign==="+"?"+":t.sign===" "?" ":"";function Cr(e,t){const[n,r]=ao(e);let s=n,i=1n;r>0?s<<=BigInt(r):r<0&&(i<<=BigInt(-r)),t>0?s*=10n**BigInt(t):t<0&&(i*=10n**BigInt(-t));let o=s/i;const a=(s-o*i)*2n;return(a>i||a===i&&o&1n)&&(o+=1n),o}function Lc(e){it.setFloat64(0,e);const t=it.getUint32(0),n=it.getUint32(4),r=t>>>20&2047,s=(r||1)-1075;if(n!==0)return s+31-Math.clz32(n&-n);const i=t&1048575|(r?1048576:0);return s+63-Math.clz32(i&-i)}function sf(e,t){let n=Math.floor(Math.log10(e));const r=10n**BigInt(t),s=r/10n;let i=Cr(e,t-1-n);return i>=r?(n++,i=Cr(e,t-1-n)):i<s&&(n--,i=Cr(e,t-1-n),i>=r&&(n++,i=Cr(e,t-1-n))),[i.toString(),n+1]}function mi(e,t,n){let r;if(e<1e21&&t<=100&&(e===0||Lc(e)!==-(t+1)))r=e.toFixed(t);else{const s=Cr(e,t).toString().padStart(t+1,"0");r=t>0?s.slice(0,s.length-t)+"."+s.slice(s.length-t):s}return n&&t===0?r+".":r}const of=e=>"e"+(e<0?"-":"+")+String(Math.abs(e)).padStart(2,"0");function zo(e,t,n){let r,s=0;if(e===0)r="0".repeat(t+1);else{const i=sf(e,t+1);r=i[0],s=i[1]-1}return r[0]+(t>0?"."+r.slice(1):n?".":"")+of(s)}function ms(e,t,n,r){t===0&&(t=1);let s="0",i=1;return e!==0&&([s,i]=sf(e,t)),s=n?s.padEnd(t,"0"):s.replace(/0+$/,"")||"0",i<=-4||i>(r?t-1:t)?s[0]+(s.length>1?"."+s.slice(1):n?".":"")+of(i-1):i<=0?"0."+"0".repeat(-i)+s:i>=s.length?s+"0".repeat(i-s.length)+(n?".":r?".0":""):s.slice(0,i)+"."+s.slice(i)}function vn(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=Me(e.cls,"__format__");if(n!==void 0&&!n.dflt){const r=z(n,e,[t]);if(typeof r!="string")throw c("TypeError",`__format__ must return a str, not ${k(r)}`);return r}}switch(typeof e){case"string":return t===""?e:zc(e,t);case"bigint":return t===""?br(e):af(e,t,"int");case"boolean":return t===""?e?"True":"False":af(e?1n:0n,t,"bool");case"number":return t===""?rn(e):lf(e,_i(t,"float"))}if(t==="")return ie(e);if(e instanceof ge)return vn(e.v,t);if(e instanceof q)return Pc(e,t);throw c("TypeError",`unsupported format string passed to ${k(e)}.__format__`)}function zc(e,t){const n=_i(t,"str");if(n.type&&n.type!=="s")throw c("ValueError",`Unknown format code '${n.type}' for object of type 'str'`);if(n.sign)throw c("ValueError","Sign not allowed in string format specifier");if(n.alt)throw c("ValueError","Alternate form (#) not allowed in string format specifier");if(n.z)throw c("ValueError","Negative zero coercion (z) not allowed in format specifier");if(n.align==="=")throw c("ValueError","'=' alignment not allowed in string format specifier");if(n.group)throw c("ValueError",`Cannot specify '${n.group}' with 's'.`);return di(n.prec!==null?hi(e,0,n.prec):e,n.width,n.fill,n.align||"<")}const Bc={b:2,o:8,x:16,X:16,d:10,n:10,"":10};function af(e,t,n){const r=_i(t,n),s=r.type;if(s&&"eEfFgG%".includes(s))return lf(ut(e),r);if(s==="s")throw c("ValueError",`Unknown format code 's' for object of type '${n}'`);if(r.prec!==null)throw c("ValueError","Precision not allowed in integer format specifier");if(r.z)throw c("ValueError","Negative zero coercion (z) not allowed in integer format specifier");if(r.group&&(s==="c"||s==="n"||r.group===","&&s&&"boxX".includes(s)))throw c("ValueError",`Cannot specify '${r.group}' with '${s}'.`);const i=r.align||(r.zero?"=":">");if(s==="c"){if(r.sign)throw c("ValueError","Sign not allowed with integer format specifier 'c'");if(r.alt)throw c("ValueError","Alternate form (#) not allowed with integer format specifier 'c'");if(e<0n||e>0x10ffffn)throw c("OverflowError","%c arg not in range(0x110000)");return di(String.fromCodePoint(Number(e)),r.width,r.fill,i==="="?">":i)}const o=Bc[s],a=e<0n,l=a?-e:e;let u=o===10?br(l):l.toString(o);s==="X"&&(u=u.toUpperCase());const f=pi(a,r),_=r.alt&&o!==10?"0"+s:"";return r.group&&(u=nf(u,r.group,o===10?3:4,r.fill==="0"&&i==="="?r.width-f.length-_.length:0)),rf(r,f,_,u,"",i)}function lf(e,t){const n=t.type,r=t.prec;if(n&&"bcdoxXs".includes(n))throw c("ValueError",`Unknown format code '${n}' for object of type 'float'`);if(t.group&&n==="n")throw c("ValueError",`Cannot specify '${t.group}' with 'n'.`);let s=e<0||Object.is(e,-0),i;const o=Math.abs(e);if(!Number.isFinite(e))i=Number.isNaN(e)?"nan":"inf",Number.isNaN(e)&&(s=!1),(n==="E"||n==="F"||n==="G")&&(i=i.toUpperCase()),n==="%"&&(i+="%");else switch(n){case"f":case"F":i=mi(o,r===null?6:r,t.alt);break;case"%":i=mi(o*100,r===null?6:r,t.alt)+"%";break;case"e":case"E":i=zo(o,r===null?6:r,t.alt),n==="E"&&(i=i.toUpperCase());break;case"g":case"G":case"n":i=ms(o,r===null?6:r,t.alt,!1),n==="G"&&(i=i.toUpperCase());break;default:i=r===null?rn(o):ms(o,r,t.alt,!0)}s&&t.z&&!/[1-9]/.test(i)&&(s=!1);const a=pi(s,t),l=t.align||(t.zero?"=":">"),u=/^(\d*)([\s\S]*)$/.exec(i);let f=u[1],_=u[2];return t.fgroup&&(_=_.replace(/^\.(\d+)/,(d,h)=>"."+h.replace(/(\d{3})(?=\d)/g,"$1"+t.fgroup))),t.group&&f&&(f=nf(f,t.group,3,t.fill==="0"&&l==="="?t.width-a.length-_.length:0)),rf(t,a,"",f,_,l)}function Pc(e,t){if(t==="")return ja(e);const n=_i(t,"complex"),r=n.type;if(n.zero)throw c("ValueError","Zero padding is not allowed in complex format specifier");if(n.align==="=")throw c("ValueError","'=' alignment flag is not allowed in complex format specifier");if(r&&!"eEfFgGn".includes(r))throw c("ValueError",`Unknown format code '${r}' for object of type 'complex'`);const s=n.prec===null?6:n.prec,i=u=>{const f=Math.abs(u);return Number.isNaN(u)?"nan":f===1/0?"inf":r?r==="f"||r==="F"?mi(f,s,n.alt):r==="e"||r==="E"?zo(f,s,n.alt):ms(f,s,n.alt,!1):n.prec===null?eo(f):ms(f,n.prec,n.alt,!1)},o=u=>(u<0||Object.is(u,-0))&&!Number.isNaN(u),a=!r&&e.re===0&&!Object.is(e.re,-0);let l=a?"":pi(o(e.re),n)+i(e.re);return l+=(o(e.im)?"-":a?pi(!1,n):"+")+i(e.im)+"j",!r&&!a&&(l="("+l+")"),(r==="E"||r==="F"||r==="G")&&(l=l.toUpperCase()),di(l,n.width,n.fill,n.align||">")}function Bo(e,t,n){const r=t instanceof w,s=r?t.items:null,i=!r&&(t instanceof $||Array.isArray(t)||t instanceof Te||t instanceof C||me(t)&&F(t.cls,"__getitem__")!==void 0);let o=0,a="",l=0;const u=e.length,f=()=>{if(r){if(o>=s.length)throw c("TypeError","not enough arguments for format string");return s[o++]}if(o>0)throw c("TypeError","not enough arguments for format string");return o=1,t};for(;l<u;){const _=e.indexOf("%",l);if(_<0){a+=e.slice(l);break}if(a+=e.slice(l,_),l=_+1,l>=u)throw c("ValueError","incomplete format");let d,h=!1;if(e[l]==="("){if(!i)throw c("TypeError","format requires a mapping");let O=1,M=l+1;for(;M<u&&O;)e[M]==="("?O++:e[M]===")"&&O--,M++;if(O)throw c("ValueError","incomplete format key");const G=e.slice(l+1,M-1);d=we(t,n?new C(Array.from(G,Ee=>Ee.charCodeAt(0)),!1):G),h=!0,l=M}let b="";for(;l<u&&"-+ #0".includes(e[l]);)b+=e[l++];let E=0;if(e[l]==="*"){const O=de(f());if(!ae(O))throw c("TypeError","* wants int");E=Number(W(O)),E<0&&(b+="-",E=-E),l++}else{const O=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;l>O&&(E=+e.slice(O,l))}let N=null;if(e[l]===".")if(l++,e[l]==="*"){const O=de(f());if(!ae(O))throw c("TypeError","* wants int");N=Math.max(0,Number(W(O))),l++}else{const O=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;N=l>O?+e.slice(O,l):0}for(;l<u&&"hlL".includes(e[l]);)l++;if(l>=u)throw c("ValueError","incomplete format");const y=e[l++];if(y==="%"){a+="%";continue}h||(d=f()),a+=jc(y,d,b,E,N,n,l-1)}if(r&&o<s.length||!r&&!i&&o===0)throw c("TypeError",`not all arguments converted during ${n?"bytes":"string"} formatting`);return a}function jc(e,t,n,r,s,i,o){const a=n.includes("-"),l=n.includes("0")&&!a,u=n.includes("+"),f=n.includes(" "),_=n.includes("#");let d,h="",b="";t instanceof ge&&!"sra".includes(e)&&(t=t.v);const E=y=>{const O=r-$e(y);return O>0?a?y+" ".repeat(O):" ".repeat(O)+y:y};switch(e){case"s":case"r":case"a":case"b":{if(i&&(e==="s"||e==="b")){if(!(t instanceof C))throw c("TypeError",`%b requires a bytes-like object, or an object that implements __bytes__, not '${k(t)}'`);d=qe(t.a)}else{if(e==="b")throw c("ValueError",`unsupported format character 'b' (0x62) at index ${o}`);d=e==="s"?ie(t):Ir(t)}return e==="r"&&!i&&(d=Z(t)),s!==null&&(d=hi(d,0,s)),E(d)}case"c":{if(ae(t)){const y=W(t);if(y<0n||y>(i?255n:0x10ffffn))throw c("OverflowError",`%c arg not in range(${i?256:"0x110000"})`);d=String.fromCodePoint(Number(y))}else if(typeof t=="string"&&!i&&$e(t)===1)d=t;else if(i&&t instanceof C&&t.a.length===1)d=String.fromCharCode(t.a[0]);else throw c("TypeError",i?"%c requires an integer in range(256) or a single byte":`%c requires an int or a unicode character, not ${typeof t=="string"?"a string of length "+$e(t):k(t)}`);return E(d)}case"d":case"i":case"u":case"x":case"X":case"o":{let y=null;if(ae(t))y=W(t);else if(typeof t=="number"&&"diu".includes(e)){if(!Number.isFinite(t))throw c(Number.isNaN(t)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(t)?"NaN":"infinity"} to integer`);y=BigInt(Math.trunc(t))}else if(me(t)&&(y=Re(t),y===null&&"diu".includes(e))){const G=F(t.cls,"__int__");G!==void 0&&(y=W(z(G,t,[])))}if(y===null)throw c("TypeError",`%${e} format: ${"diu".includes(e)?"a real number":"an integer"} is required, not ${k(t)}`);const O=y<0n,M=O?-y:y;d=e==="x"?M.toString(16):e==="X"?M.toString(16).toUpperCase():e==="o"?M.toString(8):br(M),s!==null&&d.length<s&&(d="0".repeat(s-d.length)+d),_&&"xXo".includes(e)&&(b="0"+e),h=O?"-":u?"+":f?" ":"";break}case"e":case"E":case"f":case"F":case"g":case"G":{let y;if(typeof t=="number")y=t;else if(ye(t))y=ut(t);else if(me(t)&&F(t.cls,"__float__")!==void 0)y=ut(z(F(t.cls,"__float__"),t,[]));else throw c("TypeError",`must be real number, not ${k(t)}`);const O=s===null?6:s,M=Math.abs(y);Number.isFinite(y)?e==="f"||e==="F"?d=mi(M,O,_):e==="e"||e==="E"?d=zo(M,O,_):d=ms(M,O,_,!1):d=Number.isNaN(y)?"nan":"inf",(e==="E"||e==="F"||e==="G")&&(d=d.toUpperCase()),h=(y<0||Object.is(y,-0))&&!Number.isNaN(y)?"-":u?"+":f?" ":"";break}default:throw c("ValueError",`unsupported format character '${e}' (0x${e.codePointAt(0).toString(16)}) at index ${o}`)}const N=h.length+b.length+d.length;return r<=N?h+b+d:a?h+b+d+" ".repeat(r-N):l?h+b+"0".repeat(r-N)+d:" ".repeat(r-N)+h+b+d}function Po(e,t,n,r,s){if(s===void 0&&(s=2),s<0)throw c("ValueError","Max string recursion exceeded");const i={auto:0,mode:0};let o="",a=0;const l=e.length;for(;a<l;){const u=e[a];if(u==="{"){if(e[a+1]==="{"){o+="{",a+=2;continue}let f=a+1,_=1,d=!1;for(;f<l;f++){const h=e[f];if(d){h==="]"&&(d=!1);continue}if(h==="[")d=!0;else if(h==="{")_++;else if(h==="}"&&--_===0)break}if(f>=l)throw c("ValueError","expected '}' before end of string");o+=Vc(e.slice(a+1,f),t,n,r,i,s),a=f+1}else if(u==="}"){if(e[a+1]==="}"){o+="}",a+=2;continue}throw c("ValueError","Single '}' encountered in format string")}else{const f=e.slice(a).search(/[{}]/);if(f<0){o+=e.slice(a);break}o+=e.slice(a,a+f),a+=f}}return o}function Vc(e,t,n,r,s,i){let o=0;const a=e.length;for(;o<a&&e[o]!=="!"&&e[o]!==":";){if(e[o]==="[")for(;o<a&&e[o]!=="]";)o++;o++}const l=e.slice(0,Math.min(o,a));let u=null,f="";if(o<a&&e[o]==="!"){if(o+1>=a)throw c("ValueError","end of string while looking for conversion specifier");if(u=e[o+1],o+2<a&&e[o+2]!==":")throw c("ValueError","expected ':' after conversion specifier");o+=2}o<a&&e[o]===":"&&(f=e.slice(o+1));const _=/^([^.[]*)([\s\S]*)$/.exec(l),d=_[1];let h;if(d===""){if(s.mode===2)throw c("ValueError","cannot switch from manual field specification to automatic field numbering");s.mode=1;const E=s.auto++;if(E>=t.length)throw c("IndexError",`Replacement index ${E} out of range for positional args tuple`);h=t[E]}else if(/^\d+$/.test(d)){if(s.mode===1)throw c("ValueError","cannot switch from automatic field numbering to manual field specification");s.mode=2;const E=+d;if(E>=t.length)throw c("IndexError",`Replacement index ${E} out of range for positional args tuple`);h=t[E]}else if(r!==null)h=we(r,d);else if(h=n!==null?n[d]:void 0,h===void 0)throw It(d);let b=_[2];for(;b;){let E;if(E=/^\.([^.[]+)/.exec(b))h=et(h,E[1]);else if(E=/^\[([^\]]+)\]/.exec(b))h=we(h,/^\d+$/.test(E[1])?BigInt(E[1]):E[1]);else throw c("ValueError",b[0]==="."?"Empty attribute in format string":"Missing ']' in format string");b=b.slice(E[0].length)}if(u!==null)if(u==="r")h=Z(h);else if(u==="s")h=ie(h);else if(u==="a")h=Ir(h);else throw c("ValueError",`Unknown conversion specifier ${u}`);return f.includes("{")&&(f=Po(f,t,n,r,i-1)),vn(h,f)}function x(e,t,n,r){const s=t.length;if(s>=n&&s<=r)return;if(n===r&&r<2&&!p[e])throw c("TypeError",`${e}() takes ${n?"exactly one argument":"no arguments"} (${s} given)`);const i=s<n?n:r;throw c("TypeError",`${e.slice(e.lastIndexOf(".")+1)} expected ${n===r?"":s<n?"at least ":"at most "}${i} argument${i>1?"s":""}, got ${s}`)}function Y(e,t,n,r,s,i=0,o=r.length){const a=t.length+(n===P?0:Object.keys(n).length);if(a>r.length)throw c("TypeError",`${e}() takes at most ${r.length} ${t.length?"":"keyword "}argument${r.length===1?"":"s"} (${a} given)`);if(t.length>o)throw c("TypeError",`${e}() takes ${(s||0)<o?"at most":"exactly"} ${o} positional argument${o===1?"":"s"} (${t.length} given)`);if(t.length<i)throw c("TypeError",`${e}() takes ${i<r.length?"at least":"exactly"} ${i} positional argument${i===1?"":"s"} (${t.length} given)`);const l=t.slice();let u=null;if(l.length=r.length,n!==P)for(const f in n){const _=r.indexOf(f);if(_<i){u=f;continue}if(l[_]!==void 0)throw c("TypeError",`argument for ${e}() given by name ('${f}') and position (${_+1})`);l[_]=n[f]}for(let f=0;f<(s||0);f++)if(l[f]===void 0)throw c("TypeError",`${e}() missing required argument '${r[f]}' (pos ${f+1})`);if(u!==null)throw Yt(e,u,r.slice(i));return l}const Oe=(e,t)=>{if(typeof e!="string")throw c("TypeError",`${t} must be str, not ${k(e)}`);return e};function re(e){if(typeof e=="bigint")return e>9007199254740991n?9007199254740991:e<-9007199254740991n?-9007199254740991:Number(e);const t=Re(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);return re(t)}const kd=re;function hi(e,t,n){const r=nn(e);return r?r.slice(t,Math.max(t,n)).join(""):e.slice(t,Math.max(t,n))}const jo=(e,t)=>{const n=nn(e);return n?n.slice(0,t).join("").length:t},ff=(e,t)=>nn(e)?Array.from(e.slice(0,t)).length:t;function vr(e,t,n){let r=t.length>n&&t[n]!==null?re(t[n]):0,s=t.length>n+1&&t[n+1]!==null?re(t[n+1]):e;return s>e?s=e:s<0&&(s+=e,s<0&&(s=0)),r<0&&(r+=e,r<0&&(r=0)),[r,s]}function qn(e,t,n,r){x(n,t,1,3);const s=t[0];if(typeof s!="string")throw c("TypeError",`${n}() argument 1 must be str, not ${k(s)}`);const i=$e(e),[o,a]=vr(i,t,1);if(o>i||a-o<$e(s))return-1;const l=jo(e,o),u=jo(e,a),f=r?e.lastIndexOf(s,u-s.length):e.indexOf(s,l);return f<0||f<l||f+s.length>u?-1:ff(e,f)}function uf(e,t){x("count",t,1,3);const n=t[0];if(typeof n!="string")throw c("TypeError",`count() argument 1 must be str, not ${k(n)}`);const r=$e(e),[s,i]=vr(r,t,1);if(s>r||i-s<$e(n))return 0n;if(n==="")return BigInt(i-s+1);const o=s===0&&i===r?e:hi(e,s,i);let a=0,l=0;for(;(l=o.indexOf(n,l))>=0;)a++,l+=n.length;return BigInt(a)}function cf(e,t,n,r){x(n,t,1,3);const s=$e(e),[i,o]=vr(s,t,1),a=t[0]instanceof w?t[0].items.map(de):[t[0]];for(const l of a){if(typeof l!="string")throw c("TypeError",`${n} first arg must be str or a tuple of str, not ${k(l)}`);if(i>s||o-i<$e(l))continue;const u=i===0&&o===s?e:hi(e,i,o);if(r?u.endsWith(l):u.startsWith(l))return!0}return!1}const Fn="\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",Uc=new RegExp(`[${Fn}]+`),Dn=new RegExp(`^[${Fn}]+|[${Fn}]+$`,"g"),gi=new RegExp(`[${Fn}]`),Wc=new RegExp(`^[${Fn}]+$`);function Gc(e,t,n){if(t<0){const o=e.replace(Dn,"");return o===""?[]:o.split(Uc)}const r=[],s=e.length;if(!n){let o=0;for(;;){for(;o<s&&gi.test(e[o]);)o++;if(o>=s)break;if(r.length===t){r.push(e.slice(o).replace(Dn,""));break}let a=o;for(;a<s&&!gi.test(e[a]);)a++;r.push(e.slice(o,a)),o=a}return r}let i=s;for(;;){for(;i>0&&gi.test(e[i-1]);)i--;if(i<=0)break;if(r.length===t){r.push(e.slice(0,i).replace(Dn,""));break}let o=i;for(;o>0&&!gi.test(e[o-1]);)o--;r.push(e.slice(o,i)),i=o}return r.reverse()}function _f(e,t,n,r){const[s,i]=Y(r?"rsplit":"split",t,n,["sep","maxsplit"]),o=i==null?-1:re(i);if(s==null)return Gc(e,o,r);if(typeof s!="string")throw c("TypeError",`must be str or None, not ${k(s)}`);if(s==="")throw c("ValueError","empty separator");if(o<0)return e.split(s);const a=[];if(!r){let u=0;for(;a.length<o;){const f=e.indexOf(s,u);if(f<0)break;a.push(e.slice(u,f)),u=f+s.length}return a.push(e.slice(u)),a}let l=e.length;for(;a.length<o&&l-s.length>=0;){const u=e.lastIndexOf(s,l-s.length);if(u<0)break;a.push(e.slice(u+s.length,l)),l=u}return a.push(e.slice(0,l)),a.reverse()}function Vo(e,t,n,r){if(t==null)return n&&r?e.replace(Dn,""):n?e.replace(new RegExp(`^[${Fn}]+`),""):e.replace(new RegExp(`[${Fn}]+$`),"");if(typeof t!="string")throw c("TypeError","strip arg must be None or str");const s=new Set(Array.from(t)),i=Array.from(e);let o=0,a=i.length;if(n)for(;o<a&&s.has(i[o]);)o++;if(r)for(;a>o&&s.has(i[a-1]);)a--;return o===0&&a===i.length?e:i.slice(o,a).join("")}function Kc(e,t){const n=[],r=e.length;let s=0,i=0;for(;s<r;){const o=e.charCodeAt(s);let a=0;o===13?a=e.charCodeAt(s+1)===10?2:1:(o===10||o===11||o===12||o===28||o===29||o===30||o===133||o===8232||o===8233)&&(a=1),a?(n.push(e.slice(i,t?s+a:s)),s+=a,i=s):s++}return i<r&&n.push(e.slice(i)),n}function Hc(e,t,n,r){if(r===0)return e;if(t===""){const o=Array.from(e);return r<0||r>o.length?n+o.join(n)+(o.length?n:""):n+o.slice(0,r).join(n)+o.slice(r).join("")}if(r<0)return e.split(t).join(n);let s="",i=0;for(;r-- >0;){const o=e.indexOf(t,i);if(o<0)break;s+=e.slice(i,o)+n,i=o+t.length}return s+e.slice(i)}function Uo(e){if(typeof e!="string")throw c("TypeError",`The fill character must be a unicode character, not ${k(e)}`);if($e(e)!==1)throw c("TypeError","The fill character must be exactly one character long");return e}function Yc(e,t){let n="",r=0;for(const s of e)if(s==="	"){if(t>0){const i=t-r%t;n+=" ".repeat(i),r+=i}}else n+=s,r=s===`
`||s==="\r"?0:r+1;return n}const Xc=/[\p{Lowercase}\p{Uppercase}\p{Lt}]/u,Wo=/[\p{Uppercase}\p{Lt}]/u,Go=/\p{Lowercase}/u,Zc={ǆ:"ǅ",Ǆ:"ǅ",ǉ:"ǈ",Ǉ:"ǈ",ǌ:"ǋ",Ǌ:"ǋ",ǳ:"ǲ",Ǳ:"ǲ",ß:"Ss",ﬀ:"Ff",ﬁ:"Fi",ﬂ:"Fl",ﬃ:"Ffi",ﬄ:"Ffl",ﬅ:"St",ﬆ:"St"},df=e=>Zc[e]||e.toUpperCase();function Jc(e){if(/^[\x00-\x7f]*$/.test(e))return e.toLowerCase().replace(/(^|[^a-z])([a-z])/g,(r,s,i)=>s+i.toUpperCase());let t="",n=!1;for(const r of e){const s=Xc.test(r);t+=n?r.toLowerCase():df(r),n=s}return t}function Qc(e){let t=!1,n=!1;for(const r of e)if(Wo.test(r)){if(t)return!1;t=n=!0}else if(Go.test(r)){if(!t)return!1;t=n=!0}else t=!1;return n}const e_=/^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u,t_=/^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u,n_=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;function yi(e,t,n){if(t&&typeof t!="string")throw c("TypeError",`encode() argument 'encoding' must be str, not ${k(t)}`);const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"){const l=[];for(const u of e){let f=u.codePointAt(0);if(f>=55296&&f<=57343){if(s)throw c("UnicodeEncodeError",`'utf-8' codec can't encode character '\\u${f.toString(16)}': surrogates not allowed`);if(n==="ignore")continue;f=63}f<128?l.push(f):f<2048?l.push(192|f>>6,128|f&63):f<65536?l.push(224|f>>12,128|f>>6&63,128|f&63):l.push(240|f>>18,128|f>>12&63,128|f>>6&63,128|f&63)}return l}const i=r==="ascii"||r==="usascii"?128:r==="latin1"||r==="iso88591"||r==="l1"?256:0;if(!i)throw c("LookupError",`unknown encoding: ${t}`);const o=[];let a=0;for(const l of e){const u=l.codePointAt(0);if(u<i)o.push(u);else{if(s)throw c("UnicodeEncodeError",`'${i===128?"ascii":"latin-1"}' codec can't encode character ${st(l).replace(/^'|'$/g,"'")} in position ${a}: ordinal not in range(${i})`);n==="replace"?o.push(63):n!=="ignore"&&o.push(...Array.from(`\\x${u.toString(16)}`,f=>f.charCodeAt(0)))}a++}return o}function hs(e,t,n){if(t&&typeof t!="string")throw c("TypeError",`decode() argument 'encoding' must be str, not ${k(t)}`);const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"||r==="utf8sig"){let i="",o=r==="utf8sig"&&e[0]===239&&e[1]===187&&e[2]===191?3:0;for(;o<e.length;){const a=e[o];let l=-1,u=0;if(a<128?(l=a,u=1):a>=194&&a<224&&(e[o+1]&192)===128?(l=(a&31)<<6|e[o+1]&63,u=2):a>=224&&a<240&&(e[o+1]&192)===128&&(e[o+2]&192)===128?(l=(a&15)<<12|(e[o+1]&63)<<6|e[o+2]&63,u=3,(l<2048||l>=55296&&l<=57343)&&(l=-1)):a>=240&&a<245&&(e[o+1]&192)===128&&(e[o+2]&192)===128&&(e[o+3]&192)===128&&(l=(a&7)<<18|(e[o+1]&63)<<12|(e[o+2]&63)<<6|e[o+3]&63,u=4,(l<65536||l>1114111)&&(l=-1)),l<0){if(s)throw c("UnicodeDecodeError",`'utf-8' codec can't decode byte 0x${a.toString(16).padStart(2,"0")} in position ${o}: invalid start byte`);n==="replace"&&(i+="�"),o++;continue}i+=String.fromCodePoint(l),o+=u}return i}if(r==="ascii"||r==="usascii"){let i="";for(let o=0;o<e.length;o++)if(e[o]<128)i+=String.fromCharCode(e[o]);else{if(s)throw c("UnicodeDecodeError",`'ascii' codec can't decode byte 0x${e[o].toString(16)} in position ${o}: ordinal not in range(128)`);n==="replace"&&(i+="�")}return i}if(r==="latin1"||r==="iso88591"||r==="l1")return qe(e);throw c("LookupError",`unknown encoding: ${t}`)}function pf(e){const t=new $;if(e.length===1){if(!(e[0]instanceof $))throw c("TypeError","if you give only one argument to maketrans it must be a dict");for(const[s,i]of e[0].m.values()){const o=de(s);if(typeof o=="string"){if($e(o)!==1)throw c("ValueError","string keys in translate table must be of length 1");be(t,BigInt(o.codePointAt(0)),i)}else if(ae(o))be(t,W(o),i);else throw c("TypeError","keys in translate table must be strings or integers")}return t}x("maketrans",e,1,3);const n=Array.from(Oe(e[0],"maketrans() argument 1")),r=Array.from(Oe(e[1],"maketrans() argument 2"));if(n.length!==r.length)throw c("ValueError","the first two maketrans arguments must have equal length");for(let s=0;s<n.length;s++)be(t,BigInt(n[s].codePointAt(0)),BigInt(r[s].codePointAt(0)));if(e.length>2)for(const s of Oe(e[2],"maketrans() argument 3"))be(t,BigInt(s.codePointAt(0)),null);return t}function r_(e,t){let n="";for(const r of e){let s;try{s=de(we(t,BigInt(r.codePointAt(0))))}catch(i){if(i instanceof ue&&Ze(i,p.LookupError)){n+=r;continue}throw i}if(s!==null)if(typeof s=="string")n+=s;else if(ae(s))n+=String.fromCodePoint(Number(W(s)));else throw c("TypeError","character mapping must return integer, None or str")}return n}const gs={split:(e,t,n)=>_f(e,t,n,!1),rsplit:(e,t,n)=>_f(e,t,n,!0),splitlines:(e,t,n)=>{const[r]=Y("splitlines",t,n,["keepends"]);return Kc(e,r!==void 0&&V(r))},strip:(e,t)=>(x("strip",t,0,1),Vo(e,t[0],!0,!0)),lstrip:(e,t)=>(x("lstrip",t,0,1),Vo(e,t[0],!0,!1)),rstrip:(e,t)=>(x("rstrip",t,0,1),Vo(e,t[0],!1,!0)),lower:(e,t)=>(x("str.lower",t,0,0),e.toLowerCase()),upper:(e,t)=>(x("str.upper",t,0,0),e.toUpperCase()),casefold:(e,t)=>(x("str.casefold",t,0,0),/^[\x00-\x7f]*$/.test(e)?e.toLowerCase():e.toUpperCase().toLowerCase()),title:(e,t)=>(x("str.title",t,0,0),Jc(e)),capitalize:(e,t)=>{if(x("str.capitalize",t,0,0),!e)return e;const n=String.fromCodePoint(e.codePointAt(0));return df(n)+e.slice(n.length).toLowerCase()},swapcase:(e,t)=>{x("str.swapcase",t,0,0);let n="";for(const r of e)n+=Wo.test(r)?r.toLowerCase():Go.test(r)?r.toUpperCase():r;return n},isdigit:e=>e!==""&&e_.test(e),isnumeric:e=>e!==""&&t_.test(e),isdecimal:e=>/^\p{Nd}+$/u.test(e),isalpha:e=>/^\p{L}+$/u.test(e),isalnum:e=>/^[\p{L}\p{N}]+$/u.test(e),isascii:e=>/^[\x00-\x7f]*$/.test(e),isspace:e=>Wc.test(e),isupper:e=>/\p{Uppercase}/u.test(e)&&!/[\p{Lowercase}\p{Lt}]/u.test(e),islower:e=>Go.test(e)&&!Wo.test(e),istitle:e=>Qc(e),isidentifier:e=>n_.test(e),isprintable:e=>!/[\p{C}\p{Z}]/u.test(e.replace(/ /g,"")),startswith:(e,t)=>cf(e,t,"startswith",!1),endswith:(e,t)=>cf(e,t,"endswith",!0),removeprefix:(e,t)=>{x("str.removeprefix",t,1,1);const n=Oe(t[0],"removeprefix() argument");return n&&e.startsWith(n)?e.slice(n.length):e},removesuffix:(e,t)=>{x("str.removesuffix",t,1,1);const n=Oe(t[0],"removesuffix() argument");return n&&e.endsWith(n)?e.slice(0,e.length-n.length):e},replace:(e,t,n)=>{const[r,s,i]=Y("replace",t,n,["old","new","count"],2,2);if(typeof r!="string")throw c("TypeError",`replace() argument 1 must be str, not ${k(r)}`);if(typeof s!="string")throw c("TypeError",`replace() argument 2 must be str, not ${k(s)}`);return Hc(e,r,s,i===void 0?-1:re(i))},find:(e,t)=>BigInt(qn(e,t,"find",!1)),rfind:(e,t)=>BigInt(qn(e,t,"rfind",!0)),index:(e,t)=>{const n=qn(e,t,"index",!1);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},rindex:(e,t)=>{const n=qn(e,t,"rindex",!0);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},count:(e,t)=>uf(e,t),join:(e,t)=>{x("str.join",t,1,1);let n;try{n=ei(t[0])}catch(r){throw r instanceof ue&&r.message===`'${k(t[0])}' object is not iterable`?c("TypeError","can only join an iterable"):r}yn&&(n=n.map(de));for(let r=0;r<n.length;r++)if(typeof n[r]!="string")throw c("TypeError",`sequence item ${r}: expected str instance, ${k(n[r])} found`);return n.join(e)},partition:(e,t)=>{x("str.partition",t,1,1);const n=Oe(t[0],"partition() argument");if(!n)throw c("ValueError","empty separator");const r=e.indexOf(n);return new w(r<0?[e,"",""]:[e.slice(0,r),n,e.slice(r+n.length)])},rpartition:(e,t)=>{x("str.rpartition",t,1,1);const n=Oe(t[0],"rpartition() argument");if(!n)throw c("ValueError","empty separator");const r=e.lastIndexOf(n);return new w(r<0?["","",e]:[e.slice(0,r),n,e.slice(r+n.length)])},zfill:(e,t)=>{x("str.zfill",t,1,1);const n=re(t[0]),r=$e(e);if(r>=n)return e;const s=e[0]==="+"||e[0]==="-"?e[0]:"";return s+"0".repeat(n-r)+e.slice(s.length)},rjust:(e,t)=>{x("rjust",t,1,2);const n=re(t[0]),r=t.length>1?Uo(t[1]):" ",s=$e(e);return s>=n?e:r.repeat(n-s)+e},ljust:(e,t)=>{x("ljust",t,1,2);const n=re(t[0]),r=t.length>1?Uo(t[1]):" ",s=$e(e);return s>=n?e:e+r.repeat(n-s)},center:(e,t)=>{x("center",t,1,2);const n=re(t[0]),r=t.length>1?Uo(t[1]):" ",s=$e(e);if(s>=n)return e;const i=n-s,o=(i>>1)+(i&n&1);return r.repeat(o)+e+r.repeat(i-o)},expandtabs:(e,t,n)=>{const[r]=Y("expandtabs",t,n,["tabsize"]);return Yc(e,r===void 0?8:re(r))},encode:(e,t,n)=>{const[r,s]=Y("encode",t,n,["encoding","errors"]);return new C(yi(e,r,s),!1)},format:(e,t,n)=>Po(e,t,n,null),format_map:(e,t)=>(x("str.format_map",t,1,1),Po(e,[],null,t[0])),translate:(e,t)=>(x("str.translate",t,1,1),r_(e,t[0])),maketrans:(e,t)=>pf(t)};function Tt(e,t){return e===t||Ue(e,t)}function Ko(e,t,n){x("index",t,1,3);const[r,s]=vr(e.length,t,1);for(let i=r;i<s&&i<e.length;i++)if(Tt(e[i],t[0]))return Wt(i-r),BigInt(i);throw Wt(Math.max(0,Math.min(s,e.length)-r)),c("ValueError",`${n}.index(x): x not in ${n}`)}function Ho(e,t){let n=0;Wt(e.length);for(let r=0;r<e.length;r++)Tt(e[r],t)&&n++;return BigInt(n)}function wi(e,t,n){const r=e.slice();e.length=0;try{const s=t!=null,i=s?r.map(u=>L(t,[u],null)):r;n&&(i.reverse(),s&&r.reverse());let o=null;const a=i.length;if(a>1){let u=typeof i[0];for(let _=1;_<a&&u!=="mixed";_++){const d=typeof i[_];d!==u&&(u=(d==="bigint"||d==="number")&&(u==="bigint"||u==="number")?"num":"mixed")}const f=u==="bigint"||u==="number"||u==="num"||u==="string";s?(o=Array.from(i,(_,d)=>d),o.sort(f?(_,d)=>i[_]<i[d]?-1:0:(_,d)=>Un("<",i[_],i[d])?-1:0)):i.sort(f?(_,d)=>_<d?-1:0:(_,d)=>Un("<",_,d)?-1:0)}if(e.length)throw c("ValueError","list modified during sort");const l=o?o.map(u=>r[u]):s?r:i;n&&l.reverse();for(let u=0;u<l.length;u++)e.push(l[u])}catch(s){if(!e.length)for(const i of r)e.push(i);throw s}}function mf(e,t,n){if(t.length)throw c("TypeError",`${e}() takes no positional arguments`);let r=null,s=!1;for(const i in n)if(i==="key")r=n.key;else if(i==="reverse")s=V(n.reverse);else throw Yt(e,i,["key","reverse"]);return[r,s]}const hf={append:(e,t)=>(t.length!==1&&x("list.append",t,1,1),e.push(t[0]),null),extend:(e,t)=>{x("list.extend",t,1,1);const n=In(t[0]);for(let r=0,s=n.length;r<s;r++)e.push(n[r]);return null},insert:(e,t)=>{x("insert",t,2,2);let n=re(t[0]);return n<0?(n+=e.length,n<0&&(n=0)):n>e.length&&(n=e.length),e.splice(n,0,t[1]),null},pop:(e,t)=>{if(x("pop",t,0,1),!e.length)throw c("IndexError","pop from empty list");if(!t.length)return e.pop();let n=re(t[0]);if(n<0&&(n+=e.length),n<0||n>=e.length)throw c("IndexError","pop index out of range");return n===e.length-1?e.pop():e.splice(n,1)[0]},remove:(e,t)=>{x("list.remove",t,1,1);for(let n=0;n<e.length;n++)if(Tt(e[n],t[0]))return Wt(n),e.splice(n,1),null;throw Wt(e.length),c("ValueError","list.remove(x): x not in list")},index:(e,t)=>Ko(e,t,"list"),count:(e,t)=>(x("list.count",t,1,1),Ho(e,t[0])),sort:(e,t,n)=>{const[r,s]=mf("sort",t,n);return wi(e,r,s),null},reverse:(e,t)=>(x("list.reverse",t,0,0),e.reverse(),null),clear:(e,t)=>(x("list.clear",t,0,0),e.length=0,null),copy:(e,t)=>(x("list.copy",t,0,0),e.slice())},gf={index:(e,t)=>Ko(e.items,t,"tuple"),count:(e,t)=>(x("tuple.count",t,1,1),Ho(e.items,t[0]))};function qr(e,t,n,r){if(x(r,t,0,1),t.length){const s=t[0];if(s instanceof $||me(s)&&$r(s,"keys"))bt(e,s);else{const i=ee(s);let o=0;for(let a=i();a!==I;a=i(),o++){let l;try{l=Ao(a,2)}catch(u){throw u instanceof ue&&u.pyType==="TypeError"?c("TypeError",`cannot convert dictionary update sequence element #${o} to a sequence`):u}if(l.length!==2)throw c("ValueError",`dictionary update sequence element #${o} has length ${l.length}; 2 is required`);be(e,l[0],l[1])}}}for(const s in n)be(e,s,n[s])}const Yo={get:(e,t)=>{x("get",t,1,2);const n=ct(e,t[0]);return n!==void 0?n:t.length>1?t[1]:null},keys:(e,t)=>(x("dict.keys",t,0,0),new Ye(e,"keys")),values:(e,t)=>(x("dict.values",t,0,0),new Ye(e,"values")),items:(e,t)=>(x("dict.items",t,0,0),new Ye(e,"items")),pop:(e,t)=>{x("pop",t,1,2);const n=ct(e,t[0]);if(n===void 0){if(t.length>1)return t[1];throw It(t[0])}return xr(e,t[0]),n},popitem:(e,t)=>{if(x("dict.popitem",t,0,0),!e.m.size)throw It("popitem(): dictionary is empty");let n;for(const i of e.m.keys())n=i;const r=e.m.get(n),s=new w([r[0],r[1]]);return e.m.delete(n),s},setdefault:(e,t)=>{x("setdefault",t,1,2);const n=ct(e,t[0]);if(n!==void 0)return n;const r=t.length>1?t[1]:null;return be(e,t[0],r),r},update:(e,t,n)=>(qr(e,t,n,"update"),null),clear:(e,t)=>(x("dict.clear",t,0,0),e.m.clear(),e.m.hc&&e.m.hc.clear(),null),copy:(e,t)=>(x("dict.copy",t,0,0),on(e)),fromkeys:(e,t)=>yf(Ae(e),t),__reversed__:e=>{const t=[...e.m.values()].map(r=>r[0]).reverse();let n=0;return new Se(()=>n<t.length?t[n++]:I,"dict_reversekeyiterator")}};function yf(e,t){x("fromkeys",t,1,2);const n=t.length>1?t[1]:null,r=e===p.dict?new $:L(e,[],null),s=ee(t[0]);for(let i=s();i!==I;i=s())r instanceof $&&!r.cls?be(r,i,n):_t(r,i,n);return r}const wf={isdisjoint:(e,t)=>{x("dict_keys.isdisjoint",t,1,1);const n=ee(t[0]);for(let r=n();r!==I;r=n())if(xn(e,r))return!1;return!0}},bf=e=>e instanceof K?e:Hn(e,!1),ys={add:(e,t)=>(x("set.add",t,1,1),an(e,t[0]),null),remove:(e,t)=>{if(x("set.remove",t,1,1),!mo(e,t[0]))throw It(t[0]);return null},discard:(e,t)=>(x("set.discard",t,1,1),mo(e,t[0]),null),pop:(e,t)=>(x("set.pop",t,0,0),ju(e)),clear:(e,t)=>(x("set.clear",t,0,0),is(e),null),copy:e=>vt(e,e.frozen),update:(e,t)=>{for(const n of t)Er(e,n);return null},union:(e,t)=>{const n=vt(e,e.frozen);for(const r of t)Er(n,r);return n},intersection:(e,t)=>{let n=vt(e,e.frozen);for(const r of t)n=ls(n,r,e.frozen);return n},intersection_update:(e,t)=>{let n=e;for(const r of t)n=ls(n,r,!1);return n!==e&&(is(e),as(e,n)),null},difference:(e,t)=>{if(!t.length)return vt(e,e.frozen);const n=nl(e,t[0],e.frozen);for(let r=1;r<t.length;r++)Js(n,t[r]);return n},difference_update:(e,t)=>{for(const n of t)Js(e,n);return null},symmetric_difference:(e,t)=>{const n=Hn(t[0],e.frozen);return Qs(n,e),n},symmetric_difference_update:(e,t)=>(x("set.symmetric_difference_update",t,1,1),Qs(e,t[0]instanceof K?t[0]:Hn(t[0],!1)),null),issubset:(e,t)=>{const n=bf(t[0]);return e.m.size<=n.m.size&&Nn(e,n)},issuperset:(e,t)=>{const n=bf(t[0]);return Nn(n,e)},isdisjoint:(e,t)=>{const n=ee(t[0]);for(let r=n();r!==I;r=n())if(Xs(e,r))return!1;return!0}},ws={};for(const e of["copy","union","intersection","difference","symmetric_difference","issubset","issuperset","isdisjoint"])ws[e]=ys[e];for(const[e,t]of[["set",ys],["frozenset",ws]])for(const n of["symmetric_difference","issubset","issuperset","isdisjoint"]){const r=t[n],s=`${e}.${n}`;t[n]=(i,o)=>(x(s,o,1,1),r(i,o))}function s_(e,t,n){const[r,s,i]=Y("to_bytes",t,n,["length","byteorder","signed"]),o=r===void 0?1:re(r),a=s==="little";if(s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const l=i!==void 0&&V(i);let u=W(e);if(u<0n&&!l)throw c("OverflowError","can't convert negative int to unsigned");u<0n&&(u+=1n<<BigInt(8*o));const f=[];for(let _=0;_<o;_++)f.push(Number(u&255n)),u>>=8n;if(u!==0n||l&&W(e)>=0n&&o>0&&f[o-1]>=128||l&&W(e)<0n&&o>0&&f[o-1]<128)throw c("OverflowError","int too big to convert");return new C(a?f:f.reverse(),!1)}function xf(e,t,n){const[r,s,i]=Y("from_bytes",t,n,["bytes","byteorder","signed"],1),o=jt(r),a=s==="little";let l=0n;const u=a?o.slice().reverse():o;for(const f of u)l=l<<8n|BigInt(f);return i!==void 0&&V(i)&&o.length&&u[0]>=128&&(l-=1n<<BigInt(8*o.length)),l}function i_(e){if(!Number.isFinite(e))throw c(Number.isNaN(e)?"ValueError":"OverflowError",`cannot convert ${Number.isNaN(e)?"NaN":"Infinity"} to integer ratio`);let[t,n]=ao(e);if(t===0n)return[0n,1n];for(;(t&1n)===0n;)t>>=1n,n++;return n>=0?[t<<BigInt(n),1n]:[t,1n<<BigInt(-n)]}function o_(e){if(Number.isNaN(e))return"nan";if(!Number.isFinite(e))return e>0?"inf":"-inf";const t=e<0||Object.is(e,-0)?"-":"";if(e===0)return t+"0x0.0p+0";it.setFloat64(0,e);const n=it.getUint32(0),r=it.getUint32(4),s=n>>>20&2047,i=(n&1048575).toString(16).padStart(5,"0")+r.toString(16).padStart(8,"0"),o=s?s-1023:-1022;return`${t}0x${s?1:0}.${i}p${o<0?"":"+"}${o}`}function Ef(e){const t=Oe(e,"fromhex() argument").trim().toLowerCase(),n=/^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);if(/^[+-]?inf(inity)?$/.test(t))return t[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(t))return NaN;if(!n||!n[2]&&!n[3])throw c("ValueError","invalid hexadecimal floating-point string");const r=(n[2]||"")+(n[3]||"");let s=0;for(const i of r)s=s*16+parseInt(i,16);return s*=Math.pow(2,(n[4]?+n[4]:0)-4*(n[3]||"").length),n[1]==="-"?-s:s}const Xo={bit_length:e=>BigInt(St(W(e))),bit_count:e=>{let t=Gt(W(e)),n=0;for(;t;)n+=t&1n?1:0,t>>=1n;return BigInt(n)},to_bytes:(e,t,n)=>s_(e,t,n),from_bytes:(e,t,n)=>xf(p.int,t,n),as_integer_ratio:e=>new w([W(e),1n]),conjugate:e=>W(e),is_integer:()=>!0},Zo={is_integer:e=>Number.isInteger(e),as_integer_ratio:e=>new w(i_(e)),hex:e=>o_(e),fromhex:(e,t)=>Ef(t[0]),conjugate:e=>e},Jo={conjugate:e=>new q(e.re,-e.im)},kf={count:(e,t)=>(x("range.count",t,1,1),xn(e,t[0])?ae(t[0])?1n:Ho(J(e),t[0]):0n),index:(e,t)=>{if(x("range.index",t,1,1),!xn(e,t[0]))throw c("ValueError",ae(t[0])?"range.index(x): x not in range":"sequence.index(x): x not in sequence");return ae(t[0])?(W(t[0])-e.start)/e.step:Ko(J(e),t,"list")}},er=e=>{if(e instanceof C)return qe(e.a);if(ae(e))return String.fromCharCode(Number(W(e))&255);if(e instanceof w)return new w(e.items.map(er));if(e==null)return e;throw c("TypeError",`a bytes-like object is required, not '${k(e)}'`)},Ot=(e,t)=>new C(Array.from(e,n=>n.charCodeAt(0)),t);function Nf(e,t){return(n,r,s)=>{gs[e].length<3&&cs(`${k(n)}.${e}`,s);const i=gs[e](qe(n.a),r.map(o=>typeof o=="bigint"&&!["center","ljust","rjust","zfill","expandtabs","split","rsplit","replace","find","rfind","index","rindex","count","startswith","endswith"].includes(e)?o:o instanceof C||o instanceof w?er(o):o),s);return t?typeof i=="string"?Ot(i,n.mut):Array.isArray(i)?i.map(o=>Ot(o,n.mut)):i instanceof w?new w(i.items.map(o=>Ot(o,n.mut))):i:i}}const If={isdigit:/^[0-9]+$/,isalpha:/^[A-Za-z]+$/,isalnum:/^[A-Za-z0-9]+$/,isspace:/^[ \t\n\r\x0b\x0c]+$/},tr={decode:(e,t,n)=>{const[r,s]=Y("decode",t,n,["encoding","errors"]);return hs(e.a,r,s)},hex:(e,t)=>{const n=t.length?ie(t[0]):"";return e.a.map(r=>r.toString(16).padStart(2,"0")).join(n)},fromhex:(e,t)=>Qo(t[0],e.mut),join:(e,t)=>{x("bytes.join",t,1,1);const n=[];return J(t[0]).forEach((r,s)=>{if(!(r instanceof C))throw c("TypeError",`sequence item ${s}: expected a bytes-like object, ${k(r)} found`);s&&n.push(...e.a),n.push(...r.a)}),new C(n,e.mut)},upper:e=>new C(e.a.map(t=>t>=97&&t<=122?t-32:t),e.mut),lower:e=>new C(e.a.map(t=>t>=65&&t<=90?t+32:t),e.mut),isupper:e=>e.a.some(t=>t>=65&&t<=90)&&!e.a.some(t=>t>=97&&t<=122),islower:e=>e.a.some(t=>t>=97&&t<=122)&&!e.a.some(t=>t>=65&&t<=90),isascii:e=>e.a.every(t=>t<128),count:(e,t)=>{const n=qe(e.a);return uf(n,[er(t[0]),...t.slice(1)])},find:(e,t)=>BigInt(qn(qe(e.a),[er(t[0]),...t.slice(1)],"find",!1)),rfind:(e,t)=>BigInt(qn(qe(e.a),[er(t[0]),...t.slice(1)],"rfind",!0)),index:(e,t)=>{const n=qn(qe(e.a),[er(t[0]),...t.slice(1)],"index",!1);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)},rindex:(e,t)=>{const n=qn(qe(e.a),[er(t[0]),...t.slice(1)],"rindex",!0);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)}};for(const e of["split","rsplit","strip","lstrip","rstrip","replace","partition","rpartition","center","ljust","rjust","zfill","removeprefix","removesuffix","expandtabs","splitlines","title","capitalize","swapcase"])tr[e]=Nf(e,!0);for(const e of["startswith","endswith"])tr[e]=Nf(e,!1);for(const e in If)tr[e]=t=>If[e].test(qe(t.a));function Qo(e,t){const n=Oe(e,"fromhex() argument").replace(/\s+/g,"");if(!/^([0-9a-fA-F]{2})*$/.test(n))throw c("ValueError","non-hexadecimal number found in fromhex() arg");const r=[];for(let s=0;s<n.length;s+=2)r.push(parseInt(n.slice(s,s+2),16));return new C(r,t)}const ea=e=>{const t=Re(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);if(t<0n||t>255n)throw c("ValueError","byte must be in range(0, 256)");return Number(t)},ta=Object.assign({},tr,{append:(e,t)=>(x("bytearray.append",t,1,1),e.a.push(ea(t[0])),null),extend:(e,t)=>{x("bytearray.extend",t,1,1);for(const n of jt(t[0]))e.a.push(n);return null},pop:(e,t)=>{if(!e.a.length)throw c("IndexError","pop from empty bytearray");let n=t.length?re(t[0]):e.a.length-1;if(n<0&&(n+=e.a.length),n<0||n>=e.a.length)throw c("IndexError","pop index out of range");return BigInt(e.a.splice(n,1)[0])},insert:(e,t)=>{let n=re(t[0]);return n<0&&(n=Math.max(0,n+e.a.length)),e.a.splice(Math.min(n,e.a.length),0,ea(t[1])),null},remove:(e,t)=>{const n=e.a.indexOf(ea(t[0]));if(n<0)throw c("ValueError","value not found in bytearray");return e.a.splice(n,1),null},reverse:e=>(e.a.reverse(),null),clear:e=>(e.a.length=0,null),copy:e=>new C(e.a.slice(),!0)}),bi={send:(e,t)=>(x("generator.send",t,1,1),Ec(e,t[0])),throw:(e,t)=>{x("throw",t,1,3);let n=t[0];if(n instanceof H&&(n=L(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof oe&&pe(n.cls,p.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+k(n));return kc(e,Mn(n,g.line))},close:e=>Ml(e)},Tf={__aiter__:e=>e,__anext__:e=>qo(e,0,null,"__anext__"),asend:(e,t)=>(x("async_generator.asend",t,1,1),qo(e,0,t[0],"asend")),athrow:(e,t)=>{x("athrow",t,1,3);let n=t[0];if(n instanceof H&&(n=L(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof oe&&pe(n.cls,p.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+k(n));return qo(e,1,Mn(n,g.line),"athrow")},aclose:e=>new Qe(null,e.env,"coro",()=>Ac(e),"aclose")};for(const[e,t]of Object.entries({str:gs,int:Xo,float:Zo,complex:Jo,frozenset:ws,set:ys,bytes:tr,bytearray:ta,generator:bi}))for(const n in t){const r=t[n];r.length<2&&n[0]!=="_"&&(t[n]=(s,i)=>(i&&i.length&&x(`${e}.${n}`,i,0,0),r(s)))}function xi(e){switch(typeof e){case"string":return gs;case"bigint":case"boolean":return Xo;case"number":return Zo}return e==null?null:Array.isArray(e)?hf:e instanceof $?Yo:e instanceof K?e.frozen?ws:ys:e instanceof w?gf:e instanceof Qe?e.kind==="agen"?Tf:bi:e instanceof C?e.mut?ta:tr:e instanceof Ye?wf:e instanceof Te?kf:e instanceof q?Jo:null}function le(e,t,n,r){const s=new H(e,t);return s.mro=t.length?zt(s):[s],s.layout=n||(t.length?t[0].layout:"object"),s.fast=r||null,p[e]=s,s}const ne=(e,t,n)=>{const r=new ke(e,t,!0);return n&&(r.dflt=!0),r},he=(e,t)=>new ke(e,t,!1);le("object",[]),le("type",[p.object]);function nr(e,t){switch(e.layout){case"list":{const n=[];return e!==p.list&&(n.cls=e,n.d=new Q),n}case"dict":{const n=new $;return e!==p.dict&&(n.cls=e,n.d=new Q),n}case"set":case"frozenset":{const n=new K(e.layout==="frozenset");return e!==p.set&&e!==p.frozenset&&(n.cls=e,n.d=new Q),n}case"tuple":{const n=new w(t&&t.length?J(t[0]):[]);return e!==p.tuple&&(n.cls=e,n.d=new Q),n}case"exc":return un(e,t||[]);case"int":case"float":case"str":case"complex":case"bytes":case"bytearray":throw c("TypeError",`object.__new__(${e.name}) is not safe, use ${e.mro.find(n=>!n.user||!jn(n.d,"__new__")).name}.__new__()`)}if(e.layout!=="object")throw c("TypeError",`cannot create '${e.name}' instances`);return new oe(e)}function Sf(e,t,n){const r=e.d.__abstractmethods__;if(r!=null&&V(r)){const l=J(r).map(u=>ie(u)).sort();throw c("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${l.length>1?"s":""} ${l.map(u=>`'${u}'`).join(", ")}`)}const s=Me(e,"__new__");let i;s===p.object.d.__new__?i=nr(e,t):i=L(s instanceof xt?s.f:s,[e,...t],n);const o=Ae(i);if(!(o instanceof H)||!pe(o,e))return i;const a=Me(o,"__init__");if(a===p.object.d.__init__){if((t.length||n!==null&&Bt(n))&&s===p.object.d.__new__)throw c("TypeError",`${e.name}() takes no arguments`)}else{const l=z(a,i,t,n);if(l!==null)throw c("TypeError",`__init__() should return None, not '${k(l)}'`)}return i}const We=p.object.d;We.__new__=he("__new__",(e,t)=>{if(!e.length||!(e[0]instanceof H))throw c("TypeError","object.__new__(X): X is not a type object");const n=e[0];if(e.length>1||t&&Bt(t)){if(Me(n,"__new__")!==We.__new__)throw c("TypeError","object.__new__() takes exactly one argument (the type to instantiate)");if(Me(n,"__init__")===We.__init__)throw c("TypeError",`${n.name}() takes no arguments`)}return nr(n,e.slice(1))}),We.__init__=ne("__init__",(e,t)=>{if(e.length>1||t&&Bt(t)){const n=Ae(e[0]);if(Me(n,"__init__")!==We.__init__)throw c("TypeError","object.__init__() takes exactly one argument (the instance to initialize)");if(Me(n,"__new__")===We.__new__)throw c("TypeError",`${n.name}() takes no arguments`)}return null},!0),We.__repr__=ne("__repr__",e=>{const t=e[0];return t instanceof oe?`<${t.cls.module==="builtins"?"":t.cls.module+"."}${t.cls.qualname} object at ${yr(t)}>`:Z(t)},!0),We.__str__=ne("__str__",e=>Z(e[0]),!0),We.__eq__=ne("__eq__",e=>e[0]===e[1]?!0:te,!0),We.__ne__=ne("__ne__",e=>{const t=z(Me(Ae(e[0]),"__eq__"),e[0],[e[1]]);return t===te?te:!V(t)},!0);for(const e of["__lt__","__le__","__gt__","__ge__"])We[e]=ne(e,()=>te,!0);We.__hash__=ne("__hash__",e=>BigInt(gn(e[0]))*1000003n%2305843009213693951n,!0),We.__getattribute__=ne("__getattribute__",e=>qc(e[0],Oe(e[1],"attribute name")),!0),We.__setattr__=ne("__setattr__",e=>(Gl(e[0],Oe(e[1],"attribute name"),e[2]),null),!0),We.__delattr__=ne("__delattr__",e=>(Ro(e[0],Oe(e[1],"attribute name")),null),!0),We.__format__=ne("__format__",e=>{if(e[1]!=="")throw c("TypeError",`unsupported format string passed to ${k(e[0])}.__format__`);return ie(e[0])},!0),We.__init_subclass__=new ze(he("__init_subclass__",()=>null)),We.__subclasshook__=new ze(he("__subclasshook__",()=>te)),We.__dir__=ne("__dir__",e=>Ff(e[0]),!0),We.__sizeof__=ne("__sizeof__",()=>32n,!0),We.__reduce_ex__=ne("__reduce_ex__",e=>new w([Ae(e[0]),new w([])]),!0);const rr=p.type.d;rr.__call__=ne("__call__",(e,t)=>Sf(e[0],e.slice(1),t),!0),rr.__new__=he("__new__",(e,t)=>Af(e,t)),rr.__init__=ne("__init__",()=>null,!0),rr.__prepare__=new ze(he("__prepare__",()=>new $)),rr.__instancecheck__=ne("__instancecheck__",e=>Fl(e[1],e[0]),!0),rr.__subclasscheck__=ne("__subclasscheck__",e=>pe(e[1],e[0]),!0),rr.mro=ne("mro",e=>e[0].mro.slice(),!0);function Af(e,t){const n=e[0];if(e.length===2)return Ae(e[1]);if(e.length!==4)throw c("TypeError","type() takes 1 or 3 arguments");const[,r,s,i]=e;if(typeof r!="string")throw c("TypeError",`type.__new__() argument 1 must be str, not ${k(r)}`);if(!(s instanceof w))throw c("TypeError",`type.__new__() argument 2 must be tuple, not ${k(s)}`);if(!(i instanceof $))throw c("TypeError",`type.__new__() argument 3 must be dict, not ${k(i)}`);const o=new Q;for(const[l,u]of i.m.values())o[ie(l)]=u;o.__module__===void 0&&(o.__module__=g&&g.globals.__name__!==void 0?g.globals.__name__:"__main__");const a=g&&g.body&&g.body.qual===o.__qualname__?g.body:null;return a&&(a.vars=o),Ll(r,Rl(s.items),o,n===p.type?null:n,t||new Q,a)}p.type.fast=(e,t)=>{if(e.length===1&&!t)return Ae(e[0]);if(e.length===3){const n=e[1]instanceof w?e[1].items:[];let r=p.type;for(const s of n)s instanceof H&&s.meta&&pe(s.meta,r)&&(r=s.meta);return r!==p.type?L(r,e,t):Af([p.type,...e],t)}throw c("TypeError","type() takes 1 or 3 arguments")};function Of(e){const t=e.args?e.args.items:[];return t.length===1&&pe(e.cls,p.KeyError)?Z(t[0]):t.length===0?"":t.length===1?ie(t[0]):Z(e.args)}le("BaseException",[p.object],"exc");const sr=p.BaseException.d;sr.__new__=he("__new__",e=>un(e[0],e.slice(1))),sr.__init__=ne("__init__",(e,t)=>{if(t&&Bt(t)){const n=El(e[0].cls);if(n!==null&&Object.keys(t).every(r=>n.includes(r)))e[0].about={...t};else if(Me(Ae(e[0]),"__init__")===sr.__init__)throw c("TypeError",`${k(e[0])}() takes no keyword arguments`)}return e[0].args=new w(e.slice(1)),null}),sr.__str__=ne("__str__",e=>Of(e[0])),sr.__repr__=ne("__repr__",e=>`${e[0].cls.qualname}(${e[0].args.items.map(Z).join(", ")})`),sr.with_traceback=ne("with_traceback",e=>e[0]),sr.add_note=ne("add_note",e=>{if(typeof e[1]!="string")throw c("TypeError",`note must be a str, not '${k(e[1])}'`);return(e[0].notes||(e[0].notes=[])).push(e[1]),null});const $f=[["BaseExceptionGroup","BaseException"],["GeneratorExit","BaseException"],["KeyboardInterrupt","BaseException"],["SystemExit","BaseException"],["Exception","BaseException"],["ArithmeticError","Exception"],["FloatingPointError","ArithmeticError"],["OverflowError","ArithmeticError"],["ZeroDivisionError","ArithmeticError"],["AssertionError","Exception"],["AttributeError","Exception"],["BufferError","Exception"],["EOFError","Exception"],["ImportError","Exception"],["ModuleNotFoundError","ImportError"],["LookupError","Exception"],["IndexError","LookupError"],["KeyError","LookupError"],["MemoryError","Exception"],["NameError","Exception"],["UnboundLocalError","NameError"],["OSError","Exception"],["BlockingIOError","OSError"],["ChildProcessError","OSError"],["ConnectionError","OSError"],["BrokenPipeError","ConnectionError"],["ConnectionAbortedError","ConnectionError"],["ConnectionRefusedError","ConnectionError"],["ConnectionResetError","ConnectionError"],["FileExistsError","OSError"],["FileNotFoundError","OSError"],["InterruptedError","OSError"],["IsADirectoryError","OSError"],["NotADirectoryError","OSError"],["PermissionError","OSError"],["ProcessLookupError","OSError"],["TimeoutError","OSError"],["ReferenceError","Exception"],["RuntimeError","Exception"],["NotImplementedError","RuntimeError"],["PythonFinalizationError","RuntimeError"],["RecursionError","RuntimeError"],["StopAsyncIteration","Exception"],["StopIteration","Exception"],["SyntaxError","Exception"],["IndentationError","SyntaxError"],["TabError","IndentationError"],["SystemError","Exception"],["TypeError","Exception"],["ValueError","Exception"],["UnicodeError","ValueError"],["UnicodeDecodeError","UnicodeError"],["UnicodeEncodeError","UnicodeError"],["UnicodeTranslateError","UnicodeError"],["Warning","Exception"],["BytesWarning","Warning"],["DeprecationWarning","Warning"],["EncodingWarning","Warning"],["FutureWarning","Warning"],["ImportWarning","Warning"],["PendingDeprecationWarning","Warning"],["ResourceWarning","Warning"],["RuntimeWarning","Warning"],["SyntaxWarning","Warning"],["UnicodeWarning","Warning"],["UserWarning","Warning"]];for(const[e,t]of $f)le(e,[p[t]],"exc");le("ExceptionGroup",[p.BaseExceptionGroup,p.Exception],"exc");for(const e of[p.BaseExceptionGroup,p.ExceptionGroup])e.d.__new__=he("__new__",t=>{if(t.length!==3)throw c("TypeError",`${t[0].name}.__new__() takes exactly 2 arguments (${t.length-1} given)`);const n=un(t[0],[t[1],t[2]]);return n.d.message=t[1],n.d.exceptions=new w(J(t[2])),n}),e.d.__str__=ne("__str__",t=>{const n=t[0].d.exceptions.items.length;return`${ie(t[0].d.message)} (${n} sub-exception${n===1?"":"s"})`});p.KeyError.d.__str__=ne("__str__",e=>Of(e[0]));const $t=(e,t)=>{if(t)for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)};le("int",[p.object],"int",(e,t)=>m_(e,t)),le("bool",[p.int],"int",(e,t)=>($t("bool",t),x("bool",e,0,1),e.length?V(e[0]):!1)),le("float",[p.object],"float",(e,t)=>($t("float",t),x("float",e,0,1),e.length?na(e[0]):0)),le("complex",[p.object],"complex",(e,t)=>g_(e,t)),le("str",[p.object],"str",(e,t)=>y_(e,t)),le("list",[p.object],"list",(e,t)=>($t("list",t),x("list",e,0,1),e.length?J(e[0]):[])),le("tuple",[p.object],"tuple",(e,t)=>($t("tuple",t),x("tuple",e,0,1),new w(e.length?J(e[0]):[]))),le("dict",[p.object],"dict",(e,t)=>{const n=new $;return qr(n,e,t||P,"dict"),n}),le("set",[p.object],"set",(e,t)=>($t("set",t),x("set",e,0,1),e.length?Hn(e[0],!1):new K(!1))),le("frozenset",[p.object],"frozenset",(e,t)=>($t("frozenset",t),x("frozenset",e,0,1),e.length?e[0]instanceof K&&e[0].frozen&&!e[0].cls?e[0]:Hn(e[0],!0):new K(!0))),le("bytes",[p.object],"bytes",(e,t)=>ra(e,t,!1)),le("bytearray",[p.object],"bytearray",(e,t)=>ra(e,t,!0)),le("range",[p.object],"range",(e,t)=>w_(e,t)),le("slice",[p.object],"slice",e=>(x("slice",e,1,3),e.length===1?new Ie(null,e[0],null):new Ie(e[0],e[1],e.length>2?e[2]:null))),le("NoneType",[p.object],"none",e=>(x("NoneType",e,0,0),null)),le("ellipsis",[p.object],"none",()=>Zr),le("NotImplementedType",[p.object],"none",()=>te),le("function",[p.object],"function"),le("builtin_function_or_method",[p.object],"function"),le("method",[p.object],"function"),le("module",[p.object],"module",e=>new He(Oe(e[0],"module name"),new Q)),le("generator",[p.object],"gen"),le("coroutine",[p.object],"gen"),le("async_generator",[p.object],"gen"),le("property",[p.object],"property",(e,t)=>{const[n,r,s,i]=Y("property",e,t||P,["fget","fset","fdel","doc"]);return new yt(n===void 0?null:n,r===void 0?null:r,s===void 0?null:s,i??(n instanceof ve?n.doc:null))}),le("staticmethod",[p.object],"object",e=>(x("staticmethod",e,1,1),new xt(e[0]))),le("classmethod",[p.object],"object",e=>(x("classmethod",e,1,1),new ze(e[0]))),le("super",[p.object],"object",e=>Cc(e)),le("dict_keys",[p.object],"view"),le("dict_values",[p.object],"view"),le("dict_items",[p.object],"view"),le("GenericAlias",[p.object],"object"),le("UnionType",[p.object],"object"),le("enumerate",[p.object],"iter",(e,t)=>b_(e,t)),le("zip",[p.object],"iter",(e,t)=>x_(e,t)),le("map",[p.object],"iter",(e,t)=>E_(e,t)),le("filter",[p.object],"iter",(e,t)=>($t("filter",t),x("filter",e,2,2),k_(e[0],e[1]))),le("reversed",[p.object],"iter",(e,t)=>($t("reversed",t),x("reversed",e,1,1),sa(e[0]))),le("memoryview",[p.object],"object",(e,t)=>new C(jt(Y("memoryview",e,t||P,["object"],1)[0]),!1)),p.object.fast=(e,t)=>{if(e.length||t&&Bt(t))throw c("TypeError","object() takes no arguments");return new oe(p.object)};for(const e of["enumerate","zip","map","filter","reversed"])Hi[e]=p[e];for(const e of["bool","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","generator","coroutine","async_generator","range","slice","memoryview","dict_keys","dict_values","dict_items"])p[e].final=!0;for(const e of["int","float","str","complex","bytes","bytearray"])p[e].d.__new__=he("__new__",(t,n)=>{const r=t[0];if(!(r instanceof H))throw c("TypeError",t.length?`${e}.__new__(X): X is not a type object (${k(r)})`:`${e}.__new__(): not enough arguments`);if(!pe(r,p[e]))throw c("TypeError",`${e}.__new__(${r.name}): ${r.name} is not a subtype of ${e}`);if(!r.user)return r.fast(t.slice(1),n);if(e==="bytearray"){const o=new C([],!0);return o.cls=r,o.d=new Q,o}const s=p[e].fast(t.slice(1),n);if(e!=="complex"&&e!=="bytes")return new ge(r,s);const i=e==="bytes"?new C(s.a,!1):new q(s.re,s.im);return i.cls=r,i.d=new Q,i});p.bytearray.d.__init__=ne("__init__",(e,t)=>(e[0].a=ra(e.slice(1),t,!0).a,null),!0),p.bytearray.d.__hash__=null,p.bool.d.__repr__=ne("__repr__",e=>e[0]?"True":"False",!0),p.NoneType.d.__bool__=ne("__bool__",()=>!1,!0);function dt(e,t,n){for(const r in t){const s=t[r];e.d[r]===void 0&&(e.d[r]=ne(r,(i,o)=>{if(!i.length)throw c("TypeError",`unbound method ${e.name}.${r}() needs an argument`);const a=de(i[0]);if(!n(a))throw c("TypeError",`descriptor '${r}' for '${e.name}' objects doesn't apply to a '${k(a)}' object`);return o&&s.length<3&&cs(`${e.name}.${r}`,o),s(a,i.slice(1),o||P)}))}}p.dict.d.fromkeys=new ze(he("fromkeys",e=>yf(e[0],e.slice(1)))),p.int.d.from_bytes=new ze(he("from_bytes",(e,t)=>xf(e[0],e.slice(1),t||P))),p.float.d.fromhex=new ze(he("fromhex",e=>Ef(e[1]))),p.bytes.d.fromhex=new ze(he("fromhex",e=>Qo(e[1],!1))),p.bytearray.d.fromhex=new ze(he("fromhex",e=>Qo(e[1],!0))),p.str.d.maketrans=new xt(he("maketrans",e=>pf(e))),dt(p.str,gs,e=>typeof e=="string"),dt(p.list,hf,e=>Array.isArray(e)),dt(p.tuple,gf,e=>e instanceof w),dt(p.dict,Yo,e=>e instanceof $),dt(p.set,ys,e=>e instanceof K),dt(p.frozenset,ws,e=>e instanceof K),dt(p.int,Xo,e=>ae(e)),dt(p.float,Zo,e=>typeof e=="number"),dt(p.complex,Jo,e=>e instanceof q),dt(p.bytes,tr,e=>e instanceof C),dt(p.bytearray,ta,e=>e instanceof C&&e.mut),dt(p.range,kf,e=>e instanceof Te),dt(p.generator,bi,e=>e instanceof Qe),dt(p.coroutine,bi,e=>e instanceof Qe),dt(p.async_generator,Tf,e=>e instanceof Qe&&e.kind==="agen");for(const e of["keys","values","items"])dt(p["dict_"+e],wf,t=>t instanceof Ye);function a_(e,t){const n=(r,s)=>{e.d[r]=ne(r,(i,o)=>{if(!i.length||!t(i[0]))throw c("TypeError",`descriptor '${r}' requires a '${e.name}' object`);return s(i,o)},!0)};n("__getitem__",r=>Mf(r[0],r[1])),n("__len__",r=>BigInt(u_(r[0]))),n("__contains__",r=>c_(r[0],r[1])),n("__iter__",r=>new Se(__(r[0]),Jl(r[0]))),n("__repr__",r=>d_(r[0])),n("__eq__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?bs(r[0],r[1]):te),n("__ne__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?!bs(r[0],r[1]):te),e!==p.tuple&&e!==p.frozenset&&(n("__setitem__",r=>(l_(r[0],r[1],r[2]),null)),n("__delitem__",r=>(f_(r[0],r[1]),null)))}for(const e of["list","tuple","dict","set","frozenset"])a_(p[e],e==="list"?Array.isArray:e==="tuple"?t=>t instanceof w:e==="dict"?t=>t instanceof $:t=>t instanceof K);p.list.d.__init__=ne("__init__",(e,t)=>{$t("list",t),x("list",e,1,2);const n=e[0],r=e.length>1?J(e[1]):[];n.length=0;for(const s of r)n.push(s);return null},!0),p.list.d.__iadd__=ne("__iadd__",e=>{for(const t of J(e[1]))e[0].push(t);return e[0]},!0),p.list.d.__add__=ne("__add__",e=>Array.isArray(e[1])?e[0].concat(e[1]):te,!0),p.list.d.__reversed__=ne("__reversed__",e=>sa(e[0].slice()),!0),p.list.d.__hash__=null,p.dict.d.__init__=ne("__init__",(e,t)=>(qr(e[0],e.slice(1),t||P,"dict"),null),!0),p.dict.d.__or__=ne("__or__",e=>{if(!(e[1]instanceof $))return te;const t=on(e[0]);return bt(t,e[1]),t},!0),p.dict.d.__ior__=ne("__ior__",e=>(bt(e[0],e[1]),e[0]),!0),p.dict.d.__hash__=null,p.set.d.__init__=ne("__init__",(e,t)=>($t("set",t),x("set",e,1,2),is(e[0]),e.length>1&&Er(e[0],e[1]),null),!0),p.set.d.__hash__=null,p.tuple.d.__new__=he("__new__",(e,t)=>($t("tuple",t),nr(e[0],e.slice(1)))),p.frozenset.d.__new__=he("__new__",e=>{const t=nr(e[0]);return e.length>1&&Er(t,e[1]),t}),p.tuple.d.__hash__=ne("__hash__",e=>(Ws(e[0].items),ts()),!0),p.list.d.__new__=he("__new__",e=>nr(e[0])),p.dict.d.__new__=he("__new__",e=>nr(e[0])),p.set.d.__new__=he("__new__",e=>nr(e[0]));function Mf(e,t){if(t instanceof Ie)return ef(e,t.start,t.stop,t.step);if(Array.isArray(e))return e[ht(t,e.length,"list")];if(e instanceof w)return e.items[ht(t,e.items.length,"tuple")];if(e instanceof $){const n=ct(e,t);if(n!==void 0)return n;if(e.cls){const r=F(e.cls,"__missing__");if(r!==void 0)return z(r,e,[t])}throw It(t)}throw c("TypeError",`'${k(e)}' object is not subscriptable`)}function l_(e,t,n){if(Array.isArray(e)){t instanceof Ie?tf(e,t.start,t.stop,t.step,n):e[ht(t,e.length,"list assignment")]=n;return}if(e instanceof $){be(e,t,n);return}throw c("TypeError",`'${k(e)}' object does not support item assignment`)}function f_(e,t){if(e instanceof $){if(!xr(e,t))throw It(t);return}if(Array.isArray(e)){if(t instanceof Ie){const[n,,r,s]=Mr(e.length,t.start,t.stop,t.step);if(r===1){s>0&&e.splice(n,s);return}const i=[];for(let o=0,a=n;o<s;o++,a+=r)i.push(a);i.sort((o,a)=>a-o).forEach(o=>e.splice(o,1));return}e.splice(ht(t,e.length,"list assignment"),1);return}throw c("TypeError",`'${k(e)}' object doesn't support item deletion`)}const u_=e=>Array.isArray(e)?e.length:e instanceof w?e.items.length:e.m.size;function c_(e,t){if(Array.isArray(e)||e instanceof w){const n=Array.isArray(e)?e:e.items;for(let r=0;r<n.length;r++)if(Tt(n[r],t))return!0;return!1}return e instanceof $?Ks(e,t):Xs(e,t)}function __(e){if(Array.isArray(e)){let s=0;return()=>s<e.length?e[s++]:I}if(e instanceof w){const s=e.items;let i=0;return()=>i<s.length?s[i++]:I}if(e instanceof $)return ho(e.m,0,"dictionary");const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==Kt)return s[0]}return I}}function d_(e){return Array.isArray(e)?Ct(e,"[","]",()=>e.map(Z).join(", ")):Ds(e)}function bs(e,t){if(Array.isArray(e))return bn(e,t);if(e instanceof w)return bn(e.items,t.items);if(e instanceof $){if(e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ct(t,n[0]);if(r===void 0||r!==n[1]&&!Ue(n[1],r))return!1}return!0}return e.m.size===t.m.size&&Nn(e,t)}function p_(e){let t=e.codePointAt(0),n=t;for(;/\p{Nd}/u.test(String.fromCodePoint(n-1));)n--;return(t-n)%10}const Cf=e=>/[^\x00-\x7f]/.test(e)?e.replace(/\p{Nd}/gu,p_):e;function vf(e){const t=g?g.maxDigits:4300;if(t>0&&e.length>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion: value has ${e.length} digits; use sys.set_int_max_str_digits() to increase the limit`)}function xs(e,t){const n=()=>c("ValueError",`invalid literal for int() with base ${t}: ${st(e)}`);if(t!==0&&(t<2||t>36))throw c("ValueError","int() base must be >= 2 and <= 36, or 0");let r=Cf(e.replace(Dn,"")),s=!1;(r[0]==="+"||r[0]==="-")&&(s=r[0]==="-",r=r.slice(1));let i=t;const o=r.slice(0,2).toLowerCase();if(t===0&&(i=o==="0x"?16:o==="0o"?8:o==="0b"?2:10,i===10&&/^0/.test(r)&&!/^0+(_0+)*$/.test(r))||((i===16&&o==="0x"||i===8&&o==="0o"||i===2&&o==="0b")&&(r=r.slice(2),r[0]==="_"&&(r=r.slice(1))),!r||!/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(r)))throw n();r=r.replace(/_/g,"").toLowerCase();let a;if(i===10){if(!/^\d+$/.test(r))throw n();vf(r),a=BigInt(r)}else{for(const l of r)if(parseInt(l,36)>=i)throw n();if(i===16)a=BigInt("0x"+r);else if(i===8)a=BigInt("0o"+r);else if(i===2)a=BigInt("0b"+r);else{(i&i-1)!==0&&vf(r),a=0n;const l=BigInt(i);for(const u of r)a=a*l+BigInt(parseInt(u,36))}}return s?-a:a}function Ei(e){switch(typeof e){case"bigint":return e;case"boolean":return e?1n:0n;case"number":if(Number.isNaN(e))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(e))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(Math.trunc(e));case"string":return xs(e,10)}if(e instanceof C)return xs(qe(e.a),10);if(me(e))for(const t of["__int__","__index__","__trunc__"]){if(e instanceof ge&&t!=="__int__")return Ei(e.v);const n=F(e.cls,t);if(n!==void 0){const r=z(n,e,[]);if(!ae(r))throw c("TypeError",`${t} returned non-int (type ${k(r)})`);return W(r)}}throw c("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${k(e)}'`)}function m_(e,t){let n;if(t)for(const s in t)if(s==="base")n=t.base;else throw Yt("int",s,["base"]);if(x("int",e,0,2),e.length===2&&(n=e[1]),!e.length){if(n!==void 0)throw c("TypeError","int() missing string argument");return 0n}const r=e[0];if(n!==void 0){const s=re(n);if(typeof de(r)=="string")return xs(de(r),s);if(r instanceof C)return xs(qe(r.a),s);throw c("TypeError","int() can't convert non-string with explicit base")}return Ei(r)}function Fr(e,t){const n=Cf(e.replace(Dn,"")).toLowerCase();if(/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(n))return parseFloat(n.replace(/_/g,""));if(/^[+-]?(inf|infinity)$/.test(n))return n[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(n))return NaN;throw c("ValueError",`could not convert string to float: ${st(t)}`)}function na(e){if(typeof e=="number")return e;if(ye(e))return ut(e);if(typeof e=="string")return Fr(e,e);if(e instanceof C)return Fr(qe(e.a),Ji(e.a));if(me(e)){const t=F(e.cls,"__float__");if(t!==void 0){const r=z(t,e,[]);if(typeof r!="number")throw c("TypeError",`${k(e)}.__float__ returned non-float (type ${k(r)})`);return r}if(e instanceof ge)return na(e.v);const n=F(e.cls,"__index__");if(n!==void 0)return ut(z(n,e,[]))}throw c("TypeError",`float() argument must be a string or a real number, not '${k(e)}'`)}function h_(e){const t=e.replace(Dn,"").replace(/^\((.*)\)$/s,"$1").trim().toLowerCase().replace(/_/g,""),n="(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)";let r=new RegExp(`^([+-]?${n})?(?:([+-])(${n})?j)?$`).exec(t);const s=()=>c("ValueError","complex() arg is a malformed string");if(r&&(r[1]!==void 0||r[2]!==void 0)&&t)return r[2]===void 0?new q(Fr(r[1],e),0):new q(r[1]!==void 0?Fr(r[1],e):0,(r[2]==="-"?-1:1)*(r[3]!==void 0?Fr(r[3],e):1));if(r=new RegExp(`^([+-]?)(${n})?j$`).exec(t),r)return new q(0,(r[1]==="-"?-1:1)*(r[2]!==void 0?Fr(r[2],e):1));throw s()}function g_(e,t){const[n,r]=Y("complex",e,t||P,["real","imag"]).map(de);if(n===void 0&&r===void 0)return new q(0,0);if(typeof n=="string"){if(r!==void 0)throw c("TypeError","complex() can't take second arg if first is a string");return h_(n)}const s=a=>{if(a instanceof q)return a;if(ye(a))return new q(ut(a),0);if(me(a)){const l=F(a.cls,"__complex__");return l!==void 0?z(l,a,[]):new q(na(a),0)}throw c("TypeError",`complex() argument must be a string or a number, not ${k(a)}`)},i=n===void 0?new q(0,0):s(n);if(r===void 0)return i;const o=s(r);return new q(i.re-o.im,i.im+o.re)}function y_(e,t){if(e.length===1&&!t)return ie(e[0]);x("str",e,0,3);const[n,r,s]=Y("str",e,t||P,["object","encoding","errors"]);if(n===void 0)return"";if(r!==void 0||s!==void 0){if(!(n instanceof C))throw c("TypeError",`decoding to str: need a bytes-like object, ${k(n)} found`);return hs(n.a,r,s)}return ie(n)}function ra(e,t,n){const[r,s,i]=Y(n?"bytearray":"bytes",e,t||P,["source","encoding","errors"]).map(de);if(r===void 0)return new C([],n);if(typeof r=="string"){if(s===void 0)throw c("TypeError","string argument without an encoding");return new C(yi(r,s,i),n)}if(s!==void 0)throw c("TypeError","encoding without a string argument");if(ae(r)){const o=W(r);if(o<0n)throw c("ValueError","negative count");if(o>4000000n)throw c("MemoryError","that would be way too long!");return new C(new Array(Number(o)).fill(0),n)}if(me(r)){const o=F(r.cls,"__bytes__");if(o!==void 0)return new C(jt(z(o,r,[])),n)}return new C(jt(r),n)}function w_(e,t){$t("range",t),x("range",e,1,3);const n=e.map(s=>{const i=Re(s);if(i===null)throw c("TypeError",`'${k(s)}' object cannot be interpreted as an integer`);return i});if(n.length===1)return new Te(0n,n[0],1n);const r=n.length===3?n[2]:1n;if(r===0n)throw c("ValueError","range() arg 3 must not be zero");return new Te(n[0],n[1],r)}function b_(e,t){for(const o in t)if(o!=="iterable"&&o!=="start")throw c("TypeError",`'${o}' is an invalid keyword argument for enumerate()`);const[n,r]=Y("enumerate",e,t||P,["iterable","start"]);if(n===void 0)throw c("TypeError","enumerate() missing required argument 'iterable'");const s=ee(n);let i=r===void 0?0n:Re(r);if(i===null)throw c("TypeError",`'${k(r)}' object cannot be interpreted as an integer`);return new Se(()=>{const o=s();return o===I?I:new w([i++,o])},"enumerate")}function x_(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=V(t.strict);else throw Yt("zip",i,["strict"]);const r=e.map(ee);let s=!1;return new Se(()=>{if(s||!r.length)return I;const i=[];for(let o=0;o<r.length;o++){const a=r[o]();if(a===I){if(s=!0,n){if(o>0)throw c("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let l=1;l<r.length;l++)if(r[l]()!==I)throw c("ValueError",`zip() argument ${l+1} is longer than argument${l>1?"s 1-"+l:" 1"}`)}return I}i.push(a)}return new w(i)},"zip")}function E_(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=V(t.strict);else throw Yt("map",i,["strict"]);if(e.length<2)throw c("TypeError","map() must have at least two arguments.");const r=e[0],s=e.slice(1).map(ee);if(s.length===1){const i=s[0];return new Se(()=>{const o=i();return o===I?I:L(r,[o],null)},"map")}return new Se(()=>{const i=[];for(let o=0;o<s.length;o++){const a=s[o]();if(a===I){if(n&&o>0)throw c("ValueError",`map() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);return I}i.push(a)}return L(r,i,null)},"map")}function k_(e,t){const n=ee(t);return new Se(()=>{for(;;){const r=n();if(r===I)return I;if(Ne(),V(e===null?r:L(e,[r],null)))return r}},"filter")}function sa(e){if(me(e)){const t=F(e.cls,"__reversed__");if(t!==void 0)return z(t,e,[]);if(e instanceof ge&&typeof e.v=="string")return sa(e.v);if(e instanceof oe){const n=F(e.cls,"__getitem__");if(n===void 0||F(e.cls,"__len__")===void 0)throw c("TypeError",`'${k(e)}' object is not reversible`);let r=gt(e);return new Se(()=>r>0n?z(n,e,[--r]):I,"reversed")}}if(Array.isArray(e)){let t=e.length;return new Se(()=>(t>e.length&&(t=e.length),t>0?e[--t]:I),"list_reverseiterator")}if(typeof e=="string"){const t=Array.from(e);let n=t.length;return new Se(()=>n>0?t[--n]:I,"reversed")}if(e instanceof w){const t=e.items;let n=t.length;return new Se(()=>n>0?t[--n]:I,"reversed")}if(e instanceof Te){let n=e.length;return new Se(()=>n>0n?e.start+e.step*--n:I,"range_iterator")}if(e instanceof C){const t=e.a;let n=t.length;return new Se(()=>n>0?BigInt(t[--n]):I,"reversed")}if(e instanceof $||e instanceof Ye){const t=e instanceof $?e:e.d,n=e instanceof $?"keys":e.kind,r=[...t.m.values()].reverse();let s=0;return new Se(()=>{if(s>=r.length)return I;const i=r[s++];return n==="keys"?i[0]:n==="values"?i[1]:new w([i[0],i[1]])},`dict_reverse${n==="keys"?"key":n==="values"?"value":"item"}iterator`)}throw c("TypeError",`'${k(e)}' object is not reversible`)}const Be=new Q;function se(e,t){Be[e]=he(e,t)}for(const e of["object","type","int","bool","float","complex","str","list","tuple","dict","set","frozenset","bytes","bytearray","range","slice","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview"])Be[e]=p[e];for(const[e]of $f)Be[e]=p[e];Be.BaseException=p.BaseException,Be.ExceptionGroup=p.ExceptionGroup,Be.EnvironmentError=p.OSError,Be.IOError=p.OSError,Be.Ellipsis=Zr,Be.NotImplemented=te,Be.__debug__=!0;function N_(e,t){if(e==null){const n=g.modules.sys;e=n?n.attrs.stdout:ir}if(e===ir){An(t);return}if(e===Rr){g.errOut.push(t);return}xe(e,"write",[t],null)}se("print",(e,t)=>{let n=" ",r=`
`,s=null;if(t)for(const o in t){const a=o==="file"?t[o]:de(t[o]);if(o==="sep"||o==="end"){if(a!==null&&typeof a!="string")throw c("TypeError",`${o} must be None or a string, not ${k(a)}`);o==="sep"?n=a===null?" ":a:r=a===null?`
`:a}else if(o==="file")s=a;else if(o!=="flush")throw Yt("print",o,["sep","end","file","flush"])}let i;if(e.length===1)i=typeof e[0]=="string"?e[0]:ie(e[0]);else{i="";for(let o=0;o<e.length;o++)i+=(o?n:"")+ie(e[o])}return N_(s,i+r),null});function I_(){return g.lineIdx>=g.lines.length?null:g.lines[g.lineIdx++]}se("input",e=>{if(x("input",e,0,1),e.length){const n=ie(e[0]);n.length&&(g.usedPrompt=!0,An(n))}const t=I_();if(t===null)throw c("EOFError","EOF when reading a line");return t}),se("repr",e=>(x("repr",e,1,1),Z(e[0]))),se("ascii",e=>(x("ascii",e,1,1),Ir(e[0]))),se("format",e=>{x("format",e,1,2);const t=e.length>1?e[1]:"";if(typeof t!="string")throw c("TypeError",`format() argument 2 must be str, not ${k(t)}`);return vn(e[0],t)}),se("len",e=>(x("len",e,1,1),gt(e[0]))),se("abs",e=>{x("abs",e,1,1);const t=e[0];if(typeof t=="bigint")return t<0n?-t:t;if(typeof t=="number")return Math.abs(t);if(typeof t=="boolean")return t?1n:0n;if(t instanceof q)return Math.hypot(t.re,t.im);if(me(t)){const n=F(t.cls,"__abs__");if(n!==void 0)return z(n,t,[])}throw c("TypeError",`bad operand type for abs(): '${k(t)}'`)}),se("hash",e=>(x("hash",e,1,1),kn(e[0])));const qf=new Map;se("id",e=>{x("id",e,1,1);const t=e[0];if(t!==null&&(typeof t=="object"||typeof t=="function"))return BigInt(gn(t))*16n+140000000000000n;const n=typeof t+":"+String(t);let r=qf.get(n);return r===void 0&&(r=Ra++,qf.set(n,r)),BigInt(r)*16n+140000000000000n}),se("callable",e=>{x("callable",e,1,1);const t=e[0];return t instanceof ve||t instanceof ke||t instanceof tn||t instanceof tt||t instanceof H||me(t)&&F(t.cls,"__call__")!==void 0});function ia(e,t){if(e instanceof H)return!0;if(e instanceof w)return e.items.every(n=>ia(n,t));if(e instanceof Et)return!0;throw c("TypeError",`${t}() arg 2 must be a type, a tuple of types, or a union`)}se("isinstance",e=>{x("isinstance",e,2,2);const t=e[1];if(t instanceof H){if(t.meta&&t.meta.user){const r=F(t.meta,"__instancecheck__");if(r!==void 0)return V(z(r,t,[e[0]]))}return Fl(e[0],t)||t.virtual!==void 0&&t.virtual(e[0])}return ia(t,"isinstance"),(t instanceof w?t.items:t.args).some(r=>r===null?e[0]===null:L(Be.isinstance,[e[0],r],null))}),se("issubclass",e=>{if(x("issubclass",e,2,2),!(e[0]instanceof H))throw c("TypeError","issubclass() arg 1 must be a class");if(ia(e[1],"issubclass"),e[1]instanceof H&&e[1].meta&&e[1].meta.user){const t=F(e[1].meta,"__subclasscheck__");if(t!==void 0)return V(z(t,e[1],[e[0]]))}return pe(e[0],e[1])}),se("getattr",e=>{x("getattr",e,2,3);const t=de(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${k(t)}'`);if(e.length<3)return et(e[0],t);try{return et(e[0],t)}catch(n){if(n instanceof ue&&Ze(n,p.AttributeError))return e[2];throw n}}),se("setattr",e=>{x("setattr",e,3,3);const t=de(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${k(t)}'`);return ui(e[0],t,e[2]),null}),se("hasattr",e=>{if(x("hasattr",e,2,2),typeof e[1]!="string")throw c("TypeError",`attribute name must be string, not '${k(e[1])}'`);return $r(e[0],e[1])}),se("delattr",e=>(x("delattr",e,2,2),Kl(e[0],Oe(e[1],"attribute name")),null));const Dr={object:"class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook",int:"abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor",float:"abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc",complex:"abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv",str:"add contains getitem getnewargs iter len mod mul rmod rmul",list:"add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem",tuple:"add class_getitem contains getitem getnewargs iter len mul rmul",dict:"class_getitem contains delitem getitem ior iter len or reversed ror setitem",set:"and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor",frozenset:"and class_getitem contains iter len or rand ror rsub rxor sub xor",bytes:"add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul",bytearray:"add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem",range:"bool contains getitem iter len reversed",NoneType:"bool",NotImplementedType:"bool",ellipsis:"",slice:"",generator:"class_getitem del iter name next qualname",coroutine:"await class_getitem del name qualname",async_generator:"aiter anext class_getitem del name qualname",function:"annotate annotations builtins call closure code defaults dict get globals kwdefaults module name qualname type_params",builtin_function_or_method:"call module name qualname self text_signature",method:"call func get self",property:"delete get isabstractmethod name set set_name",staticmethod:"annotations call class_getitem dict func get isabstractmethod wrapped",classmethod:"annotations class_getitem dict func get isabstractmethod wrapped",dict_values:"iter len reversed",dict_keys:"and contains iter len or rand reversed ror rsub rxor sub xor",dict_items:"and contains iter len or rand reversed ror rsub rxor sub xor",enumerate:"class_getitem iter next",zip:"iter next setstate",map:"iter next setstate",filter:"iter next",reversed:"iter length_hint next setstate",GenericAlias:"args call getitem instancecheck iter mro_entries or origin parameters ror subclasscheck",UnionType:"args getitem mro_entries or origin parameters ror"},Es=e=>e instanceof ge?e.v:e===null||typeof e!="object"||!e.cls?e:Array.isArray(e)?e.slice():e instanceof w?new w(e.items):e instanceof $?on(e):e instanceof K?vt(e,e.frozen):e instanceof C?new C(e.a,e.mut):e instanceof q?new q(e.re,e.im):e;for(const[e,t]of Object.entries({int:1n,float:1.5,complex:new q(0,1),str:"a",bytes:new C([1],!1),bytearray:new C([1],!0),list:[1n],tuple:new w([1n]),dict:new $,set:new K(!1),frozenset:new K(!0),range:new Te(0n,1n,1n)})){const n=p[e];for(const r of new Set([...Dr[e].split(" "),"eq","ne","lt","le","gt","ge","repr","hash"])){const s=`__${r}__`,i=!["getitem","contains","setitem","delitem"].includes(r);jn(n.d,s)||/^i(add|mul|or|and|sub|xor)$/.test(r)||Lo(t,s)===null||(n.d[s]=ne(s,(o,a)=>{if(!o.length)throw c("TypeError",`unbound method ${e}.${s}() needs an argument`);if(!pe(Ae(o[0]),n))throw c("TypeError",`descriptor '${s}' requires a '${e}' object but received a '${k(o[0])}'`);return L(Lo(Es(o[0]),s),o.slice(1).map(i?Es:l=>l),a)},!0))}jn(n.d,"__new__")&&e!=="bytearray"&&e!=="bytes"&&e!=="tuple"&&e!=="frozenset"&&(n.d.__format__=ne("__format__",r=>r[1]===""?ie(r[0]):vn(Es(r[0]),r[1]),!0))}p.str.d.__str__=ne("__str__",e=>de(e[0]),!0),p.list.d.__imul__=ne("__imul__",e=>{const t=Re(e[1]);if(t===null)return te;const n=zs(e[0],t);e[0].length=0;for(const r of n)e[0].push(r);return e[0]},!0);for(const[e,t]of[["ior","|"],["iand","&"],["isub","-"],["ixor","^"]])p.set.d[`__${e}__`]=ne(`__${e}__`,n=>n[1]instanceof K?xl(t,n[0],n[1]):te,!0);function oa(e){const t=new $;return t.m=e.m,t.cls=p.mappingproxy,t.d=new Q,t}le("mappingproxy",[p.object],"object",e=>{if(x("mappingproxy",e,1,1),!(e[0]instanceof $))throw c("TypeError",`mappingproxy() argument must be a mapping, not ${k(e[0])}`);return oa(e[0])}),p.mappingproxy.final=!0;for(const e of["get","keys","values","items","copy","__getitem__","__contains__","__iter__","__len__","__eq__","__ne__","__or__","__reversed__"])jn(p.dict.d,e)&&(p.mappingproxy.d[e]=p.dict.d[e]);function Ff(e){const t=new Set;if(e instanceof He)Object.keys(e.attrs).forEach(n=>t.add(n));else if(e instanceof H){for(const n of e.mro)Object.keys(n.d).forEach(r=>t.add(r));["__name__","__qualname__","__module__","__doc__","__mro__","__bases__","__dict__","__class__"].forEach(n=>t.add(n))}else{e!==null&&typeof e=="object"&&e.d&&Object.keys(e.d).forEach(r=>t.add(r));for(const r of Ae(e).mro)if(Object.keys(r.d).forEach(s=>t.add(s)),!r.user&&Dr[r.name]!==void 0)for(const s of Dr[r.name].split(" "))t.add("__"+s+"__");const n=xi(e);n&&Object.keys(n).forEach(r=>t.add(r)),t.add("__class__")}return[...t].sort()}se("dir",e=>{if(x("dir",e,0,1),e.length){const t=e[0];if(me(t)){const n=F(t.cls,"__dir__");if(n!==void 0)return J(z(n,t,[])).sort()}return Ff(t)}return Object.keys(g.frame&&g.frame.vars!==g.globals?g.frame.vars:g.globals).sort()}),se("globals",e=>(x("globals",e,0,0),Ut(g.globals)));function Df(){const e=g.frame;return e?e.map?e.map:e.f?Or(e.vars):Ut(e.vars):Ut(g.globals)}se("locals",e=>(x("locals",e,0,0),Df())),se("vars",e=>{if(x("vars",e,0,1),!e.length)return Df();const t=e[0];if(t instanceof He)return Ut(t.attrs);if(t instanceof H)return oa(Ut(t.d));if(t!==null&&typeof t=="object"&&t.d)return Do(t);throw c("TypeError","vars() argument must have __dict__ attribute")});function Rf(e,t,n,r){let s=null,i;if(n)for(const f in n)if(f==="key")s=n.key;else if(f==="default")i=n.default;else throw Yt(e,f,["key","default"]);let o;if(t.length===1)o=ei(t[0]);else if(t.length>1){if(i!==void 0)throw c("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);o=t}else throw c("TypeError",`${e} expected at least 1 argument, got 0`);if(!o.length){if(i!==void 0)return i;throw c("ValueError",`${e}() iterable argument is empty`)}let a=o[0],l=s!==null?L(s,[a],null):a;const u=typeof l=="bigint"||typeof l=="number";for(let f=1;f<o.length;f++){const _=o[f],d=s!==null?L(s,[_],null):_;(u&&(typeof d=="bigint"||typeof d=="number")?r===">"?d>l:d<l:Un(r,d,l))&&(a=_,l=d)}return a}se("max",(e,t)=>Rf("max",e,t,">")),se("min",(e,t)=>Rf("min",e,t,"<")),se("sorted",(e,t)=>{if(e.length!==1)throw c("TypeError",`sorted expected 1 argument, got ${e.length}`);const n=J(e[0]),[r,s]=mf("sort",[],t||P);return wi(n,r,s),n}),se("sum",(e,t)=>{const[n,r]=Y("sum",e,t||P,["iterable","start"],1,1);let s=r===void 0?0n:r;if(typeof de(s)=="string")throw c("TypeError","sum() can't sum strings [use ''.join(seq) instead]");if(s instanceof C)throw c("TypeError",`sum() can't sum ${s.mut?"bytearray":"bytes"} [use b''.join(seq) instead]`);const i=ee(n);let o=null,a=0;for(let l=i();l!==I;l=i()){if(Ne(),typeof s=="bigint"&&typeof l=="bigint"){s+=l;continue}if(o!==null){if(typeof l=="number"||(typeof l=="bigint"||typeof l=="boolean")&&Number.isFinite(Number(W(l)))){const u=typeof l=="number"?l:Number(W(l)),f=o+u;a+=Math.abs(o)>=Math.abs(u)?o-f+u:u-f+o,o=f;continue}s=a&&Number.isFinite(a)?o+a:o,o=null,a=0}s=Xe("+",s,l),typeof s=="number"&&(o=s,a=0)}return o!==null&&(s=a&&Number.isFinite(a)?o+a:o),s});function Lf(e){return Math.abs(e%1)===.5?2*Math.round(e/2):Math.round(e)}function T_(e,t){if(!Number.isFinite(e)||e===0||t>320)return e;if(t<-320)return 0*e;let r=Cr(Math.abs(e),t).toString();t>0?(r=r.padStart(t+1,"0"),r=r.slice(0,-t)+"."+r.slice(-t)):t<0&&(r+="0".repeat(-t));const s=parseFloat(r);if(!Number.isFinite(s))throw c("OverflowError","rounded value too large to represent");return e<0?-s:s}se("round",(e,t)=>{const[n,r]=Y("round",e,t||P,["number","ndigits"],1);if(me(n)){const i=F(n.cls,"__round__");if(i!==void 0)return z(i,n,r===void 0?[]:[r])}if(!ye(n))throw c("TypeError",`type ${k(n)} doesn't define __round__ method`);if(r==null){if(ae(n))return W(n);if(!Number.isFinite(n))throw c(Number.isNaN(n)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(n)?"NaN":"infinity"} to integer`);return BigInt(Lf(n))}const s=re(r);if(ae(n)){const i=W(n);if(s>=0)return i;const o=10n**BigInt(-s),a=Rs(i,o),l=2n*(i-a*o);return(l>o||l===o&&a%2n!==0n?a+1n:a)*o}return T_(n,s)});function S_(e,t){let[n,r]=[Ls(e,t),t],[s,i]=[1n,0n];for(;r!==0n;){const o=n/r;[n,r]=[r,n-o*r],[s,i]=[i,s-o*i]}if(n!==1n&&n!==-1n)throw c("ValueError","base is not invertible for the given modulus");return Ls(n===1n?s:-s,t)}function A_(e,t,n){if(n===0n)throw c("ValueError","pow() 3rd argument cannot be 0");const r=n<0n,s=r?-n:n;t<0n&&(e=S_(e,s),t=-t);let i=1n%s;for(e=Ls(e,s);t>0n;)t&1n&&(i=i*e%s),e=e*e%s,t>>=1n;return r&&i!==0n?i-s:i}se("pow",(e,t)=>{const[n,r,s]=Y("pow",e,t||P,["base","exp","mod"],2);if(s!=null){if(me(n)){const i=F(n.cls,"__pow__");if(i!==void 0)return z(i,n,[r,s])}if(!ae(n)||!ae(r)||!ae(s))throw c("TypeError","pow() 3rd argument not allowed unless all arguments are integers");return A_(W(n),W(r),W(s))}return Xe("**",n,r)}),se("divmod",e=>{x("divmod",e,2,2);const[t,n]=e;if(me(t)||me(n)){const r=me(t)?F(t.cls,"__divmod__"):void 0;if(r!==void 0){const i=z(r,t,[n]);if(i!==te)return i}const s=me(n)?F(n.cls,"__rdivmod__"):void 0;if(s!==void 0){const i=z(s,n,[t]);if(i!==te)return i}}if(!ye(t)||!ye(n))throw c("TypeError",`unsupported operand type(s) for divmod(): '${k(t)}' and '${k(n)}'`);return new w([Xe("//",t,n),Xe("%",t,n)])}),se("chr",e=>{x("chr",e,1,1);const t=Re(e[0]);if(t===null)throw c("TypeError",`'${k(e[0])}' object cannot be interpreted as an integer`);if(t<0n||t>0x10ffffn)throw c("ValueError","chr() arg not in range(0x110000)");return String.fromCodePoint(Number(t))}),se("ord",e=>{x("ord",e,1,1);const t=e[0];if(typeof t=="string"){const n=$e(t);if(n!==1)throw c("TypeError",`ord() expected a character, but string of length ${n} found`);return BigInt(t.codePointAt(0))}if(t instanceof C){if(t.a.length!==1)throw c("TypeError",`ord() expected a character, but string of length ${t.a.length} found`);return BigInt(t.a[0])}throw c("TypeError",`ord() expected string of length 1, but ${k(t)} found`)}),se("any",e=>{x("any",e,1,1);const t=ee(e[0]);for(let n=t();n!==I;n=t())if(Ne(),V(n))return!0;return!1}),se("all",e=>{x("all",e,1,1);const t=ee(e[0]);for(let n=t();n!==I;n=t())if(Ne(),!V(n))return!1;return!0}),se("iter",e=>{if(x("iter",e,1,2),e.length===2){const t=e[0],n=e[1];let r=!1;return new Se(()=>{if(r)return I;const s=L(t,[],null);return Ue(s,n)?(r=!0,I):s},"callable_iterator")}return Zl(e[0])}),se("next",e=>(x("next",e,1,2),Ql(e[0],e.length>1?e[1]:void 0))),se("aiter",e=>(x("aiter",e,1,1),xe(e[0],"__aiter__",[],null))),se("anext",e=>(x("anext",e,1,2),xe(e[0],"__anext__",[],null)));for(const[e,t,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])se(e,r=>{x(e,r,1,1);const s=Re(r[0]);if(s===null)throw c("TypeError",`'${k(r[0])}' object cannot be interpreted as an integer`);return(s<0n?"-":"")+n+Gt(s).toString(t)});function ki(e){const t=e.length?e[0]:null,n=c("SystemExit",t===null?"":ie(t));throw n.args=e.length?[t]:[],n}se("exit",e=>ki(e)),se("quit",e=>ki(e)),se("breakpoint",()=>null),se("help",e=>(An(e.length?`Help on ${k(e[0])}: ${e[0]instanceof ve&&e[0].doc?e[0].doc:"no help here, try the real Python!"}
`:`Type help(object) for help about object.
`),null)),se("copyright",()=>(An(`Copyright (c) 2001 Python Software Foundation.
`),null)),se("credits",()=>(An(`Thanks to the Python community!
`),null)),se("license",()=>(An(`See https://www.python.org/psf/license/
`),null)),se("__import__",(e,t)=>{x("__import__",e,1,5);const n=Oe(e[0],"__import__() argument 1"),r=Jt(n,g.line),s=e.length>3?e[3]:t&&t.fromlist;return s&&V(s)?r:Jt(n.split(".")[0],g.line)}),se("__build_class__",()=>{throw c("TypeError","__build_class__ is not available")});class zf{constructor(t,n,r){this.body=t,this.src=n,this.mode=r}typ(){return p.code||Yi("code")}}function aa(e,t){if(e instanceof zf)return e;if(e instanceof C&&(e=hs(e.a)),typeof e!="string")throw c("TypeError",`${t}() arg 1 must be a string, bytes or code object`);const n=t==="eval"?e.replace(Dn,""):e;if(t==="eval"&&!n)throw c("SyntaxError","invalid syntax — there is no expression");const r=fs(t==="eval"?n+`
`:n),s=new kr(r);let i;return t==="eval"?i=[{k:"Return",value:ul(n,g.line),line:g.line}]:i=s.parseProgram(),new zf(yo(i,!0),e,t)}function Bf(e,t,n){const r=g.globals,s=g.frame,i=g.line;let o=g.globals,a=g.frame?g.frame.f?Object.assign(new Q,g.frame.vars):g.frame.vars:g.globals,l=null,u=null;if(t!=null){if(!(t instanceof $))throw c("TypeError",`globals must be a dict, not ${k(t)}`);if(l=t,o=t.ns||new Q,!t.ns)for(const[_,d]of t.m.values())typeof _=="string"&&(o[_]=d);a=o}if(n!=null&&(u=n,a=n instanceof $&&n.ns?n.ns:new Q,!(n instanceof $&&n.ns)))for(const[_,d]of n.m.values())typeof _=="string"&&(a[_]=d);const f=qt(a,g.frame&&!l?g.frame.parent:null,!1,g.frame&&!l?g.frame.f:null);g.globals=o;try{return lt(e.body,f)===Je?f.ret:null}finally{if(g.globals=r,g.frame=s,g.line=i,l&&!l.ns)for(const _ in o)be(l,_,o[_]);if(u&&!(u instanceof $&&u.ns))for(const _ in a)_t(u,_,a[_])}}se("eval",(e,t)=>{const[n,r,s]=Y("eval",e,t||P,["source","globals","locals"],1,1);return Bf(aa(n,"eval"),r,s)}),se("exec",(e,t)=>{const[n,r,s]=Y("exec",e,t||P,["source","globals","locals"],1,1);return Bf(aa(n,"exec"),r,s),null}),se("compile",(e,t)=>{const[n,,r]=Y("compile",e,t||P,["source","filename","mode","flags","dont_inherit","optimize"],3);if(r!=="exec"&&r!=="eval"&&r!=="single")throw c("ValueError","compile() mode must be 'exec', 'eval' or 'single'");return aa(n,r==="eval"?"eval":"exec")});let ir=null,Rr=null,Rn=null;se("open",(e,t)=>{const[n,r,,s]=Y("open",e,t||P,["file","mode","buffering","encoding","errors","newline","closefd","opener"],1),i=r===void 0?"r":Oe(r,"open() argument mode");if(ae(n)||n==="/dev/stdin"){if(W(n==="/dev/stdin"?0n:n)===0n)return i.includes("b")?Rn.attrs.buffer:Rn;if(W(n)===1n)return ir;if(W(n)===2n)return Rr;throw c("OSError","[Errno 9] Bad file descriptor")}const o=typeof n=="string"?n:ie(n);return C_(o,i,s)});for(const e in p)Pf(p[e]);function Pf(e){for(const t in e.d){let n=e.d[t];(n instanceof xt||n instanceof ze)&&(n=n.f),n instanceof ke&&!n.of&&(n.of=e.name+".")}}function nt(e,t,n,r){const s=new H(e,r||[p.object]);s.mro=zt(s),s.module=t,s.user=!0,s.layout=Dl(s.bases);for(const i in n){const o=n[i];s.d[i]=typeof o=="function"?ne(i,o):o}return Pf(s),s}const Vt=(e,t)=>Object.assign(new oe(e),t),Le=(e,t,n)=>new yt(he(e,r=>t(r[0])),n?he(e,r=>(n(r[0],r[1]),null)):null,null,null);function O_(){const e=g.lines;let t="";for(let n=g.lineIdx;n<e.length;n++)t+=(n===g.lineIdx&&g.col?e[n].slice(g.col):e[n])+`
`;return t}function jf(e){if(e==null||e<0){const n=O_();return g.lineIdx=g.lines.length,g.col=0,n}let t="";for(;t.length<e&&g.lineIdx<g.lines.length;){const n=g.lines[g.lineIdx].slice(g.col)+`
`,r=n.slice(0,e-t.length);t+=r,r.length===n.length?(g.lineIdx++,g.col=0):g.col+=r.length}return t}function Ln(){if(g.lineIdx>=g.lines.length)return"";const e=g.lines[g.lineIdx].slice(g.col)+`
`;return g.lineIdx++,g.col=0,e}const Ni=e=>new C(yi(e,"utf-8","replace"),!1),la=e=>e==null?-1:re(e),Ii=nt("TextIOWrapper","_io",{read:e=>e[0].kind==="in"?jf(la(e[1])):Ti(),readline:e=>e[0].kind==="in"?Ln():Ti(),readlines:e=>{e[0].kind!=="in"&&Ti();const t=[];for(let n=Ln();n;n=Ln())t.push(n);return t},write:e=>{if(e[0].kind==="in")throw c("io.UnsupportedOperation","not writable");if(typeof e[1]!="string")throw c("TypeError",`write() argument must be str, not ${k(e[1])}`);return e[0].kind==="err"?g.errOut.push(e[1]):An(e[1]),BigInt($e(e[1]))},writelines:e=>{for(const t of J(e[1]))xe(e[0],"write",[t],null);return null},flush:()=>null,close:()=>null,fileno:e=>e[0].kind==="in"?0n:e[0].kind==="out"?1n:2n,isatty:()=>!1,readable:e=>e[0].kind==="in",writable:e=>e[0].kind!=="in",__iter__:e=>e[0],__next__:e=>{e[0].kind!=="in"&&Ti();const t=Ln();if(!t)throw Sr(null);return t},__enter__:e=>e[0],__exit__:()=>!1,__repr__:e=>`<_io.TextIOWrapper name='<${e[0].kind==="in"?"stdin":e[0].kind==="out"?"stdout":"stderr"}>' mode='${e[0].kind==="in"?"r":"w"}' encoding='utf-8'>`,name:Le("name",e=>`<${e.kind==="in"?"stdin":e.kind==="out"?"stdout":"stderr"}>`),encoding:Le("encoding",()=>"utf-8"),closed:Le("closed",()=>!1)});function Ti(){throw c("io.UnsupportedOperation","not readable")}const fa=nt("BufferedReader","_io",{read:e=>{const t=jf(la(e[1]));return Ni(t)},readline:e=>Ni(Ln()),readlines:()=>{const e=[];for(let t=Ln();t;t=Ln())e.push(Ni(t));return e},write:e=>{const t=jt(e[1]),n=hs(t,"utf-8","replace");return e[0].kind==="err"?g.errOut.push(n):An(n),BigInt(t.length)},flush:()=>null,__iter__:e=>e[0],__next__:()=>{const e=Ln();if(!e)throw Sr(null);return Ni(e)}});Rn=Vt(Ii,{kind:"in"}),ir=Vt(Ii,{kind:"out"}),Rr=Vt(Ii,{kind:"err"}),Rn.attrs={buffer:Vt(fa,{kind:"in"})},Rn.d.buffer=Rn.attrs.buffer,ir.d.buffer=Vt(fa,{kind:"out"}),Rr.d.buffer=Vt(fa,{kind:"err"});function Si(e,t,n){const r=s=>s.buf;return nt(e,t,{__init__:(s,i)=>{const[o]=Y(e,s.slice(1),i||P,[n?"initial_bytes":"initial_value","newline"]),a=s[0];return a.buf=o==null?"":n?qe(jt(o)):Oe(o,"initial_value"),a.pos=0,a.closed=!1,a.name=null,a.mode="r+",null},read:s=>{const i=s[0],o=la(s[1]);ua(i);const a=o<0?i.buf.slice(i.pos):i.buf.slice(i.pos,i.pos+o);return i.pos+=a.length,n?Ot(a,!1):a},readline:s=>{const i=s[0];ua(i);const o=i.buf.indexOf(`
`,i.pos),a=o<0?i.buf.length:o+1,l=i.buf.slice(i.pos,a);return i.pos=a,n?Ot(l,!1):l},readlines:s=>{const i=s[0],o=[];for(;;){const a=xe(i,"readline",[],null);if(n?!a.a.length:!a)break;o.push(a)}return o},write:s=>{const i=s[0];if(ua(i),i.mode==="r")throw c("io.UnsupportedOperation","not writable");const o=n?qe(jt(s[1])):s[1];if(!n&&typeof o!="string")throw c("TypeError",`string argument expected, got '${k(s[1])}'`);return i.mode==="a"&&(i.pos=i.buf.length),i.buf=i.buf.slice(0,i.pos)+o+i.buf.slice(i.pos+o.length),i.pos+=o.length,i.file&&g.files.set(i.file,i.buf),BigInt(o.length)},writelines:s=>{for(const i of J(s[1]))xe(s[0],"write",[i],null);return null},getvalue:s=>n?Ot(r(s[0]),!1):r(s[0]),seek:s=>(s[0].pos=Math.max(0,re(s[1])+(s.length>2&&W(s[2])===2n?s[0].buf.length:s.length>2&&W(s[2])===1n?s[0].pos:0)),BigInt(s[0].pos)),tell:s=>BigInt(s[0].pos),truncate:s=>{const i=s[0],o=s.length>1&&s[1]!==null?re(s[1]):i.pos;return i.buf=i.buf.slice(0,o),i.file&&g.files.set(i.file,i.buf),BigInt(o)},close:s=>(s[0].closed=!0,null),flush:()=>null,readable:()=>!0,writable:()=>!0,__iter__:s=>s[0],__next__:s=>{const i=xe(s[0],"readline",[],null);if(n?!i.a.length:!i)throw Sr(null);return i},__enter__:s=>s[0],__exit__:s=>(s[0].closed=!0,!1),closed:Le("closed",s=>s.closed),name:Le("name",s=>s.name),mode:Le("mode",s=>s.mode)})}function ua(e){if(e.closed)throw c("ValueError","I/O operation on closed file.")}const $_=Si("TextIOWrapper","_io",!1),M_=Si("BufferedReader","_io",!0);function C_(e,t,n){const r=/^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(t.replace(/(.)(?=.*\1)/g,""));if(!r)throw c("ValueError",`invalid mode: '${t}'`);const s=r[1],i=!!r[3];if(g.files.has(e)){if(s==="x")throw c("FileExistsError",`[Errno 17] File exists: ${st(e)}`)}else if(s==="r"){const a=c("FileNotFoundError",`[Errno 2] No such file or directory: ${st(e)}`);throw a.args=[2n,"No such file or directory"],a}(s==="w"||s==="x")&&g.files.set(e,""),s==="a"&&!g.files.has(e)&&g.files.set(e,"");const o=new oe(i?M_:$_);return o.buf=g.files.get(e),o.pos=s==="a"?o.buf.length:0,o.closed=!1,o.name=e,o.mode=s==="r"&&!r[2]&&!r[5]?"r":s,o.file=e,o}function v_(){const e=new Q,t=(n,r)=>he(n,r);return Object.assign(e,{stdin:Rn,stdout:ir,stderr:Rr,__stdin__:Rn,__stdout__:ir,__stderr__:Rr,argv:[""],maxsize:9223372036854775807n,maxunicode:1114111n,byteorder:"little",platform:"linux",version:"3.14.0 (main) [PyMini]",hexversion:0x30e00f0n,executable:"/usr/bin/python3",path:[""],prefix:"/usr",implementation:new He("implementation",Object.assign(new Q,{name:"cpython",version:new w([3n,14n,0n,"final",0n])})),version_info:new w([3n,14n,0n,"final",0n]),float_info:new He("float_info",Object.assign(new Q,{max:Number.MAX_VALUE,min:22250738585072014e-324,epsilon:Number.EPSILON,dig:15n,mant_dig:53n,max_exp:1024n,min_exp:-1021n,max_10_exp:308n,min_10_exp:-307n,radix:2n,rounds:1n})),int_info:new He("int_info",Object.assign(new Q,{bits_per_digit:30n,sizeof_digit:4n,default_max_str_digits:4300n,str_digits_check_threshold:640n})),modules:Ut(g.modules),builtin_module_names:new w(Object.keys(Lr).sort()),exit:t("exit",n=>ki(n)),setrecursionlimit:t("setrecursionlimit",n=>{const r=Re(n[0]);if(r===null)throw c("TypeError","'"+k(n[0])+"' object cannot be interpreted as an integer");if(r<1n)throw c("ValueError","recursion limit must be greater or equal than 1");return g.recLimit=r>1000000n?1e6:Number(r),null}),getrecursionlimit:t("getrecursionlimit",()=>BigInt(g.recLimit)),set_int_max_str_digits:t("set_int_max_str_digits",(n,r)=>{const s=re(n.length?n[0]:r.maxdigits);if(s!==0&&s<640)throw c("ValueError","maxdigits must be >= 640 or 0 for unlimited");return g.maxDigits=s,null}),get_int_max_str_digits:t("get_int_max_str_digits",()=>BigInt(g.maxDigits)),getsizeof:t("getsizeof",n=>{const r=n[0];return typeof r=="bigint"?BigInt(28+4*Math.max(0,Math.ceil(St(r)/30)-1)):typeof r=="string"?BigInt(41+$e(r)):Array.isArray(r)?BigInt(56+8*r.length):64n}),exc_info:t("exc_info",()=>{const n=g.excStack[g.excStack.length-1];if(!n)return new w([null,null,null]);const r=cn(n);return new w([r.cls,r,null])}),exception:t("exception",()=>{const n=g.excStack[g.excStack.length-1];return n?cn(n):null}),intern:t("intern",n=>n[0]),getdefaultencoding:t("getdefaultencoding",()=>"utf-8"),is_finalizing:t("is_finalizing",()=>!1),flags:new He("flags",Object.assign(new Q,{optimize:0n,debug:0n,utf8_mode:1n}))}),e}const Lr=Object.create(null),Ge=Object.create(null),Vf=Object.create(null);function Ke(e,t){Lr[e]=()=>{const n=new Q;return n.__name__=e,t(n),n}}function Jt(e,t){const n=g.modules[e];if(n)return n;let r;const s=e.lastIndexOf(".");if(s>0&&(Jt(e.slice(0,s),t),g.modules[e]))return g.modules[e];if(Lr[e])r=new He(e,Lr[e]()),g.modules[e]=r;else if(Ge[e]!==void 0)r=q_(e);else{const i=c("ModuleNotFoundError",`No module named '${e}'`,t);throw i.about={name:e},i}return s>0&&(Jt(e.slice(0,s),t).attrs[e.slice(s+1)]=r),r}function ca(e,t){if(!(e===null||typeof e!="object"||t.has(e))){if(t.add(e),Array.isArray(e)){for(const n of e)ca(n,t);return}typeof e.line=="number"&&(e.line=0);for(const n in e)n!=="v"&&n!=="scope"&&ca(e[n],t)}}function q_(e){let t=Vf[e];if(!t){const l=new kr(fs(Ge[e])).parseProgram();ca(l,new Set),t=yo(l,!1),Vf[e]=t}const n=new Q;n.__name__=e;const r=new He(e,n);g.modules[e]=r;const s=g.globals,i=g.frame,o=g.line;g.globals=n;const a=qt(n,null,!1,null);g.frame=a;try{lt(t,a)}catch(l){throw delete g.modules[e],l}finally{g.globals=s,g.frame=i,g.line=o}return r}function _a(e){try{return yo(new kr(fs(String(e))).parseProgram(),!1)}catch(t){throw t instanceof ue?t:t instanceof RangeError?c("SyntaxError","too many nested parentheses",0):c("SyntaxError","this program is too complicated to read",0)}}function Uf(e,t){yn=!1;const n=String(e).replace(/\r\n?/g,`
`).split(`
`);return n.length&&n[n.length-1]===""&&n.pop(),{lines:n,lineIdx:0,col:0,out:[],outLen:0,errOut:[],steps:0,depth:0,line:0,usedPrompt:!1,maxSteps:t.maxSteps||12e6,maxMs:t.maxMs||2e3,t0:wt(),globals:new Q,modules:Object.create(null),maxDigits:4300,recLimit:1e3,excStack:[],frame:null,body:null,files:new Map}}function Wf(e){const t=e.globals;t.__name__="__main__",t.__doc__=null,t.__builtins__=new He("builtins",Be),e.modules.sys=new He("sys",v_());const n=qt(t,null,!1,null);return e.frame=n,n}function Gf(e,t){if(e instanceof gr)return{status:"tle",error:null};if(e instanceof Gi)return{status:"ole",error:null};const n=Ft(e);if(!n)return{status:"re",error:{type:"InternalError",msg:String(e&&e.message||e),line:t.line}};const r=Tr(n);if(pe(r,p.SystemExit)){const i=n.exc?n.exc.args.items:n.args||[],o=i.length?i[0]:null;return o===null||o===0n||o===!1?{status:"ok",error:null}:(ae(o)||t.errOut.push(ie(o)+`
`),{status:"re",error:{type:"SystemExit",msg:ie(o),line:n.line||t.line}})}let s;try{s=Oo(n)+ml(n)}catch{s=""}return{status:"re",error:{type:r.name,msg:s,line:n.line||t.line,value:pe(r,p.ValueError)}}}function Kf(e,t,n={}){const r=Uf(t,n),s=g;g=r;let i={status:"ok",error:null};try{lt(e,Wf(r))}catch(o){i=Gf(o,r)}finally{g=s}return{status:i.status,stdout:r.out.join(""),stderr:r.errOut.join(""),error:i.error,steps:r.steps,ms:wt()-r.t0,usedPrompt:r.usedPrompt,inputLeft:r.lines.length-r.lineIdx,deep:!!r.deep}}const ks=new Map;function F_(e,t,n){let r=ks.get(e);if(!r)try{r=_a(e),ks.size>5&&ks.delete(ks.keys().next().value),ks.set(e,r)}catch(s){return{status:"ce",stdout:"",stderr:"",error:{type:s.pyType||"SyntaxError",msg:s.message,line:s.line||0},steps:0,ms:0}}return Kf(r,t,n)}const j=(e,t)=>{if(typeof e=="number")return e;if(typeof e=="bigint"||typeof e=="boolean")return ut(e);if(me(e)){const n=F(e.cls,"__float__");if(n!==void 0)return ut(z(n,e,[]));if(e instanceof ge&&ye(e.v))return ut(e.v);const r=F(e.cls,"__index__");if(r!==void 0)return ut(z(r,e,[]))}throw c("TypeError",`must be real number, not ${k(e)}`)},_n=e=>{const t=Re(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);return t};function Hf(e){if(e<0n)throw c("ValueError","isqrt() argument must be nonnegative");if(e<2n)return e;if(e<4503599627370496n){let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return n}let t=1n<<BigInt(Math.ceil(St(e)/2));for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function Ai(e,t){if(t-e<16n){let r=1n;for(let s=e;s<=t;s++)r*=s;return r}const n=e+t>>1n;return Ai(e,n)*Ai(n+1n,t)}function D_(e){const t=St(e);if(t<1e3)return Math.log(Number(e));const n=BigInt(t-60);return Math.log(Number(e>>n))+Number(n)*Math.LN2}function Oi(e,t){if(ae(e)){const r=W(e);if(r<=0n)throw c("ValueError","expected a positive input");return D_(r)}const n=j(e);if(n<=0||Number.isNaN(n)){if(Number.isNaN(n))return NaN;throw c("ValueError",`expected a positive input, got ${rn(n)}`)}return Math.log(n)}function R_(e){const t=[];let n=0,r=0;for(const o of e){let a=j(o);if(!Number.isFinite(a)){Number.isNaN(a)?n=NaN:r&&r!==a?n=NaN:r=a;continue}let l=0;for(let u of t){if(Math.abs(a)<Math.abs(u)){const d=a;a=u,u=d}const f=a+u,_=u-(f-a);_&&(t[l++]=_),a=f}t.length=l,t.push(a)}if(Number.isNaN(n))throw c("ValueError","-inf + inf in fsum");if(r)return r;let s=t.length,i=0;if(s>0){i=t[--s];let o=0;for(;s>0;){const a=i,l=t[--s];i=a+l;const u=i-a;if(o=l-u,o)break}if(s>0&&(o<0&&t[s-1]<0||o>0&&t[s-1]>0)){const a=o*2,l=i+a,u=l-i;a===u&&(i=l)}}return i}function da(e){if(Number.isInteger(e)){if(e<=0)throw c("ValueError","expected a noninteger or positive integer, got "+rn(e));if(e<=23){let o=1;for(let a=2;a<e;a++)o*=a;return o}}if(e<.5)return Math.PI/(Math.sin(Math.PI*e)*da(1-e));const t=7,n=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];e-=1;let r=n[0];const s=e+t+.5;for(let o=1;o<t+2;o++)r+=n[o]/(e+o);const i=Math.sqrt(2*Math.PI)*Math.pow(s,e+.5)*Math.exp(-s)*r;if(!Number.isFinite(i))throw c("OverflowError","math range error");return i}function Yf(e){if(Number.isNaN(e))return e;const t=Math.abs(e);if(t<2.5){let r=t,s=t,i=0;const o=t*t;for(;Math.abs(s)>1e-17*Math.abs(r);)i++,s*=-o/i,r+=s/(2*i+1);const a=2/Math.sqrt(Math.PI)*r;return e<0?-a:a}const n=1-pa(t);return e<0?-n:n}function pa(e){let t=0;for(let n=60;n>=1;n--)t=n/2/(e+t);return Math.exp(-e*e)/Math.sqrt(Math.PI)/(e+t)}const L_=e=>Number.isNaN(e)?e:e>=2.5?pa(e):e<=-2.5?2-pa(-e):1-Yf(e);Ke("math",e=>{const t=(o,a)=>{e[o]=he(o,a),e[o].of="math."},n=()=>c("ValueError","math domain error"),r=()=>c("OverflowError","math range error"),s=(o,a)=>{if(Number.isNaN(o)&&!Number.isNaN(a))throw n();if(!Number.isFinite(o)&&Number.isFinite(a))throw r();return o},i=(o,a)=>t(o,l=>{x("math."+o,l,1,1);const u=j(l[0]);return s(a(u),u)});Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN}),t("sqrt",o=>{x("math.sqrt",o,1,1);const a=j(o[0]);if(a<0)throw c("ValueError",`expected a nonnegative input, got ${rn(a)}`);return Math.sqrt(a)}),t("isqrt",o=>(x("math.isqrt",o,1,1),Hf(_n(o[0]))));for(const[o,a,l]of[["floor",Math.floor,"__floor__"],["ceil",Math.ceil,"__ceil__"],["trunc",Math.trunc,"__trunc__"]])t(o,u=>{x("math."+o,u,1,1);const f=u[0];if(ae(f))return W(f);if(me(f)){const d=F(f.cls,l);if(d!==void 0)return z(d,f,[])}const _=j(f);if(Number.isNaN(_))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(_))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(a(_))});t("fabs",o=>(x("math.fabs",o,1,1),Math.abs(j(o[0])))),t("gcd",o=>{let a=0n;for(const l of o){let u=Gt(_n(l)),f=a;for(;f;)[u,f]=[f,u%f];a=u}return a}),t("lcm",o=>{let a=1n;for(const l of o){const u=Gt(_n(l));if(a===0n||u===0n){a=0n;continue}let f=a,_=u;for(;_;)[f,_]=[_,f%_];a=a/f*u}return a}),t("pow",o=>{x("pow",o,2,2);const a=j(o[0]),l=j(o[1]);if(a===0&&l<0&&Number.isFinite(l)||a<0&&Number.isFinite(a)&&!Number.isInteger(l)&&Number.isFinite(l))throw n();if(a===1||l===0)return 1;const u=Math.pow(a,l);if(!Number.isFinite(u)&&Number.isFinite(a)&&Number.isFinite(l))throw r();return u}),i("exp",Math.exp),i("exp2",o=>Math.pow(2,o)),i("expm1",Math.expm1),t("log",o=>{x("log",o,1,2);const a=Oi(o[0],"log");if(o.length<2)return a;const l=Oi(o[1],"log");if(l===0)throw c("ZeroDivisionError","division by zero");return a/l}),t("log2",o=>{if(x("math.log2",o,1,1),ae(o[0])&&W(o[0])>0n){const a=W(o[0]);if((a&a-1n)===0n)return St(a)-1}return Oi(o[0],"log2")/Math.LN2}),t("log10",o=>(x("math.log10",o,1,1),typeof o[0]=="number"&&o[0]>0?Math.log10(o[0]):ae(o[0])&&W(o[0])>0n&&St(W(o[0]))<1e3?Math.log10(Number(W(o[0]))):Oi(o[0],"log10")/Math.LN10)),t("log1p",o=>{x("math.log1p",o,1,1);const a=j(o[0]);if(a<=-1)throw n();return Math.log1p(a)});for(const o of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","cbrt"])i(o,Math[o]);t("atan2",o=>(x("atan2",o,2,2),Math.atan2(j(o[0]),j(o[1])))),t("hypot",o=>Math.hypot(...o.map(a=>j(a)))),t("dist",o=>{x("dist",o,2,2);const a=J(o[0]),l=J(o[1]);if(a.length!==l.length)throw c("ValueError","both points must have the same number of dimensions");return Math.hypot(...a.map((u,f)=>j(u)-j(l[f])))}),t("degrees",o=>j(o[0])*(180/Math.PI)),t("radians",o=>j(o[0])*(Math.PI/180)),t("factorial",o=>{if(x("math.factorial",o,1,1),typeof o[0]=="number")throw c("TypeError","'float' object cannot be interpreted as an integer");const a=_n(o[0]);if(a<0n)throw c("ValueError","factorial() not defined for negative values");if(a>300000n)throw c("MemoryError","that factorial is too gigantic");return a<2n?1n:Ai(2n,a)}),t("comb",o=>{x("comb",o,2,2);const a=_n(o[0]);let l=_n(o[1]);if(a<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>a-l&&(l=a-l),l>200000n)throw c("MemoryError","that number is too gigantic");let u=1n;for(let f=0n;f<l;f++)u=u*(a-f)/(f+1n);return u}),t("perm",o=>{x("perm",o,1,2);const a=_n(o[0]),l=o.length>1&&o[1]!==null?_n(o[1]):a;if(a<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>300000n)throw c("MemoryError","that number is too gigantic");return l===0n?1n:Ai(a-l+1n,a)}),t("prod",(o,a)=>{const[l,u]=Y("prod",o,a||P,["iterable","start"],1);let f=u===void 0?1n:u;const _=ee(l);for(let d=_();d!==I;d=_())Ne(),f=Xe("*",f,d);return f}),t("fsum",o=>(x("math.fsum",o,1,1),R_(J(o[0])))),t("sumprod",o=>{x("sumprod",o,2,2);const a=J(o[0]),l=J(o[1]);if(a.length!==l.length)throw c("ValueError","Inputs are not the same length");let u=0n;for(let f=0;f<a.length;f++)u=Xe("+",u,Xe("*",a[f],l[f]));return u}),t("isclose",(o,a)=>{const[l,u,f,_]=Y("isclose",o,a||P,["a","b","rel_tol","abs_tol"],2),d=j(l),h=j(u),b=f===void 0?1e-9:j(f),E=_===void 0?0:j(_);if(b<0||E<0)throw c("ValueError","tolerances must be non-negative");if(d===h)return!0;if(!Number.isFinite(d)||!Number.isFinite(h))return!1;const N=Math.abs(h-d);return N<=Math.abs(b*h)||N<=Math.abs(b*d)||N<=E}),t("isfinite",o=>Number.isFinite(j(o[0]))),t("isinf",o=>{const a=j(o[0]);return a===1/0||a===-1/0}),t("isnan",o=>Number.isNaN(j(o[0]))),t("copysign",o=>{const a=Math.abs(j(o[0])),l=j(o[1]);return l<0||Object.is(l,-0)||Number.isNaN(l)&&!1?-a:a}),t("fmod",o=>{const a=j(o[0]),l=j(o[1]);if(l===0||!Number.isFinite(a)){if(Number.isNaN(a)||Number.isNaN(l))return NaN;throw n()}return a%l}),t("remainder",o=>{const a=j(o[0]),l=j(o[1]);if(Number.isNaN(a)||Number.isNaN(l))return NaN;if(!Number.isFinite(a)||l===0)throw n();if(!Number.isFinite(l))return a;const u=a/l,f=Lf(u);let _=a-f*l;return Math.abs(_)*2===Math.abs(l)&&(_=a-2*Math.round(u/2)*l),_===0?a<0?-0:0:_}),t("modf",o=>{const a=j(o[0]);if(!Number.isFinite(a))return new w([Number.isNaN(a)?a:a>0?0:-0,a]);const l=Math.trunc(a);return new w([a-l===0&&a<0?-0:a-l,l])}),t("frexp",o=>{const a=j(o[0]);if(a===0||!Number.isFinite(a))return new w([a,0n]);let l=Math.max(-1073,Math.floor(Math.log2(Math.abs(a)))+1),u=a*Math.pow(2,-l);for(;Math.abs(u)<.5;)u*=2,l--;for(;Math.abs(u)>=1;)u/=2,l++;return new w([u,BigInt(l)])}),t("ldexp",o=>{const a=j(o[0]),l=Number(_n(o[1]));if(a===0||!Number.isFinite(a))return a;let u=a,f=l;for(;f>1e3;)u*=Math.pow(2,1e3),f-=1e3;for(;f<-1e3;)u*=Math.pow(2,-1e3),f+=1e3;if(u*=Math.pow(2,f),!Number.isFinite(u))throw r();return u}),t("nextafter",(o,a)=>{x("nextafter",o,2,2);const l=j(o[0]),u=j(o[1]),{steps:f}=zr("nextafter",a,["steps"]),_=f==null?1n:Re(f);if(_===null)throw c("TypeError",`'${k(f)}' object cannot be interpreted as an integer`);if(_<0n)throw c("ValueError","steps must be a non-negative integer");if(Number.isNaN(l)||Number.isNaN(u))return NaN;const d=N=>{it.setFloat64(0,N);const y=it.getBigUint64(0);return y>>63n?(1n<<63n)-y:y},h=d(l),b=d(u),E=b>h?h+_:h-_;return(b>h?E>=b:E<=b)?u:(it.setBigUint64(0,E<0n?(1n<<63n)-E:E),it.getFloat64(0))}),t("ulp",o=>{const a=Math.abs(j(o[0]));return Number.isFinite(a)?a===Number.MAX_VALUE?Math.pow(2,971):(it.setFloat64(0,a),it.setBigUint64(0,it.getBigUint64(0)+1n),it.getFloat64(0)-a):a}),t("fma",o=>j(o[0])*j(o[1])+j(o[2])),t("gamma",o=>da(j(o[0]))),t("lgamma",o=>{const a=j(o[0]);if(a<=0&&Number.isInteger(a))throw n();return Math.log(Math.abs(da(a)))}),t("erf",o=>Yf(j(o[0]))),t("erfc",o=>L_(j(o[0])));for(const[o,a]of[[1,"degrees radians erf erfc gamma lgamma frexp modf isfinite isinf isnan ulp"],[2,"copysign fmod ldexp remainder"],[3,"fma"]])for(const l of a.split(" ")){const u=e[l],f=u.fn,_="math."+l;u.fn=d=>(x(_,d,o,o),f(d))}}),Ke("cmath",e=>{const t=s=>s instanceof q?s:new q(j(s),0),n=(s,i)=>{e[s]=he(s,i)};Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,infj:new q(0,1/0),nanj:new q(0,NaN)});const r=s=>{if(s.re===0&&s.im===0)return new q(0,s.im);const i=Math.hypot(s.re,s.im),o=Math.sqrt((i+Math.abs(s.re))/2);return s.re>=0?new q(o,s.im/(2*o)):new q(Math.abs(s.im)/(2*o),s.im>=0?o:-o)};n("sqrt",s=>r(t(s[0]))),n("phase",s=>{const i=t(s[0]);return Math.atan2(i.im,i.re)}),n("polar",s=>{const i=t(s[0]);return new w([Math.hypot(i.re,i.im),Math.atan2(i.im,i.re)])}),n("rect",s=>{const i=j(s[0]),o=j(s[1]);return new q(i*Math.cos(o),i*Math.sin(o))}),n("exp",s=>{const i=t(s[0]),o=Math.exp(i.re);return new q(o*Math.cos(i.im),o*Math.sin(i.im))}),n("log",s=>{const i=t(s[0]);let o=new q(Math.log(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re));if(s.length>1){const a=t(s[1]);o=ro(o,new q(Math.log(Math.hypot(a.re,a.im)),Math.atan2(a.im,a.re)))}return o}),n("log10",s=>{const i=t(s[0]);return new q(Math.log10(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re)/Math.LN10)}),n("sin",s=>{const i=t(s[0]);return new q(Math.sin(i.re)*Math.cosh(i.im),Math.cos(i.re)*Math.sinh(i.im))}),n("cos",s=>{const i=t(s[0]);return new q(Math.cos(i.re)*Math.cosh(i.im),-Math.sin(i.re)*Math.sinh(i.im))}),n("isclose",(s,i)=>{const o=t(s[0]),a=t(s[1]),l=i&&i.rel_tol!==void 0?j(i.rel_tol):1e-9,u=i&&i.abs_tol!==void 0?j(i.abs_tol):0,f=Math.hypot(o.re-a.re,o.im-a.im);return f<=l*Math.hypot(o.re,o.im)||f<=l*Math.hypot(a.re,a.im)||f<=u}),n("isfinite",s=>{const i=t(s[0]);return Number.isFinite(i.re)&&Number.isFinite(i.im)}),n("isnan",s=>{const i=t(s[0]);return Number.isNaN(i.re)||Number.isNaN(i.im)}),n("isinf",s=>{const i=t(s[0]);return Math.abs(i.re)===1/0||Math.abs(i.im)===1/0})}),Ke("time",e=>{const t=(s,i)=>{e[s]=he(s,i)},n=Date.now()/1e3-wt()/1e3;t("time",()=>n+wt()/1e3),t("time_ns",()=>BigInt(Math.round((n+wt()/1e3)*1e9))),t("perf_counter",()=>wt()/1e3),t("perf_counter_ns",()=>BigInt(Math.round(wt()*1e6))),t("monotonic",()=>wt()/1e3),t("monotonic_ns",()=>BigInt(Math.round(wt()*1e6))),t("process_time",()=>(wt()-g.t0)/1e3),t("process_time_ns",()=>BigInt(Math.round((wt()-g.t0)*1e6))),t("sleep",s=>{if(j(s[0])<0)throw c("ValueError","sleep length must be non-negative");return null});const r=s=>new w([BigInt(s.getFullYear()),BigInt(s.getMonth()+1),BigInt(s.getDate()),BigInt(s.getHours()),BigInt(s.getMinutes()),BigInt(s.getSeconds()),BigInt((s.getDay()+6)%7),BigInt(Math.floor((s-new Date(s.getFullYear(),0,1))/864e5)+1),-1n]);t("localtime",s=>r(s.length&&s[0]!==null?new Date(j(s[0])*1e3):new Date)),t("gmtime",s=>{const i=s.length&&s[0]!==null?new Date(j(s[0])*1e3):new Date;return r(new Date(i.getTime()+i.getTimezoneOffset()*6e4))}),t("ctime",s=>new Date(s.length&&s[0]!==null?j(s[0])*1e3:Date.now()).toString().slice(0,24)),t("strftime",s=>{const i=Oe(s[0],"strftime() argument 1"),o=s.length>1?J(s[1]).map(_=>Number(_)):null,a=o?new Date(o[0],o[1]-1,o[2],o[3],o[4],o[5]):new Date,l=(_,d=2)=>String(_).padStart(d,"0"),u=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"];return i.replace(/%([a-zA-Z%])/g,(_,d)=>({Y:a.getFullYear(),m:l(a.getMonth()+1),d:l(a.getDate()),H:l(a.getHours()),M:l(a.getMinutes()),S:l(a.getSeconds()),y:l(a.getFullYear()%100),A:u[a.getDay()],a:u[a.getDay()].slice(0,3),B:f[a.getMonth()],b:f[a.getMonth()].slice(0,3),j:l(Math.floor((a-new Date(a.getFullYear(),0,1))/864e5)+1,3),p:a.getHours()<12?"AM":"PM",I:l((a.getHours()+11)%12+1),"%":"%"})[d]??_)})});const A=(e,t,n)=>{e[t]=he(t,n),e.__name__&&(e[t].of=e.__name__+".")},or=(e,t)=>typeof e=="bigint"&&typeof t=="bigint"||typeof e=="number"&&typeof t=="number"?e<t:Un("<",e,t),Ns=e=>e??null,zr=(e,t,n)=>{const r={};if(t)for(const s in t){if(!n.includes(s))throw Yt(e,s,n);r[s]=t[s]}return r},Is=(e,t)=>{if(!Array.isArray(e))throw c("TypeError",`${t}() argument 1 must be list, not ${k(e)}`);return e};function z_(e){let t=1n<<BigInt(Math.ceil(St(e)/3)+1);for(;;){const n=(2n*t+e/(t*t))/3n;if(n>=t)return t;t=n}}let ma=null,Xf=null;function B_(e){const t=(1n<<64n)-1n;if(!ma){const l=[];for(let u=2;l.length<80;u++)l.every(f=>u%f)&&l.push(u);ma=l.map(u=>z_(BigInt(u)<<192n)&t),Xf=l.slice(0,8).map(u=>Hf(BigInt(u)<<128n)&t)}const n=(l,u)=>(l>>BigInt(u)|l<<BigInt(64-u))&t,r=e.slice(),s=BigInt(e.length)*8n;for(r.push(128);r.length%128!==112;)r.push(0);for(let l=15;l>=0;l--)r.push(Number(s>>BigInt(l*8)&0xffn));const i=Xf.slice(),o=new Array(80);for(let l=0;l<r.length;l+=128){for(let y=0;y<16;y++){let O=0n;for(let M=0;M<8;M++)O=O<<8n|BigInt(r[l+y*8+M]);o[y]=O}for(let y=16;y<80;y++){const O=n(o[y-15],1)^n(o[y-15],8)^o[y-15]>>7n,M=n(o[y-2],19)^n(o[y-2],61)^o[y-2]>>6n;o[y]=o[y-16]+O+o[y-7]+M&t}let[u,f,_,d,h,b,E,N]=i;for(let y=0;y<80;y++){const O=N+(n(h,14)^n(h,18)^n(h,41))+(h&b^~h&t&E)+ma[y]+o[y]&t,M=(n(u,28)^n(u,34)^n(u,39))+(u&f^u&_^f&_)&t;N=E,E=b,b=h,h=d+O&t,d=_,_=f,f=u,u=O+M&t}[u,f,_,d,h,b,E,N].forEach((y,O)=>{i[O]=i[O]+y&t})}const a=[];for(const l of i)for(let u=7;u>=0;u--)a.push(Number(l>>BigInt(u*8)&0xffn));return a}function P_(e,t){e[0]=19650218;for(let s=1;s<624;s++)e[s]=Math.imul(1812433253,e[s-1]^e[s-1]>>>30)+s>>>0;let n=1,r=0;for(let s=Math.max(624,t.length);s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1664525))+t[r]+r>>>0,n++,r++,n>=624&&(e[0]=e[623],n=1),r>=t.length&&(r=0);for(let s=623;s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(e[0]=e[623],n=1);e[0]=2147483648}function $i(e){const t=e.mt;if(e.i>=624){let r=0,s;for(;r<227;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r+397]^s>>>1^(s&1?2567483615:0);for(;r<623;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r-227]^s>>>1^(s&1?2567483615:0);s=t[623]&2147483648|t[0]&2147483647,t[623]=t[396]^s>>>1^(s&1?2567483615:0),e.i=0}let n=t[e.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}const Mt=e=>(($i(e)>>>5)*67108864+($i(e)>>>6))/9007199254740992;function Mi(e,t){if(t<0)throw c("ValueError","number of bits must be non-negative");if(t===0)return 0n;if(t<=32)return BigInt($i(e)>>>32-t);let n=0n,r=0n;for(let s=t;s>0;s-=32,r+=32n){let i=$i(e);s<32&&(i>>>=32-s),n|=BigInt(i)<<r}return n}function Qt(e,t){const n=St(t);let r=Mi(e,n);for(;r>=t;)r=Mi(e,n);return r}function ha(e,t){let n;if(t=de(t),t==null)n=BigInt(Math.floor(Math.random()*4503599627370496))*4096n+BigInt(Date.now()%4096);else if(ae(t))n=Gt(W(t));else if(typeof t=="number"||t instanceof q)n=BigInt.asUintN(64,kn(t));else if(typeof t=="string"||t instanceof C){const s=typeof t=="string"?yi(t,"utf-8","surrogatepass"):t.a.slice();n=0n;for(const i of s.concat(B_(s)))n=n<<8n|BigInt(i)}else throw c("TypeError",`The only supported seed types are:
None, int, float, str, bytes, and bytearray.`);const r=[];do r.push(Number(n&0xffffffffn)),n>>=32n;while(n>0n);P_(e.mt,r),e.i=624,e.gauss=null}const Zf=()=>({mt:new Uint32Array(624),i:625,gauss:null});function j_(e,t){const[n,r,s]=t,i=(_,d)=>{const h=Re(_);if(h===null)throw c("TypeError",`'${k(_)}' object cannot be interpreted as an integer`);return h},o=i(n);if(r==null){if(s!==void 0&&s!==1n)throw c("TypeError","Missing a non-None stop argument");if(o>0n)return Qt(e,o);throw c("ValueError","empty range for randrange()")}const a=i(r),l=a-o,u=s===void 0?1n:i(s);if(u===1n){if(l>0n)return o+Qt(e,l);throw c("ValueError",`empty range in randrange(${Z(n)}, ${Z(r)})`)}let f;if(u>0n)f=Rs(l+u-1n,u);else if(u<0n)f=Rs(l+u+1n,u);else throw c("ValueError","zero step for randrange()");if(f<=0n)throw c("ValueError",`empty range in randrange(${Z(n)}, ${Z(r)}, ${Z(s)})`);return o+u*Qt(e,f)}function Jf(e,t,n,r){for(;n<r;){const s=n+r>>1;or(t,e[s])?r=s:n=s+1}return n}const Ts=nt("Random","random",{__init__:e=>(e[0].st=Zf(),ha(e[0].st,e.length>1?e[1]:null),null),seed:(e,t)=>{const[n]=Y("seed",e.slice(1),t||P,["a","version"]);return ha(e[0].st,n===void 0?null:n),null},random:e=>(e.length>1&&x("Random.random",e.slice(1),0,0),Mt(e[0].st)),getrandbits:e=>(x("Random.getrandbits",e.slice(1),1,1),Mi(e[0].st,re(e[1]))),randbytes:fe("Random.randbytes(self, n)",e=>{const t=re(e[1]);let n=Mi(e[0].st,t*8);const r=[];for(let s=0;s<t;s++)r.push(Number(n&255n)),n>>=8n;return new C(r,!1)}),randrange:fe("Random.randrange(self, start, stop=, step=)",e=>j_(e[0].st,e.slice(1))),randint:fe("Random.randint(self, a, b)",e=>{const[t,n]=e.slice(1).map(r=>{const s=Re(r);if(s===null)throw c("TypeError",`'${k(r)}' object cannot be interpreted as an integer`);return s});if(n<t)throw c("ValueError",`empty range in randint(${t}, ${n})`);return t+Qt(e[0].st,n-t+1n)}),choice:fe("Random.choice(self, seq)",e=>{const t=e[1];if((t instanceof K||t instanceof $)&&!t.m.size)throw c("IndexError","Cannot choose from an empty sequence");const n=gt(t);if(n===0n)throw c("IndexError","Cannot choose from an empty sequence");return we(t,Qt(e[0].st,n))}),shuffle:fe("Random.shuffle(self, x)",e=>{const t=e[1],n=e[0].st;if(Array.isArray(t)&&!t.cls){for(let r=t.length-1;r>0;r--){const s=Number(Qt(n,BigInt(r+1))),i=t[r];t[r]=t[s],t[s]=i}return null}for(let r=Number(gt(t))-1;r>0;r--){const s=Qt(n,BigInt(r+1)),i=BigInt(r),o=we(t,i);_t(t,i,we(t,s)),_t(t,s,o)}return null}),sample:fe("Random.sample(self, population, k, *, counts=)",(e,t)=>{const n=e[0].st,[,r,s]=e,{counts:i}=t;if(r instanceof K||r instanceof $||!(Array.isArray(r)||r instanceof w||typeof r=="string"||r instanceof Te||r instanceof C||me(r)))throw c("TypeError","Population must be a sequence.  For dicts or sets, use sorted(d).");const o=Number(gt(r)),a=re(s);if(i!==null){const f=[];let _=0n;for(const b of J(i))_=Xe("+",_,b),f.push(_);if(f.length!==o)throw c("ValueError","The number of counts does not match the population");const d=f.length?f.pop():0n;if(!ae(d))throw c("TypeError","Counts must be integers");if(d<0n)throw c("ValueError","Counts must be non-negative");return xe(e[0],"sample",[new Te(0n,W(d),1n),BigInt(a)],null).map(b=>we(r,BigInt(Jf(f,b,0,f.length))))}if(!(a>=0&&a<=o))throw c("ValueError","Sample larger than population or is negative");const l=new Array(a);let u=21;if(a>5&&(u+=4**Math.ceil(Math.log(a*3)/Math.log(4))),o<=u){const f=J(r);for(let _=0;_<a;_++){const d=Number(Qt(n,BigInt(o-_)));l[_]=f[d],f[d]=f[o-_-1]}}else{const f=new Set;for(let _=0;_<a;_++){let d=Number(Qt(n,BigInt(o)));for(;f.has(d);)d=Number(Qt(n,BigInt(o)));f.add(d),l[_]=we(r,BigInt(d))}}return l}),choices:fe("Random.choices(self, population, weights=, *, cum_weights=, k=)",(e,t)=>{const n=e[0].st,[,r,s]=e,i=t.k===null?1:re(t.k);let o=t.cum_weights;const a=Number(gt(r));if(o===null){if(s==null){const _=[];for(let d=0;d<i;d++)_.push(we(r,BigInt(Math.floor(Mt(n)*a))));return _}o=[];let f=null;for(const _ of J(s))f=f===null?_:Xe("+",f,_),o.push(f)}else if(s!=null)throw c("TypeError","Cannot specify both weights and cumulative weights");if(o=J(o),o.length!==a)throw c("ValueError","The number of weights does not match the population");const l=j(o[o.length-1])+0;if(l<=0)throw c("ValueError","Total of weights must be greater than zero");if(!Number.isFinite(l))throw c("ValueError","Total of weights must be finite");const u=[];for(let f=0;f<i;f++)u.push(we(r,BigInt(Jf(o,Mt(n)*l,0,a-1))));return u}),uniform:fe("Random.uniform(self, a, b)",e=>{const t=j(e[1]),n=j(e[2]);return t+(n-t)*Mt(e[0].st)}),triangular:fe("Random.triangular(self, low=, high=, mode=)",e=>{const[,t,n,r]=e;let s=t===void 0?0:j(t),i=n===void 0?1:j(n),o=Mt(e[0].st),a;if(i===s)return s;if(a=r==null?.5:(j(r)-s)/(i-s),o>a){o=1-o,a=1-a;const l=s;s=i,i=l}return s+(i-s)*Math.sqrt(o*a)}),gauss:fe("Random.gauss(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st;let s=r.gauss;if(r.gauss=null,s===null){const i=Mt(r)*2*Math.PI,o=Math.sqrt(-2*Math.log(1-Mt(r)));s=Math.cos(i)*o,r.gauss=Math.sin(i)*o}return(t===void 0?0:j(t))+s*(n===void 0?1:j(n))}),normalvariate:fe("Random.normalvariate(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st,s=4*Math.exp(-.5)/Math.sqrt(2);let i;for(;;){const o=Mt(r),a=1-Mt(r);if(i=s*(o-.5)/a,i*i/4<=-Math.log(a))break}return(t===void 0?0:j(t))+i*(n===void 0?1:j(n))}),lognormvariate:fe("Random.lognormvariate(self, mu=, sigma=)",e=>Math.exp(xe(e[0],"normalvariate",e.slice(1).filter(t=>t!==void 0),null))),expovariate:fe("Random.expovariate(self, lambd=)",e=>-Math.log(1-Mt(e[0].st))/(e[1]===void 0?1:j(e[1]))),paretovariate:fe("Random.paretovariate(self, alpha)",e=>1/Math.pow(1-Mt(e[0].st),1/j(e[1]))),weibullvariate:fe("Random.weibullvariate(self, alpha, beta)",e=>j(e[1])*Math.pow(-Math.log(1-Mt(e[0].st)),1/j(e[2]))),getstate:fe("Random.getstate(self)",e=>new w([3n,new w([...e[0].st.mt].map(BigInt).concat([BigInt(e[0].st.i)])),e[0].st.gauss])),setstate:fe("Random.setstate(self, state)",e=>{const t=J(e[1]),n=J(t[1]),r=e[0].st;for(let s=0;s<624;s++)r.mt[s]=Number(W(n[s]));return r.i=Number(W(n[624])),r.gauss=t[2],null})});Ke("random",e=>{const t=new oe(Ts);t.st=Zf(),ha(t.st,null),e.Random=Ts;for(const n of Object.keys(Ts.d))n.startsWith("_")||(e[n]=new tt(t,Ts.d[n]));e.SystemRandom=Ts});function Qf(e,t,n,r){const s=e[n];for(;n>t;){const i=n-1>>1,o=e[i];if(r(s,o)){e[n]=o,n=i;continue}break}e[n]=s}function Ci(e,t,n){const r=e.length,s=t,i=e[t];let o=2*t+1;for(;o<r;){const a=o+1;a<r&&!n(e[o],e[a])&&(o=a),e[t]=e[o],t=o,o=2*t+1}e[t]=i,Qf(e,s,t,n)}const V_=(e,t)=>or(t,e);Ke("heapq",e=>{for(const[n,r]of[["",or],["_max",V_]])A(e,"heappush"+n,s=>{x("heappush"+n,s,2,2);const i=Is(s[0],"heappush"+n);return i.push(s[1]),Qf(i,0,i.length-1,r),null}),A(e,"heappop"+n,s=>{x("heappop"+n,s,1,1);const i=Is(s[0],"heappop"+n);if(!i.length)throw c("IndexError","index out of range");const o=i.pop();if(!i.length)return o;const a=i[0];return i[0]=o,Ci(i,0,r),a}),A(e,"heapreplace"+n,s=>{x("heapreplace"+n,s,2,2);const i=Is(s[0],"heapreplace"+n);if(!i.length)throw c("IndexError","index out of range");const o=i[0];return i[0]=s[1],Ci(i,0,r),o}),A(e,"heappushpop"+n,s=>{x("heappushpop"+n,s,2,2);const i=Is(s[0],"heappushpop"+n);if(i.length&&r(i[0],s[1])){const o=i[0];return i[0]=s[1],Ci(i,0,r),o}return s[1]}),A(e,"heapify"+n,s=>{x("heapify"+n,s,1,1);const i=Is(s[0],"heapify"+n);for(let o=(i.length>>1)-1;o>=0;o--)Ne(),Ci(i,o,r);return null});for(const n of["heappop_max","heapreplace_max","heapify_max","heappush_max","heappushpop_max"])e["_"+n]=e[n];const t=(n,r)=>fe(n+"(n, iterable, key=)",s=>{const i=re(s[0]),o=J(s[1]);return i<=0?[]:(wi(o,Ns(s[2]),r),o.slice(0,i))});A(e,"nsmallest",t("nsmallest",!1)),A(e,"nlargest",t("nlargest",!0)),A(e,"merge",(n,r)=>{const s=zr("merge",r,["key","reverse"]),i=Ns(s.key),o=s.reverse!==void 0&&V(s.reverse),a=n.map(ee),l=a.map(()=>I),u=[];let f=!1;const _=d=>{l[d]=a[d](),l[d]!==I&&(u[d]=i===null?l[d]:L(i,[l[d]],null))};return new Se(()=>{if(!f){f=!0;for(let b=0;b<a.length;b++)_(b)}let d=-1;for(let b=0;b<a.length;b++)l[b]!==I&&(d<0||(o?or(u[d],u[b]):or(u[b],u[d])))&&(d=b);if(d<0)return I;const h=l[d];return _(d),h},"generator")})}),Ke("bisect",e=>{const t=(r,s,i)=>{const[o,a,l,u,f]=Y(r,s,i||P,["a","x","lo","hi","key"],2,0,4),_=l===void 0?0:re(l);if(_<0)throw c("ValueError","lo must be non-negative");return[o,a,_,u==null?Number(gt(o)):re(u),Ns(f)]},n=(r,s,i,o,a,l)=>{const u=Array.isArray(r)&&!r.cls;for(;i<o;){const f=Math.floor((i+o)/2);let _=u?r[f]:we(r,BigInt(f));a!==null&&(_=L(a,[_],null)),(l?or(s,_):or(_,s))?l?o=f:i=f+1:l?i=f+1:o=f}return i};for(const[r,s]of[["bisect_left",!1],["bisect_right",!0],["bisect",!0]])A(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o);return BigInt(n(a,l,u,f,_,s))});for(const[r,s]of[["insort_left",!1],["insort_right",!0],["insort",!0]])A(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o),d=n(a,_===null?l:L(_,[l],null),u,f,_,s);return Array.isArray(a)&&!a.cls?a.splice(d,0,l):xe(a,"insert",[BigInt(d),l],null),null})}),Ke("itertools",e=>{const t=(s,i,o)=>{const a=new Se(i,"itertools."+s);return o&&(a.rep=o),a};A(e,"count",(s,i)=>{const[o,a]=Y("count",s,i||P,["start","step"]);let l=o===void 0?0n:o;const u=a===void 0?1n:a;if(!ye(l)&&!(l instanceof q)&&!me(l))throw c("TypeError","a number is required");const f=t("count",()=>{const _=l;return l=typeof l=="bigint"&&typeof u=="bigint"?l+u:Xe("+",l,u),_});return f.rep=()=>`count(${Z(l)}${a===void 0||u===1n?"":", "+Z(u)})`,f}),A(e,"cycle",s=>{x("cycle",s,1,1);const i=ee(s[0]),o=[];let a=-1;return t("cycle",()=>{if(a<0){const u=i();if(u!==I)return o.push(u),u;if(!o.length)return I;a=0}if(!o.length)return I;const l=o[a];return a=(a+1)%o.length,l})}),A(e,"repeat",(s,i)=>{const[o,a]=Y("repeat",s,i||P,["object","times"],1);let l=a===void 0?-1:Math.max(0,re(a));const u=t("repeat",()=>l===0?I:(l>0&&l--,o));return u.rep=()=>`repeat(${Z(o)}${a===void 0?"":", "+l})`,u}),A(e,"accumulate",(s,i)=>{const[o,a,l]=Y("accumulate",s,i||P,["iterable","func","initial"],1,0,2),u=Ns(a),f=ee(o);let _=l===void 0?null:l,d=!0;return t("accumulate",()=>{if(d)return d=!1,_===null&&(_=f()),_;if(_===I)return I;const h=f();return h===I?I:(_=u===null?Xe("+",_,h):L(u,[_,h],null),_)})}),A(e,"batched",(s,i)=>{const[o,a,l]=Y("batched",s,i||P,["iterable","n","strict"],2,0,2),u=re(a),f=ee(o);if(u<1)throw c("ValueError","n must be at least one");return t("batched",()=>{const _=[];for(;_.length<u;){const d=f();if(d===I)break;_.push(d)}if(!_.length)return I;if(l!==void 0&&V(l)&&_.length!==u)throw c("ValueError","batched(): incomplete batch");return new w(_)})});const n=s=>{const i=ee(s);let o=null;return t("chain",()=>{for(;;){if(o===null){const l=i();if(l===I)return I;o=ee(l)}const a=o();if(a!==I)return a;o=null}})};A(e,"chain",s=>n(s)),e.chain.d=new Q,e.chain.d.from_iterable=he("from_iterable",s=>(x("from_iterable",s,1,1),n(s[0]))),A(e,"compress",(s,i)=>{const o=Y("compress",s,i||P,["data","selectors"],2),a=ee(o[0]),l=ee(o[1]);return t("compress",()=>{for(;;){const u=a(),f=l();if(u===I||f===I)return I;if(V(f))return u}})}),A(e,"dropwhile",s=>{x("dropwhile",s,2,2);const i=ee(s[1]);let o=!0;return t("dropwhile",()=>{for(;;){const a=i();if(a===I)return I;if(!(o&&V(L(s[0],[a],null))))return o=!1,a}})}),A(e,"takewhile",s=>{x("takewhile",s,2,2);const i=ee(s[1]);let o=!1;return t("takewhile",()=>{if(o)return I;const a=i();return a===I?I:V(L(s[0],[a],null))?a:(o=!0,I)})}),A(e,"filterfalse",s=>{x("filterfalse",s,2,2);const i=ee(s[1]);return t("filterfalse",()=>{for(;;){const o=i();if(o===I)return I;if(!V(s[0]===null?o:L(s[0],[o],null)))return o}})}),A(e,"groupby",(s,i)=>{const[o,a]=Y("groupby",s,i||P,["iterable","key"],1),l=Ns(a),u=ee(o),f={};let _=f,d=f,h=f,b=0,E=!1;const N=M=>l===null?M:L(l,[M],null),y=()=>{const M=u();return M===I?(E=!0,!1):(h=M,d=N(M),!0)},O=(M,G)=>M!==f&&G!==f&&Ue(M,G);return t("groupby",()=>{if(b++,E)return I;for(;d===f||O(d,_);)if(!y())return I;_=d;const M=b,G=_;let Ee=!0;const Bn=t("_grouper",()=>M!==b||E?I:Ee?(Ee=!1,O(d,G)?h:I):!y()||!O(d,G)?I:h);return new w([_,Bn])})}),A(e,"islice",s=>{x("islice",s,2,4);const i=(d,h)=>{if(d===null)return null;const b=Re(d);if(b===null||b<0n||b>9223372036854775807n)throw c("ValueError",h);return Number(b)};let o=0,a,l=1;if(s.length===2)a=i(s[1],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.");else if(o=i(s[1],"Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.")||0,a=i(s[2],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize."),s.length>3&&s[3]!==null){const d=Re(s[3]);if(d===null||d<1n)throw c("ValueError","Step for islice() must be a positive integer or None.");l=Number(d)}const u=ee(s[0]);let f=0,_=o;return t("islice",()=>{if(a!==null&&_>=a){for(;f<a&&u()!==I;)f++;return I}for(;;){const d=u();if(d===I)return _=1/0,I;if(f++===_)return _+=l,d}})}),A(e,"pairwise",s=>{x("pairwise",s,1,1);const i=ee(s[0]);let o=I,a=!1;return t("pairwise",()=>{if(a||(a=!0,o=i()),o===I)return I;const l=i();if(l===I)return o=I,I;const u=new w([o,l]);return o=l,u})}),A(e,"starmap",s=>{x("starmap",s,2,2);const i=ee(s[1]);return t("starmap",()=>{const o=i();return o===I?I:L(s[0],J(o),null)})}),A(e,"tee",s=>{x("tee",s,1,2);const i=s.length>1?re(s[1]):2;if(i<0)throw c("ValueError","n must be >= 0");const o=ee(s[0]),a=[],l=new Array(i).fill(0);let u=0;const f=[];for(let _=0;_<i;_++)f.push(t("_tee",()=>{if(l[_]-u>=a.length){const E=o();if(E===I)return I;a.push(E)}const h=a[l[_]-u];l[_]++;const b=Math.min(...l)-u;return b>64&&(a.splice(0,b),u+=b),h}));return new w(f)}),A(e,"zip_longest",(s,i)=>{const{fillvalue:o}=zr("zip_longest",i,["fillvalue"]),a=o===void 0?null:o,l=s.map(ee),u=l.map(()=>!0);let f=l.length;return t("zip_longest",()=>{if(!f)return I;const _=[];for(let d=0;d<l.length;d++){if(!u[d]){_.push(a);continue}const h=l[d]();if(h===I){if(u[d]=!1,f--,!f)return I;_.push(a)}else _.push(h)}return new w(_)})}),A(e,"product",(s,i)=>{const{repeat:o}=zr("product",i,["repeat"]),a=o===void 0?1:re(o);if(a<0)throw c("ValueError","repeat argument cannot be negative");const l=s.map(J),u=[];for(let h=0;h<a;h++)u.push(...l);const f=new Array(u.length).fill(0);let _=u.some(h=>!h.length),d=!0;return t("product",()=>{if(_)return I;if(d)d=!1;else{let h=u.length-1;for(;h>=0&&(f[h]++,!(f[h]<u[h].length));h--)f[h]=0;if(h<0)return _=!0,I}return Ne(),new w(u.map((h,b)=>h[f[b]]))})}),A(e,"permutations",(s,i)=>{const[o,a]=Y("permutations",s,i||P,["iterable","r"],1),l=J(o),u=l.length,f=a==null?u:re(a);if(f<0)throw c("ValueError","r must be non-negative");const _=[...Array(u).keys()],d=[];for(let E=u;E>u-f;E--)d.push(E);let h=!0,b=f>u;return t("permutations",()=>{if(b)return I;if(h)return h=!1,new w(_.slice(0,f).map(E=>l[E]));Ne();for(let E=f-1;E>=0;E--)if(d[E]--,d[E]===0){const N=_.splice(E,1)[0];_.push(N),d[E]=u-E}else{const N=d[E],y=_[E];return _[E]=_[u-N],_[u-N]=y,new w(_.slice(0,f).map(O=>l[O]))}return b=!0,I})});const r=(s,i)=>(o,a)=>{const[l,u]=Y(s,o,a||P,["iterable","r"],2),f=J(l),_=f.length,d=re(u);if(d<0)throw c("ValueError","r must be non-negative");const h=i?new Array(d).fill(0):[...Array(d).keys()];let b=!0,E=i?!_&&d>0:d>_;return t(s,()=>{if(E)return I;if(b)return b=!1,new w(h.map(y=>f[y]));Ne();let N=d-1;if(i){for(;N>=0&&h[N]===_-1;)N--;if(N<0)return E=!0,I;const y=h[N]+1;for(let O=N;O<d;O++)h[O]=y}else{for(;N>=0&&h[N]===N+_-d;)N--;if(N<0)return E=!0,I;h[N]++;for(let y=N+1;y<d;y++)h[y]=h[y-1]+1}return new w(h.map(y=>f[y]))})};A(e,"combinations",r("combinations",!1)),A(e,"combinations_with_replacement",r("combinations_with_replacement",!0))});const vi=nt("partial","functools",{__call__:(e,t)=>{const n=e[0],r=new Q;for(const s in n.kw)r[s]=n.kw[s];if(t)for(const s in t)r[s]=t[s];return L(n.func,n.args.concat(e.slice(1)),Bt(r)?r:null)},__repr__:e=>{const t=e[0],n=[Z(t.func),...t.args.map(Z)];for(const r in t.kw)n.push(`${r}=${Z(t.kw[r])}`);return`functools.partial(${n.join(", ")})`},func:Le("func",e=>e.func),args:Le("args",e=>new w(e.args.slice())),keywords:Le("keywords",e=>Or(e.kw))});function U_(e,t,n){if(e instanceof oe&&e.cls===vi){t=e.args.concat(t);const r=Object.assign(new Q,e.kw);n&&Object.assign(r,n),n=r,e=e.func}return Vt(vi,{func:e,args:t,kw:n||new Q})}const qi=nt("KeyWrapper","functools",{});for(const[e,t]of[["<","__lt__"],[">","__gt__"],["<=","__le__"],[">=","__ge__"],["==","__eq__"],["!=","__ne__"]])qi.d[t]=ne(t,n=>{const r=n[0],s=n[1];if(!(s instanceof oe&&s.cls===qi))throw c("TypeError","other argument must be K instance");const i=L(r.cmp,[r.obj,s.obj],null);return Gn(e,i,0n)});qi.d.__hash__=null;function ga(e,t,n){const r=new $;let s=0n,i=0n;const o=(l,u)=>{const f=l.slice();if(u&&Bt(u)){f.push(W_);for(const _ in u)f.push(_,u[_])}if(n)for(const _ of l)f.push(Ae(_));return f.length===1&&(typeof f[0]=="bigint"||typeof f[0]=="string")?f[0]:new w(f)},a=new ke(e.name||"wrapper",(l,u)=>{const f=o(l,u),_=ct(r,f);if(_!==void 0)return s++,t!==null&&(xr(r,f),be(r,f,_)),_;i++;const d=e instanceof ve?Rt(e,l,u):L(e,l,u);return(t===null||t>0)&&(t!==null&&r.m.size>=t&&!Ks(r,f)&&r.m.delete(r.m.keys().next().value),be(r,f,d)),d},!1);return a.d=new Q,a.d.__wrapped__=e,a.d.__name__=e instanceof ve?e.name:ie(et(e,"__name__")),a.d.cache_info=he("cache_info",()=>G_(s,i,t===null?null:BigInt(t),BigInt(r.m.size))),a.d.cache_clear=he("cache_clear",()=>(r.m.clear(),r.m.hc&&r.m.hc.clear(),s=0n,i=0n,null)),a.d.cache_parameters=he("cache_parameters",()=>ss([["maxsize",t===null?null:BigInt(t)],["typed",n]])),a.bind=!0,a}const W_=new wr("<kwd_mark>","object");let ya=null;const G_=(e,t,n,r)=>{ya||(ya=Di("CacheInfo",["hits","misses","maxsize","currsize"],[],"functools"));const s=new w([e,t,n,r]);return s.cls=ya,s};Ke("_functools",e=>{A(e,"reduce",t=>{x("reduce",t,2,3);const n=ee(t[1]);let r=t.length>2?t[2]:n();if(r===I)throw c("TypeError","reduce() of empty iterable with no initial value");for(let s=n();s!==I;s=n())Ne(),r=L(t[0],[r,s],null);return r}),e.partial=vi,vi.fast=(t,n)=>{if(!t.length)throw c("TypeError","type 'partial' takes at least one argument");return U_(t[0],t.slice(1),n)},A(e,"cmp_to_key",(t,n)=>{const s=Y("cmp_to_key",t,n||P,["mycmp"],1)[0];return new ke("K",i=>Vt(qi,{cmp:s,obj:i[0]}))}),A(e,"lru_cache",(t,n)=>{let[r,s]=Y("lru_cache",t,n||P,["maxsize","typed"]);if(r!=null&&!ae(r)){if(L(Be.callable,[r],null))return ga(r,128,!1);throw c("TypeError","Expected first argument to be an integer, a callable, or None")}const i=r===void 0?128:r===null?null:Math.max(0,re(r));return s=s!==void 0&&V(s),he("decorating_function",o=>ga(o[0],i,s))}),A(e,"cache",t=>(x("cache",t,1,1),ga(t[0],null,!1)))}),Ke("operator",e=>{const t={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and_:"&",or_:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"};for(const s in t){A(e,s,o=>(x(s,o,2,2),Xe(t[s],o[0],o[1])));const i="i"+s.replace(/_$/,"");A(e,i,o=>(x(i,o,2,2),fn(t[s],o[0],o[1]))),e[`__${s.replace(/_$/,"")}__`]=e[s]}const n={lt:"<",le:"<=",eq:"==",ne:"!=",gt:">",ge:">="};for(const s in n)A(e,s,i=>(x(s,i,2,2),Gn(n[s],i[0],i[1]))),e[`__${s}__`]=e[s];A(e,"neg",s=>wn("-",s[0])),A(e,"pos",s=>wn("+",s[0])),A(e,"invert",s=>wn("~",s[0])),e.inv=e.invert,A(e,"not_",s=>!V(s[0])),A(e,"truth",s=>V(s[0])),A(e,"abs",s=>L(Be.abs,s,null)),A(e,"index",s=>{const i=Re(s[0]);if(i===null)throw c("TypeError",`'${k(s[0])}' object cannot be interpreted as an integer`);return i}),A(e,"is_",s=>js(s[0],s[1])),A(e,"is_not",s=>!js(s[0],s[1])),A(e,"is_none",s=>s[0]===null),A(e,"is_not_none",s=>s[0]!==null),A(e,"contains",s=>xn(s[0],s[1])),A(e,"countOf",s=>{let i=0n;const o=ee(s[0]);for(let a=o();a!==I;a=o())Tt(a,s[1])&&i++;return i}),A(e,"indexOf",s=>{let i=0n;const o=ee(s[0]);for(let a=o();a!==I;a=o(),i++)if(Tt(a,s[1]))return i;throw c("ValueError","sequence.index(x): x not in sequence")}),A(e,"concat",s=>Xe("+",s[0],s[1])),A(e,"getitem",s=>we(s[0],s[1])),A(e,"setitem",s=>(_t(s[0],s[1],s[2]),null)),A(e,"delitem",s=>(Pt(s[0],s[1]),null)),A(e,"length_hint",s=>{try{return gt(s[0])}catch{return s.length>1?s[1]:0n}}),A(e,"call",(s,i)=>L(s[0],s.slice(1),i)),A(e,"itemgetter",s=>{if(!s.length)throw c("TypeError","itemgetter expected 1 argument, got 0");const i=s.slice(),o=new ke("itemgetter",a=>i.length===1?we(a[0],i[0]):new w(i.map(l=>we(a[0],l))));return o.repr=()=>`operator.itemgetter(${i.map(Z).join(", ")})`,o});const r=(s,i)=>{for(const o of i.split("."))s=et(s,o);return s};A(e,"attrgetter",s=>{if(!s.length)throw c("TypeError","attrgetter expected 1 argument, got 0");const i=s.map(o=>Oe(o,"attribute name"));return new ke("attrgetter",o=>i.length===1?r(o[0],i[0]):new w(i.map(a=>r(o[0],a))))}),A(e,"methodcaller",(s,i)=>{const o=Oe(s[0],"method name"),a=s.slice(1);return new ke("methodcaller",l=>xe(l[0],o,a,i))})});const Fi=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],eu=["_","case","match","type"];function Di(e,t,n,r,s){const i=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;if(s){const _=new Set;t=t.map((d,h)=>{const b=!i.test(d)||Fi.includes(d)||d.startsWith("_")||_.has(d);return _.add(d),b?"_"+h:d})}for(const _ of[e,...t]){if(!i.test(_))throw c("ValueError",`Type names and field names must be valid identifiers: ${st(_)}`);if(Fi.includes(_))throw c("ValueError",`Type names and field names cannot be a keyword: ${st(_)}`)}const o=new Set;for(const _ of t){if(_.startsWith("_"))throw c("ValueError",`Field names cannot start with an underscore: ${st(_)}`);if(o.has(_))throw c("ValueError",`Encountered duplicate field name: ${st(_)}`);o.add(_)}if(n.length>t.length)throw c("TypeError","Got more default values than field names");const a=new H(e,[p.tuple]);a.mro=zt(a),a.layout="tuple",a.user=!0,a.module=r||"__main__",a.slots=new Set;const l=t.length,u=l-n.length,f=(_,d,h)=>{const b=new Array(l);if(d.length>l)throw c("TypeError",`${e}.__new__() takes ${l+1} positional argument${l?"s":""} but ${d.length+1} were given`);for(let y=0;y<d.length;y++)b[y]=d[y];if(h)for(const y in h){const O=t.indexOf(y);if(O<0)throw Yt(`${e}.__new__`,y,t);if(O<d.length)throw c("TypeError",`${e}.__new__() got multiple values for argument '${y}'`);b[O]=h[y]}const E=[];for(let y=0;y<l;y++)b[y]===void 0&&(y>=u?b[y]=n[y-u]:E.push(t[y]));if(E.length)throw c("TypeError",`${e}.__new__() missing ${Mo(E.length,"required positional argument")}: ${Co(E)}`);const N=new w(b);return N.cls=_,_!==a&&(N.d=new Q),N};return a.d.__new__=new xt(he("__new__",(_,d)=>f(_[0],_.slice(1),d))),t.forEach((_,d)=>{a.d[_]=new yt(he(_,h=>h[0].items[d]),null,null,`Alias for field number ${d}`),a.d[_].name=_}),a.d._fields=new w(t.slice()),a.d.__match_args__=new w(t.slice()),a.d._field_defaults=ss(n.map((_,d)=>[t[u+d],_])),a.d.__repr__=ne("__repr__",_=>Ct(_[0],`${_[0].cls.name}(`,")",()=>t.map((d,h)=>`${d}=${Z(_[0].items[h])}`).join(", "))),a.d._asdict=ne("_asdict",_=>ss(t.map((d,h)=>[d,_[0].items[h]]))),a.d._replace=ne("_replace",(_,d)=>{const h=_[0].items.slice();if(d)for(const b in d){const E=t.indexOf(b);if(E<0)throw c("ValueError",`Got unexpected field names: [${st(b)}]`);h[E]=d[b]}return L(_[0].cls,h,null)}),a.d._make=new ze(he("_make",_=>{const d=J(_[1]);if(d.length!==l)throw c("TypeError",`Expected ${l} arguments, got ${d.length}`);return f(_[0],d,null)})),a.d.__getnewargs__=ne("__getnewargs__",_=>new w(_[0].items.slice())),a.d.__doc__=`${e}(${t.join(", ")})`,a.doc=a.d.__doc__,a}function K_(e){return e=de(e),typeof e=="string"?e.replace(/,/g," ").split(/\s+/).filter(Boolean):J(e).map(t=>ie(t))}const Nd=e=>e.n,ar=(e,t)=>e.buf[e.h+t&e.buf.length-1];function tu(e){const t=e.buf,n=new Array(t.length*2);for(let r=0;r<e.n;r++)n[r]=t[e.h+r&t.length-1];e.buf=n,e.h=0}function Br(e,t){e.maxlen!==0&&(e.n===e.buf.length&&tu(e),e.buf[e.h+e.n&e.buf.length-1]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&nu(e))}function wa(e,t){e.maxlen!==0&&(e.n===e.buf.length&&tu(e),e.h=e.h-1&e.buf.length-1,e.buf[e.h]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&ba(e))}function ba(e){if(!e.n)throw c("IndexError","pop from an empty deque");e.n--,e.state++;const t=e.h+e.n&e.buf.length-1,n=e.buf[t];return e.buf[t]=void 0,n}function nu(e){if(!e.n)throw c("IndexError","pop from an empty deque");const t=e.buf[e.h];return e.buf[e.h]=void 0,e.h=e.h+1&e.buf.length-1,e.n--,e.state++,t}const Pe=e=>{const t=new Array(e.n);for(let n=0;n<e.n;n++)t[n]=ar(e,n);return t};function Pr(e,t){let n=8;for(;n<t.length;)n*=2;e.buf=new Array(n);for(let r=0;r<t.length;r++)e.buf[r]=t[r];e.h=0,e.n=t.length,e.state++}function xa(e,t,n){const r=Re(t);if(r===null)throw c("TypeError",`sequence index must be integer, not '${k(t)}'`);let s=Number(r);if(s<0&&(s+=e.n),s<0||s>=e.n)throw c("IndexError",`deque ${n}index out of range`);return s}const je=e=>{if(!(e instanceof oe&&e.q))throw c("TypeError",`descriptor requires a 'collections.deque' object but received '${k(e)}'`);return e.q},Ea=nt("deque","collections",{__init__:(e,t)=>{const[n,r]=Y("deque",e.slice(1),t||P,["iterable","maxlen"]);let s=null;if(r!=null&&(s=re(r),s<0))throw c("ValueError","maxlen must be non-negative");const i={buf:new Array(8),h:0,n:0,maxlen:s,state:0};if(e[0].q=i,n!==void 0){const o=ee(n);for(let a=o();a!==I;a=o())Ne(),Br(i,a)}return null},append:e=>(x("append",e,2,2),Br(je(e[0]),e[1]),null),appendleft:e=>(x("appendleft",e,2,2),wa(je(e[0]),e[1]),null),pop:e=>(x("pop",e,1,1),ba(je(e[0]))),popleft:e=>(x("popleft",e,1,1),nu(je(e[0]))),extend:e=>{const t=je(e[0]),n=e[1]===e[0]?Pe(t):J(e[1]);for(const r of n)Br(t,r);return null},extendleft:e=>{const t=je(e[0]),n=e[1]===e[0]?Pe(t):J(e[1]);for(const r of n)wa(t,r);return null},clear:e=>(Pr(je(e[0]),[]),null),copy:e=>{const t=je(e[0]);return L(e[0].cls,[Pe(t),t.maxlen===null?null:BigInt(t.maxlen)],null)},__copy__:e=>xe(e[0],"copy",[],null),count:e=>{const t=je(e[0]);let n=0n;for(let r=0;r<t.n;r++)Tt(ar(t,r),e[1])&&n++;return n},index:e=>{const t=je(e[0]),[n,r]=vr(t.n,e.slice(1),1);for(let s=n;s<Math.min(r,t.n);s++)if(Tt(ar(t,s),e[1]))return BigInt(s);throw c("ValueError","deque.index(x): x not in deque")},insert:e=>{const t=je(e[0]);if(t.maxlen!==null&&t.n>=t.maxlen)throw c("IndexError","deque already at its maximum size");const n=Pe(t);let r=re(e[1]);return r<0?(r+=n.length,r<0&&(r=0)):r>n.length&&(r=n.length),n.splice(r,0,e[2]),Pr(t,n),null},remove:e=>{const t=je(e[0]),n=Pe(t);for(let r=0;r<n.length;r++)if(Tt(n[r],e[1]))return n.splice(r,1),Pr(t,n),null;throw c("ValueError","deque.remove(x): x not in deque")},reverse:e=>{const t=je(e[0]);return Pr(t,Pe(t).reverse()),null},rotate:e=>{const t=je(e[0]);let n=e.length>1?re(e[1]):1;if(t.n<=1)return null;n%=t.n,n<0&&(n+=t.n);for(let r=0;r<n;r++)wa(t,ba(t));return null},maxlen:Le("maxlen",e=>e.q.maxlen===null?null:BigInt(e.q.maxlen)),__len__:e=>BigInt(je(e[0]).n),__bool__:e=>je(e[0]).n>0,__getitem__:e=>{const t=je(e[0]);if(e[1]instanceof Ie)throw c("TypeError","sequence index must be integer, not 'slice'");return ar(t,xa(t,e[1],""))},__setitem__:e=>{const t=je(e[0]);return t.buf[t.h+xa(t,e[1],"assignment ")&t.buf.length-1]=e[2],null},__delitem__:e=>{const t=je(e[0]),n=Pe(t);return n.splice(xa(t,e[1],"assignment "),1),Pr(t,n),null},__contains__:e=>{const t=je(e[0]);for(let n=0;n<t.n;n++)if(Tt(ar(t,n),e[1]))return!0;return!1},__iter__:e=>{const t=je(e[0]),n=t.state;let r=0;return new Se(()=>{if(t.state!==n)throw c("RuntimeError","deque mutated during iteration");return r<t.n?ar(t,r++):I},"_collections._deque_iterator")},__reversed__:e=>{const t=je(e[0]);let n=t.n;return new Se(()=>n>0?ar(t,--n):I,"_collections._deque_reverse_iterator")},__repr__:e=>{const t=je(e[0]);return Ct(e[0],`${e[0].cls.name}([`,t.maxlen===null?"])":`], maxlen=${t.maxlen})`,()=>Pe(t).map(Z).join(", "))},__eq__:e=>e[1]instanceof oe&&e[1].q?bn(Pe(e[0].q),Pe(e[1].q)):te,__ne__:e=>e[1]instanceof oe&&e[1].q?!bn(Pe(e[0].q),Pe(e[1].q)):te,__lt__:e=>e[1]instanceof oe&&e[1].q?Wn("<",Pe(e[0].q),Pe(e[1].q)):te,__le__:e=>e[1]instanceof oe&&e[1].q?Wn("<=",Pe(e[0].q),Pe(e[1].q)):te,__gt__:e=>e[1]instanceof oe&&e[1].q?Wn(">",Pe(e[0].q),Pe(e[1].q)):te,__ge__:e=>e[1]instanceof oe&&e[1].q?Wn(">=",Pe(e[0].q),Pe(e[1].q)):te,__add__:e=>{if(!(e[1]instanceof oe&&e[1].q))throw c("TypeError",`can only concatenate deque (not "${k(e[1])}") to deque`);const t=xe(e[0],"copy",[],null);for(const n of Pe(e[1].q))Br(t.q,n);return t},__iadd__:e=>(xe(e[0],"extend",[e[1]],null),e[0]),__mul__:e=>{const t=Pe(e[0].q),n=xe(e[0],"copy",[],null);Pr(n.q,[]);const r=re(e[1]);for(let s=0;s<r;s++)for(const i of t)Br(n.q,i);return n},__class_getitem__:new ze(he("__class_getitem__",e=>new rt(e[0],[e[1]])))});Ea.d.__hash__=null,Ea.seqMatch=!0;const H_=nt("defaultdict","collections",{__init__:(e,t)=>{const n=e[0],r=e.length>1?e[1]:null;if(r!==null&&!V(L(Be.callable,[r],null)))throw c("TypeError","first argument must be callable or None");return n.factory=r,qr(n,e.slice(2),t||P,"defaultdict"),null},__missing__:e=>{const t=e[0];if(t.factory===null||t.factory===void 0)throw It(e[1]);const n=L(t.factory,[],null);return be(t,e[1],n),n},__repr__:e=>Ct(e[0],`${e[0].cls.name}(`,")",()=>`${e[0].factory===null||e[0].factory===void 0?"None":Z(e[0].factory)}, ${Ds(on(e[0]))}`),copy:e=>{const t=L(e[0].cls,[e[0].factory===void 0?null:e[0].factory],null);for(const n of e[0].m.values())be(t,n[0],n[1]);return t},__copy__:e=>xe(e[0],"copy",[],null),__or__:e=>{if(!(e[1]instanceof $))return te;const t=xe(e[0],"copy",[],null);return bt(t,e[1]),t},default_factory:Le("default_factory",e=>e.factory===void 0?null:e.factory,(e,t)=>{e.factory=t})},[p.dict]),ka=nt("OrderedDict","collections",{move_to_end:(e,t)=>{const[n,r]=Y("move_to_end",e.slice(1),t||P,["key","last"],1),s=e[0],i=ct(s,n);if(i===void 0)throw It(n);if(xr(s,n),r===void 0||V(r))be(s,n,i);else{const o=[...s.m.values()];s.m.clear(),s.m.hc&&s.m.hc.clear(),be(s,n,i);for(const a of o)be(s,a[0],a[1])}return null},popitem:(e,t)=>{const[n]=Y("popitem",e.slice(1),t||P,["last"]),r=e[0];if(!r.m.size)throw It("dictionary is empty");const s=[...r.m.keys()],i=n===void 0||V(n)?s[s.length-1]:s[0],o=r.m.get(i);return r.m.delete(i),new w([o[0],o[1]])},__repr__:e=>e[0].m.size?Ct(e[0],`${e[0].cls.name}(`,")",()=>Ds(on(e[0]))):`${e[0].cls.name}()`,__eq__:e=>{const t=e[0],n=e[1];if(!(n instanceof $))return te;if(!bs(t,n))return!1;if(n.cls&&pe(n.cls,ka)){const r=[...t.m.values()],s=[...n.m.values()];for(let i=0;i<r.length;i++)if(!Ue(r[i][0],s[i][0]))return!1}return!0},__ne__:e=>{const t=xe(e[0],"__eq__",[e[1]],null);return t===te?t:!t},copy:e=>{const t=L(e[0].cls,[],null);for(const n of e[0].m.values())be(t,n[0],n[1]);return t},__copy__:e=>xe(e[0],"copy",[],null),__reversed__:e=>Yo.__reversed__(e[0]),__or__:e=>{if(!(e[1]instanceof $))return te;const t=xe(e[0],"copy",[],null);return bt(t,e[1]),t}},[p.dict]);ka.d.__hash__=null,Ke("_collections",e=>{e.deque=Ea,e.defaultdict=H_,e.OrderedDict=ka,A(e,"namedtuple",fe("namedtuple(typename, field_names, *, rename=, defaults=, module=)",([t,n],r)=>{const s=r.defaults===null?[]:J(r.defaults),i=r.module!==null?ie(r.module):g.globals.__name__||"__main__";return Di(Oe(t,"typename"),K_(n),s,i,V(r.rename))})),A(e,"_count_elements",t=>{const n=t[0],r=ee(t[1]),s=n instanceof $&&(!n.cls||!F(n.cls,"__setitem__")&&!F(n.cls,"__getitem__")&&!F(n.cls,"get"));for(let i=r();i!==I;i=r())if(Ne(),s){const o=ct(n,i);be(n,i,o===void 0?1n:typeof o=="bigint"?o+1n:Xe("+",o,1n))}else _t(n,i,Xe("+",xe(n,"get",[i,0n],null),1n));return null})});const ru={Hashable:"int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis",Iterable:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview",Iterator:"generator",Reversible:"list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque",Sized:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Container:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Collection:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Sequence:"str bytes bytearray list tuple range memoryview deque",MutableSequence:"list bytearray deque",ByteString:"bytes bytearray",Set:"set frozenset dict_keys dict_items",MutableSet:"set",Mapping:"dict",MutableMapping:"dict",MappingView:"dict_keys dict_values dict_items",KeysView:"dict_keys",ItemsView:"dict_items",ValuesView:"dict_values",Callable:"function builtin_function_or_method method type",Generator:"generator",Coroutine:"coroutine",Awaitable:"coroutine",AsyncGenerator:"async_generator",AsyncIterable:"async_generator",AsyncIterator:"async_generator",Buffer:"bytes bytearray memoryview"},Y_={Hashable:["__hash__"],Iterable:["__iter__"],Iterator:["__iter__","__next__"],Reversible:["__reversed__","__iter__"],Sized:["__len__"],Container:["__contains__"],Collection:["__len__","__iter__","__contains__"],Callable:["__call__"],Generator:["__iter__","__next__","send","throw","close"],Awaitable:["__await__"],Coroutine:["__await__","send","throw","close"],AsyncIterable:["__aiter__"],AsyncIterator:["__aiter__","__anext__"],Buffer:["__buffer__"]},X_={Iterator:["Iterable"],Reversible:["Iterable"],Collection:["Sized","Iterable","Container"],Generator:["Iterator"],Sequence:["Reversible","Collection"],MutableSequence:["Sequence"],ByteString:["Sequence"],Set:["Collection"],MutableSet:["Set"],Mapping:["Collection"],MutableMapping:["Mapping"],MappingView:["Sized"],KeysView:["MappingView","Set"],ItemsView:["MappingView","Set"],ValuesView:["MappingView","Collection"],Coroutine:["Awaitable"],AsyncIterator:["AsyncIterable"],AsyncGenerator:["AsyncIterator"]};let lr=null;function Na(){if(lr)return lr;lr=Object.create(null);const e=r=>{const s=r[0];let i=0n;return new Se(()=>{try{return we(s,i++)}catch(o){if(o instanceof ue&&Ze(o,p.IndexError))return I;throw o}},"iterator")},t={Iterator:{__iter__:r=>r[0]},Sequence:{__iter__:e,__contains__:r=>{const s=e([r[0]]).next;for(let i=s();i!==I;i=s())if(Tt(i,r[1]))return!0;return!1},__reversed__:r=>{const s=r[0];let i=gt(s);return new Se(()=>i>0n?we(s,--i):I,"reversed")},index:fe("Sequence.index(self, value, start=, stop=)",r=>{const s=Number(gt(r[0])),[i,o]=vr(s,[r[2]===void 0?null:r[2],r[3]===void 0?null:r[3]],0);for(let a=i;a<o;a++){const l=we(r[0],BigInt(a));if(Tt(l,r[1]))return BigInt(a)}throw c("ValueError","")}),count:fe("Sequence.count(self, value)",r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==I;o=s())Tt(o,r[1])&&i++;return i})},MutableSequence:{append:fe("MutableSequence.append(self, value)",r=>(xe(r[0],"insert",[gt(r[0]),r[1]],null),null)),extend:fe("MutableSequence.extend(self, values)",r=>{for(const s of J(r[1]))xe(r[0],"append",[s],null);return null}),pop:fe("MutableSequence.pop(self, index=)",r=>{const s=r[1]===void 0?-1n:r[1],i=we(r[0],s);return Pt(r[0],s),i}),remove:fe("MutableSequence.remove(self, value)",r=>(Pt(r[0],xe(r[0],"index",[r[1]],null)),null)),reverse:r=>{const s=gt(r[0]);for(let i=0n;i<s/2n;i++){const o=we(r[0],i),a=we(r[0],s-1n-i);_t(r[0],i,a),_t(r[0],s-1n-i,o)}return null},clear:r=>{for(;gt(r[0])>0n;)Pt(r[0],-1n);return null},__iadd__:r=>(xe(r[0],"extend",[r[1]],null),r[0])},Mapping:{get:fe("Mapping.get(self, key, default=)",r=>{try{return we(r[0],r[1])}catch(s){if(s instanceof ue&&Ze(s,p.KeyError))return r[2]===void 0?null:r[2];throw s}}),__contains__:r=>{try{return we(r[0],r[1]),!0}catch(s){if(s instanceof ue&&Ze(s,p.KeyError))return!1;throw s}},keys:r=>J(r[0]),items:r=>J(r[0]).map(s=>new w([s,we(r[0],s)])),values:r=>J(r[0]).map(s=>we(r[0],s)),__eq__:r=>{const s=r[1];if(!(s instanceof $||me(s)&&$r(s,"keys")))return te;const i=new $,o=new $;return bt(i,r[0]),bt(o,s),bs(i,o)}},MutableMapping:{pop:fe("MutableMapping.pop(self, key, default=)",r=>{try{const s=we(r[0],r[1]);return Pt(r[0],r[1]),s}catch(s){if(s instanceof ue&&Ze(s,p.KeyError)&&r[2]!==void 0)return r[2];throw s}}),popitem:r=>{const s=ee(r[0])();if(s===I)throw c("KeyError","");const i=we(r[0],s);return Pt(r[0],s),new w([s,i])},clear:r=>{for(const s of J(r[0]))Pt(r[0],s);return null},update:(r,s)=>{const i=new $;qr(i,r.slice(1),s||P,"update");for(const o of i.m.values())_t(r[0],o[0],o[1]);return null},setdefault:fe("MutableMapping.setdefault(self, key, default=)",r=>{try{return we(r[0],r[1])}catch(s){if(!(s instanceof ue&&Ze(s,p.KeyError)))throw s;const i=r[2]===void 0?null:r[2];return _t(r[0],r[1],i),i}})}},n=r=>{if(lr[r])return lr[r];const s=(X_[r]||[]).map(n),i=nt(r,"collections.abc",t[r]||{},s.length?s:[p.object]),o=new Set((ru[r]||"").split(" ").filter(Boolean)),a=Y_[r];return i.subhook=l=>{if(l instanceof H){for(const u of l.mro)if(!u.user&&o.has(u.name))return!0;if(r==="Iterator"&&l.mro.some(u=>u.name.endsWith("iterator")||u===p.enumerate||u===p.zip||u===p.map||u===p.filter||u===p.reversed)||r==="Iterable"&&l.mro.some(u=>u.name.endsWith("iterator")||u===p.enumerate||u===p.zip||u===p.map||u===p.filter||u===p.reversed)||a&&l.user&&a.every(u=>{const f=Me(l,u);return f!=null&&!(f instanceof ke&&f.dflt)}))return!0}},i.d.__class_getitem__=new ze(he("__class_getitem__",l=>new rt(l[0],l[1]instanceof w?l[1].items:[l[1]]))),i.d.register=new ze(he("register",l=>{const u=i.subhook;return i.subhook=f=>f instanceof H&&(f===l[1]||f.mro.includes(l[1]))?!0:u(f),l[1]})),lr[r]=i,i};for(const r of Object.keys(ru))n(r);return lr}Ke("collections.abc",e=>{Object.assign(e,Na())}),Ke("_collections_abc",e=>{Object.assign(e,Na())});const jr=2,Ss=4,fr=8,Vr=16,ur=32,Ur=64,Wr=256,Z_="\\p{L}\\p{N}_";let en=null;function Fe(e,t,n){en||(en=new H("PatternError",[p.Exception]),en.mro=zt(en),en.layout="exc",en.module="re",en.user=!0);const r=n===void 0?e:`${e} at position ${n}`,s=new ue("PatternError",r);return s.exc=un(en,[r]),s.exc.d.msg=e,s.exc.d.pattern=t,s.exc.d.pos=n===void 0?null:BigInt(n),s}function J_(e,t){typeof e!="string"&&(e=qe(jt(e)));let n=/^\(\?([aiLmsux]+)\)/.exec(e);for(;n;){for(const N of n[1])t|={a:Wr,i:jr,L:Ss,m:fr,s:Vr,u:ur,x:Ur}[N];e=e.slice(n[0].length),n=/^\(\?([aiLmsux]+)\)/.exec(e)}const r=!!(t&Wr),s=!!(t&Ur),i=r?"A-Za-z0-9_":Z_,o=r?" \\t\\n\\r\\f\\v":Fn,a=new Map,l=[];let u="",f=0,_=0,d=!1;const h=e.length,b=N=>/[\^$\\.*+?()[\]{}|/]/.test(N)?"\\"+N:N===`
`?"\\n":N,E=N=>{const y=e[f++];if(y===void 0)throw Fe("bad escape (end of pattern)",e,f-1);switch(y){case"d":return r?N?"0-9":"[0-9]":"\\p{Nd}";case"D":return r?"[^0-9]":"\\P{Nd}";case"w":return N?i:`[${i}]`;case"W":return N?"\\W":`[^${i}]`;case"s":return N?o:`[${o}]`;case"S":return N?"\\S":`[^${o}]`;case"b":return N?"\\x08":`(?:(?<=[${i}])(?![${i}])|(?<![${i}])(?=[${i}]))`;case"B":return`(?:(?<=[${i}])(?=[${i}])|(?<![${i}])(?![${i}]))`;case"A":return"(?<![\\s\\S])";case"Z":case"z":return"(?![\\s\\S])";case"n":return"\\n";case"t":return"\\t";case"r":return"\\r";case"f":return"\\f";case"v":return"\\v";case"a":return"\\x07";case"x":{const O=/^[0-9a-fA-F]{2}/.exec(e.slice(f));if(!O)throw Fe("incomplete escape \\x",e,f-2);return f+=2,b(String.fromCharCode(parseInt(O[0],16)))}case"u":case"U":{const O=y==="u"?4:8,M=new RegExp(`^[0-9a-fA-F]{${O}}`).exec(e.slice(f));if(!M)throw Fe(`incomplete escape \\${y}`,e,f-2);return f+=O,b(String.fromCodePoint(parseInt(M[0],16)))}case"N":throw Fe("named Unicode escapes are not supported here",e,f-2)}if(y>="0"&&y<="9"){if(y==="0"||N&&y<="7"){let M=y;for(;M.length<3&&/[0-7]/.test(e[f]||"");)M+=e[f++];return b(String.fromCharCode(parseInt(M,8)))}if(N)throw Fe(`bad escape \\${y}`,e,f-2);let O=y;if(/[0-9]/.test(e[f]||"")){if(/[0-7]/.test(y)&&/[0-7]/.test(e[f])&&/[0-7]/.test(e[f+1]||"")){const M=y+e[f]+e[f+1];return f+=2,b(String.fromCharCode(parseInt(M,8)))}O+=e[f++]}if(Number(O)>_)throw Fe(`invalid group reference ${O}`,e,f-O.length);return`\\${O}(?:)`}if(/[A-Za-z]/.test(y))throw Fe(`bad escape \\${y}`,e,f-2);return N&&(y==="-"||y==="]"||y==="\\"||y==="^"||y==="[")?"\\"+y:b(y)};for(;f<h;){let N=e[f];if(s&&/\s/.test(N)){f++;continue}if(s&&N==="#"){for(;f<h&&e[f]!==`
`;)f++;continue}if(N==="\\"){f++;const y=E(!1);u+=y,d=!/^\(\?<?[=!]/.test(y)&&y!=="(?<![\\s\\S])"&&y!=="(?![\\s\\S])";continue}if(N==="["){f++;let y="[";for(e[f]==="^"&&(y+="^",f++),e[f]==="]"&&(y+="\\]",f++);f<h&&e[f]!=="]";){const O=e[f];if(O==="\\"){f++,y+=E(!0);continue}if(O==="["){y+="\\[",f++;continue}if(O==="&"||O==="~"||O==="|"){y+=O,f++;continue}y+=O===`
`?"\\n":O,f++}if(f>=h)throw Fe("unterminated character set",e,u.length);f++,u+=y+"]",d=!0;continue}if(N==="("){if(e[f+1]==="?"){const y=e.slice(f+2);if(y.startsWith("P<")||y[0]==="<"&&y[1]!=="="&&y[1]!=="!"){const M=y.startsWith("P<")?4:3,G=e.indexOf(">",f+M),Ee=e.slice(f+M,G);if(G<0||!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Ee))throw Fe(`bad character in group name ${st(Ee)}`,e,f+M);if(a.has(Ee))throw Fe(`redefinition of group name ${st(Ee)} as group ${_+1}; was group ${a.get(Ee)}`,e,f+M);_++,a.set(Ee,_),l.push(f),u+=`(?<${Ee}>`,f=G+1,d=!1;continue}if(y.startsWith("P=")){const M=e.indexOf(")",f),G=e.slice(f+4,M);if(!a.has(G))throw Fe(`unknown group name ${st(G)}`,e,f+4);u+=`\\k<${G}>`,f=M+1,d=!0;continue}if(y[0]==="#"){const M=e.indexOf(")",f);f=M<0?h:M+1;continue}if(y[0]===":"||y[0]==="="||y[0]==="!"||y.startsWith("<=")||y.startsWith("<!")){const M=y[0]==="<"?4:3;l.push(f),u+=e.slice(f,f+M),f+=M,d=!1;continue}const O=/^([aiLmsux]*)(?:-([imsx]+))?:/.exec(y);if(O){for(const M of O[1])t|={a:Wr,i:jr,L:Ss,m:fr,s:Vr,u:ur,x:Ur}[M];l.push(f),u+="(?:",f+=2+O[0].length,d=!1;continue}throw/^[aiLmsux]+\)/.test(y)?Fe("global flags not at the start of the expression",e,f):Fe(y[0]===">"?"atomic groups are not supported here":y[0]==="("?"conditional groups are not supported here":`unknown extension ?${y[0]||""}`,e,f+1)}l.push(f),_++,u+="(",f++,d=!1;continue}if(N===")"){if(!l.length)throw Fe("unbalanced parenthesis",e,f);l.pop(),u+=")",f++,d=!0;continue}if(N==="."){u+=t&Vr?"[\\s\\S]":"[^\\n]",f++,d=!0;continue}if(N==="^"){u+=t&fr?"(?:(?<![\\s\\S])|(?<=\\n))":"(?<![\\s\\S])",f++,d=!1;continue}if(N==="$"){u+=t&fr?"(?=\\n|(?![\\s\\S]))":"(?=\\n?(?![\\s\\S]))",f++,d=!1;continue}if(N==="*"||N==="+"||N==="?"||N==="{"){let y=N;if(N==="{"){const O=/^\{(\d*)(?:(,)(\d*))?\}/.exec(e.slice(f));if(!O||O[1]===""&&O[2]===void 0){u+="\\{",f++,d=!0;continue}if(O[1]!==""&&O[3]!==void 0&&O[3]!==""&&Number(O[3])<Number(O[1]))throw Fe("min repeat greater than max repeat",e,f+1);y=`{${O[1]||"0"}${O[2]?","+(O[3]||""):""}}`,f+=O[0].length}else f++;if(!d)throw Fe(u.endsWith("*")||u.endsWith("+")||u.endsWith("?")||u.endsWith("}")?"multiple repeat":"nothing to repeat",e,f-1);if(e[f]==="?")y+="?",f++;else if(e[f]==="+")throw Fe("possessive quantifiers are not supported here",e,f);u+=y,d=!1;continue}if(N==="}"){u+="\\}",f++,d=!0;continue}if(N==="|"){u+="|",f++,d=!1;continue}u+=b(N),f++,d=!0}if(l.length)throw Fe("missing ), unterminated subpattern",e,l.pop());return{src:u,flags:t|(r?0:ur),groups:_,names:a,jsFlags:"du"+(t&jr?"i":"")}}const As=new Map;let Os=null,Ia=null;function cr(e,t){if(e instanceof oe&&e.cls===Os){if(t)throw c("ValueError","cannot process flags argument with a compiled pattern");return e}if(typeof e!="string"&&!(e instanceof C))throw c("TypeError","first argument must be string or compiled pattern");const n=(typeof e=="string"?"s":"b")+t+":"+(typeof e=="string"?e:qe(e.a));let r=As.get(n);if(!r){const s=J_(e,t);let i,o,a;try{i=new RegExp(s.src,s.jsFlags+"g"),o=new RegExp(s.src,s.jsFlags+"y"),a=new RegExp(`(?:${s.src})(?![\\s\\S])`,s.jsFlags+"y")}catch(l){throw Fe(String(l.message).replace(/^Invalid regular expression: (\/.*\/\w*: )?/s,""),e)}r=Vt(Os,{t:s,g:i,y:o,full:a,src:e,bytes:typeof e!="string"}),As.size>200&&As.clear(),As.set(n,r)}return r}const zn=(e,t)=>{if(typeof t!="string"&&!(t instanceof C))throw c("TypeError",`expected string or bytes-like object, got '${k(t)}'`);if(e.bytes){if(typeof t=="string")throw c("TypeError","cannot use a bytes pattern on a string-like object");return qe(t.a)}if(typeof t!="string")throw c("TypeError","cannot use a string pattern on a bytes-like object");return t},Ri=(e,t)=>nn(e)?jo(e,t):t,su=(e,t)=>nn(e)?ff(e,t):t;function Ta(e,t,n){const r=$e(e);let s=t==null?0:re(t),i=n==null?r:re(n);return s<0&&(s=0),s>r&&(s=r),i<0&&(i=0),i>r&&(i=r),[s,i]}function Sa(e,t,n,r,s){return Vt(Ia,{p:e,s:t,m:n,pos:r,endpos:s})}function Li(e,t,n,r,s){const i=zn(e,n),[o,a]=Ta(i,r,s),l=a<$e(i)?i.slice(0,Ri(i,a)):i,u=t==="match"?e.y:t==="full"?e.full:e.g;if(u.lastIndex=Ri(i,o),o>a)return null;const f=u.exec(l);return f?Sa(e,n,f,o,a):null}function zi(e,t,n,r,s,i){const o=zn(e,t),[a,l]=Ta(o,n,r),u=l<$e(o)?o.slice(0,Ri(o,l)):o,f=e.g;f.lastIndex=Ri(o,a);let _=0;for(;f.lastIndex<=u.length&&(s<=0||_<s);){Ne();const d=f.exec(u);if(!d)break;if(_++,i(d,o,a,l),d[0]===""){if(d.index>=u.length)break;f.lastIndex=d.index+(u.codePointAt(d.index)>65535?2:1)}}}const _r=(e,t)=>{const n=e.m[t];return n===void 0?null:e.p.bytes?Ot(n,!1):n};function Gr(e,t){if(typeof t=="string"){const r=e.p.t.names.get(t);if(r===void 0)throw c("IndexError","no such group");return r}const n=Re(t);if(n===null||n<0n||n>BigInt(e.p.t.groups))throw c("IndexError","no such group");return Number(n)}function Bi(e,t){const n=e.m.indices[t];if(!n)return[-1,-1];const r=e.p.bytes?qe(e.s.a):e.s;return[su(r,n[0]),su(r,n[1])]}function iu(e,t){let n="";for(let r=0;r<t.length;r++){const s=t[r];if(s!=="\\"){n+=s;continue}const i=t[++r];if(i===void 0)throw Fe("bad escape (end of pattern)",t,r-1);if(i==="g"){const a=/^<([^>]*)>/.exec(t.slice(r+1));if(!a)throw Fe("missing <",t,r+1);const l=a[1];let u;if(/^\d+$/.test(l)){if(u=Number(l),u>e.p.t.groups)throw Fe(`invalid group reference ${l}`,t,r+2)}else if(u=e.p.t.names.get(l),u===void 0)throw c("IndexError",`unknown group name '${l}'`);n+=e.m[u]===void 0?"":e.m[u],r+=a[0].length;continue}if(/[0-9]/.test(i)){let a=i;if(/[0-9]/.test(t[r+1]||"")&&(a+=t[++r]),i==="0"||a.length===2&&/[0-7]/.test(t[r+1]||"")&&/^[0-7]+$/.test(a)){let u=a;for(;u.length<3&&/[0-7]/.test(t[r+1]||"");)u+=t[++r];n+=String.fromCharCode(parseInt(u,8)&255);continue}const l=Number(a);if(l>e.p.t.groups)throw Fe(`invalid group reference ${l}`,t,r-a.length+1);n+=e.m[l]===void 0?"":e.m[l];continue}const o={n:`
`,t:"	",r:"\r",f:"\f",v:"\v",a:"\x07",b:"\b","\\":"\\"}[i];if(o!==void 0){n+=o;continue}if(/[A-Za-z]/.test(i))throw Fe(`bad escape \\${i}`,t,r-1);n+="\\"+i}return n}function Pi(e,t,n,r,s){t=de(t),n=de(n);const i=zn(e,n);let o="",a=0,l=0;const u=!(typeof t=="string"||t instanceof C),f=u?null:zn(e,t),_=!u&&!f.includes("\\");zi(e,n,void 0,void 0,r,(h,b)=>{if(o+=b.slice(a,h.index),u){const E=L(t,[Sa(e,n,h,0,$e(i))],null);o+=zn(e,E)}else o+=_?f:iu({p:e,m:h,s:n},f);a=h.index+h[0].length,l++}),o+=i.slice(a);const d=e.bytes?Ot(o,!1):o;return s?new w([d,BigInt(l)]):d}function ou(e,t,n){const r=zn(e,t),s=[];let i=0;const o=a=>a===void 0?null:e.bytes?Ot(a,!1):a;return zi(e,t,void 0,void 0,n,a=>{s.push(o(r.slice(i,a.index)));for(let l=1;l<=e.t.groups;l++)s.push(o(a[l]));i=a.index+a[0].length}),s.push(o(r.slice(i))),s}function au(e,t,n,r){const s=[],i=o=>o===void 0?e.bytes?new C([],!1):"":e.bytes?Ot(o,!1):o;return zi(e,t,n,r,0,o=>{const a=e.t.groups;if(a===0)s.push(i(o[0]));else if(a===1)s.push(i(o[1]));else{const l=[];for(let u=1;u<=a;u++)l.push(i(o[u]));s.push(new w(l))}}),s}function lu(e,t,n,r){const s=[];zi(e,t,n,r,0,u=>s.push(u));const i=zn(e,t),[o,a]=Ta(i,n,r);let l=0;return new Se(()=>l<s.length?Sa(e,t,s[l++],o,a):I,"callable_iterator")}const Q_=e=>{const t=[];for(const[n,r]of[[jr,"IGNORECASE"],[Ss,"LOCALE"],[fr,"MULTILINE"],[Vr,"DOTALL"],[ur,"UNICODE"],[Ur,"VERBOSE"],[Wr,"ASCII"]])e&n&&t.push("re."+r);return t.join("|")};Os=nt("Pattern","re",{match:(e,t)=>{const[n,r,s]=Y("match",e.slice(1),t||P,["string","pos","endpos"],1);return Li(e[0],"match",n,r,s)},fullmatch:(e,t)=>{const[n,r,s]=Y("fullmatch",e.slice(1),t||P,["string","pos","endpos"],1);return Li(e[0],"full",n,r,s)},search:(e,t)=>{const[n,r,s]=Y("search",e.slice(1),t||P,["string","pos","endpos"],1);return Li(e[0],"search",n,r,s)},findall:(e,t)=>{const[n,r,s]=Y("findall",e.slice(1),t||P,["string","pos","endpos"],1);return au(e[0],n,r,s)},finditer:(e,t)=>{const[n,r,s]=Y("finditer",e.slice(1),t||P,["string","pos","endpos"],1);return lu(e[0],n,r,s)},sub:(e,t)=>{const[n,r,s]=Y("sub",e.slice(1),t||P,["repl","string","count"],2);return Pi(e[0],n,r,s===void 0?0:re(s),!1)},subn:(e,t)=>{const[n,r,s]=Y("subn",e.slice(1),t||P,["repl","string","count"],2);return Pi(e[0],n,r,s===void 0?0:re(s),!0)},split:(e,t)=>{const[n,r]=Y("split",e.slice(1),t||P,["string","maxsplit"],1);return ou(e[0],n,r===void 0?0:re(r))},pattern:Le("pattern",e=>e.src),flags:Le("flags",e=>BigInt(e.t.flags)),groups:Le("groups",e=>BigInt(e.t.groups)),groupindex:Le("groupindex",e=>ss([...e.t.names].map(([t,n])=>[t,BigInt(n)]))),__repr__:e=>{const t=e[0].t.flags&~ur;return`re.compile(${Z(e[0].src)}${t?", "+Q_(t):""})`},__eq__:e=>e[1]instanceof oe&&e[1].cls===Os?Ue(e[0].src,e[1].src)&&e[0].t.flags===e[1].t.flags:te,__hash__:e=>kn(new w([e[0].src,BigInt(e[0].t.flags)]))}),Ia=nt("Match","re",{group:e=>{const t=e[0];return e.length<=1?_r(t,0):e.length===2?_r(t,Gr(t,e[1])):new w(e.slice(1).map(n=>_r(t,Gr(t,n))))},__getitem__:e=>_r(e[0],Gr(e[0],e[1])),groups:(e,t)=>{const[n]=Y("groups",e.slice(1),t||P,["default"]),r=[];for(let s=1;s<=e[0].p.t.groups;s++){const i=_r(e[0],s);r.push(i===null&&n!==void 0?n:i)}return new w(r)},groupdict:(e,t)=>{const[n]=Y("groupdict",e.slice(1),t||P,["default"]);return ss([...e[0].p.t.names].map(([r,s])=>{const i=_r(e[0],s);return[r,i===null&&n!==void 0?n:i]}))},start:e=>BigInt(Bi(e[0],e.length>1?Gr(e[0],e[1]):0)[0]),end:e=>BigInt(Bi(e[0],e.length>1?Gr(e[0],e[1]):0)[1]),span:e=>new w(Bi(e[0],e.length>1?Gr(e[0],e[1]):0).map(BigInt)),expand:(e,t)=>{const[n]=Y("expand",e.slice(1),t||P,["template"],1),r=iu(e[0],zn(e[0].p,n));return e[0].p.bytes?Ot(r,!1):r},string:Le("string",e=>e.s),re:Le("re",e=>e.p),pos:Le("pos",e=>BigInt(e.pos)),endpos:Le("endpos",e=>BigInt(e.endpos)),lastindex:Le("lastindex",e=>{let t=-1,n=-1;for(let r=1;r<=e.p.t.groups;r++){const s=e.m.indices[r];s&&s[1]>n&&(t=r,n=s[1])}return t<0?null:BigInt(t)}),lastgroup:Le("lastgroup",e=>{const t=et(e,"lastindex");if(t===null)return null;for(const[n,r]of e.p.t.names)if(BigInt(r)===t)return n;return null}),__repr__:e=>{const[t,n]=Bi(e[0],0);return`<re.Match object; span=(${t}, ${n}), match=${Z(_r(e[0],0))}>`},__bool__:()=>!0}),Ke("re",e=>{Object.assign(e,{I:BigInt(jr),IGNORECASE:BigInt(jr),M:BigInt(fr),MULTILINE:BigInt(fr),S:BigInt(Vr),DOTALL:BigInt(Vr),X:BigInt(Ur),VERBOSE:BigInt(Ur),A:BigInt(Wr),ASCII:BigInt(Wr),U:BigInt(ur),UNICODE:BigInt(ur),L:BigInt(Ss),LOCALE:BigInt(Ss),NOFLAG:0n,DEBUG:128n}),Fe(""),e.error=en,e.PatternError=en,e.Pattern=Os,e.Match=Ia;const t=n=>n==null?0:Number(W(n));A(e,"compile",(n,r)=>{const[s,i]=Y("compile",n,r||P,["pattern","flags"],1);return cr(s,t(i))});for(const[n,r]of[["match","match"],["fullmatch","full"],["search","search"]])A(e,n,(s,i)=>{const[o,a,l]=Y(n,s,i||P,["pattern","string","flags"],2);return Li(cr(o,t(l)),r,a)});A(e,"findall",(n,r)=>{const[s,i,o]=Y("findall",n,r||P,["pattern","string","flags"],2);return au(cr(s,t(o)),i)}),A(e,"finditer",(n,r)=>{const[s,i,o]=Y("finditer",n,r||P,["pattern","string","flags"],2);return lu(cr(s,t(o)),i)}),A(e,"sub",(n,r)=>{const[s,i,o,a,l]=Y("sub",n,r||P,["pattern","repl","string","count","flags"],3);return Pi(cr(s,t(l)),i,o,a===void 0?0:re(a),!1)}),A(e,"subn",(n,r)=>{const[s,i,o,a,l]=Y("subn",n,r||P,["pattern","repl","string","count","flags"],3);return Pi(cr(s,t(l)),i,o,a===void 0?0:re(a),!0)}),A(e,"split",(n,r)=>{const[s,i,o,a]=Y("split",n,r||P,["pattern","string","maxsplit","flags"],2);return ou(cr(s,t(a)),i,o===void 0?0:re(o))}),A(e,"escape",fe("escape(pattern)",n=>{const r=s=>s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g,i=>"\\"+i);return n[0]instanceof C?Ot(r(qe(n[0].a)),!1):r(Oe(n[0],"pattern"))})),A(e,"purge",()=>(As.clear(),null))});let dn=null;function ft(e,t,n){dn||(dn=new H("JSONDecodeError",[p.ValueError]),dn.mro=zt(dn),dn.layout="exc",dn.module="json.decoder",dn.user=!0);const r=t.slice(0,n),s=(r.match(/\n/g)||[]).length+1,i=n-r.lastIndexOf(`
`),o=`${e}: line ${s} column ${i} (char ${n})`,a=new ue("JSONDecodeError",o);return a.exc=un(dn,[o]),Object.assign(a.exc.d,{msg:e,doc:t,pos:BigInt(n),lineno:BigInt(s),colno:BigInt(i)}),a}function fu(e,t){const n=e,r=n.length;let s=0;const i=()=>{for(;s<r&&(n[s]===" "||n[s]==="	"||n[s]===`
`||n[s]==="\r");)s++},o=()=>{const f=s++;let _="";for(;;){const d=s;for(;s<r&&n[s]!=='"'&&n[s]!=="\\"&&n.charCodeAt(s)>=32;)s++;if(_+=n.slice(d,s),s>=r)throw ft("Unterminated string starting at",n,f);const h=n[s];if(h==='"')return s++,_;if(h!=="\\")throw ft("Invalid control character at",n,s);const b=n[s+1];if(b===void 0)throw ft("Unterminated string starting at",n,f);const E={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[b];if(E!==void 0){_+=E,s+=2;continue}if(b!=="u")throw ft("Invalid \\escape",n,s);const N=n.slice(s+2,s+6);if(!/^[0-9a-fA-F]{4}$/.test(N))throw ft("Invalid \\uXXXX escape",n,s+1);_+=String.fromCharCode(parseInt(N,16)),s+=6}},a=f=>{if(f>900)throw c("RecursionError","maximum recursion depth exceeded while decoding a JSON document");const _=n[s];if(_==='"')return o();if(_==="{"){s++,i();const h=[];if(n[s]==="}")return s++,l(h);for(;;){if(n[s]!=='"')throw ft(h.length?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,s);const b=o();if(i(),n[s]!==":")throw ft("Expecting ':' delimiter",n,s);if(s++,i(),s>=r)throw ft("Expecting value",n,s);if(h.push([b,a(f+1)]),i(),n[s]==="}")return s++,l(h);if(n[s]!==",")throw ft("Expecting ',' delimiter",n,s);if(s++,i(),n[s]!=='"')throw ft(n[s]==="}"?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,n[s]==="}"?s-1-(n.slice(0,s).length-n.slice(0,s).trimEnd().length):s)}}if(_==="["){s++,i();const h=[];if(n[s]==="]")return s++,h;for(;;){if(s>=r)throw ft("Expecting value",n,s);if(h.push(a(f+1)),i(),n[s]==="]")return s++,h;if(n[s]!==",")throw ft("Expecting ',' delimiter",n,s);const b=s;if(s++,i(),n[s]==="]")throw ft("Illegal trailing comma before end of array",n,b)}}const d=/^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(n.slice(s,s+400));if(d&&d[0]!=="-")return s+=d[0].length,d[1]||d[2]?t.parseFloat?L(t.parseFloat,[d[0]],null):parseFloat(d[0]):t.parseInt?L(t.parseInt,[d[0]],null):xs(d[0],10);for(const[h,b]of[["null",null],["true",!0],["false",!1]])if(n.startsWith(h,s))return s+=h.length,b;for(const[h,b]of[["NaN",NaN],["Infinity",1/0],["-Infinity",-1/0]])if(n.startsWith(h,s))return s+=h.length,t.parseConstant?L(t.parseConstant,[h],null):b;throw ft("Expecting value",n,s)},l=f=>{if(t.pairsHook)return L(t.pairsHook,[f.map(d=>new w(d))],null);const _=new $;for(const[d,h]of f)be(_,d,h);return t.hook?L(t.hook,[_],null):_};if(i(),s>=r)throw ft("Expecting value",n,s);const u=a(0);if(i(),s<r)throw ft("Extra data",n,s);return u}function uu(e,t){let n='"';for(const r of e){const s=r.codePointAt(0);if(r==='"')n+='\\"';else if(r==="\\")n+="\\\\";else if(s<32)n+={8:"\\b",9:"\\t",10:"\\n",12:"\\f",13:"\\r"}[s]||"\\u"+s.toString(16).padStart(4,"0");else if(t&&s>126)if(s>65535){const i=s-65536;n+="\\u"+(55296+(i>>10)).toString(16)+"\\u"+(56320+(i&1023)).toString(16)}else n+="\\u"+s.toString(16).padStart(4,"0");else n+=r}return n+'"'}function cu(e,t){const n=new Set,r=i=>{if(Number.isFinite(i))return rn(i);if(!t.allowNan)throw c("ValueError",`Out of range float values are not JSON compliant: ${rn(i)}`);return Number.isNaN(i)?"NaN":i>0?"Infinity":"-Infinity"},s=(i,o)=>{if(Ne(),i=de(i),i==null)return"null";if(i===!0)return"true";if(i===!1)return"false";if(typeof i=="string")return uu(i,t.ascii);if(typeof i=="bigint")return br(i);if(typeof i=="number")return r(i);if(Array.isArray(i)||i instanceof w){const a=Array.isArray(i)?i:i.items;if(!a.length)return"[]";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const l=a.map(f=>s(f,o+1));if(n.delete(i),t.indent===null)return"["+l.join(t.itemSep)+"]";const u=`
`+t.indent.repeat(o+1);return"["+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"]"}if(i instanceof $){if(!i.m.size)return"{}";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);let a=[...i.m.values()];if(t.sortKeys){const f=a.map(_=>_[0]);wi(f,null,!1),a=f.map(_=>[_,ct(i,_)])}const l=[];for(const[f,_]of a){const d=de(f);let h;if(typeof d=="string")h=d;else if(d===!0)h="true";else if(d===!1)h="false";else if(d===null)h="null";else if(typeof d=="bigint")h=br(d);else if(typeof d=="number")h=r(d);else{if(t.skipKeys)continue;throw c("TypeError",`keys must be str, int, float, bool or None, not ${k(d)}`)}l.push(uu(h,t.ascii)+t.keySep+s(_,o+1))}if(n.delete(i),t.indent===null)return"{"+l.join(t.itemSep)+"}";const u=`
`+t.indent.repeat(o+1);return"{"+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"}"}if(t.dflt!==null){if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const a=s(L(t.dflt,[i],null),o);return n.delete(i),a}throw c("TypeError",`Object of type ${k(i)} is not JSON serializable`)};return s(e,0)}function _u(e,t){const n=zr(e,t,["skipkeys","ensure_ascii","check_circular","allow_nan","cls","indent","separators","default","sort_keys"]);let r=n.indent===void 0||n.indent===null?null:typeof n.indent=="string"?n.indent:" ".repeat(Math.max(0,re(n.indent))),s=r===null?", ":",",i=": ";if(n.separators!==void 0&&n.separators!==null){const o=J(n.separators);s=Oe(o[0],"separator"),i=Oe(o[1],"separator")}return{indent:r,itemSep:s,keySep:i,skipKeys:n.skipkeys!==void 0&&V(n.skipkeys),ascii:n.ensure_ascii===void 0||V(n.ensure_ascii),allowNan:n.allow_nan===void 0||V(n.allow_nan),dflt:n.default===void 0?null:n.default,sortKeys:n.sort_keys!==void 0&&V(n.sort_keys)}}function du(e,t){const n=zr(e,t,["cls","object_hook","parse_float","parse_int","parse_constant","object_pairs_hook","strict"]),r=s=>n[s]===void 0?null:n[s];return{hook:r("object_hook"),parseFloat:r("parse_float"),parseInt:r("parse_int"),parseConstant:r("parse_constant"),pairsHook:r("object_pairs_hook")}}Ke("json",e=>{ft("","",0),e.JSONDecodeError=dn,A(e,"dumps",(n,r)=>(x("dumps",n,1,1),cu(n[0],_u("dumps",r)))),A(e,"dump",(n,r)=>(x("dump",n,2,2),xe(n[1],"write",[cu(n[0],_u("dump",r))],null),null));const t=n=>typeof n=="string"?n:n instanceof C?hs(n.a,"utf-8"):(()=>{throw c("TypeError",`the JSON object must be str, bytes or bytearray, not ${k(n)}`)})();A(e,"loads",(n,r)=>(x("loads",n,1,1),fu(t(n[0]),du("loads",r)))),A(e,"load",(n,r)=>(x("load",n,1,1),fu(t(xe(n[0],"read",[],null)),du("load",r))))});function ed(e){if(e===null||typeof e!="object"||e instanceof H||e instanceof ve||e instanceof ke||e instanceof He)return e;if(e.cls){const n=F(e.cls,"__copy__");if(n!==void 0)return z(n,e,[])}if(e instanceof w&&!e.cls||e instanceof K&&e.frozen&&!e.cls||e instanceof C&&!e.mut||e instanceof Te||e instanceof q||e instanceof wr||e instanceof Ie)return e;let t;if(Array.isArray(e))t=e.slice(),e.cls&&(t.cls=e.cls);else if(e instanceof $)t=on(e),e.cls&&(t.cls=e.cls,e.factory!==void 0&&(t.factory=e.factory));else if(e instanceof K)t=vt(e,e.frozen),e.cls&&(t.cls=e.cls);else if(e instanceof C)t=new C(e.a.slice(),!0);else if(e instanceof w)t=new w(e.items.slice()),t.cls=e.cls;else if(e instanceof oe){if(e.q)return t=xe(e,"copy",[],null),t;t=e instanceof ge?pu(e):new oe(e.cls);for(const n of Object.keys(e))n!=="cls"&&n!=="d"&&(t[n]=e[n]);e.args&&(t.args=e.args)}else return e;if(e.d){t.d=new Q;for(const n in e.d)t.d[n]=e.d[n]}return t}function pu(e){const t=F(e.cls,"__new__");return t===void 0?new ge(e.cls,e.v):L(t instanceof xt?t.f:t,[e.cls,e.v],null)}function pn(e,t){if(e===null||typeof e!="object"||e instanceof H||e instanceof ve||e instanceof ke||e instanceof He||e instanceof Te||e instanceof q||e instanceof wr||e instanceof C&&!e.mut)return e;const n=t.get(e);if(n!==void 0)return n;if(Ne(),e.cls){const s=F(e.cls,"__deepcopy__");if(s!==void 0){const i=new $;i.memo=t;const o=z(s,e,[i]);return t.set(e,o),o}}let r;if(Array.isArray(e)){r=[],e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of e)r.push(pn(s,t))}else if(e instanceof w){const s=e.items.map(i=>pn(i,t));if(!e.cls&&s.every((i,o)=>i===e.items[o]))return t.set(e,e),e;r=new w(s),r.cls=e.cls}else if(e instanceof $){r=new $,e.cls&&(r.cls=e.cls,e.factory!==void 0&&(r.factory=e.factory)),t.set(e,r);for(const s of e.m.values())be(r,pn(s[0],t),pn(s[1],t))}else if(e instanceof K){r=new K(e.frozen),e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of Zs(e))an(r,pn(s,t))}else if(e instanceof C)r=new C(e.a.slice(),!0);else if(e instanceof oe){if(e.q){r=L(e.cls,[[],e.q.maxlen===null?null:BigInt(e.q.maxlen)],null),t.set(e,r);for(const s of Pe(e.q))Br(r.q,pn(s,t));return r}r=e instanceof ge?pu(e):new oe(e.cls),t.set(e,r);for(const s of Object.keys(e))s!=="cls"&&s!=="d"&&(r[s]=e[s]);e.args&&(r.args=pn(e.args,t))}else return e;if(t.set(e,r),e.d){r.d=new Q;for(const s in e.d)r.d[s]=pn(e.d[s],t)}return r}Ke("copy",e=>{A(e,"copy",fe("copy(x)",t=>ed(t[0]))),A(e,"deepcopy",fe("deepcopy(x, memo=, _nil=)",t=>pn(t[0],t[1]instanceof $&&t[1].memo?t[1].memo:new Map))),A(e,"replace",(t,n)=>xe(t[0],"__replace__",t.slice(1),n)),e.Error=p.Exception}),Ke("keyword",e=>{e.kwlist=Fi.slice(),e.softkwlist=eu.slice(),A(e,"iskeyword",t=>Fi.includes(t[0])),A(e,"issoftkeyword",t=>eu.includes(t[0]))}),Ke("io",e=>{e.StringIO=Si("StringIO","_io",!1),e.BytesIO=Si("BytesIO","_io",!0),e.TextIOWrapper=Ii,e.UnsupportedOperation=p.OSError,e.SEEK_SET=0n,e.SEEK_CUR=1n,e.SEEK_END=2n,A(e,"open",(t,n)=>L(Be.open,t,n))}),Ke("os.path",e=>{A(e,"join",t=>t.map(n=>ie(n)).reduce((n,r)=>r.startsWith("/")?r:n===""||n.endsWith("/")?n+r:n+"/"+r)),A(e,"exists",fe("exists(path)",t=>g.files.has(ie(t[0])))),A(e,"isfile",fe("isfile(path)",t=>g.files.has(ie(t[0])))),A(e,"isdir",fe("isdir(s)",t=>ie(t[0])==="/"||ie(t[0])===".")),A(e,"basename",fe("basename(p)",t=>ie(t[0]).slice(ie(t[0]).lastIndexOf("/")+1))),A(e,"dirname",fe("dirname(p)",t=>{const n=ie(t[0]),r=n.lastIndexOf("/");return r<0?"":n.slice(0,r)||"/"})),A(e,"split",fe("split(p)",t=>{const n=ie(t[0]),r=n.lastIndexOf("/");return new w([r<0?"":n.slice(0,r)||"/",n.slice(r+1)])})),A(e,"splitext",fe("splitext(p)",t=>{const n=ie(t[0]),r=/^(.*?)(\.[^./]*)?$/.exec(n);return new w([r[1]&&!r[2]?n:r[1],r[2]||""])})),A(e,"abspath",fe("abspath(path)",t=>ie(t[0]).startsWith("/")?ie(t[0]):"/"+ie(t[0]))),e.sep="/"}),Ke("os",e=>{e.path=g.modules["os.path"]||(g.modules["os.path"]=new He("os.path",Lr["os.path"]())),e.environ=new $,e.sep="/",e.linesep=`
`,e.name="posix",e.curdir=".",e.pardir="..",e.devnull="/dev/null",A(e,"getenv",fe("getenv(key, default=)",t=>t[1]===void 0?null:t[1])),A(e,"getcwd",()=>"/"),A(e,"listdir",()=>[...g.files.keys()]),A(e,"cpu_count",()=>1n),A(e,"getpid",()=>4242n),A(e,"urandom",t=>new C(Array.from({length:re(t[0])},()=>Math.floor(Math.random()*256)),!1)),A(e,"remove",t=>{if(!g.files.delete(ie(t[0])))throw c("FileNotFoundError",`[Errno 2] No such file or directory: ${st(ie(t[0]))}`);return null}),A(e,"_exit",t=>ki(t))});const Aa=nt("TypeAliasType","typing",{__repr__:e=>e[0].name,__getitem__:e=>new rt(e[0],e[1]instanceof w?e[1].items:[e[1]]),__or__:e=>new Et([e[0],e[1]]),__ror__:e=>new Et([e[1],e[0]]),__call__:()=>{throw c("TypeError","'typing.TypeAliasType' object is not callable")},__value__:Le("__value__",e=>e.value===void 0?e.value=e.thunk():e.value),__type_params__:Le("__type_params__",e=>e.tparams),__parameters__:Le("__parameters__",e=>e.tparams)});Aa.final=!0;function td(e,t,n){const r=Vt(Aa,{name:e,thunk:t,tparams:n,value:void 0});return r.d.__name__=e,r.d.__qualname__=e,r.d.__module__=g.globals.__name__!==void 0?g.globals.__name__:"__main__",r}function Oa(e,t,n){const r=Jt("typing",n).attrs.TypeVar,s=qt(new Q,t,!1,null),i=[];for(const o of e){const a=L(r,[o.name],null);a.d.__infer_variance__=!0,s.vars[o.name]=a,i.push(a)}for(let o=0;o<e.length;o++){const a=e[o],l=i[o];if(a.bound){let u;try{u=v(a.bound,s)}catch(f){if(!(f instanceof ue))throw f;continue}u instanceof w?l.d.__constraints__=u:l.d.__bound__=u}if(a.dflt)try{l.d.__default__=v(a.dflt,s)}catch(u){if(!(u instanceof ue))throw u}}return s.tparams=new w(i),s}const $a=nt("SimpleNamespace","types",{__init__:(e,t)=>{if(x("SimpleNamespace",e,1,2),e.length>1){const n=new $;bt(n,e[1]);for(const r of n.m.values())e[0].d[ie(r[0])]=r[1]}if(t)for(const n in t)e[0].d[n]=t[n];return null},__repr__:e=>Ct(e[0],`${e[0].cls===$a?"namespace":e[0].cls.name}(`,")",()=>Object.keys(e[0].d).map(t=>`${t}=${Z(e[0].d[t])}`).join(", ")),__eq__:e=>e[1]instanceof oe&&pe(e[1].cls,$a)?bs(Or(e[0].d),Or(e[1].d)):te});Ke("types",e=>{Object.assign(e,{SimpleNamespace:$a,FunctionType:p.function,LambdaType:p.function,BuiltinFunctionType:p.builtin_function_or_method,MethodType:p.method,GeneratorType:p.generator,CoroutineType:p.coroutine,ModuleType:p.module,NoneType:p.NoneType,GenericAlias:p.GenericAlias,UnionType:p.UnionType,EllipsisType:p.ellipsis,NotImplementedType:p.NotImplementedType,MappingProxyType:p.mappingproxy,CodeType:Yi("code")})});function $s(e,t){const n=new ke(e,()=>{throw c("TypeError",`Cannot instantiate typing.${e}`)});return n.getitem=t||(r=>new rt(n,r instanceof w?r.items:[r])),n.repr=()=>"typing."+e,n}Ke("typing",e=>{const t={List:p.list,Dict:p.dict,Set:p.set,FrozenSet:p.frozenset,Tuple:p.tuple,Type:p.type,Text:p.str};Object.assign(e,t);const n=Jt("_collections",g.line).attrs,r=Na();Object.assign(e,{Deque:n.deque,DefaultDict:n.defaultdict,OrderedDict:n.OrderedDict,Counter:null,ChainMap:null});for(const f of["Iterable","Iterator","Generator","Sequence","MutableSequence","Mapping","MutableMapping","Set","MutableSet","Callable","Hashable","Sized","Container","Collection","Reversible","Awaitable","Coroutine","AsyncIterable","AsyncIterator","AsyncGenerator","KeysView","ItemsView","ValuesView","MappingView"])e[f]=r[f];e.AbstractSet=r.Set;const s=nt("Any","typing",{});s.subhook=()=>!0,e.Any=s,e.Optional=$s("Optional",f=>new Et([f,null])),e.Union=$s("Union",f=>new Et(f instanceof w?f.items:[f]));for(const f of["Literal","Final","ClassVar","Annotated","Concatenate","Required","NotRequired","ReadOnly","Unpack","TypeGuard","TypeIs"])e[f]=$s(f);for(const f of["NoReturn","Never","Self","LiteralString","TypeAlias"])e[f]=$s(f);e.TYPE_CHECKING=!1,e.AnyStr=$s("AnyStr"),A(e,"cast",fe("cast(typ, val)",f=>f[1])),A(e,"overload",f=>f[0]),A(e,"final",f=>f[0]),A(e,"override",f=>f[0]),A(e,"no_type_check",f=>f[0]),A(e,"runtime_checkable",f=>f[0]),A(e,"assert_never",f=>{throw c("AssertionError",`Expected code to be unreachable, but got: ${Z(f[0])}`)}),A(e,"assert_type",f=>f[0]),A(e,"reveal_type",f=>(g.errOut.push(`Runtime type is ${st(k(f[0]))}
`),f[0])),A(e,"get_type_hints",fe("get_type_hints(obj, globalns=, localns=, include_extras=)",f=>f[0]instanceof H?Ul(f[0]):new $)),A(e,"get_origin",f=>f[0]instanceof rt?f[0].origin:null),A(e,"get_args",f=>new w(f[0]instanceof rt||f[0]instanceof Et?f[0].args:[]));const i=nt("TypeVar","typing",{__init__:(f,_)=>(f[0].d.__name__=f[1],f[0].d.__constraints__=new w(f.slice(2)),f[0].d.__bound__=_&&_.bound!==void 0?_.bound:null,null),__repr__:f=>(f[0].d.__infer_variance__===!0?"":"~")+ie(f[0].d.__name__)});e.TypeAliasType=Aa,e.TypeVar=i,e.ParamSpec=i,e.TypeVarTuple=i,A(e,"NewType",fe("NewType(name, tp)",f=>{const _=Oe(f[0],"name"),d=f[1],h=new ke(_,b=>b[0]);return h.d=new Q,h.d.__supertype__=d,h}));const o=nt("Generic","typing",{});o.onSubclass=f=>{f.generic=!0},o.d.__class_getitem__=new ze(he("__class_getitem__",f=>{const _=new rt(f[0],f[1]instanceof w?f[1].items:[f[1]]);return _.mroEntry=f[0],_})),e.Generic=o;const a=nt("Protocol","typing",{});a.onSubclass=f=>{f.generic=!0},a.d.__class_getitem__=o.d.__class_getitem__,e.Protocol=a;const l=new H("NamedTuple",[p.tuple]);l.mro=zt(l),l.layout="tuple",l.user=!0,l.module="typing",l.onSubclass=f=>{const _=f.ann||[],d=_.map(E=>E.name),h=[];for(const E of d)if(f.d[E]!==void 0&&!(f.d[E]instanceof yt))h.push(f.d[E]);else if(h.length)throw c("TypeError",`Non-default namedtuple field ${E} cannot follow default field${h.length>1?"s":""} ${d.slice(0,d.indexOf(E)).filter(N=>f.d[N]!==void 0).join(", ")}`);const b=Di(f.name,d,h,f.module,!1);for(const E in b.d)(f.d[E]===void 0||d.includes(E))&&(f.d[E]=b.d[E]);f.bases=[p.tuple],f.mro=zt(f),f.slots=new Set},e.NamedTuple=l,l.fast=(f,_)=>{const d=Oe(f[0],"typename"),h=f.length>1?J(f[1]).map(b=>ie(J(b)[0])):_?Object.keys(_):[];return Di(d,h,[],g.globals.__name__||"__main__",!1)};const u=new H("TypedDict",[p.dict]);u.mro=zt(u),u.layout="dict",u.user=!0,u.module="typing",u.onSubclass=f=>{f.fast=(_,d)=>{const h=new $;return qr(h,_,d||P,f.name),h},f.bases=[p.dict],f.mro=zt(f)},u.fast=f=>{const _=new H(Oe(f[0],"typename"),[p.dict]);return _.mro=zt(_),_.layout="dict",_.user=!0,u.onSubclass(_),_},e.TypedDict=u}),Ge.collections=String.raw`
from _collections import deque, defaultdict, OrderedDict, namedtuple, _count_elements
from _collections_abc import MutableMapping as _MutableMapping, Mapping as _Mapping
import heapq as _heapq
from itertools import chain as _chain, repeat as _repeat, starmap as _starmap

def _itemgetter1(pair):
    return pair[1]

class Counter(dict):
    def __init__(self, iterable=None, /, **kwds):
        super().__init__()
        self.update(iterable, **kwds)

    def __missing__(self, key):
        return 0

    def total(self):
        return sum(self.values())

    def most_common(self, n=None):
        if n is None:
            return sorted(self.items(), key=_itemgetter1, reverse=True)
        return _heapq.nlargest(n, self.items(), key=_itemgetter1)

    def elements(self):
        return _chain.from_iterable(_starmap(_repeat, self.items()))

    @classmethod
    def fromkeys(cls, iterable, v=None):
        raise NotImplementedError('Counter.fromkeys() is undefined.  Use Counter(iterable) instead.')

    def update(self, iterable=None, /, **kwds):
        if iterable is not None:
            if isinstance(iterable, dict):
                if self:
                    self_get = self.get
                    for elem, count in iterable.items():
                        self[elem] = count + self_get(elem, 0)
                else:
                    dict.update(self, iterable)
            else:
                _count_elements(self, iterable)
        if kwds:
            self.update(kwds)

    def subtract(self, iterable=None, /, **kwds):
        if iterable is not None:
            self_get = self.get
            if isinstance(iterable, dict):
                for elem, count in iterable.items():
                    self[elem] = self_get(elem, 0) - count
            else:
                for elem in iterable:
                    self[elem] = self_get(elem, 0) - 1
        if kwds:
            self.subtract(kwds)

    def copy(self):
        return self.__class__(self)

    def __delitem__(self, elem):
        if elem in self:
            super().__delitem__(elem)

    def __repr__(self):
        if not self:
            return f'{self.__class__.__name__}()'
        try:
            d = dict(self.most_common())
        except TypeError:
            d = dict(self)
        return f'{self.__class__.__name__}({d!r})'

    def __eq__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] == other[e] for c in (self, other) for e in c)

    def __ne__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return not self == other

    def __le__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] <= other[e] for c in (self, other) for e in c)

    def __lt__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return self <= other and self != other

    def __ge__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return all(self[e] >= other[e] for c in (self, other) for e in c)

    def __gt__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        return self >= other and self != other

    def __add__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            newcount = count + other[elem]
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count > 0:
                result[elem] = count
        return result

    def __sub__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            newcount = count - other[elem]
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count < 0:
                result[elem] = 0 - count
        return result

    def __or__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            other_count = other[elem]
            newcount = other_count if count < other_count else count
            if newcount > 0:
                result[elem] = newcount
        for elem, count in other.items():
            if elem not in self and count > 0:
                result[elem] = count
        return result

    def __and__(self, other):
        if not isinstance(other, Counter):
            return NotImplemented
        result = Counter()
        for elem, count in self.items():
            other_count = other[elem]
            newcount = count if count < other_count else other_count
            if newcount > 0:
                result[elem] = newcount
        return result

    def __pos__(self):
        result = Counter()
        for elem, count in self.items():
            if count > 0:
                result[elem] = count
        return result

    def __neg__(self):
        result = Counter()
        for elem, count in self.items():
            if count < 0:
                result[elem] = 0 - count
        return result

    def _keep_positive(self):
        nonpositive = [elem for elem, count in self.items() if not count > 0]
        for elem in nonpositive:
            del self[elem]
        return self

    def __iadd__(self, other):
        for elem, count in other.items():
            self[elem] += count
        return self._keep_positive()

    def __isub__(self, other):
        for elem, count in other.items():
            self[elem] -= count
        return self._keep_positive()

    def __ior__(self, other):
        for elem, other_count in other.items():
            count = self[elem]
            if other_count > count:
                self[elem] = other_count
        return self._keep_positive()

    def __iand__(self, other):
        for elem, count in list(self.items()):
            other_count = other[elem]
            if other_count < count:
                self[elem] = other_count
        return self._keep_positive()


class ChainMap(_MutableMapping):
    def __init__(self, *maps):
        self.maps = list(maps) or [{}]

    def __missing__(self, key):
        raise KeyError(key)

    def __getitem__(self, key):
        for mapping in self.maps:
            if key in mapping:
                return mapping[key]
        return self.__missing__(key)

    def get(self, key, default=None):
        return self[key] if key in self else default

    def __len__(self):
        return len(set().union(*self.maps))

    def __iter__(self):
        d = {}
        for mapping in reversed(self.maps):
            for k in mapping:
                d[k] = None
        return iter(d)

    def __contains__(self, key):
        return any(key in m for m in self.maps)

    def __bool__(self):
        return any(self.maps)

    def __repr__(self):
        inner = ', '.join(map(repr, self.maps))
        return f'{self.__class__.__name__}({inner})'

    def keys(self):
        return list(self)

    def items(self):
        return [(k, self[k]) for k in self]

    def values(self):
        return [self[k] for k in self]

    def copy(self):
        return self.__class__(self.maps[0].copy(), *self.maps[1:])

    __copy__ = copy

    def new_child(self, m=None, **kwargs):
        if m is None:
            m = kwargs
        elif kwargs:
            m.update(kwargs)
        return self.__class__(m, *self.maps)

    @property
    def parents(self):
        return self.__class__(*self.maps[1:])

    def __setitem__(self, key, value):
        self.maps[0][key] = value

    def __delitem__(self, key):
        try:
            del self.maps[0][key]
        except KeyError:
            raise KeyError(f'Key not found in the first mapping: {key!r}')

    def popitem(self):
        try:
            return self.maps[0].popitem()
        except KeyError:
            raise KeyError('No keys found in the first mapping.')

    def pop(self, key, *args):
        try:
            return self.maps[0].pop(key, *args)
        except KeyError:
            raise KeyError(f'Key not found in the first mapping: {key!r}')

    def clear(self):
        self.maps[0].clear()


class UserDict(_MutableMapping):
    def __init__(self, dict=None, /, **kwargs):
        self.data = {}
        if dict is not None:
            self.update(dict)
        if kwargs:
            self.update(kwargs)

    def __len__(self):
        return len(self.data)

    def __getitem__(self, key):
        if key in self.data:
            return self.data[key]
        if hasattr(self.__class__, '__missing__'):
            return self.__class__.__missing__(self, key)
        raise KeyError(key)

    def __setitem__(self, key, item):
        self.data[key] = item

    def __delitem__(self, key):
        del self.data[key]

    def __iter__(self):
        return iter(self.data)

    def __contains__(self, key):
        return key in self.data

    def __repr__(self):
        return repr(self.data)

    def keys(self):
        return self.data.keys()

    def items(self):
        return [(k, self[k]) for k in self.data]

    def values(self):
        return [self[k] for k in self.data]

    def copy(self):
        c = self.__class__()
        c.data = self.data.copy()
        return c


class UserList(list):
    def __init__(self, initlist=None):
        super().__init__(initlist if initlist is not None else [])

    @property
    def data(self):
        return list(self)


class UserString(str.__class__ if False else object):
    def __init__(self, seq):
        self.data = str(seq)

    def __str__(self):
        return self.data

    def __repr__(self):
        return repr(self.data)

    def __len__(self):
        return len(self.data)

    def __eq__(self, other):
        return self.data == (other.data if isinstance(other, UserString) else other)

    def __hash__(self):
        return hash(self.data)

    def __getattr__(self, name):
        return getattr(self.data, name)
`,Ge.functools=String.raw`
from _functools import reduce, partial, cmp_to_key, lru_cache, cache

WRAPPER_ASSIGNMENTS = ('__module__', '__name__', '__qualname__', '__doc__')
WRAPPER_UPDATES = ('__dict__',)

def update_wrapper(wrapper, wrapped, assigned=WRAPPER_ASSIGNMENTS, updated=WRAPPER_UPDATES):
    for attr in assigned:
        try:
            value = getattr(wrapped, attr)
        except AttributeError:
            pass
        else:
            try:
                setattr(wrapper, attr, value)
            except (AttributeError, TypeError):
                pass
    for attr in updated:
        for k, v in getattr(wrapped, attr, {}).items():
            try:
                setattr(wrapper, k, v)
            except (AttributeError, TypeError):
                pass
    try:
        wrapper.__wrapped__ = wrapped
    except (AttributeError, TypeError):
        pass
    return wrapper

def wraps(wrapped, assigned=WRAPPER_ASSIGNMENTS, updated=WRAPPER_UPDATES):
    return partial(update_wrapper, wrapped=wrapped, assigned=assigned, updated=updated)

def _gt_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result and self != other

def _le_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result or self == other

def _ge_from_lt(self, other):
    op_result = type(self).__lt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _ge_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result or self == other

def _lt_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result and self != other

def _gt_from_le(self, other):
    op_result = type(self).__le__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _lt_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result and self != other

def _ge_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result or self == other

def _le_from_gt(self, other):
    op_result = type(self).__gt__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

def _le_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result or self == other

def _gt_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return op_result and self != other

def _lt_from_ge(self, other):
    op_result = type(self).__ge__(self, other)
    if op_result is NotImplemented:
        return op_result
    return not op_result

_convert = {
    '__lt__': [('__gt__', _gt_from_lt), ('__le__', _le_from_lt), ('__ge__', _ge_from_lt)],
    '__le__': [('__ge__', _ge_from_le), ('__lt__', _lt_from_le), ('__gt__', _gt_from_le)],
    '__gt__': [('__lt__', _lt_from_gt), ('__ge__', _ge_from_gt), ('__le__', _le_from_gt)],
    '__ge__': [('__le__', _le_from_ge), ('__gt__', _gt_from_ge), ('__lt__', _lt_from_ge)],
}

def total_ordering(cls):
    roots = {op for op in _convert if getattr(cls, op, None) is not getattr(object, op, None)}
    if not roots:
        raise ValueError('must define at least one ordering operation: < > <= >=')
    root = max(roots)
    for opname, opfunc in _convert[root]:
        if opname not in roots:
            setattr(cls, opname, opfunc)
    return cls

class cached_property:
    def __init__(self, func):
        self.func = func
        self.attrname = None
        self.__doc__ = func.__doc__

    def __set_name__(self, owner, name):
        if self.attrname is None:
            self.attrname = name

    def __get__(self, instance, owner=None):
        if instance is None:
            return self
        if self.attrname is None:
            raise TypeError('Cannot use cached_property instance without calling __set_name__ on it.')
        val = self.func(instance)
        instance.__dict__[self.attrname] = val
        return val

def singledispatch(func):
    registry = {}

    def dispatch(cls):
        for c in cls.__mro__:
            if c in registry:
                return registry[c]
        return func

    def register(cls, func=None):
        if func is None:
            if isinstance(cls, type):
                return lambda f: register(cls, f)
            ann = {k: v for k, v in getattr(cls, '__annotations__', {}).items() if k != 'return'}
            if not ann:
                raise TypeError(f'Invalid first argument to \`register()\`: {cls!r}. Use either \`@register(some_class)\` or plain \`@register\` on an annotated function.')
            func = cls
            cls = next(iter(ann.values()))
        if not isinstance(cls, type) and hasattr(cls, '__args__'):
            for c in cls.__args__:
                registry[c] = func
        else:
            registry[cls] = func
        return func

    def wrapper(*args, **kw):
        if not args:
            raise TypeError(f'{funcname} requires at least 1 positional argument')
        return dispatch(args[0].__class__)(*args, **kw)

    funcname = getattr(func, '__name__', 'singledispatch function')
    registry[object] = func
    wrapper.register = register
    wrapper.dispatch = dispatch
    wrapper.registry = registry
    update_wrapper(wrapper, func)
    return wrapper

class partialmethod:
    def __init__(self, func, /, *args, **keywords):
        self.func = func
        self.args = args
        self.keywords = keywords

    def __get__(self, obj, cls=None):
        if obj is None:
            return self
        return partial(self.func, obj, *self.args, **self.keywords)
`,Ge.abc=String.raw`
def abstractmethod(funcobj):
    funcobj.__isabstractmethod__ = True
    return funcobj

class abstractproperty(property):
    __isabstractmethod__ = True

def abstractclassmethod(callable):
    callable.__isabstractmethod__ = True
    return classmethod(callable)

def abstractstaticmethod(callable):
    callable.__isabstractmethod__ = True
    return staticmethod(callable)

class ABCMeta(type):
    def __new__(mcls, name, bases, namespace, /, **kwargs):
        cls = super().__new__(mcls, name, bases, namespace, **kwargs)
        abstracts = {key for key, value in namespace.items() if getattr(value, '__isabstractmethod__', False)}
        for base in bases:
            for key in getattr(base, '__abstractmethods__', set()):
                value = getattr(cls, key, None)
                if getattr(value, '__isabstractmethod__', False):
                    abstracts.add(key)
        cls.__abstractmethods__ = frozenset(abstracts)
        cls._abc_registry = []
        return cls

    def register(cls, subclass):
        cls._abc_registry.append(subclass)
        return subclass

    def __instancecheck__(cls, instance):
        return cls.__subclasscheck__(type(instance))

    def __subclasscheck__(cls, subclass):
        if type.__subclasscheck__(cls, subclass):
            return True
        hook = cls.__subclasshook__(subclass)
        if hook is not NotImplemented:
            return bool(hook)
        for r in cls._abc_registry:
            if issubclass(subclass, r):
                return True
        for scls in cls.__subclasses__():
            if issubclass(subclass, scls):
                return True
        return False

class ABC(metaclass=ABCMeta):
    __slots__ = ()

def get_cache_token():
    return 0

def update_abstractmethods(cls):
    return cls
`,Ge.dataclasses=String.raw`
import copy as _copy

__all__ = ['dataclass', 'field', 'Field', 'FrozenInstanceError', 'InitVar', 'KW_ONLY', 'MISSING',
           'fields', 'asdict', 'astuple', 'make_dataclass', 'replace', 'is_dataclass']

class _MISSING_TYPE:
    def __repr__(self):
        return 'MISSING'
MISSING = _MISSING_TYPE()

class _HAS_DEFAULT_FACTORY_CLASS:
    def __repr__(self):
        return '<factory>'
_HAS_DEFAULT_FACTORY = _HAS_DEFAULT_FACTORY_CLASS()

class _KW_ONLY_TYPE:
    def __repr__(self):
        return 'KW_ONLY'
KW_ONLY = _KW_ONLY_TYPE()

class FrozenInstanceError(AttributeError):
    pass

class InitVar:
    def __init__(self, type):
        self.type = type

    def __repr__(self):
        return f'dataclasses.InitVar[{self.type!r}]'

    def __class_getitem__(cls, type):
        return InitVar(type)

class Field:
    def __init__(self, default, default_factory, init, repr, hash, compare, metadata, kw_only, doc):
        self.name = None
        self.type = None
        self.default = default
        self.default_factory = default_factory
        self.init = init
        self.repr = repr
        self.hash = hash
        self.compare = compare
        self.metadata = {} if metadata is None else metadata
        self.kw_only = kw_only
        self.doc = doc
        self._field_type = 'field'

    def __repr__(self):
        return (f'Field(name={self.name!r},type={self.type!r},default={self.default!r},'
                f'default_factory={self.default_factory!r},init={self.init!r},repr={self.repr!r},'
                f'hash={self.hash!r},compare={self.compare!r},metadata={self.metadata!r},'
                f'kw_only={self.kw_only!r},doc={self.doc!r},_field_type={self._field_type})')

    def __set_name__(self, owner, name):
        pass

def field(*, default=MISSING, default_factory=MISSING, init=True, repr=True,
          hash=None, compare=True, metadata=None, kw_only=MISSING, doc=None):
    if default is not MISSING and default_factory is not MISSING:
        raise ValueError('cannot specify both default and default_factory')
    return Field(default, default_factory, init, repr, hash, compare, metadata, kw_only, doc)

def fields(class_or_instance):
    try:
        fs = class_or_instance.__dataclass_fields__
    except AttributeError:
        raise TypeError('must be called with a dataclass type or instance') from None
    return tuple(f for f in fs.values() if f._field_type == 'field')

def is_dataclass(obj):
    cls = obj if isinstance(obj, type) else type(obj)
    return hasattr(cls, '__dataclass_fields__')

def _is_dataclass_instance(obj):
    return hasattr(type(obj), '__dataclass_fields__')

def asdict(obj, *, dict_factory=dict):
    if not _is_dataclass_instance(obj):
        raise TypeError('asdict() should be called on dataclass instances')
    return _asdict_inner(obj, dict_factory)

def _asdict_inner(obj, dict_factory):
    if _is_dataclass_instance(obj):
        return dict_factory([(f.name, _asdict_inner(getattr(obj, f.name), dict_factory)) for f in fields(obj)])
    if isinstance(obj, tuple) and hasattr(obj, '_fields'):
        return type(obj)(*[_asdict_inner(v, dict_factory) for v in obj])
    if isinstance(obj, (list, tuple)):
        return type(obj)(_asdict_inner(v, dict_factory) for v in obj)
    if isinstance(obj, dict):
        if hasattr(type(obj), 'default_factory'):
            result = type(obj)(obj.default_factory)
            for k, v in obj.items():
                result[_asdict_inner(k, dict_factory)] = _asdict_inner(v, dict_factory)
            return result
        return type(obj)((_asdict_inner(k, dict_factory), _asdict_inner(v, dict_factory)) for k, v in obj.items())
    return _copy.deepcopy(obj)

def astuple(obj, *, tuple_factory=tuple):
    if not _is_dataclass_instance(obj):
        raise TypeError('astuple() should be called on dataclass instances')
    return _astuple_inner(obj, tuple_factory)

def _astuple_inner(obj, tuple_factory):
    if _is_dataclass_instance(obj):
        return tuple_factory([_astuple_inner(getattr(obj, f.name), tuple_factory) for f in fields(obj)])
    if isinstance(obj, tuple) and hasattr(obj, '_fields'):
        return type(obj)(*[_astuple_inner(v, tuple_factory) for v in obj])
    if isinstance(obj, (list, tuple)):
        return type(obj)(_astuple_inner(v, tuple_factory) for v in obj)
    if isinstance(obj, dict):
        return type(obj)((_astuple_inner(k, tuple_factory), _astuple_inner(v, tuple_factory)) for k, v in obj.items())
    return _copy.deepcopy(obj)

def replace(obj, /, **changes):
    if not _is_dataclass_instance(obj):
        raise TypeError('replace() should be called on dataclass instances')
    for f in obj.__dataclass_fields__.values():
        if f._field_type == 'classvar':
            continue
        if not f.init:
            if f.name in changes:
                raise TypeError(f'field {f.name} is declared with init=False, it cannot be specified with replace()')
            continue
        if f.name not in changes:
            if f._field_type == 'initvar' and f.default is MISSING:
                raise TypeError(f'InitVar {f.name!r} must be specified with replace()')
            changes[f.name] = getattr(obj, f.name)
    return obj.__class__(**changes)

def _is_classvar(tp):
    if isinstance(tp, str):
        return tp.startswith('ClassVar') or tp.startswith('typing.ClassVar')
    return repr(tp).startswith('typing.ClassVar')

def _is_initvar(tp):
    if isinstance(tp, str):
        return tp.startswith('InitVar') or tp.startswith('dataclasses.InitVar')
    return isinstance(tp, InitVar) or tp is InitVar

def _make_init(cls, flds, frozen, has_post_init):
    std = [f for f in flds if f.init and not f.kw_only]
    kwo = [f for f in flds if f.init and f.kw_only]
    seen_default = None
    for f in std:
        if f.default is MISSING and f.default_factory is MISSING:
            if seen_default is not None:
                raise TypeError(f'non-default argument {f.name!r} follows default argument {seen_default.name!r}')
        else:
            seen_default = f
    g = {'__dataclass_MISSING__': MISSING, '__dataclass_HAS_DEFAULT_FACTORY__': _HAS_DEFAULT_FACTORY,
         '__dataclass_builtins_object__': object}
    def param(f):
        if f.default is not MISSING:
            g[f'__dataclass_dflt_{f.name}__'] = f.default
            return f'{f.name}=__dataclass_dflt_{f.name}__'
        if f.default_factory is not MISSING:
            return f'{f.name}=__dataclass_HAS_DEFAULT_FACTORY__'
        return f.name
    params = ['self'] + [param(f) for f in std]
    if kwo:
        params += ['*'] + [param(f) for f in kwo]
    body = []
    for f in flds:
        if f._field_type == 'initvar':
            continue
        if f.default_factory is not MISSING:
            g[f'__dataclass_dflt_factory_{f.name}__'] = f.default_factory
            if f.init:
                value = f'__dataclass_dflt_factory_{f.name}__() if {f.name} is __dataclass_HAS_DEFAULT_FACTORY__ else {f.name}'
            else:
                value = f'__dataclass_dflt_factory_{f.name}__()'
        elif f.init:
            value = f.name
        elif f.default is not MISSING:
            g[f'__dataclass_dflt_{f.name}__'] = f.default
            value = f'__dataclass_dflt_{f.name}__'
        else:
            continue
        if frozen:
            body.append(f'    __dataclass_builtins_object__.__setattr__(self, {f.name!r}, {value})')
        else:
            body.append(f'    self.{f.name} = {value}')
    if has_post_init:
        initvars = ', '.join(f.name for f in flds if f._field_type == 'initvar')
        body.append(f'    self.__post_init__({initvars})')
    if not body:
        body = ['    pass']
    src = 'def __init__(' + ', '.join(params) + '):\n' + '\n'.join(body) + '\n'
    loc = {}
    exec(src, g, loc)
    fn = loc['__init__']
    fn.__qualname__ = f'{cls.__qualname__}.__init__'
    return fn

def _set_new_attribute(cls, name, value):
    if name in cls.__dict__:
        return True
    setattr(cls, name, value)
    return False

def _tuple_str(obj, names):
    return tuple(getattr(obj, n) for n in names)

class _DataclassParams:
    def __init__(self, **flags):
        self.__dict__.update(flags)

    def __repr__(self):
        return '_DataclassParams(' + ','.join([f'{k}={v!r}' for k, v in self.__dict__.items()]) + ')'

def _process_class(cls, init, repr, eq, order, unsafe_hash, frozen, match_args, kw_only, slots):
    all_fields = {}
    for b in cls.__mro__[-1:0:-1]:
        base_fields = getattr(b, '__dataclass_fields__', None)
        if base_fields is not None:
            for f in base_fields.values():
                all_fields[f.name] = f
    own = cls.__dict__
    ann = cls.__annotations__ if '__annotations__' not in own else own['__annotations__']
    kw_only_now = kw_only
    for name, tp in ann.items():
        if tp is KW_ONLY or (isinstance(tp, str) and tp in ('KW_ONLY', 'dataclasses.KW_ONLY')):
            kw_only_now = True
            continue
        default = own.get(name, MISSING)
        if isinstance(default, Field):
            f = default
        else:
            f = field(default=default)
        f.name = name
        f.type = tp
        if _is_classvar(tp):
            f._field_type = 'classvar'
        elif _is_initvar(tp):
            f._field_type = 'initvar'
        if f.kw_only is MISSING:
            f.kw_only = kw_only_now
        if f._field_type == 'field' and f.default is not MISSING and f.default.__class__.__hash__ is None:
            raise ValueError(f'mutable default {type(f.default)} for field {f.name} is not allowed: use default_factory')
        all_fields[name] = f
        if isinstance(default, Field):
            if f.default is MISSING:
                try:
                    delattr(cls, name)
                except AttributeError:
                    pass
            else:
                setattr(cls, name, f.default)
    for name, value in own.items():
        if isinstance(value, Field) and name not in ann:
            raise TypeError(f'{name!r} is a field but has no type annotation')
    cls.__dataclass_fields__ = all_fields
    cls.__dataclass_params__ = _DataclassParams(init=init, repr=repr, eq=eq, order=order, unsafe_hash=unsafe_hash, frozen=frozen,
                                                match_args=match_args, kw_only=kw_only, slots=slots, weakref_slot=False)
    flds = [f for f in all_fields.values() if f._field_type in ('field', 'initvar')]
    real = [f for f in all_fields.values() if f._field_type == 'field']
    has_post_init = hasattr(cls, '__post_init__')
    class_hash = own.get('__hash__', MISSING)
    has_explicit_hash = not (class_hash is MISSING or (class_hash is None and '__eq__' in own))
    if init:
        _set_new_attribute(cls, '__init__', _make_init(cls, flds, frozen, has_post_init))
    if repr:
        names = [f.name for f in real if f.repr]
        def __repr__(self):
            return self.__class__.__qualname__ + '(' + ', '.join([f'{n}={getattr(self, n)!r}' for n in names]) + ')'
        __repr__.__qualname__ = f'{cls.__qualname__}.__repr__'
        _set_new_attribute(cls, '__repr__', __repr__)
    cmp_names = [f.name for f in real if f.compare]
    if eq:
        def __eq__(self, other):
            if self is other:
                return True
            if other.__class__ is self.__class__:
                return _tuple_str(self, cmp_names) == _tuple_str(other, cmp_names)
            return NotImplemented
        __eq__.__qualname__ = f'{cls.__qualname__}.__eq__'
        _set_new_attribute(cls, '__eq__', __eq__)
    if order:
        def _make_cmp(op):
            def cmp(self, other):
                if other.__class__ is self.__class__:
                    a = _tuple_str(self, cmp_names)
                    b = _tuple_str(other, cmp_names)
                    if op == '<':
                        return a < b
                    if op == '<=':
                        return a <= b
                    if op == '>':
                        return a > b
                    return a >= b
                return NotImplemented
            return cmp
        for name, op in (('__lt__', '<'), ('__le__', '<='), ('__gt__', '>'), ('__ge__', '>=')):
            if _set_new_attribute(cls, name, _make_cmp(op)):
                raise TypeError(f'Cannot overwrite attribute {name} in class {cls.__name__}. Consider using functools.total_ordering')
    if frozen:
        field_names = set(f.name for f in real)
        def __setattr__(self, name, value):
            if type(self) is cls or name in field_names:
                raise FrozenInstanceError(f'cannot assign to field {name!r}')
            super(cls, self).__setattr__(name, value)
        def __delattr__(self, name):
            if type(self) is cls or name in field_names:
                raise FrozenInstanceError(f'cannot delete field {name!r}')
            super(cls, self).__delattr__(name)
        _set_new_attribute(cls, '__setattr__', __setattr__)
        _set_new_attribute(cls, '__delattr__', __delattr__)
    hash_names = [f.name for f in real if (f.compare if f.hash is None else f.hash)]
    def __hash__(self):
        return hash(_tuple_str(self, hash_names))
    if unsafe_hash:
        if has_explicit_hash:
            raise TypeError(f'Cannot overwrite attribute __hash__ in class {cls.__name__}')
        cls.__hash__ = __hash__
    elif eq and frozen:
        if not has_explicit_hash:
            cls.__hash__ = __hash__
    elif eq and not frozen:
        if not has_explicit_hash:
            cls.__hash__ = None
    if match_args:
        _set_new_attribute(cls, '__match_args__', tuple(f.name for f in flds if f.init and not f.kw_only))
    return cls

def dataclass(cls=None, /, *, init=True, repr=True, eq=True, order=False, unsafe_hash=False, frozen=False,
              match_args=True, kw_only=False, slots=False, weakref_slot=False):
    def wrap(cls):
        return _process_class(cls, init, repr, eq, order, unsafe_hash, frozen, match_args, kw_only, slots)
    if cls is None:
        return wrap
    return wrap(cls)

def make_dataclass(cls_name, fields, *, bases=(), namespace=None, **kwargs):
    ns = dict(namespace or {})
    anns = {}
    for item in fields:
        if isinstance(item, str):
            anns[item] = 'typing.Any'
        elif len(item) == 2:
            anns[item[0]] = item[1]
        else:
            anns[item[0]] = item[1]
            ns[item[0]] = item[2]
    cls = type(cls_name, bases, ns)
    cls.__dataclass_annotations__ = anns
    return dataclass(cls, **kwargs)
`,Ge.enum=String.raw`
__all__ = ['EnumType', 'EnumMeta', 'EnumDict', 'Enum', 'IntEnum', 'StrEnum', 'Flag', 'IntFlag', 'ReprEnum', 'auto', 'unique', 'property', 'verify', 'member', 'nonmember',
           'FlagBoundary', 'STRICT', 'CONFORM', 'EJECT', 'KEEP', 'global_flag_repr', 'global_enum_repr', 'global_str', 'global_enum',
           'EnumCheck', 'CONTINUOUS', 'NAMED_FLAGS', 'UNIQUE', 'pickle_by_global_name', 'pickle_by_enum_name']

from types import MappingProxyType as _MappingProxy

_bin = bin
_property = property
class _Nothing:
    def __repr__(self):
        return '_auto_null'

_auto_null = _Nothing()
Enum = Flag = ReprEnum = None
STRICT = CONFORM = EJECT = KEEP = None

class auto:
    def __init__(self, value=_auto_null):
        self.value = value

    def __repr__(self):
        return 'auto(%r)' % (self.value,)

class member:
    def __init__(self, value):
        self.value = value

class nonmember:
    def __init__(self, value):
        self.value = value

def _is_dunder(name):
    return len(name) > 4 and name[:2] == name[-2:] == '__' and name[2] != '_' and name[-3] != '_'

def _is_sunder(name):
    return len(name) > 2 and name[0] == name[-1] == '_' and name[1] != '_' and name[-2] != '_'

def _is_private(cls_name, name):
    return name.startswith('_' + cls_name.lstrip('_') + '__') and not name.endswith('__')

def _is_descriptor(obj):
    return hasattr(obj, '__get__') or hasattr(obj, '__set__') or hasattr(obj, '__delete__')

def _is_inner_class(cls_name, obj):
    return isinstance(obj, type) and ('.' + obj.__qualname__).endswith('.' + cls_name + '.' + obj.__name__)

def _is_single_bit(num):
    return num > 0 and num & (num - 1) == 0

def _bits(num, width):
    # as bin(), with the sign in front: '0b0 1010' for 10, '0b1 0101' for ~10
    n = num.bit_length()
    sign = '1' if num < 0 else '0'
    return '0b%s %s' % (sign, _bin(num & (1 << n) - 1 | 1 << n)[3:].rjust(width, sign))

def _value_text(data_type):
    # how the value is shown in the text of a member: of a dataclass only its fields
    params = data_type.__dict__.get('__dataclass_params__') if data_type is not object else None
    if params is not None and params.repr:
        return lambda value: ', '.join('%s=%r' % (f.name, getattr(value, f.name)) for f in value.__dataclass_fields__.values() if f.repr)
    return None if data_type is object else data_type.__repr__

def _fixed(name):
    def change(self, *value):
        raise AttributeError("<enum 'Enum'> cannot %s attribute %r" % ('set' if value else 'delete', name))
    return change

class EnumDict(dict):
    # The names of the class body. An auto() gets its value at once, so the body can go on with it: RW = R | W.
    def __init__(self, cls_name=None):
        super().__init__()
        self._cls_name = cls_name
        self._members = {}
        self._last_values = []
        self._ignore = []
        self._next_value = None

    def __setitem__(self, key, value):
        if self._cls_name is not None and _is_private(self._cls_name, key):
            pass
        elif _is_sunder(key):
            if key == '_generate_next_value_':
                self._next_value = value.__func__ if isinstance(value, staticmethod) else value
            elif key == '_ignore_':
                self._ignore = value = value.replace(',', ' ').split() if isinstance(value, str) else list(value)
            elif key not in ('_order_', '_missing_', '_numeric_repr_', '_iter_member_', '_iter_member_by_value_', '_iter_member_by_def_', '_add_alias_', '_add_value_alias_'):
                raise ValueError('_sunder_ names, such as %r, are reserved for future Enum use' % (key,))
        elif _is_dunder(key):
            if key == '__order__':
                key = '_order_'
        elif key in self._members:
            raise TypeError('%r already defined as %r' % (key, self[key]))
        elif key in self._ignore:
            pass
        elif isinstance(value, nonmember):
            value = value.value
        elif _is_descriptor(value) or self._cls_name is not None and _is_inner_class(self._cls_name, value):
            pass
        else:
            if key in self:
                raise TypeError('%r already defined as %r' % (key, self[key]))
            if isinstance(value, member):
                value = value.value
            if isinstance(value, auto):
                value = self._auto(key, value)
            elif isinstance(value, tuple) and any(isinstance(v, auto) for v in value):
                items = [self._auto(key, v) if isinstance(v, auto) else v for v in value]
                value = type(value)(*items) if hasattr(value, '_fields') else type(value)(items)
            else:
                self._last_values.append(value)
            self._members[key] = None
        super().__setitem__(key, value)

    def _auto(self, key, value):
        if value.value is _auto_null:
            value.value = self._next_value(key, 1, len(self._members), self._last_values[:])
        self._last_values.append(value.value)
        return value.value

    @_property
    def member_names(self):
        return list(self._members)

class EnumType(type):
    @classmethod
    def __prepare__(metacls, cls, bases, **kwds):
        names = EnumDict(cls)
        for base in bases:
            if isinstance(base, EnumType) and base._member_names_:
                raise TypeError('<enum %r> cannot extend %r' % (cls, base))
        first_enum = metacls._get_mixins_(cls, bases)[1]
        if first_enum is not None:
            names['_generate_next_value_'] = first_enum._generate_next_value_
        return names

    def __new__(metacls, cls, bases, classdict, *, boundary=None, _simple=False, **kwds):
        for name in classdict.get('_ignore_', []):
            classdict.pop(name, None)
        classdict.pop('_ignore_', None)
        names = list(classdict._members)
        if 'mro' in names:
            raise ValueError("invalid enum member name(s) 'mro'")
        classdict.pop('_order_', None)
        members = [(name, classdict.pop(name)) for name in names if name in classdict]
        next_value = classdict.get('_generate_next_value_')
        if next_value is not None and not isinstance(next_value, staticmethod):
            dict.__setitem__(classdict, '_generate_next_value_', staticmethod(next_value))
        member_type, first_enum = metacls._get_mixins_(cls, bases)
        new_member, save_new, use_args = metacls._find_new_(classdict, member_type, first_enum)
        own = set(classdict)
        enum_class = super().__new__(metacls, cls, bases, classdict, **kwds)
        put = lambda name, value: type.__setattr__(enum_class, name, value)
        put('_member_names_', [])
        put('_member_map_', {})
        put('_value2member_map_', {})
        put('_unhashable_values_', [])
        put('_member_type_', member_type)
        put('_use_args_', use_args)
        put('_new_member_', staticmethod(new_member))
        put('_value_repr_', _value_text(member_type))
        put('_boundary_', boundary or getattr(first_enum, '_boundary_', None))
        put('_flag_mask_', 0)
        put('_singles_mask_', 0)
        put('_all_bits_', 0)
        put('_inverted_', None)
        if ReprEnum is not None and ReprEnum in bases:
            if member_type is object:
                raise TypeError('ReprEnum subclasses must be mixed with a data type (i.e. int, str, float, etc.)')
            if '__format__' not in own:
                put('__format__', lambda self, spec: member_type.__format__(self, spec))
                own.add('__format__')
            if '__str__' not in own:
                text = member_type.__repr__ if member_type.__str__ is object.__str__ else member_type.__str__
                put('__str__', lambda self: text(self))
                own.add('__str__')
        if first_enum is not None:
            # the text of a member comes from the enum, not from its data type
            for name in ('__repr__', '__str__', '__format__', '__reduce_ex__'):
                if name not in own and getattr(enum_class, name) in (getattr(member_type, name), getattr(object, name)):
                    put(name, getattr(first_enum, name))
        flag = Flag is not None and issubclass(enum_class, Flag)
        if flag:
            for name in ('__or__', '__and__', '__xor__', '__ror__', '__rand__', '__rxor__', '__invert__'):
                if name not in own:
                    put(name, getattr(Flag, name))
        if Enum is not None:
            if save_new:
                put('__new_member__', staticmethod(enum_class.__new__))
            put('__new__', staticmethod(Enum.__new__))
        for name, value in members:
            enum_class._make_(name, value, flag)
        if flag:
            put('_all_bits_', 2 ** enum_class._flag_mask_.bit_length() - 1)
        return enum_class

    def __init__(cls, *args, **kwds):
        pass

    def _make_(cls, name, value, flag):
        args = value if isinstance(value, tuple) else (value,)
        if cls._member_type_ is tuple:
            args = (args,)
        obj = cls._new_member_(cls, *args) if cls._use_args_ else cls._new_member_(cls)
        if not hasattr(obj, '_value_'):
            if cls._member_type_ is object:
                obj._value_ = value
            else:
                try:
                    obj._value_ = cls._member_type_(*args)
                except Exception as exc:
                    raise TypeError('_value_ not set in __new__, unable to create it') from exc
        value = obj._value_
        obj._name_ = name
        obj.__objclass__ = cls
        obj.__init__(*args)
        value = obj._value_
        obj._sort_order_ = len(cls._member_names_)
        found = None
        try:
            found = cls._value2member_map_.get(value)
        except TypeError:
            for m in cls._member_map_.values():
                if m._value_ == value:
                    found = m
                    break
        if found is None:
            if not flag:
                cls._member_names_.append(name)
            elif isinstance(value, int) and _is_single_bit(value):
                cls._member_names_.append(name)
                type.__setattr__(cls, '_singles_mask_', cls._singles_mask_ | value)
        else:
            obj = found
        if flag and isinstance(value, int) and value > 0:
            type.__setattr__(cls, '_flag_mask_', cls._flag_mask_ | value)
        cls._member_map_[name] = obj
        try:
            cls._value2member_map_.setdefault(value, obj)
        except TypeError:
            cls._unhashable_values_.append(value)
        type.__setattr__(cls, name, obj)

    @classmethod
    def _get_mixins_(mcls, class_name, bases):
        # the data type (int, str ...) and the enum class that the new class is made from
        if not bases:
            return object, None
        first_enum = bases[-1]
        if Enum is None:
            return object, None
        if not (isinstance(first_enum, EnumType) and issubclass(first_enum, Enum)):
            raise TypeError('new enumerations should be created as ' + '%r' % ('EnumName([mixin_type, ...] [data_type,] enum_type)',))
        data_types = []
        for chain in bases:
            candidate = None
            for base in chain.__mro__:
                if base is object:
                    continue
                if isinstance(base, EnumType):
                    if base._member_type_ is not object:
                        if base._member_type_ not in data_types:
                            data_types.append(base._member_type_)
                        break
                elif '__new__' in base.__dict__ or '__dataclass_fields__' in base.__dict__:
                    if (candidate or base) not in data_types:
                        data_types.append(candidate or base)
                    break
                else:
                    candidate = candidate or base
        if len(data_types) > 1:
            raise TypeError('too many data types for %r: %r' % (class_name, set(data_types)))
        return (data_types[0] if data_types else object), first_enum

    @classmethod
    def _find_new_(mcls, classdict, member_type, first_enum):
        new = classdict.get('__new__')
        save_new = first_enum is not None and new is not None
        if new is None:
            plain = [object.__new__] + ([Enum.__new__] if Enum is not None else [])
            for method in ('__new_member__', '__new__'):
                for possible in (member_type, first_enum):
                    target = getattr(possible, method, None)
                    if new is None and target is not None and target not in plain:
                        new = target
            if new is None:
                new = object.__new__
        elif isinstance(new, staticmethod):
            new = new.__func__
        use_args = first_enum is not None and new is not object.__new__ and not (Enum is not None and new is Enum.__new__)
        return new, save_new, use_args

    def __call__(cls, value, names=_auto_null, *values, module=None, qualname=None, type=None, start=1, boundary=None):
        if cls._member_map_:
            if names is not _auto_null:
                value = (value, names) + values
            return cls.__new__(cls, value)
        if names is _auto_null and type is None:
            raise TypeError(f'{cls} has no members; specify {chr(96)}names=(){chr(96)} if you meant to create a new, empty, enum')
        return cls._create_(value, None if names is _auto_null else names, module=module, qualname=qualname, type=type, start=start, boundary=boundary)

    def _create_(cls, class_name, names, *, module=None, qualname=None, type=None, start=1, boundary=None):
        metacls = cls.__class__
        bases = (cls,) if type is None else (type, cls)
        classdict = metacls.__prepare__(class_name, bases)
        if isinstance(names, str):
            names = names.replace(',', ' ').split()
        if isinstance(names, (tuple, list)) and names and isinstance(names[0], str):
            last_values = []
            pairs = []
            for count, name in enumerate(names):
                value = cls._generate_next_value_(name, start, count, last_values[:])
                last_values.append(value)
                pairs.append((name, value))
            names = pairs
        for item in names or ():
            name, value = (item, names[item]) if isinstance(item, str) else item
            classdict[name] = value
        classdict['__module__'] = module or '__main__'
        classdict['__qualname__'] = qualname or class_name
        return metacls.__new__(metacls, class_name, bases, classdict, boundary=boundary)

    def __iter__(cls):
        return (cls._member_map_[name] for name in cls._member_names_)

    def __reversed__(cls):
        return (cls._member_map_[name] for name in reversed(cls._member_names_))

    def __len__(cls):
        return len(cls._member_names_)

    def __bool__(cls):
        return True

    def __contains__(cls, value):
        if isinstance(value, cls):
            return True
        if Flag is not None and issubclass(cls, Flag):
            try:
                return isinstance(cls._missing_(value), cls)
            except ValueError:
                pass
        try:
            return value in cls._value2member_map_
        except TypeError:
            return value in cls._unhashable_values_

    def __getitem__(cls, name):
        return cls._member_map_[name]

    def __setattr__(cls, name, value):
        if name in cls.__dict__.get('_member_map_', {}):
            raise AttributeError('cannot reassign member %r' % (name,))
        super().__setattr__(name, value)

    def __delattr__(cls, name):
        if name in cls.__dict__.get('_member_map_', {}):
            raise AttributeError('%r cannot delete member %r.' % (cls.__name__, name))
        super().__delattr__(name)

    def __dir__(cls):
        return sorted(['__class__', '__contains__', '__doc__', '__getitem__', '__init_subclass__', '__iter__', '__len__', '__members__', '__module__', '__name__', '__qualname__'] + cls._member_names_)

    def __repr__(cls):
        return '<%s %r>' % ('flag' if Flag is not None and issubclass(cls, Flag) else 'enum', cls.__name__)

    @_property
    def __members__(cls):
        return _MappingProxy(cls._member_map_)

EnumMeta = EnumType

class Enum(metaclass=EnumType):
    def __new__(cls, value):
        # Color(3): only looks the member up, the members themselves are made with their class
        if type(value) is cls:
            return value
        try:
            return cls._value2member_map_[value]
        except KeyError:
            pass
        except TypeError:
            for m in cls._member_map_.values():
                if m._value_ == value:
                    return m
        if not cls._member_map_:
            raise TypeError('%r has no members defined' % cls)
        problem = result = None
        try:
            result = cls._missing_(value)
        except Exception as exc:
            problem = exc
        if problem is None:
            if isinstance(result, cls) or cls._boundary_ is EJECT and EJECT is not None and isinstance(result, int):
                return result
            if result is not None:
                problem = TypeError('error in %s._missing_: returned %r instead of None or a valid member' % (cls.__name__, result))
            else:
                problem = ValueError('%r is not a valid %s' % (value, cls.__qualname__))
        raise problem

    def __init__(self, *args, **kwds):
        pass

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        if not last_values:
            return start
        try:
            last_value = sorted(last_values).pop()
        except TypeError:
            raise TypeError('unable to sort non-numeric values') from None
        try:
            return last_value + 1
        except TypeError:
            raise TypeError('unable to increment %r' % (last_value,)) from None

    @classmethod
    def _missing_(cls, value):
        return None

    def __repr__(self):
        return '<%s.%s: %s>' % (self.__class__.__name__, self._name_, (self.__class__._value_repr_ or repr)(self._value_))

    def __str__(self):
        return '%s.%s' % (self.__class__.__name__, self._name_)

    def __format__(self, format_spec):
        return str.__format__(str(self), format_spec)

    def __hash__(self):
        return hash(self._name_)

    def __reduce_ex__(self, proto):
        return self.__class__, (self._value_,)

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

    def __dir__(self):
        return ['__class__', '__doc__', '__eq__', '__hash__', '__module__', 'name', 'value']

    name = _property(lambda self: self._name_, _fixed('name'), _fixed('name'))
    value = _property(lambda self: self._value_, _fixed('value'), _fixed('value'))

class ReprEnum(Enum):
    pass

class IntEnum(int, ReprEnum):
    pass

class StrEnum(str, ReprEnum):
    def __new__(cls, *values):
        if len(values) > 3:
            raise TypeError('too many arguments for str(): %r' % (values,))
        if not isinstance(values[0], str) and len(values) == 1:
            raise TypeError('%r is not a string' % (values[0],))
        value = str(*values)
        obj = str.__new__(cls, value)
        obj._value_ = value
        return obj

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        return name.lower()

class FlagBoundary(StrEnum):
    STRICT = auto()
    CONFORM = auto()
    EJECT = auto()
    KEEP = auto()

STRICT, CONFORM, EJECT, KEEP = FlagBoundary

class Flag(Enum, boundary=STRICT):
    _numeric_repr_ = repr

    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        if not count:
            return start if start is not None else 1
        return 2 ** max(last_values).bit_length()

    @classmethod
    def _iter_member_(cls, value):
        return iter([m for m in cls if m._value_ & value])

    @classmethod
    def _missing_(cls, value):
        if not isinstance(value, int):
            raise ValueError('%r is not a valid %s' % (value, cls.__qualname__))
        mask, every, asked = cls._flag_mask_, cls._all_bits_, None
        if not ~every <= value <= every or value & (every ^ mask):
            if cls._boundary_ is STRICT:
                width = max(value.bit_length(), mask.bit_length())
                raise ValueError('%r invalid value %r\n    given %s\n  allowed %s' % (cls, value, _bits(value, width), _bits(mask, width)))
            if cls._boundary_ is CONFORM:
                value = value & mask
            elif cls._boundary_ is EJECT:
                return value
            elif value < 0:
                value += max(every + 1, 2 ** value.bit_length())
        if value < 0:
            asked = value
            value += every + 1
        unknown = value & ~mask
        if unknown and cls._boundary_ is not KEEP:
            raise ValueError('%s(%r) -->  unknown values %r [%s]' % (cls.__name__, value, unknown, _bits(unknown, 0)))
        obj = object.__new__(cls) if cls._member_type_ is object else cls._member_type_.__new__(cls, value)
        if not hasattr(obj, '_value_'):
            obj._value_ = value
        names, seen = [], 0
        for m in list(cls._iter_member_(value & cls._singles_mask_)):
            names.append(m._name_)
            seen |= m._value_
        if value & ~cls._singles_mask_:
            for m in cls._member_map_.values():
                if m._name_ not in names and m._value_ and m._value_ & value == m._value_:
                    names.append(m._name_)
                    seen |= m._value_
        if value ^ seen and seen:
            if cls._boundary_ is STRICT:
                raise ValueError('%r: no members with value %r' % (cls, value ^ seen))
            names.append(cls._numeric_repr_(value ^ seen))
        obj._name_ = '|'.join(names) if seen else None
        obj = cls._value2member_map_.setdefault(value, obj)
        if asked is not None:
            cls._value2member_map_[asked] = obj
        return obj

    def __contains__(self, other):
        if not isinstance(other, self.__class__):
            raise TypeError("unsupported operand type(s) for 'in': %r and %r" % (type(other).__qualname__, self.__class__.__qualname__))
        return other._value_ & self._value_ == other._value_

    def __iter__(self):
        return self._iter_member_(self._value_)

    def __len__(self):
        return self._value_.bit_count()

    def __repr__(self):
        text = (self.__class__._value_repr_ or repr)(self._value_)
        if self._name_ is None:
            return '<%s: %s>' % (self.__class__.__name__, text)
        return '<%s.%s: %s>' % (self.__class__.__name__, self._name_, text)

    def __str__(self):
        if self._name_ is None:
            return '%s(%r)' % (self.__class__.__name__, self._value_)
        return '%s.%s' % (self.__class__.__name__, self._name_)

    def __bool__(self):
        return bool(self._value_)

    def _value_of(self, flag):
        if isinstance(flag, self.__class__):
            return flag._value_
        if self._member_type_ is not object and isinstance(flag, self._member_type_):
            return flag
        return NotImplemented

    def __or__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ | value)

    def __and__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ & value)

    def __xor__(self, other):
        value = self._value_of(other)
        return NotImplemented if value is NotImplemented else self.__class__(self._value_ ^ value)

    def __invert__(self):
        if self._boundary_ in (EJECT, KEEP):
            return self.__class__(~self._value_)
        return self.__class__(self._singles_mask_ & ~self._value_)

    __ror__ = __or__
    __rand__ = __and__
    __rxor__ = __xor__

class IntFlag(int, ReprEnum, Flag, boundary=KEEP):
    pass

def unique(enumeration):
    duplicates = [(name, m.name) for name, m in enumeration.__members__.items() if name != m.name]
    if duplicates:
        raise ValueError('duplicate values found in %r: %s' % (enumeration, ', '.join('%s -> %s' % pair for pair in duplicates)))
    return enumeration

class EnumCheck(StrEnum):
    CONTINUOUS = 'no skipped integer values'
    NAMED_FLAGS = 'multi-flag aliases may not contain unnamed flags'
    UNIQUE = 'one name per value'

CONTINUOUS, NAMED_FLAGS, UNIQUE = EnumCheck

class verify:
    def __init__(self, *checks):
        self.checks = checks

    def __call__(self, enumeration):
        name = enumeration.__name__
        flag = issubclass(enumeration, Flag)
        for check in self.checks:
            if check is UNIQUE:
                duplicates = [(n, m.name) for n, m in enumeration.__members__.items() if n != m.name]
                if duplicates:
                    raise ValueError('aliases found in %r: %s' % (enumeration, ', '.join('%s -> %s' % pair for pair in duplicates)))
            elif check is CONTINUOUS:
                values = set(m.value for m in enumeration)
                if len(values) < 2:
                    continue
                low, high = min(values), max(values)
                if flag:
                    missing = [2 ** i for i in range(low.bit_length(), high.bit_length() - 1) if 2 ** i not in values]
                else:
                    missing = [i for i in range(low + 1, high) if i not in values]
                if missing:
                    raise ValueError('invalid %s %r: missing values %s' % ('flag' if flag else 'enum', name, ', '.join(map(str, missing))))
            elif check is NAMED_FLAGS:
                single = [m.value for m in enumeration]
                bad = []
                for n, alias in enumeration._member_map_.items():
                    if n not in enumeration._member_names_ and alias.value >= 0:
                        rest = alias.value
                        for v in single:
                            rest &= ~v
                        if rest:
                            bad.append(n)
                if bad:
                    raise ValueError('invalid Flag %r: alias %s missing combined values' % (name, bad[0]))
        return enumeration

def global_enum_repr(self):
    return '%s.%s' % (self.__class__.__module__.split('.')[-1], self._name_)

def global_flag_repr(self):
    module = self.__class__.__module__.split('.')[-1]
    if self._name_ is None:
        return '%s.%s(%r)' % (module, self.__class__.__name__, self._value_)
    return '|'.join('%s.%s' % (module, name) for name in self.name.split('|'))

def global_str(self):
    return '%s(%r)' % (self.__class__.__name__, self._value_) if self._name_ is None else self._name_

def global_enum(cls, update_str=False):
    cls.__repr__ = global_flag_repr if issubclass(cls, Flag) else global_enum_repr
    if not issubclass(cls, ReprEnum) or update_str:
        cls.__str__ = global_str
    return cls

def pickle_by_global_name(self, proto):
    return self.name

def pickle_by_enum_name(self, proto):
    return getattr, (self.__class__, self._name_)

property = _property
`,Ge.fractions=String.raw`
import math as _math
import sys as _sys

_PyHASH_MODULUS = 2305843009213693951
_PyHASH_INF = 314159

def _digits(s):
    return all(p.isdecimal() for p in s.split('_'))


class Fraction:
    __slots__ = ('_numerator', '_denominator')

    def __new__(cls, numerator=0, denominator=None):
        self = super().__new__(cls)
        if denominator is None:
            if type(numerator) is int or isinstance(numerator, bool):
                self._numerator = int(numerator)
                self._denominator = 1
                return self
            elif isinstance(numerator, Fraction):
                self._numerator = numerator._numerator
                self._denominator = numerator._denominator
                return self
            elif isinstance(numerator, float):
                n, d = numerator.as_integer_ratio()
                self._numerator = n
                self._denominator = d
                return self
            elif isinstance(numerator, str):
                # an optional sign, then digits / digits, or a decimal number with an optional exponent
                s = numerator.strip()
                body = s[1:] if s[:1] in ('+', '-') else s
                top, slash, bottom = body.partition('/')
                mant, e, exp = body.replace('E', 'e').partition('e')
                whole, _, part = mant.partition('.')
                power = exp[1:] if exp[:1] in ('+', '-') else exp
                if slash and _digits(top.rstrip()) and _digits(bottom.lstrip()):
                    numerator, denominator = int(top), int(bottom)
                elif not slash and (_digits(whole) or not whole and part) and (_digits(part) or not part) and (_digits(power) or not e):
                    numerator, denominator = int(whole + part), 10 ** len(part.replace('_', ''))
                    if exp[:1] == '-':
                        denominator *= 10 ** int(power)
                    elif e:
                        numerator *= 10 ** int(power)
                else:
                    raise ValueError(f'Invalid literal for Fraction: {numerator!r}')
                if s[0] == '-':
                    numerator = -numerator
            elif hasattr(numerator, 'as_integer_ratio'):
                n, d = numerator.as_integer_ratio()
                self._numerator = n
                self._denominator = d
                return self
            else:
                raise TypeError('argument should be a string or a Rational instance')
        elif type(numerator) is int and type(denominator) is int:
            pass
        elif isinstance(numerator, (int, Fraction)) and isinstance(denominator, (int, Fraction)):
            if isinstance(numerator, Fraction) or isinstance(denominator, Fraction):
                n1 = Fraction(numerator)
                d1 = Fraction(denominator)
                numerator = n1._numerator * d1._denominator
                denominator = d1._numerator * n1._denominator
        else:
            raise TypeError('both arguments should be Rational instances')
        if denominator == 0:
            raise ZeroDivisionError(f'Fraction({numerator}, 0)')
        g = _math.gcd(numerator, denominator)
        if denominator < 0:
            g = -g
        self._numerator = numerator // g
        self._denominator = denominator // g
        return self

    @classmethod
    def from_float(cls, f):
        return cls(f)

    @classmethod
    def from_decimal(cls, dec):
        return cls(str(dec))

    @classmethod
    def _from_coprime_ints(cls, numerator, denominator):
        obj = super().__new__(cls)
        obj._numerator = numerator
        obj._denominator = denominator
        return obj

    def is_integer(self):
        return self._denominator == 1

    def as_integer_ratio(self):
        return (self._numerator, self._denominator)

    def limit_denominator(self, max_denominator=1000000):
        if max_denominator < 1:
            raise ValueError('max_denominator should be at least 1')
        if self._denominator <= max_denominator:
            return Fraction(self)
        p0, q0, p1, q1 = 0, 1, 1, 0
        n, d = self._numerator, self._denominator
        while True:
            a = n // d
            q2 = q0 + a * q1
            if q2 > max_denominator:
                break
            p0, q0, p1, q1 = p1, q1, p0 + a * p1, q2
            n, d = d, n - a * d
        k = (max_denominator - q0) // q1
        if 2 * d * (q0 + k * q1) <= self._denominator:
            return Fraction._from_coprime_ints(p1, q1)
        else:
            return Fraction._from_coprime_ints(p0 + k * p1, q0 + k * q1)

    @property
    def numerator(self):
        return self._numerator

    @property
    def denominator(self):
        return self._denominator

    def __repr__(self):
        return '%s(%s, %s)' % (self.__class__.__name__, self._numerator, self._denominator)

    def __str__(self):
        if self._denominator == 1:
            return str(self._numerator)
        return '%s/%s' % (self._numerator, self._denominator)

    def __format__(self, format_spec):
        if not format_spec:
            return str(self)
        if format_spec[-1:] in ('', 'd'):
            return format(str(self), format_spec)
        return format(float(self), format_spec)

    def _operands(self, other):
        if isinstance(other, Fraction):
            return other
        if isinstance(other, int):
            return Fraction._from_coprime_ints(int(other), 1)
        return None

    def __add__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._denominator + b2._numerator * a._denominator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) + b
        if isinstance(b, complex):
            return complex(a) + b
        return NotImplemented

    def __radd__(b, a):
        if isinstance(a, int):
            return b + a
        if isinstance(a, float):
            return a + float(b)
        if isinstance(a, complex):
            return a + complex(b)
        return NotImplemented

    def __sub__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._denominator - b2._numerator * a._denominator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) - b
        if isinstance(b, complex):
            return complex(a) - b
        return NotImplemented

    def __rsub__(b, a):
        if isinstance(a, int):
            return Fraction(a) - b
        if isinstance(a, float):
            return a - float(b)
        if isinstance(a, complex):
            return a - complex(b)
        return NotImplemented

    def __mul__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._numerator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) * b
        if isinstance(b, complex):
            return complex(a) * b
        return NotImplemented

    def __rmul__(b, a):
        if isinstance(a, int):
            return b * a
        if isinstance(a, float):
            return a * float(b)
        if isinstance(a, complex):
            return a * complex(b)
        return NotImplemented

    def __truediv__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            if b2._numerator == 0:
                raise ZeroDivisionError('Fraction(%s, 0)' % (a._numerator * b2._denominator))
            return Fraction(a._numerator * b2._denominator, a._denominator * b2._numerator)
        if isinstance(b, float):
            return float(a) / b
        if isinstance(b, complex):
            return complex(a) / b
        return NotImplemented

    def __rtruediv__(b, a):
        if isinstance(a, int):
            return Fraction(a) / b
        if isinstance(a, float):
            return a / float(b)
        if isinstance(a, complex):
            return a / complex(b)
        return NotImplemented

    def __floordiv__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return (a._numerator * b2._denominator) // (a._denominator * b2._numerator)
        if isinstance(b, float):
            return float(a) // b
        return NotImplemented

    def __rfloordiv__(b, a):
        if isinstance(a, int):
            return Fraction(a) // b
        if isinstance(a, float):
            return a // float(b)
        return NotImplemented

    def __mod__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            da, db = a._denominator, b2._denominator
            return Fraction((a._numerator * db) % (b2._numerator * da), da * db)
        if isinstance(b, float):
            return float(a) % b
        return NotImplemented

    def __rmod__(b, a):
        if isinstance(a, int):
            return Fraction(a) % b
        if isinstance(a, float):
            return a % float(b)
        return NotImplemented

    def __divmod__(a, b):
        return (a // b, a % b)

    def __pow__(a, b, modulo=None):
        if modulo is not None:
            return NotImplemented
        if isinstance(b, int) or (isinstance(b, Fraction) and b._denominator == 1):
            power = int(b) if isinstance(b, int) else b._numerator
            if power >= 0:
                return Fraction._from_coprime_ints(a._numerator ** power, a._denominator ** power)
            elif a._numerator > 0:
                return Fraction._from_coprime_ints(a._denominator ** -power, a._numerator ** -power)
            elif a._numerator == 0:
                raise ZeroDivisionError('Fraction(%s, 0)' % (a._denominator ** -power))
            else:
                return Fraction._from_coprime_ints((-a._denominator) ** -power, (-a._numerator) ** -power)
        if isinstance(b, (float, Fraction)):
            return float(a) ** float(b)
        if isinstance(b, complex):
            return complex(a) ** b
        return NotImplemented

    def __rpow__(b, a, modulo=None):
        if b._denominator == 1 and b._numerator >= 0:
            return a ** b._numerator
        if isinstance(a, int):
            return Fraction(a) ** b
        return a ** float(b)

    def __pos__(a):
        return Fraction._from_coprime_ints(a._numerator, a._denominator)

    def __neg__(a):
        return Fraction._from_coprime_ints(-a._numerator, a._denominator)

    def __abs__(a):
        return Fraction._from_coprime_ints(abs(a._numerator), a._denominator)

    def __int__(a):
        if a._numerator < 0:
            return -(-a._numerator // a._denominator)
        return a._numerator // a._denominator

    def __trunc__(a):
        return a.__int__()

    def __floor__(a):
        return a._numerator // a._denominator

    def __ceil__(a):
        return -(-a._numerator // a._denominator)

    def __round__(self, ndigits=None):
        if ndigits is None:
            d = self._denominator
            floor, remainder = divmod(self._numerator, d)
            if remainder * 2 < d:
                return floor
            elif remainder * 2 > d:
                return floor + 1
            elif floor % 2 == 0:
                return floor
            else:
                return floor + 1
        shift = 10 ** abs(ndigits)
        if ndigits > 0:
            return Fraction(round(self * shift), shift)
        else:
            return Fraction(round(self / shift) * shift)

    def __float__(a):
        n, d = a._numerator, a._denominator
        return n / d

    def __complex__(a):
        return complex(float(a))

    def __hash__(self):
        try:
            dinv = pow(self._denominator, -1, _PyHASH_MODULUS)
        except ValueError:
            hash_ = _PyHASH_INF
        else:
            hash_ = hash(hash(abs(self._numerator)) * dinv)
        result = hash_ if self._numerator >= 0 else -hash_
        return -2 if result == -1 else result

    def __eq__(a, b):
        if type(b) is int or isinstance(b, bool):
            return a._numerator == b and a._denominator == 1
        if isinstance(b, Fraction):
            return a._numerator == b._numerator and a._denominator == b._denominator
        if isinstance(b, complex) and b.imag == 0:
            b = b.real
        if isinstance(b, float):
            if b != b or b in (float('inf'), float('-inf')):
                return 0.0 == b
            return a == a.from_float(b)
        return NotImplemented

    def _richcmp(self, other, op):
        if isinstance(other, (int, Fraction)):
            o = Fraction(other)
            return op(self._numerator * o._denominator, self._denominator * o._numerator)
        if isinstance(other, float):
            if other != other or other in (float('inf'), float('-inf')):
                return op(0.0, other)
            return op(self, self.from_float(other))
        return NotImplemented

    def __lt__(a, b):
        return a._richcmp(b, lambda x, y: x < y)

    def __gt__(a, b):
        return a._richcmp(b, lambda x, y: x > y)

    def __le__(a, b):
        return a._richcmp(b, lambda x, y: x <= y)

    def __ge__(a, b):
        return a._richcmp(b, lambda x, y: x >= y)

    def __bool__(a):
        return bool(a._numerator)

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

import numbers as _numbers
_numbers.Rational.register(Fraction)
del _numbers
`,Ge.statistics=String.raw`
import math as _math
from fractions import Fraction as _Fraction
from collections import Counter as _Counter

class StatisticsError(ValueError):
    pass

def _exact(x):
    if isinstance(x, (int, _Fraction)):
        return _Fraction(x)
    if isinstance(x, float):
        if x != x or x in (float('inf'), float('-inf')):
            return x
        return _Fraction(x)
    if hasattr(x, 'as_integer_ratio'):
        n, d = x.as_integer_ratio()
        return _Fraction(n, d)
    raise TypeError("can't convert type '%s' to numerator/denominator" % type(x).__name__)

def _kind(data):
    T = int
    for x in data:
        t = type(x)
        if t is bool:
            t = int
        if T is int:
            T = t
        elif t is float and T is _Fraction:
            T = float
        elif t is _Fraction and T is float:
            T = float
        elif t is not int and t is not T:
            if not (T is float and t is int):
                raise TypeError("can't convert type '%s' to numerator/denominator" % t.__name__)
    return T

def _sum(data):
    total = _Fraction(0)
    special = None
    n = 0
    for x in data:
        n += 1
        e = _exact(x)
        if isinstance(e, float):
            special = e if special is None else special + e
        else:
            total += e
    return total, n, special

def _convert(value, T):
    if T is int:
        if value.denominator != 1:
            return float(value)
        return int(value)
    if T is _Fraction:
        return value
    return T(value)

def mean(data):
    data = list(data)
    if not data:
        raise StatisticsError('mean requires at least one data point')
    T = _kind(data)
    total, n, special = _sum(data)
    if special is not None:
        return special
    return _convert(total / n, T)

def fmean(data, weights=None):
    data = list(data)
    if weights is None:
        if not data:
            raise StatisticsError('fmean requires at least one data point')
        return _math.fsum(data) / len(data)
    weights = list(weights)
    if len(weights) != len(data):
        raise StatisticsError('data and weights must be the same length')
    total = _math.fsum(weights)
    if not total:
        raise StatisticsError('sum of weights must be non-zero')
    return _math.fsum(x * w for x, w in zip(data, weights)) / total

def geometric_mean(data):
    data = list(data)
    if not data:
        raise StatisticsError('geometric_mean requires a non-empty dataset')
    try:
        return _math.exp(fmean(list(map(_math.log, data))))
    except ValueError:
        raise StatisticsError('geometric mean requires a non-empty dataset containing positive numbers') from None

def harmonic_mean(data, weights=None):
    data = list(data)
    if not data:
        raise StatisticsError('harmonic_mean requires at least one data point')
    if weights is None:
        weights = [1] * len(data)
    weights = list(weights)
    T = _kind(data)
    for x in data:
        if x < 0:
            raise StatisticsError('harmonic mean does not support negative values')
    if any(x == 0 for x in data):
        return 0
    total = sum(_Fraction(w) / _exact(x) for x, w in zip(data, weights))
    return _convert(sum(_Fraction(w) for w in weights) / total, T)

def median(data):
    data = sorted(data)
    n = len(data)
    if n == 0:
        raise StatisticsError('no median for empty data')
    if n % 2 == 1:
        return data[n // 2]
    i = n // 2
    return (data[i - 1] + data[i]) / 2

def median_low(data):
    data = sorted(data)
    n = len(data)
    if n == 0:
        raise StatisticsError('no median for empty data')
    if n % 2 == 1:
        return data[n // 2]
    return data[n // 2 - 1]

def median_high(data):
    data = sorted(data)
    n = len(data)
    if n == 0:
        raise StatisticsError('no median for empty data')
    return data[n // 2]

def median_grouped(data, interval=1.0):
    data = sorted(data)
    n = len(data)
    if not n:
        raise StatisticsError('no median for empty data')
    x = data[n // 2]
    L = x - interval / 2
    cf = data.index(x)
    f = data.count(x)
    return L + interval * (n / 2 - cf) / f

def mode(data):
    pairs = _Counter(iter(data)).most_common(1)
    try:
        return pairs[0][0]
    except IndexError:
        raise StatisticsError('no mode for empty data') from None

def multimode(data):
    counts = _Counter(iter(data))
    if not counts:
        return []
    maxcount = max(counts.values())
    return [value for value, count in counts.items() if count == maxcount]

def _ss(data, c=None):
    T = _kind(data)
    total, n, special = _sum(data)
    if c is None:
        c = total / n
    else:
        c = _exact(c)
    ss = sum((_exact(x) - c) ** 2 for x in data)
    return T, ss, n

def variance(data, xbar=None):
    data = list(data)
    if len(data) < 2:
        raise StatisticsError('variance requires at least two data points')
    T, ss, n = _ss(data, xbar)
    return _convert(ss / (n - 1), T)

def pvariance(data, mu=None):
    data = list(data)
    if len(data) < 1:
        raise StatisticsError('pvariance requires at least one data point')
    T, ss, n = _ss(data, mu)
    return _convert(ss / n, T)

def _sqrt_frac(x):
    return _math.sqrt(x.numerator / x.denominator) if x.denominator != 1 else _math.sqrt(x.numerator)

def stdev(data, xbar=None):
    data = list(data)
    if len(data) < 2:
        raise StatisticsError('stdev requires at least two data points')
    T, ss, n = _ss(data, xbar)
    return float(_sqrt_frac(ss / (n - 1)))

def pstdev(data, mu=None):
    data = list(data)
    if len(data) < 1:
        raise StatisticsError('pstdev requires at least one data point')
    T, ss, n = _ss(data, mu)
    return float(_sqrt_frac(ss / n))

def quantiles(data, *, n=4, method='exclusive'):
    if n < 1:
        raise StatisticsError('n must be at least 1')
    data = sorted(data)
    ld = len(data)
    if ld < 2:
        if ld == 1:
            return data * (n - 1)
        raise StatisticsError('must have at least one data point')
    if method == 'inclusive':
        m = ld - 1
        result = []
        for i in range(1, n):
            j, delta = divmod(i * m, n)
            interpolated = (data[j] * (n - delta) + data[j + 1] * delta) / n
            result.append(interpolated)
        return result
    if method == 'exclusive':
        m = ld + 1
        result = []
        for i in range(1, n):
            j = i * m // n
            j = 1 if j < 1 else ld - 1 if j > ld - 1 else j
            delta = i * m - j * n
            interpolated = (data[j - 1] * (n - delta) + data[j] * delta) / n
            result.append(interpolated)
        return result
    raise ValueError(f'Unknown method: {method!r}')

def _ranks(data):
    """The places of the values, equal ones share theirs; the middle place is 0."""
    order = sorted(range(len(data)), key=data.__getitem__)
    ranks = [0.0] * len(data)
    i = 0
    while i < len(order):
        j = i
        while j + 1 < len(order) and data[order[j + 1]] == data[order[i]]:
            j += 1
        for k in range(i, j + 1):
            ranks[order[k]] = (i + j - len(order) + 1) / 2
        i = j + 1
    return ranks

def correlation(x, y, /, *, method='linear'):
    n = len(x)
    if len(y) != n:
        raise StatisticsError('correlation requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError('correlation requires at least two data points')
    if method not in ('linear', 'ranked'):
        raise ValueError(f'Unknown method: {method!r}')
    if method == 'ranked':
        x, y = _ranks(x), _ranks(y)
    xbar = fmean(x)
    ybar = fmean(y)
    sxy = _math.fsum((xi - xbar) * (yi - ybar) for xi, yi in zip(x, y))
    sxx = _math.fsum((d := xi - xbar) * d for xi in x)
    syy = _math.fsum((d := yi - ybar) * d for yi in y)
    try:
        return sxy / _math.sqrt(sxx * syy)
    except ZeroDivisionError:
        raise StatisticsError('at least one of the inputs is constant')

def covariance(x, y):
    n = len(x)
    if len(y) != n:
        raise StatisticsError('covariance requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError('covariance requires at least two data points')
    xbar = fmean(x)
    ybar = fmean(y)
    sxy = _math.fsum((xi - xbar) * (yi - ybar) for xi, yi in zip(x, y))
    return sxy / (n - 1)

def linear_regression(x, y, /, *, proportional=False):
    n = len(x)
    if len(y) != n:
        raise StatisticsError('linear regression requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError('linear regression requires at least two data points')
    if not proportional:
        xbar = fmean(x)
        ybar = fmean(y)
        x = [xi - xbar for xi in x]
        y = [yi - ybar for yi in y]
    sxy = _math.fsum(xi * yi for xi, yi in zip(x, y))
    sxx = _math.fsum(xi * xi for xi in x)
    try:
        slope = sxy / sxx
    except ZeroDivisionError:
        raise StatisticsError('x is constant')
    intercept = 0.0 if proportional else ybar - slope * xbar
    return LinearRegression(slope=slope, intercept=intercept)

from collections import namedtuple as _nt
LinearRegression = _nt('LinearRegression', ('slope', 'intercept'), module='statistics')
`,Ge.string=String.raw`
whitespace = ' \t\n\r\v\f'
ascii_lowercase = 'abcdefghijklmnopqrstuvwxyz'
ascii_uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
ascii_letters = ascii_lowercase + ascii_uppercase
digits = '0123456789'
hexdigits = digits + 'abcdef' + 'ABCDEF'
octdigits = '01234567'
punctuation = r"""!"#$%&'()*+,-./:;<=>?@[\]^_`+"`"+String.raw`{|}~"""
printable = digits + ascii_letters + punctuation + whitespace

def capwords(s, sep=None):
    return (sep or ' ').join(map(str.capitalize, s.split(sep)))

class Template:
    delimiter = '$'
    idpattern = r'(?a:[_a-z][_a-z0-9]*)'
    braceidpattern = None

    def __init__(self, template):
        self.template = template

    def _scan(self, mapping, safe):
        out = []
        s = self.template
        i = 0
        n = len(s)
        while i < n:
            c = s[i]
            if c != '$':
                out.append(c)
                i += 1
                continue
            if i + 1 < n and s[i + 1] == '$':
                out.append('$')
                i += 2
                continue
            j = i + 1
            braced = j < n and s[j] == '{'
            if braced:
                j += 1
            k = j
            while k < n and (s[k].isalnum() or s[k] == '_') and s[k].isascii():
                k += 1
            name = s[j:k]
            if not name or name[0].isdigit() or (braced and (k >= n or s[k] != '}')):
                if safe:
                    out.append('$')
                    i += 1
                    continue
                raise ValueError(f'Invalid placeholder in string: line 1, col {i + 1}')
            end = k + 1 if braced else k
            if name in mapping:
                out.append(str(mapping[name]))
            elif safe:
                out.append(s[i:end])
            else:
                raise KeyError(name)
            i = end
        return ''.join(out)

    def substitute(self, mapping=None, /, **kws):
        m = dict(mapping or {})
        m.update(kws)
        return self._scan(m, False)

    def safe_substitute(self, mapping=None, /, **kws):
        m = dict(mapping or {})
        m.update(kws)
        return self._scan(m, True)

    def get_identifiers(self):
        ids = []
        s = self.template
        i = 0
        while i < len(s):
            if s[i] == '$' and i + 1 < len(s):
                if s[i + 1] == '$':
                    i += 2
                    continue
                j = i + 1 + (s[i + 1] == '{')
                k = j
                while k < len(s) and (s[k].isalnum() or s[k] == '_'):
                    k += 1
                if s[j:k] and s[j:k] not in ids:
                    ids.append(s[j:k])
                i = k
            else:
                i += 1
        return ids

    def is_valid(self):
        try:
            self._scan({}, True)
            return True
        except ValueError:
            return False

class Formatter:
    def format(self, format_string, /, *args, **kwargs):
        return format_string.format(*args, **kwargs)
`,Ge.textwrap=String.raw`
def _words(text):
    return text.split()

def wrap(text, width=70, **kwargs):
    initial_indent = kwargs.get('initial_indent', '')
    subsequent_indent = kwargs.get('subsequent_indent', '')
    break_long_words = kwargs.get('break_long_words', True)
    words = _words(text.expandtabs())
    lines = []
    cur = []
    cur_len = 0
    indent = initial_indent
    for w in words:
        avail = width - len(indent)
        while break_long_words and len(w) > avail and not cur:
            lines.append(indent + w[:avail])
            w = w[avail:]
            indent = subsequent_indent
            avail = width - len(indent)
        if cur and cur_len + 1 + len(w) > avail:
            lines.append(indent + ' '.join(cur))
            indent = subsequent_indent
            avail = width - len(indent)
            cur = []
            cur_len = 0
            while break_long_words and len(w) > avail:
                lines.append(indent + w[:avail])
                w = w[avail:]
        if w:
            cur_len = cur_len + 1 + len(w) if cur else len(w)
            cur.append(w)
    if cur:
        lines.append(indent + ' '.join(cur))
    return lines

def fill(text, width=70, **kwargs):
    return '\n'.join(wrap(text, width, **kwargs))

def shorten(text, width, *, placeholder=' [...]', **kwargs):
    text = ' '.join(text.split())
    if len(text) <= width:
        return text
    words = text.split()
    out = ''
    for w in words:
        cand = (out + ' ' + w) if out else w
        if len(cand) + len(placeholder) > width:
            break
        out = cand
    return out + placeholder if out else placeholder.lstrip()

def dedent(text):
    lines = text.split('\n')
    margin = None
    for line in lines:
        stripped = line.lstrip()
        if not stripped:
            continue
        ind = line[:len(line) - len(stripped)]
        if margin is None:
            margin = ind
        else:
            k = 0
            while k < len(margin) and k < len(ind) and margin[k] == ind[k]:
                k += 1
            margin = margin[:k]
    if not margin:
        return '\n'.join(l if l.strip() else '' for l in lines)
    return '\n'.join(l[len(margin):] if l.strip() else '' for l in lines)

def indent(text, prefix, predicate=None):
    if predicate is None:
        predicate = lambda line: line.strip()
    return ''.join(prefix + line if predicate(line) else line for line in text.splitlines(True))

class TextWrapper:
    def __init__(self, width=70, **kwargs):
        self.width = width
        self.kwargs = kwargs

    def wrap(self, text):
        return wrap(text, self.width, **self.kwargs)

    def fill(self, text):
        return fill(text, self.width, **self.kwargs)
`,Ge.queue=String.raw`
from collections import deque as _deque
import heapq as _heapq

class Empty(Exception):
    pass

class Full(Exception):
    pass

class Queue:
    def __init__(self, maxsize=0):
        self.maxsize = maxsize
        self._init(maxsize)

    def _init(self, maxsize):
        self.queue = _deque()

    def _qsize(self):
        return len(self.queue)

    def _put(self, item):
        self.queue.append(item)

    def _get(self):
        return self.queue.popleft()

    def qsize(self):
        return self._qsize()

    def empty(self):
        return not self._qsize()

    def full(self):
        return 0 < self.maxsize <= self._qsize()

    def put(self, item, block=True, timeout=None):
        if 0 < self.maxsize <= self._qsize():
            raise Full
        self._put(item)

    def put_nowait(self, item):
        return self.put(item, block=False)

    def get(self, block=True, timeout=None):
        if not self._qsize():
            raise Empty
        return self._get()

    def get_nowait(self):
        return self.get(block=False)

    def task_done(self):
        pass

    def join(self):
        pass

class LifoQueue(Queue):
    def _init(self, maxsize):
        self.queue = []

    def _get(self):
        return self.queue.pop()

class PriorityQueue(Queue):
    def _init(self, maxsize):
        self.queue = []

    def _put(self, item):
        _heapq.heappush(self.queue, item)

    def _get(self):
        return _heapq.heappop(self.queue)

SimpleQueue = Queue
`,Ge.contextlib=String.raw`
class _GeneratorContextManager:
    def __init__(self, func, args, kwds):
        self.gen = func(*args, **kwds)
        self.func, self.args, self.kwds = func, args, kwds

    def __enter__(self):
        try:
            return next(self.gen)
        except StopIteration:
            raise RuntimeError("generator didn't yield") from None

    def __exit__(self, typ, value, traceback):
        if typ is None:
            try:
                next(self.gen)
            except StopIteration:
                return False
            else:
                raise RuntimeError("generator didn't stop")
        if value is None:
            value = typ()
        try:
            self.gen.throw(value)
        except StopIteration as exc:
            return exc is not value
        except BaseException as exc:
            if exc is value:
                return False
            raise
        raise RuntimeError("generator didn't stop after throw()")

    def __call__(self, func):
        def inner(*args, **kwds):
            with self.__class__(self.func, self.args, self.kwds):
                return func(*args, **kwds)
        return inner

def contextmanager(func):
    def helper(*args, **kwds):
        return _GeneratorContextManager(func, args, kwds)
    helper.__name__ = getattr(func, '__name__', 'helper')
    helper.__doc__ = getattr(func, '__doc__', None)
    return helper

class suppress:
    def __init__(self, *exceptions):
        self._exceptions = exceptions

    def __enter__(self):
        pass

    def __exit__(self, exctype, excinst, exctb):
        return exctype is not None and issubclass(exctype, self._exceptions)

class nullcontext:
    def __init__(self, enter_result=None):
        self.enter_result = enter_result

    def __enter__(self):
        return self.enter_result

    def __exit__(self, *excinfo):
        pass

class closing:
    def __init__(self, thing):
        self.thing = thing

    def __enter__(self):
        return self.thing

    def __exit__(self, *exc_info):
        self.thing.close()

class redirect_stdout:
    def __init__(self, new_target):
        self._new_target = new_target

    def __enter__(self):
        import sys
        self._old = sys.stdout
        sys.stdout = self._new_target
        return self._new_target

    def __exit__(self, *exc):
        import sys
        sys.stdout = self._old

class ExitStack:
    def __init__(self):
        self._exit_callbacks = []

    def __enter__(self):
        return self

    def enter_context(self, cm):
        result = cm.__enter__()
        self._exit_callbacks.append(cm.__exit__)
        return result

    def callback(self, callback, /, *args, **kwds):
        self._exit_callbacks.append(lambda *exc: callback(*args, **kwds))
        return callback

    def __exit__(self, *exc_details):
        suppressed = False
        while self._exit_callbacks:
            cb = self._exit_callbacks.pop()
            if cb(*exc_details):
                suppressed = True
                exc_details = (None, None, None)
        return suppressed

    def close(self):
        self.__exit__(None, None, None)
`,Ge.numbers=String.raw`
from abc import ABCMeta, abstractmethod

class Number(metaclass=ABCMeta):
    __slots__ = ()
    __hash__ = None

class Complex(Number):
    pass

class Real(Complex):
    pass

class Rational(Real):
    pass

class Integral(Rational):
    pass

Complex.register(complex)
Real.register(float)
Integral.register(int)
Integral.register(bool)
`,Ge.__future__=String.raw`
class _Feature:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return '_Feature'

annotations = _Feature('annotations')
division = _Feature('division')
print_function = _Feature('print_function')
absolute_import = _Feature('absolute_import')
generators = _Feature('generators')
with_statement = _Feature('with_statement')
unicode_literals = _Feature('unicode_literals')
nested_scopes = _Feature('nested_scopes')
generator_stop = _Feature('generator_stop')
`,Ge.pprint=String.raw`
def pformat(object, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    return _fmt(object, indent, width, 0, sort_dicts)

def _fmt(obj, indent, width, level, sort_dicts):
    r = _repr(obj, sort_dicts)
    if len(r) + level <= width:
        return r
    pad = ' ' * (level + indent)
    if isinstance(obj, dict) and obj:
        items = sorted(obj.items(), key=lambda kv: _safe_key(kv[0])) if sort_dicts else list(obj.items())
        parts = []
        for i, (k, v) in enumerate(items):
            kr = _repr(k, sort_dicts) + ': '
            parts.append((pad if i else '') + kr + _fmt(v, indent, width, level + indent + len(kr), sort_dicts))
        return '{' + (' ' * (indent - 1)) + (',\n').join(parts) + '}'
    if isinstance(obj, (list, tuple)) and obj:
        o, c = ('[', ']') if isinstance(obj, list) else ('(', ')')
        parts = [(pad if i else '') + _fmt(v, indent, width, level + indent, sort_dicts) for i, v in enumerate(obj)]
        tail = ',' if isinstance(obj, tuple) and len(obj) == 1 else ''
        return o + (' ' * (indent - 1)) + (',\n').join(parts) + tail + c
    return r

def _safe_key(k):
    return (str(type(k)), k) if not isinstance(k, (int, float, str)) else (0, k) if isinstance(k, (int, float)) else (1, k)

def _repr(obj, sort_dicts):
    if isinstance(obj, dict) and sort_dicts and type(obj) is dict:
        try:
            items = sorted(obj.items())
        except TypeError:
            items = list(obj.items())
        return '{' + ', '.join(_repr(k, sort_dicts) + ': ' + _repr(v, sort_dicts) for k, v in items) + '}'
    if isinstance(obj, list) and type(obj) is list:
        return '[' + ', '.join(_repr(v, sort_dicts) for v in obj) + ']'
    if isinstance(obj, tuple) and type(obj) is tuple:
        if len(obj) == 1:
            return '(' + _repr(obj[0], sort_dicts) + ',)'
        return '(' + ', '.join(_repr(v, sort_dicts) for v in obj) + ')'
    return repr(obj)

def pprint(object, stream=None, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    print(pformat(object, indent, width, depth, sort_dicts=sort_dicts), file=stream)

def pp(object, *args, sort_dicts=False, **kwargs):
    pprint(object, *args, sort_dicts=sort_dicts, **kwargs)

def isreadable(object):
    return True

def saferepr(object):
    return repr(object)

class PrettyPrinter:
    def __init__(self, indent=1, width=80, depth=None, stream=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
        self._indent, self._width, self._sort = indent, width, sort_dicts
        self._stream = stream

    def pformat(self, object):
        return pformat(object, self._indent, self._width, sort_dicts=self._sort)

    def pprint(self, object):
        print(self.pformat(object), file=self._stream)
`,Ge.decimal=String.raw`
import math as _math

ROUND_DOWN = 'ROUND_DOWN'
ROUND_HALF_UP = 'ROUND_HALF_UP'
ROUND_HALF_EVEN = 'ROUND_HALF_EVEN'
ROUND_CEILING = 'ROUND_CEILING'
ROUND_FLOOR = 'ROUND_FLOOR'
ROUND_UP = 'ROUND_UP'
ROUND_HALF_DOWN = 'ROUND_HALF_DOWN'
ROUND_05UP = 'ROUND_05UP'

class DecimalException(ArithmeticError):
    pass

class InvalidOperation(DecimalException):
    pass

class DivisionByZero(DecimalException, ZeroDivisionError):
    pass

class _ConversionSyntax(InvalidOperation):
    pass

class _DivisionUndefined(InvalidOperation, ZeroDivisionError):
    pass

_ConversionSyntax.__name__ = _ConversionSyntax.__qualname__ = 'ConversionSyntax'
_DivisionUndefined.__name__ = _DivisionUndefined.__qualname__ = 'DivisionUndefined'

class Inexact(DecimalException):
    pass

class Context:
    def __init__(self, prec=28, rounding=ROUND_HALF_EVEN, Emin=-999999, Emax=999999, capitals=1, clamp=0, flags=None, traps=None):
        self.prec = prec
        self.rounding = rounding
        self.Emin = Emin
        self.Emax = Emax
        self.capitals = capitals
        self.clamp = clamp
        self.traps = traps or {}
        self.flags = flags or {}

    def __repr__(self):
        return f'Context(prec={self.prec}, rounding={self.rounding}, Emin={self.Emin}, Emax={self.Emax}, capitals={self.capitals}, clamp={self.clamp}, flags=[], traps=[InvalidOperation, DivisionByZero, Overflow])'

    def copy(self):
        return Context(self.prec, self.rounding, self.Emin, self.Emax, self.capitals, self.clamp)

_context = Context()

def getcontext():
    return _context

def setcontext(context):
    global _context
    _context = context

class localcontext:
    def __init__(self, ctx=None, **kw):
        self.new = (ctx or _context).copy()
        for k, v in kw.items():
            setattr(self.new, k, v)

    def __enter__(self):
        global _context
        self.saved = _context
        _context = self.new
        return self.new

    def __exit__(self, *a):
        global _context
        _context = self.saved

def _round_int(coeff, drop, rounding, sign):
    # coeff // 10**drop rounded by the rule
    if drop <= 0:
        return coeff * 10 ** (-drop)
    p = 10 ** drop
    q, r = divmod(coeff, p)
    if r == 0:
        return q
    half = r * 2
    if rounding == ROUND_HALF_EVEN:
        up = half > p or (half == p and q % 2 == 1)
    elif rounding == ROUND_HALF_UP:
        up = half >= p
    elif rounding == ROUND_HALF_DOWN:
        up = half > p
    elif rounding == ROUND_UP:
        up = True
    elif rounding == ROUND_DOWN:
        up = False
    elif rounding == ROUND_CEILING:
        up = sign == 0
    elif rounding == ROUND_FLOOR:
        up = sign == 1
    else:
        up = q % 10 in (0, 5)
    return q + 1 if up else q

class Decimal:
    __slots__ = ('_sign', '_int', '_exp', '_special')

    def __new__(cls, value='0', context=None):
        self = object.__new__(cls)
        self._special = None
        if isinstance(value, Decimal):
            self._sign, self._int, self._exp, self._special = value._sign, value._int, value._exp, value._special
            return self
        if isinstance(value, bool):
            value = int(value)
        if isinstance(value, int):
            self._sign = 1 if value < 0 else 0
            self._int = abs(value)
            self._exp = 0
            return self
        if isinstance(value, float):
            if value != value:
                self._sign, self._int, self._exp, self._special = 0, 0, 0, 'n'
                return self
            if value in (float('inf'), float('-inf')):
                self._sign, self._int, self._exp, self._special = (1 if value < 0 else 0), 0, 0, 'F'
                return self
            n, d = abs(value).as_integer_ratio()
            k = d.bit_length() - 1
            self._sign = 1 if (value < 0 or (value == 0 and str(value).startswith('-'))) else 0
            self._int = n * 5 ** k
            self._exp = -k
            return self
        if isinstance(value, (tuple, list)):
            sign, digits, exp = value
            self._sign = sign
            self._int = int(''.join(map(str, digits)) or '0')
            self._exp = exp
            return self
        if isinstance(value, str):
            s = value.strip().replace('_', '')
            low = s.lower()
            sign = 0
            if low[:1] in ('+', '-'):
                sign = 1 if low[0] == '-' else 0
                low = low[1:]
            if low in ('inf', 'infinity'):
                self._sign, self._int, self._exp, self._special = sign, 0, 0, 'F'
                return self
            if low in ('nan', 'snan'):
                self._sign, self._int, self._exp, self._special = sign, 0, 0, 'n'
                return self
            mant, _, ex = low.partition('e')
            ip, dot, fp = mant.partition('.')
            digits = ip + fp
            if not digits or not digits.isdigit() or (ex and not ex.lstrip('+-').isdigit()):
                raise InvalidOperation([_ConversionSyntax])
            self._sign = sign
            self._int = int(digits)
            self._exp = (int(ex) if ex else 0) - len(fp)
            return self
        raise TypeError(f'conversion from {type(value).__name__} to Decimal is not supported')

    @classmethod
    def from_float(cls, f):
        return cls(f)

    def _ndigits(self):
        return len(str(self._int)) if self._int else 1

    def __str__(self):
        return self.to_eng(False)

    def to_eng(self, eng):
        if self._special == 'n':
            return 'NaN'
        if self._special == 'F':
            return '-Infinity' if self._sign else 'Infinity'
        sign = '-' if self._sign else ''
        digits = str(self._int)
        exp = self._exp
        leftdigits = exp + len(digits)
        if exp <= 0 and leftdigits > -6:
            dotplace = leftdigits
        elif not eng:
            dotplace = 1
        else:
            dotplace = (leftdigits - 1) % 3 + 1 if self._int else (leftdigits - 1) % 3 + 1
        if dotplace <= 0:
            intpart = '0'
            fracpart = '.' + '0' * (-dotplace) + digits
        elif dotplace >= len(digits):
            intpart = digits + '0' * (dotplace - len(digits))
            fracpart = ''
        else:
            intpart = digits[:dotplace]
            fracpart = '.' + digits[dotplace:]
        if leftdigits == dotplace:
            e = ''
        else:
            e = 'E' + ('%+d' % (leftdigits - dotplace))
        return sign + intpart + fracpart + e

    def to_eng_string(self, context=None):
        return self.to_eng(True)

    def __repr__(self):
        return "Decimal('%s')" % str(self)

    def __format__(self, spec):
        if not spec:
            return str(self)
        t = spec[-1]
        if t in 'fF%':
            import re
            m = re.match(r'(.*?)\.(\d+)', spec)
            if m:
                prec = int(m.group(2))
                v = self * 100 if t == '%' else self
                q = v.quantize(Decimal((0, (1,), -prec)) if prec else Decimal(1))
                s = str(q) if 'E' not in str(q) else format(float(q), '.' + str(prec) + 'f')
                fill = m.group(1)
                return format(s + ('%' if t == '%' else ''), fill.replace('+', '').replace(',', '') if fill else '')
        return format(float(self), spec)

    def __float__(self):
        if self._special == 'n':
            return float('nan')
        if self._special == 'F':
            return float('-inf') if self._sign else float('inf')
        return float(str(self))

    def __int__(self):
        if self._special:
            raise ValueError('Cannot convert infinity or NaN to integer')
        v = self._int * 10 ** self._exp if self._exp >= 0 else self._int // 10 ** (-self._exp)
        return -v if self._sign else v

    __trunc__ = __int__

    def __floor__(self):
        q = self.to_integral_value(ROUND_FLOOR)
        return int(q)

    def __ceil__(self):
        q = self.to_integral_value(ROUND_CEILING)
        return int(q)

    def __bool__(self):
        return bool(self._int) or bool(self._special)

    def _fraction(self):
        from fractions import Fraction
        n = -self._int if self._sign else self._int
        return Fraction(n * 10 ** self._exp) if self._exp >= 0 else Fraction(n, 10 ** (-self._exp))

    def as_integer_ratio(self):
        f = self._fraction()
        return f.numerator, f.denominator

    def as_tuple(self):
        return (self._sign, tuple(int(c) for c in str(self._int)), self._exp)

    def _fix(self, prec=None, rounding=None):
        ctx = _context
        prec = ctx.prec if prec is None else prec
        rounding = ctx.rounding if rounding is None else rounding
        if self._special:
            return self
        nd = self._ndigits()
        if nd <= prec:
            return self
        drop = nd - prec
        c = _round_int(self._int, drop, rounding, self._sign)
        exp = self._exp + drop
        if len(str(c)) > prec:
            c //= 10
            exp += 1
        return Decimal((self._sign, [int(d) for d in str(c)], exp))

    @staticmethod
    def _make(sign, coeff, exp):
        d = object.__new__(Decimal)
        d._special = None
        d._sign = sign
        d._int = coeff
        d._exp = exp
        return d

    def _signed(self):
        return -self._int if self._sign else self._int

    @staticmethod
    def _conv(other):
        if isinstance(other, Decimal):
            return other
        if isinstance(other, int):
            return Decimal(other)
        return None

    def __add__(self, other):
        o = Decimal._conv(other)
        if o is None:
            if isinstance(other, float):
                raise TypeError("unsupported operand type(s) for +: 'decimal.Decimal' and 'float'")
            return NotImplemented
        if self._special or o._special:
            return Decimal(float(self) + float(o))
        e = min(self._exp, o._exp)
        a = self._signed() * 10 ** (self._exp - e)
        b = o._signed() * 10 ** (o._exp - e)
        s = a + b
        sign = 1 if s < 0 else 0
        if s == 0:
            sign = 1 if (self._sign and o._sign) or (_context.rounding == ROUND_FLOOR and (self._sign or o._sign)) else 0
        return Decimal._make(sign, abs(s), e)._fix()

    __radd__ = __add__

    def __neg__(self):
        r = Decimal(self)
        r._sign = 1 - self._sign if (self._int or self._special) else 0
        return r

    def __pos__(self):
        r = Decimal(self)
        if not r._int and not r._special:
            r._sign = 0
        return r._fix()

    def __abs__(self):
        r = Decimal(self)
        r._sign = 0
        return r._fix()

    def __sub__(self, other):
        o = Decimal._conv(other)
        if o is None:
            if isinstance(other, float):
                raise TypeError("unsupported operand type(s) for -: 'decimal.Decimal' and 'float'")
            return NotImplemented
        return self + (-o)

    def __rsub__(self, other):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        return o - self

    def __mul__(self, other):
        o = Decimal._conv(other)
        if o is None:
            if isinstance(other, float):
                raise TypeError("unsupported operand type(s) for *: 'decimal.Decimal' and 'float'")
            return NotImplemented
        if self._special or o._special:
            return Decimal(float(self) * float(o))
        return Decimal._make(self._sign ^ o._sign, self._int * o._int, self._exp + o._exp)._fix()

    __rmul__ = __mul__

    def _check_divisor(self, o, error):
        if not o._int and not o._special:
            if not self._int and not self._special:
                raise InvalidOperation([_DivisionUndefined])
            raise error([error])

    def __truediv__(self, other):
        o = Decimal._conv(other)
        if o is None:
            if isinstance(other, float):
                raise TypeError("unsupported operand type(s) for /: 'decimal.Decimal' and 'float'")
            return NotImplemented
        self._check_divisor(o, DivisionByZero)
        sign = self._sign ^ o._sign
        if not self._int:
            return Decimal._make(sign, 0, self._exp - o._exp)
        prec = _context.prec
        ideal = self._exp - o._exp
        shift = len(str(o._int)) - len(str(self._int)) + prec + 1
        if shift >= 0:
            q, r = divmod(self._int * 10 ** shift, o._int)
        else:
            q, r = divmod(self._int, o._int * 10 ** (-shift))
        exp = ideal - shift
        if r == 0:
            while q % 10 == 0 and exp < ideal:
                q //= 10
                exp += 1
            return Decimal._make(sign, q, exp)._fix()
        q = q * 10 + 1
        exp -= 1
        return Decimal._make(sign, q, exp)._fix()

    def __rtruediv__(self, other):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        return o / self

    def __floordiv__(self, other):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        self._check_divisor(o, DivisionByZero)
        q = abs(self._fraction()) // abs(o._fraction())
        return Decimal(-q if self._sign ^ o._sign else q)

    def __mod__(self, other):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        self._check_divisor(o, InvalidOperation)
        q = self // o
        return self - o * q

    def __divmod__(self, other):
        r = self % other
        return (self // other, r)

    def __pow__(self, other, modulo=None):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        if o._exp >= 0 and not o._special:
            n = int(o)
            if n >= 0:
                return Decimal._make(self._sign if n % 2 else 0, self._int ** n, self._exp * n)._fix()
            return Decimal(1) / (self ** -n)
        return Decimal(str(float(self) ** float(o)))

    def _cmp(self, other):
        if isinstance(other, float):
            other = Decimal(other)
        o = Decimal._conv(other)
        if o is None:
            return None
        if self._special or o._special:
            a, b = float(self), float(o)
            return (a > b) - (a < b)
        a, b = self._fraction(), o._fraction()
        return (a > b) - (a < b)

    def __eq__(self, other):
        c = self._cmp(other)
        return NotImplemented if c is None else c == 0

    def __lt__(self, other):
        c = self._cmp(other)
        return NotImplemented if c is None else c < 0

    def __le__(self, other):
        c = self._cmp(other)
        return NotImplemented if c is None else c <= 0

    def __gt__(self, other):
        c = self._cmp(other)
        return NotImplemented if c is None else c > 0

    def __ge__(self, other):
        c = self._cmp(other)
        return NotImplemented if c is None else c >= 0

    def __hash__(self):
        if self._special:
            return hash(float(self))
        f = self._fraction()
        return hash(f.numerator) if f.denominator == 1 else hash(f)

    def quantize(self, exp, rounding=None, context=None):
        exp = Decimal(exp)
        rounding = rounding or _context.rounding
        drop = exp._exp - self._exp
        c = _round_int(self._int, drop, rounding, self._sign)
        return Decimal._make(self._sign, c, exp._exp)

    def to_integral_value(self, rounding=None, context=None):
        if self._exp >= 0 or self._special:
            return Decimal(self)
        return self.quantize(Decimal(1), rounding)

    to_integral = to_integral_value

    def __round__(self, n=None):
        if n is None:
            return int(self.to_integral_value(ROUND_HALF_EVEN))
        return self.quantize(Decimal((0, (1,), -n)), ROUND_HALF_EVEN)

    def sqrt(self, context=None):
        if self._sign and self._int:
            raise InvalidOperation([InvalidOperation])
        prec = _context.prec
        n = self._int
        e = self._exp
        if e % 2:
            n *= 10
            e -= 1
        shift = max(0, prec + 1 - (len(str(n)) + 1) // 2)
        n *= 10 ** (2 * shift)
        e -= 2 * shift
        r = _math.isqrt(n)
        exact = r * r == n
        exp = e // 2
        if not exact:
            r = r * 10 + 1
            exp -= 1
        d = Decimal._make(0, r, exp)._fix()
        if exact:
            ideal = self._exp // 2
            while d._exp < ideal and d._int % 10 == 0 and d._int:
                d = Decimal._make(0, d._int // 10, d._exp + 1)
        return d

    def normalize(self, context=None):
        d = self._fix()
        if not d._int:
            return Decimal._make(d._sign, 0, 0)
        c, e = d._int, d._exp
        while c % 10 == 0:
            c //= 10
            e += 1
        return Decimal._make(d._sign, c, e)

    def is_nan(self):
        return self._special == 'n'

    def is_infinite(self):
        return self._special == 'F'

    def is_finite(self):
        return not self._special

    def is_zero(self):
        return not self._int and not self._special

    def is_signed(self):
        return bool(self._sign)

    def copy_abs(self):
        return abs(self)

    def copy_negate(self):
        return -self

    def adjusted(self):
        return self._exp + self._ndigits() - 1

    def exp(self, context=None):
        return Decimal(str(_math.exp(float(self))))

    def ln(self, context=None):
        return Decimal(str(_math.log(float(self))))

    def log10(self, context=None):
        return Decimal(str(_math.log10(float(self))))

    def max(self, other, context=None):
        return self if self >= other else Decimal(other)

    def min(self, other, context=None):
        return self if self <= other else Decimal(other)

    def compare(self, other, context=None):
        return Decimal(self._cmp(other))

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

DefaultContext = Context()
BasicContext = Context(prec=9)
ExtendedContext = Context(prec=9)

import numbers as _numbers
_numbers.Number.register(Decimal)
del _numbers
`,Ge.calendar=String.raw`
import datetime as _datetime
from enum import IntEnum as _IntEnum

class IllegalMonthError(ValueError):
    def __init__(self, month):
        self.month = month

    def __str__(self):
        return 'bad month number %r; must be 1-12' % self.month

class IllegalWeekdayError(ValueError):
    def __init__(self, weekday):
        self.weekday = weekday

    def __str__(self):
        return 'bad weekday number %r; must be 0 (Monday) to 6 (Sunday)' % self.weekday

class Month(_IntEnum):
    JANUARY = 1
    FEBRUARY = 2
    MARCH = 3
    APRIL = 4
    MAY = 5
    JUNE = 6
    JULY = 7
    AUGUST = 8
    SEPTEMBER = 9
    OCTOBER = 10
    NOVEMBER = 11
    DECEMBER = 12

    def __repr__(self):
        return 'calendar.' + self._name_

class Day(_IntEnum):
    MONDAY = 0
    TUESDAY = 1
    WEDNESDAY = 2
    THURSDAY = 3
    FRIDAY = 4
    SATURDAY = 5
    SUNDAY = 6

    def __repr__(self):
        return 'calendar.' + self._name_

JANUARY, FEBRUARY, MARCH, APRIL, MAY, JUNE, JULY, AUGUST, SEPTEMBER, OCTOBER, NOVEMBER, DECEMBER = Month
MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY = Day

day_name = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
day_abbr = [d[:3] for d in day_name]
month_name = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
month_abbr = [m[:3] for m in month_name]
mdays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def _validate_month(month):
    if not 1 <= month <= 12:
        raise IllegalMonthError(month)

def isleap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def leapdays(y1, y2):
    y1 -= 1
    y2 -= 1
    return (y2 // 4 - y1 // 4) - (y2 // 100 - y1 // 100) + (y2 // 400 - y1 // 400)

def weekday(year, month, day):
    _validate_month(month)
    if month < 3:
        month += 12
        year -= 1
    k = year % 100
    j = year // 100
    h = (day + 13 * (month + 1) // 5 + k + k // 4 + j // 4 + 5 * j) % 7
    return Day((h + 5) % 7)

def _monthlen(year, month):
    return mdays[month] + (month == 2 and isleap(year))

def _prevmonth(year, month):
    return (year - 1, 12) if month == 1 else (year, month - 1)

def _nextmonth(year, month):
    return (year + 1, 1) if month == 12 else (year, month + 1)

def monthrange(year, month):
    _validate_month(month)
    return weekday(year, month, 1), _monthlen(year, month)

class Calendar:
    def __init__(self, firstweekday=0):
        self.firstweekday = firstweekday

    def getfirstweekday(self):
        return self._firstweekday % 7

    def setfirstweekday(self, firstweekday):
        self._firstweekday = firstweekday

    firstweekday = property(getfirstweekday, setfirstweekday)

    def iterweekdays(self):
        for i in range(self.firstweekday, self.firstweekday + 7):
            yield i % 7

    def itermonthdays(self, year, month):
        day1, ndays = monthrange(year, month)
        days_before = (day1 - self.firstweekday) % 7
        yield from [0] * days_before
        yield from range(1, ndays + 1)
        yield from [0] * ((self.firstweekday - day1 - ndays) % 7)

    def itermonthdays2(self, year, month):
        for i, d in enumerate(self.itermonthdays(year, month), self.firstweekday):
            yield d, i % 7

    def itermonthdays3(self, year, month):
        day1, ndays = monthrange(year, month)
        days_before = (day1 - self.firstweekday) % 7
        days_after = (self.firstweekday - day1 - ndays) % 7
        y, m = _prevmonth(year, month)
        end = _monthlen(y, m) + 1
        for d in range(end - days_before, end):
            yield y, m, d
        for d in range(1, ndays + 1):
            yield year, month, d
        y, m = _nextmonth(year, month)
        for d in range(1, days_after + 1):
            yield y, m, d

    def itermonthdays4(self, year, month):
        for i, (y, m, d) in enumerate(self.itermonthdays3(year, month)):
            yield y, m, d, (self.firstweekday + i) % 7

    def itermonthdates(self, year, month):
        for y, m, d in self.itermonthdays3(year, month):
            yield _datetime.date(y, m, d)

    def monthdatescalendar(self, year, month):
        dates = list(self.itermonthdates(year, month))
        return [dates[i:i + 7] for i in range(0, len(dates), 7)]

    def monthdays2calendar(self, year, month):
        days = list(self.itermonthdays2(year, month))
        return [days[i:i + 7] for i in range(0, len(days), 7)]

    def monthdayscalendar(self, year, month):
        days = list(self.itermonthdays(year, month))
        return [days[i:i + 7] for i in range(0, len(days), 7)]

    def yeardatescalendar(self, year, width=3):
        months = [self.monthdatescalendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

    def yeardays2calendar(self, year, width=3):
        months = [self.monthdays2calendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

    def yeardayscalendar(self, year, width=3):
        months = [self.monthdayscalendar(year, m) for m in range(1, 13)]
        return [months[i:i + width] for i in range(0, len(months), width)]

class TextCalendar(Calendar):
    def prweek(self, theweek, width):
        print(self.formatweek(theweek, width), end='')

    def formatday(self, day, weekday, width):
        s = '' if day == 0 else '%2i' % day
        return s.center(width)

    def formatweek(self, theweek, width):
        return ' '.join(self.formatday(d, wd, width) for (d, wd) in theweek)

    def formatweekday(self, day, width):
        names = day_name if width >= 9 else day_abbr
        return names[day][:width].center(width)

    def formatweekheader(self, width):
        return ' '.join(self.formatweekday(i, width) for i in self.iterweekdays())

    def formatmonthname(self, theyear, themonth, width, withyear=True):
        _validate_month(themonth)
        s = month_name[themonth]
        if withyear:
            s = '%s %r' % (s, theyear)
        return s.center(width)

    def prmonth(self, theyear, themonth, w=0, l=0):
        print(self.formatmonth(theyear, themonth, w, l), end='')

    def formatmonth(self, theyear, themonth, w=0, l=0):
        w = max(2, w)
        l = max(1, l)
        s = self.formatmonthname(theyear, themonth, 7 * (w + 1) - 1)
        s = s.rstrip()
        s += '\n' * l
        s += self.formatweekheader(w).rstrip()
        s += '\n' * l
        for week in self.monthdays2calendar(theyear, themonth):
            s += self.formatweek(week, w).rstrip()
            s += '\n' * l
        return s

    def formatyear(self, theyear, w=2, l=1, c=6, m=3):
        w = max(2, w)
        l = max(1, l)
        c = max(2, c)
        colwidth = (w + 1) * 7 - 1
        v = []
        a = v.append
        a(repr(theyear).center(colwidth * m + c * (m - 1)).rstrip())
        a('\n' * l)
        header = self.formatweekheader(w)
        for (i, row) in enumerate(self.yeardays2calendar(theyear, m)):
            months = range(m * i + 1, min(m * (i + 1) + 1, 13))
            a('\n' * l)
            names = (self.formatmonthname(theyear, k, colwidth, False) for k in months)
            a(formatstring(names, colwidth, c).rstrip())
            a('\n' * l)
            headers = (header for k in months)
            a(formatstring(headers, colwidth, c).rstrip())
            a('\n' * l)
            height = max(len(cal) for cal in row)
            for j in range(height):
                weeks = []
                for cal in row:
                    if j >= len(cal):
                        weeks.append('')
                    else:
                        weeks.append(self.formatweek(cal[j], w))
                a(formatstring(weeks, colwidth, c).rstrip())
                a('\n' * l)
        return ''.join(v)

    def pryear(self, theyear, w=0, l=0, c=6, m=3):
        print(self.formatyear(theyear, w, l, c, m), end='')

c = TextCalendar()
firstweekday = c.getfirstweekday

def setfirstweekday(firstweekday):
    if not MONDAY <= firstweekday <= SUNDAY:
        raise IllegalWeekdayError(firstweekday)
    c.firstweekday = firstweekday

monthcalendar = c.monthdayscalendar
prweek = c.prweek
week = c.formatweek
weekheader = c.formatweekheader
prmonth = c.prmonth
month = c.formatmonth
calendar = c.formatyear
prcal = c.pryear

_colwidth = 7 * 3 - 1
_spacing = 6

def format(cols, colwidth=_colwidth, spacing=_spacing):
    print(formatstring(cols, colwidth, spacing))

def formatstring(cols, colwidth=_colwidth, spacing=_spacing):
    spacing *= ' '
    return spacing.join(c.center(colwidth) for c in cols)

EPOCH = 1970

def timegm(tuple):
    year, month, day, hour, minute, second = tuple[:6]
    days = _datetime.date(year, month, 1).toordinal() - _datetime.date(EPOCH, 1, 1).toordinal() + day - 1
    return ((days * 24 + hour) * 60 + minute) * 60 + second
`,Ge.datetime=String.raw`
import time as _time
import math as _math

MINYEAR = 1
MAXYEAR = 9999
_DAYS_IN_MONTH = [-1, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
_DAYS_BEFORE_MONTH = [-1]
_dbm = 0
for _dim in _DAYS_IN_MONTH[1:]:
    _DAYS_BEFORE_MONTH.append(_dbm)
    _dbm += _dim
del _dbm, _dim
_MONTHNAMES = [None, 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
_FULLMONTHS = [None, 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
_DAYNAMES = [None, 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
_FULLDAYS = [None, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
_MAXORDINAL = 3652059

def _is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def _days_before_year(year):
    y = year - 1
    return y * 365 + y // 4 - y // 100 + y // 400

def _days_in_month(year, month):
    if month == 2 and _is_leap(year):
        return 29
    return _DAYS_IN_MONTH[month]

def _days_before_month(year, month):
    return _DAYS_BEFORE_MONTH[month] + (month > 2 and _is_leap(year))

def _ymd2ord(year, month, day):
    return _days_before_year(year) + _days_before_month(year, month) + day

_DI400Y = _days_before_year(401)
_DI100Y = _days_before_year(101)
_DI4Y = _days_before_year(5)

def _ord2ymd(n):
    n -= 1
    n400, n = divmod(n, _DI400Y)
    year = n400 * 400 + 1
    n100, n = divmod(n, _DI100Y)
    n4, n = divmod(n, _DI4Y)
    n1, n = divmod(n, 365)
    year += n100 * 100 + n4 * 4 + n1
    if n1 == 4 or n100 == 4:
        return year - 1, 12, 31
    leapyear = n1 == 3 and (n4 != 24 or n100 == 3)
    month = (n + 50) >> 5
    preceding = _DAYS_BEFORE_MONTH[month] + (month > 2 and leapyear)
    if preceding > n:
        month -= 1
        preceding -= _DAYS_IN_MONTH[month] + (month == 2 and leapyear)
    n -= preceding
    return year, month, n + 1

def _check_int(value):
    if isinstance(value, float):
        raise TypeError("'float' object cannot be interpreted as an integer")
    if not isinstance(value, int):
        raise TypeError(f"'{type(value).__name__}' object cannot be interpreted as an integer")
    return value

def _check_date_fields(year, month, day):
    year = _check_int(year)
    month = _check_int(month)
    day = _check_int(day)
    if not MINYEAR <= year <= MAXYEAR:
        raise ValueError(f'year must be in {MINYEAR}..{MAXYEAR}, not {year}')
    if not 1 <= month <= 12:
        raise ValueError(f'month must be in 1..12, not {month}')
    dim = _days_in_month(year, month)
    if not 1 <= day <= dim:
        raise ValueError(f'day {day} must be in range 1..{dim} for month {month} in year {year}')
    return year, month, day

def _check_time_fields(hour, minute, second, microsecond):
    for name, v, hi in (('hour', hour, 23), ('minute', minute, 59), ('second', second, 59), ('microsecond', microsecond, 999999)):
        _check_int(v)
        if not 0 <= v <= hi:
            raise ValueError(f'{name} must be in 0..{hi}, not {v}')

def _strftime(fmt, y, mo, d, h, mi, s, us, wd, yd, tz=None):
    out = []
    i = 0
    n = len(fmt)
    while i < n:
        c = fmt[i]
        if c != '%' or i + 1 >= n:
            out.append(c)
            i += 1
            continue
        k = fmt[i + 1]
        i += 2
        if k == 'Y': out.append(f'{y:04d}')
        elif k == 'y': out.append(f'{y % 100:02d}')
        elif k == 'm': out.append(f'{mo:02d}')
        elif k == 'd': out.append(f'{d:02d}')
        elif k == 'e': out.append(f'{d:2d}')
        elif k == 'H': out.append(f'{h:02d}')
        elif k == 'I': out.append(f'{(h % 12) or 12:02d}')
        elif k == 'M': out.append(f'{mi:02d}')
        elif k == 'S': out.append(f'{s:02d}')
        elif k == 'f': out.append(f'{us:06d}')
        elif k == 'p': out.append('AM' if h < 12 else 'PM')
        elif k == 'a': out.append(_DAYNAMES[wd + 1])
        elif k == 'A': out.append(_FULLDAYS[wd + 1])
        elif k == 'w': out.append(str((wd + 1) % 7))
        elif k == 'u': out.append(str(wd + 1))
        elif k == 'b' or k == 'h': out.append(_MONTHNAMES[mo])
        elif k == 'B': out.append(_FULLMONTHS[mo])
        elif k == 'j': out.append(f'{yd:03d}')
        elif k == 'U': out.append(f'{(yd + 6 - (wd + 1) % 7) // 7:02d}')
        elif k == 'W': out.append(f'{(yd + 6 - wd) // 7:02d}')
        elif k == 'c': out.append(f'{_DAYNAMES[wd + 1]} {_MONTHNAMES[mo]} {d:2d} {h:02d}:{mi:02d}:{s:02d} {y:04d}')
        elif k == 'x' or k == 'D': out.append(f'{mo:02d}/{d:02d}/{y % 100:02d}')
        elif k == 'X' or k == 'T': out.append(f'{h:02d}:{mi:02d}:{s:02d}')
        elif k == 'F': out.append(f'{y:04d}-{mo:02d}-{d:02d}')
        elif k == 'R': out.append(f'{h:02d}:{mi:02d}')
        elif k == 'n': out.append('\n')
        elif k == 't': out.append('\t')
        elif k == 'z': out.append('' if tz is None else tz._fmt(''))
        elif k == 'Z': out.append('' if tz is None else tz.tzname(None))
        elif k == '%': out.append('%')
        else: out.append('%' + k)
    return ''.join(out)


class timedelta:
    __slots__ = ('_days', '_seconds', '_microseconds')

    def __new__(cls, days=0, seconds=0, microseconds=0, milliseconds=0, minutes=0, hours=0, weeks=0):
        parts = (days, seconds, microseconds, milliseconds, minutes, hours, weeks)
        for v in parts:
            if not isinstance(v, (int, float)):
                raise TypeError(f'unsupported type for timedelta days component: {type(v).__name__}')
        if all(isinstance(v, int) for v in parts):
            us = (((weeks * 7 + days) * 24 + hours) * 60 + minutes) * 60 + seconds
            us = us * 1000000 + milliseconds * 1000 + microseconds
        else:
            from fractions import Fraction
            total = (Fraction(weeks) * 7 + Fraction(days)) * 86400 + Fraction(hours) * 3600 + Fraction(minutes) * 60 + Fraction(seconds)
            us = round(total * 1000000 + Fraction(milliseconds) * 1000 + Fraction(microseconds))
        d, rem = divmod(us, 86400 * 1000000)
        s, u = divmod(rem, 1000000)
        if abs(d) > 999999999:
            raise OverflowError(f'days={d}; must have magnitude <= 999999999')
        self = object.__new__(cls)
        self._days = d
        self._seconds = s
        self._microseconds = u
        return self

    @property
    def days(self):
        return self._days

    @property
    def seconds(self):
        return self._seconds

    @property
    def microseconds(self):
        return self._microseconds

    def _to_us(self):
        return (self._days * 86400 + self._seconds) * 1000000 + self._microseconds

    def total_seconds(self):
        return self._to_us() / 10 ** 6

    def __repr__(self):
        args = []
        if self._days:
            args.append(f'days={self._days}')
        if self._seconds:
            args.append(f'seconds={self._seconds}')
        if self._microseconds:
            args.append(f'microseconds={self._microseconds}')
        if not args:
            args.append('0')
        return f"datetime.timedelta({', '.join(args)})"

    def __str__(self):
        mm, ss = divmod(self._seconds, 60)
        hh, mm = divmod(mm, 60)
        s = f'{hh}:{mm:02d}:{ss:02d}'
        if self._days:
            s = f"{self._days} day{'s' if abs(self._days) != 1 else ''}, " + s
        if self._microseconds:
            s = s + f'.{self._microseconds:06d}'
        return s

    def __add__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() + other._to_us())
        return NotImplemented

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() - other._to_us())
        return NotImplemented

    def __rsub__(self, other):
        if isinstance(other, timedelta):
            return -self + other
        return NotImplemented

    def __neg__(self):
        return timedelta(microseconds=-self._to_us())

    def __pos__(self):
        return self

    def __abs__(self):
        return -self if self._days < 0 else self

    def __mul__(self, other):
        if isinstance(other, int):
            return timedelta(microseconds=self._to_us() * other)
        if isinstance(other, float):
            from fractions import Fraction
            return timedelta(microseconds=round(Fraction(self._to_us()) * Fraction(other)))
        return NotImplemented

    __rmul__ = __mul__

    def __floordiv__(self, other):
        if isinstance(other, timedelta):
            return self._to_us() // other._to_us()
        if isinstance(other, int):
            return timedelta(microseconds=self._to_us() // other)
        return NotImplemented

    def __truediv__(self, other):
        if isinstance(other, timedelta):
            return self._to_us() / other._to_us()
        if isinstance(other, (int, float)):
            from fractions import Fraction
            return timedelta(microseconds=round(Fraction(self._to_us()) / Fraction(other)))
        return NotImplemented

    def __mod__(self, other):
        if isinstance(other, timedelta):
            return timedelta(microseconds=self._to_us() % other._to_us())
        return NotImplemented

    def __divmod__(self, other):
        if isinstance(other, timedelta):
            q, r = divmod(self._to_us(), other._to_us())
            return q, timedelta(microseconds=r)
        return NotImplemented

    def __eq__(self, other):
        return self._to_us() == other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __lt__(self, other):
        return self._to_us() < other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __le__(self, other):
        return self._to_us() <= other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __gt__(self, other):
        return self._to_us() > other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __ge__(self, other):
        return self._to_us() >= other._to_us() if isinstance(other, timedelta) else NotImplemented

    def __hash__(self):
        return hash((self._days, self._seconds, self._microseconds))

    def __bool__(self):
        return self._days != 0 or self._seconds != 0 or self._microseconds != 0

timedelta.min = timedelta(-999999999)
timedelta.max = timedelta(days=999999999, hours=23, minutes=59, seconds=59, microseconds=999999)
timedelta.resolution = timedelta(microseconds=1)


class tzinfo:
    def tzname(self, dt):
        raise NotImplementedError('tzinfo subclass must override tzname()')

    def utcoffset(self, dt):
        raise NotImplementedError('tzinfo subclass must override utcoffset()')

    def dst(self, dt):
        return None


class timezone(tzinfo):
    def __init__(self, offset, name=None):
        if not isinstance(offset, timedelta):
            raise TypeError('offset must be a timedelta')
        self._offset = offset
        self._name = name

    def utcoffset(self, dt):
        return self._offset

    def tzname(self, dt):
        if self._name is not None:
            return self._name
        if not self._offset:
            return 'UTC'
        return 'UTC' + self._fmt(':')

    def _fmt(self, sep):
        us = self._offset._to_us()
        sign = '-' if us < 0 else '+'
        us = abs(us)
        hh, rem = divmod(us, 3600 * 1000000)
        mm, rem = divmod(rem, 60 * 1000000)
        ss, rem = divmod(rem, 1000000)
        s = f'{sign}{hh:02d}{sep}{mm:02d}'
        if ss or rem:
            s += f'{sep}{ss:02d}'
        if rem:
            s += f'.{rem:06d}'
        return s

    def __repr__(self):
        if self._offset == timedelta(0) and self._name is None:
            return 'datetime.timezone.utc'
        if self._name is None:
            return f'datetime.timezone({self._offset!r})'
        return f'datetime.timezone({self._offset!r}, {self._name!r})'

    def __str__(self):
        return self.tzname(None)

    def __eq__(self, other):
        return isinstance(other, timezone) and self._offset == other._offset

    def __hash__(self):
        return hash(self._offset)

timezone.utc = timezone(timedelta(0))
UTC = timezone.utc


def _isoweek1monday(year):
    firstday = _ymd2ord(year, 1, 1)
    firstweekday = (firstday + 6) % 7
    week1monday = firstday - firstweekday
    if firstweekday > 3:
        week1monday += 7
    return week1monday


class IsoCalendarDate(tuple):
    def __new__(cls, year, week, weekday):
        return super().__new__(cls, (year, week, weekday))

    @property
    def year(self):
        return self[0]

    @property
    def week(self):
        return self[1]

    @property
    def weekday(self):
        return self[2]

    def __repr__(self):
        return f'IsoCalendarDate(year={self[0]}, week={self[1]}, weekday={self[2]})'


class date:
    __slots__ = ('_year', '_month', '_day')

    def __new__(cls, year, month=None, day=None):
        year, month, day = _check_date_fields(year, month, day)
        self = object.__new__(cls)
        self._year = year
        self._month = month
        self._day = day
        return self

    @classmethod
    def fromtimestamp(cls, t):
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.localtime(t)
        return cls(y, m, d)

    @classmethod
    def today(cls):
        return cls.fromtimestamp(_time.time())

    @classmethod
    def fromordinal(cls, n):
        y, m, d = _ord2ymd(n)
        return cls(y, m, d)

    @classmethod
    def fromisoformat(cls, date_string):
        if not isinstance(date_string, str):
            raise TypeError('fromisoformat: argument must be str')
        s = date_string
        try:
            if len(s) == 10 and s[4] == '-' and s[7] == '-':
                return cls(int(s[0:4]), int(s[5:7]), int(s[8:10]))
            if len(s) == 8 and s.isdigit():
                return cls(int(s[0:4]), int(s[4:6]), int(s[6:8]))
        except ValueError:
            pass
        raise ValueError(f'Invalid isoformat string: {date_string!r}')

    @classmethod
    def fromisocalendar(cls, year, week, day):
        return cls.fromordinal(_isoweek1monday(year) + (week - 1) * 7 + day - 1)

    @property
    def year(self):
        return self._year

    @property
    def month(self):
        return self._month

    @property
    def day(self):
        return self._day

    def __repr__(self):
        return f'datetime.{self.__class__.__qualname__}({self._year}, {self._month}, {self._day})'

    def isoformat(self):
        return f'{self._year:04d}-{self._month:02d}-{self._day:02d}'

    def __str__(self):
        return self.isoformat()

    def ctime(self):
        return f'{_DAYNAMES[self.isoweekday()]} {_MONTHNAMES[self._month]} {self._day:2d} 00:00:00 {self._year:04d}'

    def _yday(self):
        return self.toordinal() - _ymd2ord(self._year, 1, 1) + 1

    def strftime(self, format):
        return _strftime(format, self._year, self._month, self._day, 0, 0, 0, 0, self.weekday(), self._yday())

    def __format__(self, fmt):
        if not isinstance(fmt, str):
            raise TypeError(f'must be str, not {type(fmt).__name__}')
        return self.strftime(fmt) if fmt else str(self)

    def timetuple(self):
        return (self._year, self._month, self._day, 0, 0, 0, self.weekday(), self._yday(), -1)

    def toordinal(self):
        return _ymd2ord(self._year, self._month, self._day)

    def replace(self, year=None, month=None, day=None):
        return type(self)(self._year if year is None else year, self._month if month is None else month, self._day if day is None else day)

    def weekday(self):
        return (self.toordinal() + 6) % 7

    def isoweekday(self):
        return self.toordinal() % 7 or 7

    def isocalendar(self):
        year = self._year
        week1monday = _isoweek1monday(year)
        today = self.toordinal()
        week, day = divmod(today - week1monday, 7)
        if week < 0:
            year -= 1
            week1monday = _isoweek1monday(year)
            week, day = divmod(today - week1monday, 7)
        elif week >= 52 and today >= _isoweek1monday(year + 1):
            year += 1
            week = 0
        return IsoCalendarDate(year, week + 1, day + 1)

    def _key(self):
        return (self._year, self._month, self._day)

    def __eq__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime) and not isinstance(self, datetime):
            return self._key() == other._key()
        return NotImplemented

    def __lt__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() < other._key()
        return NotImplemented

    def __le__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() <= other._key()
        return NotImplemented

    def __gt__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() > other._key()
        return NotImplemented

    def __ge__(self, other):
        if isinstance(other, date) and not isinstance(other, datetime):
            return self._key() >= other._key()
        return NotImplemented

    def __hash__(self):
        return hash(self._key())

    def __add__(self, other):
        if isinstance(other, timedelta):
            o = self.toordinal() + other.days
            if 0 < o <= _MAXORDINAL:
                return type(self).fromordinal(o)
            raise OverflowError('date value out of range')
        return NotImplemented

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return self + timedelta(-other.days)
        if isinstance(other, date) and not isinstance(other, datetime):
            return timedelta(self.toordinal() - other.toordinal())
        return NotImplemented

date.min = date(1, 1, 1)
date.max = date(9999, 12, 31)
date.resolution = timedelta(days=1)


class time:
    __slots__ = ('_hour', '_minute', '_second', '_microsecond', '_tzinfo')

    def __new__(cls, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0):
        _check_time_fields(hour, minute, second, microsecond)
        self = object.__new__(cls)
        self._hour = hour
        self._minute = minute
        self._second = second
        self._microsecond = microsecond
        self._tzinfo = tzinfo
        return self

    hour = property(lambda self: self._hour)
    minute = property(lambda self: self._minute)
    second = property(lambda self: self._second)
    microsecond = property(lambda self: self._microsecond)
    tzinfo = property(lambda self: self._tzinfo)

    @classmethod
    def fromisoformat(cls, s):
        try:
            parts = s.split(':')
            h = int(parts[0])
            m = int(parts[1]) if len(parts) > 1 else 0
            sec = parts[2] if len(parts) > 2 else '0'
            us = 0
            if '.' in sec:
                sec, frac = sec.split('.')
                us = int((frac + '000000')[:6])
            return cls(h, m, int(sec), us)
        except (ValueError, IndexError):
            raise ValueError(f'Invalid isoformat string: {s!r}') from None

    def isoformat(self, timespec='auto'):
        s = f'{self._hour:02d}:{self._minute:02d}'
        if timespec == 'hours':
            s = f'{self._hour:02d}'
        elif timespec != 'minutes':
            s += f':{self._second:02d}'
            if (timespec == 'auto' and self._microsecond) or timespec == 'microseconds':
                s += f'.{self._microsecond:06d}'
            elif timespec == 'milliseconds':
                s += f'.{self._microsecond // 1000:03d}'
        if self._tzinfo is not None:
            s += self._tzinfo._fmt(':')
        return s

    def __str__(self):
        return self.isoformat()

    def strftime(self, format):
        return _strftime(format, 1900, 1, 1, self._hour, self._minute, self._second, self._microsecond, 0, 1, self._tzinfo)

    def __format__(self, fmt):
        return self.strftime(fmt) if fmt else str(self)

    def __repr__(self):
        if self._microsecond:
            s = f'{self._hour}, {self._minute}, {self._second}, {self._microsecond}'
        elif self._second:
            s = f'{self._hour}, {self._minute}, {self._second}'
        else:
            s = f'{self._hour}, {self._minute}'
        if self._tzinfo is not None:
            s += f', tzinfo={self._tzinfo!r}'
        return f'datetime.{self.__class__.__qualname__}({s})'

    def _key(self):
        return (self._hour, self._minute, self._second, self._microsecond)

    def __eq__(self, other):
        return self._key() == other._key() if isinstance(other, time) else NotImplemented

    def __lt__(self, other):
        return self._key() < other._key() if isinstance(other, time) else NotImplemented

    def __le__(self, other):
        return self._key() <= other._key() if isinstance(other, time) else NotImplemented

    def __gt__(self, other):
        return self._key() > other._key() if isinstance(other, time) else NotImplemented

    def __ge__(self, other):
        return self._key() >= other._key() if isinstance(other, time) else NotImplemented

    def __hash__(self):
        return hash(self._key())

    def replace(self, hour=None, minute=None, second=None, microsecond=None, tzinfo=True):
        return type(self)(self._hour if hour is None else hour, self._minute if minute is None else minute,
                          self._second if second is None else second, self._microsecond if microsecond is None else microsecond,
                          self._tzinfo if tzinfo is True else tzinfo)

time.min = time(0, 0, 0)
time.max = time(23, 59, 59, 999999)
time.resolution = timedelta(microseconds=1)


class datetime(date):
    __slots__ = ('_hour', '_minute', '_second', '_microsecond', '_tzinfo')

    def __new__(cls, year, month=None, day=None, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0):
        self = date.__new__(cls, year, month, day)
        _check_time_fields(hour, minute, second, microsecond)
        self._hour = hour
        self._minute = minute
        self._second = second
        self._microsecond = microsecond
        self._tzinfo = tzinfo
        return self

    hour = property(lambda self: self._hour)
    minute = property(lambda self: self._minute)
    second = property(lambda self: self._second)
    microsecond = property(lambda self: self._microsecond)
    tzinfo = property(lambda self: self._tzinfo)

    @classmethod
    def fromtimestamp(cls, t, tz=None):
        frac, whole = _math.modf(t)
        us = round(frac * 1e6)
        if tz is None:
            y, m, d, hh, mm, ss, weekday, jday, dst = _time.localtime(whole)
            return cls(y, m, d, hh, mm, ss, us)
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.gmtime(whole)
        return cls(y, m, d, hh, mm, ss, us, tz) + tz.utcoffset(None)

    @classmethod
    def utcfromtimestamp(cls, t):
        frac, whole = _math.modf(t)
        y, m, d, hh, mm, ss, weekday, jday, dst = _time.gmtime(whole)
        return cls(y, m, d, hh, mm, ss, round(frac * 1e6))

    @classmethod
    def now(cls, tz=None):
        return cls.fromtimestamp(_time.time(), tz)

    @classmethod
    def today(cls):
        return cls.fromtimestamp(_time.time())

    @classmethod
    def utcnow(cls):
        return cls.utcfromtimestamp(_time.time())

    @classmethod
    def combine(cls, date, time, tzinfo=True):
        if tzinfo is True:
            tzinfo = time.tzinfo
        return cls(date.year, date.month, date.day, time.hour, time.minute, time.second, time.microsecond, tzinfo)

    @classmethod
    def fromisoformat(cls, s):
        if not isinstance(s, str):
            raise TypeError('fromisoformat: argument must be str')
        try:
            d = date.fromisoformat(s[:10])
            rest = s[11:]
            tz = None
            if rest.endswith('Z'):
                tz = timezone.utc
                rest = rest[:-1]
            for sign in '+-':
                k = rest.find(sign)
                if k > 0:
                    off = rest[k + 1:].replace(':', '')
                    delta = timedelta(hours=int(off[:2]), minutes=int(off[2:4] or 0))
                    tz = timezone(delta if sign == '+' else -delta)
                    rest = rest[:k]
            t = time.fromisoformat(rest) if rest else time()
            return cls.combine(d, t, tz)
        except (ValueError, IndexError):
            raise ValueError(f'Invalid isoformat string: {s!r}') from None

    @classmethod
    def strptime(cls, date_string, format):
        vals = {'Y': 1900, 'm': 1, 'd': 1, 'H': 0, 'M': 0, 'S': 0, 'f': 0}
        pm = None
        i = 0
        j = 0
        s = date_string
        bad = ValueError(f'time data {date_string!r} does not match format {format!r}')
        while i < len(format):
            c = format[i]
            if c == '%' and i + 1 < len(format):
                k = format[i + 1]
                i += 2
                if k in 'YmdHMSyfIj':
                    width = {'Y': 4, 'f': 6, 'j': 3}.get(k, 2)
                    start = j
                    while j < len(s) and j - start < width and s[j].isdigit():
                        j += 1
                    if j == start:
                        raise bad
                    num = int(s[start:j])
                    if k == 'y':
                        vals['Y'] = num + (2000 if num < 69 else 1900)
                    elif k == 'I':
                        vals['H'] = num
                    elif k == 'f':
                        vals['f'] = int((s[start:j] + '000000')[:6])
                    else:
                        vals[k] = num
                elif k in 'bBaA':
                    names = {'b': _MONTHNAMES, 'B': _FULLMONTHS, 'a': _DAYNAMES, 'A': _FULLDAYS}[k]
                    for idx, nm in enumerate(names):
                        if nm and s[j:j + len(nm)].lower() == nm.lower():
                            if k in 'bB':
                                vals['m'] = idx
                            j += len(nm)
                            break
                    else:
                        raise bad
                elif k == 'p':
                    pm = s[j:j + 2].upper() == 'PM'
                    j += 2
                elif k == '%':
                    if s[j:j + 1] != '%':
                        raise bad
                    j += 1
                else:
                    raise bad
            else:
                if j >= len(s) or s[j] != c:
                    raise bad
                i += 1
                j += 1
        if j != len(s):
            raise ValueError(f'unconverted data remains: {s[j:]}')
        if pm is not None:
            vals['H'] = vals['H'] % 12 + (12 if pm else 0)
        return cls(vals['Y'], vals['m'], vals['d'], vals['H'], vals['M'], vals['S'], vals['f'])

    def date(self):
        return date(self._year, self._month, self._day)

    def time(self):
        return time(self._hour, self._minute, self._second, self._microsecond)

    def timetz(self):
        return time(self._hour, self._minute, self._second, self._microsecond, self._tzinfo)

    def utcoffset(self):
        return None if self._tzinfo is None else self._tzinfo.utcoffset(self)

    def tzname(self):
        return None if self._tzinfo is None else self._tzinfo.tzname(self)

    def timestamp(self):
        if self._tzinfo is None:
            return (self - datetime(1970, 1, 1)).total_seconds()
        return (self - _EPOCH).total_seconds()

    def astimezone(self, tz=None):
        if tz is None:
            return self
        base = self if self._tzinfo is None else (self - self.utcoffset()).replace(tzinfo=None)
        return (base + tz.utcoffset(None)).replace(tzinfo=tz)

    def replace(self, year=None, month=None, day=None, hour=None, minute=None, second=None, microsecond=None, tzinfo=True, *, fold=None):
        return type(self)(self._year if year is None else year, self._month if month is None else month,
                          self._day if day is None else day, self._hour if hour is None else hour,
                          self._minute if minute is None else minute, self._second if second is None else second,
                          self._microsecond if microsecond is None else microsecond, self._tzinfo if tzinfo is True else tzinfo)

    def isoformat(self, sep='T', timespec='auto'):
        return f'{self._year:04d}-{self._month:02d}-{self._day:02d}{sep}' + time(self._hour, self._minute, self._second, self._microsecond, self._tzinfo).isoformat(timespec)

    def __str__(self):
        return self.isoformat(sep=' ')

    def ctime(self):
        return f'{_DAYNAMES[self.isoweekday()]} {_MONTHNAMES[self._month]} {self._day:2d} {self._hour:02d}:{self._minute:02d}:{self._second:02d} {self._year:04d}'

    def strftime(self, format):
        return _strftime(format, self._year, self._month, self._day, self._hour, self._minute, self._second, self._microsecond,
                         self.weekday(), self._yday(), self._tzinfo)

    def timetuple(self):
        return (self._year, self._month, self._day, self._hour, self._minute, self._second, self.weekday(), self._yday(), -1)

    def __repr__(self):
        L = [self._year, self._month, self._day, self._hour, self._minute, self._second, self._microsecond]
        if L[-1] == 0:
            del L[-1]
        if L[-1] == 0:
            del L[-1]
        s = ', '.join(map(str, L))
        if self._tzinfo is not None:
            s += f', tzinfo={self._tzinfo!r}'
        return f'datetime.{self.__class__.__qualname__}({s})'

    def _us(self):
        us = ((self.toordinal() * 24 + self._hour) * 60 + self._minute) * 60 + self._second
        us = us * 1000000 + self._microsecond
        if self._tzinfo is not None:
            us -= self._tzinfo.utcoffset(self)._to_us()
        return us

    def _pair(self, other):
        if (self._tzinfo is None) != (other._tzinfo is None):
            raise TypeError("can't compare offset-naive and offset-aware datetimes")
        return self._us(), other._us()

    def __eq__(self, other):
        if isinstance(other, datetime):
            if (self._tzinfo is None) != (other._tzinfo is None):
                return False
            a, b = self._pair(other)
            return a == b
        if isinstance(other, date):
            return False
        return NotImplemented

    def __lt__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a < b
        if isinstance(other, date):
            raise TypeError("can't compare datetime.datetime to datetime.date")
        return NotImplemented

    def __le__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a <= b
        return NotImplemented

    def __gt__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a > b
        return NotImplemented

    def __ge__(self, other):
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return a >= b
        return NotImplemented

    def __hash__(self):
        return hash(self._us())

    def __add__(self, other):
        if not isinstance(other, timedelta):
            return NotImplemented
        us = ((self.toordinal() * 24 + self._hour) * 60 + self._minute) * 60 + self._second
        us = us * 1000000 + self._microsecond + other._to_us()
        days, rem = divmod(us, 86400 * 1000000)
        if not 0 < days <= _MAXORDINAL:
            raise OverflowError('date value out of range')
        y, m, d = _ord2ymd(days)
        secs, usec = divmod(rem, 1000000)
        hh, rem2 = divmod(secs, 3600)
        mm, ss = divmod(rem2, 60)
        return type(self)(y, m, d, hh, mm, ss, usec, self._tzinfo)

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, timedelta):
            return self + -other
        if isinstance(other, datetime):
            a, b = self._pair(other)
            return timedelta(microseconds=a - b)
        return NotImplemented

datetime.min = datetime(1, 1, 1)
datetime.max = datetime(9999, 12, 31, 23, 59, 59, 999999)
datetime.resolution = timedelta(microseconds=1)
_EPOCH = datetime(1970, 1, 1, tzinfo=timezone.utc)
`,Ge.asyncio=String.raw`
# A small event loop: tasks take turns, and sleeping moves a virtual clock, so programs never really wait.
import heapq as _heapq
from collections import deque as _deque

class CancelledError(BaseException):
    pass

class InvalidStateError(Exception):
    pass

TimeoutError = TimeoutError

class _Suspend:
    __slots__ = ('what',)

    def __init__(self, what=None):
        self.what = what

    def __await__(self):
        return (yield self.what)

_loop = None
_task_count = 0

def iscoroutine(obj):
    return type(obj).__name__ == 'coroutine'

def iscoroutinefunction(func):
    return getattr(func, '_is_coroutine', False)

class Future:
    def __init__(self):
        self._done = False
        self._result = None
        self._exc = None
        self._cancelled = False
        self._callbacks = []
        self._waiters = []

    def done(self):
        return self._done

    def cancelled(self):
        return self._cancelled

    def result(self):
        if self._cancelled:
            raise self._exc
        if not self._done:
            raise InvalidStateError('Result is not set.')
        if self._exc is not None:
            raise self._exc
        return self._result

    def exception(self):
        if not self._done:
            raise InvalidStateError('Exception is not set.')
        return self._exc

    def set_result(self, value):
        if self._done:
            raise InvalidStateError('invalid state')
        self._result = value
        self._finish()

    def set_exception(self, exc):
        if self._done:
            raise InvalidStateError('invalid state')
        self._exc = exc() if isinstance(exc, type) else exc
        self._finish()

    def _finish(self):
        self._done = True
        for t in self._waiters:
            _loop._ready.append(t)
        self._waiters = []
        for cb in self._callbacks:
            cb(self)

    def add_done_callback(self, fn):
        if self._done:
            fn(self)
        else:
            self._callbacks.append(fn)

    def cancel(self, msg=None):
        if self._done:
            return False
        self._cancelled = True
        self._exc = CancelledError() if msg is None else CancelledError(msg)
        self._finish()
        return True

    def __await__(self):
        if not self._done:
            yield ('wait', self)
        return self.result()

class Task(Future):
    def __init__(self, coro, *, name=None):
        global _task_count
        super().__init__()
        _task_count += 1
        self._coro = coro
        self._name = name or f'Task-{_task_count}'
        self._cancel_pending = False
        get_event_loop()._ready.append(self)

    def get_name(self):
        return self._name

    def set_name(self, name):
        self._name = name

    def get_coro(self):
        return self._coro

    def cancel(self, msg=None):
        if self._done:
            return False
        self._cancel_pending = True
        if self not in _loop._ready:
            _loop._ready.append(self)
        return True

    def __repr__(self):
        return f"<Task {'finished' if self._done else 'pending'} name={self._name!r}>"

    def _step(self):
        try:
            if self._cancel_pending:
                self._cancel_pending = False
                what = self._coro.throw(CancelledError())
            else:
                what = self._coro.send(None)
        except StopIteration as e:
            self._result = e.value
            self._finish()
            return
        except CancelledError as e:
            self._cancelled = True
            self._exc = e
            self._finish()
            return
        except BaseException as e:
            self._exc = e
            self._finish()
            return
        if isinstance(what, tuple) and what and what[0] == 'sleep':
            _loop._sleep(self, what[1])
        elif isinstance(what, tuple) and what and what[0] == 'wait':
            if what[1]._done:
                _loop._ready.append(self)
            else:
                what[1]._waiters.append(self)
        else:
            _loop._ready.append(self)

class _Loop:
    def __init__(self):
        self._ready = _deque()
        self._timers = []
        self._now = 0.0
        self._seq = 0
        self._running = False

    def time(self):
        return self._now

    def _sleep(self, task, delay):
        self._seq += 1
        _heapq.heappush(self._timers, (self._now + max(0, delay), self._seq, task))

    def create_task(self, coro, *, name=None):
        return Task(coro, name=name)

    def create_future(self):
        return Future()

    def run_until_complete(self, aw):
        main = ensure_future(aw)
        self._running = True
        try:
            while not main._done:
                if not self._ready:
                    if not self._timers:
                        raise RuntimeError('Event loop stopped before Future completed.')
                    t, _, task = _heapq.heappop(self._timers)
                    self._now = max(self._now, t)
                    self._ready.append(task)
                    while self._timers and self._timers[0][0] <= self._now:
                        self._ready.append(_heapq.heappop(self._timers)[2])
                task = self._ready.popleft()
                if not task._done:
                    task._step()
        finally:
            self._running = False
        return main.result()

    def is_running(self):
        return self._running

    def close(self):
        pass

def get_event_loop():
    global _loop
    if _loop is None:
        _loop = _Loop()
    return _loop

get_running_loop = get_event_loop
new_event_loop = _Loop

def set_event_loop(loop):
    global _loop
    _loop = loop

def run(main, *, debug=None, loop_factory=None):
    global _loop
    if not iscoroutine(main):
        raise ValueError(f'a coroutine was expected, got {main!r}')
    saved = _loop
    _loop = _Loop()
    try:
        return _loop.run_until_complete(main)
    finally:
        _loop = saved

def ensure_future(coro_or_future, *, loop=None):
    aw = coro_or_future
    if isinstance(aw, Future):
        return aw
    get_event_loop()
    if iscoroutine(aw):
        return Task(aw)
    async def _wrap():
        return await aw
    return Task(_wrap())

def create_task(coro, *, name=None, context=None):
    return Task(coro, name=name)

async def sleep(delay, result=None):
    if delay <= 0:
        await _Suspend()
    else:
        await _Suspend(('sleep', delay))
    return result

async def gather(*aws, return_exceptions=False):
    tasks = [ensure_future(a) for a in aws]
    results = []
    for t in tasks:
        try:
            results.append(await t)
        except BaseException as e:
            if return_exceptions and not isinstance(e, CancelledError):
                results.append(e)
            else:
                raise
    return results

async def wait_for(fut, timeout):
    t = ensure_future(fut)
    if timeout is None:
        return await t
    end = _loop._now + timeout
    while not t._done:
        if _loop._now >= end:
            t.cancel()
            raise TimeoutError()
        await sleep(min(0.001, end - _loop._now))
    return t.result()

FIRST_COMPLETED = 'FIRST_COMPLETED'
FIRST_EXCEPTION = 'FIRST_EXCEPTION'
ALL_COMPLETED = 'ALL_COMPLETED'

async def wait(fs, *, timeout=None, return_when=ALL_COMPLETED):
    tasks = {ensure_future(a) for a in fs}
    while True:
        done = {t for t in tasks if t._done}
        if return_when == FIRST_COMPLETED and done:
            break
        if return_when == FIRST_EXCEPTION and any(t._exc is not None for t in done):
            break
        if len(done) == len(tasks):
            break
        await sleep(0)
    return done, tasks - done

def as_completed(fs, *, timeout=None):
    pending = [ensure_future(a) for a in fs]
    async def _next():
        while True:
            for t in pending:
                if t._done:
                    pending.remove(t)
                    return t.result()
            await sleep(0)
    return [_next() for _ in range(len(pending))]

async def to_thread(func, /, *args, **kwargs):
    return func(*args, **kwargs)

class Event:
    def __init__(self):
        self._flag = False

    def is_set(self):
        return self._flag

    def set(self):
        self._flag = True

    def clear(self):
        self._flag = False

    async def wait(self):
        while not self._flag:
            await sleep(0)
        return True

class Lock:
    def __init__(self):
        self._locked = False

    def locked(self):
        return self._locked

    async def acquire(self):
        while self._locked:
            await sleep(0)
        self._locked = True
        return True

    def release(self):
        if not self._locked:
            raise RuntimeError('Lock is not acquired.')
        self._locked = False

    async def __aenter__(self):
        await self.acquire()

    async def __aexit__(self, *exc):
        self.release()

class Semaphore:
    def __init__(self, value=1):
        if value < 0:
            raise ValueError('Semaphore initial value must be >= 0')
        self._value = value

    def locked(self):
        return self._value == 0

    async def acquire(self):
        while self._value <= 0:
            await sleep(0)
        self._value -= 1
        return True

    def release(self):
        self._value += 1

    async def __aenter__(self):
        await self.acquire()

    async def __aexit__(self, *exc):
        self.release()

BoundedSemaphore = Semaphore

class QueueEmpty(Exception):
    pass

class QueueFull(Exception):
    pass

class Queue:
    def __init__(self, maxsize=0):
        self._maxsize = maxsize
        self._q = _deque()
        self._unfinished = 0

    def qsize(self):
        return len(self._q)

    @property
    def maxsize(self):
        return self._maxsize

    def empty(self):
        return not self._q

    def full(self):
        return 0 < self._maxsize <= len(self._q)

    def _put(self, item):
        self._q.append(item)

    def _get(self):
        return self._q.popleft()

    async def put(self, item):
        while self.full():
            await sleep(0)
        self.put_nowait(item)

    def put_nowait(self, item):
        if self.full():
            raise QueueFull
        self._put(item)
        self._unfinished += 1

    async def get(self):
        while self.empty():
            await sleep(0)
        return self.get_nowait()

    def get_nowait(self):
        if self.empty():
            raise QueueEmpty
        return self._get()

    def task_done(self):
        if self._unfinished <= 0:
            raise ValueError('task_done() called too many times')
        self._unfinished -= 1

    async def join(self):
        while self._unfinished:
            await sleep(0)

class PriorityQueue(Queue):
    def __init__(self, maxsize=0):
        super().__init__(maxsize)
        self._q = []

    def _put(self, item):
        _heapq.heappush(self._q, item)

    def _get(self):
        return _heapq.heappop(self._q)

class LifoQueue(Queue):
    def __init__(self, maxsize=0):
        super().__init__(maxsize)
        self._q = []

    def _get(self):
        return self._q.pop()

class TaskGroup:
    def __init__(self):
        self._tasks = []

    async def __aenter__(self):
        return self

    def create_task(self, coro, *, name=None):
        t = Task(coro, name=name)
        self._tasks.append(t)
        return t

    async def __aexit__(self, et, exc, tb):
        errors = []
        for t in self._tasks:
            try:
                await t
            except Exception as e:
                errors.append(e)
        if errors:
            raise ExceptionGroup('unhandled errors in a TaskGroup', errors)
        return False
`;class mu extends Error{}class hu{constructor(){this.n=0}}const nd=2e4,Kr=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Imag"||e.k==="Bytes"||e.k==="Unary"&&e.op==="-"&&e.e.k==="Num"||(e.k==="List"||e.k==="Tuple"||e.k==="Set")&&!e.st&&e.items.length<12&&e.items.every(Kr)||e.k==="Dict"&&e.keys.length<12&&e.keys.every((t,n)=>t!==null&&Kr(t)&&Kr(e.vals[n]));function rd(e){const t=new Set,n=(r,s)=>{if(!(r===null||typeof r!="object"||t.has(r))){if(Array.isArray(r)){for(const i of r)n(i,s);return}if(t.add(r),typeof r.k=="string"){if(r.dbg=1,s&&(r.nb=1),r.k==="Comp"){r.gens.forEach((i,o)=>{n(i.target,!0),n(i.iter,s||o>0),n(i.ifs,!0)}),n(r.elt,!0),r.value&&n(r.value,!0);return}if(r.k==="Lambda"){n(r.params,s),n(r.body,!0),n(r.lbody,!0);return}}for(const i in r)i!=="scope"&&n(r[i],s)}};n(e,!1)}function dr(e,t,n){return Hr(e,{n:t,fp:n?new Set:null,open:[]})}function Hr(e,t){if(t.n<=0)return"…";const n=t.n,r=Array.isArray(e)||e instanceof w||e instanceof $;let s;if(r){if(t.open.includes(e))return Array.isArray(e)?"[...]":e instanceof $?"{...}":"(...)";t.open.push(e)}if(e==null)s="None";else if(typeof e=="string")if(e.length>t.n+8){const i=Z(e.slice(0,Math.max(4,t.n)));s=i.slice(0,-1)+"…"+i.slice(-1)}else s=Z(e);else if(typeof e!="object")s=Z(e),s.length>60&&typeof e=="bigint"&&(s=s.slice(0,24)+"…"+s.slice(-8));else if(Array.isArray(e))s=Ca("[","]",e,t);else if(e instanceof w)s=Ca("(",e.items.length===1?",)":")",e.items,t);else if(e instanceof K){const i=Zs(e);s=i.length?(e.frozen?"frozenset(":"")+Ca("{","}",i,t)+(e.frozen?")":""):e.frozen?"frozenset()":"set()"}else if(e instanceof $){let i="{",o=!0;for(const[a,l]of e.m.values()){if(t.n<=0){i+=", …";break}i+=(o?"":", ")+Hr(a,t)+": "+Hr(l,t),t.n-=4,o=!1}s=i+"}"}else Ma(e)?s=`${e.cls.name}.${e.d._name_}`:e instanceof ge?s=`${e.cls.name}(${Hr(e.v,t)})`:e instanceof oe?s=e.cls.user?t.fp?sd(e,t):`<${e.cls.name} object>`:id(e):e instanceof ve?s=`<function ${e.name}>`:e instanceof H?s=`<class '${e.name}'>`:e instanceof He?s=`<module '${e.name}'>`:e instanceof ke||e instanceof tn?s=`<built-in function ${e.name}>`:e instanceof tt?s=`<bound method ${e.f&&e.f.name?e.f.name:""}>`:e instanceof Te||e instanceof q||e instanceof Ie||e instanceof C?(s=Z(e),s.length>t.n+8&&(s=s.slice(0,Math.max(8,t.n))+"…")):s=`<${k(e)} object>`;return r&&t.open.pop(),t.n=n-s.length,s}const Ma=e=>e instanceof oe&&!!e.d&&e.d.__objclass__===e.cls&&typeof e.d._name_=="string";function Ca(e,t,n,r){let s=e;for(let i=0;i<n.length;i++){if(r.n<=0){s+=(i?", ":"")+"…";break}s+=(i?", ":"")+Hr(n[i],r),r.n-=2}return s+t}function sd(e,t){if(!e.d||t.fp.has(e))return`<${e.cls.name} object>`;t.fp.add(e);let n=`<${e.cls.name}`;for(const r in e.d){if(t.n<=0){n+=" …";break}n+=" "+r+"="+Hr(e.d[r],t),t.n-=r.length+2}return n+">"}let ji=e=>e();function id(e){try{return ji(()=>Z(e))}catch{return`<${k(e)} object>`}}const od=e=>e===null||typeof e!="object"||Array.isArray(e)||e instanceof w||e instanceof $||e instanceof K||e instanceof Te||e instanceof q||e instanceof C||e instanceof Ie||e instanceof oe;function gu(e,t,n=[]){const r=k(e),s=dr(e,90);let i=null,o=0;if(Array.isArray(e)||e instanceof w){const l=Array.isArray(e)?e:e.items;o=l.length,i=l.slice(0,40).map((u,f)=>[String(f),u])}else if(e instanceof K){const l=Zs(e);o=l.length,i=l.slice(0,40).map(u=>["",u])}else if(e instanceof $){o=e.m.size,i=[];for(const[l,u]of e.m.values()){if(i.length>=40)break;i.push([dr(l,30),u])}}else e instanceof oe&&e.cls.user&&e.d&&(i=Object.keys(e.d).filter(l=>!Ma(e)||l[0]!=="_").slice(0,40).map(l=>[l,e.d[l]]),Ma(e)&&i.unshift(["name",e.d._name_],["value",e.d._value_]),o=-1);const a={t:r,r:s};return i&&o>=0&&(a.n=o),i&&i.length&&t.n>0&&!n.includes(e)&&(t.n-=i.length,n.push(e),a.c=i.map(([l,u])=>[l,gu(u,t,n)]),n.pop()),a}function ad(e){if(e==null)return!1;switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0}if(Array.isArray(e)&&!e.cls)return e.length>0;if(e instanceof w&&!e.cls)return e.items.length>0;if(e instanceof $&&!e.cls)return e.m.size>0}function ld(e,t,n={}){const r=_a(e);rd(r);const s=al(String(e)),i=[0];for(let m=0;m<s.length;m++)s[m]===`
`&&i.push(m+1);const o=m=>{let T=0,S=i.length-1;for(;T<S;){const D=T+S+1>>1;i[D]<=m?T=D:S=D-1}return T+1},a=m=>m.replace(/\s*\n\s*/g," "),l=m=>a(s.slice(m.p,m.q)),u=(m,T=70)=>m.length>T?m.slice(0,T-1)+"…":m,f=n.maxSteps||nd,_=Uf(t,{maxSteps:n.maxRunSteps||12e6,maxMs:n.maxMs||2500}),d=[],h=[];let b=0,E=1,N=null,y=0;const O=m=>{if(m.dbgB)return m.dbgB;let T=m.line||0;const S=new Set,D=R=>{if(!(R===null||typeof R!="object"||S.has(R))){if(S.add(R),Array.isArray(R)){R.forEach(D);return}typeof R.k=="string"&&(R.line>T&&(T=R.line),R.q!==void 0&&R.q>0&&(T=Math.max(T,o(R.q-1))));for(const X in R)X!=="scope"&&D(R[X])}};return D(m),m.dbgB=T},M=m=>m&&m.length?[m[0].line,Math.max(...m.map(O))]:null;function G(m,T,S){const D=m.qualname.includes(".")&&!m.qualname.includes("<locals>")&&T.length&&T[0]instanceof oe,R=(D?T.slice(1):T).map(U=>dr(U,24));if(S)for(const U in S)R.push(U+"="+dr(S[U],24));const X=m.P,B=[...X.args.map(U=>U.name),...X.vararg?[X.vararg]:[],...X.kwonly.map(U=>U.name),...X.kwarg?[X.kwarg]:[]];return{id:E++,f:m,env:null,t:u(`${D?m.qualname:m.name}(${R.join(", ")})`,64),a:m.node.line,b:O(m.node),ln:m.node.line,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!0,params:B}}const Ee={id:0,f:null,env:null,t:"",a:0,b:0,ln:0,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!1};h.push(Ee);const Bn=m=>m===null||typeof m!="object";function Yr(m){const T=m===Ee?_.globals:m.env&&m.env.vars;if(!T)return m.vs;const S=[];let D=!0,R=0;for(const X in T){if(m===Ee&&X.startsWith("__")&&X.endsWith("__"))continue;const B=T[X];if(B===void 0)continue;let U=m.vc.get(X);if(!U||U.v!==B||!Bn(B)){const hn=Bn(B)?null:dr(B,3e3,!0);!U||(Bn(B)?U.v!==B:U.fp!==hn||k(U.v)!==k(B))?(U={v:B,fp:hn,view:gu(B,{n:200})},m.vc.set(X,U)):(U.v=B,U.fp=hn)}const De=m.vs[R];(!De||De[0]!==X||De[1]!==U.view)&&(D=!1),S.push(De&&De[0]===X&&De[1]===U.view?De:[X,U.view]),R++}return D&&S.length===m.vs.length?m.vs:m.vs=S}function mn(m,T){const S=T?Yr(m):m.vs,D=m.snap;return D&&D.ln===m.ln&&D.box===m.bs&&D.sk===m.sk&&D.v===S?D:m.snap={id:m.id,t:m.t,a:m.a,b:m.b,ln:m.ln,box:m.bs,sk:m.sk,v:S}}function Ve(m,T){if(d.length>=f)throw new mu;N=null;const S=h.length-1,D=d[d.length-1],R=h.map((B,U)=>mn(B,U===0||U>=S-1||B.vs.some(De=>De[1].c||De[1].n!==void 0))),X=D&&D.fr.length===R.length&&R.every((B,U)=>B===D.fr[U]);d.push({k:m,fr:X?D.fr:R,o:_.outLen,i:_.lineIdx,m:T})}function Vi(m,T,S,D){const R=[...m.reps.keys()].filter(B=>B.p>=T&&B.q<=S).sort((B,U)=>B.p-U.p);let X=T;for(const B of R)B.p<X||(B.p>X&&D.push([a(s.slice(X,B.p)),0]),D.push([m.reps.get(B),m.hot.has(B)?2:1]),X=B.q);return X<S&&D.push([a(s.slice(X,S)),0]),D}function yu(m){const T=m.root;if(m.reps.has(T))return[[m.reps.get(T),m.hot.has(T)?2:1]];if(!m.aug)return Vi(m,T.p,T.q,[]);const S=Vi(m,T.l.p,T.l.q,[]);return S.push([` ${m.aug} `,0]),Vi(m,T.r.p,T.r.q,S)}const va=(m,T)=>m.reps.has(T)?m.reps.get(T):T===m.root&&m.aug?yu(m).map(S=>S[0]).join(""):Vi(m,T.p,T.q,[]).map(S=>S[0]).join(""),qa=(m,T)=>{m.bs={p:T.root.p,q:T.root.q,seg:yu(T)}};function Fa(m,T,S,D,R){const X=S===T.root,B=m.cur;for(const Ce of T.reps.keys())if(Ce!==S&&Ce.p<=S.p&&S.q<=Ce.q)return;if(X&&B.k==="Expr"&&D===null&&S.k==="Call"){const Ce=d.length?d[d.length-1].o:0,hr=_.outLen>Ce?_.out.join("").slice(Ce):null;Ve("e",[R?["eRetNone",R]:hr!==null?["ePrint",u(hr.replace(/\n$/,""),80)]:["eDone",u(va(T,S))]]);return}if(!od(D)||!X&&S.k==="Name"&&D instanceof oe&&D.cls.user)return;const U=dr(D,60),De=u(va(T,S));if(U===l(S)||U===De)return;const hn=S.k==="Call"&&S.args.length===1&&!S.args[0].star?va(T,S.args[0].e):"";if(S.k==="Name"&&!X&&T.names&&d.length-1===T.namesAt){T.reps.set(S,U),T.hot.add(S),T.names.push(S.id),qa(m,T);const Ce=d[d.length-1].m;Ce[0]=["eNames",T.names.slice()],d.pop(),Ve("e",Ce);return}for(const Ce of[...T.reps.keys()])Ce.p>=S.p&&Ce.q<=S.q&&T.reps.delete(Ce);T.reps.set(S,U),T.hot=new Set([S]),qa(m,T);let mr;if(S.k==="Name")mr=["eNames",[S.id]];else if(S.k==="Call"){const Ce=S.fn.k==="Name"?S.fn.id:"";R?mr=["eRet",R,U]:Ce==="input"?mr=["eInput",U]:(Ce==="int"||Ce==="float")&&/^['"]/.test(hn)?mr=["eConv",De,U,Ce]:mr=["eGives",De,U]}else mr=["eIs",De,U];const vs=[mr];if(X){const Ce=T.dec;if(Ce){const hr=ad(D);hr!==void 0&&(vs[0]=[Ce.kind==="while"?"eWhile":"eIf",De,U,hr,Ce.kind,hr?"":Ce.next,Ce.round||0],m.sk=hr?Ce.yes:Ce.no,m.skN=1,qa(m,T))}else T.aug?vs[0]=["eAug",De,U,l(T.root.l)]:B.k==="Assign"?vs.push(["toVar",B.targets.map(l).join(" = ")]):B.k==="Return"&&vs.push(["retVal",U])}Ve("e",vs),T.names=S.k==="Name"&&!X?[S.id]:null,T.namesAt=d.length-1}function Xr(m,T,S,D,R){m.cur=T,m.ln=T.line,m.sk&&(m.skN>0?m.skN--:m.sk=null),m.box=D&&!Kr(D)&&D.p!==void 0?{root:D,aug:"",reps:new Map,hot:new Set,dec:R||null,names:null,namesAt:-1,outAt:_.outLen}:null,m.bs=null;const X=[S];m.fresh&&(m.fresh=!1,X.unshift(["call",m.t,m.params])),Ve("s",X)}const Ms={},fd=m=>m.k==="Name"||m.k==="Num"||m.k==="Str"||m.k==="Unary"&&m.e.k==="Num";function wu(m,T){b++;try{if(m.k==="Name")return Qn(m,T);if(m.k==="Attr"&&m.obj.k==="Name"){const S=Qn(m.obj,T);return S instanceof oe&&S.cls.user&&S.d&&S.d[m.name]!==void 0&&!S.cls.ga?S.d[m.name]:Ms}if(m.k==="Index"&&m.obj.k==="Name"&&m.idx.k!=="Slice"&&fd(m.idx)){const S=Qn(m.obj,T);if((Array.isArray(S)||S instanceof $)&&!S.cls)return we(S,Cs(m.idx,T))}}catch(S){if(!Ft(S))throw S}finally{b--}return Ms}const Da=m=>(m.k==="Tuple"||m.k==="List")&&!m.paren?m.items.map(Da).join(", "):l(m),ud=m=>m.k==="Call"&&m.fn.k==="Name"&&m.fn.id==="print";function cd(m,T,S){let D=null,R,X=Ms;switch(m.k){case"Expr":D=m.e,R=[ud(m.e)?"sPrint":"sExpr"];break;case"Assign":{D=m.value;const U=m.targets.map(Da).join(" = ");R=Kr(m.value)?["sAssignLit",U,l(m.value)]:["sAssign",U];break}case"AnnAssign":D=m.value,R=m.value?["sAssign",l(m.target)]:["sOther"];break;case"AugAssign":X=wu(m.target,T),D=X!==Ms&&m.target.p!==void 0?{k:"BinOp",op:m.op,l:m.target,r:m.value,p:m.target.p,q:m.value.q}:m.value,R=["sAug",l(m.target),m.op,l(m.value)];break;case"Return":D=m.value,R=m.value?["sReturn",u(l(m.value),50)]:["sReturnNone"];break;case"Def":R=["sDef",m.name];break;case"Class":R=["sClass",m.name];break;case"Import":R=["sImport",m.names.map(U=>U.name).join(", ")];break;case"ImportFrom":R=["sImport",m.mod];break;case"Break":R=["sBreak"];break;case"Continue":R=["sContinue"];break;case"Pass":R=["sPass"];break;case"Try":R=["sTry"];break;case"Raise":D=m.exc,R=["sRaise"];break;case"Assert":D=m.test,R=["sAssert"];break;case"Global":R=["sGlobal",m.names.join(", ")];break;case"Nonlocal":R=["sNonlocal",m.names.join(", ")];break;case"Match":D=m.subject,R=["sMatch"];break;default:R=["sOther"]}Xr(S,m,R,D);const B=S.box;if(m.k==="AugAssign"&&B&&D!==m.value){B.aug=m.op,Fa(S,B,m.target,X);const U=Ui(m,T);if(S.box===B){const De=wu(m.target,T);De!==Ms&&Fa(S,B,B.root,De)}return U}return Ui(m,T)}function bu(m,T,S,D){Ne(),g.line=m.line;const R=m.orelse,X=R.length===1&&R[0].k==="If"&&R[0].line!==m.line&&/^\s*elif\b/.test(s.slice(i[R[0].line-1],i[R[0].line]||s.length)),B=M(m.body),U=R.length?[B?B[1]+1:m.line+1,Math.max(...R.map(O))]:null;return Xr(S,m,[D==="elif"?"sElif":"sIf",u(l(m.test),60)],m.test,{kind:D,next:X?"elif":R.length?"else":"",yes:U,no:B}),V(v(m.test,T))?lt(m.body,T):X?bu(R[0],T,S,"elif"):R.length?lt(R,T):0}function _d(m,T,S){const D=M(m.body);for(let R=1;Ne(),g.line=m.line,Xr(S,m,["sWhile",u(l(m.test),60),R],m.test,{kind:"while",next:"",yes:null,no:D,round:R}),!!V(v(m.test,T));R++){let X=0;for(let B=0;B<m.body.length&&(X=Nt(m.body[B],T))===0;B++);if(X===Sn)return 0;if(X===Je)return Je}return m.orelse.length?lt(m.orelse,T):0}function dd(m,T,S){Ne(),g.line=m.line;const D=Da(m.target),R=new hu;Xr(S,m,["sFor0",u(l(m.iter),60)],m.iter);const X=ee(v(m.iter,T));let B=0;for(let U=X();U!==I;U=X()){B++,m.target.k==="Name"?ot(m.target,U,T):at(m.target,U,T),Xr(S,m,["sFor",D,dr(U,40),B,R]);let De=0;for(let hn=0;hn<m.body.length&&(De=Nt(m.body[hn],T))===0;hn++);if(De===Sn)return 0;if(De===Je)return Je;Ne()}return R.n=B,B||(S.sk=M(m.body),S.skN=2),Xr(S,m,["sForEnd",B]),m.orelse.length?lt(m.orelse,T):0}function pd(m,T){let S=T.pyType||"Error",D=T.message||"";b++;try{S=Tr(T).name,D=Oo(T)+ml(T)}catch{}finally{b--}Ve("x",[["raise",S,u(String(D),120)]])}const Cs=v,Ui=Nt,Wi=Rt,xu=Lt,md=(m,T)=>{if(b||!m.dbg||m.nb)return Cs(m,T);const S=h[h.length-1],D=S.box;if(!D||m.p===void 0||m.p<D.root.p||m.q>D.root.q)return Cs(m,T);const R=y,X=Cs(m,T);if(S.box===D&&!Kr(m)){const B=N,U=m.k==="Call"&&B&&B.at>R&&B.v===X&&(m.fn.k==="Name"?Qn(m.fn,T)===B.f:m.fn.k!=="Attr"||m.fn.name===B.f.name)?B.f.name:"";Fa(S,D,m,X,U)}return X},hd=(m,T)=>{if(b||!m.dbg||!m.line)return Ui(m,T);const S=h[h.length-1];S.f&&!S.env&&(S.env=T);try{return m.k==="If"?bu(m,T,S,"if"):m.k==="While"?_d(m,T,S):m.k==="For"&&!m.isAsync?dd(m,T,S):cd(m,T,S)}catch(D){throw D instanceof ue&&!D.dbgSeen&&(D.dbgSeen=!0,pd(S,D)),D}},gd=(m,T,S)=>{const D=m.node;if(b||D.isGen||D.isAsync)return Wi(m,T,S);if(!D.dbg||D.k==="Lambda"){b++;try{return Wi(m,T,S)}finally{b--}}const R=G(m,T,S),X=++y;h.push(R);let B=!1,U;try{return U=Wi(m,T,S),B=!0,U}finally{h.pop(),B&&(N={f:m,v:U,at:X})}},yd=(m,T,S)=>{b++;try{return xu(m,T,S)}finally{b--}},wd=g,bd=ji;g=_,ji=m=>{b++;try{return m()}finally{b--}},v=md,Nt=hd,Rt=gd,Lt=yd;let pr="ok",Pn=null;try{Ee.env=Wf(_),lt(r,Ee.env)}catch(m){m instanceof mu?pr="long":{status:pr,error:Pn}=Gf(m,_)}finally{v=Cs,Nt=Ui,Rt=Wi,Lt=xu,g=wd,ji=bd}h.length=1,Ee.box=null,Ee.bs=null,Ee.sk=null,Pn&&Pn.line&&(Ee.ln=Pn.line);const xd=pr==="ok"?["end"]:pr==="long"?["cut",f]:pr==="tle"?["tle"]:pr==="ole"?["ole"]:["endErr",Pn.type,u(String(Pn.msg||""),120),Pn.line||0];d.length=Math.min(d.length,f),_.steps=0;const Ed=g;g=_;try{d.push({k:"end",fr:[mn(Ee,!0)],o:_.outLen,i:_.lineIdx,m:[xd]})}finally{g=Ed}for(const m of d)for(const T of m.m)for(let S=1;S<T.length;S++)T[S]instanceof hu&&(T[S]=T[S].n);return{status:pr,error:Pn,src:s,steps:d,stdout:_.out.join(""),lines:_.lines,ms:wt()-_.t0}}return{compile:_a,execute:Kf,run:F_,debug:ld,tokenize:fs,PyError:ue,formatValue:vn,pyRepr:Z}})();typeof module<"u"&&module.exports&&(module.exports=PyMini),typeof WorkerGlobalScope<"u"&&(self.onmessage=ue=>self.postMessage(PyMini.run(...ue.data)));
