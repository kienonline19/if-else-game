const PyMini=(()=>{"use strict";class ue extends Error{constructor(t,n,r){super(n),this.pyType=t,this.line=r||0,this.exc=null,this.args=null}}class ts extends Error{}class ri extends Error{}const c=(e,t,n)=>new ue(e,t,n),E=Symbol("done");function H(){}H.prototype=Object.create(null);const si=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);let Lo=1;const Bo=new WeakMap;function an(e){let t=Bo.get(e);return t===void 0&&(t=Lo++,Bo.set(e,t)),t}const Xn=e=>"0x"+(0x7f3a5c000000+an(e)*48).toString(16),p=Object.create(null);class b{constructor(t){this.items=t}typ(){return this.cls||p.tuple}}b.prototype.cls=null;class ye{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}get length(){const{start:t,stop:n,step:r}=this;return r>0n?t<n?(n-t+r-1n)/r:0n:t>n?(t-n-r-1n)/-r:0n}typ(){return p.range}}class ${constructor(){this.m=new Map}typ(){return this.cls||p.dict}}$.prototype.cls=null,$.prototype.d=null;class j{constructor(t){this.m=new Map,this.frozen=!!t,this.t=[null,null,null,null,null,null,null,null],this.mask=7,this.fill=0,this.finger=0}typ(){return this.cls||(this.frozen?p.frozenset:p.set)}}j.prototype.cls=null,j.prototype.d=null;class v{constructor(t,n){this.re=t,this.im=n}typ(){return p.complex}}class O{constructor(t,n){this.a=t,this.mut=!!n}typ(){return this.mut?p.bytearray:p.bytes}}class we{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}typ(){return p.slice}}class xe{constructor(t,n,r,s,i,o,a){this.name=t,this.qualname=t,this.P=n,this.defaults=r,this.kwdefaults=s,this.body=i,this.parent=o,this.node=a,this.owner=null,this.d=null,this.doc=null}typ(){return p.function}}class me{constructor(t,n,r){this.name=t,this.fn=n,this.meth=!!r}typ(){return p.builtin_function_or_method}}me.prototype.dflt=!1,me.prototype.self=void 0;class ln{constructor(t,n,r){this.self=t,this.name=n,this.fn=r}typ(){return p.builtin_function_or_method}}class He{constructor(t,n){this.self=t,this.f=n}typ(){return p.method}}class he{constructor(t,n){this.next=t,this.name=n||"iterator"}typ(){return oi(this.name)}}class Be{constructor(t,n){this.name=t,this.attrs=n}typ(){return p.module}}class V{constructor(t,n,r,s){this.name=t,this.qualname=t,this.module="builtins",this.bases=n,this.d=r||new H,this.meta=s||null,this.mro=[this],this.user=!1,this.layout="object",this.fast=null,this.doc=null,this.ann=null}typ(){return this.meta||p.type}get cls(){return this.meta!==null&&this.meta.user?this.meta:null}}class re{constructor(t){this.cls=t,this.d=new H}typ(){return this.cls}}class yt{constructor(t,n,r,s){this.fget=t,this.fset=n,this.fdel=r,this.doc=s,this.name=null}typ(){return p.property}}class wt{constructor(t){this.f=t}typ(){return p.staticmethod}}class Te{constructor(t){this.f=t}typ(){return p.classmethod}}class ns{constructor(t,n){this.start=t,this.obj=n}typ(){return p.super}}class Re{constructor(t,n){this.d=t,this.kind=n}typ(){return p["dict_"+this.kind]}}class Ze{constructor(t,n){this.origin=t,this.args=n}typ(){return p.GenericAlias}}class _t{constructor(t){this.args=t}typ(){return p.UnionType}}class Jn{constructor(t,n){this.name=t,this.type=n}typ(){return p[this.type]}}const Nr=new Jn("Ellipsis","ellipsis"),Z=new Jn("NotImplemented","NotImplementedType"),ii=Object.create(null);function oi(e){return ii[e]||(ii[e]=new V(e,[p.object]))}let h=null;const dt=()=>typeof performance<"u"?performance.now():Date.now();function pe(){if(++h.steps>h.maxSteps)throw new ts;if((h.steps&8191)===0&&dt()-h.t0>h.maxMs)throw new ts}function Se(e){switch(typeof e){case"bigint":return p.int;case"number":return p.float;case"boolean":return p.bool;case"string":return p.str;case"undefined":return p.NoneType}return e===null?p.NoneType:Array.isArray(e)?e.cls||p.list:e.typ()}const I=e=>Se(e).name,ne=e=>typeof e=="object"&&e!==null&&!!e.cls,mf=/[\uD800-\uDFFF]/;let Ir="",Tr=null,ai="",li=null;function Yt(e){if(e.length<2)return null;if(e===Ir)return Tr;if(e===ai){const n=li;return ai=Ir,li=Tr,Ir=e,Tr=n,n}const t=mf.test(e)?Array.from(e):null;return ai=Ir,li=Tr,Ir=e,Tr=t,t}const Ee=e=>{const t=Yt(e);return t?t.length:e.length};function hf(e){const t=e[0]==="-"?"-":"+";let n=e.replace(/^[+-]/,"");return n.length<2&&(n="0"+n),t+n}function Ht(e){if(Number.isNaN(e))return"nan";if(e===1/0)return"inf";if(e===-1/0)return"-inf";if(e===0)return Object.is(e,-0)?"-0.0":"0.0";const t=Math.abs(e);if(t>=1e16||t<1e-4){const[r,s]=e.toExponential().split("e");return r+"e"+hf(s)}let n=String(e);return n.includes(".")||(n+=".0"),n}const gf=/[\p{C}\p{Z}]/u;function Ro(e,t){const n=e.codePointAt(0);return e===`
`?"\\n":e==="	"?"\\t":e==="\r"?"\\r":n<32||n===127?"\\x"+n.toString(16).padStart(2,"0"):e===" "?e:t&&n>126||gf.test(e)?n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0"):e}function Xe(e,t){const n=e.includes("'")&&!e.includes('"')?'"':"'";let r=n;for(const s of e)s==="\\"?r+="\\\\":s===n?r+="\\"+n:s<" "||s>"~"?r+=Ro(s,t):r+=s;return r+n}function fi(e,t="b"){let n=!1,r=!1;for(const o of e)o===39?r=!0:o===34&&(n=!0);const s=r&&!n?'"':"'";let i=t+s;for(const o of e)o===92?i+="\\\\":o===s.charCodeAt(0)?i+="\\"+s:o===10?i+="\\n":o===13?i+="\\r":o===9?i+="\\t":o<32||o>=127?i+="\\x"+o.toString(16).padStart(2,"0"):i+=String.fromCharCode(o);return i+s}const zo=10n**4290n;function Qn(e){const t=h?h.maxDigits:4300;if(t>0&&(e>=zo||e<=-zo)){if(bt(e)>t*3.33+8)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);const n=e.toString();if(n.length-(e<0n?1:0)>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);return n}return e.toString()}const ui=new Set;function St(e,t,n,r){if(ui.has(e))return t+"..."+n;ui.add(e);try{return t+r()+n}finally{ui.delete(e)}}function U(e){switch(typeof e){case"bigint":return Qn(e);case"number":return Ht(e);case"boolean":return e?"True":"False";case"string":return Xe(e);case"undefined":return"None"}if(e===null)return"None";if(e.cls){const t=Ne(e.cls,"__repr__");if(t!==void 0&&!t.dflt)return Po(t,e,"__repr__")}return Array.isArray(e)?St(e,"[","]",()=>e.map(U).join(", ")):rs(e)}function X(e){if(typeof e=="string")return e;if(typeof e=="object"&&e!==null&&e.cls){const t=Ne(e.cls,"__str__");if(t!==void 0&&!t.dflt)return Po(t,e,"__str__")}return U(e)}function Po(e,t,n){const r=D(e instanceof xe||e.meth?new He(t,e):e,e instanceof xe||e.meth?[]:[t],null);if(typeof r!="string")throw c("TypeError",`${n} returned non-string (type ${I(r)})`);return r}const ci=e=>Number.isInteger(e)&&Math.abs(e)<1e16?String(e):Ht(e);function jo(e){const t=ci(e.im)+"j";return e.re===0&&!Object.is(e.re,-0)?t:"("+ci(e.re)+(e.im>=0||Number.isNaN(e.im)||Object.is(e.im,0)?"+":"")+t+")"}function rs(e){if(e instanceof b)return St(e,"(",")",()=>e.items.map(U).join(", ")+(e.items.length===1?",":""));if(e instanceof $)return St(e,"{","}",()=>[...e.m.values()].map(([t,n])=>U(t)+": "+U(n)).join(", "));if(e instanceof j){const t=e.frozen?"frozenset":"set";if(!e.m.size)return t+"()";const n=St(e,"{","}",()=>Ai(e).map(U).join(", "));return e.frozen?`frozenset(${n})`:n}return e instanceof v?jo(e):e instanceof ye?e.step===1n?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof O?e.mut?`bytearray(${fi(e.a)})`:fi(e.a):e instanceof we?`slice(${U(e.start)}, ${U(e.stop)}, ${U(e.step)})`:e instanceof xe?`<function ${e.qualname} at ${Xn(e)}>`:e instanceof me?e.meth?`<method '${e.name}' objects>`:`<built-in function ${e.name}>`:e instanceof ln?`<built-in method ${e.name} of ${I(e.self)} object at ${Xn(e)}>`:e instanceof He?`<bound method ${e.f.qualname||e.f.name} of ${U(e.self)}>`:e instanceof Be?`<module '${e.name}' (built-in)>`:e instanceof V?e.module==="builtins"?`<class '${e.qualname}'>`:`<class '${e.module}.${e.qualname}'>`:e instanceof he?e.rep?e.rep():`<${e.name} object at ${Xn(e)}>`:e instanceof Re?St(e,`dict_${e.kind}([`,"])",()=>P(e).map(U).join(", ")):e instanceof yt?`<property object at ${Xn(e)}>`:e instanceof wt?`<staticmethod(${U(e.f)})>`:e instanceof Te?`<classmethod(${U(e.f)})>`:e instanceof ns?`<super: <class '${e.start.name}'>, <${I(e.obj)} object>>`:e instanceof Ze?_i(e.origin)+"["+e.args.map(_i).join(", ")+"]":e instanceof _t?e.args.map(_i).join(" | "):e instanceof Jn?e.name:e instanceof re?`<${e.cls.module==="builtins"?"":e.cls.module+"."}${e.cls.qualname} object at ${Xn(e)}>`:typeof e.repr=="function"?e.repr():"<object>"}const _i=e=>e instanceof V?e.module==="builtins"?e.qualname:e.module+"."+e.qualname:e===null?"None":e===Nr?"...":U(e),oe=e=>typeof e=="bigint"||typeof e=="boolean",Ke=e=>typeof e=="bigint"||typeof e=="number"||typeof e=="boolean",R=e=>typeof e=="boolean"?e?1n:0n:e,qt=e=>e<0n?-e:e;function st(e){if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;const t=Number(e);if(!Number.isFinite(t))throw c("OverflowError","int too large to convert to float");return t}function bt(e){if(e=qt(e),e===0n)return 0;const t=e.toString(16);return(t.length-1)*4+(32-Math.clz32(parseInt(t[0],16)))}function ss(e,t){const n=e/t;return e%t!==0n&&e<0n!=t<0n?n-1n:n}function is(e,t){const n=e%t;return n!==0n&&n<0n!=t<0n?n+t:n}function yf(e,t){let n=e%t;return n!==0?n<0!=t<0&&(n+=t):n=t<0?-0:0,n}function wf(e,t){const n=e%t;let r=(e-n)/t;if(n&&t<0!=n<0&&(r-=1),r){const s=Math.floor(r);return r-s>.5?s+1:s}return 0*(e/t)||0*Math.sign(e/t)}function bf(e,t){const n=Number(e),r=Number(t);if(Math.abs(n)<=9007199254740992&&Math.abs(r)<=9007199254740992)return n/r;const s=e<0n!=t<0n,i=qt(e),o=qt(t),a=BigInt(Math.max(0,64-(bt(i)-bt(o)))),l=(i<<a)/o,f=(i<<a)%o;let u=Number(l|(f?1n:0n))/2**Number(a);if(!Number.isFinite(u)&&(u=Number(l)*2**-Number(a),!Number.isFinite(u)))throw c("OverflowError","integer division result too large for a float");return s?-u:u}function xf(e,t){if(t<0n){if(e===0n)throw c("ZeroDivisionError","zero to a negative power");return Math.pow(st(e),Number(t))}if(e===0n||e===1n)return t===0n?1n:e;if(e===-1n)return t%2n===0n?1n:-1n;if(BigInt(bt(e))*t>4000000n)throw c("MemoryError","this number would be gigantic (more than a million digits)!");return e**t}function di(e,t){const n=t<0n?0:Number(t);if((typeof e=="string"||Array.isArray(e)?e.length:e instanceof O?e.a.length:e.items.length)*n>4e6)throw c("MemoryError","that would be way too long!");if(typeof e=="string")return e.repeat(n);const s=Array.isArray(e)?e:e instanceof O?e.a:e.items,i=[];for(let o=0;o<n;o++)for(const a of s)i.push(a);return e instanceof O?new O(i,e.mut):Array.isArray(e)?i:new b(i)}const Vo=e=>e instanceof v?e:new v(st(e),0);function pi(e,t){return new v(e.re*t.re-e.im*t.im,e.re*t.im+e.im*t.re)}function mi(e,t){const n=Math.abs(t.re),r=Math.abs(t.im);if(n>=r){if(n===0)throw c("ZeroDivisionError","division by zero");const s=t.im/t.re,i=t.re+t.im*s;return new v((e.re+e.im*s)/i,(e.im-e.re*s)/i)}if(r>=n){const s=t.re/t.im,i=t.re*s+t.im;return new v((e.re*s+e.im)/i,(e.im*s-e.re)/i)}return new v(NaN,NaN)}function Uo(e,t){if(t.im===0&&Number.isInteger(t.re)&&Math.abs(t.re)<=100){let o=Math.abs(t.re),a=new v(1,0),l=e;for(;o>0;)o&1&&(a=pi(a,l)),o>>=1,o&&(l=pi(l,l));return t.re<0?mi(new v(1,0),a):a}if(t.re===0&&t.im===0)return new v(1,0);if(e.re===0&&e.im===0){if(t.im!==0||t.re<0)throw c("ZeroDivisionError","zero to a negative or complex power");return new v(0,0)}const n=Math.hypot(e.re,e.im),r=Math.atan2(e.im,e.re);let s=Math.pow(n,t.re),i=r*t.re;return t.im!==0&&(s/=Math.exp(r*t.im),i+=t.im*Math.log(n)),new v(s*Math.cos(i),s*Math.sin(i))}function Ef(e,t,n){const r=Vo(t),s=Vo(n);switch(e){case"+":return new v(r.re+s.re,r.im+s.im);case"-":return new v(r.re-s.re,r.im-s.im);case"*":return pi(r,s);case"/":return mi(r,s);case"**":return Uo(r,s)}return Z}const Wo={"+":"add","-":"sub","*":"mul","/":"truediv","//":"floordiv","%":"mod","**":"pow","@":"matmul","&":"and","|":"or","^":"xor","<<":"lshift",">>":"rshift"};function ze(e,t,n){const r=typeof t,s=typeof n;if((r==="bigint"||r==="boolean")&&(s==="bigint"||s==="boolean")){const i=R(t),o=R(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0n)throw c("ZeroDivisionError","division by zero");return bf(i,o);case"//":if(o===0n)throw c("ZeroDivisionError","integer division or modulo by zero");return ss(i,o);case"%":if(o===0n)throw c("ZeroDivisionError","integer modulo by zero");return is(i,o);case"**":return xf(i,o);case"&":return r==="boolean"&&s==="boolean"?t&&n:i&o;case"|":return r==="boolean"&&s==="boolean"?t||n:i|o;case"^":return r==="boolean"&&s==="boolean"?t!==n:i^o;case"<<":if(o<0n)throw c("ValueError","negative shift count");if(o>4000000n)throw c("MemoryError","shift too large");return i<<o;case">>":if(o<0n)throw c("ValueError","negative shift count");return i>>o}}else if((r==="number"||r==="bigint"||r==="boolean")&&(s==="number"||s==="bigint"||s==="boolean")){const i=st(t),o=st(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0)throw c("ZeroDivisionError","float division by zero");return i/o;case"//":if(o===0)throw c("ZeroDivisionError","float floor division by zero");return wf(i,o);case"%":if(o===0)throw c("ZeroDivisionError","float modulo by zero");return yf(i,o);case"**":{if(i===0&&o<0)throw c("ZeroDivisionError","zero to a negative power");if(i<0&&!Number.isInteger(o)&&Number.isFinite(o))return Uo(new v(i,0),new v(o,0));const a=Math.pow(i,o);if(!Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o))throw c("OverflowError","(34, 'Numerical result out of range')");return i===1||o===0?1:a}}}else if(r==="string"&&s==="string"&&e==="+")return t+n;return kf(e,t,n)}function kf(e,t,n){if(ne(t)||ne(n)){const i=Nf(e,t,n);if(i!==Z)return i}const r=typeof t,s=typeof n;switch(e){case"+":if(Array.isArray(t)&&Array.isArray(n))return t.concat(n);if(t instanceof b&&n instanceof b)return new b(t.items.concat(n.items));if(t instanceof O&&n instanceof O)return new O(t.a.concat(n.a),t.mut);if(r==="string")throw c("TypeError",`can only concatenate str (not "${I(n)}") to str`);if(Array.isArray(t))throw c("TypeError",`can only concatenate list (not "${I(n)}") to list`);if(t instanceof b)throw c("TypeError",`can only concatenate tuple (not "${I(n)}") to tuple`);break;case"*":{const i=r==="string"||Array.isArray(t)||t instanceof b||t instanceof O,o=s==="string"||Array.isArray(n)||n instanceof b||n instanceof O;if(i&&oe(n))return di(t,R(n));if(o&&oe(t))return di(n,R(t));if(i&&!(n instanceof v)&&!ne(n))throw c("TypeError",`can't multiply sequence by non-int of type '${I(n)}'`);if(o&&!(t instanceof v)&&!ne(t))throw c("TypeError",`can't multiply sequence by non-int of type '${I(t)}'`);break}case"%":if(r==="string")return Za(t,n);if(t instanceof O)return new O(Array.from(Za(ke(t.a),n,!0),i=>i.charCodeAt(0)&255),t.mut);break;case"|":case"&":case"-":case"^":{const i=er(t),o=er(n);if(i&&o)return Ff(e,i,o,t instanceof j?t.frozen:!1);if(e==="|"&&t instanceof $&&n instanceof $){const a=Fn(t);for(const l of n.m.values())se(a,l[0],l[1]);return a}if(e==="|"&&Go(t)&&Go(n))return new _t([...t instanceof _t?t.args:[t],...n instanceof _t?n.args:[n]]);break}}if(t instanceof v&&(Ke(n)||n instanceof v)||n instanceof v&&Ke(t)){const i=Ef(e,t,n);if(i!==Z)return i;throw c("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${I(t)}' and '${I(n)}'`)}throw c("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${I(t)}' and '${I(n)}'`)}const Go=e=>e instanceof V||e===null||e instanceof _t||e instanceof Ze;function er(e){if(e instanceof j)return e;if(e instanceof Re&&e.kind!=="values"){const t=new j(!1);return sr(t,e),t}return null}function Nf(e,t,n){const r="__"+Wo[e]+"__",s="__r"+Wo[e]+"__",i=Se(t),o=Se(n),a=i.user?F(i,r):void 0;let l=o!==i&&o.user?F(o,s):void 0;if(l!==void 0&&a!==void 0&&ce(o,i)){const f=C(l,n,[t]);if(f!==Z)return f;l=void 0}if(a!==void 0){const f=C(a,t,[n]);if(f!==Z)return f}if(l!==void 0){const f=C(l,n,[t]);if(f!==Z)return f}return Z}function tr(e,t){const n=typeof t;if(e==="not")return!L(t);if(e==="-"){if(n==="bigint"||n==="number")return-t;if(n==="boolean")return t?-1n:0n;if(t instanceof v)return new v(-t.re,-t.im)}else if(e==="+"){if(Ke(t))return R(t);if(t instanceof v)return t}else if(oe(t))return~R(t);if(ne(t)){const r=F(t.cls,e==="-"?"__neg__":e==="+"?"__pos__":"__invert__");if(r!==void 0)return C(r,t,[])}throw c("TypeError",`bad operand type for unary ${e}: '${I(t)}'`)}function Me(e,t){if(e===t)return!0;const n=typeof e,r=typeof t;return n==="object"&&e!==null||r==="object"&&t!==null?If(e,t):n==="string"||r==="string"?!1:Ke(e)&&Ke(t)?R(e)==R(t):!1}function fn(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n]&&!Me(e[n],t[n]))return!1;return!0}function If(e,t){if(ne(e)||ne(t)){const n=hi("==",e,t);if(n!==Z)return L(n)}if(Array.isArray(e))return Array.isArray(t)&&fn(e,t);if(e instanceof b)return t instanceof b&&fn(e.items,t.items);if(e instanceof $){if(!(t instanceof $)||e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=lt(t,n[0]);if(r===void 0||r!==n[1]&&!Me(n[1],r))return!1}return!0}if(e instanceof j||e instanceof Re){const n=er(e),r=er(t);return!n||!r?e instanceof Re&&t instanceof Re&&e.kind==="values"?e===t:!1:n.m.size===r.m.size&&cn(n,r)}if(e instanceof ye){if(!(t instanceof ye))return!1;const n=e.length;return n!==t.length?!1:n===0n||e.start===t.start&&(n===1n||e.step===t.step)}if(e instanceof v||t instanceof v){const n=e instanceof v?e:Ke(e)?new v(st(e),0):null,r=t instanceof v?t:Ke(t)?new v(st(t),0):null;return!!n&&!!r&&n.re===r.re&&n.im===r.im}return e instanceof O?t instanceof O&&fn(e.a,t.a):e instanceof we?t instanceof we&&Me(e.start,t.start)&&Me(e.stop,t.stop)&&Me(e.step,t.step):e instanceof He?t instanceof He&&e.self===t.self&&e.f===t.f:e instanceof ln?t instanceof ln&&e.self===t.self&&e.name===t.name:e instanceof Ze?t instanceof Ze&&e.origin===t.origin&&fn(e.args,t.args):!1}const Tf={"<":">",">":"<","<=":">=",">=":"<=","==":"==","!=":"!="},Ko={"<":"__lt__",">":"__gt__","<=":"__le__",">=":"__ge__","==":"__eq__","!=":"__ne__"};function hi(e,t,n){const r=Se(t),s=Se(n),i=Ko[e],o=Ko[Tf[e]];let a=s.user?F(s,o):void 0;if(a!==void 0&&s!==r&&ce(s,r)){const f=C(a,n,[t]);if(f!==Z)return f;a=void 0}const l=r.user?F(r,i):void 0;if(l!==void 0){const f=C(l,t,[n]);if(f!==Z)return f}if(a!==void 0){const f=C(a,n,[t]);if(f!==Z)return f}if(e==="!="&&l===void 0){const f=r.user?F(r,"__eq__"):void 0;if(f!==void 0){const u=C(f,t,[n]);if(u!==Z)return!L(u)}}return Z}function Sf(e,t){if(ne(e)||ne(t)){const n=hi("!=",e,t);if(n!==Z)return L(n)}return!Me(e,t)}function os(e,t,n){return e==="<"?t<n:e==="<="?t<=n:e===">"?t>n:t>=n}function nr(e,t,n){const r=typeof t,s=typeof n;return(r==="bigint"||r==="number")&&(s==="bigint"||s==="number")||r==="string"&&s==="string"?os(e,t,n):Ke(t)&&Ke(n)?os(e,R(t),R(n)):Af(e,t,n)}function Af(e,t,n){if(ne(t)||ne(n)){const i=hi(e,t,n);if(i!==Z)return L(i)}if(Array.isArray(t)&&Array.isArray(n))return $n(e,t,n);if(t instanceof b&&n instanceof b)return $n(e,t.items,n.items);if(t instanceof O&&n instanceof O)return $n(e,t.a,n.a);const r=t instanceof j||t instanceof Re&&t.kind!=="values"?er(t):null,s=r&&(n instanceof j||n instanceof Re&&n.kind!=="values")?er(n):null;if(r&&s){const i=r.m.size,o=s.m.size;switch(e){case"<=":return i<=o&&cn(r,s);case"<":return i<o&&cn(r,s);case">=":return i>=o&&cn(s,r);case">":return i>o&&cn(s,r)}}throw c("TypeError",`'${e}' not supported between instances of '${I(t)}' and '${I(n)}'`)}function $n(e,t,n){const r=Math.min(t.length,n.length);for(let s=0;s<r;s++)if(t[s]!==n[s]&&!Me(t[s],n[s]))return nr(e,t[s],n[s]);return os(e,t.length,n.length)}function as(e,t){return e===t?!0:typeof e==typeof t&&(typeof e=="bigint"||typeof e=="number")&&e===t}function On(e,t){if(typeof e=="string"){if(typeof t!="string")throw c("TypeError",`'in <string>' requires string as left operand, not ${I(t)}`);return e.includes(t)}if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__contains__");if(n!==void 0)return L(C(n,e,[t]));if(F(e.cls,"__iter__")!==void 0||e instanceof re)return ls(e,t)}if(Array.isArray(e)){for(let n=0;n<e.length;n++)if(e[n]===t||Me(t,e[n]))return!0;return!1}if(e instanceof b){for(const n of e.items)if(n===t||Me(t,n))return!0;return!1}if(e instanceof $)return _s(e,t);if(e instanceof j)return ms(e,t);if(e instanceof ye){if(!Ke(t))return ls(e,t);let n=R(t);if(typeof n=="number"){if(!Number.isInteger(n))return!1;n=BigInt(n)}const{start:r,stop:s,step:i}=e;return(i>0n?n<r||n>=s:n>r||n<=s)?!1:(n-r)%i===0n}if(e instanceof Re){if(e.kind==="keys")return _s(e.d,t);if(e.kind==="items"){if(!(t instanceof b)||t.items.length!==2)return!1;const n=lt(e.d,t.items[0]);return n!==void 0&&Me(n,t.items[1])}return ls(e,t)}if(e instanceof O){if(oe(t))return e.a.includes(Number(R(t)));if(t instanceof O)return ke(e.a).includes(ke(t.a));throw c("TypeError",`a bytes-like object is required, not '${I(t)}'`)}return ls(e,t)}function ls(e,t){const n=W(e);for(let r=n();r!==E;r=n())if(pe(),r===t||Me(t,r))return!0;return!1}function Sr(e,t,n){switch(e){case"==":return Me(t,n);case"!=":return Sf(t,n);case"in":return On(n,t);case"not in":return!On(n,t);case"is":return as(t,n);case"is not":return!as(t,n)}return nr(e,t,n)}function L(e){switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0;case"undefined":return!1}if(e===null)return!1;if(e.cls){const t=F(e.cls,"__bool__");if(t!==void 0){const r=C(t,e,[]);if(typeof r!="boolean")throw c("TypeError",`__bool__ should return bool, returned ${I(r)}`);return r}if(F(e.cls,"__len__")!==void 0)return ct(e)>0n}return Array.isArray(e)?e.length>0:e instanceof b?e.items.length>0:e instanceof $||e instanceof j?e.m.size>0:e instanceof ye?e.length>0n:e instanceof v?e.re!==0||e.im!==0:e instanceof O?e.a.length>0:e instanceof Re?e.d.m.size>0:!0}let un=0,Zt=0;const fs=(1n<<61n)-1n;function Ar(e){Zt=e>>>0,un=Math.floor(e/4294967296)>>>0}function gi(e){const t=BigInt.asUintN(64,e);Zt=Number(t&0xffffffffn),un=Number(t>>32n)}const $r=()=>BigInt.asIntN(64,BigInt(un)<<32n|BigInt(Zt));function yi(e){let t=qt(e)%fs;return e<0n&&(t=-t),t===-1n?-2n:t}const Je=new DataView(new ArrayBuffer(8));function wi(e){Je.setFloat64(0,e);const t=Je.getUint32(0),n=Je.getUint32(4),r=t>>>20&2047;let s=BigInt(t&1048575)*4294967296n+BigInt(n);return r&&(s+=1n<<52n),[e<0?-s:s,(r||1)-1075]}function bi(e){if(Number.isInteger(e))return Math.abs(e)<9007199254740992?BigInt(e===-1?-2:e):yi(BigInt(e));if(!Number.isFinite(e))return Number.isNaN(e)?0n:e>0?314159n:-314159n;const[t,n]=wi(e);let r=qt(t)%fs*((1n<<BigInt((n%61+61)%61))%fs)%fs;return e<0&&(r=-r),r===-1n?-2n:r}function Yo(e){let t=2166136261,n=2538058380;for(let r=0;r<e.length;r++){const s=e.charCodeAt(r);t=Math.imul(t^s,16777619),n=Math.imul(n^s,1540483477),n^=n>>>15}Zt=t>>>0,un=n>>>0,Zt===4294967295&&un===4294967295&&(Zt=4294967294)}let xi=0,Ei=0;function Ho(e,t,n,r){const s=t&65535,i=t>>>16,o=r&65535,a=r>>>16,l=s*a+i*o,f=s*o+l%65536*65536;Ei=f>>>0,xi=i*a+Math.floor(l/65536)+Math.floor(f/4294967296)+Math.imul(e,r)+Math.imul(t,n)>>>0}function us(e){let t=668265263,n=374761413;for(let i=0;i<e.length;i++){ki(e[i]),Ho(un,Zt,3266489917,668265295);const o=n+Ei;n=o>>>0,t=t+xi+(o>4294967295?1:0)>>>0;const a=(t<<31|n>>>1)>>>0,l=(n<<31|t>>>1)>>>0;Ho(a,l,2654435761,2246822535),t=xi,n=Ei}const r=(375633078^e.length)>>>0,s=n+r;n=s>>>0,t=t+668265263+(s>4294967295?1:0)>>>0,t===4294967295&&n===4294967295&&(t=0,n=1546275796),un=t,Zt=n}function $f(e){const t=(1n<<64n)-1n,n=s=>(s^89869747n^s<<16n&t)*3644798167n&t;let r=0n;for(const s of e.m.values())r^=n(BigInt(s[1])<<32n|BigInt(s[2]));return r^=(BigInt(e.m.size)+1n)*1927868237n&t,r^=r>>11n^r>>25n,r=r*69069n+907133923n&t,r===t&&(r=590923713n),BigInt.asIntN(64,r)}function ki(e){switch(typeof e){case"bigint":if(e>=-9007199254740991n&&e<=9007199254740991n){const t=Number(e);Ar(t===-1?-2:t);return}gi(yi(e));return;case"boolean":Ar(e?1:0);return;case"number":if(Number.isInteger(e)&&Math.abs(e)<9007199254740992){Ar(e===-1?-2:e);return}gi(bi(e));return;case"string":Yo(e);return;case"undefined":Ar(4238894112);return}if(e===null){Ar(4238894112);return}if(e instanceof b&&!(e.cls&&F(e.cls,"__hash__")!==void 0)){us(e.items);return}gi(Mn(e))}function Mn(e){if(typeof e!="object"||e===null||e instanceof b&&!e.cls)return ki(e),$r();if(e.cls){const t=Ne(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${I(e)}'`);if(t!==void 0&&!t.dflt){let n=C(t,e,[]);if(!oe(n))throw c("TypeError","__hash__ method should return an integer");return n=R(n),n>=-(2n**63n)&&n<2n**63n&&n!==-1n?n:yi(n)}if(F(e.cls,"__eq__")!==void 0)throw c("TypeError",`unhashable type: '${I(e)}'`);if(e instanceof b)return us(e.items),$r()}if(Array.isArray(e)||e instanceof $||e instanceof j&&!e.frozen||e instanceof O&&e.mut||e instanceof we)throw c("TypeError",`unhashable type: '${I(e)}'`);if(e instanceof j)return $f(e);if(e instanceof v){const t=(1n<<64n)-1n;let n=BigInt.asUintN(64,bi(e.re))+1000003n*BigInt.asUintN(64,bi(e.im))&t;return n=BigInt.asIntN(64,n),n===-1n?-2n:n}return e instanceof O?(Yo(ke(e.a)),$r()):e instanceof ye?(us([e.length,e.start,e.step]),$r()):BigInt(an(e))*1000003n%2305843009213693951n}const cs=Symbol("custom");function Ni(e){switch(typeof e){case"bigint":return e;case"string":return e.charCodeAt(0)===0?"\0"+e:e;case"boolean":return e?1n:0n;case"number":return Number.isInteger(e)?BigInt(e):"\0f"+e;case"undefined":return"\0N"}return e===null?"\0N":e instanceof b&&!e.cls?Zo(e.items):Of(e)}function Zo(e){let t="\0t";for(let n=0;n<e.length;n++){const r=Ni(e[n]);if(typeof r=="bigint")t+="i"+r+";";else if(typeof r=="string")t+="s"+r.length+":"+r;else return cs}return t}function Of(e){if(e.cls){const t=Ne(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${I(e)}'`);return t!==void 0&&!t.dflt||F(e.cls,"__eq__")!==void 0?(Mn(e),cs):e instanceof b?Zo(e.items):"\0o"+an(e)}if(Array.isArray(e)||e instanceof $||e instanceof j&&!e.frozen||e instanceof O&&e.mut||e instanceof we)throw c("TypeError",`unhashable type: '${I(e)}'`);if(e instanceof j){const t=[];for(const n of e.m.values()){const r=n[4];if(typeof r=="symbol")return cs;t.push(typeof r=="bigint"?"i"+r+";":"s"+r.length+":"+r)}return"\0F"+t.sort().join("")}if(e instanceof v)return e.im===0?Ni(e.re):"\0c"+e.re+","+e.im;if(e instanceof O)return"\0b"+ke(e.a);if(e instanceof ye){const t=e.length;return"\0r"+t+(t===0n?"":t===1n?","+e.start:","+e.start+","+e.step)}return e instanceof He?"\0m"+an(e.self)+","+an(e.f):"\0o"+an(e)}function Mf(e,t,n){const r="\0h"+Mn(t)+"#",s=e.hc||(e.hc=new Map),i=s.has(r)?s.get(r):-1;let o=-1;for(let a=0;a<=i;a++){const l=e.get(r+a);if(l===void 0){o<0&&(o=a);continue}if(l[0]===t||Me(l[0],t))return r+a}return n?(o<0&&(o=i+1,s.set(r,o)),r+o):null}function At(e,t,n){const r=Ni(t);return r===cs?Mf(e,t,n):r}function lt(e,t){const n=e.m.get(At(e.m,t,!1));return n===void 0?void 0:n[1]}function _s(e,t){return e.m.has(At(e.m,t,!1))}function se(e,t,n){const r=At(e.m,t,!0),s=e.m.get(r);s!==void 0?s[1]=n:e.m.set(r,[t,n])}function rr(e,t){const n=At(e.m,t,!1);return n!==null&&e.m.delete(n)}function Fn(e){const t=new $;for(const n of e.m.values())se(t,n[0],n[1]);return t}function Or(e){const t=new $;for(const[n,r]of e)se(t,n,r);return t}const Lt={dummy:!0};function Xo(e,t,n,r){let s=r&t,i=n,o=r,a=-1;for(;;){const l=s+9<=t?s+9:s;for(let f=s;f<=l;f++){const u=e[f];if(u===null)return a>=0?a:f;u===Lt&&a<0&&(a=f)}o=(o>>>5|i<<27)>>>0,i>>>=5,s=s*5+1+o&t}}function ds(e,t){let n=8;for(;n<=t;)n*=2;const r=e.t,s=new Array(n).fill(null),i=n-1;for(let o=0;o<r.length;o++){const a=r[o];if(a!==null&&a!==Lt){const l=Xo(s,i,a[1],a[2]);s[l]=a,a[3]=l}}e.t=s,e.mask=i,e.fill=e.m.size}function Jo(e,t,n,r,s){const i=Xo(e.t,e.mask,r,s),o=e.t[i]===Lt,a=[t,r,s,i,n];e.t[i]=a,e.m.set(n,a),o||(e.fill++,e.fill*5>=e.mask*3&&ds(e,e.m.size>5e4?e.m.size*2:e.m.size*4))}function Xt(e,t){const n=At(e.m,t,!0);return e.m.has(n)?!1:(ki(t),Jo(e,t,n,un,Zt),!0)}function ps(e,t){const n=typeof t[4]=="string"&&t[4].startsWith("\0h")?At(e.m,t[0],!0):t[4];return e.m.has(n)?!1:(Jo(e,t[0],n,t[1],t[2]),!0)}const ms=(e,t)=>e.m.has(At(e.m,t,!1));function Ii(e,t){return e.m.has(typeof t[4]=="string"&&t[4].startsWith("\0h")?At(e.m,t[0],!1):t[4])}function Ti(e,t){const n=e.m.get(t);return n===void 0?!1:(e.t[n[3]]=Lt,e.m.delete(t),!0)}const Si=(e,t)=>Ti(e,At(e.m,t,!1));function Mr(e){e.m.clear(),e.t=[null,null,null,null,null,null,null,null],e.mask=7,e.fill=0}function Fr(e){const t=[];for(const n of e.t)n!==null&&n!==Lt&&t.push(n);return t}const Ai=e=>Fr(e).map(t=>t[0]);function Cr(e,t){const n=t.m.size;if(!(t===e||n===0)){if((e.fill+n)*5>=e.mask*3&&ds(e,(e.m.size+n)*2),e.fill===0&&e.mask===t.mask&&t.fill===n&&!t.m.hc){for(let r=0;r<=t.mask;r++){const s=t.t[r];if(s!==null){const i=[s[0],s[1],s[2],r,s[4]];e.t[r]=i,e.m.set(s[4],i)}}e.fill=n;return}for(let r=0;r<=t.mask;r++){const s=t.t[r];s!==null&&s!==Lt&&ps(e,s)}}}function sr(e,t){if(t instanceof j){Cr(e,t);return}if(t instanceof $){const r=t.m.size;(e.fill+r)*5>=e.mask*3&&ds(e,(e.m.size+r)*2);for(const s of t.m.values())Xt(e,s[0]);return}const n=W(t);for(let r=n();r!==E;r=n())pe(),Xt(e,r)}function Bt(e,t){const n=new j(t);return Cr(n,e),n}function Cn(e,t){const n=new j(t);return sr(n,e),n}function cn(e,t){for(const n of e.m.values())if(!Ii(t,n))return!1;return!0}function vr(e,t,n){const r=new j(n);if(e===t)return Bt(e,n);if(t instanceof j){let i=e,o=t;if(o.m.size>i.m.size){const a=i;i=o,o=a}for(const a of Fr(o))Ii(i,a)&&ps(r,a);return r}const s=W(t);for(let i=s();i!==E&&!(ms(e,i)&&(Xt(r,i),r.m.size>=e.m.size));i=s());return r}function hs(e,t){if(e===t){Mr(e);return}if(t instanceof j){const n=t.m.size>>3>e.m.size?vr(e,t,!1):t;for(const r of Fr(n))Ti(e,typeof r[4]=="string"&&r[4].startsWith("\0h")?At(e.m,r[0],!1):r[4])}else{const n=W(t);for(let r=n();r!==E;r=n())Si(e,r)}e.fill-e.m.size>e.mask>>2&&ds(e,e.m.size>5e4?e.m.size*2:e.m.size*4)}function Qo(e,t,n){const r=t instanceof j||t instanceof $?t.m.size:-1;if(r<0||e.m.size>>2>r){const o=Bt(e,n);return hs(o,t),o}const s=new j(n),i=t instanceof j?t:Cn(t,!1);for(const o of Fr(e))Ii(i,o)||ps(s,o);return s}function gs(e,t){if(e===t){Mr(e);return}const n=t instanceof j?t:Cn(t,!1);for(const r of Fr(n)){const s=typeof r[4]=="string"&&r[4].startsWith("\0h")?At(e.m,r[0],!1):r[4];Ti(e,s)||ps(e,r)}}function Ff(e,t,n,r){switch(e){case"|":{const s=Bt(t,r);return Cr(s,n),s}case"&":return vr(t,n,r);case"-":return Qo(t,n,r);case"^":{const s=Bt(n,r);return gs(s,t),s}}return Z}function Cf(e){if(!e.m.size)throw mt("pop from an empty set");let t=e.finger&e.mask;for(;e.t[t]===null||e.t[t]===Lt;)t++,t>e.mask&&(t=0);const n=e.t[t];return e.t[t]=Lt,e.m.delete(n[4]),e.finger=t+1,n[0]}function ea(e,t){if(!t||e.length<3){const r=new j(!1);for(const s of e)Xt(r,s);return r}const n=new j(!0);for(const r of e)Xt(n,r);return Bt(n,!1)}function W(e){if(Array.isArray(e)&&!e.cls){let t=0;return()=>t<e.length?e[t++]:E}if(typeof e=="string"){const t=Yt(e);let n=0;return t?()=>n<t.length?t[n++]:E:()=>n<e.length?e[n++]:E}if(e!==null&&typeof e=="object"){if(e.cls){const t=vf(e);if(t)return t}if(Array.isArray(e)){let t=0;return()=>t<e.length?e[t++]:E}if(e instanceof b){const t=e.items;let n=0;return()=>n<t.length?t[n++]:E}if(e instanceof ye){let t=e.start;const{stop:n,step:r}=e;if(r===1n&&t>=-9007199254740991n&&n<=9007199254740991n){let s=Number(t);const i=Number(n);return()=>s<i?BigInt(s++):E}return r>0n?()=>{if(t<n){const s=t;return t+=r,s}return E}:()=>{if(t>n){const s=t;return t+=r,s}return E}}if(e instanceof he)return e.next;if(e instanceof Ue)return()=>uu(e);if(e instanceof $)return $i(e.m,0,"dictionary");if(e instanceof j){const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==Lt)return s[0]}return E}}if(e instanceof Re)return $i(e.d.m,e.kind==="keys"?0:e.kind==="values"?1:2,"dictionary");if(e instanceof O){const t=e.a;let n=0;return()=>n<t.length?BigInt(t[n++]):E}if(e instanceof V&&e.iterMembers){const t=e.iterMembers();let n=0;return()=>n<t.length?t[n++]:E}}throw c("TypeError",`'${I(e)}' object is not iterable`)}function $i(e,t,n){const r=e.values(),s=e.size;return()=>{if(e.size!==s)throw c("RuntimeError",`${n} changed size during iteration`);const i=r.next();return i.done?E:t===0?i.value[0]:t===1?i.value[1]:new b([i.value[0],i.value[1]])}}function vf(e){const t=F(e.cls,"__iter__");if(t!==void 0){const n=C(t,e,[]);if(n===e&&!F(e.cls,"__next__"))throw c("TypeError",`iter() returned non-iterator of type '${I(n)}'`);if(!ne(n))return W(n);const r=F(n.cls,"__next__");if(r===void 0)throw c("TypeError",`iter() returned non-iterator of type '${I(n)}'`);return()=>{try{return C(r,n,[])}catch(s){if(s instanceof ue&&Br(s))return E;throw s}}}if(e instanceof re){const n=F(e.cls,"__getitem__");if(n!==void 0){let r=0n;return()=>{try{return C(n,e,[r++])}catch(s){if(s instanceof ue&&(Ve(s,p.IndexError)||Br(s)))return E;throw s}}}throw c("TypeError",`'${I(e)}' object is not iterable`)}return null}function P(e){if(Array.isArray(e)&&!e.cls)return e.slice();if(e instanceof b&&!e.cls)return e.items.slice();const t=W(e),n=[];for(let r=t();r!==E;r=t())pe(),n.push(r);return n}function $t(e){return Array.isArray(e)&&!e.cls?e:e instanceof b&&!e.cls?e.items:P(e)}const ke=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode.apply(null,e.slice(n,n+8192));return t},ta=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),Df=["**=","//=",">>=","<<=","..."],qf=["**","//","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","@=","->","<<",">>",":=","<>"],Lf="+-*/%<>=()[]{},:.;@&|^~!",na=/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y,ys=/[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/y,ra=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),Bf=new Set(["<",">","==",">=","<=","!="]),Rf={BULLET:"•","DEGREE SIGN":"°","EM DASH":"—","EN DASH":"–","HORIZONTAL ELLIPSIS":"…","NO-BREAK SPACE":" ","MULTIPLICATION SIGN":"×","DIVISION SIGN":"÷","PLUS-MINUS SIGN":"±",INFINITY:"∞","SQUARE ROOT":"√","NOT EQUAL TO":"≠","LESS-THAN OR EQUAL TO":"≤","GREATER-THAN OR EQUAL TO":"≥","ALMOST EQUAL TO":"≈","GREEK SMALL LETTER PI":"π","GREEK SMALL LETTER ALPHA":"α","GREEK SMALL LETTER BETA":"β","GREEK SMALL LETTER THETA":"θ","GREEK CAPITAL LETTER DELTA":"Δ","GREEK CAPITAL LETTER SIGMA":"Σ","GREEK CAPITAL LETTER OMEGA":"Ω","MICRO SIGN":"µ","COPYRIGHT SIGN":"©","REGISTERED SIGN":"®","TRADE MARK SIGN":"™","EURO SIGN":"€","POUND SIGN":"£","YEN SIGN":"¥","CENT SIGN":"¢","SECTION SIGN":"§","PILCROW SIGN":"¶","MIDDLE DOT":"·","CHECK MARK":"✓","HEAVY CHECK MARK":"✔","BALLOT X":"✗","BLACK STAR":"★","WHITE STAR":"☆","BLACK HEART SUIT":"♥",SNOWMAN:"☃","WHITE SMILING FACE":"☺","RIGHTWARDS ARROW":"→","LEFTWARDS ARROW":"←","UPWARDS ARROW":"↑","DOWNWARDS ARROW":"↓","FULL BLOCK":"█","LIGHT SHADE":"░","BOX DRAWINGS LIGHT HORIZONTAL":"─","BOX DRAWINGS LIGHT VERTICAL":"│","LATIN SMALL LETTER E WITH ACUTE":"é","LATIN SMALL LETTER A WITH GRAVE":"à","LATIN SMALL LETTER N WITH TILDE":"ñ","LATIN SMALL LETTER SHARP S":"ß","GRINNING FACE":"😀","THUMBS UP SIGN":"👍",FIRE:"🔥",SPARKLES:"✨","PARTY POPPER":"🎉",ROCKET:"🚀","RED APPLE":"🍎","ROBOT FACE":"🤖",SPACE:" ","LINE FEED":`
`,"CHARACTER TABULATION":"	",NULL:"\0",SNAKE:"🐍","HEAVY BLACK HEART":"❤"};function ws(e,t,n){const r=o=>c("SyntaxError",`(unicode error) can't decode ${o}`,n);let s="";for(let o=0;o<e.length;o++){const a=e[o];if(a!=="\\"){if(t&&a.charCodeAt(0)>127)throw c("SyntaxError","bytes can only contain ASCII literal characters",n);s+=a;continue}const l=e[++o];switch(l){case`
`:break;case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"\\":s+="\\";break;case"'":s+="'";break;case'"':s+='"';break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"x":{const f=e.substr(o+1,2);if(!/^[0-9a-fA-F]{2}$/.test(f))throw r("a truncated \\xXX escape");s+=String.fromCharCode(parseInt(f,16)),o+=2;break}case"u":case"U":{if(t){s+="\\"+l;break}const f=l==="u"?4:8,u=e.substr(o+1,f);if(!new RegExp(`^[0-9a-fA-F]{${f}}$`).test(u))throw r(`a truncated \\${l} escape`);const _=parseInt(u,16);if(_>1114111)throw r("an illegal Unicode character");s+=String.fromCodePoint(_),o+=f;break}case"N":{if(t){s+="\\N";break}const f=/^\{([^}]*)\}/.exec(e.slice(o+1));if(!f)throw r("a malformed \\N character escape");const u=Rf[f[1].toUpperCase()];if(u===void 0)throw r(`the character name '${f[1]}' (this game knows only common names)`);s+=u,o+=f[0].length;break}default:if(l>="0"&&l<="7"){let f=o,u=0;for(;f<e.length&&f<o+3&&e[f]>="0"&&e[f]<="7";)u=u*8+(e.charCodeAt(f++)-48);s+=String.fromCharCode(u),o=f-1;break}s+="\\"+(l===void 0?"":l)}}if(!t)return s;const i=[];for(let o=0;o<s.length;o++)i.push(s.charCodeAt(o)&255);return i}function Dr(e){e=e.replace(/\r\n?/g,`
`).replace(/\t/g,"    ").replace(/ /g," ").replace(/[“”]/g,'"').replace(/[‘’]/g,"'"),e.endsWith(`
`)||(e+=`
`);const t=[],n=[0],r=[],s=e.length;let i=0,o=1,a=!0;const l=(g,y,N=o)=>t.push({type:g,value:y,line:N}),f=(g,y=o)=>c("SyntaxError",g,y),u=g=>c("SyntaxError","unterminated string literal (a closing quote is missing)",g);function _(){const g=e[i],y=e.substr(i,3)===g+g+g;for(i+=y?3:1;;){if(i>=s)throw u(o);const N=e[i];if(N==="\\"){i+=2;continue}if(y?e.substr(i,3)===g+g+g:N===g){i+=y?3:1;return}if(N===`
`){if(!y)throw u(o);o++}i++}}function d(g){const y=e[i],N=e.substr(i,3)===y+y+y,x=o,T=g.includes("r"),M=g.includes("f"),de=g.includes("b");i+=N?3:1;const Kt=i;let gt=0,An;for(;;){if(i>=s)throw u(x);const Ge=e[i];if(gt>0){if(Ge==='"'||Ge==="'"){_();continue}Ge==="{"||Ge==="["||Ge==="("?gt++:Ge==="}"||Ge==="]"||Ge===")"?gt--:Ge===`
`&&o++,i++;continue}if(N?e.substr(i,3)===y+y+y:Ge===y){An=e.slice(Kt,i),i+=N?3:1;break}if(Ge===`
`){if(!N)throw u(x);o++}if(Ge==="\\"){e[i+1]===`
`&&o++,i+=2;continue}if(M&&Ge==="{"){if(e[i+1]==="{"){i+=2;continue}gt=1}else if(M&&Ge==="}"&&e[i+1]==="}"){i+=2;continue}i++}M?l("FSTR",{text:An,raw:T},x):de?l("BYTES",T?Array.from(An,Ge=>Ge.charCodeAt(0)&255):ws(An,!0,x),x):l("STR",T?An:ws(An,!1,x),x)}for(;i<s;){if(a){a=!1;let T=0,M=i;for(;M<s&&(e[M]===" "||e[M]==="\f");)e[M]===" "&&T++,M++;if(M>=s){i=M;break}if(e[M]===`
`||e[M]==="#"){for(;M<s&&e[M]!==`
`;)M++;i=M+1,o++,a=!0;continue}if(e[M]==="\\"&&e[M+1]===`
`)i=M;else{const de=n[n.length-1];if(T>de)n.push(T),l("INDENT",T);else if(T<de){for(;T<n[n.length-1];)n.pop(),l("DEDENT",T);if(T!==n[n.length-1])throw c("IndentationError","unindent does not match any outer indentation level",o)}i=M;continue}}const g=e[i];if(g===`
`){r.length===0&&(l("NEWLINE",""),a=!0),i++,o++;continue}if(g===" "||g==="\f"){i++;continue}if(g==="#"){for(;i<s&&e[i]!==`
`;)i++;continue}if(g==="\\"){if(e[i+1]===`
`){i+=2,o++;continue}throw f("unexpected character after line continuation character")}if(g>="0"&&g<="9"||g==="."&&e[i+1]>="0"&&e[i+1]<="9"){na.lastIndex=i;const T=na.exec(e)[0];i+=T.length;const M=T.replace(/_/g,"");if((e[i]==="j"||e[i]==="J")&&!/[A-Za-z0-9_]/.test(e[i+1]||"")&&!/^0[xob]/i.test(M)){i++,l("IMAG",parseFloat(M));continue}ys.lastIndex=i;const de=ys.exec(e);if(de&&de.index===i&&!ta.has(de[0]))throw f(`invalid number '${T}${de[0]}' — did you forget a * between ${T} and ${de[0]}?`);if(/^0[xob]/i.test(M)){if(M.length<3)throw f(`invalid number '${T}'`);l("NUM",BigInt(M))}else if(/[.eE]/.test(M))l("NUM",parseFloat(M));else{if(M.length>1&&M[0]==="0"&&/[1-9]/.test(M))throw f("leading zeros in numbers are not allowed (write 7 instead of 07)");l("NUM",BigInt(M))}continue}if(/[A-Za-z_À-￿]/.test(g)){ys.lastIndex=i;const T=ys.exec(e)[0],M=e[i+T.length];if((M==='"'||M==="'")&&/^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(T)){i+=T.length,d(T.toLowerCase());continue}i+=T.length,l(ta.has(T)?"KW":"NAME",T);continue}if(g==='"'||g==="'"){d("");continue}let y=null;const N=e.substr(i,3),x=e.substr(i,2);if(Df.includes(N)?y=N:qf.includes(x)?y=x:Lf.includes(g)&&(y=g),!y)throw f(g==="$"||g==="?"||g==="`"?`invalid character '${g}' — Python doesn't use it`:`invalid character '${g}' in your code`);if(y==="<>")throw f("invalid syntax — use != for 'not equal'");if(y==="!")throw f("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");if("([{".includes(y))r.push({ch:y,line:o});else if(")]}".includes(y)){const T=r.pop(),M={")":"(","]":"[","}":"{"}[y];if(!T)throw f(`unmatched '${y}' — there is no opening bracket for it`);if(T.ch!==M)throw f(`closing bracket '${y}' does not match opening bracket '${T.ch}'${T.line!==o?" on line "+T.line:""}`)}l("OP",y),i+=y.length}if(r.length){const g=r[r.length-1];throw c("SyntaxError",`'${g.ch}' was never closed`,g.line)}const m=t[t.length-1];for(m&&m.type!=="NEWLINE"&&m.type!=="DEDENT"&&l("NEWLINE","");n.length>1;)n.pop(),l("DEDENT",0);return l("EOF",""),t}function sa(e,t,n){let r=0;for(;t<e.length;t++){const s=e[t];if(s==='"'||s==="'"){const i=e.substr(t,3)===s+s+s;for(t+=i?3:1;t<e.length&&!(i?e.substr(t,3)===s+s+s:e[t]===s);)t+=e[t]==="\\"?2:1;i&&(t+=2);continue}if("([{".includes(s))r++;else if(r>0&&")]}".includes(s))r--;else if(r===0&&n(s,t))return t}return-1}function ia(e,t,n){const r=[];let s=0,i="";const o=()=>{i&&(r.push(t?i:ws(i,!1,n)),i="")};for(;s<e.length;){const a=e[s];if(a==="\\"&&!t){if(e[s+1]==="N"&&e[s+2]==="{"){const l=e.indexOf("}",s);i+=e.slice(s,l+1),s=l+1;continue}i+=e.substr(s,2),s+=2;continue}if(a==="{"){if(e[s+1]==="{"){i+="{",s+=2;continue}const l=sa(e,s+1,x=>x==="}");if(l<0)throw c("SyntaxError","f-string: expecting '}'",n);const f=e.slice(s+1,l);let u=sa(f,0,(x,T)=>x===":"||x==="!"&&f[T+1]!=="=");u<0&&(u=f.length);let _=f.slice(0,u),d=f.slice(u),m="",g="";if(d[0]==="!"){if(m=d[1],!"rsa".includes(m||"?"))throw c("SyntaxError","f-string: invalid conversion character (use !r, !s or !a)",n);d=d.slice(2)}d[0]===":"&&(g=d.slice(1));let y="";const N=/^(.*[^=!<>])=(\s*)$/s.exec(_);if(N&&(y=_,_=N[1],!m&&!g&&(m="r")),!_.trim())throw c("SyntaxError","f-string: empty expression not allowed",n);y&&(i+=y),o(),r.push({e:oa(_,n),conv:m,spec:g.includes("{")?ia(g,t,n):t?g:ws(g,!1,n)}),s=l+1}else if(a==="}"){if(e[s+1]==="}"){i+="}",s+=2;continue}throw c("SyntaxError","f-string: single '}' is not allowed",n)}else i+=a,s++}return o(),r}function oa(e,t){const n=Dr("("+e+")");for(const i of n)i.line=t;const r=new bs(n),s=r.parseStarList(!0);if(r.tok.type!=="NEWLINE"&&r.tok.type!=="EOF")throw c("SyntaxError","f-string: invalid expression",t);return s}const aa=new Set(["Def","Lambda","Class","Comp"]);function _n(e){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){let n=!1;for(const r of e)_n(r)&&(n=!0);return n}if(e.k==="Yield"||e.k==="YieldFrom"||e.k==="Await")return _n(e.e),e.y=!0,!0;if(e.k==="Comp"){let n=!1;for(const r of e.gens)r.isAsync&&(n=!0),_n(r.iter)&&(n=!0),_n(r.ifs)&&(n=!0);return _n(e.elt)&&(n=!0),e.value&&_n(e.value)&&(n=!0),n&&e.kind!=="gen"?(e.y=!0,!0):!1}if(aa.has(e.k))return!1;let t=(e.k==="With"||e.k==="For")&&e.isAsync===!0;for(const n in e){if(n==="line"||n==="k"||n==="y")continue;const r=e[n];r&&typeof r=="object"&&_n(r)&&(t=!0)}return t&&e.k&&(e.y=!0),t}class bs{constructor(t){this.toks=t,this.i=0,this.loops=0,this.fns=[]}get tok(){return this.toks[this.i]}peek(t=1){return this.toks[Math.min(this.i+t,this.toks.length-1)]}next(){return this.toks[this.i++]}isOp(t){const n=this.tok;return n.type==="OP"&&n.value===t}isKw(t){const n=this.tok;return n.type==="KW"&&n.value===t}isName(t){const n=this.tok;return n.type==="NAME"&&n.value===t}isCompFor(){return this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for"}eatOp(t){return this.isOp(t)?(this.i++,!0):!1}eatKw(t){return this.isKw(t)?(this.i++,!0):!1}fail(t,n=this.tok){return c("SyntaxError",t,n.line)}expectOp(t,n){if(!this.eatOp(t))throw this.fail(n||`expected '${t}'`)}expectName(t="a name"){const n=this.tok;if(n.type==="NAME")return this.i++,n.value;throw n.type==="KW"?this.fail(`'${n.value}' is a Python keyword, so it can't be used as a name`):this.fail(`expected ${t} here`)}curFunc(){for(let t=this.fns.length-1;t>=0;t--)if(this.fns[t].kind!=="class")return this.fns[t];return null}describe(t){return t.type==="NEWLINE"?"the end of the line":t.type==="EOF"?"the end of the program":t.type==="STR"||t.type==="FSTR"||t.type==="BYTES"?"a string":t.type==="NUM"||t.type==="IMAG"?`the number ${t.value}`:`'${t.value}'`}unexpected(){const t=this.tok;return t.type==="INDENT"?c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line):t.type==="OP"&&t.value==="="?this.fail("invalid syntax — '=' stores a value; to compare two things use '=='"):t.type==="NAME"||t.type==="NUM"||t.type==="STR"||t.type==="FSTR"?this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`):this.fail(`invalid syntax near ${this.describe(t)}`)}parseProgram(){const t=[];for(;this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}t.push(...this.parseStatement())}return t}parseStatement(){const t=this.tok;if(t.type==="INDENT")throw c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line);if(t.type==="OP"&&t.value==="@")return[this.parseDecorated()];if(t.type==="KW")switch(t.value){case"if":return[this.parseIf()];case"while":return[this.parseWhile()];case"for":return[this.parseFor(!1)];case"def":return[this.parseDef([],!1)];case"class":return[this.parseClass([])];case"try":return[this.parseTry()];case"with":return[this.parseWith(!1)];case"async":{const n=this.peek();if(n.type==="KW"&&n.value==="def")return this.i++,[this.parseDef([],!0)];if(n.type==="KW"&&(n.value==="for"||n.value==="with")){const r=this.curFunc();if(!r||!r.async)throw this.fail(`'async ${n.value}' can only be used inside an 'async def' function`);return this.i++,[n.value==="for"?this.parseFor(!0):this.parseWith(!0)]}throw this.fail("'async' must be followed by def, for or with")}case"elif":case"else":throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);case"except":case"finally":throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`)}return t.type==="NAME"&&t.value==="match"&&this.isMatchStmt()?[this.parseMatch()]:this.parseSimpleLine()}isMatchStmt(){const t=this.peek();if((t.type==="NEWLINE"||t.type==="OP"&&"=.,)]}:".includes(t.value)&&t.value!=="("&&t.value!=="["&&t.value!=="{")&&!(t.type==="OP"&&(t.value==="("||t.value==="["||t.value==="{"||t.value==="-")))return!1;let n=this.i+1;for(;n<this.toks.length&&this.toks[n].type!=="NEWLINE"&&this.toks[n].type!=="EOF";)n++;const r=this.toks[n-1],s=this.toks[n+1],i=this.toks[n+2];return!!(r&&r.type==="OP"&&r.value===":"&&s&&s.type==="INDENT"&&i&&i.type==="NAME"&&i.value==="case")}parseSimpleLine(){const t=[this.parseSmall()];for(;this.eatOp(";")&&!(this.tok.type==="NEWLINE"||this.tok.type==="EOF");)t.push(this.parseSmall());if(this.tok.type==="NEWLINE")this.i++;else if(this.tok.type!=="EOF")throw this.unexpected();return t}dotted(t){let n=this.expectName(t);for(;this.eatOp(".");)n+="."+this.expectName(t);return n}parseSmall(){const t=this.tok,n=t.line;if(t.type==="KW")switch(t.value){case"pass":return this.i++,{k:"Pass",line:n};case"break":case"continue":if(this.i++,!this.loops)throw this.fail(`'${t.value}' can only be used inside a loop`,t);return{k:t.value==="break"?"Break":"Continue",line:n};case"return":{if(this.i++,!this.curFunc()||this.fns[this.fns.length-1].kind==="class")throw this.fail("'return' can only be used inside a function (def)",t);return{k:"Return",value:this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";")?null:this.parseStarList(!1),line:n}}case"global":case"nonlocal":{if(this.i++,t.value==="nonlocal"&&!this.curFunc())throw this.fail("nonlocal declaration not allowed at module level",t);const i=[this.expectName()];for(;this.eatOp(",");)i.push(this.expectName());return{k:t.value==="global"?"Global":"Nonlocal",names:i,line:n}}case"import":{this.i++;const i=[];do{const o=this.dotted("a module name"),a=this.eatKw("as")?this.expectName():null;i.push({name:o,as:a})}while(this.eatOp(","));return{k:"Import",names:i,line:n}}case"from":{this.i++;let i=0;for(;this.isOp(".")||this.isOp("...");)i+=this.tok.value.length,this.i++;const o=this.isKw("import")?"":this.dotted("a module name");if(!this.eatKw("import"))throw this.fail("expected 'import' (like: from math import sqrt)");const a=[];if(this.eatOp("*"))a.push({name:"*",as:null});else{const l=this.eatOp("(");do{if(l&&this.isOp(")"))break;const f=this.expectName(),u=this.eatKw("as")?this.expectName():null;a.push({name:f,as:u})}while(this.eatOp(","));l&&this.expectOp(")")}return{k:"ImportFrom",mod:o,level:i,names:a,line:n}}case"raise":{if(this.i++,this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Raise",exc:null,cause:null,line:n};const i=this.parseTest(),o=this.eatKw("from")?this.parseTest():null;return{k:"Raise",exc:i,cause:o,line:n}}case"del":{this.i++;const i=[];do{if(this.tok.type==="NEWLINE"||this.isOp(";"))break;const o=this.parseOr();this.checkDel(o),i.push(o)}while(this.eatOp(","));if(!i.length)throw this.fail("'del' needs something to delete (like: del a[0])");return{k:"Del",targets:i,line:n}}case"assert":{this.i++;const i=this.parseTest(),o=this.eatOp(",")?this.parseTest():null;return{k:"Assert",test:i,msg:o,line:n}}}if(t.type==="NAME"&&t.value==="type"&&this.peek().type==="NAME"&&this.peek(2).type==="OP"&&(this.peek(2).value==="="||this.peek(2).value==="[")){this.i++;const i=this.expectName(),o=this.isOp("[")?this.parseTypeParams():null;return this.expectOp("="),{k:"TypeAlias",name:i,tparams:o,value:this.parseTest(),line:n}}if(t.type==="NAME"&&t.value==="print"&&["STR","NAME","NUM","FSTR"].includes(this.peek().type))throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");const r=this.isKw("yield")?this.parseYield():this.parseStarList(!1);if(this.isOp("=")){const i=[r];for(;this.eatOp("=");)i.push(this.isKw("yield")?this.parseYield():this.parseStarList(!1));const o=i.pop();for(const a of i)this.checkTarget(a,!1,!0);if(o.k==="Starred")throw c("SyntaxError","can't use a starred expression here",o.line);return{k:"Assign",targets:i,value:o,line:n}}if(this.isOp(":")){if(r.k!=="Name"&&r.k!=="Attr"&&r.k!=="Index")throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");this.i++;const i=this.parseTest(),o=this.eatOp("=")?this.isKw("yield")?this.parseYield():this.parseStarList(!1):null;return{k:"AnnAssign",target:r,ann:i,value:o,line:n}}const s=this.tok;if(s.type==="OP"&&ra.has(s.value))return this.i++,this.checkTarget(r,!0),{k:"AugAssign",target:r,op:s.value.slice(0,-1),value:this.isKw("yield")?this.parseYield():this.parseStarList(!1),line:n};if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return{k:"Expr",e:r,line:n}}parseTypeParams(){this.expectOp("[");const t=[],n=new Set;for(;!this.isOp("]");){const r=this.eatOp("**")?"**":this.eatOp("*")?"*":"",s=this.expectName("a type parameter name");if(n.has(s))throw this.fail(`duplicate type parameter '${s}'`);n.add(s);const i={name:s,kind:r,bound:null,dflt:null};if(this.eatOp(":")){if(r)throw this.fail(`cannot use bound with ${r==="*"?"TypeVarTuple":"ParamSpec"}`);i.bound=this.parseTest()}if(this.eatOp("=")&&(r==="*"&&this.isOp("*")&&this.i++,i.dflt=this.parseTest()),t.push(i),!this.eatOp(","))break}if(!t.length)throw this.fail("Type parameter list cannot be empty");return this.expectOp("]","expected ']' to close the type parameters"),t}checkTarget(t,n,r){if(t.k==="Name"||t.k==="Index"||t.k==="Attr"){if(t.k==="Name"&&t.id==="__debug__")throw c("SyntaxError","cannot assign to __debug__",t.line);return}if(!n&&(t.k==="Tuple"||t.k==="List")){let s=0;for(const i of t.items)if(i.k==="Starred"){if(++s>1)throw c("SyntaxError","multiple starred expressions in assignment",t.line);this.checkTarget(i.e)}else this.checkTarget(i);return}throw t.k==="Starred"?c("SyntaxError","a starred assignment target must be in a list or tuple (like: a, *b = ...)",t.line):t.k==="Call"?c("SyntaxError","can't assign to a function call — did you mean '==' to compare?",t.line):t.k==="Num"||t.k==="Str"||t.k==="FStr"||t.k==="Bytes"||t.k==="Imag"||t.k==="Const"&&r?c("SyntaxError","can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)",t.line):t.k==="Const"?c("SyntaxError",`cannot assign to ${t.v===null?"None":t.v===!0?"True":t.v===!1?"False":"Ellipsis"}`,t.line):t.k==="Compare"?c("SyntaxError","can't assign to a comparison — did you mean '==' to compare?",t.line):n&&(t.k==="Tuple"||t.k==="List")?c("SyntaxError","'+=' and the like work on one variable at a time",t.line):c("SyntaxError","can't assign to this expression — maybe you meant '==' to compare?",t.line)}checkDel(t){if(!(t.k==="Name"||t.k==="Index"||t.k==="Attr")){if(t.k==="Tuple"||t.k==="List"){t.items.forEach(n=>this.checkDel(n));return}throw c("SyntaxError","can't delete this — 'del' works on names, items like a[0], and attributes",t.line)}}expectColon(t){if(!this.eatOp(":"))throw this.isOp("=")?this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)"):this.fail(`expected ':' at the end of the '${t}' line`)}parseBlock(t,n){if(this.expectColon(t),this.tok.type==="NEWLINE"){if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after '${t}' on line ${n} (add 4 spaces at the start of the next line)`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}r.push(...this.parseStatement())}return this.tok.type==="DEDENT"&&this.i++,r}return this.parseSimpleLine()}parseIf(){const t=this.next(),n=t.line;if(this.isOp(":"))throw this.fail(`the '${t.value}' needs a condition before the ':' (like: ${t.value} x > 0:)`);const r=this.parseNamed(),s=this.parseBlock(t.value,n);let i=[];if(this.isKw("elif"))i=[this.parseIf()];else if(this.isKw("else")){const o=this.next().line;if(!this.isOp(":"))throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");i=this.parseBlock("else",o)}return{k:"If",test:r,body:s,orelse:i,line:n}}parseLoopBody(t,n){this.loops++;try{return this.parseBlock(t,n)}finally{this.loops--}}parseLoopElse(){if(!this.isKw("else"))return[];const t=this.next().line;return this.parseBlock("else",t)}parseWhile(){const t=this.next().line;if(this.isOp(":"))throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");const n=this.parseNamed(),r=this.parseLoopBody("while",t);return{k:"While",test:n,body:r,orelse:this.parseLoopElse(),line:t}}parseFor(t){const n=this.next().line,r=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");const s=this.parseStarList(!1),i=this.parseLoopBody("for",n);return{k:"For",target:r,iter:s,body:i,orelse:this.parseLoopElse(),isAsync:t,line:n}}parseTargetList(){const t=[this.parseTargetItem()];let n=!1;for(;this.isOp(",")&&(n=!0,this.i++,!(this.isKw("in")||this.isOp("=")));)t.push(this.parseTargetItem());if(!n){if(t[0].k==="Starred")throw c("SyntaxError","a starred target must be in a list or tuple",t[0].line);return t[0]}const r={k:"Tuple",items:t,line:t[0].line};return this.checkTarget(r),r}parseTargetItem(){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseTargetItem(),line:n}}if(this.isOp("(")||this.isOp("[")){const n=this.tok.value,r=n==="("?")":"]",s=this.next().line,i=[];let o=!1;for(;!this.isOp(r)&&(i.push(this.parseTargetItem()),!!this.eatOp(","));)o=!0;if(this.expectOp(r),n==="("&&!o&&i.length===1)return i[0];const a={k:n==="("?"Tuple":"List",items:i,line:s};return this.checkTarget(a),a}const t=this.parseAtomExpr();return this.checkTarget(t),t}parseParams(t,n){const r={args:[],posonly:0,vararg:null,kwonly:[],kwarg:null},s=new Set,i=f=>{if(s.has(f))throw this.fail(`duplicate parameter '${f}' in the function definition`);s.add(f)},o=f=>{n&&this.eatOp(":")&&(this.isOp("*")&&this.i++,(r.ann||(r.ann=[])).push({name:f,e:this.parseTest()}))};let a=!1,l=!1;for(;!this.isOp(t);){if(r.kwarg)throw this.fail("nothing can come after **kwargs");if(this.eatOp("/")){if(a||r.posonly||!r.args.length)throw this.fail("'/' must come after at least one parameter and before '*'");r.posonly=r.args.length}else if(this.eatOp("**"))r.kwarg=this.expectName("a parameter name"),i(r.kwarg),o(r.kwarg);else if(this.eatOp("*")){if(a)throw this.fail("'*' can appear only once among the parameters");a=!0,this.tok.type==="NAME"&&(r.vararg=this.next().value,i(r.vararg),o(r.vararg))}else{const f=this.expectName("a parameter name");i(f),o(f);let u=null;if(this.eatOp("=")&&(u=this.parseTest()),a)r.kwonly.push({name:f,def:u});else{if(u)l=!0;else if(l)throw this.fail("a parameter without a default value cannot follow one with a default value");r.args.push({name:f,def:u})}}if(!this.eatOp(","))break}if(a&&!r.vararg&&!r.kwonly.length)throw this.fail("a bare '*' must be followed by keyword-only parameters");return r}parseDef(t,n){const r=this.next().line,s=this.expectName("a function name"),i=this.isOp("[")?this.parseTypeParams():null;this.expectOp("(","expected '(' after the function name");const o=this.parseParams(")",!0);this.expectOp(")","expected ')' to close the parameter list"),this.eatOp("->")&&(o.ann||(o.ann=[])).push({name:"return",e:this.parseTest()});const a=this.loops,l={kind:"def",gen:!1,async:n};this.loops=0,this.fns.push(l);let f;try{f=this.parseBlock("def",r)}finally{this.loops=a,this.fns.pop()}const u={k:"Def",name:s,params:o,body:f,decorators:t,isGen:l.gen,isAsync:n,line:r,doc:la(f),tparams:i};return(l.gen||n)&&_n(f),u}parseClass(t){const n=this.next().line,r=this.expectName("a class name"),s=this.isOp("[")?this.parseTypeParams():null;let i=[],o=[];if(this.eatOp("(")){const f=this.parseCallArgs(n);i=f.args,o=f.kwargs}const a=this.loops;this.loops=0,this.fns.push({kind:"class"});let l;try{l=this.parseBlock("class",n)}finally{this.loops=a,this.fns.pop()}return{k:"Class",name:r,bases:i,keywords:o,body:l,decorators:t,line:n,doc:la(l),tparams:s}}parseDecorated(){const t=[];for(;this.isOp("@");){if(this.i++,t.push(this.parseNamed()),this.tok.type!=="NEWLINE")throw this.fail("expected a new line after the decorator");for(;this.tok.type==="NEWLINE";)this.i++}if(this.isKw("def"))return this.parseDef(t,!1);if(this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="def")return this.i++,this.parseDef(t,!0);if(this.isKw("class"))return this.parseClass(t);throw this.fail("a decorator (@...) must be followed by 'def' or 'class'")}parseTry(){const t=this.next().line,n=this.parseBlock("try",t),r=[];let s=[],i=[],o=!1;for(;this.isKw("except");){const a=this.next().line,l=this.eatOp("*");let f=null,u=null;if(this.isOp(":"))o=!0;else{if(o)throw this.fail("a plain 'except:' must be the last one");if(f=this.parseTest(),this.isOp(",")){const _=[f];for(;this.eatOp(",");)_.push(this.parseTest());f={k:"Tuple",items:_,line:a}}this.eatKw("as")&&(u=this.expectName())}r.push({type:f,name:u,body:this.parseBlock("except",a),line:a,star:l})}if(this.isKw("else")){if(!r.length)throw this.fail("an 'else' after 'try' needs an 'except' before it");const a=this.next().line;s=this.parseBlock("else",a)}if(this.isKw("finally")){const a=this.next().line;i=this.parseBlock("finally",a)}if(!r.length&&!i.length)throw this.fail("expected 'except' or 'finally' after the 'try' block");return{k:"Try",body:n,handlers:r,orelse:s,finalbody:i,line:t}}parseWithItem(){const t=this.parseTest(),n=this.eatKw("as")?this.parseTargetItem():null;return{ctx:t,target:n}}parseWith(t){const n=this.next().line;let r=null;if(this.isOp("(")){const s=this.i;try{for(this.i++,r=[];!this.isOp(")")&&(r.push(this.parseWithItem()),!!this.eatOp(",")););if(this.expectOp(")"),!this.isOp(":")||!r.length)throw 0}catch{this.i=s,r=null}}if(!r)for(r=[this.parseWithItem()];this.eatOp(",");)r.push(this.parseWithItem());return{k:"With",items:r,body:this.parseBlock("with",n),isAsync:t,line:n}}parseMatch(){const t=this.next().line,n=this.parseStarList(!0);if(this.expectColon("match"),this.tok.type!=="NEWLINE")throw this.unexpected();if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after 'match' on line ${t}`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}if(!this.isName("case"))throw this.fail("expected 'case' inside the 'match' block");const s=this.next().line,i=this.parsePatterns(),o=this.eatKw("if")?this.parseNamed():null;r.push({pattern:i,guard:o,body:this.parseBlock("case",s),line:s})}if(this.tok.type==="DEDENT"&&this.i++,!r.length)throw this.fail("a 'match' needs at least one 'case'");return{k:"Match",subject:n,cases:r,line:t}}parsePatterns(){const t=this.parseStarPattern();if(!this.isOp(",")){if(t.p==="star")throw this.fail("a star pattern must be inside a sequence pattern");return t}const n=[t];for(;this.eatOp(",")&&!(this.isOp(":")||this.isKw("if"));)n.push(this.parseStarPattern());return{p:"seq",items:n}}parseStarPattern(){if(this.eatOp("*")){const t=this.expectName();return{p:"star",name:t==="_"?null:t}}return this.parsePattern()}parsePattern(){let t=this.parseOrPattern();if(this.eatKw("as")){const n=this.expectName();t={p:"as",pat:t,name:n}}return t}parseOrPattern(){const t=[this.parseClosedPattern()];for(;this.eatOp("|");)t.push(this.parseClosedPattern());return t.length===1?t[0]:{p:"or",alts:t}}parseLiteralPattern(){const t=this.tok,n=t.line;let r;if(this.isOp("-")){this.i++;const s=this.tok;if(s.type==="NUM")this.i++,r={k:"Num",v:-s.value,line:n};else if(s.type==="IMAG")this.i++,r={k:"Imag",v:-s.value,line:n};else throw this.fail("expected a number after - in the pattern")}else t.type==="NUM"?(this.i++,r={k:"Num",v:t.value,line:n}):t.type==="IMAG"&&(this.i++,r={k:"Imag",v:t.value,line:n});if((this.isOp("+")||this.isOp("-"))&&this.peek().type==="IMAG"){const s=this.next().value,i=this.next();r={k:"BinOp",op:s,l:r,r:{k:"Imag",v:i.value,line:n},line:n}}return r}parseClosedPattern(){const t=this.tok,n=t.line;if(t.type==="NUM"||t.type==="IMAG"||this.isOp("-"))return{p:"lit",e:this.parseLiteralPattern()};if(t.type==="STR"||t.type==="BYTES")return{p:"lit",e:this.parseAtom()};if(t.type==="FSTR")throw this.fail("an f-string can't be used as a pattern");if(t.type==="KW"&&(t.value==="None"||t.value==="True"||t.value==="False"))return this.i++,{p:"single",v:t.value==="None"?null:t.value==="True"};if(t.type==="NAME"){this.i++;let r={k:"Name",id:t.value,line:n},s=!1;for(;this.eatOp(".");)s=!0,r={k:"Attr",obj:r,name:this.expectName(),line:n};if(this.isOp("(")){this.i++;const i=[],o=[];for(;!this.isOp(")");){if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const a=this.next().value;this.i++,o.push({name:a,pat:this.parsePattern()})}else{if(o.length)throw this.fail("positional patterns must come before keyword patterns");i.push(this.parsePattern())}if(!this.eatOp(","))break}return this.expectOp(")"),{p:"class",cls:r,args:i,kwargs:o}}return s?{p:"value",e:r}:t.value==="_"?{p:"wild"}:{p:"capture",name:t.value}}if(this.isOp("(")||this.isOp("[")){const r=this.next().value,s=r==="("?")":"]",i=[];let o=!1;for(;!this.isOp(s)&&(i.push(this.parseStarPattern()),!!this.eatOp(","));)o=!0;if(this.expectOp(s),r==="("&&i.length===1&&!o){if(i[0].p==="star")throw this.fail("a star pattern must be inside a sequence");return i[0]}return{p:"seq",items:i}}if(this.isOp("{")){this.i++;const r=[],s=[];let i=null;for(;!this.isOp("}");){if(this.eatOp("**")){i=this.expectName(),this.eatOp(",");break}let o;const a=this.tok;if(a.type==="NUM"||a.type==="IMAG"||this.isOp("-"))o=this.parseLiteralPattern();else if(a.type==="STR"||a.type==="BYTES")o=this.parseAtom();else if(a.type==="KW"&&(a.value==="None"||a.value==="True"||a.value==="False"))this.i++,o={k:"Const",v:a.value==="None"?null:a.value==="True",line:a.line};else if(a.type==="NAME"){if(this.i++,o={k:"Name",id:a.value,line:a.line},!this.isOp("."))throw this.fail("a mapping pattern key must be a literal or a dotted name like Color.RED");for(;this.eatOp(".");)o={k:"Attr",obj:o,name:this.expectName(),line:a.line}}else throw this.fail("a mapping pattern key must be a literal or a dotted name");if(this.expectOp(":"),r.push(o),s.push(this.parsePattern()),!this.eatOp(","))break}return this.expectOp("}"),{p:"map",keys:r,pats:s,rest:i}}throw this.fail(`invalid pattern near ${this.describe(t)}`)}atExprEnd(){const t=this.tok;return t.type==="NEWLINE"||t.type==="EOF"||t.type==="OP"&&(")]}=;:".includes(t.value)||ra.has(t.value))}parseStarList(t){const n=this.tok.line,r=this.parseStarItem(t);if(!this.isOp(","))return r;const s=[r];for(;this.eatOp(",")&&!(this.atExprEnd()||this.isKw("in"));)s.push(this.parseStarItem(t));return{k:"Tuple",items:s,line:n}}parseTestList(){return this.parseStarList(!1)}parseStarItem(t){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseBin(0),line:n}}return t?this.parseNamed():this.parseTest()}parseNamed(){const t=this.tok;if(t.type==="NAME"&&this.peek().type==="OP"&&this.peek().value===":=")return this.i+=2,{k:"NamedExpr",target:{k:"Name",id:t.value,line:t.line},value:this.parseTest(),line:t.line};const n=this.parseTest();if(this.isOp(":="))throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");return n}parseYield(){const t=this.next(),n=this.curFunc();if(!n||this.fns[this.fns.length-1].kind==="class")throw this.fail("'yield' can only be used inside a function (def)",t);if(n.kind==="lambda")throw this.fail("'yield' inside a lambda is not supported in this game",t);if(n.gen=!0,this.eatKw("from")){if(n.async)throw this.fail("'yield from' can't be used inside an 'async def' function",t);return{k:"YieldFrom",e:this.parseTest(),line:t.line}}return this.atExprEnd()||this.isOp(")")?{k:"Yield",e:null,line:t.line}:{k:"Yield",e:this.parseStarList(!1),line:t.line}}parseTest(){if(this.isKw("lambda"))return this.parseLambda();const t=this.tok.line,n=this.parseOr();if(this.isKw("if")){this.i++;const r=this.parseOr();if(!this.eatKw("else"))throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");return{k:"IfExp",test:r,body:n,orelse:this.parseTest(),line:t}}return n}parseLambda(){const t=this.next().line,n=this.parseParams(":",!1);this.expectOp(":"),this.fns.push({kind:"lambda"});let r;try{r=this.parseTest()}finally{this.fns.pop()}return{k:"Lambda",params:n,body:r,line:t}}parseOr(){let t=this.parseAnd();for(;this.isKw("or");){const n=this.next().line;t={k:"BoolOp",op:"or",l:t,r:this.parseAnd(),line:n}}return t}parseAnd(){let t=this.parseNot();for(;this.isKw("and");){const n=this.next().line;t={k:"BoolOp",op:"and",l:t,r:this.parseNot(),line:n}}return t}parseNot(){if(this.isKw("not")){const t=this.next().line;return{k:"Unary",op:"not",e:this.parseNot(),line:t}}return this.parseComparison()}parseComparison(){const t=this.tok.line,n=this.parseBin(0),r=[],s=[];for(;;){const i=this.tok;let o=null;if(i.type==="OP"&&Bf.has(i.value))o=i.value,this.i++;else{if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value==="<")throw this.fail("'=<' is not an operator — write '<=' instead");if(i.type==="KW"&&i.value==="in")o="in",this.i++;else if(i.type==="KW"&&i.value==="not"&&this.peek().type==="KW"&&this.peek().value==="in")o="not in",this.i+=2;else if(i.type==="KW"&&i.value==="is")this.i++,o=this.eatKw("not")?"is not":"is";else break}r.push(o),s.push(this.parseBin(0))}return r.length?{k:"Compare",first:n,ops:r,rest:s,line:t}:n}parseBin(t){const n=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]];if(t===n.length)return this.parseFactor();let r=this.parseBin(t+1);for(;;){const s=this.tok;if(s.type!=="OP"||!n[t].includes(s.value))return r;this.i++,r={k:"BinOp",op:s.value,l:r,r:this.parseBin(t+1),line:s.line}}}parseFactor(){if(this.isOp("-")||this.isOp("+")||this.isOp("~")){const t=this.next(),n=this.parseFactor();return t.value==="-"&&n.k==="Num"?{k:"Num",v:-n.v,line:t.line}:{k:"Unary",op:t.value,e:n,line:t.line}}return this.parsePower()}parsePower(){let t;if(this.isKw("await")){const n=this.next(),r=this.curFunc();if(!r||!r.async)throw this.fail("'await' can only be used inside an 'async def' function",n);r.gen=!0,t={k:"Await",e:this.parseAtomExpr(),line:n.line}}else t=this.parseAtomExpr();if(this.isOp("**")){const n=this.next();return{k:"BinOp",op:"**",l:t,r:this.parseFactor(),line:n.line}}return t}parseAtomExpr(){let t=this.parseAtom();for(;;){const n=this.tok;if(n.type!=="OP")break;if(n.value==="("){this.i++;const r=this.parseCallArgs(n.line);t={k:"Call",fn:t,args:r.args,kwargs:r.kwargs,line:n.line}}else if(n.value==="[")this.i++,t={k:"Index",obj:t,idx:this.parseSubscript(),line:n.line},this.expectOp("]","expected ']'");else if(n.value===".")this.i++,t={k:"Attr",obj:t,name:this.expectName("a name after the dot"),line:n.line};else break}return t}parseCallArgs(t){const n=[],r=[];let s=!1;for(;!this.isOp(")");){if(this.eatOp("*")){if(s)throw this.fail("*iterable must come before **mapping in a call");n.push({star:!0,e:this.parseTest()})}else if(this.eatOp("**"))s=!0,r.push({name:null,e:this.parseTest()});else if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const i=this.next().value;if(this.i++,r.some(o=>o.name===i))throw this.fail(`keyword argument repeated: ${i}`);r.push({name:i,e:this.parseTest()})}else{if(r.length)throw this.fail(s?"a positional argument cannot come after **kwargs":"a positional argument cannot come after a keyword argument");let i=this.parseNamed();if(this.isCompFor()&&(i=this.parseComprehension(i,"gen"),n.length||this.isOp(",")&&this.peek().type==="OP"&&this.peek().value!==")"))throw this.fail("a generator expression must be in its own brackets when the call has more arguments");n.push({e:i})}if(!this.eatOp(","))break}if(!this.isOp(")"))throw this.isOp("=")?this.fail("invalid syntax — use '==' to compare inside brackets"):this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");return this.i++,{args:n,kwargs:r}}parseSlicePart(){const t=this.tok.line;let n=null,r=null,s=null;return!this.isOp(":")&&(n=this.isOp("*")?this.parseStarItem(!0):this.parseNamed(),!this.isOp(":"))?n:(this.i++,!this.isOp("]")&&!this.isOp(":")&&!this.isOp(",")&&(r=this.parseTest()),this.eatOp(":")&&!this.isOp("]")&&!this.isOp(",")&&(s=this.parseTest()),{k:"Slice",lo:n,hi:r,step:s,line:t})}parseSubscript(){const t=this.tok.line,n=this.parseSlicePart();if(!this.isOp(","))return n;const r=[n];for(;this.eatOp(",")&&!this.isOp("]");)r.push(this.parseSlicePart());return{k:"Tuple",items:r,line:t}}parseComprehension(t,n,r){const s=[];for(;this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for";){const o=this.eatKw("async");this.i++;const a=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in'");const l=this.parseOr(),f=[];for(;this.isKw("if");)this.i++,f.push(this.parseOrNoCond());s.push({target:a,iter:l,ifs:f,isAsync:o})}const i={k:"Comp",kind:n,elt:t,gens:s,line:t.line};return r&&(i.value=r),i}parseOrNoCond(){return this.isKw("lambda")?this.parseLambda():this.parseOr()}parseStrings(){const t=this.tok.line,n=[];let r=!1,s=null,i=0;for(;this.tok.type==="STR"||this.tok.type==="FSTR"||this.tok.type==="BYTES";){const a=this.next();if(a.type==="BYTES"){s=(s||[]).concat(a.value);continue}i++,a.type==="STR"?n.push(a.value):(r=!0,n.push(...ia(a.value.text,a.value.raw,a.line)))}if(s&&i)throw c("SyntaxError","cannot mix bytes and nonbytes literals",t);if(s)return{k:"Bytes",v:s,line:t};if(!r)return{k:"Str",v:n.join(""),line:t};const o=[];for(const a of n)typeof a=="string"&&typeof o[o.length-1]=="string"?o[o.length-1]+=a:o.push(a);return{k:"FStr",parts:o.filter(a=>a!==""),line:t}}parseAtom(){const t=this.tok,n=t.line;switch(t.type){case"NUM":return this.i++,{k:"Num",v:t.value,line:n};case"IMAG":return this.i++,{k:"Imag",v:t.value,line:n};case"NAME":return this.i++,{k:"Name",id:t.value,line:n};case"STR":case"FSTR":case"BYTES":return this.parseStrings();case"KW":if(t.value==="True"||t.value==="False"||t.value==="None")return this.i++,{k:"Const",v:t.value==="None"?null:t.value==="True",line:n};if(t.value==="lambda")return this.parseLambda();throw t.value==="yield"?this.fail("a 'yield' inside an expression needs brackets around it: (yield x)"):t.value==="else"||t.value==="elif"?this.fail(`'${t.value}' must start its own line`):this.fail(`'${t.value}' can't be used here`);case"OP":if(t.value==="...")return this.i++,{k:"Const",v:Nr,line:n};if(t.value==="("){if(this.i++,this.eatOp(")"))return{k:"Tuple",items:[],line:n};if(this.isKw("yield")){const i=this.parseYield();return this.expectOp(")"),i}const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a generator expression");const i=this.parseComprehension(r,"gen");return this.expectOp(")"),i}if(this.eatOp(")")){if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return r.k==="NamedExpr"?r:Object.assign({},r,{paren:!0})}const s=[r];for(;this.eatOp(",")&&!this.isOp(")");)s.push(this.parseStarItem(!0));return this.expectOp(")","expected ')' — did you forget a comma or a closing bracket?"),{k:"Tuple",items:s,line:n}}if(t.value==="["){if(this.i++,this.eatOp("]"))return{k:"List",items:[],line:n};const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a list comprehension");const i=this.parseComprehension(r,"list");return this.expectOp("]"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("]");)s.push(this.parseStarItem(!0));return this.expectOp("]","expected ']' — did you forget a comma between list items?"),{k:"List",items:s,line:n}}if(t.value==="{"){if(this.i++,this.eatOp("}"))return{k:"Dict",keys:[],vals:[],line:n};if(this.isOp("**"))return this.parseDictRest(n,[],[]);const r=this.parseStarItem(!0);if(r.k!=="Starred"&&this.eatOp(":")){const i=this.parseTest();if(this.isCompFor()){const o=this.parseComprehension(r,"dict",i);return this.expectOp("}"),o}return this.parseDictRest(n,[r],[i])}if(this.isCompFor()){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a set comprehension");const i=this.parseComprehension(r,"set");return this.expectOp("}"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("}");)s.push(this.parseStarItem(!0));return this.expectOp("}","expected '}' — did you forget a comma, or a ':' between a key and its value?"),{k:"Set",items:s,line:n}}if(t.value==="=")throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");if(t.value==="*")throw this.fail("a '*' can't be used here");break;case"NEWLINE":case"EOF":throw this.fail("invalid syntax — the line ended, but something is missing at the end");case"INDENT":throw c("IndentationError","unexpected indent",n)}throw this.unexpected()}parseDictRest(t,n,r){if(n.length&&!this.eatOp(","))return this.expectOp("}","expected '}' or a comma"),{k:"Dict",keys:n,vals:r,line:t};for(;!this.isOp("}");){if(this.eatOp("**"))n.push(null),r.push(this.parseBin(0));else{const s=this.parseTest();if(!this.isOp(":"))throw this.fail("expected ':' between the key and its value");if(this.i++,n.push(s),r.push(this.parseTest()),this.isKw("for"))throw this.fail("a dict comprehension must have just one key: value before the for")}if(!this.eatOp(","))break}return this.expectOp("}","expected '}' — did you forget a comma between the pairs?"),{k:"Dict",keys:n,vals:r,line:t}}}function la(e){const t=e[0];return t&&t.k==="Expr"&&t.e.k==="Str"?t.e.v:null}const vn=0,Oi=1,ir=2,fa=3,zf=4;class Dn{constructor(t,n){this.kind=t,this.parent=n,this.bound=new Set,this.globals=new Set,this.nonlocals=new Set,this.names=[],this.locals=null}}const Rt=(e,t)=>({k:"Name",id:e,line:t});function Mi(e,t){const n=new Dn(t?"dyn":"module",null),r=[n];pt(n,e,r);for(const s of r)s.locals=new Set([...s.bound].filter(i=>!s.globals.has(i)&&!s.nonlocals.has(i)));for(const s of r)for(const i of s.names)jf(s,i);return e}function xt(e,t){e.bound.add(t.id),e.names.push(t)}function pt(e,t,n){for(const r of t)Pf(e,r,n)}function Pf(e,t,n){switch(t.k){case"Expr":ee(e,t.e,n);break;case"Assign":ee(e,t.value,n);for(const r of t.targets)Jt(e,r,n);break;case"AugAssign":Jt(e,t.target,n),ee(e,t.value,n);break;case"AnnAssign":t.value&&ee(e,t.value,n),t.target.k==="Name"?(t.value||e.kind!=="module")&&xt(e,t.target):Jt(e,t.target,n);break;case"If":case"While":ee(e,t.test,n),pt(e,t.body,n),pt(e,t.orelse,n);break;case"For":ee(e,t.iter,n),Jt(e,t.target,n),pt(e,t.body,n),pt(e,t.orelse,n);break;case"Return":t.value&&ee(e,t.value,n);break;case"Def":{for(const i of t.decorators)ee(e,i,n);const r=t.tparams?Ci(e,t.tparams,n):e;ua(e,t.params,n,r),t.target=Rt(t.name,t.line),xt(e,t.target);const s=new Dn("function",r);n.push(s),Fi(t.params).forEach(i=>s.bound.add(i)),pt(s,t.body,n),t.scope=s;break}case"Class":{for(const i of t.decorators)ee(e,i,n);const r=t.tparams?Ci(e,t.tparams,n):e;for(const i of t.bases)ee(r,i.e,n);for(const i of t.keywords)ee(r,i.e,n);t.target=Rt(t.name,t.line),xt(e,t.target);const s=new Dn("class",r);n.push(s),pt(s,t.body,n);break}case"Global":for(const r of t.names)e.globals.add(r);break;case"Nonlocal":for(const r of t.names)e.nonlocals.add(r);break;case"Import":for(const r of t.names)r.target=Rt(r.as||r.name.split(".")[0],t.line),xt(e,r.target);break;case"ImportFrom":for(const r of t.names){if(r.name==="*"){if(e.kind!=="module"&&e.kind!=="dyn")throw c("SyntaxError","'import *' is only allowed at the top level of a program",t.line);continue}r.target=Rt(r.as||r.name,t.line),xt(e,r.target)}break;case"Try":pt(e,t.body,n);for(const r of t.handlers)r.type&&ee(e,r.type,n),r.name&&(r.target=Rt(r.name,r.line),xt(e,r.target)),pt(e,r.body,n);pt(e,t.orelse,n),pt(e,t.finalbody,n);break;case"Raise":t.exc&&ee(e,t.exc,n),t.cause&&ee(e,t.cause,n);break;case"Del":for(const r of t.targets)Jt(e,r,n);break;case"Assert":ee(e,t.test,n),t.msg&&ee(e,t.msg,n);break;case"With":for(const r of t.items)ee(e,r.ctx,n),r.target&&Jt(e,r.target,n);pt(e,t.body,n);break;case"Match":ee(e,t.subject,n);for(const r of t.cases)qn(e,r.pattern,n),r.guard&&ee(e,r.guard,n),pt(e,r.body,n);break;case"TypeAlias":{t.target=Rt(t.name,t.line),xt(e,t.target);const r=new Dn("function",t.tparams?Ci(e,t.tparams,n):e);n.push(r),ee(r,t.value,n);break}}}function Fi(e){const t=e.args.map(n=>n.name);e.vararg&&t.push(e.vararg);for(const n of e.kwonly)t.push(n.name);return e.kwarg&&t.push(e.kwarg),t}function Ci(e,t,n){const r=new Dn("function",e);n.push(r);for(const s of t)r.bound.add(s.name),s.bound&&ee(r,s.bound,n),s.dflt&&ee(r,s.dflt,n);return r}function ua(e,t,n,r){for(const s of t.args)s.def&&ee(e,s.def,n);for(const s of t.kwonly)s.def&&ee(e,s.def,n);if(t.ann)for(const s of t.ann)ee(r||e,s.e,n);t.simple=!t.vararg&&!t.kwarg&&!t.kwonly.length}function Jt(e,t,n){switch(t.k){case"Name":xt(e,t);break;case"Tuple":case"List":for(const r of t.items)Jt(e,r,n);break;case"Starred":Jt(e,t.e,n);break;case"Attr":ee(e,t.obj,n);break;case"Index":ee(e,t.obj,n),ee(e,t.idx,n);break;default:ee(e,t,n)}}function qn(e,t,n){switch(t.p){case"capture":t.target=Rt(t.name,0),xt(e,t.target);break;case"star":t.name&&(t.target=Rt(t.name,0),xt(e,t.target));break;case"as":qn(e,t.pat,n),t.target=Rt(t.name,0),xt(e,t.target);break;case"or":for(const r of t.alts)qn(e,r,n);break;case"seq":for(const r of t.items)qn(e,r,n);break;case"map":for(const r of t.keys)ee(e,r,n);for(const r of t.pats)qn(e,r,n);t.rest&&(t.target=Rt(t.rest,0),xt(e,t.target));break;case"class":ee(e,t.cls,n);for(const r of t.args)qn(e,r,n);for(const r of t.kwargs)qn(e,r.pat,n);break;case"lit":case"value":ee(e,t.e,n);break}}function ee(e,t,n){if(!(t===null||typeof t!="object")){if(Array.isArray(t)){for(const r of t)ee(e,r,n);return}switch(t.k){case"Name":e.names.push(t);return;case"Num":case"Str":case"Const":case"Bytes":case"Imag":return;case"NamedExpr":{ee(e,t.value,n);let r=e;for(;r.kind==="comp";)r=r.parent;if(r.kind==="class")throw c("SyntaxError","assignment expression within a comprehension cannot be used in a class body",t.line);r.bound.add(t.target.id),e.names.push(t.target);return}case"Lambda":{ua(e,t.params,n);const r=new Dn("function",e);n.push(r),Fi(t.params).forEach(s=>r.bound.add(s)),ee(r,t.body,n),t.lbody=[{k:"Return",value:t.body,line:t.line}],t.scope=r;return}case"Comp":{ee(e,t.gens[0].iter,n);const r=new Dn("comp",e);n.push(r),t.gens.forEach((s,i)=>{i&&ee(r,s.iter,n),Jt(r,s.target,n);for(const o of s.ifs)ee(r,o,n)}),ee(r,t.elt,n),t.value&&ee(r,t.value,n);return}case"List":case"Tuple":case"Set":t.st=t.items.some(r=>r.k==="Starred");break;case"Call":t.simple=!t.args.some(r=>r.star)&&!t.kwargs.some(r=>r.name===null);break}for(const r in t){if(r==="line"||r==="k"||r==="y")continue;const s=t[r];s!==null&&typeof s=="object"&&ee(e,s,n)}}}function vi(e,t,n){for(;e;e=e.parent)if(e.kind!=="class"){if(e.kind==="module"||e.kind==="dyn"||e.globals.has(t))return-1;if(e.locals.has(t))return n;n++}return-1}function jf(e,t){const n=t.id;if(e.kind==="module"){t.sc=vn;return}if(e.kind==="dyn"){t.sc=zf;return}if(e.globals.has(n)){t.sc=vn;return}if(e.kind==="class"){t.sc=fa,t.up=e.nonlocals.has(n)||!e.locals.has(n)?vi(e.parent,n,1):-1;return}if(e.nonlocals.has(n)){const s=vi(e.parent,n,1);if(s<0)throw c("SyntaxError",`no binding for nonlocal '${n}' found`,t.line);t.sc=ir,t.up=s;return}if(e.locals.has(n)){t.sc=Oi;return}const r=vi(e.parent,n,1);r>=0?(t.sc=ir,t.up=r):t.sc=vn}const dn=1,Vf=2,Pe=3,B=new H,Ot=(e,t,n,r)=>({vars:e,parent:t,isClass:n,ret:null,f:r});function pn(e){if(h.outLen+=e.length,h.outLen>2e5)throw new ri;h.out.push(e)}function Uf(e,t){if(Math.abs(e.length-t.length)>2)return 99;const n=Array.from({length:e.length+1},(r,s)=>[s]);for(let r=1;r<=t.length;r++)n[0][r]=r;for(let r=1;r<=e.length;r++)for(let s=1;s<=t.length;s++)n[r][s]=Math.min(n[r-1][s]+1,n[r][s-1]+1,n[r-1][s-1]+(e[r-1].toLowerCase()===t[s-1].toLowerCase()?0:1));return n[e.length][t.length]}const ca={true:"True",false:"False",none:"None",null:"None",TRUE:"True",FALSE:"False",NONE:"None",Print:"print",PRINT:"print",Input:"input",INPUT:"input",Int:"int",INT:"int",elseif:"elif",elsif:"elif"};function Di(e,t,n){let r=`name '${e}' is not defined`;if(ca[e])r+=`. Did you mean: '${ca[e]}'?`;else{const i=new Set([...Object.keys(h.globals),...Object.keys(qe)]);for(let l=t;l;l=l.parent)for(const f in l.vars)i.add(f);let o=null,a=e.length>3?3:2;for(const l of i){if(l.startsWith("__"))continue;const f=Uf(e,l);f<a&&(a=f,o=l)}o&&(r+=`. Did you mean: '${o}'?`)}const s=c("NameError",r,n);return s.name=e,s}const qr=(e,t)=>{let n=e;for(;t>0;t--)n=n.parent;return n};function Lr(e,t){const n=e.id;let r;switch(e.sc){case Oi:if(r=t.vars[n],r!==void 0)return r;throw c("UnboundLocalError",`cannot access local variable '${n}' where it is not associated with a value`,e.line);case vn:if(r=h.globals[n],r!==void 0||(r=qe[n],r!==void 0))return r;throw Di(n,t,e.line);case ir:if(r=qr(t,e.up).vars[n],r!==void 0)return r;throw c("NameError",`cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,e.line);case fa:if(r=t.vars[n],r!==void 0||e.up>0&&(r=qr(t,e.up).vars[n],r!==void 0))return r;break;default:if(r=t.vars[n],r!==void 0)return r}if(r=h.globals[n],r!==void 0||(r=qe[n],r!==void 0))return r;throw Di(n,t,e.line)}function nt(e,t,n){switch(e.sc){case vn:h.globals[e.id]=t;return;case ir:qr(n,e.up).vars[e.id]=t;return;default:n.vars[e.id]=t}}function Wf(e,t){const n=e.sc===vn?h.globals:e.sc===ir?qr(t,e.up).vars:t.vars;if(n[e.id]===void 0)throw e.sc===Oi?c("UnboundLocalError",`cannot access local variable '${e.id}' where it is not associated with a value`,e.line):Di(e.id,t,e.line);delete n[e.id]}const it=(e,t)=>e?A(e,t):null;function A(e,t){let n,r,s;switch(e.k){case"Num":case"Str":case"Const":case"Val":return e.v;case"Name":return Lr(e,t);case"BinOp":return ze(e.op,A(e.l,t),A(e.r,t));case"Call":return n=e.fn,n.k==="Attr"?(r=A(n.obj,t),r instanceof re&&r.cls.user&&!r.cls.ga&&r.d[n.name]===void 0&&(s=Ne(r.cls,n.name),s instanceof xe)?(n=mn(e,t),n.unshift(r),wn(s,n,hn(e,t))):Yf(e,r,t)):(r=A(n,t),r instanceof xe?wn(r,mn(e,t),hn(e,t)):r instanceof me?r.fn(mn(e,t),hn(e,t)):D(r,mn(e,t),hn(e,t)));case"Compare":for(n=A(e.first,t),s=0;s<e.ops.length;s++){if(r=A(e.rest[s],t),!Sr(e.ops[s],n,r))return!1;n=r}return!0;case"Attr":return We(A(e.obj,t),e.name);case"Index":return n=A(e.obj,t),r=e.idx,r.k==="Slice"?tn(n,it(r.lo,t),it(r.hi,t),it(r.step,t)):_e(n,A(r,t));case"BoolOp":return n=A(e.l,t),e.op==="and"?L(n)?A(e.r,t):n:L(n)?n:A(e.r,t);case"Unary":return tr(e.op,A(e.e,t));case"IfExp":return L(A(e.test,t))?A(e.body,t):A(e.orelse,t);case"NamedExpr":return n=A(e.value,t),nt(e.target,n,t),n}return Gf(e,t)}function Gf(e,t){switch(e.k){case"List":return e.st?qi(e.items,t):e.items.map(n=>A(n,t));case"Tuple":return new b(e.st?qi(e.items,t):e.items.map(n=>A(n,t)));case"Dict":return Kf(e,t);case"Set":return ea(e.st?qi(e.items,t):e.items.map(n=>A(n,t)),e.allConst===void 0?e.allConst=e.items.every(_a):e.allConst);case"FStr":return Li(e.parts,t);case"Comp":return Hf(e,t);case"Lambda":return wa(e,t,"<lambda>");case"Imag":return new v(0,e.v);case"Bytes":return new O(e.v,!1);case"Slice":return new we(it(e.lo,t),it(e.hi,t),it(e.step,t));case"Starred":throw c("SyntaxError","can't use starred expression here",e.line);case"Yield":case"YieldFrom":throw c("SyntaxError","'yield' outside function",e.line);case"Await":throw c("SyntaxError","'await' outside async function",e.line)}throw c("SyntaxError","unsupported expression",e.line)}const _a=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Bytes"||e.k==="Imag"||e.k==="Unary"&&(e.op==="-"||e.op==="+")&&(e.e.k==="Num"||e.e.k==="Imag")||e.k==="Tuple"&&!e.st&&e.items.every(_a);function qi(e,t){const n=[];for(const r of e)if(r.k==="Starred"){const s=A(r.e,t);for(const i of $t(s))n.push(i)}else n.push(A(r,t));return n}function Kf(e,t){const n=new $;for(let r=0;r<e.keys.length;r++){const s=e.keys[r];if(s===null){ft(n,A(e.vals[r],t));continue}const i=A(s,t);se(n,i,A(e.vals[r],t))}return n}function ft(e,t){if(t instanceof $&&!(t.cls&&F(t.cls,"keys"))){for(const n of t.m.values())se(e,n[0],n[1]);return}if(t instanceof $||ne(t)){const n=P(fe(t,"keys",[],null));for(const r of n)se(e,r,_e(t,r));return}throw c("TypeError",`'${I(t)}' object is not a mapping`)}function Li(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=A(r.e,t);r.conv==="r"?s=U(s):r.conv==="s"?s=X(s):r.conv==="a"&&(s=or(s)),n+=cr(s,typeof r.spec=="string"?r.spec:Li(r.spec,t))}return n}const or=e=>typeof e=="string"?Xe(e,!0):U(e).replace(/[^\x00-\x7e]/gu,t=>Ro(t,!0));function mn(e,t){const n=e.args,r=[];if(e.simple){for(let s=0;s<n.length;s++)r.push(A(n[s].e,t));return r}for(const s of n)if(s.star)for(const i of $t(A(s.e,t)))r.push(i);else r.push(A(s.e,t));return r}function hn(e,t){const n=e.kwargs;if(!n.length)return null;const r=new H;for(const s of n){if(s.name!==null){r[s.name]=A(s.e,t);continue}const i=A(s.e,t),o=new $;ft(o,i);for(const[a,l]of o.m.values()){if(typeof a!="string")throw c("TypeError","keywords must be strings");if(r[a]!==void 0)throw c("TypeError",`got multiple values for keyword argument '${a}'`);r[a]=l}}return r}function Yf(e,t,n){const r=e.fn.name;if(t instanceof re){const i=t.cls.user?Ne(t.cls,r):void 0;if(i instanceof xe&&t.d[r]===void 0&&!t.cls.ga){const o=mn(e,n);return o.unshift(t),wn(i,o,hn(e,n))}if(i instanceof me&&i.meth&&t.d[r]===void 0&&!t.cls.ga){const o=mn(e,n);return o.unshift(t),i.fn(o,hn(e,n))}}else if(!(t!==null&&typeof t=="object"&&t.cls)){const i=qs(t),o=i!==null?i[r]:void 0;if(o!==void 0)return o(t,mn(e,n),hn(e,n)||B)}const s=We(t,r);return D(s,mn(e,n),hn(e,n))}function fe(e,t,n,r){if(!(e!==null&&typeof e=="object"&&e.cls)){const s=qs(e),i=s!==null?s[t]:void 0;if(i!==void 0)return i(e,n,r||B)}return D(We(e,t),n,r)}function Hf(e,t){const n=W(A(e.gens[0].iter,t)),r=Ot(new H,t.isClass?t.parent:t,!1,null);if(e.kind==="gen")return new Ue(null,r,"gen",()=>pu(e,r,n),"<genexpr>");const s=e.kind==="list"?[]:e.kind==="set"?new j(!1):new $;return da(e,0,r,n,s),s}function da(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.ifs;e:for(let l=r();l!==E;l=r()){pe(),Qe(i.target,l,n);for(let f=0;f<a.length;f++)if(!L(A(a[f],n)))continue e;if(!o)da(e,t+1,n,W(A(e.gens[t+1].iter,n)),s);else if(e.kind==="list")s.push(A(e.elt,n));else if(e.kind==="set")Xt(s,A(e.elt,n));else{const f=A(e.elt,n);se(s,f,A(e.value,n))}}}function Bi(e,t){if(e!==null&&typeof e=="object"&&!e.cls){if(Array.isArray(e))return e;if(e instanceof b)return e.items}if(Ke(e)||e===null||e===void 0)throw c("TypeError",`cannot unpack non-iterable ${I(e)} object`);if(t<0)return P(e);const n=W(e),r=[];for(let s=n();s!==E;s=n())if(r.push(s),r.length>t)throw c("ValueError",`too many values to unpack (expected ${t})`);return r}function Zf(e,t,n){let r=-1;for(let a=0;a<e.length;a++)if(e[a].k==="Starred"){r=a;break}const s=e.length;if(r<0){const a=Bi(t,s);if(a.length!==s)throw a.length>s?c("ValueError",`too many values to unpack (expected ${s}, got ${a.length})`):c("ValueError",`not enough values to unpack (expected ${s}, got ${a.length})`);for(let l=0;l<s;l++)Qe(e[l],a[l],n);return}const i=Bi(t,-1),o=s-r-1;if(i.length<s-1)throw c("ValueError",`not enough values to unpack (expected at least ${s-1}, got ${i.length})`);for(let a=0;a<r;a++)Qe(e[a],i[a],n);Qe(e[r].e,i.slice(r,i.length-o),n);for(let a=0;a<o;a++)Qe(e[r+1+a],i[i.length-o+a],n)}function Qe(e,t,n){switch(e.k){case"Name":nt(e,t,n);return;case"Tuple":case"List":Zf(e.items,t,n);return;case"Index":{const r=A(e.obj,n),s=e.idx;s.k==="Slice"?Pr(r,it(s.lo,n),it(s.hi,n),it(s.step,n),t):ut(r,A(s,n),t);return}case"Attr":Ts(A(e.obj,n),e.name,t);return}throw c("SyntaxError","cannot assign here",e.line)}function pa(e,t){switch(e.k){case"Name":Wf(e,t);return;case"Tuple":case"List":for(const n of e.items)pa(n,t);return;case"Index":{const n=A(e.obj,t),r=e.idx;r.k==="Slice"?Vt(n,new we(it(r.lo,t),it(r.hi,t),it(r.step,t))):Vt(n,A(r,t));return}case"Attr":La(A(e.obj,t),e.name);return}throw c("SyntaxError","cannot delete this",e.line)}const Xf={"+":"__iadd__","-":"__isub__","*":"__imul__","/":"__itruediv__","//":"__ifloordiv__","%":"__imod__","**":"__ipow__","@":"__imatmul__","&":"__iand__","|":"__ior__","^":"__ixor__","<<":"__ilshift__",">>":"__irshift__"};function gn(e,t,n){if(t!==null&&typeof t=="object"){if(t.cls){const r=F(t.cls,Xf[e]);if(r!==void 0){const s=C(r,t,[n]);if(s!==Z)return s}}if(Array.isArray(t)){if(e==="+"){const r=$t(n);for(let s=0,i=r.length;s<i;s++)t.push(r[s]);return t}if(e==="*"&&oe(n)){const r=di(t,R(n));t.length=0;for(const s of r)t.push(s);return t}}else if(t instanceof j&&!t.frozen&&n instanceof j)switch(e){case"|":return Cr(t,n),t;case"&":{const r=vr(t,n,!1);return t.m=r.m,t.t=r.t,t.mask=r.mask,t.fill=r.fill,t}case"-":return hs(t,n),t;case"^":return gs(t,n),t}else{if(t instanceof $&&e==="|")return ft(t,n),t;if(t instanceof O&&t.mut&&e==="+"){for(const r of vt(n))t.a.push(r);return t}}}return ze(e,t,n)}function Jf(e,t){const n=e.target;if(n.k==="Name"){const r=Lr(n,t);nt(n,gn(e.op,r,A(e.value,t)),t);return}if(n.k==="Attr"){const r=A(n.obj,t),s=We(r,n.name);Ts(r,n.name,gn(e.op,s,A(e.value,t)));return}if(n.k==="Index"){const r=A(n.obj,t),s=n.idx;if(s.k==="Slice"){const o=it(s.lo,t),a=it(s.hi,t),l=it(s.step,t);Pr(r,o,a,l,gn(e.op,tn(r,o,a,l),A(e.value,t)));return}const i=A(s,t);ut(r,i,gn(e.op,_e(r,i),A(e.value,t)));return}throw c("SyntaxError","'+=' and the like need a variable, an item or an attribute on the left",e.line)}function je(e,t){for(let n=0;n<e.length;n++){const r=Mt(e[n],t);if(r!==0)return r}return 0}function Mt(e,t){pe(),h.line=e.line;let n,r,s,i;switch(e.k){case"Expr":return A(e.e,t),0;case"Assign":for(n=A(e.value,t),r=e.targets,s=0;s<r.length;s++)Qe(r[s],n,t);return 0;case"If":for(r=L(A(e.test,t))?e.body:e.orelse,s=0;s<r.length;s++)if((i=Mt(r[s],t))!==0)return i;return 0;case"Return":return t.ret=e.value?A(e.value,t):null,Pe;case"For":n=W(A(e.iter,t)),r=e.body;for(let o=n();o!==E;o=n()){for(e.target.k==="Name"?nt(e.target,o,t):Qe(e.target,o,t),i=0,s=0;s<r.length&&(i=Mt(r[s],t))===0;s++);if(i===dn)return 0;if(i===Pe)return Pe;pe()}return e.orelse.length?je(e.orelse,t):0;case"While":for(r=e.body;L(A(e.test,t));){for(i=0,s=0;s<r.length&&(i=Mt(r[s],t))===0;s++);if(i===dn)return 0;if(i===Pe)return Pe;h.line=e.line}return e.orelse.length?je(e.orelse,t):0;case"AugAssign":return Jf(e,t),0;case"Break":return dn;case"Continue":return Vf;case"Pass":case"Global":case"Nonlocal":return 0}return Qf(e,t)}function Qf(e,t){switch(e.k){case"AnnAssign":return e.value?Qe(e.target,A(e.value,t),t):e.target.k!=="Name"&&A(e.target.obj,t),t.isClass&&e.target.k==="Name"&&(t.ann||(t.ann=[])).push({name:e.target.id,node:e.ann,has:!!e.value}),0;case"Def":{const n=e.decorators.map(s=>A(s,t));let r=wa(e,t,e.name);if(e.tparams){const s=Fo(e.tparams,r.parent,e.line);r.parent=s,r.annEnv=s,r.tparams=s.tparams}for(let s=n.length-1;s>=0;s--)r=D(n[s],[r],null);return nt(e.target,r,t),0}case"Class":return wu(e,t),0;case"Try":return nu(e,t);case"Raise":throw Ri(e,t);case"Del":for(const n of e.targets)pa(n,t);return 0;case"Assert":if(!L(A(e.test,t))){if(!e.msg)throw c("AssertionError","",e.line);const n=A(e.msg,t),r=c("AssertionError",X(n),e.line);throw r.args=[n],r}return 0;case"With":return ya(e,0,t);case"Match":return ru(e,t);case"Import":for(const n of e.names){const r=Ut(n.name,e.line);nt(n.target,n.as?r:Ut(n.name.split(".")[0],e.line),t)}return 0;case"ImportFrom":{if(e.level)throw c("ImportError","attempted relative import with no known parent package",e.line);const n=Ut(e.mod,e.line);for(const r of e.names){if(r.name==="*"){const i=n.attrs.__all__,o=i!==void 0?P(i):Object.keys(n.attrs).filter(a=>!a.startsWith("_"));for(const a of o)h.globals[a]=n.attrs[a];continue}let s=n.attrs[r.name];if(s===void 0)try{s=Ut(e.mod+"."+r.name,e.line)}catch{throw c("ImportError",`cannot import name '${r.name}' from '${e.mod}'`,e.line)}nt(r.target,s,t)}return 0}case"TypeAlias":{const n=t.isClass?t.parent:t,r=e.tparams?Fo(e.tparams,n,e.line):null;return nt(e.target,Yc(e.name,()=>A(e.value,Ot(new H,r||n,!1,null)),r?r.tparams:new b([])),t),0}}throw c("SyntaxError","unsupported statement",e.line)}function xs(e){return e.exc?e.exc.cls:p[e.pyType]instanceof V&&p[e.pyType].layout==="exc"?p[e.pyType]:p.Exception}function Ve(e,t){return ce(xs(e),t)}const Br=e=>Ve(e,p.StopIteration);function Qt(e,t){const n=new re(e);return n.args=new b(t),n.cause=null,n.context=null,n.notes=null,n}function en(e){return e.exc||(e.exc=Qt(xs(e),e.args?e.args:e.message?[e.message]:[])),e.exc}function yn(e,t){const n=new ue(e.cls.name,"",t);return n.exc=e,n}function eu(e){if(!e.exc)return e.message;try{return X(e.exc)}catch{return"<exception str() failed>"}}function zt(e){if(e instanceof ue)return e;if(e instanceof Error&&!(e instanceof ts)&&!(e instanceof ri)){const t=typeof e.message=="string"?e.message:"";if(t.indexOf("call stack")>=0||t.indexOf("too much recursion")>=0){const n=c("RecursionError","maximum recursion depth exceeded");return n.line=h.line,n}if(e instanceof RangeError){const n=c("MemoryError","a value got too big");return n.line=h.line,n}}return null}function Ri(e,t){if(!e.exc){const s=h.excStack[h.excStack.length-1];return s||c("RuntimeError","No active exception to reraise",e.line)}let n=A(e.exc,t);if(n instanceof V){if(!ce(n,p.BaseException))return c("TypeError","exceptions must derive from BaseException",e.line);n=D(n,[],null)}if(!(n instanceof re&&ce(n.cls,p.BaseException)))return c("TypeError","exceptions must derive from BaseException",e.line);if(e.cause){let s=A(e.cause,t);s instanceof V&&(s=D(s,[],null)),n.cause=s}const r=h.excStack[h.excStack.length-1];return r&&r.exc!==n&&!n.context&&(n.context=en(r)),yn(n,e.line)}function ma(e,t,n){if(!e.type)return!0;const r=A(e.type,n),s=r instanceof b?r.items:[r],i=xs(t);for(const o of s){if(!(o instanceof V)||!ce(o,p.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",e.line);if(ce(i,o))return!0}return!1}function ha(e,t,n){e.target&&nt(e.target,en(t),n),h.excStack.push(t);try{return je(e.body,n)}finally{if(h.excStack.pop(),e.target){const r=e.target.sc===vn?h.globals:e.target.sc===ir?qr(n,e.target.up).vars:n.vars;delete r[e.target.id]}}}function Es(e,t,n){e===p.BaseExceptionGroup&&n.every(s=>ce(s.cls,p.Exception))&&(e=p.ExceptionGroup);const r=Qt(e,[t,n]);return r.d.message=t,r.d.exceptions=new b(n),r}function ga(e,t){if((o=>t.some(a=>ce(o.cls,a)))(e))return[e,null];if(!ce(e.cls,p.BaseExceptionGroup))return[null,e];const r=[],s=[];for(const o of e.d.exceptions.items){const[a,l]=ga(o,t);a&&r.push(a),l&&s.push(l)}const i=o=>{const a=Es(e.cls,e.d.message,o);return a.cause=e.cause,a.context=e.context,a};return[r.length?s.length?i(r):e:null,s.length?r.length?i(s):e:null]}function tu(e,t,n){const r=en(t),s=!ce(r.cls,p.BaseExceptionGroup);let i=s?Es(p.BaseExceptionGroup,"",[r]):r;const o=[];for(const a of e.handlers){if(!i)break;const l=A(a.type,n),f=l instanceof b?l.items:[l];for(const m of f){if(!(m instanceof V)||!ce(m,p.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",a.line);if(ce(m,p.BaseExceptionGroup))throw c("TypeError","catching ExceptionGroup with except* is not allowed. Use except instead.",a.line)}const[u,_]=ga(i,f);if(!u)continue;i=_;const d=yn(u,t.line);try{ha(a,d,n)}catch(m){const g=zt(m);if(!g)throw m;const y=en(g);y!==u?o.push(y):i=i?Es(r.cls,r.d?r.d.message:"",[u,...i.d.exceptions.items]):u}}if(o.length)throw yn(Es(p.BaseExceptionGroup,"",i?[...o,i]:o),t.line);if(i)throw s&&i.d.exceptions.items.length===1&&i.d.exceptions.items[0]===r?t:yn(i,t.line);return 0}function nu(e,t){let n=0,r=!1;try{let s=null;try{n=je(e.body,t)}catch(i){if(s=zt(i),!s)throw r=!0,i}if(s&&e.handlers.length&&e.handlers[0].star)n=tu(e,s,t);else if(s){let i=null;for(const o of e.handlers)if(ma(o,s,t)){i=o;break}if(!i)throw s;n=ha(i,s,t)}else n===0&&e.orelse.length&&(n=je(e.orelse,t))}catch(s){throw zt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=je(e.finalbody,t);if(s!==0)return s}}return n}function ks(e,t){if(e!==null&&typeof e=="object"&&e.cls)return Ne(e.cls,t)}function ya(e,t,n){if(t===e.items.length)return je(e.body,n);const r=e.items[t],s=A(r.ctx,n),i=ks(s,"__enter__"),o=ks(s,"__exit__");if(i===void 0||o===void 0)throw c("TypeError",`'${I(s)}' object does not support the context manager protocol`,e.line);const a=C(i,s,[]);r.target&&Qe(r.target,a,n);let l;try{l=ya(e,t+1,n)}catch(f){const u=zt(f);if(!u)throw f;const _=en(u);h.excStack.push(u);let d;try{d=L(C(o,s,[_.cls,_,null]))}finally{h.excStack.pop()}if(d)return 0;throw u}return C(o,s,[null,null,null]),l}function ru(e,t){const n=A(e.subject,t);for(const r of e.cases)if(Ft(r.pattern,n,t)&&(!r.guard||L(A(r.guard,t))))return je(r.body,t);return 0}const su=new Set(["bool","bytearray","bytes","dict","float","frozenset","int","list","set","str","tuple"]);function iu(e){return typeof e=="string"||e instanceof O||e instanceof $?null:Array.isArray(e)?e:e instanceof b?e.items:e instanceof ye||e instanceof re&&e.cls.seqMatch?P(e):null}function Ft(e,t,n){switch(e.p){case"wild":return!0;case"capture":return nt(e.target,t,n),!0;case"lit":return Me(t,A(e.e,n));case"single":return t===e.v;case"value":return Me(t,A(e.e,n));case"as":return Ft(e.pat,t,n)?(nt(e.target,t,n),!0):!1;case"or":for(const r of e.alts)if(Ft(r,t,n))return!0;return!1;case"seq":{const r=iu(t);if(!r)return!1;const s=e.items.findIndex(a=>a.p==="star"),i=e.items.length;if(s<0){if(r.length!==i)return!1;for(let a=0;a<i;a++)if(!Ft(e.items[a],r[a],n))return!1;return!0}if(r.length<i-1)return!1;const o=i-s-1;for(let a=0;a<s;a++)if(!Ft(e.items[a],r[a],n))return!1;for(let a=0;a<o;a++)if(!Ft(e.items[s+1+a],r[r.length-o+a],n))return!1;return e.items[s].target&&nt(e.items[s].target,r.slice(s,r.length-o),n),!0}case"map":{if(!(t instanceof $))return!1;const r=[];for(let s=0;s<e.keys.length;s++){const i=A(e.keys[s],n);let o=lt(t,i);if(o===void 0&&t.cls)try{o=_e(t,i)}catch{o=void 0}if(o===void 0||!Ft(e.pats[s],o,n))return!1;r.push(i)}if(e.target){const s=Fn(t);for(const i of r)rr(s,i);nt(e.target,s,n)}return!0}case"class":{const r=A(e.cls,n);if(!(r instanceof V))throw c("TypeError","called match pattern must be a class");if(!ce(Se(t),r))return!1;if(e.args.length)if(!r.user&&su.has(r.name)&&!F(Se(t),"__match_args__")){if(e.args.length>1)throw c("TypeError",`${r.name}() accepts 1 positional sub-pattern (${e.args.length} given)`);if(!Ft(e.args[0],t,n))return!1}else{const s=Ne(r,"__match_args__"),i=s===void 0?[]:$t(s);if(e.args.length>i.length)throw c("TypeError",`${r.name}() accepts ${i.length} positional sub-pattern${i.length===1?"":"s"} (${e.args.length} given)`);for(let o=0;o<e.args.length;o++){let a;try{a=We(t,i[o])}catch(l){if(l instanceof ue&&Ve(l,p.AttributeError))return!1;throw l}if(!Ft(e.args[o],a,n))return!1}}for(const{name:s,pat:i}of e.kwargs){let o;try{o=We(t,s)}catch(a){if(a instanceof ue&&Ve(a,p.AttributeError))return!1;throw a}if(!Ft(i,o,n))return!1}return!0}}return!1}function wa(e,t,n){const r=e.params,s=[];let i=null;for(const l of r.args)l.def&&s.push(A(l.def,t));for(const l of r.kwonly)l.def&&((i||(i=new H))[l.name]=A(l.def,t));const o=t.isClass?t.parent:t,a=new xe(n,r,s,i,e.k==="Lambda"?e.lbody:e.body,o,e);return a.g=h.globals,t.isClass?(a.qualname=(t.vars.__qualname__||"")+"."+n,a.ce=t):t.f&&(a.qualname=t.f.qualname+".<locals>."+n),a.doc=e.doc===void 0?null:e.doc,r.ann&&(a.annP=r.ann,a.annEnv=t),a}const zi=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Pi(e){const t=e.map(n=>`'${n}'`);return t.length===1?t[0]:t.length===2?t.join(" and "):t.slice(0,-1).join(", ")+", and "+t[t.length-1]}function ou(e,t,n,r){const s=e.P,i=s.args,o=i.length,a=e.qualname+"()",l=Math.min(t.length,o);for(let d=0;d<l;d++)r[i[d].name]=t[d];if(t.length>o){if(s.vararg===null){const d=e.defaults.length,m=t.length,g=d?`from ${o-d} to ${o}`:String(o);throw c("TypeError",`${a} takes ${g} positional argument${o===1&&!d?"":"s"} but ${m} ${m===1?"was":"were"} given`)}r[s.vararg]=new b(t.slice(o))}else s.vararg!==null&&(r[s.vararg]=new b([]));let f=s.kwarg!==null?new $:null;if(n!==null)for(const d in n){let m=-1;for(let g=0;g<o;g++)if(i[g].name===d){m=g;break}if(m>=s.posonly){if(m<l)throw c("TypeError",`${a} got multiple values for argument '${d}'`);r[d]=n[d];continue}if(s.kwonly.some(g=>g.name===d)){r[d]=n[d];continue}if(f!==null){se(f,d,n[d]);continue}throw m>=0?c("TypeError",`${a} got some positional-only arguments passed as keyword arguments: '${i.slice(0,s.posonly).map(g=>g.name).filter(g=>g in n).join(", ")}'`):c("TypeError",`${a} got an unexpected keyword argument '${d}'`)}const u=o-e.defaults.length;let _=null;for(let d=l;d<o;d++){const m=i[d].name;r[m]===void 0&&(d>=u?r[m]=e.defaults[d-u]:(_||(_=[])).push(m))}if(_)throw c("TypeError",`${a} missing ${zi(_.length,"required positional argument")}: ${Pi(_)}`);for(const d of s.kwonly)if(r[d.name]===void 0){const m=e.kwdefaults!==null?e.kwdefaults[d.name]:void 0;m!==void 0?r[d.name]=m:(_||(_=[])).push(d.name)}if(_)throw c("TypeError",`${a} missing ${zi(_.length,"required keyword-only argument")}: ${Pi(_)}`);f!==null&&(r[s.kwarg]=f)}function ba(e,t,n){const r=e.P,s=new H;if(r.simple&&n===null&&t.length===r.args.length){const i=r.args;for(let o=0;o<i.length;o++)s[i[o].name]=t[o]}else ou(e,t,n,s);return s}function au(e,t,n){const r=Ot(ba(e,t,n),e.parent,!1,e),s=e.node;return s.isAsync&&s.agen===void 0&&(s.agen=!!s.isGen&&lu(s)),new Ue(e,r,s.isAsync?s.agen?"agen":"coro":"gen",()=>du(e,r),e.name)}function wn(e,t,n){if(e.node.isGen||e.node.isAsync)return au(e,t,n);const r=Ot(ba(e,t,n),e.parent,!1,e),s=e.body;if(++h.depth>=h.recLimit)throw h.depth--,c("RecursionError","maximum recursion depth exceeded");const i=h.frame,o=h.line,a=h.globals;h.frame=r,h.globals=e.g;try{for(let l=0,f;l<s.length;l++)if((f=Mt(s[l],r))!==0)return f===Pe?r.ret:null;return null}catch(l){throw l instanceof RangeError?zt(l):(l instanceof ue&&!l.line&&(l.line=h.line),l)}finally{h.depth--,h.frame=i,h.line=o,h.globals=a}}function lu(e){let t=!1;const n=r=>{if(!(t||r===null||typeof r!="object")){if(Array.isArray(r)){r.forEach(n);return}if(r.k==="Yield"||r.k==="YieldFrom"){t=!0;return}if(!aa.has(r.k))for(const s in r)s!=="line"&&n(r[s])}};return e.body.forEach(n),t}function D(e,t,n){if(e instanceof xe)return wn(e,t,n);if(e instanceof me||e instanceof ln)return e.fn(t,n);if(e instanceof He){const r=e.f,s=[e.self];for(let i=0;i<t.length;i++)s.push(t[i]);return r instanceof xe?wn(r,s,n):D(r,s,n)}if(e instanceof V)return e.fast!==null?e.fast(t,n):xu(e,t,n);if(e instanceof Ze){const r=D(e.origin,t,n);return r instanceof re&&r.d&&(r.d.__orig_class__=e),r}if(e!==null&&typeof e=="object"){if(e.cls){const r=F(e.cls,"__call__");if(r!==void 0)return C(r,e,t,n)}if(e instanceof wt)return D(e.f,t,n)}throw c("TypeError",`'${I(e)}' object is not callable`)}function C(e,t,n,r){if(e instanceof xe){const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return wn(e,s,r||null)}if(e instanceof me){if(!e.meth)return e.fn(n,r||null);const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return e.fn(s,r||null)}return D(Ln(e,t,Se(t)),n,r||null)}class Ue{constructor(t,n,r,s,i){this.f=t,this.env=n,this.kind=r,this.start=s,this.name=i,this.it=null,this.state=0,this.ret=null,this.g=t?t.g:h.globals}typ(){return this.kind==="coro"?p.coroutine:this.kind==="agen"?p.async_generator:p.generator}}const xa=0,fu=1,Ns=2,Pt=3;function bn(e,t,n){if(e.state===Pt){if(t===1)throw n;return E}if(e.state===Ns)throw c("ValueError",`${e.kind==="coro"?"coroutine":"generator"} already executing`);if(e.it===null){if(t===0&&n!==null&&n!==void 0)throw c("TypeError","can't send non-None value to a just-started generator");if(t===1)throw e.state=Pt,n;e.it=e.start()}if(++h.depth>=h.recLimit)throw h.depth--,c("RecursionError","maximum recursion depth exceeded");e.state=Ns;const r=h.frame,s=h.line,i=h.globals;h.frame=e.env,h.globals=e.g;let o;try{o=t===1?e.it.throw(n):e.it.next(n)}catch(a){throw e.state=Pt,a instanceof ue&&Br(a)&&!(t===1&&a===n)?c("RuntimeError",`${e.kind==="coro"?"coroutine":"generator"} raised StopIteration`):a instanceof RangeError?zt(a):a}finally{h.depth--,h.frame=r,h.line=s,h.globals=i,e.state===Ns&&(e.state=fu)}return o.done?(e.state=Pt,e.ret=o.value,E):o.value}const uu=e=>bn(e,0,null);function ar(e){const t=c("StopIteration","");return e!=null&&(t.args=[e]),t}function cu(e,t){const n=bn(e,0,t);if(n===E)throw ar(e.ret);return n}function _u(e,t){const n=bn(e,1,t);if(n===E)throw ar(e.ret);return n}function Ea(e){if(e.state===xa||e.state===Pt)return e.state=Pt,null;const t=yn(Qt(p.GeneratorExit,[]),h.line);try{bn(e,1,t)}catch(n){if(n===t||n instanceof ue&&(Ve(n,p.GeneratorExit)||Br(n)))return null;throw n}if(e.state!==Pt)throw c("RuntimeError","generator ignored GeneratorExit");return null}function*ka(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.isAsync?fe(r,"__aiter__",[],null):null,l=i.isAsync?null:W(r);for(;;){let f;if(a!==null)try{f=yield*lr(fe(a,"__anext__",[],null))}catch(_){if(_ instanceof ue&&Ve(_,p.StopAsyncIteration))break;throw _}else if((f=l())===E)break;pe(),Qe(i.target,f,n);let u=!0;for(const _ of i.ifs)if(!L(yield*te(_,n))){u=!1;break}if(u)if(!o)yield*ka(e,t+1,n,yield*te(e.gens[t+1].iter,n),s);else if(e.kind==="list")s.push(yield*te(e.elt,n));else if(e.kind==="set")Xt(s,yield*te(e.elt,n));else{const _=yield*te(e.elt,n);se(s,_,yield*te(e.value,n))}}}function*du(e,t){return(yield*ot(e.body,t))===Pe?t.ret:null}function*pu(e,t,n){yield*Na(e,0,t,n)}function*Na(e,t,n,r){const s=e.gens[t],i=t+1===e.gens.length;e:for(let o=r();o!==E;o=r()){pe(),Qe(s.target,o,n);for(const a of s.ifs)if(!L(A(a,n)))continue e;i?yield A(e.elt,n):yield*Na(e,t+1,n,W(A(e.gens[t+1].iter,n)))}}function*ot(e,t){for(let n=0;n<e.length;n++){const r=e[n],s=r.y?yield*mu(r,t):Mt(r,t);if(s!==0)return s}return 0}const te=function*(e,t){return e.y?yield*Ui(e,t):A(e,t)};function*mu(e,t){switch(pe(),h.line=e.line,e.k){case"Expr":return yield*Ui(e.e,t),0;case"Assign":{const n=yield*te(e.value,t);for(const r of e.targets)Qe(r,n,t);return 0}case"AnnAssign":return e.value&&Qe(e.target,yield*te(e.value,t),t),0;case"AugAssign":{const n=e.target;if(n.k==="Name"){const i=Lr(n,t);return nt(n,gn(e.op,i,yield*te(e.value,t)),t),0}if(n.k==="Attr"){const i=A(n.obj,t),o=We(i,n.name);return Ts(i,n.name,gn(e.op,o,yield*te(e.value,t))),0}const r=A(n.obj,t),s=A(n.idx,t);return ut(r,s,gn(e.op,_e(r,s),yield*te(e.value,t))),0}case"Return":return t.ret=e.value?yield*te(e.value,t):null,Pe;case"If":return L(yield*te(e.test,t))?yield*ot(e.body,t):yield*ot(e.orelse,t);case"While":for(;L(yield*te(e.test,t));){const n=yield*ot(e.body,t);if(n===dn)return 0;if(n===Pe)return Pe;pe()}return yield*ot(e.orelse,t);case"For":{const n=yield*te(e.iter,t);if(e.isAsync){const s=fe(n,"__aiter__",[],null);for(;;){let i;try{i=yield*lr(fe(s,"__anext__",[],null))}catch(a){if(a instanceof ue&&Ve(a,p.StopAsyncIteration))break;throw a}Qe(e.target,i,t);const o=yield*ot(e.body,t);if(o===dn)return 0;if(o===Pe)return Pe}return yield*ot(e.orelse,t)}const r=W(n);for(let s=r();s!==E;s=r()){Qe(e.target,s,t);const i=yield*ot(e.body,t);if(i===dn)return 0;if(i===Pe)return Pe;pe()}return yield*ot(e.orelse,t)}case"Try":{let n=0,r=!1;try{let s=null;try{n=yield*ot(e.body,t)}catch(i){if(s=zt(i),!s)throw r=!0,i}if(s){let i=null;for(const o of e.handlers)if(ma(o,s,t)){i=o;break}if(!i)throw s;i.target&&nt(i.target,en(s),t),h.excStack.push(s);try{n=yield*ot(i.body,t)}finally{h.excStack.splice(h.excStack.lastIndexOf(s),1)}}else n===0&&e.orelse.length&&(n=yield*ot(e.orelse,t))}catch(s){throw zt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=yield*ot(e.finalbody,t);if(s!==0)return s}}return n}case"With":return yield*Ia(e,0,t);case"Match":{const n=yield*te(e.subject,t);for(const r of e.cases)if(Ft(r.pattern,n,t)&&(!r.guard||L(A(r.guard,t))))return yield*ot(r.body,t);return 0}case"Raise":{if(e.exc&&e.exc.y){const n=yield*Ui(e.exc,t);throw Ri({exc:{k:"Val",v:n},cause:e.cause,line:e.line},t)}throw Ri(e,t)}case"Assert":if(!L(yield*te(e.test,t)))throw c("AssertionError",e.msg?X(A(e.msg,t)):"",e.line);return 0;case"Del":return Mt(e,t)}return Mt(e,t)}function*Ia(e,t,n){if(t===e.items.length)return yield*ot(e.body,n);const r=e.items[t],s=yield*te(r.ctx,n),i=e.isAsync,o=ks(s,i?"__aenter__":"__enter__"),a=ks(s,i?"__aexit__":"__exit__");if(o===void 0||a===void 0)throw c("TypeError",`'${I(s)}' object does not support the ${i?"asynchronous ":""}context manager protocol`,e.line);let l=C(o,s,[]);i&&(l=yield*lr(l)),r.target&&Qe(r.target,l,n);let f;try{f=yield*Ia(e,t+1,n)}catch(_){const d=zt(_);if(!d)throw _;const m=en(d);let g=C(a,s,[m.cls,m,null]);if(i&&(g=yield*lr(g)),L(g))return 0;throw d}const u=C(a,s,[null,null,null]);return i&&(yield*lr(u)),f}function*Is(e){if(!(e instanceof Ue)){const r=W(e);for(let s=r();s!==E;s=r())yield s;return null}let t=0,n=null;for(;;){let r;try{r=bn(e,t,n)}catch(s){throw s}if(r===E)return e.ret;try{n=yield r,t=0}catch(s){if(s instanceof ue&&Ve(s,p.GeneratorExit))throw Ea(e),s;t=1,n=s}}}function*lr(e){if(e instanceof Ue&&e.kind==="coro")return yield*Is(e);if(e!==null&&typeof e=="object"&&e.cls){const t=F(e.cls,"__await__");if(t!==void 0)return yield*Is(C(t,e,[]))}if(e instanceof Ue&&e.isIterCoro)return yield*Is(e);throw c("TypeError",`'${I(e)}' object can't be awaited`)}class ji{constructor(t){this.v=t}}function*hu(e,t,n){for(;;){const r=bn(e,t,n);if(r===E)throw c("StopAsyncIteration","");if(r instanceof ji)return r.v;try{n=yield r,t=0}catch(s){t=1,n=s}}}const Vi=(e,t,n,r)=>new Ue(null,e.env,"coro",()=>hu(e,t,n),r);function*gu(e){if(e.state===xa||e.state===Pt)return e.state=Pt,null;let t=1,n=yn(Qt(p.GeneratorExit,[]),h.line);for(;;){let r;try{r=bn(e,t,n)}catch(s){if(s instanceof ue&&(Ve(s,p.GeneratorExit)||Ve(s,p.StopAsyncIteration)))return null;throw s}if(r===E)return null;if(r instanceof ji)throw c("RuntimeError","async generator ignored GeneratorExit");try{n=yield r,t=0}catch(s){t=1,n=s}}}function yu(e){switch(e.k){case"BinOp":return["l","r"];case"Unary":case"Starred":return["e"];case"Attr":return["obj"];case"Index":return e.idx.k==="Slice"?["obj"]:["obj","idx"];case"NamedExpr":return["value"]}return null}function*Ui(e,t){switch(e.k){case"Yield":{const r=e.e?yield*te(e.e,t):null;return yield t.f!==null&&t.f.node.isAsync?new ji(r):r}case"YieldFrom":{const r=yield*te(e.e,t);if(r instanceof Ue&&r.kind==="coro")throw c("TypeError","cannot 'yield from' a coroutine object in a non-coroutine generator");return yield*Is((r instanceof Ue,r))}case"Await":return yield*lr(yield*te(e.e,t));case"BoolOp":{const r=yield*te(e.l,t);return e.op==="and"?L(r)?yield*te(e.r,t):r:L(r)?r:yield*te(e.r,t)}case"IfExp":return L(yield*te(e.test,t))?yield*te(e.body,t):yield*te(e.orelse,t);case"Compare":{let r=yield*te(e.first,t);for(let s=0;s<e.ops.length;s++){const i=yield*te(e.rest[s],t);if(!Sr(e.ops[s],r,i))return!1;r=i}return!0}case"List":case"Tuple":case"Set":{const r=[];for(const s of e.items)if(s.k==="Starred")for(const i of $t(yield*te(s.e,t)))r.push(i);else r.push(yield*te(s,t));return e.k==="List"?r:e.k==="Tuple"?new b(r):ea(r,!1)}case"Dict":{const r=new $;for(let s=0;s<e.keys.length;s++){if(e.keys[s]===null){ft(r,yield*te(e.vals[s],t));continue}const i=yield*te(e.keys[s],t);se(r,i,yield*te(e.vals[s],t))}return r}case"Call":{const r=e.fn;let s;r.k==="Attr"?s=We(yield*te(r.obj,t),r.name):s=yield*te(r,t);const i=[];for(const a of e.args){const l=yield*te(a.e,t);if(a.star)for(const f of $t(l))i.push(f);else i.push(l)}let o=null;for(const a of e.kwargs){const l=yield*te(a.e,t);if(o||(o=new H),a.name!==null)o[a.name]=l;else{const f=new $;ft(f,l);for(const[u,_]of f.m.values())o[u]=_}}return D(s,i,o)}case"Comp":{const r=yield*te(e.gens[0].iter,t),s=Ot(new H,t.isClass?t.parent:t,!1,null),i=e.kind==="list"?[]:e.kind==="set"?new j(!1):new $;return yield*ka(e,0,s,r,i),i}case"FStr":{let r="";for(const s of e.parts){if(typeof s=="string"){r+=s;continue}let i=yield*te(s.e,t);s.conv==="r"?i=U(i):s.conv==="s"?i=X(i):s.conv==="a"&&(i=or(i)),r+=cr(i,typeof s.spec=="string"?s.spec:Li(s.spec,t))}return r}}const n=yu(e);if(n){const r=Object.assign({},e);for(const s of n)r[s]={k:"Val",v:yield*te(e[s],t)};return A(r,t)}throw c("SyntaxError","'yield' can't be used in this part of an expression in this game",e.line)}function Ne(e,t){const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r].d[t];if(s!==void 0)return s}}function F(e,t){if(!e.user)return;const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r];if(!s.user)continue;const i=s.d[t];if(i!==void 0)return i}}function ce(e,t){if(e===t)return!0;if(t instanceof b)return t.items.some(n=>ce(e,n));if(t instanceof _t)return t.args.some(n=>ce(e,n===null?p.NoneType:n));if(t instanceof V&&t.subhook){const n=t.subhook(e);if(n!==void 0)return n}return e.mro.includes(t)}const Ta=(e,t)=>ce(Se(e),t);function Ct(e){const t=e.bases.map(r=>r.mro.slice()).concat([e.bases.slice()]),n=[e];for(;;){const r=t.filter(i=>i.length);if(!r.length)return n;let s=null;for(const i of r){const o=i[0];if(!r.some(a=>a.indexOf(o)>0)){s=o;break}}if(!s)throw c("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${e.bases.map(i=>i.name).join(", ")}`);n.push(s);for(const i of r)i[0]===s&&i.shift()}}function Sa(e){let t="object";for(const n of e)if(n.layout!=="object"){if(t!=="object"&&t!==n.layout&&!(t==="exc"&&n.layout==="exc"))throw c("TypeError","multiple bases have instance lay-out conflict");t=n.layout}return t}function wu(e,t){const n=e.decorators.map(m=>A(m,t)),r=e.tparams?Fo(e.tparams,t.isClass?t.parent:t,e.line):null,s=r||t,i=[];for(const m of e.bases)m.star?i.push(...$t(A(m.e,s))):i.push(A(m.e,s));const o=new H;for(const m of e.keywords)if(m.name===null){const g=new $;ft(g,A(m.e,s));for(const[y,N]of g.m.values())o[y]=N}else o[m.name]=A(m.e,s);const a=new H;a.__module__=h.globals.__name__!==void 0?h.globals.__name__:"__main__",a.__qualname__=t.isClass?t.vars.__qualname__+"."+e.name:t.f?t.f.qualname+".<locals>."+e.name:e.name,e.doc!==null&&e.doc!==void 0&&(a.__doc__=e.doc);const l=Ot(a,r||(t.isClass?t.parent:t),!0,null);l.ann=null;const f=Aa(i);let u=o.metaclass;if(delete o.metaclass,u===void 0)for(const m of f)m.meta&&m.meta.user&&(u===void 0||ce(m.meta,u))&&(u=m.meta);const _=h.line;je(e.body,l),h.line=_;let d;u!==void 0&&!(u instanceof V&&!u.user)?d=D(u,[e.name,new b(i),bu(a,l)],jt(o)?o:null):d=$a(e.name,f,a,u instanceof V&&u!==p.type?u:null,o,l),r&&d instanceof V&&(d.tparams=r.tparams,d.generic=!0);for(let m=n.length-1;m>=0;m--)d=D(n[m],[d],null);nt(e.target,d,t)}function Aa(e){const t=[];for(const n of e)if(n instanceof V)t.push(n);else if(n instanceof Ze&&n.origin instanceof V)t.push(n.origin);else if(n!==null&&typeof n=="object"&&n.mroEntry)t.push(n.mroEntry);else throw c("TypeError",`bases must be types, not ${I(n)}`);return t}function $a(e,t,n,r,s,i){t.length||(t=[p.object]);for(const l of t)if(l.final)throw c("TypeError",`type '${l.name}' is not an acceptable base type`);if(!r)for(const l of t){const f=l.meta;f&&(!r||ce(f,r))&&(r=f)}const o=new V(e,t,n,r&&r!==p.type?r:null);o.module=n.__module__||"__main__",o.qualname=n.__qualname__||e,delete n.__qualname__,o.user=!0;for(const l of t)l.user&&(l.subs||(l.subs=[])).push(o);if(o.mro=Ct(o),o.layout=Sa(t),si(n,"__slots__")){const l=n.__slots__,f=typeof l=="string"?[l]:P(l).map(d=>X(d)),u=new Set(f);let _=!1;for(const d of o.mro.slice(1))if(d.user)if(d.slots)for(const m of d.slots)u.add(m);else _=!0;_||(o.slots=u)}n.__doc__!==void 0&&(o.doc=n.__doc__),o.ann=i?i.ann:null,n.__new__ instanceof xe&&(n.__new__=new wt(n.__new__));for(const l of["__init_subclass__","__class_getitem__"])n[l]instanceof xe&&(n[l]=new Te(n[l]));si(n,"__eq__")&&!si(n,"__hash__")&&(n.__hash__=null);for(const l in n){let f=n[l];if((f instanceof wt||f instanceof Te)&&(f=f.f),f instanceof yt){f.name===null&&(f.name=l);for(const u of[f.fget,f.fset,f.fdel])u instanceof xe&&i&&u.ce===i&&(u.owner=o)}f instanceof xe&&i&&f.ce===i&&(f.owner=o)}o.ga=!!F(o,"__getattribute__")||!!F(o,"__getattr__"),t.some(l=>l.seqMatch)&&(o.seqMatch=!0);for(const l of t)l.onSubclass&&l.onSubclass(o);for(const l in n){const f=n[l];if(f!==null&&typeof f=="object"&&f.cls){const u=F(f.cls,"__set_name__");u!==void 0&&C(u,f,[o,l])}}const a=Oa(o,o,"__init_subclass__");if(a!==void 0&&a!==p.object.d.__init_subclass__)D(a instanceof Te?new He(o,a.f):a,[],jt(s)?s:null);else if(jt(s))throw c("TypeError",`${e}.__init_subclass__() takes no keyword arguments`);return o}const jt=e=>{for(const t in e)return!0;return!1};function xn(e){const t=new $;for(const n in e)e[n]!==void 0&&se(t,n,e[n]);return t}function bu(e,t){const n=xn(e);return n.cenv=t,n}function xu(e,t,n){if(e.meta&&e.meta.user){const r=F(e.meta,"__call__");if(r!==void 0)return C(r,e,t,n)}return wl(e,t,n)}function Oa(e,t,n){const r=t.mro;let s=r.indexOf(e);for(s++;s>0&&s<r.length;s++){const i=r[s].d[n];if(i!==void 0)return i}}function Eu(e){if(e.length>=1){const t=e[0],n=e.length>1?e[1]:null;if(!(t instanceof V))throw c("TypeError",`super() argument 1 must be a type, not ${I(t)}`);return new ns(t,n)}for(let t=h.frame;t;t=t.parent){const n=t.f;if(n&&n.owner){const r=n.P.args.length?n.P.args[0].name:n.P.vararg;let s=r?t.vars[r]:void 0;if(s instanceof b&&!n.P.args.length&&(s=s.items[0]),s===void 0)throw c("RuntimeError","super(): no arguments");return new ns(n.owner,s)}}throw c("RuntimeError","super(): no arguments")}function ku(e,t){const n=e.obj,r=n instanceof V&&ce(n,e.start),s=r?n:Se(n),i=Oa(e.start,s,t);if(i===void 0){if(t==="__class__")return p.super;throw c("AttributeError",`'super' object has no attribute '${t}'`)}return r?i instanceof Te?new He(n,i.f):i instanceof wt?i.f:i:Ln(i,n,s)}function Ma(e){return e instanceof yt?!0:e!==null&&typeof e=="object"&&e.cls&&e.cls.user?F(e.cls,"__set__")!==void 0||F(e.cls,"__delete__")!==void 0:!1}function Ln(e,t,n){if(e instanceof xe)return new He(t,e);if(e instanceof me)return e.meth||e.bind?new He(t,e):e;if(e instanceof yt){if(e.fget===null)throw c("AttributeError",`property '${e.name}' of '${n.name}' object has no getter`);return D(e.fget,[t],null)}if(e instanceof wt)return e.f;if(e instanceof Te)return new He(n,e.f);if(e!==null&&typeof e=="object"&&e.cls&&e.cls.user){const r=F(e.cls,"__get__");if(r!==void 0)return C(r,e,[t,n])}return e}function Rr(e,t){const n=c("AttributeError",`'${I(e)}' object has no attribute '${t}'`);return n.name=t,n}function Fa(e,t){const n=e.cls;if(n.ga){const o=F(n,"__getattribute__");if(o!==void 0)try{return C(o,e,[t])}catch(a){const l=F(n,"__getattr__");if(l!==void 0&&a instanceof ue&&Ve(a,p.AttributeError))return C(l,e,[t]);throw a}}const r=Ne(n,t);if(r!=null&&Ma(r))return Ln(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return Ln(r,e,n);const i=Ca(e,t);if(i!==void 0)return i;if(n.ga){const o=F(n,"__getattr__");if(o!==void 0)return C(o,e,[t])}throw Rr(e,t)}function Nu(e,t){const n=Se(e),r=Ne(n,t);if(r!=null&&Ma(r))return Ln(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return Ln(r,e,n);const i=Ca(e,t);if(i!==void 0)return i;throw Rr(e,t)}function Ca(e,t){switch(t){case"__class__":return e.cls;case"__dict__":return va(e);case"__doc__":return e.cls.doc;case"__module__":return e.cls.module}if(e.cls.layout==="exc"){switch(t){case"args":return e.args;case"__cause__":return e.cause===void 0?null:e.cause;case"__context__":return e.context===void 0?null:e.context;case"__traceback__":return null;case"__suppress_context__":return!!e.cause;case"__notes__":if(e.notes)return e.notes;break}if(t==="value"&&ce(e.cls,p.StopIteration))return e.args.items.length?e.args.items[0]:null;if(t==="code"&&ce(e.cls,p.SystemExit))return e.args.items.length===1?e.args.items[0]:e.args.items.length?e.args:null;if(t==="name"&&ce(e.cls,p.NameError))return null}}function va(e){(e.d===null||e.d===void 0)&&(e.d=new H);const t=new $,n=e.d;for(const r in n)n[r]!==void 0&&se(t,r,n[r]);return t.ns=n,t}function We(e,t){if(e instanceof re)return Fa(e,t);if(e instanceof Be){const r=e.attrs[t];if(r!==void 0)return r;if(t==="__name__")return e.name;if(t==="__dict__")return xn(e.attrs);const s=c("AttributeError",`module '${e.name}' has no attribute '${t}'`);throw s.name=t,s}if(e instanceof V)return Iu(e,t);if(e!==null&&typeof e=="object"&&e.cls)return Fa(e,t);const n=qs(e);if(n!==null){const r=n[t];if(r!==void 0)return new ln(e,t,(s,i)=>r(e,s,i||B))}return e instanceof ns?ku(e,t):Tu(e,t)}function Iu(e,t){const n=Ne(e,t);if(n!==void 0){if(n instanceof wt)return n.f;if(n instanceof Te)return new He(e,n.f);if(n!==null&&typeof n=="object"&&n.cls&&n.cls.user){const i=F(n.cls,"__get__");if(i!==void 0)return C(i,n,[null,e])}return n}switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__module__":return e.module;case"__mro__":return new b(e.mro.slice());case"__bases__":return new b(e.bases.slice());case"__base__":return e.bases.length?e.bases[0]:null;case"__dict__":return xn(e.d);case"__doc__":return e.doc;case"__class__":return Se(e);case"__annotations__":return Da(e);case"__type_params__":return e.tparams||new b([]);case"mro":return new me("mro",()=>e.mro.slice());case"__subclasses__":return new me("__subclasses__",()=>(e.subs||[]).slice());case"__members__":if(e.members)return e.members();break}const r=Ne(e.meta||p.type,t);if(r!==void 0)return Ln(r,e,e.meta||p.type);const s=c("AttributeError",`type object '${e.name}' has no attribute '${t}'`);throw s.name=t,s}function Da(e){const t=new $;for(const n of e.mro.slice().reverse())if(!(n!==e||!n.ann))for(const r of n.ann){let s;try{s=A(r.node,Ot(n.d,null,!0,null))}catch{s=r.node.k==="Name"?r.node.id:"?"}se(t,r.name,s)}return t}function Ts(e,t,n){if(e instanceof re||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof V)){const r=e.cls.user?F(e.cls,"__setattr__"):void 0;if(r!==void 0){C(r,e,[t,n]);return}qa(e,t,n);return}if(e instanceof V){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.name}'`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:e.d[t]=n,(t==="__getattr__"||t==="__getattribute__")&&(e.ga=!0);return}if(e instanceof xe){t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:t==="__defaults__"?e.defaults=n===null?[]:$t(n).slice():(e.d||(e.d=new H))[t]=n;return}if(e instanceof Be){e.attrs[t]=n;return}if(e instanceof me&&e.d){e.d[t]=n;return}throw c("AttributeError",`'${I(e)}' object has no attribute '${t}' and no __dict__ for setting new attributes`)}function qa(e,t,n){const r=e.cls,s=Ne(r,t);if(s instanceof yt){if(s.fset===null)throw c("AttributeError",`property '${s.name}' of '${r.name}' object has no setter`);D(s.fset,[e,n],null);return}if(s!==null&&typeof s=="object"&&s!==void 0&&s.cls&&s.cls.user){const i=F(s.cls,"__set__");if(i!==void 0){C(i,s,[e,n]);return}}if(r.layout==="exc"){if(t==="args"){e.args=new b(P(n));return}if(t==="__cause__"){e.cause=n;return}if(t==="__context__"){e.context=n;return}if(t==="__traceback__"||t==="__suppress_context__")return}if(t==="__class__"){if(!(n instanceof V))throw c("TypeError","__class__ must be set to a class");e.cls=n;return}if(r.slots&&!r.slots.has(t)&&!r.slots.has("__dict__"))throw c("AttributeError",`'${r.name}' object has no attribute '${t}' and no __dict__ for setting new attributes`);(e.d===null||e.d===void 0)&&(e.d=new H),e.d[t]=n}function La(e,t){if(e instanceof re||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof V)){const n=e.cls.user?F(e.cls,"__delattr__"):void 0;if(n!==void 0){C(n,e,[t]);return}Ba(e,t);return}if(e instanceof V&&e.user&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof xe&&e.d&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof Be&&e.attrs[t]!==void 0){delete e.attrs[t];return}throw Rr(e,t)}function Ba(e,t){const n=Ne(e.cls,t);if(n instanceof yt){if(n.fdel===null)throw c("AttributeError",`property '${n.name}' of '${e.cls.name}' object has no deleter`);D(n.fdel,[e],null);return}if(!e.d||e.d[t]===void 0)throw Rr(e,t);delete e.d[t]}function zr(e,t){try{return We(e,t),!0}catch(n){if(n instanceof ue&&Ve(n,p.AttributeError))return!1;throw n}}function Tu(e,t){if(t==="__class__")return Se(e);if(typeof e=="bigint"||typeof e=="boolean")switch(t){case"real":case"numerator":return R(e);case"imag":return 0n;case"denominator":return 1n}else if(typeof e=="number"){if(t==="real")return e;if(t==="imag")return 0}else if(e instanceof v){if(t==="real")return e.re;if(t==="imag")return e.im}else if(e instanceof ye||e instanceof we){if(t==="start"||t==="stop"||t==="step")return e[t]}else if(e instanceof xe){switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__doc__":return e.doc;case"__module__":return e.g&&e.g.__name__!==void 0?e.g.__name__:"__main__";case"__globals__":return jn(e.g||h.globals);case"__wrapped__":if(e.d&&e.d.__wrapped__!==void 0)return e.d.__wrapped__;break;case"__defaults__":return e.defaults.length?new b(e.defaults.slice()):null;case"__kwdefaults__":return e.kwdefaults?xn(e.kwdefaults):null;case"__dict__":return xn(e.d||new H);case"__annotations__":if(e.d&&e.d.__annotations__!==void 0)return e.d.__annotations__;if(!e.annDict){const r=new $;if(e.annP)for(const s of e.annP)se(r,s.name,A(s.e,e.annEnv));e.annDict=r}return e.annDict;case"__closure__":return null;case"__type_params__":return e.tparams||new b([]);case"__code__":return new Be("code",Object.assign(new H,{co_name:e.name,co_argcount:BigInt(e.P.args.length),co_varnames:new b(Fi(e.P))}));case"__get__":return new me("__get__",r=>r[0]===null?e:new He(r[0],e));case"__call__":return new me("__call__",(r,s)=>wn(e,r,s))}if(e.d){const r=e.d[t];if(r!==void 0)return r}}else if(e instanceof me){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__doc__")return null;if(t==="__module__")return"builtins";if(t==="__self__")return null;if(t==="__call__")return e;if(e.d){const r=e.d[t];if(r!==void 0)return r}}else{if(e instanceof He)return t==="__self__"?e.self:t==="__func__"?e.f:t==="__call__"?e:We(e.f,t);if(e instanceof ln){if(t==="__self__")return e.self;if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__call__")return e}else if(e instanceof yt){if(t==="fget"||t==="fset"||t==="fdel")return e[t];if(t==="__doc__")return e.doc;if(t==="__isabstractmethod__")return[e.fget,e.fset,e.fdel].some(r=>r!==null&&zr(r,t)&&L(We(r,t)));if(t==="getter"||t==="setter"||t==="deleter")return new me(t,r=>new yt(t==="getter"?r[0]:e.fget,t==="setter"?r[0]:e.fset,t==="deleter"?r[0]:e.fdel,e.doc))}else if(e instanceof wt||e instanceof Te){if(t==="__func__"||t==="__wrapped__")return e.f;if(t==="__isabstractmethod__")return zr(e.f,t)&&L(We(e.f,t))}else if(e instanceof Ue){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="gi_running"||t==="cr_running")return e.state===Ns;if(t==="gi_frame"||t==="cr_frame")return e.state===Pt?null:Nr}else{if(e instanceof Ze)return t==="__origin__"?e.origin:t==="__args__"?new b(e.args):We(e.origin,t);if(e instanceof _t&&t==="__args__")return new b(e.args)}}if(t==="__doc__")return null;const n=Su(e,t);if(n!==null)return n;throw Rr(e,t)}function Su(e,t){const n=/^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(t),r={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and:"&",or:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"},s=o=>new ln(e,t,o);if(n){const o=r[n[2]];return s(a=>{try{return n[1]?ze(o,a[0],e):ze(o,e,a[0])}catch(l){if(l instanceof ue&&l.pyType==="TypeError")return Z;throw l}})}const i={__eq__:"==",__ne__:"!=",__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];if(i)return s(o=>{try{return Sr(i,e,o[0])}catch(a){if(a instanceof ue&&a.pyType==="TypeError")return Z;throw a}});switch(t){case"__len__":return s(()=>ct(e));case"__str__":return s(()=>X(e));case"__repr__":return s(()=>U(e));case"__hash__":return s(()=>Mn(e));case"__bool__":return s(()=>L(e));case"__iter__":return s(()=>Ra(e));case"__next__":if(e instanceof he||e instanceof Ue)return s(()=>Pa(e,void 0));break;case"__contains__":return s(o=>On(e,o[0]));case"__getitem__":return s(o=>_e(e,o[0]));case"__setitem__":return s(o=>(ut(e,o[0],o[1]),null));case"__delitem__":return s(o=>(Vt(e,o[0]),null));case"__neg__":return s(()=>tr("-",e));case"__pos__":return s(()=>tr("+",e));case"__abs__":return s(()=>D(qe.abs,[e],null));case"__int__":return s(()=>D(p.int,[e],null));case"__float__":return s(()=>D(p.float,[e],null));case"__index__":if(oe(e))return s(()=>R(e));break;case"__format__":return s(o=>cr(e,o[0]));case"__sizeof__":return s(()=>64n);case"__init__":return s(()=>null);case"__reversed__":return s(()=>D(p.reversed,[e],null))}return null}function Ra(e){if(e instanceof he||e instanceof Ue)return e;if(ne(e)&&F(e.cls,"__next__")!==void 0&&F(e.cls,"__iter__")!==void 0){const t=C(F(e.cls,"__iter__"),e,[]);if(t!==null&&typeof t=="object"&&t.cls)return t}return new he(W(e),za(e))}function za(e){return typeof e=="string"?"str_ascii_iterator":Array.isArray(e)?"list_iterator":e instanceof b?"tuple_iterator":e instanceof ye?"range_iterator":e instanceof $?"dict_keyiterator":e instanceof j?"set_iterator":e instanceof O?"bytes_iterator":e instanceof Re?e.kind==="items"?"dict_itemiterator":e.kind==="values"?"dict_valueiterator":"dict_keyiterator":"iterator"}function Pa(e,t){let n;if(e instanceof he)n=e.next();else if(e instanceof Ue)n=bn(e,0,null);else if(ne(e)){const r=F(e.cls,"__next__");if(r===void 0)throw c("TypeError",`'${I(e)}' object is not an iterator`);if(t===void 0)return C(r,e,[]);try{return C(r,e,[])}catch(s){if(s instanceof ue&&Br(s))return t;throw s}}else throw c("TypeError",`'${I(e)}' object is not an iterator`);if(n===E){if(t!==void 0)return t;throw ar(e instanceof Ue?e.ret:null)}return n}function Fe(e){if(typeof e=="bigint")return e;if(typeof e=="boolean")return e?1n:0n;if(ne(e)){const t=F(e.cls,"__index__");if(t!==void 0){const n=C(t,e,[]);if(oe(n))return R(n)}}return null}function at(e,t,n){let r;if(typeof e=="bigint")r=Number(e);else{const s=Fe(e);if(s===null)throw c("TypeError",`${n} indices must be integers or slices, not ${I(e)}`);r=Number(s)}if(r<0&&(r+=t),r<0||r>=t||!Number.isSafeInteger(r))throw c("IndexError",`${n} index out of range`);return r}function mt(e){const t=c("KeyError",U(e));return t.args=[e],t}function _e(e,t){if(Array.isArray(e)&&!e.cls){if(typeof t=="bigint"){let n=Number(t);if(n<0&&(n+=e.length),n>=0&&n<e.length)return e[n];throw c("IndexError","list index out of range")}return t instanceof we?tn(e,t.start,t.stop,t.step):e[at(t,e.length,"list")]}if(e instanceof $&&!e.cls){const n=lt(e,t);if(n!==void 0)return n;throw mt(t)}if(typeof e=="string"){if(t instanceof we)return tn(e,t.start,t.stop,t.step);const n=Yt(e);return n?n[at(t,n.length,"string")]:e[at(t,e.length,"string")]}return Au(e,t)}function Au(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__getitem__");if(n!==void 0)return C(n,e,[t]);if(e instanceof $){const r=lt(e,t);if(r!==void 0)return r;const s=F(e.cls,"__missing__");if(s!==void 0)return C(s,e,[t]);throw mt(t)}if(Array.isArray(e))return t instanceof we?tn(e,t.start,t.stop,t.step):e[at(t,e.length,"list")]}if(e instanceof b)return t instanceof we?tn(e,t.start,t.stop,t.step):e.items[at(t,e.items.length,"tuple")];if(e instanceof ye){if(t instanceof we)return tn(e,t.start,t.stop,t.step);const n=at(t,Number(e.length),"range object");return e.start+e.step*BigInt(n)}if(e instanceof O)return t instanceof we?tn(e,t.start,t.stop,t.step):BigInt(e.a[at(t,e.a.length,e.mut?"bytearray":"index")]);if(e instanceof V){const n=Ne(e,"__class_getitem__");if(n!==void 0)return D(n instanceof Te?new He(e,n.f):n,[t],null);if(!e.user||e.generic)return new Ze(e,t instanceof b?t.items:[t]);throw c("TypeError",`type '${e.name}' is not subscriptable`)}if(e instanceof Ze)return new Ze(e.origin,t instanceof b?t.items:[t]);if(e instanceof Re)throw c("TypeError",`'${I(e)}' object is not subscriptable`);if(e instanceof me&&e.getitem)return e.getitem(t);throw c("TypeError",`'${I(e)}' object is not subscriptable`)}function ut(e,t,n){if(Array.isArray(e)&&!e.cls){if(t instanceof we){Pr(e,t.start,t.stop,t.step,n);return}e[at(t,e.length,"list assignment")]=n;return}if(e instanceof $&&!e.cls){se(e,t,n),e.ns&&typeof t=="string"&&(e.ns[t]=n);return}if(e!==null&&typeof e=="object"&&e.cls){const r=F(e.cls,"__setitem__");if(r!==void 0){C(r,e,[t,n]);return}if(e instanceof $){se(e,t,n);return}if(Array.isArray(e)){t instanceof we?Pr(e,t.start,t.stop,t.step,n):e[at(t,e.length,"list assignment")]=n;return}}if(e instanceof O&&e.mut){if(t instanceof we){Pr(e,t.start,t.stop,t.step,n);return}const r=Fe(n);if(r===null||r<0n||r>255n)throw c(r===null?"TypeError":"ValueError",r===null?`'${I(n)}' object cannot be interpreted as an integer`:"byte must be in range(0, 256)");e.a[at(t,e.a.length,"bytearray")]=Number(r);return}throw c("TypeError",`'${I(e)}' object does not support item assignment`)}function Vt(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__delitem__");if(n!==void 0){C(n,e,[t]);return}}if(Array.isArray(e)||e instanceof O&&e.mut){const n=Array.isArray(e)?e:e.a;if(t instanceof we){const[r,s,i,o]=fr(n.length,t.start,t.stop,t.step);if(i===1){o>0&&n.splice(r,o);return}const a=[];for(let l=0,f=r;l<o;l++,f+=i)a.push(f);a.sort((l,f)=>f-l).forEach(l=>n.splice(l,1));return}n.splice(at(t,n.length,Array.isArray(e)?"list assignment":"bytearray"),1);return}if(e instanceof $){if(!rr(e,t))throw mt(t);e.ns&&typeof t=="string"&&delete e.ns[t];return}throw c("TypeError",`'${I(e)}' object doesn't support item deletion`)}function Ss(e,t,n,r){const s=Fe(e);if(s===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");let i=s<-9007199254740991n?-1/0:s>9007199254740991n?1/0:Number(s);return i<0?(i+=t,i<n&&(i=n)):i>r&&(i=r),i}function fr(e,t,n,r){let s=1;if(r!=null){const l=Fe(r);if(l===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");if(l===0n)throw c("ValueError","slice step cannot be zero");s=l>9007199254740991n?9007199254740991:l<-9007199254740991n?-9007199254740991:Number(l)}let i,o;s>0?(i=t==null?0:Ss(t,e,0,e),o=n==null?e:Ss(n,e,0,e)):(i=t==null?e-1:Ss(t,e,-1,e-1),o=n==null?-1:Ss(n,e,-1,e-1));const a=s>0?o>i?Math.floor((o-i-1)/s)+1:0:i>o?Math.floor((i-o-1)/-s)+1:0;return[i,o,s,a]}function tn(e,t,n,r){if(typeof e=="string"){const s=Yt(e),i=s?s.length:e.length,[o,a,l,f]=fr(i,t,n,r);if(l===1)return s?s.slice(o,a).join(""):e.slice(o,Math.max(o,a));let u="";for(let _=0,d=o;_<f;_++,d+=l)u+=s?s[d]:e[d];return u}if(e!==null&&typeof e=="object"&&e.cls){const s=F(e.cls,"__getitem__");if(s!==void 0)return C(s,e,[new we(t,n,r)])}return ja(e,t,n,r)}function ja(e,t,n,r){if(typeof e=="string")return tn(e,t,n,r);let s=Array.isArray(e)?e:e instanceof b?e.items:e instanceof O?e.a:null;if(e instanceof ye){const[u,,_,d]=fr(Number(e.length),t,n,r),m=e.start+e.step*BigInt(u),g=e.step*BigInt(_);return new ye(m,m+g*BigInt(d),g)}if(!s)throw e instanceof $||e instanceof j?c("TypeError","unhashable type: 'slice'"):c("TypeError",`'${I(e)}' object is not subscriptable`);const[i,o,a,l]=fr(s.length,t,n,r);let f;if(a===1)f=s.slice(i,Math.max(i,o));else{f=new Array(l);for(let u=0,_=i;u<l;u++,_+=a)f[u]=s[_]}return Array.isArray(e)?f:e instanceof O?new O(f,e.mut):new b(f)}function Pr(e,t,n,r,s){if(e!==null&&typeof e=="object"&&e.cls){const i=F(e.cls,"__setitem__");if(i!==void 0){C(i,e,[new we(t,n,r),s]);return}}Va(e,t,n,r,s)}function Va(e,t,n,r,s){const i=Array.isArray(e)?e:e instanceof O&&e.mut?e.a:null;if(!i)throw c("TypeError",`'${I(e)}' object does not support item assignment`);const o=e instanceof O?vt(s):P(s),[a,l,f,u]=fr(i.length,t,n,r);if(f===1){const _=Math.max(0,l-a);if(o.length>1e5){const d=i.splice(a,_);d.length=0;const m=i.splice(a);for(const g of o)i.push(g);for(const g of m)i.push(g)}else i.splice(a,_,...o);return}if(o.length!==u)throw c("ValueError",`attempt to assign sequence of size ${o.length} to extended slice of size ${u}`);for(let _=0,d=a;_<u;_++,d+=f)i[d]=o[_]}function ct(e){if(typeof e=="string")return BigInt(Ee(e));if(e!==null&&typeof e=="object"){if(e.cls){const t=F(e.cls,"__len__");if(t!==void 0){const n=C(t,e,[]);if(!oe(n))throw c("TypeError",`'${I(n)}' object cannot be interpreted as an integer`);const r=R(n);if(r<0n)throw c("ValueError","__len__() should return >= 0");return r}}if(Array.isArray(e))return BigInt(e.length);if(e instanceof b)return BigInt(e.items.length);if(e instanceof $||e instanceof j)return BigInt(e.m.size);if(e instanceof ye)return e.length;if(e instanceof O)return BigInt(e.a.length);if(e instanceof Re)return BigInt(e.d.m.size);if(e instanceof V&&e.iterMembers)return BigInt(e.iterMembers().length)}throw c("TypeError",`object of type '${I(e)}' has no len()`)}function vt(e){if(e instanceof O)return e.a.slice();if(typeof e=="string")throw c("TypeError","can't concat str to bytes");return P(e).map(t=>{const n=Fe(t);if(n===null)throw c("TypeError",`'${I(t)}' object cannot be interpreted as an integer`);if(n<0n||n>255n)throw c("ValueError","bytes must be in range(0, 256)");return Number(n)})}const $u=/^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;function As(e,t){const n=$u.exec(e);if(!n)throw c("ValueError",`Invalid format specifier '${e}' for object of type '${t}'`);const r={fill:n[1]===void 0?null:n[1],align:n[2]||null,sign:n[3]||null,z:!!n[4],alt:!!n[5],zero:!!n[6],width:n[7]?+n[7]:0,group:n[8]||null,prec:n[9]===void 0?null:n[9]===""?-1:+n[9],fgroup:n[10]||null,type:n[11]||""};if(r.prec===-1){if(!r.fgroup)throw c("ValueError","Format specifier missing precision");r.prec=null}if(r.zero&&r.fill===null&&(r.fill="0"),r.fill===null&&(r.fill=" "),r.width>4e6||r.prec!==null&&r.prec>4e6)throw c("ValueError","Too many decimal digits in format string");return r}function $s(e,t,n,r){const s=Ee(e);if(s>=t)return e;const i=t-s;if(r==="<")return e+n.repeat(i);if(r==="^"){const o=i>>1;return n.repeat(o)+e+n.repeat(i-o)}return n.repeat(i)+e}function Ua(e,t,n,r){let s="",i=0,o=e.length;for(;;){if(o>0){i===n&&(s=t+s,i=0),s=e[--o]+s,i++;continue}if(s.length>=r)break;if(i===n&&(s=t+s,i=0,s.length>=r)){s="0"+s;break}s="0"+s,i++}return s}function Wa(e,t,n,r,s,i){if(i==="="){const o=t.length+n.length+r.length+Ee(s);return t+n+(e.width>o?e.fill.repeat(e.width-o):"")+r+s}return $s(t+n+r+s,e.width,e.fill,i)}const Os=(e,t)=>e?"-":t.sign==="+"?"+":t.sign===" "?" ":"";function ur(e,t){const[n,r]=wi(e);let s=n,i=1n;r>0?s<<=BigInt(r):r<0&&(i<<=BigInt(-r)),t>0?s*=10n**BigInt(t):t<0&&(i*=10n**BigInt(-t));let o=s/i;const a=(s-o*i)*2n;return(a>i||a===i&&o&1n)&&(o+=1n),o}function Ou(e){Je.setFloat64(0,e);const t=Je.getUint32(0),n=Je.getUint32(4),r=t>>>20&2047,s=(r||1)-1075;if(n!==0)return s+31-Math.clz32(n&-n);const i=t&1048575|(r?1048576:0);return s+63-Math.clz32(i&-i)}function Ga(e,t){let n=Math.floor(Math.log10(e));const r=10n**BigInt(t),s=r/10n;let i=ur(e,t-1-n);return i>=r?(n++,i=ur(e,t-1-n)):i<s&&(n--,i=ur(e,t-1-n),i>=r&&(n++,i=ur(e,t-1-n))),[i.toString(),n+1]}function Ms(e,t,n){let r;if(e<1e21&&t<=100&&(e===0||Ou(e)!==-(t+1)))r=e.toFixed(t);else{const s=ur(e,t).toString().padStart(t+1,"0");r=t>0?s.slice(0,s.length-t)+"."+s.slice(s.length-t):s}return n&&t===0?r+".":r}const Ka=e=>"e"+(e<0?"-":"+")+String(Math.abs(e)).padStart(2,"0");function Wi(e,t,n){let r,s=0;if(e===0)r="0".repeat(t+1);else{const i=Ga(e,t+1);r=i[0],s=i[1]-1}return r[0]+(t>0?"."+r.slice(1):n?".":"")+Ka(s)}function jr(e,t,n,r){t===0&&(t=1);let s="0",i=1;return e!==0&&([s,i]=Ga(e,t)),s=n?s.padEnd(t,"0"):s.replace(/0+$/,"")||"0",i<=-4||i>(r?t-1:t)?s[0]+(s.length>1?"."+s.slice(1):n?".":"")+Ka(i-1):i<=0?"0."+"0".repeat(-i)+s:i>=s.length?s+"0".repeat(i-s.length)+(n?".":r?".0":""):s.slice(0,i)+"."+s.slice(i)}function cr(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=Ne(e.cls,"__format__");if(n!==void 0&&!n.dflt){const r=C(n,e,[t]);if(typeof r!="string")throw c("TypeError",`__format__ must return a str, not ${I(r)}`);return r}}switch(typeof e){case"string":return t===""?e:Mu(e,t);case"bigint":return t===""?Qn(e):Ya(e,t,"int");case"boolean":return t===""?e?"True":"False":Ya(e?1n:0n,t,"bool");case"number":return t===""?Ht(e):Ha(e,As(t,"float"))}if(e instanceof v)return Cu(e,t);if(t==="")return X(e);throw c("TypeError",`unsupported format string passed to ${I(e)}.__format__`)}function Mu(e,t){const n=As(t,"str");if(n.type&&n.type!=="s")throw c("ValueError",`Unknown format code '${n.type}' for object of type 'str'`);if(n.sign)throw c("ValueError","Sign not allowed in string format specifier");if(n.alt)throw c("ValueError","Alternate form (#) not allowed in string format specifier");if(n.z)throw c("ValueError","Negative zero coercion (z) not allowed in format specifier");if(n.align==="=")throw c("ValueError","'=' alignment not allowed in string format specifier");if(n.group)throw c("ValueError",`Cannot specify '${n.group}' with 's'.`);return $s(n.prec!==null?Fs(e,0,n.prec):e,n.width,n.fill,n.align||"<")}const Fu={b:2,o:8,x:16,X:16,d:10,n:10,"":10};function Ya(e,t,n){const r=As(t,n),s=r.type;if(s&&"eEfFgG%".includes(s))return Ha(st(e),r);if(s==="s")throw c("ValueError",`Unknown format code 's' for object of type '${n}'`);if(r.prec!==null)throw c("ValueError","Precision not allowed in integer format specifier");if(r.z)throw c("ValueError","Negative zero coercion (z) not allowed in integer format specifier");if(r.group&&(s==="c"||s==="n"||r.group===","&&s&&"boxX".includes(s)))throw c("ValueError",`Cannot specify '${r.group}' with '${s}'.`);const i=r.align||(r.zero?"=":">");if(s==="c"){if(r.sign)throw c("ValueError","Sign not allowed with integer format specifier 'c'");if(r.alt)throw c("ValueError","Alternate form (#) not allowed with integer format specifier 'c'");if(e<0n||e>0x10ffffn)throw c("OverflowError","%c arg not in range(0x110000)");return $s(String.fromCodePoint(Number(e)),r.width,r.fill,i==="="?">":i)}const o=Fu[s],a=e<0n,l=a?-e:e;let f=o===10?Qn(l):l.toString(o);s==="X"&&(f=f.toUpperCase());const u=Os(a,r),_=r.alt&&o!==10?"0"+s:"";return r.group&&(f=Ua(f,r.group,o===10?3:4,r.fill==="0"&&i==="="?r.width-u.length-_.length:0)),Wa(r,u,_,f,"",i)}function Ha(e,t){const n=t.type,r=t.prec;if(n&&"bcdoxXs".includes(n))throw c("ValueError",`Unknown format code '${n}' for object of type 'float'`);if(t.group&&n==="n")throw c("ValueError",`Cannot specify '${t.group}' with 'n'.`);let s=e<0||Object.is(e,-0),i;const o=Math.abs(e);if(!Number.isFinite(e))i=Number.isNaN(e)?"nan":"inf",Number.isNaN(e)&&(s=!1),(n==="E"||n==="F"||n==="G")&&(i=i.toUpperCase()),n==="%"&&(i+="%");else switch(n){case"f":case"F":i=Ms(o,r===null?6:r,t.alt);break;case"%":i=Ms(o*100,r===null?6:r,t.alt)+"%";break;case"e":case"E":i=Wi(o,r===null?6:r,t.alt),n==="E"&&(i=i.toUpperCase());break;case"g":case"G":case"n":i=jr(o,r===null?6:r,t.alt,!1),n==="G"&&(i=i.toUpperCase());break;default:i=r===null?Ht(o):jr(o,r,t.alt,!0)}s&&t.z&&!/[1-9]/.test(i)&&(s=!1);const a=Os(s,t),l=t.align||(t.zero?"=":">"),f=/^(\d*)([\s\S]*)$/.exec(i);let u=f[1],_=f[2];return t.fgroup&&(_=_.replace(/^\.(\d+)/,(d,m)=>"."+m.replace(/(\d{3})(?=\d)/g,"$1"+t.fgroup))),t.group&&u&&(u=Ua(u,t.group,3,t.fill==="0"&&l==="="?t.width-a.length-_.length:0)),Wa(t,a,"",u,_,l)}function Cu(e,t){if(t==="")return jo(e);const n=As(t,"complex"),r=n.type;if(n.zero)throw c("ValueError","Zero padding is not allowed in complex format specifier");if(n.align==="=")throw c("ValueError","'=' alignment flag is not allowed in complex format specifier");if(r&&!"eEfFgGn".includes(r))throw c("ValueError",`Unknown format code '${r}' for object of type 'complex'`);const s=n.prec===null?6:n.prec,i=f=>{const u=Math.abs(f);return Number.isNaN(f)?"nan":u===1/0?"inf":r?r==="f"||r==="F"?Ms(u,s,n.alt):r==="e"||r==="E"?Wi(u,s,n.alt):jr(u,s,n.alt,!1):n.prec===null?ci(u):jr(u,n.prec,n.alt,!1)},o=f=>(f<0||Object.is(f,-0))&&!Number.isNaN(f),a=!r&&e.re===0&&!Object.is(e.re,-0);let l=a?"":Os(o(e.re),n)+i(e.re);return l+=(o(e.im)?"-":a?Os(!1,n):"+")+i(e.im)+"j",!r&&!a&&(l="("+l+")"),(r==="E"||r==="F"||r==="G")&&(l=l.toUpperCase()),$s(l,n.width,n.fill,n.align||">")}function Za(e,t,n){const r=t instanceof b,s=r?t.items:null,i=!r&&(t instanceof $||Array.isArray(t)||t instanceof ye||t instanceof O||ne(t)&&F(t.cls,"__getitem__")!==void 0);let o=0,a="",l=0;const f=e.length,u=()=>{if(r){if(o>=s.length)throw c("TypeError","not enough arguments for format string");return s[o++]}if(o>0)throw c("TypeError","not enough arguments for format string");return o=1,t};for(;l<f;){const _=e.indexOf("%",l);if(_<0){a+=e.slice(l);break}if(a+=e.slice(l,_),l=_+1,l>=f)throw c("ValueError","incomplete format");let d,m=!1;if(e[l]==="("){if(!i)throw c("TypeError","format requires a mapping");let T=1,M=l+1;for(;M<f&&T;)e[M]==="("?T++:e[M]===")"&&T--,M++;if(T)throw c("ValueError","incomplete format key");const de=e.slice(l+1,M-1);d=_e(t,n?new O(Array.from(de,Kt=>Kt.charCodeAt(0)),!1):de),m=!0,l=M}let g="";for(;l<f&&"-+ #0".includes(e[l]);)g+=e[l++];let y=0;if(e[l]==="*"){const T=u();if(!oe(T))throw c("TypeError","* wants int");y=Number(R(T)),y<0&&(g+="-",y=-y),l++}else{const T=l;for(;l<f&&e[l]>="0"&&e[l]<="9";)l++;l>T&&(y=+e.slice(T,l))}let N=null;if(e[l]===".")if(l++,e[l]==="*"){const T=u();if(!oe(T))throw c("TypeError","* wants int");N=Math.max(0,Number(R(T))),l++}else{const T=l;for(;l<f&&e[l]>="0"&&e[l]<="9";)l++;N=l>T?+e.slice(T,l):0}for(;l<f&&"hlL".includes(e[l]);)l++;if(l>=f)throw c("ValueError","incomplete format");const x=e[l++];if(x==="%"){a+="%";continue}m||(d=u()),a+=vu(x,d,g,y,N,n,l-1)}if(r&&o<s.length||!r&&!i&&o===0)throw c("TypeError",`not all arguments converted during ${n?"bytes":"string"} formatting`);return a}function vu(e,t,n,r,s,i,o){const a=n.includes("-"),l=n.includes("0")&&!a,f=n.includes("+"),u=n.includes(" "),_=n.includes("#");let d,m="",g="";const y=x=>{const T=r-Ee(x);return T>0?a?x+" ".repeat(T):" ".repeat(T)+x:x};switch(e){case"s":case"r":case"a":case"b":{if(i&&(e==="s"||e==="b")){if(!(t instanceof O))throw c("TypeError",`%b requires a bytes-like object, or an object that implements __bytes__, not '${I(t)}'`);d=ke(t.a)}else{if(e==="b")throw c("ValueError",`unsupported format character 'b' (0x62) at index ${o}`);d=e==="s"?X(t):or(t)}return e==="r"&&!i&&(d=U(t)),s!==null&&(d=Fs(d,0,s)),y(d)}case"c":{if(oe(t)){const x=R(t);if(x<0n||x>(i?255n:0x10ffffn))throw c("OverflowError",`%c arg not in range(${i?256:"0x110000"})`);d=String.fromCodePoint(Number(x))}else if(typeof t=="string"&&!i&&Ee(t)===1)d=t;else if(i&&t instanceof O&&t.a.length===1)d=String.fromCharCode(t.a[0]);else throw c("TypeError",i?"%c requires an integer in range(256) or a single byte":`%c requires an int or a unicode character, not ${typeof t=="string"?"a string of length "+Ee(t):I(t)}`);return y(d)}case"d":case"i":case"u":case"x":case"X":case"o":{let x=null;if(oe(t))x=R(t);else if(typeof t=="number"&&"diu".includes(e)){if(!Number.isFinite(t))throw c(Number.isNaN(t)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(t)?"NaN":"infinity"} to integer`);x=BigInt(Math.trunc(t))}else if(ne(t)&&(x=Fe(t),x===null&&"diu".includes(e))){const de=F(t.cls,"__int__");de!==void 0&&(x=R(C(de,t,[])))}if(x===null)throw c("TypeError",`%${e} format: ${"diu".includes(e)?"a real number":"an integer"} is required, not ${I(t)}`);const T=x<0n,M=T?-x:x;d=e==="x"?M.toString(16):e==="X"?M.toString(16).toUpperCase():e==="o"?M.toString(8):Qn(M),s!==null&&d.length<s&&(d="0".repeat(s-d.length)+d),_&&"xXo".includes(e)&&(g="0"+e),m=T?"-":f?"+":u?" ":"";break}case"e":case"E":case"f":case"F":case"g":case"G":{let x;if(typeof t=="number")x=t;else if(Ke(t))x=st(t);else if(ne(t)&&F(t.cls,"__float__")!==void 0)x=st(C(F(t.cls,"__float__"),t,[]));else throw c("TypeError",`must be real number, not ${I(t)}`);const T=s===null?6:s,M=Math.abs(x);Number.isFinite(x)?e==="f"||e==="F"?d=Ms(M,T,_):e==="e"||e==="E"?d=Wi(M,T,_):d=jr(M,T,_,!1):d=Number.isNaN(x)?"nan":"inf",(e==="E"||e==="F"||e==="G")&&(d=d.toUpperCase()),m=(x<0||Object.is(x,-0))&&!Number.isNaN(x)?"-":f?"+":u?" ":"";break}default:throw c("ValueError",`unsupported format character '${e}' (0x${e.codePointAt(0).toString(16)}) at index ${o}`)}const N=m.length+g.length+d.length;return r<=N?m+g+d:a?m+g+d+" ".repeat(r-N):l?m+g+"0".repeat(r-N)+d:" ".repeat(r-N)+m+g+d}function Gi(e,t,n,r,s){if(s===void 0&&(s=2),s<0)throw c("ValueError","Max string recursion exceeded");const i={auto:0,mode:0};let o="",a=0;const l=e.length;for(;a<l;){const f=e[a];if(f==="{"){if(e[a+1]==="{"){o+="{",a+=2;continue}let u=a+1,_=1,d=!1;for(;u<l;u++){const m=e[u];if(d){m==="]"&&(d=!1);continue}if(m==="[")d=!0;else if(m==="{")_++;else if(m==="}"&&--_===0)break}if(u>=l)throw c("ValueError","expected '}' before end of string");o+=Du(e.slice(a+1,u),t,n,r,i,s),a=u+1}else if(f==="}"){if(e[a+1]==="}"){o+="}",a+=2;continue}throw c("ValueError","Single '}' encountered in format string")}else{const u=e.slice(a).search(/[{}]/);if(u<0){o+=e.slice(a);break}o+=e.slice(a,a+u),a+=u}}return o}function Du(e,t,n,r,s,i){let o=0;const a=e.length;for(;o<a&&e[o]!=="!"&&e[o]!==":";){if(e[o]==="[")for(;o<a&&e[o]!=="]";)o++;o++}const l=e.slice(0,Math.min(o,a));let f=null,u="";if(o<a&&e[o]==="!"){if(o+1>=a)throw c("ValueError","end of string while looking for conversion specifier");if(f=e[o+1],o+2<a&&e[o+2]!==":")throw c("ValueError","expected ':' after conversion specifier");o+=2}o<a&&e[o]===":"&&(u=e.slice(o+1));const _=/^([^.[]*)([\s\S]*)$/.exec(l),d=_[1];let m;if(d===""){if(s.mode===2)throw c("ValueError","cannot switch from manual field specification to automatic field numbering");s.mode=1;const y=s.auto++;if(y>=t.length)throw c("IndexError",`Replacement index ${y} out of range for positional args tuple`);m=t[y]}else if(/^\d+$/.test(d)){if(s.mode===1)throw c("ValueError","cannot switch from automatic field numbering to manual field specification");s.mode=2;const y=+d;if(y>=t.length)throw c("IndexError",`Replacement index ${y} out of range for positional args tuple`);m=t[y]}else if(r!==null)m=_e(r,d);else if(m=n!==null?n[d]:void 0,m===void 0)throw mt(d);let g=_[2];for(;g;){let y;if(y=/^\.([^.[]+)/.exec(g))m=We(m,y[1]);else if(y=/^\[([^\]]+)\]/.exec(g))m=_e(m,/^\d+$/.test(y[1])?BigInt(y[1]):y[1]);else throw c("ValueError",g[0]==="."?"Empty attribute in format string":"Missing ']' in format string");g=g.slice(y[0].length)}if(f!==null)if(f==="r")m=U(m);else if(f==="s")m=X(m);else if(f==="a")m=or(m);else throw c("ValueError",`Unknown conversion specifier ${f}`);return u.includes("{")&&(u=Gi(u,t,n,r,i-1)),cr(m,u)}function Ki(e,t){for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)}function w(e,t,n,r){if(!(t.length>=n&&t.length<=r))throw n===r?c("TypeError",`${e}() takes ${n===0?"no arguments":n===1?"exactly one argument":"exactly "+n+" arguments"} (${t.length} given)`):t.length<n?c("TypeError",`${e}() takes at least ${n} argument${n>1?"s":""} (${t.length} given)`):c("TypeError",`${e}() takes at most ${r} argument${r>1?"s":""} (${t.length} given)`)}function z(e,t,n,r,s){if(t.length>r.length)throw c("TypeError",`${e}() takes at most ${r.length} argument${r.length===1?"":"s"} (${t.length} given)`);const i=t.slice();i.length=r.length;for(const o in n){const a=r.indexOf(o);if(a<0)throw c("TypeError",`${e}() got an unexpected keyword argument '${o}'`);if(i[a]!==void 0)throw c("TypeError",`argument for ${e}() given by name ('${o}') and position (${a+1})`);i[a]=n[o]}for(let o=0;o<(s||0);o++)if(i[o]===void 0)throw c("TypeError",`${e}() missing required argument '${r[o]}' (pos ${o+1})`);return i}const be=(e,t)=>{if(typeof e!="string")throw c("TypeError",`${t} must be str, not ${I(e)}`);return e};function G(e){if(typeof e=="bigint")return e>9007199254740991n?9007199254740991:e<-9007199254740991n?-9007199254740991:Number(e);const t=Fe(e);if(t===null)throw c("TypeError",`'${I(e)}' object cannot be interpreted as an integer`);return G(t)}const r_=G;function Fs(e,t,n){const r=Yt(e);return r?r.slice(t,Math.max(t,n)).join(""):e.slice(t,Math.max(t,n))}const Yi=(e,t)=>{const n=Yt(e);return n?n.slice(0,t).join("").length:t},Xa=(e,t)=>Yt(e)?Array.from(e.slice(0,t)).length:t;function Vr(e,t,n){let r=t.length>n&&t[n]!==null?G(t[n]):0,s=t.length>n+1&&t[n+1]!==null?G(t[n+1]):e;return s>e?s=e:s<0&&(s+=e,s<0&&(s=0)),r<0&&(r+=e,r<0&&(r=0)),[r,s]}function En(e,t,n,r){w(n,t,1,3);const s=t[0];if(typeof s!="string")throw c("TypeError",`must be str, not ${I(s)}`);const i=Ee(e),[o,a]=Vr(i,t,1);if(o>i||a-o<Ee(s))return-1;const l=Yi(e,o),f=Yi(e,a),u=r?e.lastIndexOf(s,f-s.length):e.indexOf(s,l);return u<0||u<l||u+s.length>f?-1:Xa(e,u)}function Ja(e,t){w("count",t,1,3);const n=t[0];if(typeof n!="string")throw c("TypeError",`must be str, not ${I(n)}`);const r=Ee(e),[s,i]=Vr(r,t,1);if(s>r||i-s<Ee(n))return 0n;if(n==="")return BigInt(i-s+1);const o=s===0&&i===r?e:Fs(e,s,i);let a=0,l=0;for(;(l=o.indexOf(n,l))>=0;)a++,l+=n.length;return BigInt(a)}function Qa(e,t,n,r){w(n,t,1,3);const s=Ee(e),[i,o]=Vr(s,t,1),a=t[0]instanceof b?t[0].items:[t[0]];for(const l of a){if(typeof l!="string")throw c("TypeError",`${n} first arg must be str or a tuple of str, not ${I(l)}`);if(i>s||o-i<Ee(l))continue;const f=i===0&&o===s?e:Fs(e,i,o);if(r?f.endsWith(l):f.startsWith(l))return!0}return!1}const kn="\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",qu=new RegExp(`[${kn}]+`),Nn=new RegExp(`^[${kn}]+|[${kn}]+$`,"g"),Cs=new RegExp(`[${kn}]`),Lu=new RegExp(`^[${kn}]+$`);function Bu(e,t,n){if(t<0){const o=e.replace(Nn,"");return o===""?[]:o.split(qu)}const r=[],s=e.length;if(!n){let o=0;for(;;){for(;o<s&&Cs.test(e[o]);)o++;if(o>=s)break;if(r.length===t){r.push(e.slice(o).replace(Nn,""));break}let a=o;for(;a<s&&!Cs.test(e[a]);)a++;r.push(e.slice(o,a)),o=a}return r}let i=s;for(;;){for(;i>0&&Cs.test(e[i-1]);)i--;if(i<=0)break;if(r.length===t){r.push(e.slice(0,i).replace(Nn,""));break}let o=i;for(;o>0&&!Cs.test(e[o-1]);)o--;r.push(e.slice(o,i)),i=o}return r.reverse()}function el(e,t,n,r){const[s,i]=z(r?"rsplit":"split",t,n,["sep","maxsplit"]),o=i==null?-1:G(i);if(s==null)return Bu(e,o,r);if(typeof s!="string")throw c("TypeError",`must be str or None, not ${I(s)}`);if(s==="")throw c("ValueError","empty separator");if(o<0)return e.split(s);const a=[];if(!r){let f=0;for(;a.length<o;){const u=e.indexOf(s,f);if(u<0)break;a.push(e.slice(f,u)),f=u+s.length}return a.push(e.slice(f)),a}let l=e.length;for(;a.length<o&&l-s.length>=0;){const f=e.lastIndexOf(s,l-s.length);if(f<0)break;a.push(e.slice(f+s.length,l)),l=f}return a.push(e.slice(0,l)),a.reverse()}function Hi(e,t,n,r){if(t==null)return n&&r?e.replace(Nn,""):n?e.replace(new RegExp(`^[${kn}]+`),""):e.replace(new RegExp(`[${kn}]+$`),"");if(typeof t!="string")throw c("TypeError","strip arg must be None or str");const s=new Set(Array.from(t)),i=Array.from(e);let o=0,a=i.length;if(n)for(;o<a&&s.has(i[o]);)o++;if(r)for(;a>o&&s.has(i[a-1]);)a--;return o===0&&a===i.length?e:i.slice(o,a).join("")}function Ru(e,t){const n=[],r=e.length;let s=0,i=0;for(;s<r;){const o=e.charCodeAt(s);let a=0;o===13?a=e.charCodeAt(s+1)===10?2:1:(o===10||o===11||o===12||o===28||o===29||o===30||o===133||o===8232||o===8233)&&(a=1),a?(n.push(e.slice(i,t?s+a:s)),s+=a,i=s):s++}return i<r&&n.push(e.slice(i)),n}function zu(e,t,n,r){if(r===0)return e;if(t===""){const o=Array.from(e);return r<0||r>o.length?n+o.join(n)+(o.length?n:""):n+o.slice(0,r).join(n)+o.slice(r).join("")}if(r<0)return e.split(t).join(n);let s="",i=0;for(;r-- >0;){const o=e.indexOf(t,i);if(o<0)break;s+=e.slice(i,o)+n,i=o+t.length}return s+e.slice(i)}function Zi(e){if(typeof e!="string")throw c("TypeError",`The fill character must be a unicode character, not ${I(e)}`);if(Ee(e)!==1)throw c("TypeError","The fill character must be exactly one character long");return e}function Pu(e,t){let n="",r=0;for(const s of e)if(s==="	"){if(t>0){const i=t-r%t;n+=" ".repeat(i),r+=i}}else n+=s,r=s===`
`||s==="\r"?0:r+1;return n}const ju=/[\p{Lowercase}\p{Uppercase}\p{Lt}]/u,Xi=/[\p{Uppercase}\p{Lt}]/u,Ji=/\p{Lowercase}/u,Vu={ǆ:"ǅ",Ǆ:"ǅ",ǉ:"ǈ",Ǉ:"ǈ",ǌ:"ǋ",Ǌ:"ǋ",ǳ:"ǲ",Ǳ:"ǲ",ß:"Ss",ﬀ:"Ff",ﬁ:"Fi",ﬂ:"Fl",ﬃ:"Ffi",ﬄ:"Ffl",ﬅ:"St",ﬆ:"St"},tl=e=>Vu[e]||e.toUpperCase();function Uu(e){if(/^[\x00-\x7f]*$/.test(e))return e.toLowerCase().replace(/(^|[^a-z])([a-z])/g,(r,s,i)=>s+i.toUpperCase());let t="",n=!1;for(const r of e){const s=ju.test(r);t+=n?r.toLowerCase():tl(r),n=s}return t}function Wu(e){let t=!1,n=!1;for(const r of e)if(Xi.test(r)){if(t)return!1;t=n=!0}else if(Ji.test(r)){if(!t)return!1;t=n=!0}else t=!1;return n}const Gu=/^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u,Ku=/^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u,Yu=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;function vs(e,t,n){const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"){const l=[];for(const f of e){let u=f.codePointAt(0);if(u>=55296&&u<=57343){if(s)throw c("UnicodeEncodeError",`'utf-8' codec can't encode character '\\u${u.toString(16)}': surrogates not allowed`);if(n==="ignore")continue;u=63}u<128?l.push(u):u<2048?l.push(192|u>>6,128|u&63):u<65536?l.push(224|u>>12,128|u>>6&63,128|u&63):l.push(240|u>>18,128|u>>12&63,128|u>>6&63,128|u&63)}return l}const i=r==="ascii"||r==="usascii"?128:r==="latin1"||r==="iso88591"||r==="l1"?256:0;if(!i)throw c("LookupError",`unknown encoding: ${t}`);const o=[];let a=0;for(const l of e){const f=l.codePointAt(0);if(f<i)o.push(f);else{if(s)throw c("UnicodeEncodeError",`'${i===128?"ascii":"latin-1"}' codec can't encode character ${Xe(l).replace(/^'|'$/g,"'")} in position ${a}: ordinal not in range(${i})`);n==="replace"?o.push(63):n!=="ignore"&&o.push(...Array.from(`\\x${f.toString(16)}`,u=>u.charCodeAt(0)))}a++}return o}function Ur(e,t,n){const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"||r==="utf8sig"){let i="",o=r==="utf8sig"&&e[0]===239&&e[1]===187&&e[2]===191?3:0;for(;o<e.length;){const a=e[o];let l=-1,f=0;if(a<128?(l=a,f=1):a>=194&&a<224&&(e[o+1]&192)===128?(l=(a&31)<<6|e[o+1]&63,f=2):a>=224&&a<240&&(e[o+1]&192)===128&&(e[o+2]&192)===128?(l=(a&15)<<12|(e[o+1]&63)<<6|e[o+2]&63,f=3,(l<2048||l>=55296&&l<=57343)&&(l=-1)):a>=240&&a<245&&(e[o+1]&192)===128&&(e[o+2]&192)===128&&(e[o+3]&192)===128&&(l=(a&7)<<18|(e[o+1]&63)<<12|(e[o+2]&63)<<6|e[o+3]&63,f=4,(l<65536||l>1114111)&&(l=-1)),l<0){if(s)throw c("UnicodeDecodeError",`'utf-8' codec can't decode byte 0x${a.toString(16).padStart(2,"0")} in position ${o}: invalid start byte`);n==="replace"&&(i+="�"),o++;continue}i+=String.fromCodePoint(l),o+=f}return i}if(r==="ascii"||r==="usascii"){let i="";for(let o=0;o<e.length;o++)if(e[o]<128)i+=String.fromCharCode(e[o]);else{if(s)throw c("UnicodeDecodeError",`'ascii' codec can't decode byte 0x${e[o].toString(16)} in position ${o}: ordinal not in range(128)`);n==="replace"&&(i+="�")}return i}if(r==="latin1"||r==="iso88591"||r==="l1")return ke(e);throw c("LookupError",`unknown encoding: ${t}`)}function nl(e){const t=new $;if(e.length===1){if(!(e[0]instanceof $))throw c("TypeError","if you give only one argument to maketrans it must be a dict");for(const[s,i]of e[0].m.values())if(typeof s=="string"){if(Ee(s)!==1)throw c("ValueError","string keys in translate table must be of length 1");se(t,BigInt(s.codePointAt(0)),i)}else if(oe(s))se(t,R(s),i);else throw c("TypeError","keys in translate table must be strings or integers");return t}w("maketrans",e,1,3);const n=Array.from(be(e[0],"maketrans() argument 1")),r=Array.from(be(e[1],"maketrans() argument 2"));if(n.length!==r.length)throw c("ValueError","the first two maketrans arguments must have equal length");for(let s=0;s<n.length;s++)se(t,BigInt(n[s].codePointAt(0)),BigInt(r[s].codePointAt(0)));if(e.length>2)for(const s of be(e[2],"maketrans() argument 3"))se(t,BigInt(s.codePointAt(0)),null);return t}function Hu(e,t){let n="";for(const r of e){let s;try{s=_e(t,BigInt(r.codePointAt(0)))}catch(i){if(i instanceof ue&&Ve(i,p.LookupError)){n+=r;continue}throw i}if(s!==null)if(typeof s=="string")n+=s;else if(oe(s))n+=String.fromCodePoint(Number(R(s)));else throw c("TypeError","character mapping must return integer, None or str")}return n}const Qi={split:(e,t,n)=>el(e,t,n,!1),rsplit:(e,t,n)=>el(e,t,n,!0),splitlines:(e,t,n)=>{const[r]=z("splitlines",t,n,["keepends"]);return Ru(e,r!==void 0&&L(r))},strip:(e,t,n)=>(Ki("strip",n),w("strip",t,0,1),Hi(e,t[0],!0,!0)),lstrip:(e,t,n)=>(Ki("lstrip",n),w("lstrip",t,0,1),Hi(e,t[0],!0,!1)),rstrip:(e,t,n)=>(Ki("rstrip",n),w("rstrip",t,0,1),Hi(e,t[0],!1,!0)),lower:(e,t)=>(w("lower",t,0,0),e.toLowerCase()),upper:(e,t)=>(w("upper",t,0,0),e.toUpperCase()),casefold:(e,t)=>(w("casefold",t,0,0),/^[\x00-\x7f]*$/.test(e)?e.toLowerCase():e.toUpperCase().toLowerCase()),title:(e,t)=>(w("title",t,0,0),Uu(e)),capitalize:(e,t)=>{if(w("capitalize",t,0,0),!e)return e;const n=String.fromCodePoint(e.codePointAt(0));return tl(n)+e.slice(n.length).toLowerCase()},swapcase:(e,t)=>{w("swapcase",t,0,0);let n="";for(const r of e)n+=Xi.test(r)?r.toLowerCase():Ji.test(r)?r.toUpperCase():r;return n},isdigit:e=>e!==""&&Gu.test(e),isnumeric:e=>e!==""&&Ku.test(e),isdecimal:e=>/^\p{Nd}+$/u.test(e),isalpha:e=>/^\p{L}+$/u.test(e),isalnum:e=>/^[\p{L}\p{N}]+$/u.test(e),isascii:e=>/^[\x00-\x7f]*$/.test(e),isspace:e=>Lu.test(e),isupper:e=>/\p{Uppercase}/u.test(e)&&!/[\p{Lowercase}\p{Lt}]/u.test(e),islower:e=>Ji.test(e)&&!Xi.test(e),istitle:e=>Wu(e),isidentifier:e=>Yu.test(e),isprintable:e=>!/[\p{C}\p{Z}]/u.test(e.replace(/ /g,"")),startswith:(e,t)=>Qa(e,t,"startswith",!1),endswith:(e,t)=>Qa(e,t,"endswith",!0),removeprefix:(e,t)=>{w("removeprefix",t,1,1);const n=be(t[0],"removeprefix() argument");return n&&e.startsWith(n)?e.slice(n.length):e},removesuffix:(e,t)=>{w("removesuffix",t,1,1);const n=be(t[0],"removesuffix() argument");return n&&e.endsWith(n)?e.slice(0,e.length-n.length):e},replace:(e,t,n)=>{const[r,s,i]=z("replace",t,n,["old","new","count"],2);if(typeof r!="string")throw c("TypeError",`replace() argument 1 must be str, not ${I(r)}`);if(typeof s!="string")throw c("TypeError",`replace() argument 2 must be str, not ${I(s)}`);return zu(e,r,s,i===void 0?-1:G(i))},find:(e,t)=>BigInt(En(e,t,"find",!1)),rfind:(e,t)=>BigInt(En(e,t,"rfind",!0)),index:(e,t)=>{const n=En(e,t,"index",!1);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},rindex:(e,t)=>{const n=En(e,t,"rindex",!0);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},count:(e,t)=>Ja(e,t),join:(e,t)=>{w("join",t,1,1);const n=$t(t[0]);for(let r=0;r<n.length;r++)if(typeof n[r]!="string")throw c("TypeError",`sequence item ${r}: expected str instance, ${I(n[r])} found`);return n.join(e)},partition:(e,t)=>{w("partition",t,1,1);const n=be(t[0],"partition() argument");if(!n)throw c("ValueError","empty separator");const r=e.indexOf(n);return new b(r<0?[e,"",""]:[e.slice(0,r),n,e.slice(r+n.length)])},rpartition:(e,t)=>{w("rpartition",t,1,1);const n=be(t[0],"rpartition() argument");if(!n)throw c("ValueError","empty separator");const r=e.lastIndexOf(n);return new b(r<0?["","",e]:[e.slice(0,r),n,e.slice(r+n.length)])},zfill:(e,t)=>{w("zfill",t,1,1);const n=G(t[0]),r=Ee(e);if(r>=n)return e;const s=e[0]==="+"||e[0]==="-"?e[0]:"";return s+"0".repeat(n-r)+e.slice(s.length)},rjust:(e,t)=>{w("rjust",t,1,2);const n=G(t[0]),r=t.length>1?Zi(t[1]):" ",s=Ee(e);return s>=n?e:r.repeat(n-s)+e},ljust:(e,t)=>{w("ljust",t,1,2);const n=G(t[0]),r=t.length>1?Zi(t[1]):" ",s=Ee(e);return s>=n?e:e+r.repeat(n-s)},center:(e,t)=>{w("center",t,1,2);const n=G(t[0]),r=t.length>1?Zi(t[1]):" ",s=Ee(e);if(s>=n)return e;const i=n-s,o=(i>>1)+(i&n&1);return r.repeat(o)+e+r.repeat(i-o)},expandtabs:(e,t,n)=>{const[r]=z("expandtabs",t,n,["tabsize"]);return Pu(e,r===void 0?8:G(r))},encode:(e,t,n)=>{const[r,s]=z("encode",t,n,["encoding","errors"]);return new O(vs(e,r,s),!1)},format:(e,t,n)=>Gi(e,t,n,null),format_map:(e,t)=>(w("format_map",t,1,1),Gi(e,[],null,t[0])),translate:(e,t)=>(w("translate",t,1,1),Hu(e,t[0])),maketrans:(e,t)=>nl(t)};function ht(e,t){return e===t||Me(e,t)}function eo(e,t,n){w("index",t,1,3);const[r,s]=Vr(e.length,t,1);for(let i=r;i<s&&i<e.length;i++)if(ht(e[i],t[0]))return BigInt(i);throw c("ValueError",`${n}.index(x): x not in ${n}`)}function to(e,t){let n=0;for(let r=0;r<e.length;r++)ht(e[r],t)&&n++;return BigInt(n)}function Ds(e,t,n){const r=e.slice();e.length=0;try{const s=t!=null,i=s?r.map(f=>D(t,[f],null)):r;n&&(i.reverse(),s&&r.reverse());let o=null;const a=i.length;if(a>1){let f=typeof i[0];for(let _=1;_<a&&f!=="mixed";_++){const d=typeof i[_];d!==f&&(f=(d==="bigint"||d==="number")&&(f==="bigint"||f==="number")?"num":"mixed")}const u=f==="bigint"||f==="number"||f==="num"||f==="string";s?(o=Array.from(i,(_,d)=>d),o.sort(u?(_,d)=>i[_]<i[d]?-1:0:(_,d)=>nr("<",i[_],i[d])?-1:0)):i.sort(u?(_,d)=>_<d?-1:0:(_,d)=>nr("<",_,d)?-1:0)}if(e.length)throw c("ValueError","list modified during sort");const l=o?o.map(f=>r[f]):i;n&&l.reverse();for(let f=0;f<l.length;f++)e.push(l[f])}catch(s){if(!e.length)for(const i of r)e.push(i);throw s}}function rl(e,t,n){if(t.length)throw c("TypeError",`${e}() takes no positional arguments`);let r=null,s=!1;for(const i in n)if(i==="key")r=n.key;else if(i==="reverse")s=L(n.reverse);else throw c("TypeError",`'${i}' is an invalid keyword argument for ${e}()`);return[r,s]}const sl={append:(e,t,n)=>(t.length!==1&&w("list.append",t,1,1),e.push(t[0]),null),extend:(e,t)=>{w("list.extend",t,1,1);const n=$t(t[0]);for(let r=0,s=n.length;r<s;r++)e.push(n[r]);return null},insert:(e,t)=>{w("insert",t,2,2);let n=G(t[0]);return n<0?(n+=e.length,n<0&&(n=0)):n>e.length&&(n=e.length),e.splice(n,0,t[1]),null},pop:(e,t)=>{if(w("pop",t,0,1),!e.length)throw c("IndexError","pop from empty list");if(!t.length)return e.pop();let n=G(t[0]);if(n<0&&(n+=e.length),n<0||n>=e.length)throw c("IndexError","pop index out of range");return n===e.length-1?e.pop():e.splice(n,1)[0]},remove:(e,t)=>{w("list.remove",t,1,1);for(let n=0;n<e.length;n++)if(ht(e[n],t[0]))return e.splice(n,1),null;throw c("ValueError","list.remove(x): x not in list")},index:(e,t)=>eo(e,t,"list"),count:(e,t)=>(w("count",t,1,1),to(e,t[0])),sort:(e,t,n)=>{const[r,s]=rl("sort",t,n);return Ds(e,r,s),null},reverse:(e,t)=>(w("reverse",t,0,0),e.reverse(),null),clear:(e,t)=>(w("clear",t,0,0),e.length=0,null),copy:(e,t)=>(w("copy",t,0,0),e.slice())},il={index:(e,t)=>eo(e.items,t,"tuple"),count:(e,t)=>(w("count",t,1,1),to(e.items,t[0]))};function _r(e,t,n,r){if(w(r,t,0,1),t.length){const s=t[0];if(s instanceof $||ne(s)&&zr(s,"keys"))ft(e,s);else{const i=W(s);let o=0;for(let a=i();a!==E;a=i(),o++){let l;try{l=Bi(a,2)}catch(f){throw f instanceof ue&&f.pyType==="TypeError"?c("TypeError",`cannot convert dictionary update sequence element #${o} to a sequence`):f}if(l.length!==2)throw c("ValueError",`dictionary update sequence element #${o} has length ${l.length}; 2 is required`);se(e,l[0],l[1])}}}for(const s in n)se(e,s,n[s])}const no={get:(e,t)=>{w("get",t,1,2);const n=lt(e,t[0]);return n!==void 0?n:t.length>1?t[1]:null},keys:(e,t)=>(w("keys",t,0,0),new Re(e,"keys")),values:(e,t)=>(w("values",t,0,0),new Re(e,"values")),items:(e,t)=>(w("items",t,0,0),new Re(e,"items")),pop:(e,t)=>{w("pop",t,1,2);const n=lt(e,t[0]);if(n===void 0){if(t.length>1)return t[1];throw mt(t[0])}return rr(e,t[0]),n},popitem:(e,t)=>{if(w("popitem",t,0,0),!e.m.size)throw mt("popitem(): dictionary is empty");let n;for(const s of e.m.keys())n=s;const r=e.m.get(n);return e.m.delete(n),new b([r[0],r[1]])},setdefault:(e,t)=>{w("setdefault",t,1,2);const n=lt(e,t[0]);if(n!==void 0)return n;const r=t.length>1?t[1]:null;return se(e,t[0],r),r},update:(e,t,n)=>(_r(e,t,n,"update"),null),clear:(e,t)=>(w("clear",t,0,0),e.m.clear(),e.m.hc&&e.m.hc.clear(),null),copy:(e,t)=>(w("copy",t,0,0),Fn(e)),fromkeys:(e,t)=>ol(Se(e),t),__reversed__:e=>{const t=[...e.m.values()].map(r=>r[0]).reverse();let n=0;return new he(()=>n<t.length?t[n++]:E,"dict_reversekeyiterator")}};function ol(e,t){w("fromkeys",t,1,2);const n=t.length>1?t[1]:null,r=e===p.dict?new $:D(e,[],null),s=W(t[0]);for(let i=s();i!==E;i=s())r instanceof $&&!r.cls?se(r,i,n):ut(r,i,n);return r}const al={isdisjoint:(e,t)=>{w("isdisjoint",t,1,1);const n=W(t[0]);for(let r=n();r!==E;r=n())if(On(e,r))return!1;return!0}},ll=e=>e instanceof j?e:Cn(e,!1),ro={add:(e,t)=>(w("set.add",t,1,1),Xt(e,t[0]),null),remove:(e,t)=>{if(w("set.remove",t,1,1),!Si(e,t[0]))throw mt(t[0]);return null},discard:(e,t)=>(w("set.discard",t,1,1),Si(e,t[0]),null),pop:(e,t)=>(w("pop",t,0,0),Cf(e)),clear:(e,t)=>(w("clear",t,0,0),Mr(e),null),copy:e=>Bt(e,e.frozen),update:(e,t)=>{for(const n of t)sr(e,n);return null},union:(e,t)=>{const n=Bt(e,e.frozen);for(const r of t)sr(n,r);return n},intersection:(e,t)=>{let n=Bt(e,e.frozen);for(const r of t)n=vr(n,r,e.frozen);return n},intersection_update:(e,t)=>{let n=e;for(const r of t)n=vr(n,r,!1);return n!==e&&(Mr(e),Cr(e,n)),null},difference:(e,t)=>{if(!t.length)return Bt(e,e.frozen);const n=Qo(e,t[0],e.frozen);for(let r=1;r<t.length;r++)hs(n,t[r]);return n},difference_update:(e,t)=>{for(const n of t)hs(e,n);return null},symmetric_difference:(e,t)=>{w("symmetric_difference",t,1,1);const n=Cn(t[0],e.frozen);return gs(n,e),n},symmetric_difference_update:(e,t)=>(w("symmetric_difference_update",t,1,1),gs(e,t[0]instanceof j?t[0]:Cn(t[0],!1)),null),issubset:(e,t)=>{w("issubset",t,1,1);const n=ll(t[0]);return e.m.size<=n.m.size&&cn(e,n)},issuperset:(e,t)=>{w("issuperset",t,1,1);const n=ll(t[0]);return cn(n,e)},isdisjoint:(e,t)=>{w("isdisjoint",t,1,1);const n=W(t[0]);for(let r=n();r!==E;r=n())if(ms(e,r))return!1;return!0}},so={};for(const e of["copy","union","intersection","difference","symmetric_difference","issubset","issuperset","isdisjoint"])so[e]=ro[e];function Zu(e,t,n){const[r,s,i]=z("to_bytes",t,n,["length","byteorder","signed"]),o=r===void 0?1:G(r),a=s==="little";if(s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const l=i!==void 0&&L(i);let f=R(e);if(f<0n&&!l)throw c("OverflowError","can't convert negative int to unsigned");f<0n&&(f+=1n<<BigInt(8*o));const u=[];for(let _=0;_<o;_++)u.push(Number(f&255n)),f>>=8n;if(f!==0n||l&&R(e)>=0n&&o>0&&u[o-1]>=128||l&&R(e)<0n&&o>0&&u[o-1]<128)throw c("OverflowError","int too big to convert");return new O(a?u:u.reverse(),!1)}function fl(e,t,n){const[r,s,i]=z("from_bytes",t,n,["bytes","byteorder","signed"],1),o=vt(r),a=s==="little";let l=0n;const f=a?o.slice().reverse():o;for(const u of f)l=l<<8n|BigInt(u);return i!==void 0&&L(i)&&o.length&&f[0]>=128&&(l-=1n<<BigInt(8*o.length)),l}function Xu(e){if(!Number.isFinite(e))throw c(Number.isNaN(e)?"ValueError":"OverflowError",`cannot convert ${Number.isNaN(e)?"NaN":"Infinity"} to integer ratio`);let[t,n]=wi(e);if(t===0n)return[0n,1n];for(;(t&1n)===0n;)t>>=1n,n++;return n>=0?[t<<BigInt(n),1n]:[t,1n<<BigInt(-n)]}function Ju(e){if(Number.isNaN(e))return"nan";if(!Number.isFinite(e))return e>0?"inf":"-inf";const t=e<0||Object.is(e,-0)?"-":"";if(e===0)return t+"0x0.0p+0";Je.setFloat64(0,e);const n=Je.getUint32(0),r=Je.getUint32(4),s=n>>>20&2047,i=(n&1048575).toString(16).padStart(5,"0")+r.toString(16).padStart(8,"0"),o=s?s-1023:-1022;return`${t}0x${s?1:0}.${i}p${o<0?"":"+"}${o}`}function ul(e){const t=be(e,"fromhex() argument").trim().toLowerCase(),n=/^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);if(/^[+-]?inf(inity)?$/.test(t))return t[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(t))return NaN;if(!n||!n[2]&&!n[3])throw c("ValueError","invalid hexadecimal floating-point string");const r=(n[2]||"")+(n[3]||"");let s=0;for(const i of r)s=s*16+parseInt(i,16);return s*=Math.pow(2,(n[4]?+n[4]:0)-4*(n[3]||"").length),n[1]==="-"?-s:s}const cl={bit_length:e=>BigInt(bt(R(e))),bit_count:e=>{let t=qt(R(e)),n=0;for(;t;)n+=t&1n?1:0,t>>=1n;return BigInt(n)},to_bytes:(e,t,n)=>Zu(e,t,n),from_bytes:(e,t,n)=>fl(p.int,t,n),as_integer_ratio:e=>new b([R(e),1n]),conjugate:e=>R(e),is_integer:()=>!0},_l={is_integer:e=>Number.isInteger(e),as_integer_ratio:e=>new b(Xu(e)),hex:e=>Ju(e),fromhex:(e,t)=>ul(t[0]),conjugate:e=>e},dl={conjugate:e=>new v(e.re,-e.im)},pl={count:(e,t)=>(w("count",t,1,1),On(e,t[0])?oe(t[0])?1n:to(P(e),t[0]):0n),index:(e,t)=>{if(w("index",t,1,1),!On(e,t[0]))throw c("ValueError",oe(t[0])?"range.index(x): x not in range":"sequence.index(x): x not in sequence");return oe(t[0])?(R(t[0])-e.start)/e.step:eo(P(e),t,"list")}},Bn=e=>{if(e instanceof O)return ke(e.a);if(oe(e))return String.fromCharCode(Number(R(e))&255);if(e instanceof b)return new b(e.items.map(Bn));if(e==null)return e;throw c("TypeError",`a bytes-like object is required, not '${I(e)}'`)},Et=(e,t)=>new O(Array.from(e,n=>n.charCodeAt(0)),t);function ml(e,t){return(n,r,s)=>{const i=Qi[e](ke(n.a),r.map(o=>typeof o=="bigint"&&!["center","ljust","rjust","zfill","expandtabs","split","rsplit","replace","find","rfind","index","rindex","count","startswith","endswith"].includes(e)?o:o instanceof O||o instanceof b?Bn(o):o),s);return t?typeof i=="string"?Et(i,n.mut):Array.isArray(i)?i.map(o=>Et(o,n.mut)):i instanceof b?new b(i.items.map(o=>Et(o,n.mut))):i:i}}const hl={isdigit:/^[0-9]+$/,isalpha:/^[A-Za-z]+$/,isalnum:/^[A-Za-z0-9]+$/,isspace:/^[ \t\n\r\x0b\x0c]+$/},dr={decode:(e,t,n)=>{const[r,s]=z("decode",t,n,["encoding","errors"]);return Ur(e.a,r,s)},hex:(e,t)=>{const n=t.length?X(t[0]):"";return e.a.map(r=>r.toString(16).padStart(2,"0")).join(n)},fromhex:(e,t)=>io(t[0],e.mut),join:(e,t)=>{w("join",t,1,1);const n=[];return P(t[0]).forEach((r,s)=>{if(!(r instanceof O))throw c("TypeError",`sequence item ${s}: expected a bytes-like object, ${I(r)} found`);s&&n.push(...e.a),n.push(...r.a)}),new O(n,e.mut)},upper:e=>new O(e.a.map(t=>t>=97&&t<=122?t-32:t),e.mut),lower:e=>new O(e.a.map(t=>t>=65&&t<=90?t+32:t),e.mut),isupper:e=>e.a.some(t=>t>=65&&t<=90)&&!e.a.some(t=>t>=97&&t<=122),islower:e=>e.a.some(t=>t>=97&&t<=122)&&!e.a.some(t=>t>=65&&t<=90),isascii:e=>e.a.every(t=>t<128),count:(e,t)=>{const n=ke(e.a);return Ja(n,[Bn(t[0]),...t.slice(1)])},find:(e,t)=>BigInt(En(ke(e.a),[Bn(t[0]),...t.slice(1)],"find",!1)),rfind:(e,t)=>BigInt(En(ke(e.a),[Bn(t[0]),...t.slice(1)],"rfind",!0)),index:(e,t)=>{const n=En(ke(e.a),[Bn(t[0]),...t.slice(1)],"index",!1);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)},rindex:(e,t)=>{const n=En(ke(e.a),[Bn(t[0]),...t.slice(1)],"rindex",!0);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)}};for(const e of["split","rsplit","strip","lstrip","rstrip","replace","partition","rpartition","center","ljust","rjust","zfill","removeprefix","removesuffix","expandtabs","splitlines","title","capitalize","swapcase"])dr[e]=ml(e,!0);for(const e of["startswith","endswith"])dr[e]=ml(e,!1);for(const e in hl)dr[e]=t=>hl[e].test(ke(t.a));function io(e,t){const n=be(e,"fromhex() argument").replace(/\s+/g,"");if(!/^([0-9a-fA-F]{2})*$/.test(n))throw c("ValueError","non-hexadecimal number found in fromhex() arg");const r=[];for(let s=0;s<n.length;s+=2)r.push(parseInt(n.slice(s,s+2),16));return new O(r,t)}const oo=e=>{const t=Fe(e);if(t===null)throw c("TypeError",`'${I(e)}' object cannot be interpreted as an integer`);if(t<0n||t>255n)throw c("ValueError","byte must be in range(0, 256)");return Number(t)},gl=Object.assign({},dr,{append:(e,t)=>(w("append",t,1,1),e.a.push(oo(t[0])),null),extend:(e,t)=>{w("extend",t,1,1);for(const n of vt(t[0]))e.a.push(n);return null},pop:(e,t)=>{if(!e.a.length)throw c("IndexError","pop from empty bytearray");let n=t.length?G(t[0]):e.a.length-1;if(n<0&&(n+=e.a.length),n<0||n>=e.a.length)throw c("IndexError","pop index out of range");return BigInt(e.a.splice(n,1)[0])},insert:(e,t)=>{let n=G(t[0]);return n<0&&(n=Math.max(0,n+e.a.length)),e.a.splice(Math.min(n,e.a.length),0,oo(t[1])),null},remove:(e,t)=>{const n=e.a.indexOf(oo(t[0]));if(n<0)throw c("ValueError","value not found in bytearray");return e.a.splice(n,1),null},reverse:e=>(e.a.reverse(),null),clear:e=>(e.a.length=0,null),copy:e=>new O(e.a.slice(),!0)}),ao={send:(e,t)=>(w("send",t,1,1),cu(e,t[0])),throw:(e,t)=>{w("throw",t,1,3);let n=t[0];if(n instanceof V&&(n=D(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof re&&ce(n.cls,p.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+I(n));return _u(e,yn(n,h.line))},close:e=>Ea(e)},yl={__aiter__:e=>e,__anext__:e=>Vi(e,0,null,"__anext__"),asend:(e,t)=>(w("asend",t,1,1),Vi(e,0,t[0],"asend")),athrow:(e,t)=>{w("athrow",t,1,3);let n=t[0];if(n instanceof V&&(n=D(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof re&&ce(n.cls,p.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+I(n));return Vi(e,1,yn(n,h.line),"athrow")},aclose:e=>new Ue(null,e.env,"coro",()=>gu(e),"aclose")};function qs(e){switch(typeof e){case"string":return Qi;case"bigint":case"boolean":return cl;case"number":return _l}return e==null?null:Array.isArray(e)?sl:e instanceof $?no:e instanceof j?e.frozen?so:ro:e instanceof b?il:e instanceof Ue?e.kind==="agen"?yl:ao:e instanceof O?e.mut?gl:dr:e instanceof Re?al:e instanceof ye?pl:e instanceof v?dl:null}function Q(e,t,n,r){const s=new V(e,t);return s.mro=t.length?Ct(s):[s],s.layout=n||(t.length?t[0].layout:"object"),s.fast=r||null,p[e]=s,s}const J=(e,t,n)=>{const r=new me(e,t,!0);return n&&(r.dflt=!0),r},ie=(e,t)=>new me(e,t,!1);Q("object",[]),Q("type",[p.object]);function Rn(e,t){switch(e.layout){case"list":{const n=[];return e!==p.list&&(n.cls=e,n.d=new H),n}case"dict":{const n=new $;return e!==p.dict&&(n.cls=e,n.d=new H),n}case"set":case"frozenset":{const n=new j(e.layout==="frozenset");return e!==p.set&&e!==p.frozenset&&(n.cls=e,n.d=new H),n}case"tuple":{const n=new b(t&&t.length?P(t[0]):[]);return e!==p.tuple&&(n.cls=e,n.d=new H),n}case"exc":return Qt(e,t||[])}if(e.layout!=="object")throw c("TypeError",`cannot create '${e.name}' instances`);return new re(e)}function wl(e,t,n){const r=e.d.__abstractmethods__;if(r!=null&&L(r)){const l=P(r).map(f=>X(f)).sort();throw c("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${l.length>1?"s":""} ${l.map(f=>`'${f}'`).join(", ")}`)}const s=Ne(e,"__new__");let i;s===p.object.d.__new__?i=Rn(e,t):i=D(s instanceof wt?s.f:s,[e,...t],n);const o=Se(i);if(!(o instanceof V)||!ce(o,e))return i;const a=Ne(o,"__init__");if(a===p.object.d.__init__){if((t.length||n!==null&&jt(n))&&s===p.object.d.__new__)throw c("TypeError",`${e.name}() takes no arguments`)}else{const l=C(a,i,t,n);if(l!==null)throw c("TypeError",`__init__() should return None, not '${I(l)}'`)}return i}const Ce=p.object.d;Ce.__new__=ie("__new__",(e,t)=>{if(!e.length||!(e[0]instanceof V))throw c("TypeError","object.__new__(X): X is not a type object");const n=e[0];if(e.length>1||t&&jt(t)){if(Ne(n,"__new__")!==Ce.__new__)throw c("TypeError","object.__new__() takes exactly one argument (the type to instantiate)");if(Ne(n,"__init__")===Ce.__init__)throw c("TypeError",`${n.name}() takes no arguments`)}return Rn(n,e.slice(1))}),Ce.__init__=J("__init__",(e,t)=>{if(e.length>1||t&&jt(t)){const n=Se(e[0]);if(Ne(n,"__init__")!==Ce.__init__)throw c("TypeError","object.__init__() takes exactly one argument (the instance to initialize)");if(Ne(n,"__new__")===Ce.__new__)throw c("TypeError",`${n.name}() takes no arguments`)}return null},!0),Ce.__repr__=J("__repr__",e=>{const t=e[0];return t instanceof re?`<${t.cls.module==="builtins"?"":t.cls.module+"."}${t.cls.qualname} object at ${Xn(t)}>`:U(t)},!0),Ce.__str__=J("__str__",e=>U(e[0]),!0),Ce.__eq__=J("__eq__",e=>e[0]===e[1]?!0:Z,!0),Ce.__ne__=J("__ne__",e=>{const t=C(Ne(Se(e[0]),"__eq__"),e[0],[e[1]]);return t===Z?Z:!L(t)},!0);for(const e of["__lt__","__le__","__gt__","__ge__"])Ce[e]=J(e,()=>Z,!0);Ce.__hash__=J("__hash__",e=>BigInt(an(e[0]))*1000003n%2305843009213693951n,!0),Ce.__getattribute__=J("__getattribute__",e=>Nu(e[0],be(e[1],"attribute name")),!0),Ce.__setattr__=J("__setattr__",e=>(qa(e[0],be(e[1],"attribute name"),e[2]),null),!0),Ce.__delattr__=J("__delattr__",e=>(Ba(e[0],be(e[1],"attribute name")),null),!0),Ce.__format__=J("__format__",e=>{if(e[1]!=="")throw c("TypeError",`unsupported format string passed to ${I(e[0])}.__format__`);return X(e[0])},!0),Ce.__init_subclass__=new Te(ie("__init_subclass__",()=>null)),Ce.__subclasshook__=new Te(ie("__subclasshook__",()=>Z)),Ce.__dir__=J("__dir__",e=>Ol(e[0]),!0),Ce.__sizeof__=J("__sizeof__",()=>32n,!0),Ce.__reduce_ex__=J("__reduce_ex__",e=>new b([Se(e[0]),new b([])]),!0);const zn=p.type.d;zn.__call__=J("__call__",(e,t)=>wl(e[0],e.slice(1),t),!0),zn.__new__=ie("__new__",(e,t)=>bl(e,t)),zn.__init__=J("__init__",()=>null,!0),zn.__prepare__=new Te(ie("__prepare__",()=>new $)),zn.__instancecheck__=J("__instancecheck__",e=>Ta(e[1],e[0]),!0),zn.__subclasscheck__=J("__subclasscheck__",e=>ce(e[1],e[0]),!0),zn.mro=J("mro",e=>e[0].mro.slice(),!0);function bl(e,t){const n=e[0];if(e.length===2)return Se(e[1]);if(e.length!==4)throw c("TypeError","type() takes 1 or 3 arguments");const[,r,s,i]=e;if(typeof r!="string")throw c("TypeError",`type.__new__() argument 1 must be str, not ${I(r)}`);if(!(s instanceof b))throw c("TypeError",`type.__new__() argument 2 must be tuple, not ${I(s)}`);if(!(i instanceof $))throw c("TypeError",`type.__new__() argument 3 must be dict, not ${I(i)}`);const o=new H;for(const[l,f]of i.m.values())o[X(l)]=f;o.__module__===void 0&&(o.__module__=h&&h.globals.__name__!==void 0?h.globals.__name__:"__main__");const a=i.cenv||null;return a&&(a.vars=o),$a(r,Aa(s.items),o,n===p.type?null:n,t||new H,a)}p.type.fast=(e,t)=>{if(e.length===1&&!t)return Se(e[0]);if(e.length===3){const n=e[1]instanceof b?e[1].items:[];let r=p.type;for(const s of n)s instanceof V&&s.meta&&ce(s.meta,r)&&(r=s.meta);return r!==p.type?D(r,e,t):bl([p.type,...e],t)}throw c("TypeError","type() takes 1 or 3 arguments")};function xl(e){const t=e.args?e.args.items:[];return t.length===1&&ce(e.cls,p.KeyError)?U(t[0]):t.length===0?"":t.length===1?X(t[0]):U(e.args)}Q("BaseException",[p.object],"exc");const Pn=p.BaseException.d;Pn.__new__=ie("__new__",e=>Qt(e[0],e.slice(1))),Pn.__init__=J("__init__",(e,t)=>{if(t&&jt(t)&&Ne(Se(e[0]),"__init__")===Pn.__init__)throw c("TypeError",`${I(e[0])}() takes no keyword arguments`);return e[0].args=new b(e.slice(1)),null}),Pn.__str__=J("__str__",e=>xl(e[0])),Pn.__repr__=J("__repr__",e=>`${e[0].cls.qualname}(${e[0].args.items.map(U).join(", ")})`),Pn.with_traceback=J("with_traceback",e=>e[0]),Pn.add_note=J("add_note",e=>{if(typeof e[1]!="string")throw c("TypeError",`note must be a str, not '${I(e[1])}'`);return(e[0].notes||(e[0].notes=[])).push(e[1]),null});const El=[["BaseExceptionGroup","BaseException"],["GeneratorExit","BaseException"],["KeyboardInterrupt","BaseException"],["SystemExit","BaseException"],["Exception","BaseException"],["ArithmeticError","Exception"],["FloatingPointError","ArithmeticError"],["OverflowError","ArithmeticError"],["ZeroDivisionError","ArithmeticError"],["AssertionError","Exception"],["AttributeError","Exception"],["BufferError","Exception"],["EOFError","Exception"],["ImportError","Exception"],["ModuleNotFoundError","ImportError"],["LookupError","Exception"],["IndexError","LookupError"],["KeyError","LookupError"],["MemoryError","Exception"],["NameError","Exception"],["UnboundLocalError","NameError"],["OSError","Exception"],["BlockingIOError","OSError"],["ChildProcessError","OSError"],["ConnectionError","OSError"],["BrokenPipeError","ConnectionError"],["ConnectionAbortedError","ConnectionError"],["ConnectionRefusedError","ConnectionError"],["ConnectionResetError","ConnectionError"],["FileExistsError","OSError"],["FileNotFoundError","OSError"],["InterruptedError","OSError"],["IsADirectoryError","OSError"],["NotADirectoryError","OSError"],["PermissionError","OSError"],["ProcessLookupError","OSError"],["TimeoutError","OSError"],["ReferenceError","Exception"],["RuntimeError","Exception"],["NotImplementedError","RuntimeError"],["PythonFinalizationError","RuntimeError"],["RecursionError","RuntimeError"],["StopAsyncIteration","Exception"],["StopIteration","Exception"],["SyntaxError","Exception"],["IndentationError","SyntaxError"],["TabError","IndentationError"],["SystemError","Exception"],["TypeError","Exception"],["ValueError","Exception"],["UnicodeError","ValueError"],["UnicodeDecodeError","UnicodeError"],["UnicodeEncodeError","UnicodeError"],["UnicodeTranslateError","UnicodeError"],["Warning","Exception"],["BytesWarning","Warning"],["DeprecationWarning","Warning"],["EncodingWarning","Warning"],["FutureWarning","Warning"],["ImportWarning","Warning"],["PendingDeprecationWarning","Warning"],["ResourceWarning","Warning"],["RuntimeWarning","Warning"],["SyntaxWarning","Warning"],["UnicodeWarning","Warning"],["UserWarning","Warning"]];for(const[e,t]of El)Q(e,[p[t]],"exc");Q("ExceptionGroup",[p.BaseExceptionGroup,p.Exception],"exc");for(const e of[p.BaseExceptionGroup,p.ExceptionGroup])e.d.__new__=ie("__new__",t=>{if(t.length!==3)throw c("TypeError",`${t[0].name}.__new__() takes exactly 2 arguments (${t.length-1} given)`);const n=Qt(t[0],[t[1],t[2]]);return n.d.message=t[1],n.d.exceptions=new b(P(t[2])),n}),e.d.__str__=J("__str__",t=>{const n=t[0].d.exceptions.items.length;return`${X(t[0].d.message)} (${n} sub-exception${n===1?"":"s"})`});p.KeyError.d.__str__=J("__str__",e=>xl(e[0]));const kt=(e,t)=>{if(t)for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)};Q("int",[p.object],"int",(e,t)=>fc(e,t)),Q("bool",[p.int],"int",(e,t)=>(kt("bool",t),w("bool",e,0,1),e.length?L(e[0]):!1)),Q("float",[p.object],"float",(e,t)=>(kt("float",t),w("float",e,0,1),e.length?Il(e[0]):0)),Q("complex",[p.object],"complex",(e,t)=>cc(e,t)),Q("str",[p.object],"str",(e,t)=>_c(e,t)),Q("list",[p.object],"list",(e,t)=>(kt("list",t),w("list",e,0,1),e.length?P(e[0]):[])),Q("tuple",[p.object],"tuple",(e,t)=>(kt("tuple",t),w("tuple",e,0,1),new b(e.length?P(e[0]):[]))),Q("dict",[p.object],"dict",(e,t)=>{const n=new $;return _r(n,e,t||B,"dict"),n}),Q("set",[p.object],"set",(e,t)=>(kt("set",t),w("set",e,0,1),e.length?Cn(e[0],!1):new j(!1))),Q("frozenset",[p.object],"frozenset",(e,t)=>(kt("frozenset",t),w("frozenset",e,0,1),e.length?e[0]instanceof j&&e[0].frozen&&!e[0].cls?e[0]:Cn(e[0],!0):new j(!0))),Q("bytes",[p.object],"bytes",(e,t)=>Tl(e,t,!1)),Q("bytearray",[p.object],"bytearray",(e,t)=>Tl(e,t,!0)),Q("range",[p.object],"range",(e,t)=>dc(e,t)),Q("slice",[p.object],"slice",e=>(w("slice",e,1,3),e.length===1?new we(null,e[0],null):new we(e[0],e[1],e.length>2?e[2]:null))),Q("NoneType",[p.object],"none",e=>(w("NoneType",e,0,0),null)),Q("ellipsis",[p.object],"none",()=>Nr),Q("NotImplementedType",[p.object],"none",()=>Z),Q("function",[p.object],"function"),Q("builtin_function_or_method",[p.object],"function"),Q("method",[p.object],"function"),Q("module",[p.object],"module",e=>new Be(be(e[0],"module name"),new H)),Q("generator",[p.object],"gen"),Q("coroutine",[p.object],"gen"),Q("async_generator",[p.object],"gen"),Q("property",[p.object],"property",(e,t)=>{const[n,r,s,i]=z("property",e,t||B,["fget","fset","fdel","doc"]);return new yt(n===void 0?null:n,r===void 0?null:r,s===void 0?null:s,i??(n instanceof xe?n.doc:null))}),Q("staticmethod",[p.object],"object",e=>(w("staticmethod",e,1,1),new wt(e[0]))),Q("classmethod",[p.object],"object",e=>(w("classmethod",e,1,1),new Te(e[0]))),Q("super",[p.object],"object",e=>Eu(e)),Q("dict_keys",[p.object],"view"),Q("dict_values",[p.object],"view"),Q("dict_items",[p.object],"view"),Q("GenericAlias",[p.object],"object"),Q("UnionType",[p.object],"object"),Q("enumerate",[p.object],"iter",(e,t)=>pc(e,t)),Q("zip",[p.object],"iter",(e,t)=>mc(e,t)),Q("map",[p.object],"iter",(e,t)=>hc(e,t)),Q("filter",[p.object],"iter",(e,t)=>(kt("filter",t),w("filter",e,2,2),gc(e[0],e[1]))),Q("reversed",[p.object],"iter",(e,t)=>(kt("reversed",t),w("reversed",e,1,1),Sl(e[0]))),Q("memoryview",[p.object],"object",e=>(w("memoryview",e,1,1),new O(vt(e[0]),!1))),p.object.fast=(e,t)=>{if(e.length||t&&jt(t))throw c("TypeError","object() takes no arguments");return new re(p.object)};for(const e of["enumerate","zip","map","filter","reversed"])ii[e]=p[e];for(const e of["bool","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","generator","coroutine","async_generator","range","slice","memoryview","dict_keys","dict_values","dict_items"])p[e].final=!0;for(const e of["int","float","str","complex","bytes","bytearray"])p[e].noSub=!0;p.bool.d.__repr__=J("__repr__",e=>e[0]?"True":"False",!0),p.NoneType.d.__bool__=J("__bool__",()=>!1,!0);function rt(e,t,n){for(const r in t){const s=t[r];e.d[r]===void 0&&(e.d[r]=J(r,(i,o)=>{if(!i.length)throw c("TypeError",`unbound method ${e.name}.${r}() needs an argument`);const a=i[0];if(!n(a))throw c("TypeError",`descriptor '${r}' for '${e.name}' objects doesn't apply to a '${I(a)}' object`);return s(a,i.slice(1),o||B)}))}}p.dict.d.fromkeys=new Te(ie("fromkeys",e=>ol(e[0],e.slice(1)))),p.int.d.from_bytes=new Te(ie("from_bytes",(e,t)=>fl(e[0],e.slice(1),t||B))),p.float.d.fromhex=new Te(ie("fromhex",e=>ul(e[1]))),p.bytes.d.fromhex=new Te(ie("fromhex",e=>io(e[1],!1))),p.bytearray.d.fromhex=new Te(ie("fromhex",e=>io(e[1],!0))),p.str.d.maketrans=new wt(ie("maketrans",e=>nl(e))),rt(p.str,Qi,e=>typeof e=="string"),rt(p.list,sl,e=>Array.isArray(e)),rt(p.tuple,il,e=>e instanceof b),rt(p.dict,no,e=>e instanceof $),rt(p.set,ro,e=>e instanceof j),rt(p.frozenset,so,e=>e instanceof j),rt(p.int,cl,e=>oe(e)),rt(p.float,_l,e=>typeof e=="number"),rt(p.complex,dl,e=>e instanceof v),rt(p.bytes,dr,e=>e instanceof O),rt(p.bytearray,gl,e=>e instanceof O&&e.mut),rt(p.range,pl,e=>e instanceof ye),rt(p.generator,ao,e=>e instanceof Ue),rt(p.coroutine,ao,e=>e instanceof Ue),rt(p.async_generator,yl,e=>e instanceof Ue&&e.kind==="agen");for(const e of["keys","values","items"])rt(p["dict_"+e],al,t=>t instanceof Re);function Qu(e,t){const n=(r,s)=>{e.d[r]=J(r,(i,o)=>{if(!i.length||!t(i[0]))throw c("TypeError",`descriptor '${r}' requires a '${e.name}' object`);return s(i,o)},!0)};n("__getitem__",r=>ec(r[0],r[1])),n("__len__",r=>BigInt(rc(r[0]))),n("__contains__",r=>sc(r[0],r[1])),n("__iter__",r=>new he(ic(r[0]),za(r[0]))),n("__repr__",r=>oc(r[0])),n("__eq__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?Wr(r[0],r[1]):Z),n("__ne__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?!Wr(r[0],r[1]):Z),e!==p.tuple&&e!==p.frozenset&&(n("__setitem__",r=>(tc(r[0],r[1],r[2]),null)),n("__delitem__",r=>(nc(r[0],r[1]),null)))}for(const e of["list","tuple","dict","set","frozenset"])Qu(p[e],e==="list"?Array.isArray:e==="tuple"?t=>t instanceof b:e==="dict"?t=>t instanceof $:t=>t instanceof j);p.list.d.__init__=J("__init__",(e,t)=>{kt("list",t),w("list",e,1,2);const n=e[0],r=e.length>1?P(e[1]):[];n.length=0;for(const s of r)n.push(s);return null},!0),p.list.d.__iadd__=J("__iadd__",e=>{for(const t of P(e[1]))e[0].push(t);return e[0]},!0),p.list.d.__add__=J("__add__",e=>Array.isArray(e[1])?e[0].concat(e[1]):Z,!0),p.list.d.__reversed__=J("__reversed__",e=>Sl(e[0].slice()),!0),p.list.d.__hash__=null,p.dict.d.__init__=J("__init__",(e,t)=>(_r(e[0],e.slice(1),t||B,"dict"),null),!0),p.dict.d.__or__=J("__or__",e=>{if(!(e[1]instanceof $))return Z;const t=Fn(e[0]);return ft(t,e[1]),t},!0),p.dict.d.__ior__=J("__ior__",e=>(ft(e[0],e[1]),e[0]),!0),p.dict.d.__hash__=null,p.set.d.__init__=J("__init__",(e,t)=>(kt("set",t),w("set",e,1,2),Mr(e[0]),e.length>1&&sr(e[0],e[1]),null),!0),p.set.d.__hash__=null,p.tuple.d.__new__=ie("__new__",(e,t)=>(kt("tuple",t),Rn(e[0],e.slice(1)))),p.frozenset.d.__new__=ie("__new__",e=>{const t=Rn(e[0]);return e.length>1&&sr(t,e[1]),t}),p.tuple.d.__hash__=J("__hash__",e=>(us(e[0].items),$r()),!0),p.list.d.__new__=ie("__new__",e=>Rn(e[0])),p.dict.d.__new__=ie("__new__",e=>Rn(e[0])),p.set.d.__new__=ie("__new__",e=>Rn(e[0]));function ec(e,t){if(t instanceof we)return ja(e,t.start,t.stop,t.step);if(Array.isArray(e))return e[at(t,e.length,"list")];if(e instanceof b)return e.items[at(t,e.items.length,"tuple")];if(e instanceof $){const n=lt(e,t);if(n!==void 0)return n;if(e.cls){const r=F(e.cls,"__missing__");if(r!==void 0)return C(r,e,[t])}throw mt(t)}throw c("TypeError",`'${I(e)}' object is not subscriptable`)}function tc(e,t,n){if(Array.isArray(e)){t instanceof we?Va(e,t.start,t.stop,t.step,n):e[at(t,e.length,"list assignment")]=n;return}if(e instanceof $){se(e,t,n);return}throw c("TypeError",`'${I(e)}' object does not support item assignment`)}function nc(e,t){if(e instanceof $){if(!rr(e,t))throw mt(t);return}if(Array.isArray(e)){if(t instanceof we){const[n,,r,s]=fr(e.length,t.start,t.stop,t.step);if(r===1){s>0&&e.splice(n,s);return}const i=[];for(let o=0,a=n;o<s;o++,a+=r)i.push(a);i.sort((o,a)=>a-o).forEach(o=>e.splice(o,1));return}e.splice(at(t,e.length,"list assignment"),1);return}throw c("TypeError",`'${I(e)}' object doesn't support item deletion`)}const rc=e=>Array.isArray(e)?e.length:e instanceof b?e.items.length:e.m.size;function sc(e,t){if(Array.isArray(e)||e instanceof b){const n=Array.isArray(e)?e:e.items;for(let r=0;r<n.length;r++)if(ht(n[r],t))return!0;return!1}return e instanceof $?_s(e,t):ms(e,t)}function ic(e){if(Array.isArray(e)){let s=0;return()=>s<e.length?e[s++]:E}if(e instanceof b){const s=e.items;let i=0;return()=>i<s.length?s[i++]:E}if(e instanceof $)return $i(e.m,0,"dictionary");const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==Lt)return s[0]}return E}}function oc(e){return Array.isArray(e)?St(e,"[","]",()=>e.map(U).join(", ")):rs(e)}function Wr(e,t){if(Array.isArray(e))return fn(e,t);if(e instanceof b)return fn(e.items,t.items);if(e instanceof $){if(e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=lt(t,n[0]);if(r===void 0||r!==n[1]&&!Me(n[1],r))return!1}return!0}return e.m.size===t.m.size&&cn(e,t)}function ac(e){let t=e.codePointAt(0),n=t;for(;/\p{Nd}/u.test(String.fromCodePoint(n-1));)n--;return(t-n)%10}const kl=e=>/[^\x00-\x7f]/.test(e)?e.replace(/\p{Nd}/gu,ac):e;function Nl(e){const t=h?h.maxDigits:4300;if(t>0&&e.length>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion: value has ${e.length} digits; use sys.set_int_max_str_digits() to increase the limit`)}function Gr(e,t){const n=()=>c("ValueError",`invalid literal for int() with base ${t}: ${Xe(e)}`);if(t!==0&&(t<2||t>36))throw c("ValueError","int() base must be >= 2 and <= 36, or 0");let r=kl(e.replace(Nn,"")),s=!1;(r[0]==="+"||r[0]==="-")&&(s=r[0]==="-",r=r.slice(1));let i=t;const o=r.slice(0,2).toLowerCase();if(t===0&&(i=o==="0x"?16:o==="0o"?8:o==="0b"?2:10,i===10&&/^0/.test(r)&&!/^0+(_0+)*$/.test(r))||((i===16&&o==="0x"||i===8&&o==="0o"||i===2&&o==="0b")&&(r=r.slice(2),r[0]==="_"&&(r=r.slice(1))),!r||!/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(r)))throw n();r=r.replace(/_/g,"").toLowerCase();let a;if(i===10){if(!/^\d+$/.test(r))throw n();Nl(r),a=BigInt(r)}else{for(const l of r)if(parseInt(l,36)>=i)throw n();if(i===16)a=BigInt("0x"+r);else if(i===8)a=BigInt("0o"+r);else if(i===2)a=BigInt("0b"+r);else{(i&i-1)!==0&&Nl(r),a=0n;const l=BigInt(i);for(const f of r)a=a*l+BigInt(parseInt(f,36))}}return s?-a:a}function lc(e){switch(typeof e){case"bigint":return e;case"boolean":return e?1n:0n;case"number":if(Number.isNaN(e))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(e))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(Math.trunc(e));case"string":return Gr(e,10)}if(e instanceof O)return Gr(ke(e.a),10);if(ne(e))for(const t of["__int__","__index__","__trunc__"]){const n=F(e.cls,t);if(n!==void 0){const r=C(n,e,[]);if(!oe(r))throw c("TypeError",`${t} returned non-int (type ${I(r)})`);return R(r)}}throw c("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${I(e)}'`)}function fc(e,t){let n;if(t)for(const s in t)if(s==="base")n=t.base;else throw c("TypeError",`'${s}' is an invalid keyword argument for int()`);if(e.length>2)throw c("TypeError",`int() takes at most 2 arguments (${e.length} given)`);if(e.length===2&&(n=e[1]),!e.length){if(n!==void 0)throw c("TypeError","int() missing string argument");return 0n}const r=e[0];if(n!==void 0){const s=G(n);if(typeof r=="string")return Gr(r,s);if(r instanceof O)return Gr(ke(r.a),s);throw c("TypeError","int() can't convert non-string with explicit base")}return lc(r)}function pr(e,t){const n=kl(e.replace(Nn,"")).toLowerCase();if(/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(n))return parseFloat(n.replace(/_/g,""));if(/^[+-]?(inf|infinity)$/.test(n))return n[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(n))return NaN;throw c("ValueError",`could not convert string to float: ${Xe(t)}`)}function Il(e){if(typeof e=="number")return e;if(Ke(e))return st(e);if(typeof e=="string")return pr(e,e);if(e instanceof O)return pr(ke(e.a),fi(e.a));if(ne(e)){const t=F(e.cls,"__float__");if(t!==void 0){const r=C(t,e,[]);if(typeof r!="number")throw c("TypeError",`${I(e)}.__float__ returned non-float (type ${I(r)})`);return r}const n=F(e.cls,"__index__");if(n!==void 0)return st(C(n,e,[]))}throw c("TypeError",`float() argument must be a string or a real number, not '${I(e)}'`)}function uc(e){const t=e.replace(Nn,"").replace(/^\((.*)\)$/s,"$1").trim().toLowerCase().replace(/_/g,""),n="(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)";let r=new RegExp(`^([+-]?${n})?(?:([+-])(${n})?j)?$`).exec(t);const s=()=>c("ValueError","complex() arg is a malformed string");if(r&&(r[1]!==void 0||r[2]!==void 0)&&t)return r[2]===void 0?new v(pr(r[1],e),0):new v(r[1]!==void 0?pr(r[1],e):0,(r[2]==="-"?-1:1)*(r[3]!==void 0?pr(r[3],e):1));if(r=new RegExp(`^([+-]?)(${n})?j$`).exec(t),r)return new v(0,(r[1]==="-"?-1:1)*(r[2]!==void 0?pr(r[2],e):1));throw s()}function cc(e,t){const[n,r]=z("complex",e,t||B,["real","imag"]);if(n===void 0&&r===void 0)return new v(0,0);if(typeof n=="string"){if(r!==void 0)throw c("TypeError","complex() can't take second arg if first is a string");return uc(n)}const s=a=>{if(a instanceof v)return a;if(Ke(a))return new v(st(a),0);if(ne(a)){const l=F(a.cls,"__complex__");return l!==void 0?C(l,a,[]):new v(Il(a),0)}throw c("TypeError",`complex() argument must be a string or a number, not ${I(a)}`)},i=n===void 0?new v(0,0):s(n);if(r===void 0)return i;const o=s(r);return new v(i.re-o.im,i.im+o.re)}function _c(e,t){const[n,r,s]=z("str",e,t||B,["object","encoding","errors"]);if(n===void 0)return"";if(r!==void 0||s!==void 0){if(!(n instanceof O))throw c("TypeError",`decoding to str: need a bytes-like object, ${I(n)} found`);return Ur(n.a,r,s)}return X(n)}function Tl(e,t,n){const[r,s,i]=z(n?"bytearray":"bytes",e,t||B,["source","encoding","errors"]);if(r===void 0)return new O([],n);if(typeof r=="string"){if(s===void 0)throw c("TypeError","string argument without an encoding");return new O(vs(r,s,i),n)}if(s!==void 0)throw c("TypeError","encoding without a string argument");if(oe(r)){const o=R(r);if(o<0n)throw c("ValueError","negative count");if(o>4000000n)throw c("MemoryError","that would be way too long!");return new O(new Array(Number(o)).fill(0),n)}if(ne(r)){const o=F(r.cls,"__bytes__");if(o!==void 0)return new O(vt(C(o,r,[])),n)}return new O(vt(r),n)}function dc(e,t){if(kt("range",t),!e.length)throw c("TypeError","range expected at least 1 argument, got 0");if(e.length>3)throw c("TypeError",`range expected at most 3 arguments, got ${e.length}`);const n=e.map(s=>{const i=Fe(s);if(i===null)throw c("TypeError",`'${I(s)}' object cannot be interpreted as an integer`);return i});if(n.length===1)return new ye(0n,n[0],1n);const r=n.length===3?n[2]:1n;if(r===0n)throw c("ValueError","range() arg 3 must not be zero");return new ye(n[0],n[1],r)}function pc(e,t){const[n,r]=z("enumerate",e,t||B,["iterable","start"],1),s=W(n);let i=r===void 0?0n:Fe(r);if(i===null)throw c("TypeError",`'${I(r)}' object cannot be interpreted as an integer`);return new he(()=>{const o=s();return o===E?E:new b([i++,o])},"enumerate")}function mc(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=L(t.strict);else throw c("TypeError",`zip() got an unexpected keyword argument '${i}'`);const r=e.map(W);let s=!1;return new he(()=>{if(s||!r.length)return E;const i=[];for(let o=0;o<r.length;o++){const a=r[o]();if(a===E){if(s=!0,n){if(o>0)throw c("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let l=1;l<r.length;l++)if(r[l]()!==E)throw c("ValueError",`zip() argument ${l+1} is longer than argument${l>1?"s 1-"+l:" 1"}`)}return E}i.push(a)}return new b(i)},"zip")}function hc(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=L(t.strict);else throw c("TypeError",`map() got an unexpected keyword argument '${i}'`);if(e.length<2)throw c("TypeError","map() must have at least two arguments.");const r=e[0],s=e.slice(1).map(W);if(s.length===1){const i=s[0];return new he(()=>{const o=i();return o===E?E:D(r,[o],null)},"map")}return new he(()=>{const i=[];for(let o=0;o<s.length;o++){const a=s[o]();if(a===E){if(n&&o>0)throw c("ValueError",`map() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);return E}i.push(a)}return D(r,i,null)},"map")}function gc(e,t){const n=W(t);return new he(()=>{for(;;){const r=n();if(r===E)return E;if(pe(),L(e===null?r:D(e,[r],null)))return r}},"filter")}function Sl(e){if(ne(e)){const t=F(e.cls,"__reversed__");if(t!==void 0)return C(t,e,[]);if(e instanceof re){const n=F(e.cls,"__getitem__");if(n===void 0||F(e.cls,"__len__")===void 0)throw c("TypeError",`'${I(e)}' object is not reversible`);let r=ct(e);return new he(()=>r>0n?C(n,e,[--r]):E,"reversed")}}if(Array.isArray(e)){let t=e.length;return new he(()=>(t>e.length&&(t=e.length),t>0?e[--t]:E),"list_reverseiterator")}if(typeof e=="string"){const t=Array.from(e);let n=t.length;return new he(()=>n>0?t[--n]:E,"reversed")}if(e instanceof b){const t=e.items;let n=t.length;return new he(()=>n>0?t[--n]:E,"reversed")}if(e instanceof ye){let n=e.length;return new he(()=>n>0n?e.start+e.step*--n:E,"range_iterator")}if(e instanceof O){const t=e.a;let n=t.length;return new he(()=>n>0?BigInt(t[--n]):E,"reversed")}if(e instanceof $||e instanceof Re){const t=e instanceof $?e:e.d,n=e instanceof $?"keys":e.kind,r=[...t.m.values()].reverse();let s=0;return new he(()=>{if(s>=r.length)return E;const i=r[s++];return n==="keys"?i[0]:n==="values"?i[1]:new b([i[0],i[1]])},`dict_reverse${n==="keys"?"key":n==="values"?"value":"item"}iterator`)}throw c("TypeError",`'${I(e)}' object is not reversible`)}const qe=new H;function K(e,t){qe[e]=ie(e,t)}for(const e of["object","type","int","bool","float","complex","str","list","tuple","dict","set","frozenset","bytes","bytearray","range","slice","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview"])qe[e]=p[e];for(const[e]of El)qe[e]=p[e];qe.BaseException=p.BaseException,qe.ExceptionGroup=p.ExceptionGroup,qe.EnvironmentError=p.OSError,qe.IOError=p.OSError,qe.Ellipsis=Nr,qe.NotImplemented=Z,qe.__debug__=!0;function yc(e,t){if(e==null){const n=h.modules.sys;e=n?n.attrs.stdout:Vn}if(e===Vn){pn(t);return}if(e===mr){h.errOut.push(t);return}fe(e,"write",[t],null)}K("print",(e,t)=>{let n=" ",r=`
`,s=null;if(t)for(const o in t){const a=t[o];if(o==="sep"||o==="end"){if(a!==null&&typeof a!="string")throw c("TypeError",`${o} must be None or a string, not ${I(a)}`);o==="sep"?n=a===null?" ":a:r=a===null?`
`:a}else if(o==="file")s=a;else if(o!=="flush")throw c("TypeError",`'${o}' is an invalid keyword argument for print()`)}let i;if(e.length===1)i=typeof e[0]=="string"?e[0]:X(e[0]);else{i="";for(let o=0;o<e.length;o++)i+=(o?n:"")+X(e[o])}return yc(s,i+r),null});function wc(){return h.lineIdx>=h.lines.length?null:h.lines[h.lineIdx++]}K("input",e=>{if(w("input",e,0,1),e.length){const n=X(e[0]);n.length&&(h.usedPrompt=!0,pn(n))}const t=wc();if(t===null)throw c("EOFError","EOF when reading a line");return t}),K("repr",e=>(w("repr",e,1,1),U(e[0]))),K("ascii",e=>(w("ascii",e,1,1),or(e[0]))),K("format",e=>{w("format",e,1,2);const t=e.length>1?e[1]:"";if(typeof t!="string")throw c("TypeError",`format() argument 2 must be str, not ${I(t)}`);return cr(e[0],t)}),K("len",e=>(w("len",e,1,1),ct(e[0]))),K("abs",e=>{w("abs",e,1,1);const t=e[0];if(typeof t=="bigint")return t<0n?-t:t;if(typeof t=="number")return Math.abs(t);if(typeof t=="boolean")return t?1n:0n;if(t instanceof v)return Math.hypot(t.re,t.im);if(ne(t)){const n=F(t.cls,"__abs__");if(n!==void 0)return C(n,t,[])}throw c("TypeError",`bad operand type for abs(): '${I(t)}'`)}),K("hash",e=>(w("hash",e,1,1),Mn(e[0])));const Al=new Map;K("id",e=>{w("id",e,1,1);const t=e[0];if(t!==null&&(typeof t=="object"||typeof t=="function"))return BigInt(an(t))*16n+140000000000000n;const n=typeof t+":"+String(t);let r=Al.get(n);return r===void 0&&(r=Lo++,Al.set(n,r)),BigInt(r)*16n+140000000000000n}),K("callable",e=>{w("callable",e,1,1);const t=e[0];return t instanceof xe||t instanceof me||t instanceof ln||t instanceof He||t instanceof V||ne(t)&&F(t.cls,"__call__")!==void 0});function lo(e,t){if(e instanceof V)return!0;if(e instanceof b)return e.items.every(n=>lo(n,t));if(e instanceof _t)return!0;throw c("TypeError",`${t}() arg 2 must be a type, a tuple of types, or a union`)}K("isinstance",e=>{w("isinstance",e,2,2);const t=e[1];if(t instanceof V){if(t.meta&&t.meta.user){const r=F(t.meta,"__instancecheck__");if(r!==void 0)return L(C(r,t,[e[0]]))}return Ta(e[0],t)||t.virtual!==void 0&&t.virtual(e[0])}return lo(t,"isinstance"),(t instanceof b?t.items:t.args).some(r=>r===null?e[0]===null:D(qe.isinstance,[e[0],r],null))}),K("issubclass",e=>{if(w("issubclass",e,2,2),!(e[0]instanceof V))throw c("TypeError","issubclass() arg 1 must be a class");if(lo(e[1],"issubclass"),e[1]instanceof V&&e[1].meta&&e[1].meta.user){const t=F(e[1].meta,"__subclasscheck__");if(t!==void 0)return L(C(t,e[1],[e[0]]))}return ce(e[0],e[1])}),K("getattr",e=>{w("getattr",e,2,3);const t=e[1];if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${I(t)}'`);if(e.length<3)return We(e[0],t);try{return We(e[0],t)}catch(n){if(n instanceof ue&&Ve(n,p.AttributeError))return e[2];throw n}}),K("setattr",e=>{if(w("setattr",e,3,3),typeof e[1]!="string")throw c("TypeError",`attribute name must be string, not '${I(e[1])}'`);return Ts(e[0],e[1],e[2]),null}),K("hasattr",e=>{if(w("hasattr",e,2,2),typeof e[1]!="string")throw c("TypeError",`attribute name must be string, not '${I(e[1])}'`);return zr(e[0],e[1])}),K("delattr",e=>(w("delattr",e,2,2),La(e[0],be(e[1],"attribute name")),null));const $l={object:"class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook",int:"abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor",float:"abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc",complex:"abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv",str:"add contains getitem getnewargs iter len mod mul rmod rmul",list:"add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem",tuple:"add class_getitem contains getitem getnewargs iter len mul rmul",dict:"class_getitem contains delitem getitem ior iter len or reversed ror setitem",set:"and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor",frozenset:"and class_getitem contains iter len or rand ror rsub rxor sub xor",bytes:"add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul",bytearray:"add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem",range:"bool contains getitem iter len reversed",NoneType:"bool"};function Ol(e){const t=new Set;if(e instanceof Be)Object.keys(e.attrs).forEach(n=>t.add(n));else if(e instanceof V){for(const n of e.mro)Object.keys(n.d).forEach(r=>t.add(r));["__name__","__qualname__","__module__","__doc__","__mro__","__bases__","__dict__","__class__"].forEach(n=>t.add(n))}else{e!==null&&typeof e=="object"&&e.d&&Object.keys(e.d).forEach(r=>t.add(r));for(const r of Se(e).mro)if(Object.keys(r.d).forEach(s=>t.add(s)),!r.user&&$l[r.name]!==void 0)for(const s of $l[r.name].split(" "))t.add("__"+s+"__");const n=qs(e);n&&Object.keys(n).forEach(r=>t.add(r)),t.add("__class__")}return[...t].sort()}K("dir",e=>{if(w("dir",e,0,1),e.length){const t=e[0];if(ne(t)){const n=F(t.cls,"__dir__");if(n!==void 0)return P(C(n,t,[])).sort()}return Ol(t)}return Object.keys(h.frame&&h.frame.vars!==h.globals?h.frame.vars:h.globals).sort()});function jn(e){const t=new $;for(const n in e)e[n]!==void 0&&se(t,n,e[n]);return t.ns=e,t}K("globals",e=>(w("globals",e,0,0),jn(h.globals))),K("locals",e=>(w("locals",e,0,0),jn(h.frame?h.frame.vars:h.globals))),K("vars",e=>{if(w("vars",e,0,1),!e.length)return jn(h.frame?h.frame.vars:h.globals);const t=e[0];if(t instanceof Be)return jn(t.attrs);if(t instanceof V)return jn(t.d);if(t!==null&&typeof t=="object"&&t.d)return va(t);throw c("TypeError","vars() argument must have __dict__ attribute")});function Ml(e,t,n,r){let s=null,i;if(n)for(const u in n)if(u==="key")s=n.key;else if(u==="default")i=n.default;else throw c("TypeError",`${e}() got an unexpected keyword argument '${u}'`);let o;if(t.length===1)o=$t(t[0]);else if(t.length>1){if(i!==void 0)throw c("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);o=t}else throw c("TypeError",`${e} expected at least 1 argument, got 0`);if(!o.length){if(i!==void 0)return i;throw c("ValueError",`${e}() iterable argument is empty`)}let a=o[0],l=s!==null?D(s,[a],null):a;const f=typeof l=="bigint"||typeof l=="number";for(let u=1;u<o.length;u++){const _=o[u],d=s!==null?D(s,[_],null):_;(f&&(typeof d=="bigint"||typeof d=="number")?r===">"?d>l:d<l:nr(r,d,l))&&(a=_,l=d)}return a}K("max",(e,t)=>Ml("max",e,t,">")),K("min",(e,t)=>Ml("min",e,t,"<")),K("sorted",(e,t)=>{if(e.length!==1)throw c("TypeError",`sorted expected 1 argument, got ${e.length}`);const n=P(e[0]),[r,s]=rl("sort",[],t||B);return Ds(n,r,s),n}),K("sum",(e,t)=>{const[n,r]=z("sum",e,t||B,["iterable","start"],1);let s=r===void 0?0n:r;if(typeof s=="string")throw c("TypeError","sum() can't sum strings [use ''.join(seq) instead]");if(s instanceof O)throw c("TypeError",`sum() can't sum ${s.mut?"bytearray":"bytes"} [use b''.join(seq) instead]`);const i=W(n);let o=null,a=0;for(let l=i();l!==E;l=i()){if(pe(),typeof s=="bigint"&&typeof l=="bigint"){s+=l;continue}if(o!==null){if(typeof l=="number"||(typeof l=="bigint"||typeof l=="boolean")&&Number.isFinite(Number(R(l)))){const f=typeof l=="number"?l:Number(R(l)),u=o+f;a+=Math.abs(o)>=Math.abs(f)?o-u+f:f-u+o,o=u;continue}s=a&&Number.isFinite(a)?o+a:o,o=null,a=0}s=ze("+",s,l),typeof s=="number"&&(o=s,a=0)}return o!==null&&(s=a&&Number.isFinite(a)?o+a:o),s});function Fl(e){return Math.abs(e%1)===.5?2*Math.round(e/2):Math.round(e)}function bc(e,t){if(!Number.isFinite(e)||e===0||t>320)return e;if(t<-320)return 0*e;let r=ur(Math.abs(e),t).toString();t>0?(r=r.padStart(t+1,"0"),r=r.slice(0,-t)+"."+r.slice(-t)):t<0&&(r+="0".repeat(-t));const s=parseFloat(r);if(!Number.isFinite(s))throw c("OverflowError","rounded value too large to represent");return e<0?-s:s}K("round",(e,t)=>{const[n,r]=z("round",e,t||B,["number","ndigits"],1);if(ne(n)){const i=F(n.cls,"__round__");if(i!==void 0)return C(i,n,r===void 0?[]:[r])}if(!Ke(n))throw c("TypeError",`type ${I(n)} doesn't define __round__ method`);if(r==null){if(oe(n))return R(n);if(!Number.isFinite(n))throw c(Number.isNaN(n)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(n)?"NaN":"infinity"} to integer`);return BigInt(Fl(n))}const s=G(r);if(oe(n)){const i=R(n);if(s>=0)return i;const o=10n**BigInt(-s),a=ss(i,o),l=2n*(i-a*o);return(l>o||l===o&&a%2n!==0n?a+1n:a)*o}return bc(n,s)});function xc(e,t){let[n,r]=[is(e,t),t],[s,i]=[1n,0n];for(;r!==0n;){const o=n/r;[n,r]=[r,n-o*r],[s,i]=[i,s-o*i]}if(n!==1n&&n!==-1n)throw c("ValueError","base is not invertible for the given modulus");return is(n===1n?s:-s,t)}function Ec(e,t,n){if(n===0n)throw c("ValueError","pow() 3rd argument cannot be 0");const r=n<0n,s=r?-n:n;t<0n&&(e=xc(e,s),t=-t);let i=1n%s;for(e=is(e,s);t>0n;)t&1n&&(i=i*e%s),e=e*e%s,t>>=1n;return r&&i!==0n?i-s:i}K("pow",(e,t)=>{const[n,r,s]=z("pow",e,t||B,["base","exp","mod"],2);if(s!=null){if(ne(n)){const i=F(n.cls,"__pow__");if(i!==void 0)return C(i,n,[r,s])}if(!oe(n)||!oe(r)||!oe(s))throw c("TypeError","pow() 3rd argument not allowed unless all arguments are integers");return Ec(R(n),R(r),R(s))}return ze("**",n,r)}),K("divmod",e=>{w("divmod",e,2,2);const[t,n]=e;if(ne(t)||ne(n)){const r=ne(t)?F(t.cls,"__divmod__"):void 0;if(r!==void 0){const i=C(r,t,[n]);if(i!==Z)return i}const s=ne(n)?F(n.cls,"__rdivmod__"):void 0;if(s!==void 0){const i=C(s,n,[t]);if(i!==Z)return i}}if(!Ke(t)||!Ke(n))throw c("TypeError",`unsupported operand type(s) for divmod(): '${I(t)}' and '${I(n)}'`);return new b([ze("//",t,n),ze("%",t,n)])}),K("chr",e=>{w("chr",e,1,1);const t=Fe(e[0]);if(t===null)throw c("TypeError",`'${I(e[0])}' object cannot be interpreted as an integer`);if(t<0n||t>0x10ffffn)throw c("ValueError","chr() arg not in range(0x110000)");return String.fromCodePoint(Number(t))}),K("ord",e=>{w("ord",e,1,1);const t=e[0];if(typeof t=="string"){const n=Ee(t);if(n!==1)throw c("TypeError",`ord() expected a character, but string of length ${n} found`);return BigInt(t.codePointAt(0))}if(t instanceof O){if(t.a.length!==1)throw c("TypeError",`ord() expected a character, but string of length ${t.a.length} found`);return BigInt(t.a[0])}throw c("TypeError",`ord() expected string of length 1, but ${I(t)} found`)}),K("any",e=>{w("any",e,1,1);const t=W(e[0]);for(let n=t();n!==E;n=t())if(pe(),L(n))return!0;return!1}),K("all",e=>{w("all",e,1,1);const t=W(e[0]);for(let n=t();n!==E;n=t())if(pe(),!L(n))return!1;return!0}),K("iter",e=>{if(w("iter",e,1,2),e.length===2){const t=e[0],n=e[1];let r=!1;return new he(()=>{if(r)return E;const s=D(t,[],null);return Me(s,n)?(r=!0,E):s},"callable_iterator")}return Ra(e[0])}),K("next",e=>(w("next",e,1,2),Pa(e[0],e.length>1?e[1]:void 0))),K("aiter",e=>(w("aiter",e,1,1),fe(e[0],"__aiter__",[],null))),K("anext",e=>(w("anext",e,1,2),fe(e[0],"__anext__",[],null)));for(const[e,t,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])K(e,r=>{w(e,r,1,1);const s=Fe(r[0]);if(s===null)throw c("TypeError",`'${I(r[0])}' object cannot be interpreted as an integer`);return(s<0n?"-":"")+n+qt(s).toString(t)});function Ls(e){const t=e.length?e[0]:null,n=c("SystemExit",t===null?"":X(t));throw n.args=e.length?[t]:[],n}K("exit",e=>Ls(e)),K("quit",e=>Ls(e)),K("breakpoint",()=>null),K("help",e=>(pn(e.length?`Help on ${I(e[0])}: ${e[0]instanceof xe&&e[0].doc?e[0].doc:"no help here, try the real Python!"}
`:`Type help(object) for help about object.
`),null)),K("copyright",()=>(pn(`Copyright (c) 2001 Python Software Foundation.
`),null)),K("credits",()=>(pn(`Thanks to the Python community!
`),null)),K("license",()=>(pn(`See https://www.python.org/psf/license/
`),null)),K("__import__",(e,t)=>{w("__import__",e,1,5);const n=be(e[0],"__import__() argument 1"),r=Ut(n,h.line),s=e.length>3?e[3]:t&&t.fromlist;return s&&L(s)?r:Ut(n.split(".")[0],h.line)}),K("__build_class__",()=>{throw c("TypeError","__build_class__ is not available")});class Cl{constructor(t,n,r){this.body=t,this.src=n,this.mode=r}typ(){return p.code||oi("code")}}function fo(e,t){if(e instanceof Cl)return e;if(e instanceof O&&(e=Ur(e.a)),typeof e!="string")throw c("TypeError",`${t}() arg 1 must be a string, bytes or code object`);const n=t==="eval"?e.replace(Nn,""):e,r=Dr(t==="eval"?n+`
`:n),s=new bs(r);let i;return t==="eval"?i=[{k:"Return",value:oa(n,h.line),line:h.line}]:i=s.parseProgram(),new Cl(Mi(i,!0),e,t)}function vl(e,t,n){const r=h.globals,s=h.frame,i=h.line;let o=h.globals,a=h.frame?h.frame.vars:h.globals,l=null,f=null;if(t!=null){if(!(t instanceof $))throw c("TypeError",`globals must be a dict, not ${I(t)}`);if(l=t,o=t.ns||new H,!t.ns)for(const[_,d]of t.m.values())typeof _=="string"&&(o[_]=d);a=o}if(n!=null&&(f=n,a=n instanceof $&&n.ns?n.ns:new H,!(n instanceof $&&n.ns)))for(const[_,d]of n.m.values())typeof _=="string"&&(a[_]=d);const u=Ot(a,h.frame&&!l?h.frame.parent:null,!1,h.frame&&!l?h.frame.f:null);h.globals=o;try{return je(e.body,u)===Pe?u.ret:null}finally{if(h.globals=r,h.frame=s,h.line=i,l&&!l.ns)for(const _ in o)se(l,_,o[_]);if(f&&!(f instanceof $&&f.ns))for(const _ in a)ut(f,_,a[_])}}K("eval",(e,t)=>{const[n,r,s]=z("eval",e,t||B,["source","globals","locals"],1);return vl(fo(n,"eval"),r,s)}),K("exec",(e,t)=>{const[n,r,s]=z("exec",e,t||B,["source","globals","locals"],1);return vl(fo(n,"exec"),r,s),null}),K("compile",(e,t)=>{const[n,,r]=z("compile",e,t||B,["source","filename","mode","flags","dont_inherit","optimize"],3);if(r!=="exec"&&r!=="eval"&&r!=="single")throw c("ValueError","compile() mode must be 'exec', 'eval' or 'single'");return fo(n,r==="eval"?"eval":"exec")});let Vn=null,mr=null,In=null;K("open",(e,t)=>{const[n,r,,s]=z("open",e,t||B,["file","mode","buffering","encoding","errors","newline","closefd","opener"],1),i=r===void 0?"r":be(r,"open() argument mode");if(oe(n)||n==="/dev/stdin"){if(R(n==="/dev/stdin"?0n:n)===0n)return i.includes("b")?In.attrs.buffer:In;if(R(n)===1n)return Vn;if(R(n)===2n)return mr;throw c("OSError","[Errno 9] Bad file descriptor")}const o=typeof n=="string"?n:X(n);return Tc(o,i,s)});function Ye(e,t,n,r){const s=new V(e,r||[p.object]);s.mro=Ct(s),s.module=t,s.user=!0,s.layout=Sa(s.bases);for(const i in n){const o=n[i];s.d[i]=typeof o=="function"?J(i,o):o}return s}const Dt=(e,t)=>Object.assign(new re(e),t),Ie=(e,t,n)=>new yt(ie(e,r=>t(r[0])),n?ie(e,r=>(n(r[0],r[1]),null)):null,null,null);function kc(){const e=h.lines;let t="";for(let n=h.lineIdx;n<e.length;n++)t+=(n===h.lineIdx&&h.col?e[n].slice(h.col):e[n])+`
`;return t}function Dl(e){if(e==null||e<0){const n=kc();return h.lineIdx=h.lines.length,h.col=0,n}let t="";for(;t.length<e&&h.lineIdx<h.lines.length;){const n=h.lines[h.lineIdx].slice(h.col)+`
`,r=n.slice(0,e-t.length);t+=r,r.length===n.length?(h.lineIdx++,h.col=0):h.col+=r.length}return t}function Tn(){if(h.lineIdx>=h.lines.length)return"";const e=h.lines[h.lineIdx].slice(h.col)+`
`;return h.lineIdx++,h.col=0,e}const Bs=e=>new O(vs(e,"utf-8","replace"),!1),uo=e=>e==null?-1:G(e),Rs=Ye("TextIOWrapper","_io",{read:e=>e[0].kind==="in"?Dl(uo(e[1])):zs(),readline:e=>e[0].kind==="in"?Tn():zs(),readlines:e=>{e[0].kind!=="in"&&zs();const t=[];for(let n=Tn();n;n=Tn())t.push(n);return t},write:e=>{if(e[0].kind==="in")throw c("io.UnsupportedOperation","not writable");if(typeof e[1]!="string")throw c("TypeError",`write() argument must be str, not ${I(e[1])}`);return e[0].kind==="err"?h.errOut.push(e[1]):pn(e[1]),BigInt(Ee(e[1]))},writelines:e=>{for(const t of P(e[1]))fe(e[0],"write",[t],null);return null},flush:()=>null,close:()=>null,fileno:e=>e[0].kind==="in"?0n:e[0].kind==="out"?1n:2n,isatty:()=>!1,readable:e=>e[0].kind==="in",writable:e=>e[0].kind!=="in",__iter__:e=>e[0],__next__:e=>{e[0].kind!=="in"&&zs();const t=Tn();if(!t)throw ar(null);return t},__enter__:e=>e[0],__exit__:()=>!1,__repr__:e=>`<_io.TextIOWrapper name='<${e[0].kind==="in"?"stdin":e[0].kind==="out"?"stdout":"stderr"}>' mode='${e[0].kind==="in"?"r":"w"}' encoding='utf-8'>`,name:Ie("name",e=>`<${e.kind==="in"?"stdin":e.kind==="out"?"stdout":"stderr"}>`),encoding:Ie("encoding",()=>"utf-8"),closed:Ie("closed",()=>!1)});function zs(){throw c("io.UnsupportedOperation","not readable")}const co=Ye("BufferedReader","_io",{read:e=>{const t=Dl(uo(e[1]));return Bs(t)},readline:e=>Bs(Tn()),readlines:()=>{const e=[];for(let t=Tn();t;t=Tn())e.push(Bs(t));return e},write:e=>{const t=vt(e[1]),n=Ur(t,"utf-8","replace");return e[0].kind==="err"?h.errOut.push(n):pn(n),BigInt(t.length)},flush:()=>null,__iter__:e=>e[0],__next__:()=>{const e=Tn();if(!e)throw ar(null);return Bs(e)}});In=Dt(Rs,{kind:"in"}),Vn=Dt(Rs,{kind:"out"}),mr=Dt(Rs,{kind:"err"}),In.attrs={buffer:Dt(co,{kind:"in"})},In.d.buffer=In.attrs.buffer,Vn.d.buffer=Dt(co,{kind:"out"}),mr.d.buffer=Dt(co,{kind:"err"});function Ps(e,t,n){const r=s=>s.buf;return Ye(e,t,{__init__:(s,i)=>{const[o]=z(e,s.slice(1),i||B,[n?"initial_bytes":"initial_value","newline"]),a=s[0];return a.buf=o==null?"":n?ke(vt(o)):be(o,"initial_value"),a.pos=0,a.closed=!1,a.name=null,a.mode="r+",null},read:s=>{const i=s[0],o=uo(s[1]);_o(i);const a=o<0?i.buf.slice(i.pos):i.buf.slice(i.pos,i.pos+o);return i.pos+=a.length,n?Et(a,!1):a},readline:s=>{const i=s[0];_o(i);const o=i.buf.indexOf(`
`,i.pos),a=o<0?i.buf.length:o+1,l=i.buf.slice(i.pos,a);return i.pos=a,n?Et(l,!1):l},readlines:s=>{const i=s[0],o=[];for(;;){const a=fe(i,"readline",[],null);if(n?!a.a.length:!a)break;o.push(a)}return o},write:s=>{const i=s[0];if(_o(i),i.mode==="r")throw c("io.UnsupportedOperation","not writable");const o=n?ke(vt(s[1])):s[1];if(!n&&typeof o!="string")throw c("TypeError",`string argument expected, got '${I(s[1])}'`);return i.mode==="a"&&(i.pos=i.buf.length),i.buf=i.buf.slice(0,i.pos)+o+i.buf.slice(i.pos+o.length),i.pos+=o.length,i.file&&h.files.set(i.file,i.buf),BigInt(o.length)},writelines:s=>{for(const i of P(s[1]))fe(s[0],"write",[i],null);return null},getvalue:s=>n?Et(r(s[0]),!1):r(s[0]),seek:s=>(s[0].pos=Math.max(0,G(s[1])+(s.length>2&&R(s[2])===2n?s[0].buf.length:s.length>2&&R(s[2])===1n?s[0].pos:0)),BigInt(s[0].pos)),tell:s=>BigInt(s[0].pos),truncate:s=>{const i=s[0],o=s.length>1&&s[1]!==null?G(s[1]):i.pos;return i.buf=i.buf.slice(0,o),i.file&&h.files.set(i.file,i.buf),BigInt(o)},close:s=>(s[0].closed=!0,null),flush:()=>null,readable:()=>!0,writable:()=>!0,__iter__:s=>s[0],__next__:s=>{const i=fe(s[0],"readline",[],null);if(n?!i.a.length:!i)throw ar(null);return i},__enter__:s=>s[0],__exit__:s=>(s[0].closed=!0,!1),closed:Ie("closed",s=>s.closed),name:Ie("name",s=>s.name),mode:Ie("mode",s=>s.mode)})}function _o(e){if(e.closed)throw c("ValueError","I/O operation on closed file.")}const Nc=Ps("TextIOWrapper","_io",!1),Ic=Ps("BufferedReader","_io",!0);function Tc(e,t,n){const r=/^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(t.replace(/(.)(?=.*\1)/g,""));if(!r)throw c("ValueError",`invalid mode: '${t}'`);const s=r[1],i=!!r[3];if(h.files.has(e)){if(s==="x")throw c("FileExistsError",`[Errno 17] File exists: ${Xe(e)}`)}else if(s==="r"){const a=c("FileNotFoundError",`[Errno 2] No such file or directory: ${Xe(e)}`);throw a.args=[2n,"No such file or directory"],a}(s==="w"||s==="x")&&h.files.set(e,""),s==="a"&&!h.files.has(e)&&h.files.set(e,"");const o=new re(i?Ic:Nc);return o.buf=h.files.get(e),o.pos=s==="a"?o.buf.length:0,o.closed=!1,o.name=e,o.mode=s==="r"&&!r[2]&&!r[5]?"r":s,o.file=e,o}function Sc(){const e=new H,t=(n,r)=>ie(n,r);return Object.assign(e,{stdin:In,stdout:Vn,stderr:mr,__stdin__:In,__stdout__:Vn,__stderr__:mr,argv:[""],maxsize:9223372036854775807n,maxunicode:1114111n,byteorder:"little",platform:"linux",version:"3.14.0 (main) [PyMini]",hexversion:0x30e00f0n,executable:"/usr/bin/python3",path:[""],prefix:"/usr",implementation:new Be("implementation",Object.assign(new H,{name:"cpython",version:new b([3n,14n,0n,"final",0n])})),version_info:new b([3n,14n,0n,"final",0n]),float_info:new Be("float_info",Object.assign(new H,{max:Number.MAX_VALUE,min:22250738585072014e-324,epsilon:Number.EPSILON,dig:15n,mant_dig:53n,max_exp:1024n,min_exp:-1021n,max_10_exp:308n,min_10_exp:-307n,radix:2n,rounds:1n})),int_info:new Be("int_info",Object.assign(new H,{bits_per_digit:30n,sizeof_digit:4n,default_max_str_digits:4300n,str_digits_check_threshold:640n})),modules:jn(h.modules),builtin_module_names:new b(Object.keys(Kr).sort()),exit:t("exit",n=>Ls(n)),setrecursionlimit:t("setrecursionlimit",n=>{const r=Fe(n[0]);if(r===null)throw c("TypeError","'"+I(n[0])+"' object cannot be interpreted as an integer");if(r<1n)throw c("ValueError","recursion limit must be greater or equal than 1");return h.recLimit=r>1000000n?1e6:Number(r),null}),getrecursionlimit:t("getrecursionlimit",()=>BigInt(h.recLimit)),set_int_max_str_digits:t("set_int_max_str_digits",(n,r)=>{const s=G(n.length?n[0]:r.maxdigits);if(s!==0&&s<640)throw c("ValueError","maxdigits must be >= 640 or 0 for unlimited");return h.maxDigits=s,null}),get_int_max_str_digits:t("get_int_max_str_digits",()=>BigInt(h.maxDigits)),getsizeof:t("getsizeof",n=>{const r=n[0];return typeof r=="bigint"?BigInt(28+4*Math.max(0,Math.ceil(bt(r)/30)-1)):typeof r=="string"?BigInt(41+Ee(r)):Array.isArray(r)?BigInt(56+8*r.length):64n}),exc_info:t("exc_info",()=>{const n=h.excStack[h.excStack.length-1];if(!n)return new b([null,null,null]);const r=en(n);return new b([r.cls,r,null])}),exception:t("exception",()=>{const n=h.excStack[h.excStack.length-1];return n?en(n):null}),intern:t("intern",n=>n[0]),getdefaultencoding:t("getdefaultencoding",()=>"utf-8"),is_finalizing:t("is_finalizing",()=>!1),flags:new Be("flags",Object.assign(new H,{optimize:0n,debug:0n,utf8_mode:1n}))}),e}const Kr=Object.create(null),Le=Object.create(null),ql=Object.create(null);function ve(e,t){Kr[e]=()=>{const n=new H;return n.__name__=e,t(n),n}}function Ut(e,t){const n=h.modules[e];if(n)return n;let r;const s=e.lastIndexOf(".");if(s>0&&(Ut(e.slice(0,s),t),h.modules[e]))return h.modules[e];if(Kr[e])r=new Be(e,Kr[e]()),h.modules[e]=r;else if(Le[e]!==void 0)r=Ac(e);else{const i=c("ModuleNotFoundError",`No module named '${e}'`,t);throw i.modName=e,i}return s>0&&(Ut(e.slice(0,s),t).attrs[e.slice(s+1)]=r),r}function po(e,t){if(!(e===null||typeof e!="object"||t.has(e))){if(t.add(e),Array.isArray(e)){for(const n of e)po(n,t);return}typeof e.line=="number"&&(e.line=0);for(const n in e)n!=="v"&&n!=="scope"&&po(e[n],t)}}function Ac(e){let t=ql[e];if(!t){const l=new bs(Dr(Le[e])).parseProgram();po(l,new Set),t=Mi(l,!1),ql[e]=t}const n=new H;n.__name__=e;const r=new Be(e,n);h.modules[e]=r;const s=h.globals,i=h.frame,o=h.line;h.globals=n;const a=Ot(n,null,!1,null);h.frame=a;try{je(t,a)}catch(l){throw delete h.modules[e],l}finally{h.globals=s,h.frame=i,h.line=o}return r}function mo(e){try{return Mi(new bs(Dr(String(e))).parseProgram(),!1)}catch(t){throw t instanceof ue?t:t instanceof RangeError?c("SyntaxError","too many nested parentheses",0):c("SyntaxError","this program is too complicated to read",0)}}function Ll(e,t){const n=String(e).replace(/\r\n?/g,`
`).split(`
`);return n.length&&n[n.length-1]===""&&n.pop(),{lines:n,lineIdx:0,col:0,out:[],outLen:0,errOut:[],steps:0,depth:0,line:0,usedPrompt:!1,maxSteps:t.maxSteps||12e6,maxMs:t.maxMs||2e3,t0:dt(),globals:new H,modules:Object.create(null),maxDigits:4300,recLimit:1e3,excStack:[],frame:null,files:new Map}}function Bl(e){const t=e.globals;t.__name__="__main__",t.__doc__=null,t.__builtins__=new Be("builtins",qe),e.modules.sys=new Be("sys",Sc());const n=Ot(t,null,!1,null);return e.frame=n,n}function Rl(e,t){if(e instanceof ts)return{status:"tle",error:null};if(e instanceof ri)return{status:"ole",error:null};const n=zt(e);if(!n)return{status:"re",error:{type:"InternalError",msg:String(e&&e.message||e),line:t.line}};const r=xs(n);if(ce(r,p.SystemExit)){const i=n.exc?n.exc.args.items:n.args||[],o=i.length?i[0]:null;return o===null||o===0n||o===!1?{status:"ok",error:null}:(oe(o)||t.errOut.push(X(o)+`
`),{status:"re",error:{type:"SystemExit",msg:X(o),line:n.line||t.line}})}let s;try{s=eu(n)}catch{s=""}return{status:"re",error:{type:r.name,msg:s,line:n.line||t.line}}}function zl(e,t,n={}){const r=Ll(t,n),s=h;h=r;let i={status:"ok",error:null};try{je(e,Bl(r))}catch(o){i=Rl(o,r)}finally{h=s}return{status:i.status,stdout:r.out.join(""),stderr:r.errOut.join(""),error:i.error,steps:r.steps,ms:dt()-r.t0,usedPrompt:r.usedPrompt,inputLeft:r.lines.length-r.lineIdx}}function $c(e,t,n){let r;try{r=mo(e)}catch(s){return{status:"ce",stdout:"",stderr:"",error:{type:s.pyType||"SyntaxError",msg:s.message,line:s.line||0},steps:0,ms:0}}return zl(r,t,n)}const q=(e,t)=>{if(typeof e=="number")return e;if(typeof e=="bigint"||typeof e=="boolean")return st(e);if(ne(e)){const n=F(e.cls,"__float__");if(n!==void 0)return st(C(n,e,[]));const r=F(e.cls,"__index__");if(r!==void 0)return st(C(r,e,[]))}throw c("TypeError",`must be real number, not ${I(e)}`)},nn=e=>{const t=Fe(e);if(t===null)throw c("TypeError",`'${I(e)}' object cannot be interpreted as an integer`);return t};function Pl(e){if(e<0n)throw c("ValueError","isqrt() argument must be nonnegative");if(e<2n)return e;if(e<4503599627370496n){let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return n}let t=1n<<BigInt(Math.ceil(bt(e)/2));for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function js(e,t){if(t-e<16n){let r=1n;for(let s=e;s<=t;s++)r*=s;return r}const n=e+t>>1n;return js(e,n)*js(n+1n,t)}function Oc(e){const t=bt(e);if(t<1e3)return Math.log(Number(e));const n=BigInt(t-60);return Math.log(Number(e>>n))+Number(n)*Math.LN2}function Vs(e,t){if(oe(e)){const r=R(e);if(r<=0n)throw c("ValueError","expected a positive input");return Oc(r)}const n=q(e);if(n<=0||Number.isNaN(n)){if(Number.isNaN(n))return NaN;throw c("ValueError",`expected a positive input, got ${Ht(n)}`)}return Math.log(n)}function Mc(e){const t=[];let n=0,r=0;for(const o of e){let a=q(o);if(!Number.isFinite(a)){Number.isNaN(a)?n=NaN:r&&r!==a?n=NaN:r=a;continue}let l=0;for(let f of t){if(Math.abs(a)<Math.abs(f)){const d=a;a=f,f=d}const u=a+f,_=f-(u-a);_&&(t[l++]=_),a=u}t.length=l,t.push(a)}if(Number.isNaN(n))throw c("ValueError","-inf + inf in fsum");if(r)return r;let s=t.length,i=0;if(s>0){i=t[--s];let o=0;for(;s>0;){const a=i,l=t[--s];i=a+l;const f=i-a;if(o=l-f,o)break}if(s>0&&(o<0&&t[s-1]<0||o>0&&t[s-1]>0)){const a=o*2,l=i+a,f=l-i;a===f&&(i=l)}}return i}function ho(e){if(Number.isInteger(e)){if(e<=0)throw c("ValueError","expected a noninteger or positive integer, got "+Ht(e));if(e<=23){let o=1;for(let a=2;a<e;a++)o*=a;return o}}if(e<.5)return Math.PI/(Math.sin(Math.PI*e)*ho(1-e));const t=7,n=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];e-=1;let r=n[0];const s=e+t+.5;for(let o=1;o<t+2;o++)r+=n[o]/(e+o);const i=Math.sqrt(2*Math.PI)*Math.pow(s,e+.5)*Math.exp(-s)*r;if(!Number.isFinite(i))throw c("OverflowError","math range error");return i}function jl(e){if(Number.isNaN(e))return e;const t=Math.abs(e);if(t<2.5){let r=t,s=t,i=0;const o=t*t;for(;Math.abs(s)>1e-17*Math.abs(r);)i++,s*=-o/i,r+=s/(2*i+1);const a=2/Math.sqrt(Math.PI)*r;return e<0?-a:a}const n=1-go(t);return e<0?-n:n}function go(e){let t=0;for(let n=60;n>=1;n--)t=n/2/(e+t);return Math.exp(-e*e)/Math.sqrt(Math.PI)/(e+t)}const Fc=e=>Number.isNaN(e)?e:e>=2.5?go(e):e<=-2.5?2-go(-e):1-jl(e);ve("math",e=>{const t=(o,a)=>{e[o]=ie(o,a)},n=()=>c("ValueError","math domain error"),r=()=>c("OverflowError","math range error"),s=(o,a)=>{if(Number.isNaN(o)&&!Number.isNaN(a))throw n();if(!Number.isFinite(o)&&Number.isFinite(a))throw r();return o},i=(o,a)=>t(o,l=>{w(o,l,1,1);const f=q(l[0]);return s(a(f),f)});Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN}),t("sqrt",o=>{w("sqrt",o,1,1);const a=q(o[0]);if(a<0)throw c("ValueError",`expected a nonnegative input, got ${Ht(a)}`);return Math.sqrt(a)}),t("isqrt",o=>(w("isqrt",o,1,1),Pl(nn(o[0]))));for(const[o,a,l]of[["floor",Math.floor,"__floor__"],["ceil",Math.ceil,"__ceil__"],["trunc",Math.trunc,"__trunc__"]])t(o,f=>{w(o,f,1,1);const u=f[0];if(oe(u))return R(u);if(ne(u)){const d=F(u.cls,l);if(d!==void 0)return C(d,u,[])}const _=q(u);if(Number.isNaN(_))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(_))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(a(_))});t("fabs",o=>(w("fabs",o,1,1),Math.abs(q(o[0])))),t("gcd",o=>{let a=0n;for(const l of o){let f=qt(nn(l)),u=a;for(;u;)[f,u]=[u,f%u];a=f}return a}),t("lcm",o=>{let a=1n;for(const l of o){const f=qt(nn(l));if(a===0n||f===0n){a=0n;continue}let u=a,_=f;for(;_;)[u,_]=[_,u%_];a=a/u*f}return a}),t("pow",o=>{w("pow",o,2,2);const a=q(o[0]),l=q(o[1]);if(a===0&&l<0&&Number.isFinite(l)||a<0&&Number.isFinite(a)&&!Number.isInteger(l)&&Number.isFinite(l))throw n();if(a===1||l===0)return 1;const f=Math.pow(a,l);if(!Number.isFinite(f)&&Number.isFinite(a)&&Number.isFinite(l))throw r();return f}),i("exp",Math.exp),i("exp2",o=>Math.pow(2,o)),i("expm1",Math.expm1),t("log",o=>{w("log",o,1,2);const a=Vs(o[0],"log");if(o.length<2)return a;const l=Vs(o[1],"log");if(l===0)throw c("ZeroDivisionError","float division by zero");return a/l}),t("log2",o=>{if(w("log2",o,1,1),oe(o[0])&&R(o[0])>0n){const a=R(o[0]);if((a&a-1n)===0n)return bt(a)-1}return Vs(o[0],"log2")/Math.LN2}),t("log10",o=>(w("log10",o,1,1),typeof o[0]=="number"&&o[0]>0?Math.log10(o[0]):oe(o[0])&&R(o[0])>0n&&bt(R(o[0]))<1e3?Math.log10(Number(R(o[0]))):Vs(o[0],"log10")/Math.LN10)),t("log1p",o=>{w("log1p",o,1,1);const a=q(o[0]);if(a<=-1)throw n();return Math.log1p(a)});for(const o of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","cbrt"])i(o,Math[o]);t("atan2",o=>(w("atan2",o,2,2),Math.atan2(q(o[0]),q(o[1])))),t("hypot",o=>Math.hypot(...o.map(a=>q(a)))),t("dist",o=>{w("dist",o,2,2);const a=P(o[0]),l=P(o[1]);if(a.length!==l.length)throw c("ValueError","both points must have the same number of dimensions");return Math.hypot(...a.map((f,u)=>q(f)-q(l[u])))}),t("degrees",o=>q(o[0])*(180/Math.PI)),t("radians",o=>q(o[0])*(Math.PI/180)),t("factorial",o=>{if(w("factorial",o,1,1),typeof o[0]=="number")throw c("TypeError","'float' object cannot be interpreted as an integer");const a=nn(o[0]);if(a<0n)throw c("ValueError","factorial() not defined for negative values");if(a>300000n)throw c("MemoryError","that factorial is too gigantic");return a<2n?1n:js(2n,a)}),t("comb",o=>{w("comb",o,2,2);const a=nn(o[0]);let l=nn(o[1]);if(a<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>a-l&&(l=a-l),l>200000n)throw c("MemoryError","that number is too gigantic");let f=1n;for(let u=0n;u<l;u++)f=f*(a-u)/(u+1n);return f}),t("perm",o=>{w("perm",o,1,2);const a=nn(o[0]),l=o.length>1&&o[1]!==null?nn(o[1]):a;if(a<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>300000n)throw c("MemoryError","that number is too gigantic");return l===0n?1n:js(a-l+1n,a)}),t("prod",(o,a)=>{const[l,f]=z("prod",o,a||B,["iterable","start"],1);let u=f===void 0?1n:f;const _=W(l);for(let d=_();d!==E;d=_())pe(),u=ze("*",u,d);return u}),t("fsum",o=>(w("fsum",o,1,1),Mc(P(o[0])))),t("sumprod",o=>{w("sumprod",o,2,2);const a=P(o[0]),l=P(o[1]);if(a.length!==l.length)throw c("ValueError","Inputs are not the same length");let f=0n;for(let u=0;u<a.length;u++)f=ze("+",f,ze("*",a[u],l[u]));return f}),t("isclose",(o,a)=>{const[l,f,u,_]=z("isclose",o,a||B,["a","b","rel_tol","abs_tol"],2),d=q(l),m=q(f),g=u===void 0?1e-9:q(u),y=_===void 0?0:q(_);if(g<0||y<0)throw c("ValueError","tolerances must be non-negative");if(d===m)return!0;if(!Number.isFinite(d)||!Number.isFinite(m))return!1;const N=Math.abs(m-d);return N<=Math.abs(g*m)||N<=Math.abs(g*d)||N<=y}),t("isfinite",o=>Number.isFinite(q(o[0]))),t("isinf",o=>{const a=q(o[0]);return a===1/0||a===-1/0}),t("isnan",o=>Number.isNaN(q(o[0]))),t("copysign",o=>{const a=Math.abs(q(o[0])),l=q(o[1]);return l<0||Object.is(l,-0)||Number.isNaN(l)&&!1?-a:a}),t("fmod",o=>{const a=q(o[0]),l=q(o[1]);if(l===0||!Number.isFinite(a)){if(Number.isNaN(a)||Number.isNaN(l))return NaN;throw n()}return a%l}),t("remainder",o=>{const a=q(o[0]),l=q(o[1]);if(Number.isNaN(a)||Number.isNaN(l))return NaN;if(!Number.isFinite(a)||l===0)throw n();if(!Number.isFinite(l))return a;const f=a/l,u=Fl(f);let _=a-u*l;return Math.abs(_)*2===Math.abs(l)&&(_=a-2*Math.round(f/2)*l),_===0?a<0?-0:0:_}),t("modf",o=>{const a=q(o[0]);if(!Number.isFinite(a))return new b([Number.isNaN(a)?a:a>0?0:-0,a]);const l=Math.trunc(a);return new b([a-l===0&&a<0?-0:a-l,l])}),t("frexp",o=>{const a=q(o[0]);if(a===0||!Number.isFinite(a))return new b([a,0n]);let l=Math.max(-1073,Math.floor(Math.log2(Math.abs(a)))+1),f=a*Math.pow(2,-l);for(;Math.abs(f)<.5;)f*=2,l--;for(;Math.abs(f)>=1;)f/=2,l++;return new b([f,BigInt(l)])}),t("ldexp",o=>{const a=q(o[0]),l=Number(nn(o[1]));if(a===0||!Number.isFinite(a))return a;let f=a,u=l;for(;u>1e3;)f*=Math.pow(2,1e3),u-=1e3;for(;u<-1e3;)f*=Math.pow(2,-1e3),u+=1e3;if(f*=Math.pow(2,u),!Number.isFinite(f))throw r();return f}),t("nextafter",o=>{const a=q(o[0]),l=q(o[1]);if(Number.isNaN(a)||Number.isNaN(l))return NaN;if(a===l)return l;if(a===0)return l>0?5e-324:-5e-324;Je.setFloat64(0,a);let f=Je.getBigUint64(0);return f+=l>a==a>0?1n:-1n,Je.setBigUint64(0,f),Je.getFloat64(0)}),t("ulp",o=>{const a=Math.abs(q(o[0]));return Number.isFinite(a)?a===Number.MAX_VALUE?Math.pow(2,971):(Je.setFloat64(0,a),Je.setBigUint64(0,Je.getBigUint64(0)+1n),Je.getFloat64(0)-a):a}),t("fma",o=>q(o[0])*q(o[1])+q(o[2])),t("gamma",o=>ho(q(o[0]))),t("lgamma",o=>{const a=q(o[0]);if(a<=0&&Number.isInteger(a))throw n();return Math.log(Math.abs(ho(a)))}),t("erf",o=>jl(q(o[0]))),t("erfc",o=>Fc(q(o[0])))}),ve("cmath",e=>{const t=s=>s instanceof v?s:new v(q(s),0),n=(s,i)=>{e[s]=ie(s,i)};Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,infj:new v(0,1/0),nanj:new v(0,NaN)});const r=s=>{if(s.re===0&&s.im===0)return new v(0,s.im);const i=Math.hypot(s.re,s.im),o=Math.sqrt((i+Math.abs(s.re))/2);return s.re>=0?new v(o,s.im/(2*o)):new v(Math.abs(s.im)/(2*o),s.im>=0?o:-o)};n("sqrt",s=>r(t(s[0]))),n("phase",s=>{const i=t(s[0]);return Math.atan2(i.im,i.re)}),n("polar",s=>{const i=t(s[0]);return new b([Math.hypot(i.re,i.im),Math.atan2(i.im,i.re)])}),n("rect",s=>{const i=q(s[0]),o=q(s[1]);return new v(i*Math.cos(o),i*Math.sin(o))}),n("exp",s=>{const i=t(s[0]),o=Math.exp(i.re);return new v(o*Math.cos(i.im),o*Math.sin(i.im))}),n("log",s=>{const i=t(s[0]);let o=new v(Math.log(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re));if(s.length>1){const a=t(s[1]);o=mi(o,new v(Math.log(Math.hypot(a.re,a.im)),Math.atan2(a.im,a.re)))}return o}),n("log10",s=>{const i=t(s[0]);return new v(Math.log10(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re)/Math.LN10)}),n("sin",s=>{const i=t(s[0]);return new v(Math.sin(i.re)*Math.cosh(i.im),Math.cos(i.re)*Math.sinh(i.im))}),n("cos",s=>{const i=t(s[0]);return new v(Math.cos(i.re)*Math.cosh(i.im),-Math.sin(i.re)*Math.sinh(i.im))}),n("isclose",(s,i)=>{const o=t(s[0]),a=t(s[1]),l=i&&i.rel_tol!==void 0?q(i.rel_tol):1e-9,f=i&&i.abs_tol!==void 0?q(i.abs_tol):0,u=Math.hypot(o.re-a.re,o.im-a.im);return u<=l*Math.hypot(o.re,o.im)||u<=l*Math.hypot(a.re,a.im)||u<=f}),n("isfinite",s=>{const i=t(s[0]);return Number.isFinite(i.re)&&Number.isFinite(i.im)}),n("isnan",s=>{const i=t(s[0]);return Number.isNaN(i.re)||Number.isNaN(i.im)}),n("isinf",s=>{const i=t(s[0]);return Math.abs(i.re)===1/0||Math.abs(i.im)===1/0})}),ve("time",e=>{const t=(s,i)=>{e[s]=ie(s,i)},n=Date.now()/1e3-dt()/1e3;t("time",()=>n+dt()/1e3),t("time_ns",()=>BigInt(Math.round((n+dt()/1e3)*1e9))),t("perf_counter",()=>dt()/1e3),t("perf_counter_ns",()=>BigInt(Math.round(dt()*1e6))),t("monotonic",()=>dt()/1e3),t("monotonic_ns",()=>BigInt(Math.round(dt()*1e6))),t("process_time",()=>(dt()-h.t0)/1e3),t("process_time_ns",()=>BigInt(Math.round((dt()-h.t0)*1e6))),t("sleep",s=>{if(q(s[0])<0)throw c("ValueError","sleep length must be non-negative");return null});const r=s=>new b([BigInt(s.getFullYear()),BigInt(s.getMonth()+1),BigInt(s.getDate()),BigInt(s.getHours()),BigInt(s.getMinutes()),BigInt(s.getSeconds()),BigInt((s.getDay()+6)%7),BigInt(Math.floor((s-new Date(s.getFullYear(),0,1))/864e5)+1),-1n]);t("localtime",s=>r(s.length&&s[0]!==null?new Date(q(s[0])*1e3):new Date)),t("gmtime",s=>{const i=s.length&&s[0]!==null?new Date(q(s[0])*1e3):new Date;return r(new Date(i.getTime()+i.getTimezoneOffset()*6e4))}),t("ctime",s=>new Date(s.length&&s[0]!==null?q(s[0])*1e3:Date.now()).toString().slice(0,24)),t("strftime",s=>{const i=be(s[0],"strftime() argument 1"),o=s.length>1?P(s[1]).map(_=>Number(_)):null,a=o?new Date(o[0],o[1]-1,o[2],o[3],o[4],o[5]):new Date,l=(_,d=2)=>String(_).padStart(d,"0"),f=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],u=["January","February","March","April","May","June","July","August","September","October","November","December"];return i.replace(/%([a-zA-Z%])/g,(_,d)=>({Y:a.getFullYear(),m:l(a.getMonth()+1),d:l(a.getDate()),H:l(a.getHours()),M:l(a.getMinutes()),S:l(a.getSeconds()),y:l(a.getFullYear()%100),A:f[a.getDay()],a:f[a.getDay()].slice(0,3),B:u[a.getMonth()],b:u[a.getMonth()].slice(0,3),j:l(Math.floor((a-new Date(a.getFullYear(),0,1))/864e5)+1,3),p:a.getHours()<12?"AM":"PM",I:l((a.getHours()+11)%12+1),"%":"%"})[d]??_)})});const S=(e,t,n)=>{e[t]=ie(t,n)},Un=(e,t)=>typeof e=="bigint"&&typeof t=="bigint"||typeof e=="number"&&typeof t=="number"?e<t:nr("<",e,t),Yr=e=>e??null,Nt=(e,t,n)=>{const r={};if(t)for(const s in t){if(!n.includes(s))throw c("TypeError",`${e}() got an unexpected keyword argument '${s}'`);r[s]=t[s]}return r},Hr=(e,t)=>{if(!Array.isArray(e))throw c("TypeError",`${t}() argument 1 must be list, not ${I(e)}`);return e};function Cc(e){let t=1n<<BigInt(Math.ceil(bt(e)/3)+1);for(;;){const n=(2n*t+e/(t*t))/3n;if(n>=t)return t;t=n}}let yo=null,Vl=null;function vc(e){const t=(1n<<64n)-1n;if(!yo){const l=[];for(let f=2;l.length<80;f++)l.every(u=>f%u)&&l.push(f);yo=l.map(f=>Cc(BigInt(f)<<192n)&t),Vl=l.slice(0,8).map(f=>Pl(BigInt(f)<<128n)&t)}const n=(l,f)=>(l>>BigInt(f)|l<<BigInt(64-f))&t,r=e.slice(),s=BigInt(e.length)*8n;for(r.push(128);r.length%128!==112;)r.push(0);for(let l=15;l>=0;l--)r.push(Number(s>>BigInt(l*8)&0xffn));const i=Vl.slice(),o=new Array(80);for(let l=0;l<r.length;l+=128){for(let x=0;x<16;x++){let T=0n;for(let M=0;M<8;M++)T=T<<8n|BigInt(r[l+x*8+M]);o[x]=T}for(let x=16;x<80;x++){const T=n(o[x-15],1)^n(o[x-15],8)^o[x-15]>>7n,M=n(o[x-2],19)^n(o[x-2],61)^o[x-2]>>6n;o[x]=o[x-16]+T+o[x-7]+M&t}let[f,u,_,d,m,g,y,N]=i;for(let x=0;x<80;x++){const T=N+(n(m,14)^n(m,18)^n(m,41))+(m&g^~m&t&y)+yo[x]+o[x]&t,M=(n(f,28)^n(f,34)^n(f,39))+(f&u^f&_^u&_)&t;N=y,y=g,g=m,m=d+T&t,d=_,_=u,u=f,f=T+M&t}[f,u,_,d,m,g,y,N].forEach((x,T)=>{i[T]=i[T]+x&t})}const a=[];for(const l of i)for(let f=7;f>=0;f--)a.push(Number(l>>BigInt(f*8)&0xffn));return a}function Dc(e,t){e[0]=19650218;for(let s=1;s<624;s++)e[s]=Math.imul(1812433253,e[s-1]^e[s-1]>>>30)+s>>>0;let n=1,r=0;for(let s=Math.max(624,t.length);s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1664525))+t[r]+r>>>0,n++,r++,n>=624&&(e[0]=e[623],n=1),r>=t.length&&(r=0);for(let s=623;s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(e[0]=e[623],n=1);e[0]=2147483648}function Us(e){const t=e.mt;if(e.i>=624){let r=0,s;for(;r<227;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r+397]^s>>>1^(s&1?2567483615:0);for(;r<623;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r-227]^s>>>1^(s&1?2567483615:0);s=t[623]&2147483648|t[0]&2147483647,t[623]=t[396]^s>>>1^(s&1?2567483615:0),e.i=0}let n=t[e.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}const It=e=>((Us(e)>>>5)*67108864+(Us(e)>>>6))/9007199254740992;function Ws(e,t){if(t<0)throw c("ValueError","number of bits must be non-negative");if(t===0)return 0n;if(t<=32)return BigInt(Us(e)>>>32-t);let n=0n,r=0n;for(let s=t;s>0;s-=32,r+=32n){let i=Us(e);s<32&&(i>>>=32-s),n|=BigInt(i)<<r}return n}function rn(e,t){const n=bt(t);let r=Ws(e,n);for(;r>=t;)r=Ws(e,n);return r}function wo(e,t){let n;if(t==null)n=BigInt(Math.floor(Math.random()*4503599627370496))*4096n+BigInt(Date.now()%4096);else if(oe(t))n=qt(R(t));else if(typeof t=="number"||t instanceof v)n=BigInt.asUintN(64,Mn(t));else if(typeof t=="string"||t instanceof O){const s=typeof t=="string"?vs(t,"utf-8","surrogatepass"):t.a.slice();n=0n;for(const i of s.concat(vc(s)))n=n<<8n|BigInt(i)}else throw c("TypeError",`The only supported seed types are:
None, int, float, str, bytes, and bytearray.`);const r=[];do r.push(Number(n&0xffffffffn)),n>>=32n;while(n>0n);Dc(e.mt,r),e.i=624,e.gauss=null}const Ul=()=>({mt:new Uint32Array(624),i:625,gauss:null});function Wl(e,t){const[n,r,s]=t,i=(_,d)=>{const m=Fe(_);if(m===null)throw c("TypeError",`'${I(_)}' object cannot be interpreted as an integer`);return m},o=i(n);if(r==null){if(s!==void 0&&s!==1n)throw c("TypeError","Missing a non-None stop argument");if(o>0n)return rn(e,o);throw c("ValueError","empty range for randrange()")}const a=i(r),l=a-o,f=s===void 0?1n:i(s);if(f===1n){if(l>0n)return o+rn(e,l);throw c("ValueError",`empty range in randrange(${U(n)}, ${U(r)})`)}let u;if(f>0n)u=ss(l+f-1n,f);else if(f<0n)u=ss(l+f+1n,f);else throw c("ValueError","zero step for randrange()");if(u<=0n)throw c("ValueError",`empty range in randrange(${U(n)}, ${U(r)}, ${U(s)})`);return o+f*rn(e,u)}function Gl(e,t,n,r){for(;n<r;){const s=n+r>>1;Un(t,e[s])?r=s:n=s+1}return n}const Zr=Ye("Random","random",{__init__:e=>(e[0].st=Ul(),wo(e[0].st,e.length>1?e[1]:null),null),seed:(e,t)=>{const[n]=z("seed",e.slice(1),t||B,["a","version"]);return wo(e[0].st,n===void 0?null:n),null},random:e=>It(e[0].st),getrandbits:e=>(w("getrandbits",e,2,2),Ws(e[0].st,G(e[1]))),randbytes:e=>{const t=G(e[1]);let n=Ws(e[0].st,t*8);const r=[];for(let s=0;s<t;s++)r.push(Number(n&255n)),n>>=8n;return new O(r,!1)},randrange:(e,t)=>Wl(e[0].st,z("randrange",e.slice(1),t||B,["start","stop","step"],1)),randint:e=>{w("randint",e,3,3);const t=Fe(e[2]);if(t===null)throw c("TypeError",`'${I(e[2])}' object cannot be interpreted as an integer`);return Wl(e[0].st,[e[1],t+1n])},choice:e=>{w("choice",e,2,2);const t=e[1];if((t instanceof j||t instanceof $)&&!t.m.size)throw c("IndexError","Cannot choose from an empty sequence");const n=ct(t);if(n===0n)throw c("IndexError","Cannot choose from an empty sequence");return _e(t,rn(e[0].st,n))},shuffle:e=>{w("shuffle",e,2,2);const t=e[1],n=e[0].st;if(Array.isArray(t)&&!t.cls){for(let r=t.length-1;r>0;r--){const s=Number(rn(n,BigInt(r+1))),i=t[r];t[r]=t[s],t[s]=i}return null}for(let r=Number(ct(t))-1;r>0;r--){const s=rn(n,BigInt(r+1)),i=BigInt(r),o=_e(t,i);ut(t,i,_e(t,s)),ut(t,s,o)}return null},sample:(e,t)=>{const n=e[0].st,[r,s]=z("sample",e.slice(1),B,["population","k"],2),{counts:i}=Nt("sample",t,["counts"]);if(r instanceof j||r instanceof $||!(Array.isArray(r)||r instanceof b||typeof r=="string"||r instanceof ye||r instanceof O||ne(r)))throw c("TypeError","Population must be a sequence.  For dicts or sets, use sorted(d).");const o=Number(ct(r)),a=G(s);if(i!=null){const u=[];let _=0n;for(const g of P(i))_=ze("+",_,g),u.push(_);if(u.length!==o)throw c("ValueError","The number of counts does not match the population");const d=u.length?u.pop():0n;if(!oe(d))throw c("TypeError","Counts must be integers");if(d<0n)throw c("ValueError","Counts must be non-negative");return fe(e[0],"sample",[new ye(0n,R(d),1n),BigInt(a)],null).map(g=>_e(r,BigInt(Gl(u,g,0,u.length))))}if(!(a>=0&&a<=o))throw c("ValueError","Sample larger than population or is negative");const l=new Array(a);let f=21;if(a>5&&(f+=4**Math.ceil(Math.log(a*3)/Math.log(4))),o<=f){const u=P(r);for(let _=0;_<a;_++){const d=Number(rn(n,BigInt(o-_)));l[_]=u[d],u[d]=u[o-_-1]}}else{const u=new Set;for(let _=0;_<a;_++){let d=Number(rn(n,BigInt(o)));for(;u.has(d);)d=Number(rn(n,BigInt(o)));u.add(d),l[_]=_e(r,BigInt(d))}}return l},choices:(e,t)=>{const n=e[0].st,[r,s]=z("choices",e.slice(1),B,["population","weights"],1),i=Nt("choices",t,["weights","cum_weights","k"]),o=s!==void 0?s:i.weights,a=i.k===void 0?1:G(i.k);let l=i.cum_weights===void 0?null:i.cum_weights;const f=Number(ct(r));if(l===null){if(o==null){const m=[];for(let g=0;g<a;g++)m.push(_e(r,BigInt(Math.floor(It(n)*f))));return m}l=[];let d=null;for(const m of P(o))d=d===null?m:ze("+",d,m),l.push(d)}else if(o!=null)throw c("TypeError","Cannot specify both weights and cumulative weights");if(l=P(l),l.length!==f)throw c("ValueError","The number of weights does not match the population");const u=q(l[l.length-1])+0;if(u<=0)throw c("ValueError","Total of weights must be greater than zero");if(!Number.isFinite(u))throw c("ValueError","Total of weights must be finite");const _=[];for(let d=0;d<a;d++)_.push(_e(r,BigInt(Gl(l,It(n)*u,0,f-1))));return _},uniform:e=>{const t=q(e[1]),n=q(e[2]);return t+(n-t)*It(e[0].st)},triangular:(e,t)=>{const[n,r,s]=z("triangular",e.slice(1),t||B,["low","high","mode"]);let i=n===void 0?0:q(n),o=r===void 0?1:q(r),a=It(e[0].st),l;if(o===i)return i;if(l=s==null?.5:(q(s)-i)/(o-i),a>l){a=1-a,l=1-l;const f=i;i=o,o=f}return i+(o-i)*Math.sqrt(a*l)},gauss:(e,t)=>{const[n,r]=z("gauss",e.slice(1),t||B,["mu","sigma"]),s=e[0].st;let i=s.gauss;if(s.gauss=null,i===null){const o=It(s)*2*Math.PI,a=Math.sqrt(-2*Math.log(1-It(s)));i=Math.cos(o)*a,s.gauss=Math.sin(o)*a}return(n===void 0?0:q(n))+i*(r===void 0?1:q(r))},normalvariate:(e,t)=>{const[n,r]=z("normalvariate",e.slice(1),t||B,["mu","sigma"]),s=e[0].st,i=4*Math.exp(-.5)/Math.sqrt(2);let o;for(;;){const a=It(s),l=1-It(s);if(o=i*(a-.5)/l,o*o/4<=-Math.log(l))break}return(n===void 0?0:q(n))+o*(r===void 0?1:q(r))},lognormvariate:e=>Math.exp(fe(e[0],"normalvariate",[e[1],e[2]],null)),expovariate:e=>-Math.log(1-It(e[0].st))/(e.length>1?q(e[1]):1),paretovariate:e=>1/Math.pow(1-It(e[0].st),1/q(e[1])),weibullvariate:e=>q(e[1])*Math.pow(-Math.log(1-It(e[0].st)),1/q(e[2])),getstate:e=>new b([3n,new b([...e[0].st.mt].map(BigInt).concat([BigInt(e[0].st.i)])),e[0].st.gauss]),setstate:e=>{const t=P(e[1]),n=P(t[1]),r=e[0].st;for(let s=0;s<624;s++)r.mt[s]=Number(R(n[s]));return r.i=Number(R(n[624])),r.gauss=t[2],null}});ve("random",e=>{const t=new re(Zr);t.st=Ul(),wo(t.st,null),e.Random=Zr;for(const n of Object.keys(Zr.d))n.startsWith("_")||(e[n]=new He(t,Zr.d[n]));e.SystemRandom=Zr});function Kl(e,t,n,r){const s=e[n];for(;n>t;){const i=n-1>>1,o=e[i];if(r(s,o)){e[n]=o,n=i;continue}break}e[n]=s}function Gs(e,t,n){const r=e.length,s=t,i=e[t];let o=2*t+1;for(;o<r;){const a=o+1;a<r&&!n(e[o],e[a])&&(o=a),e[t]=e[o],t=o,o=2*t+1}e[t]=i,Kl(e,s,t,n)}const qc=(e,t)=>Un(t,e);ve("heapq",e=>{for(const[n,r]of[["",Un],["_max",qc]])S(e,"heappush"+n,s=>{w("heappush"+n,s,2,2);const i=Hr(s[0],"heappush"+n);return i.push(s[1]),Kl(i,0,i.length-1,r),null}),S(e,"heappop"+n,s=>{w("heappop"+n,s,1,1);const i=Hr(s[0],"heappop"+n);if(!i.length)throw c("IndexError","index out of range");const o=i.pop();if(!i.length)return o;const a=i[0];return i[0]=o,Gs(i,0,r),a}),S(e,"heapreplace"+n,s=>{w("heapreplace"+n,s,2,2);const i=Hr(s[0],"heapreplace"+n);if(!i.length)throw c("IndexError","index out of range");const o=i[0];return i[0]=s[1],Gs(i,0,r),o}),S(e,"heappushpop"+n,s=>{w("heappushpop"+n,s,2,2);const i=Hr(s[0],"heappushpop"+n);if(i.length&&r(i[0],s[1])){const o=i[0];return i[0]=s[1],Gs(i,0,r),o}return s[1]}),S(e,"heapify"+n,s=>{w("heapify"+n,s,1,1);const i=Hr(s[0],"heapify"+n);for(let o=(i.length>>1)-1;o>=0;o--)pe(),Gs(i,o,r);return null});for(const n of["heappop_max","heapreplace_max","heapify_max","heappush_max","heappushpop_max"])e["_"+n]=e[n];const t=(n,r)=>(s,i)=>{w(n,s,2,2);const{key:o}=Nt(n,i,["key"]),a=G(s[0]),l=P(s[1]);return a<=0?[]:(Ds(l,Yr(o),r),l.slice(0,a))};S(e,"nsmallest",t("nsmallest",!1)),S(e,"nlargest",t("nlargest",!0)),S(e,"merge",(n,r)=>{const s=Nt("merge",r,["key","reverse"]),i=Yr(s.key),o=s.reverse!==void 0&&L(s.reverse),a=n.map(W),l=a.map(()=>E),f=[];let u=!1;const _=d=>{l[d]=a[d](),l[d]!==E&&(f[d]=i===null?l[d]:D(i,[l[d]],null))};return new he(()=>{if(!u){u=!0;for(let g=0;g<a.length;g++)_(g)}let d=-1;for(let g=0;g<a.length;g++)l[g]!==E&&(d<0||(o?Un(f[d],f[g]):Un(f[g],f[d])))&&(d=g);if(d<0)return E;const m=l[d];return _(d),m},"generator")})}),ve("bisect",e=>{const t=(r,s,i)=>{const[o,a,l,f]=z(r,s,B,["a","x","lo","hi"],2),u=Nt(r,i,["lo","hi","key"]),_=G(l!==void 0?l:u.lo!==void 0?u.lo:0n),d=f!==void 0?f:u.hi;if(_<0)throw c("ValueError","lo must be non-negative");return[o,a,_,d==null?Number(ct(o)):G(d),Yr(u.key)]},n=(r,s,i,o,a,l)=>{const f=Array.isArray(r)&&!r.cls;for(;i<o;){const u=Math.floor((i+o)/2);let _=f?r[u]:_e(r,BigInt(u));a!==null&&(_=D(a,[_],null)),(l?Un(s,_):Un(_,s))?l?o=u:i=u+1:l?i=u+1:o=u}return i};for(const[r,s]of[["bisect_left",!1],["bisect_right",!0],["bisect",!0]])S(e,r,(i,o)=>{const[a,l,f,u,_]=t(r,i,o);return BigInt(n(a,l,f,u,_,s))});for(const[r,s]of[["insort_left",!1],["insort_right",!0],["insort",!0]])S(e,r,(i,o)=>{const[a,l,f,u,_]=t(r,i,o),d=n(a,_===null?l:D(_,[l],null),f,u,_,s);return Array.isArray(a)&&!a.cls?a.splice(d,0,l):fe(a,"insert",[BigInt(d),l],null),null})}),ve("itertools",e=>{const t=(s,i,o)=>{const a=new he(i,"itertools."+s);return o&&(a.rep=o),a};S(e,"count",(s,i)=>{const[o,a]=z("count",s,i||B,["start","step"]);let l=o===void 0?0n:o;const f=a===void 0?1n:a;if(!Ke(l)&&!(l instanceof v)&&!ne(l))throw c("TypeError","a number is required");const u=t("count",()=>{const _=l;return l=typeof l=="bigint"&&typeof f=="bigint"?l+f:ze("+",l,f),_});return u.rep=()=>`count(${U(l)}${a===void 0||f===1n?"":", "+U(f)})`,u}),S(e,"cycle",s=>{w("cycle",s,1,1);const i=W(s[0]),o=[];let a=-1;return t("cycle",()=>{if(a<0){const f=i();if(f!==E)return o.push(f),f;if(!o.length)return E;a=0}if(!o.length)return E;const l=o[a];return a=(a+1)%o.length,l})}),S(e,"repeat",(s,i)=>{const[o,a]=z("repeat",s,i||B,["object","times"],1);let l=a===void 0?-1:Math.max(0,G(a));const f=t("repeat",()=>l===0?E:(l>0&&l--,o));return f.rep=()=>`repeat(${U(o)}${a===void 0?"":", "+l})`,f}),S(e,"accumulate",(s,i)=>{const[o,a]=z("accumulate",s,B,["iterable","func"],1),l=Nt("accumulate",i,["initial","func"]),f=Yr(a!==void 0?a:l.func),u=W(o);let _=l.initial===void 0?null:l.initial,d=!0;return t("accumulate",()=>{if(d)return d=!1,_===null&&(_=u()),_;if(_===E)return E;const m=u();return m===E?E:(_=f===null?ze("+",_,m):D(f,[_,m],null),_)})}),S(e,"batched",(s,i)=>{const[o,a]=z("batched",s,B,["iterable","n"],2),{strict:l}=Nt("batched",i,["strict"]),f=G(a),u=W(o);if(f<1)throw c("ValueError","n must be at least one");return t("batched",()=>{const _=[];for(;_.length<f;){const d=u();if(d===E)break;_.push(d)}if(!_.length)return E;if(l!==void 0&&L(l)&&_.length!==f)throw c("ValueError","batched(): incomplete batch");return new b(_)})});const n=s=>{const i=W(s);let o=null;return t("chain",()=>{for(;;){if(o===null){const l=i();if(l===E)return E;o=W(l)}const a=o();if(a!==E)return a;o=null}})};S(e,"chain",s=>n(s)),e.chain.d=new H,e.chain.d.from_iterable=ie("from_iterable",s=>(w("from_iterable",s,1,1),n(s[0]))),S(e,"compress",s=>{w("compress",s,2,2);const i=W(s[0]),o=W(s[1]);return t("compress",()=>{for(;;){const a=i(),l=o();if(a===E||l===E)return E;if(L(l))return a}})}),S(e,"dropwhile",s=>{w("dropwhile",s,2,2);const i=W(s[1]);let o=!0;return t("dropwhile",()=>{for(;;){const a=i();if(a===E)return E;if(!(o&&L(D(s[0],[a],null))))return o=!1,a}})}),S(e,"takewhile",s=>{w("takewhile",s,2,2);const i=W(s[1]);let o=!1;return t("takewhile",()=>{if(o)return E;const a=i();return a===E?E:L(D(s[0],[a],null))?a:(o=!0,E)})}),S(e,"filterfalse",s=>{w("filterfalse",s,2,2);const i=W(s[1]);return t("filterfalse",()=>{for(;;){const o=i();if(o===E)return E;if(!L(s[0]===null?o:D(s[0],[o],null)))return o}})}),S(e,"groupby",(s,i)=>{const[o,a]=z("groupby",s,i||B,["iterable","key"],1),l=Yr(a),f=W(o),u={};let _=u,d=u,m=u,g=0,y=!1;const N=M=>l===null?M:D(l,[M],null),x=()=>{const M=f();return M===E?(y=!0,!1):(m=M,d=N(M),!0)},T=(M,de)=>M!==u&&de!==u&&Me(M,de);return t("groupby",()=>{if(g++,y)return E;for(;d===u||T(d,_);)if(!x())return E;_=d;const M=g,de=_;let Kt=!0;const gt=t("_grouper",()=>M!==g||y?E:Kt?(Kt=!1,T(d,de)?m:E):!x()||!T(d,de)?E:m);return new b([_,gt])})}),S(e,"islice",s=>{w("islice",s,2,4);const i=(d,m)=>{if(d===null)return null;const g=Fe(d);if(g===null||g<0n||g>9223372036854775807n)throw c("ValueError",m);return Number(g)};let o=0,a,l=1;if(s.length===2)a=i(s[1],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.");else if(o=i(s[1],"Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.")||0,a=i(s[2],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize."),s.length>3&&s[3]!==null){const d=Fe(s[3]);if(d===null||d<1n)throw c("ValueError","Step for islice() must be a positive integer or None.");l=Number(d)}const f=W(s[0]);let u=0,_=o;return t("islice",()=>{if(a!==null&&_>=a){for(;u<a&&f()!==E;)u++;return E}for(;;){const d=f();if(d===E)return _=1/0,E;if(u++===_)return _+=l,d}})}),S(e,"pairwise",s=>{w("pairwise",s,1,1);const i=W(s[0]);let o=E,a=!1;return t("pairwise",()=>{if(a||(a=!0,o=i()),o===E)return E;const l=i();if(l===E)return o=E,E;const f=new b([o,l]);return o=l,f})}),S(e,"starmap",s=>{w("starmap",s,2,2);const i=W(s[1]);return t("starmap",()=>{const o=i();return o===E?E:D(s[0],P(o),null)})}),S(e,"tee",s=>{w("tee",s,1,2);const i=s.length>1?G(s[1]):2;if(i<0)throw c("ValueError","n must be >= 0");const o=W(s[0]),a=[],l=new Array(i).fill(0);let f=0;const u=[];for(let _=0;_<i;_++)u.push(t("_tee",()=>{if(l[_]-f>=a.length){const y=o();if(y===E)return E;a.push(y)}const m=a[l[_]-f];l[_]++;const g=Math.min(...l)-f;return g>64&&(a.splice(0,g),f+=g),m}));return new b(u)}),S(e,"zip_longest",(s,i)=>{const{fillvalue:o}=Nt("zip_longest",i,["fillvalue"]),a=o===void 0?null:o,l=s.map(W),f=l.map(()=>!0);let u=l.length;return t("zip_longest",()=>{if(!u)return E;const _=[];for(let d=0;d<l.length;d++){if(!f[d]){_.push(a);continue}const m=l[d]();if(m===E){if(f[d]=!1,u--,!u)return E;_.push(a)}else _.push(m)}return new b(_)})}),S(e,"product",(s,i)=>{const{repeat:o}=Nt("product",i,["repeat"]),a=o===void 0?1:G(o);if(a<0)throw c("ValueError","repeat argument cannot be negative");const l=s.map(P),f=[];for(let m=0;m<a;m++)f.push(...l);const u=new Array(f.length).fill(0);let _=f.some(m=>!m.length),d=!0;return t("product",()=>{if(_)return E;if(d)d=!1;else{let m=f.length-1;for(;m>=0&&(u[m]++,!(u[m]<f[m].length));m--)u[m]=0;if(m<0)return _=!0,E}return pe(),new b(f.map((m,g)=>m[u[g]]))})}),S(e,"permutations",(s,i)=>{const[o,a]=z("permutations",s,i||B,["iterable","r"],1),l=P(o),f=l.length,u=a==null?f:G(a);if(u<0)throw c("ValueError","r must be non-negative");const _=[...Array(f).keys()],d=[];for(let y=f;y>f-u;y--)d.push(y);let m=!0,g=u>f;return t("permutations",()=>{if(g)return E;if(m)return m=!1,new b(_.slice(0,u).map(y=>l[y]));pe();for(let y=u-1;y>=0;y--)if(d[y]--,d[y]===0){const N=_.splice(y,1)[0];_.push(N),d[y]=f-y}else{const N=d[y],x=_[y];return _[y]=_[f-N],_[f-N]=x,new b(_.slice(0,u).map(T=>l[T]))}return g=!0,E})});const r=(s,i)=>(o,a)=>{const[l,f]=z(s,o,a||B,["iterable","r"],2),u=P(l),_=u.length,d=G(f);if(d<0)throw c("ValueError","r must be non-negative");const m=i?new Array(d).fill(0):[...Array(d).keys()];let g=!0,y=i?!_&&d>0:d>_;return t(s,()=>{if(y)return E;if(g)return g=!1,new b(m.map(x=>u[x]));pe();let N=d-1;if(i){for(;N>=0&&m[N]===_-1;)N--;if(N<0)return y=!0,E;const x=m[N]+1;for(let T=N;T<d;T++)m[T]=x}else{for(;N>=0&&m[N]===N+_-d;)N--;if(N<0)return y=!0,E;m[N]++;for(let x=N+1;x<d;x++)m[x]=m[x-1]+1}return new b(m.map(x=>u[x]))})};S(e,"combinations",r("combinations",!1)),S(e,"combinations_with_replacement",r("combinations_with_replacement",!0))});const Ks=Ye("partial","functools",{__call__:(e,t)=>{const n=e[0],r=new H;for(const s in n.kw)r[s]=n.kw[s];if(t)for(const s in t)r[s]=t[s];return D(n.func,n.args.concat(e.slice(1)),jt(r)?r:null)},__repr__:e=>{const t=e[0],n=[U(t.func),...t.args.map(U)];for(const r in t.kw)n.push(`${r}=${U(t.kw[r])}`);return`functools.partial(${n.join(", ")})`},func:Ie("func",e=>e.func),args:Ie("args",e=>new b(e.args.slice())),keywords:Ie("keywords",e=>xn(e.kw))});function Lc(e,t,n){if(e instanceof re&&e.cls===Ks){t=e.args.concat(t);const r=Object.assign(new H,e.kw);n&&Object.assign(r,n),n=r,e=e.func}return Dt(Ks,{func:e,args:t,kw:n||new H})}const Ys=Ye("KeyWrapper","functools",{});for(const[e,t]of[["<","__lt__"],[">","__gt__"],["<=","__le__"],[">=","__ge__"],["==","__eq__"],["!=","__ne__"]])Ys.d[t]=J(t,n=>{const r=n[0],s=n[1];if(!(s instanceof re&&s.cls===Ys))throw c("TypeError","other argument must be K instance");const i=D(r.cmp,[r.obj,s.obj],null);return Sr(e,i,0n)});Ys.d.__hash__=null;function bo(e,t,n){const r=new $;let s=0n,i=0n;const o=(l,f)=>{const u=l.slice();if(f&&jt(f)){u.push(Bc);for(const _ in f)u.push(_,f[_])}if(n)for(const _ of l)u.push(Se(_));return u.length===1&&(typeof u[0]=="bigint"||typeof u[0]=="string")?u[0]:new b(u)},a=new me(e.name||"wrapper",(l,f)=>{const u=o(l,f),_=lt(r,u);if(_!==void 0)return s++,t!==null&&(rr(r,u),se(r,u,_)),_;i++;const d=e instanceof xe?wn(e,l,f):D(e,l,f);return(t===null||t>0)&&(t!==null&&r.m.size>=t&&!_s(r,u)&&r.m.delete(r.m.keys().next().value),se(r,u,d)),d},!1);return a.d=new H,a.d.__wrapped__=e,a.d.__name__=e instanceof xe?e.name:X(We(e,"__name__")),a.d.cache_info=ie("cache_info",()=>Rc(s,i,t===null?null:BigInt(t),BigInt(r.m.size))),a.d.cache_clear=ie("cache_clear",()=>(r.m.clear(),r.m.hc&&r.m.hc.clear(),s=0n,i=0n,null)),a.d.cache_parameters=ie("cache_parameters",()=>Or([["maxsize",t===null?null:BigInt(t)],["typed",n]])),a.bind=!0,a}const Bc=new Jn("<kwd_mark>","object");let xo=null;const Rc=(e,t,n,r)=>{xo||(xo=Zs("CacheInfo",["hits","misses","maxsize","currsize"],[],"functools"));const s=new b([e,t,n,r]);return s.cls=xo,s};ve("_functools",e=>{S(e,"reduce",t=>{w("reduce",t,2,3);const n=W(t[1]);let r=t.length>2?t[2]:n();if(r===E)throw c("TypeError","reduce() of empty iterable with no initial value");for(let s=n();s!==E;s=n())pe(),r=D(t[0],[r,s],null);return r}),e.partial=Ks,Ks.fast=(t,n)=>{if(!t.length)throw c("TypeError","type 'partial' takes at least one argument");return Lc(t[0],t.slice(1),n)},S(e,"cmp_to_key",t=>{w("cmp_to_key",t,1,1);const n=t[0];return new me("K",r=>Dt(Ys,{cmp:n,obj:r[0]}))}),S(e,"lru_cache",(t,n)=>{let[r,s]=z("lru_cache",t,n||B,["maxsize","typed"]);if(r!=null&&!oe(r)){if(D(qe.callable,[r],null))return bo(r,128,!1);throw c("TypeError","Expected first argument to be an integer, a callable, or None")}const i=r===void 0?128:r===null?null:Math.max(0,G(r));return s=s!==void 0&&L(s),ie("decorating_function",o=>bo(o[0],i,s))}),S(e,"cache",t=>(w("cache",t,1,1),bo(t[0],null,!1)))}),ve("operator",e=>{const t={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and_:"&",or_:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"};for(const s in t){S(e,s,o=>(w(s,o,2,2),ze(t[s],o[0],o[1])));const i="i"+s.replace(/_$/,"");S(e,i,o=>(w(i,o,2,2),gn(t[s],o[0],o[1]))),e[`__${s.replace(/_$/,"")}__`]=e[s]}const n={lt:"<",le:"<=",eq:"==",ne:"!=",gt:">",ge:">="};for(const s in n)S(e,s,i=>(w(s,i,2,2),Sr(n[s],i[0],i[1]))),e[`__${s}__`]=e[s];S(e,"neg",s=>tr("-",s[0])),S(e,"pos",s=>tr("+",s[0])),S(e,"invert",s=>tr("~",s[0])),e.inv=e.invert,S(e,"not_",s=>!L(s[0])),S(e,"truth",s=>L(s[0])),S(e,"abs",s=>D(qe.abs,s,null)),S(e,"index",s=>{const i=Fe(s[0]);if(i===null)throw c("TypeError",`'${I(s[0])}' object cannot be interpreted as an integer`);return i}),S(e,"is_",s=>as(s[0],s[1])),S(e,"is_not",s=>!as(s[0],s[1])),S(e,"is_none",s=>s[0]===null),S(e,"is_not_none",s=>s[0]!==null),S(e,"contains",s=>On(s[0],s[1])),S(e,"countOf",s=>{let i=0n;const o=W(s[0]);for(let a=o();a!==E;a=o())ht(a,s[1])&&i++;return i}),S(e,"indexOf",s=>{let i=0n;const o=W(s[0]);for(let a=o();a!==E;a=o(),i++)if(ht(a,s[1]))return i;throw c("ValueError","sequence.index(x): x not in sequence")}),S(e,"concat",s=>ze("+",s[0],s[1])),S(e,"getitem",s=>_e(s[0],s[1])),S(e,"setitem",s=>(ut(s[0],s[1],s[2]),null)),S(e,"delitem",s=>(Vt(s[0],s[1]),null)),S(e,"length_hint",s=>{try{return ct(s[0])}catch{return s.length>1?s[1]:0n}}),S(e,"call",(s,i)=>D(s[0],s.slice(1),i)),S(e,"itemgetter",s=>{if(!s.length)throw c("TypeError","itemgetter expected 1 argument, got 0");const i=s.slice(),o=new me("itemgetter",a=>i.length===1?_e(a[0],i[0]):new b(i.map(l=>_e(a[0],l))));return o.repr=()=>`operator.itemgetter(${i.map(U).join(", ")})`,o});const r=(s,i)=>{for(const o of i.split("."))s=We(s,o);return s};S(e,"attrgetter",s=>{if(!s.length)throw c("TypeError","attrgetter expected 1 argument, got 0");const i=s.map(o=>be(o,"attribute name"));return new me("attrgetter",o=>i.length===1?r(o[0],i[0]):new b(i.map(a=>r(o[0],a))))}),S(e,"methodcaller",(s,i)=>{const o=be(s[0],"method name"),a=s.slice(1);return new me("methodcaller",l=>fe(l[0],o,a,i))})});const Hs=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],Yl=["_","case","match","type"];function Zs(e,t,n,r,s){const i=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;if(s){const _=new Set;t=t.map((d,m)=>{const g=!i.test(d)||Hs.includes(d)||d.startsWith("_")||_.has(d);return _.add(d),g?"_"+m:d})}for(const _ of[e,...t]){if(!i.test(_))throw c("ValueError",`Type names and field names must be valid identifiers: ${Xe(_)}`);if(Hs.includes(_))throw c("ValueError",`Type names and field names cannot be a keyword: ${Xe(_)}`)}const o=new Set;for(const _ of t){if(_.startsWith("_"))throw c("ValueError",`Field names cannot start with an underscore: ${Xe(_)}`);if(o.has(_))throw c("ValueError",`Encountered duplicate field name: ${Xe(_)}`);o.add(_)}if(n.length>t.length)throw c("TypeError","Got more default values than field names");const a=new V(e,[p.tuple]);a.mro=Ct(a),a.layout="tuple",a.user=!0,a.module=r||"__main__",a.slots=new Set;const l=t.length,f=l-n.length,u=(_,d,m)=>{const g=new Array(l);if(d.length>l)throw c("TypeError",`${e}.__new__() takes ${l+1} positional argument${l?"s":""} but ${d.length+1} were given`);for(let x=0;x<d.length;x++)g[x]=d[x];if(m)for(const x in m){const T=t.indexOf(x);if(T<0)throw c("TypeError",`${e}.__new__() got an unexpected keyword argument '${x}'`);if(T<d.length)throw c("TypeError",`${e}.__new__() got multiple values for argument '${x}'`);g[T]=m[x]}const y=[];for(let x=0;x<l;x++)g[x]===void 0&&(x>=f?g[x]=n[x-f]:y.push(t[x]));if(y.length)throw c("TypeError",`${e}.__new__() missing ${zi(y.length,"required positional argument")}: ${Pi(y)}`);const N=new b(g);return N.cls=_,_!==a&&(N.d=new H),N};return a.d.__new__=new wt(ie("__new__",(_,d)=>u(_[0],_.slice(1),d))),t.forEach((_,d)=>{a.d[_]=new yt(ie(_,m=>m[0].items[d]),null,null,`Alias for field number ${d}`),a.d[_].name=_}),a.d._fields=new b(t.slice()),a.d.__match_args__=new b(t.slice()),a.d._field_defaults=Or(n.map((_,d)=>[t[f+d],_])),a.d.__repr__=J("__repr__",_=>St(_[0],`${_[0].cls.name}(`,")",()=>t.map((d,m)=>`${d}=${U(_[0].items[m])}`).join(", "))),a.d._asdict=J("_asdict",_=>Or(t.map((d,m)=>[d,_[0].items[m]]))),a.d._replace=J("_replace",(_,d)=>{const m=_[0].items.slice();if(d)for(const g in d){const y=t.indexOf(g);if(y<0)throw c("ValueError",`Got unexpected field names: [${Xe(g)}]`);m[y]=d[g]}return D(_[0].cls,m,null)}),a.d._make=new Te(ie("_make",_=>{const d=P(_[1]);if(d.length!==l)throw c("TypeError",`Expected ${l} arguments, got ${d.length}`);return u(_[0],d,null)})),a.d.__getnewargs__=J("__getnewargs__",_=>new b(_[0].items.slice())),a.d.__doc__=`${e}(${t.join(", ")})`,a.doc=a.d.__doc__,a}function zc(e){return typeof e=="string"?e.replace(/,/g," ").split(/\s+/).filter(Boolean):P(e).map(t=>X(t))}const s_=e=>e.n,Wn=(e,t)=>e.buf[e.h+t&e.buf.length-1];function Hl(e){const t=e.buf,n=new Array(t.length*2);for(let r=0;r<e.n;r++)n[r]=t[e.h+r&t.length-1];e.buf=n,e.h=0}function hr(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Hl(e),e.buf[e.h+e.n&e.buf.length-1]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&Zl(e))}function Eo(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Hl(e),e.h=e.h-1&e.buf.length-1,e.buf[e.h]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&ko(e))}function ko(e){if(!e.n)throw c("IndexError","pop from an empty deque");e.n--,e.state++;const t=e.h+e.n&e.buf.length-1,n=e.buf[t];return e.buf[t]=void 0,n}function Zl(e){if(!e.n)throw c("IndexError","pop from an empty deque");const t=e.buf[e.h];return e.buf[e.h]=void 0,e.h=e.h+1&e.buf.length-1,e.n--,e.state++,t}const Ae=e=>{const t=new Array(e.n);for(let n=0;n<e.n;n++)t[n]=Wn(e,n);return t};function gr(e,t){let n=8;for(;n<t.length;)n*=2;e.buf=new Array(n);for(let r=0;r<t.length;r++)e.buf[r]=t[r];e.h=0,e.n=t.length,e.state++}function No(e,t,n){const r=Fe(t);if(r===null)throw c("TypeError",`sequence index must be integer, not '${I(t)}'`);let s=Number(r);if(s<0&&(s+=e.n),s<0||s>=e.n)throw c("IndexError",`deque ${n}index out of range`);return s}const $e=e=>{if(!(e instanceof re&&e.q))throw c("TypeError",`descriptor requires a 'collections.deque' object but received '${I(e)}'`);return e.q},Io=Ye("deque","collections",{__init__:(e,t)=>{const[n,r]=z("deque",e.slice(1),t||B,["iterable","maxlen"]);let s=null;if(r!=null&&(s=G(r),s<0))throw c("ValueError","maxlen must be non-negative");const i={buf:new Array(8),h:0,n:0,maxlen:s,state:0};if(e[0].q=i,n!==void 0){const o=W(n);for(let a=o();a!==E;a=o())pe(),hr(i,a)}return null},append:e=>(w("append",e,2,2),hr($e(e[0]),e[1]),null),appendleft:e=>(w("appendleft",e,2,2),Eo($e(e[0]),e[1]),null),pop:e=>(w("pop",e,1,1),ko($e(e[0]))),popleft:e=>(w("popleft",e,1,1),Zl($e(e[0]))),extend:e=>{const t=$e(e[0]),n=e[1]===e[0]?Ae(t):P(e[1]);for(const r of n)hr(t,r);return null},extendleft:e=>{const t=$e(e[0]),n=e[1]===e[0]?Ae(t):P(e[1]);for(const r of n)Eo(t,r);return null},clear:e=>(gr($e(e[0]),[]),null),copy:e=>{const t=$e(e[0]);return D(e[0].cls,[Ae(t),t.maxlen===null?null:BigInt(t.maxlen)],null)},__copy__:e=>fe(e[0],"copy",[],null),count:e=>{const t=$e(e[0]);let n=0n;for(let r=0;r<t.n;r++)ht(Wn(t,r),e[1])&&n++;return n},index:e=>{const t=$e(e[0]),[n,r]=Vr(t.n,e.slice(1),1);for(let s=n;s<Math.min(r,t.n);s++)if(ht(Wn(t,s),e[1]))return BigInt(s);throw c("ValueError","deque.index(x): x not in deque")},insert:e=>{const t=$e(e[0]);if(t.maxlen!==null&&t.n>=t.maxlen)throw c("IndexError","deque already at its maximum size");const n=Ae(t);let r=G(e[1]);return r<0?(r+=n.length,r<0&&(r=0)):r>n.length&&(r=n.length),n.splice(r,0,e[2]),gr(t,n),null},remove:e=>{const t=$e(e[0]),n=Ae(t);for(let r=0;r<n.length;r++)if(ht(n[r],e[1]))return n.splice(r,1),gr(t,n),null;throw c("ValueError","deque.remove(x): x not in deque")},reverse:e=>{const t=$e(e[0]);return gr(t,Ae(t).reverse()),null},rotate:e=>{const t=$e(e[0]);let n=e.length>1?G(e[1]):1;if(t.n<=1)return null;n%=t.n,n<0&&(n+=t.n);for(let r=0;r<n;r++)Eo(t,ko(t));return null},maxlen:Ie("maxlen",e=>e.q.maxlen===null?null:BigInt(e.q.maxlen)),__len__:e=>BigInt($e(e[0]).n),__bool__:e=>$e(e[0]).n>0,__getitem__:e=>{const t=$e(e[0]);if(e[1]instanceof we)throw c("TypeError","sequence index must be integer, not 'slice'");return Wn(t,No(t,e[1],""))},__setitem__:e=>{const t=$e(e[0]);return t.buf[t.h+No(t,e[1],"assignment ")&t.buf.length-1]=e[2],null},__delitem__:e=>{const t=$e(e[0]),n=Ae(t);return n.splice(No(t,e[1],"assignment "),1),gr(t,n),null},__contains__:e=>{const t=$e(e[0]);for(let n=0;n<t.n;n++)if(ht(Wn(t,n),e[1]))return!0;return!1},__iter__:e=>{const t=$e(e[0]),n=t.state;let r=0;return new he(()=>{if(t.state!==n)throw c("RuntimeError","deque mutated during iteration");return r<t.n?Wn(t,r++):E},"_collections._deque_iterator")},__reversed__:e=>{const t=$e(e[0]);let n=t.n;return new he(()=>n>0?Wn(t,--n):E,"_collections._deque_reverse_iterator")},__repr__:e=>{const t=$e(e[0]);return St(e[0],`${e[0].cls.name}([`,t.maxlen===null?"])":`], maxlen=${t.maxlen})`,()=>Ae(t).map(U).join(", "))},__eq__:e=>e[1]instanceof re&&e[1].q?fn(Ae(e[0].q),Ae(e[1].q)):Z,__ne__:e=>e[1]instanceof re&&e[1].q?!fn(Ae(e[0].q),Ae(e[1].q)):Z,__lt__:e=>e[1]instanceof re&&e[1].q?$n("<",Ae(e[0].q),Ae(e[1].q)):Z,__le__:e=>e[1]instanceof re&&e[1].q?$n("<=",Ae(e[0].q),Ae(e[1].q)):Z,__gt__:e=>e[1]instanceof re&&e[1].q?$n(">",Ae(e[0].q),Ae(e[1].q)):Z,__ge__:e=>e[1]instanceof re&&e[1].q?$n(">=",Ae(e[0].q),Ae(e[1].q)):Z,__add__:e=>{if(!(e[1]instanceof re&&e[1].q))throw c("TypeError",`can only concatenate deque (not "${I(e[1])}") to deque`);const t=fe(e[0],"copy",[],null);for(const n of Ae(e[1].q))hr(t.q,n);return t},__iadd__:e=>(fe(e[0],"extend",[e[1]],null),e[0]),__mul__:e=>{const t=Ae(e[0].q),n=fe(e[0],"copy",[],null);gr(n.q,[]);const r=G(e[1]);for(let s=0;s<r;s++)for(const i of t)hr(n.q,i);return n},__class_getitem__:new Te(ie("__class_getitem__",e=>new Ze(e[0],[e[1]])))});Io.d.__hash__=null,Io.seqMatch=!0;const Pc=Ye("defaultdict","collections",{__init__:(e,t)=>{const n=e[0],r=e.length>1?e[1]:null;if(r!==null&&!L(D(qe.callable,[r],null)))throw c("TypeError","first argument must be callable or None");return n.factory=r,_r(n,e.slice(2),t||B,"defaultdict"),null},__missing__:e=>{const t=e[0];if(t.factory===null||t.factory===void 0)throw mt(e[1]);const n=D(t.factory,[],null);return se(t,e[1],n),n},__repr__:e=>St(e[0],`${e[0].cls.name}(`,")",()=>`${e[0].factory===null||e[0].factory===void 0?"None":U(e[0].factory)}, ${rs(Fn(e[0]))}`),copy:e=>{const t=D(e[0].cls,[e[0].factory===void 0?null:e[0].factory],null);for(const n of e[0].m.values())se(t,n[0],n[1]);return t},__copy__:e=>fe(e[0],"copy",[],null),__or__:e=>{if(!(e[1]instanceof $))return Z;const t=fe(e[0],"copy",[],null);return ft(t,e[1]),t},default_factory:Ie("default_factory",e=>e.factory===void 0?null:e.factory,(e,t)=>{e.factory=t})},[p.dict]),To=Ye("OrderedDict","collections",{move_to_end:(e,t)=>{const[n,r]=z("move_to_end",e.slice(1),t||B,["key","last"],1),s=e[0],i=lt(s,n);if(i===void 0)throw mt(n);if(rr(s,n),r===void 0||L(r))se(s,n,i);else{const o=[...s.m.values()];s.m.clear(),s.m.hc&&s.m.hc.clear(),se(s,n,i);for(const a of o)se(s,a[0],a[1])}return null},popitem:(e,t)=>{const[n]=z("popitem",e.slice(1),t||B,["last"]),r=e[0];if(!r.m.size)throw mt("dictionary is empty");const s=[...r.m.keys()],i=n===void 0||L(n)?s[s.length-1]:s[0],o=r.m.get(i);return r.m.delete(i),new b([o[0],o[1]])},__repr__:e=>e[0].m.size?St(e[0],`${e[0].cls.name}(`,")",()=>rs(Fn(e[0]))):`${e[0].cls.name}()`,__eq__:e=>{const t=e[0],n=e[1];if(!(n instanceof $))return Z;if(!Wr(t,n))return!1;if(n.cls&&ce(n.cls,To)){const r=[...t.m.values()],s=[...n.m.values()];for(let i=0;i<r.length;i++)if(!Me(r[i][0],s[i][0]))return!1}return!0},__ne__:e=>{const t=fe(e[0],"__eq__",[e[1]],null);return t===Z?t:!t},copy:e=>{const t=D(e[0].cls,[],null);for(const n of e[0].m.values())se(t,n[0],n[1]);return t},__copy__:e=>fe(e[0],"copy",[],null),__reversed__:e=>no.__reversed__(e[0]),__or__:e=>{if(!(e[1]instanceof $))return Z;const t=fe(e[0],"copy",[],null);return ft(t,e[1]),t}},[p.dict]);To.d.__hash__=null,ve("_collections",e=>{e.deque=Io,e.defaultdict=Pc,e.OrderedDict=To,S(e,"namedtuple",(t,n)=>{const[r,s]=z("namedtuple",t,B,["typename","field_names"],2),i=Nt("namedtuple",n,["rename","defaults","module"]),o=i.defaults===void 0||i.defaults===null?[]:P(i.defaults),a=i.module!==void 0&&i.module!==null?X(i.module):h.globals.__name__||"__main__";return Zs(be(r,"typename"),zc(s),o,a,i.rename!==void 0&&L(i.rename))}),S(e,"_count_elements",t=>{const n=t[0],r=W(t[1]),s=n instanceof $&&(!n.cls||!F(n.cls,"__setitem__")&&!F(n.cls,"__getitem__")&&!F(n.cls,"get"));for(let i=r();i!==E;i=r())if(pe(),s){const o=lt(n,i);se(n,i,o===void 0?1n:typeof o=="bigint"?o+1n:ze("+",o,1n))}else ut(n,i,ze("+",fe(n,"get",[i,0n],null),1n));return null})});const Xl={Hashable:"int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis",Iterable:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview",Iterator:"generator",Reversible:"list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque",Sized:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Container:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Collection:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Sequence:"str bytes bytearray list tuple range memoryview deque",MutableSequence:"list bytearray deque",ByteString:"bytes bytearray",Set:"set frozenset dict_keys dict_items",MutableSet:"set",Mapping:"dict",MutableMapping:"dict",MappingView:"dict_keys dict_values dict_items",KeysView:"dict_keys",ItemsView:"dict_items",ValuesView:"dict_values",Callable:"function builtin_function_or_method method type",Generator:"generator",Coroutine:"coroutine",Awaitable:"coroutine",AsyncGenerator:"async_generator",AsyncIterable:"async_generator",AsyncIterator:"async_generator",Buffer:"bytes bytearray memoryview"},jc={Hashable:["__hash__"],Iterable:["__iter__"],Iterator:["__iter__","__next__"],Reversible:["__reversed__","__iter__"],Sized:["__len__"],Container:["__contains__"],Collection:["__len__","__iter__","__contains__"],Callable:["__call__"],Generator:["__iter__","__next__","send","throw","close"],Awaitable:["__await__"],Coroutine:["__await__","send","throw","close"],AsyncIterable:["__aiter__"],AsyncIterator:["__aiter__","__anext__"],Buffer:["__buffer__"]},Vc={Iterator:["Iterable"],Reversible:["Iterable"],Collection:["Sized","Iterable","Container"],Generator:["Iterator"],Sequence:["Reversible","Collection"],MutableSequence:["Sequence"],ByteString:["Sequence"],Set:["Collection"],MutableSet:["Set"],Mapping:["Collection"],MutableMapping:["Mapping"],MappingView:["Sized"],KeysView:["MappingView","Set"],ItemsView:["MappingView","Set"],ValuesView:["MappingView","Collection"],Coroutine:["Awaitable"],AsyncIterator:["AsyncIterable"],AsyncGenerator:["AsyncIterator"]};let Gn=null;function So(){if(Gn)return Gn;Gn=Object.create(null);const e=r=>{const s=r[0];let i=0n;return new he(()=>{try{return _e(s,i++)}catch(o){if(o instanceof ue&&Ve(o,p.IndexError))return E;throw o}},"iterator")},t={Iterator:{__iter__:r=>r[0]},Sequence:{__iter__:e,__contains__:r=>{const s=e([r[0]]).next;for(let i=s();i!==E;i=s())if(ht(i,r[1]))return!0;return!1},__reversed__:r=>{const s=r[0];let i=ct(s);return new he(()=>i>0n?_e(s,--i):E,"reversed")},index:r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==E;o=s(),i++)if(ht(o,r[1]))return i;throw c("ValueError","sequence.index(x): x not in sequence")},count:r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==E;o=s())ht(o,r[1])&&i++;return i}},MutableSequence:{append:r=>(fe(r[0],"insert",[ct(r[0]),r[1]],null),null),extend:r=>{for(const s of P(r[1]))fe(r[0],"append",[s],null);return null},pop:r=>{const s=r.length>1?R(r[1]):-1n,i=_e(r[0],s);return Vt(r[0],s),i},remove:r=>(Vt(r[0],fe(r[0],"index",[r[1]],null)),null),reverse:r=>{const s=ct(r[0]);for(let i=0n;i<s/2n;i++){const o=_e(r[0],i),a=_e(r[0],s-1n-i);ut(r[0],i,a),ut(r[0],s-1n-i,o)}return null},clear:r=>{for(;ct(r[0])>0n;)Vt(r[0],-1n);return null},__iadd__:r=>(fe(r[0],"extend",[r[1]],null),r[0])},Mapping:{get:r=>{try{return _e(r[0],r[1])}catch(s){if(s instanceof ue&&Ve(s,p.KeyError))return r.length>2?r[2]:null;throw s}},__contains__:r=>{try{return _e(r[0],r[1]),!0}catch(s){if(s instanceof ue&&Ve(s,p.KeyError))return!1;throw s}},keys:r=>P(r[0]),items:r=>P(r[0]).map(s=>new b([s,_e(r[0],s)])),values:r=>P(r[0]).map(s=>_e(r[0],s)),__eq__:r=>{const s=r[1];if(!(s instanceof $||ne(s)&&zr(s,"keys")))return Z;const i=new $,o=new $;return ft(i,r[0]),ft(o,s),Wr(i,o)}},MutableMapping:{pop:r=>{try{const s=_e(r[0],r[1]);return Vt(r[0],r[1]),s}catch(s){if(s instanceof ue&&Ve(s,p.KeyError)&&r.length>2)return r[2];throw s}},popitem:r=>{const s=W(r[0])();if(s===E)throw c("KeyError","");const i=_e(r[0],s);return Vt(r[0],s),new b([s,i])},clear:r=>{for(const s of P(r[0]))Vt(r[0],s);return null},update:(r,s)=>{const i=new $;_r(i,r.slice(1),s||B,"update");for(const o of i.m.values())ut(r[0],o[0],o[1]);return null},setdefault:r=>{try{return _e(r[0],r[1])}catch(s){if(!(s instanceof ue&&Ve(s,p.KeyError)))throw s;const i=r.length>2?r[2]:null;return ut(r[0],r[1],i),i}}}},n=r=>{if(Gn[r])return Gn[r];const s=(Vc[r]||[]).map(n),i=Ye(r,"collections.abc",t[r]||{},s.length?s:[p.object]),o=new Set((Xl[r]||"").split(" ").filter(Boolean)),a=jc[r];return i.subhook=l=>{if(l instanceof V){for(const f of l.mro)if(!f.user&&o.has(f.name))return!0;if(r==="Iterator"&&l.mro.some(f=>f.name.endsWith("iterator")||f===p.enumerate||f===p.zip||f===p.map||f===p.filter||f===p.reversed)||r==="Iterable"&&l.mro.some(f=>f.name.endsWith("iterator")||f===p.enumerate||f===p.zip||f===p.map||f===p.filter||f===p.reversed)||a&&l.user&&a.every(f=>{const u=Ne(l,f);return u!=null&&!(u instanceof me&&u.dflt)}))return!0}},i.d.__class_getitem__=new Te(ie("__class_getitem__",l=>new Ze(l[0],l[1]instanceof b?l[1].items:[l[1]]))),i.d.register=new Te(ie("register",l=>{const f=i.subhook;return i.subhook=u=>u instanceof V&&(u===l[1]||u.mro.includes(l[1]))?!0:f(u),l[1]})),Gn[r]=i,i};for(const r of Object.keys(Xl))n(r);return Gn}ve("collections.abc",e=>{Object.assign(e,So())}),ve("_collections_abc",e=>{Object.assign(e,So())});const yr=2,Xr=4,Kn=8,wr=16,Yn=32,br=64,xr=256,Uc="\\p{L}\\p{N}_";let Wt=null;function Oe(e,t,n){Wt||(Wt=new V("PatternError",[p.Exception]),Wt.mro=Ct(Wt),Wt.layout="exc",Wt.module="re",Wt.user=!0);const r=n===void 0?e:`${e} at position ${n}`,s=new ue("PatternError",r);return s.exc=Qt(Wt,[r]),s.exc.d.msg=e,s.exc.d.pattern=t,s.exc.d.pos=n===void 0?null:BigInt(n),s}function Wc(e,t){typeof e!="string"&&(e=ke(vt(e)));let n=/^\(\?([aiLmsux]+)\)/.exec(e);for(;n;){for(const y of n[1])t|={a:xr,i:yr,L:Xr,m:Kn,s:wr,u:Yn,x:br}[y];e=e.slice(n[0].length),n=/^\(\?([aiLmsux]+)\)/.exec(e)}const r=!!(t&xr),s=!!(t&br),i=r?"A-Za-z0-9_":Uc,o=r?" \\t\\n\\r\\f\\v":kn,a=new Map;let l="",f=0,u=0,_=!1;const d=e.length,m=y=>/[\^$\\.*+?()[\]{}|/]/.test(y)?"\\"+y:y===`
`?"\\n":y,g=y=>{const N=e[f++];if(N===void 0)throw Oe("bad escape (end of pattern)",e,f-1);switch(N){case"d":return r?y?"0-9":"[0-9]":"\\p{Nd}";case"D":return r?"[^0-9]":"\\P{Nd}";case"w":return y?i:`[${i}]`;case"W":return y?"\\W":`[^${i}]`;case"s":return y?o:`[${o}]`;case"S":return y?"\\S":`[^${o}]`;case"b":return y?"\\x08":`(?:(?<=[${i}])(?![${i}])|(?<![${i}])(?=[${i}]))`;case"B":return`(?:(?<=[${i}])(?=[${i}])|(?<![${i}])(?![${i}]))`;case"A":return"(?<![\\s\\S])";case"Z":case"z":return"(?![\\s\\S])";case"n":return"\\n";case"t":return"\\t";case"r":return"\\r";case"f":return"\\f";case"v":return"\\v";case"a":return"\\x07";case"x":{const x=/^[0-9a-fA-F]{2}/.exec(e.slice(f));if(!x)throw Oe("incomplete escape \\x",e,f-2);return f+=2,m(String.fromCharCode(parseInt(x[0],16)))}case"u":case"U":{const x=N==="u"?4:8,T=new RegExp(`^[0-9a-fA-F]{${x}}`).exec(e.slice(f));if(!T)throw Oe(`incomplete escape \\${N}`,e,f-2);return f+=x,m(String.fromCodePoint(parseInt(T[0],16)))}case"N":throw Oe("named Unicode escapes are not supported here",e,f-2)}if(N>="0"&&N<="9"){if(N==="0"||y&&N<="7"){let T=N;for(;T.length<3&&/[0-7]/.test(e[f]||"");)T+=e[f++];return m(String.fromCharCode(parseInt(T,8)))}if(y)throw Oe(`bad escape \\${N}`,e,f-2);let x=N;if(/[0-9]/.test(e[f]||"")){if(/[0-7]/.test(N)&&/[0-7]/.test(e[f])&&/[0-7]/.test(e[f+1]||"")){const T=N+e[f]+e[f+1];return f+=2,m(String.fromCharCode(parseInt(T,8)))}x+=e[f++]}if(Number(x)>u)throw Oe(`invalid group reference ${x}`,e,f-x.length);return`\\${x}(?:)`}if(/[A-Za-z]/.test(N))throw Oe(`bad escape \\${N}`,e,f-2);return y&&(N==="-"||N==="]"||N==="\\"||N==="^"||N==="[")?"\\"+N:m(N)};for(;f<d;){let y=e[f];if(s&&/\s/.test(y)){f++;continue}if(s&&y==="#"){for(;f<d&&e[f]!==`
`;)f++;continue}if(y==="\\"){f++;const N=g(!1);l+=N,_=!/^\(\?<?[=!]/.test(N)&&N!=="(?<![\\s\\S])"&&N!=="(?![\\s\\S])";continue}if(y==="["){f++;let N="[";for(e[f]==="^"&&(N+="^",f++),e[f]==="]"&&(N+="\\]",f++);f<d&&e[f]!=="]";){const x=e[f];if(x==="\\"){f++,N+=g(!0);continue}if(x==="["){N+="\\[",f++;continue}if(x==="&"||x==="~"||x==="|"){N+=x,f++;continue}N+=x===`
`?"\\n":x,f++}if(f>=d)throw Oe("unterminated character set",e,l.length);f++,l+=N+"]",_=!0;continue}if(y==="("){if(e[f+1]==="?"){const N=e.slice(f+2);if(N.startsWith("P<")||N[0]==="<"&&N[1]!=="="&&N[1]!=="!"){const T=N.startsWith("P<")?4:3,M=e.indexOf(">",f+T),de=e.slice(f+T,M);if(M<0||!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(de))throw Oe(`bad character in group name ${Xe(de)}`,e,f+T);if(a.has(de))throw Oe(`redefinition of group name ${Xe(de)} as group ${u+1}; was group ${a.get(de)}`,e,f+T);u++,a.set(de,u),l+=`(?<${de}>`,f=M+1,_=!1;continue}if(N.startsWith("P=")){const T=e.indexOf(")",f),M=e.slice(f+4,T);if(!a.has(M))throw Oe(`unknown group name ${Xe(M)}`,e,f+4);l+=`\\k<${M}>`,f=T+1,_=!0;continue}if(N[0]==="#"){const T=e.indexOf(")",f);f=T<0?d:T+1;continue}if(N[0]===":"||N[0]==="="||N[0]==="!"||N.startsWith("<=")||N.startsWith("<!")){const T=N[0]==="<"?4:3;l+=e.slice(f,f+T),f+=T,_=!1;continue}const x=/^([aiLmsux]*)(?:-([imsx]+))?:/.exec(N);if(x){for(const T of x[1])t|={a:xr,i:yr,L:Xr,m:Kn,s:wr,u:Yn,x:br}[T];l+="(?:",f+=2+x[0].length,_=!1;continue}throw/^[aiLmsux]+\)/.test(N)?Oe("global flags not at the start of the expression",e,f):Oe(N[0]===">"?"atomic groups are not supported here":N[0]==="("?"conditional groups are not supported here":`unknown extension ?${N[0]||""}`,e,f+1)}u++,l+="(",f++,_=!1;continue}if(y===")"){l+=")",f++,_=!0;continue}if(y==="."){l+=t&wr?"[\\s\\S]":"[^\\n]",f++,_=!0;continue}if(y==="^"){l+=t&Kn?"(?:(?<![\\s\\S])|(?<=\\n))":"(?<![\\s\\S])",f++,_=!1;continue}if(y==="$"){l+=t&Kn?"(?=\\n|(?![\\s\\S]))":"(?=\\n?(?![\\s\\S]))",f++,_=!1;continue}if(y==="*"||y==="+"||y==="?"||y==="{"){let N=y;if(y==="{"){const x=/^\{(\d*)(?:(,)(\d*))?\}/.exec(e.slice(f));if(!x||x[1]===""&&x[2]===void 0){l+="\\{",f++,_=!0;continue}if(x[1]!==""&&x[3]!==void 0&&x[3]!==""&&Number(x[3])<Number(x[1]))throw Oe("min repeat greater than max repeat",e,f+1);N=`{${x[1]||"0"}${x[2]?","+(x[3]||""):""}}`,f+=x[0].length}else f++;if(!_)throw Oe(l.endsWith("*")||l.endsWith("+")||l.endsWith("?")||l.endsWith("}")?"multiple repeat":"nothing to repeat",e,f-1);if(e[f]==="?")N+="?",f++;else if(e[f]==="+")throw Oe("possessive quantifiers are not supported here",e,f);l+=N,_=!1;continue}if(y==="}"){l+="\\}",f++,_=!0;continue}if(y==="|"){l+="|",f++,_=!1;continue}l+=m(y),f++,_=!0}return{src:l,flags:t|(r?0:Yn),groups:u,names:a,jsFlags:"du"+(t&yr?"i":"")}}const Jr=new Map;let Qr=null,Ao=null;function Hn(e,t){if(e instanceof re&&e.cls===Qr){if(t)throw c("ValueError","cannot process flags argument with a compiled pattern");return e}if(typeof e!="string"&&!(e instanceof O))throw c("TypeError","first argument must be string or compiled pattern");const n=(typeof e=="string"?"s":"b")+t+":"+(typeof e=="string"?e:ke(e.a));let r=Jr.get(n);if(!r){const s=Wc(e,t);let i,o,a;try{i=new RegExp(s.src,s.jsFlags+"g"),o=new RegExp(s.src,s.jsFlags+"y"),a=new RegExp(`(?:${s.src})(?![\\s\\S])`,s.jsFlags+"y")}catch(l){throw Oe(String(l.message).replace(/^Invalid regular expression: /,""),e)}r=Dt(Qr,{t:s,g:i,y:o,full:a,src:e,bytes:typeof e!="string"}),Jr.size>200&&Jr.clear(),Jr.set(n,r)}return r}const Sn=(e,t)=>{if(e.bytes){if(!(t instanceof O))throw c("TypeError","cannot use a bytes pattern on a string-like object");return ke(t.a)}if(typeof t!="string")throw c("TypeError","cannot use a string pattern on a bytes-like object");return t},Xs=(e,t)=>Yt(e)?Yi(e,t):t,Jl=(e,t)=>Yt(e)?Xa(e,t):t;function $o(e,t,n){const r=Ee(e);let s=t==null?0:G(t),i=n==null?r:G(n);return s<0&&(s=0),s>r&&(s=r),i<0&&(i=0),i>r&&(i=r),[s,i]}function Oo(e,t,n,r,s){return Dt(Ao,{p:e,s:t,m:n,pos:r,endpos:s})}function Js(e,t,n,r,s){const i=Sn(e,n),[o,a]=$o(i,r,s),l=a<Ee(i)?i.slice(0,Xs(i,a)):i,f=t==="match"?e.y:t==="full"?e.full:e.g;if(f.lastIndex=Xs(i,o),o>a)return null;const u=f.exec(l);return u?Oo(e,n,u,o,a):null}function Qs(e,t,n,r,s,i){const o=Sn(e,t),[a,l]=$o(o,n,r),f=l<Ee(o)?o.slice(0,Xs(o,l)):o,u=e.g;u.lastIndex=Xs(o,a);let _=0;for(;u.lastIndex<=f.length&&(s<=0||_<s);){pe();const d=u.exec(f);if(!d)break;if(_++,i(d,o,a,l),d[0]===""){if(d.index>=f.length)break;u.lastIndex=d.index+(f.codePointAt(d.index)>65535?2:1)}}}const Zn=(e,t)=>{const n=e.m[t];return n===void 0?null:e.p.bytes?Et(n,!1):n};function Er(e,t){if(typeof t=="string"){const r=e.p.t.names.get(t);if(r===void 0)throw c("IndexError","no such group");return r}const n=Fe(t);if(n===null||n<0n||n>BigInt(e.p.t.groups))throw c("IndexError","no such group");return Number(n)}function ei(e,t){const n=e.m.indices[t];if(!n)return[-1,-1];const r=e.p.bytes?ke(e.s.a):e.s;return[Jl(r,n[0]),Jl(r,n[1])]}function Ql(e,t){let n="";for(let r=0;r<t.length;r++){const s=t[r];if(s!=="\\"){n+=s;continue}const i=t[++r];if(i===void 0)throw Oe("bad escape (end of pattern)",t,r-1);if(i==="g"){const a=/^<([^>]*)>/.exec(t.slice(r+1));if(!a)throw Oe("missing <",t,r+1);const l=a[1];let f;if(/^\d+$/.test(l)){if(f=Number(l),f>e.p.t.groups)throw Oe(`invalid group reference ${l}`,t,r+2)}else if(f=e.p.t.names.get(l),f===void 0)throw c("IndexError",`unknown group name '${l}'`);n+=e.m[f]===void 0?"":e.m[f],r+=a[0].length;continue}if(/[0-9]/.test(i)){let a=i;if(/[0-9]/.test(t[r+1]||"")&&(a+=t[++r]),i==="0"||a.length===2&&/[0-7]/.test(t[r+1]||"")&&/^[0-7]+$/.test(a)){let f=a;for(;f.length<3&&/[0-7]/.test(t[r+1]||"");)f+=t[++r];n+=String.fromCharCode(parseInt(f,8)&255);continue}const l=Number(a);if(l>e.p.t.groups)throw Oe(`invalid group reference ${l}`,t,r-a.length+1);n+=e.m[l]===void 0?"":e.m[l];continue}const o={n:`
`,t:"	",r:"\r",f:"\f",v:"\v",a:"\x07",b:"\b","\\":"\\"}[i];if(o!==void 0){n+=o;continue}if(/[A-Za-z]/.test(i))throw Oe(`bad escape \\${i}`,t,r-1);n+="\\"+i}return n}function ti(e,t,n,r,s){const i=Sn(e,n);let o="",a=0,l=0;const f=!(typeof t=="string"||t instanceof O),u=f?null:Sn(e,t),_=!f&&!u.includes("\\");Qs(e,n,void 0,void 0,r,(m,g)=>{if(o+=g.slice(a,m.index),f){const y=D(t,[Oo(e,n,m,0,Ee(i))],null);o+=Sn(e,y)}else o+=_?u:Ql({p:e,m,s:n},u);a=m.index+m[0].length,l++}),o+=i.slice(a);const d=e.bytes?Et(o,!1):o;return s?new b([d,BigInt(l)]):d}function ef(e,t,n){const r=Sn(e,t),s=[];let i=0;const o=a=>a===void 0?null:e.bytes?Et(a,!1):a;return Qs(e,t,void 0,void 0,n,a=>{s.push(o(r.slice(i,a.index)));for(let l=1;l<=e.t.groups;l++)s.push(o(a[l]));i=a.index+a[0].length}),s.push(o(r.slice(i))),s}function tf(e,t,n,r){const s=[],i=o=>o===void 0?e.bytes?new O([],!1):"":e.bytes?Et(o,!1):o;return Qs(e,t,n,r,0,o=>{const a=e.t.groups;if(a===0)s.push(i(o[0]));else if(a===1)s.push(i(o[1]));else{const l=[];for(let f=1;f<=a;f++)l.push(i(o[f]));s.push(new b(l))}}),s}function nf(e,t,n,r){const s=[];Qs(e,t,n,r,0,f=>s.push(f));const i=Sn(e,t),[o,a]=$o(i,n,r);let l=0;return new he(()=>l<s.length?Oo(e,t,s[l++],o,a):E,"callable_iterator")}const Gc=e=>{const t=[];for(const[n,r]of[[yr,"IGNORECASE"],[Xr,"LOCALE"],[Kn,"MULTILINE"],[wr,"DOTALL"],[Yn,"UNICODE"],[br,"VERBOSE"],[xr,"ASCII"]])e&n&&t.push("re."+r);return t.join("|")};Qr=Ye("Pattern","re",{match:(e,t)=>{const[n,r,s]=z("match",e.slice(1),t||B,["string","pos","endpos"],1);return Js(e[0],"match",n,r,s)},fullmatch:(e,t)=>{const[n,r,s]=z("fullmatch",e.slice(1),t||B,["string","pos","endpos"],1);return Js(e[0],"full",n,r,s)},search:(e,t)=>{const[n,r,s]=z("search",e.slice(1),t||B,["string","pos","endpos"],1);return Js(e[0],"search",n,r,s)},findall:(e,t)=>{const[n,r,s]=z("findall",e.slice(1),t||B,["string","pos","endpos"],1);return tf(e[0],n,r,s)},finditer:(e,t)=>{const[n,r,s]=z("finditer",e.slice(1),t||B,["string","pos","endpos"],1);return nf(e[0],n,r,s)},sub:(e,t)=>{const[n,r,s]=z("sub",e.slice(1),t||B,["repl","string","count"],2);return ti(e[0],n,r,s===void 0?0:G(s),!1)},subn:(e,t)=>{const[n,r,s]=z("subn",e.slice(1),t||B,["repl","string","count"],2);return ti(e[0],n,r,s===void 0?0:G(s),!0)},split:(e,t)=>{const[n,r]=z("split",e.slice(1),t||B,["string","maxsplit"],1);return ef(e[0],n,r===void 0?0:G(r))},pattern:Ie("pattern",e=>e.src),flags:Ie("flags",e=>BigInt(e.t.flags)),groups:Ie("groups",e=>BigInt(e.t.groups)),groupindex:Ie("groupindex",e=>Or([...e.t.names].map(([t,n])=>[t,BigInt(n)]))),__repr__:e=>{const t=e[0].t.flags&~Yn;return`re.compile(${U(e[0].src)}${t?", "+Gc(t):""})`},__eq__:e=>e[1]instanceof re&&e[1].cls===Qr?Me(e[0].src,e[1].src)&&e[0].t.flags===e[1].t.flags:Z,__hash__:e=>Mn(new b([e[0].src,BigInt(e[0].t.flags)]))}),Ao=Ye("Match","re",{group:e=>{const t=e[0];return e.length<=1?Zn(t,0):e.length===2?Zn(t,Er(t,e[1])):new b(e.slice(1).map(n=>Zn(t,Er(t,n))))},__getitem__:e=>Zn(e[0],Er(e[0],e[1])),groups:(e,t)=>{const[n]=z("groups",e.slice(1),t||B,["default"]),r=[];for(let s=1;s<=e[0].p.t.groups;s++){const i=Zn(e[0],s);r.push(i===null&&n!==void 0?n:i)}return new b(r)},groupdict:(e,t)=>{const[n]=z("groupdict",e.slice(1),t||B,["default"]);return Or([...e[0].p.t.names].map(([r,s])=>{const i=Zn(e[0],s);return[r,i===null&&n!==void 0?n:i]}))},start:e=>BigInt(ei(e[0],e.length>1?Er(e[0],e[1]):0)[0]),end:e=>BigInt(ei(e[0],e.length>1?Er(e[0],e[1]):0)[1]),span:e=>new b(ei(e[0],e.length>1?Er(e[0],e[1]):0).map(BigInt)),expand:e=>{const t=Ql(e[0],Sn(e[0].p,e[1]));return e[0].p.bytes?Et(t,!1):t},string:Ie("string",e=>e.s),re:Ie("re",e=>e.p),pos:Ie("pos",e=>BigInt(e.pos)),endpos:Ie("endpos",e=>BigInt(e.endpos)),lastindex:Ie("lastindex",e=>{let t=-1,n=-1;for(let r=1;r<=e.p.t.groups;r++){const s=e.m.indices[r];s&&s[1]>n&&(t=r,n=s[1])}return t<0?null:BigInt(t)}),lastgroup:Ie("lastgroup",e=>{const t=We(e,"lastindex");if(t===null)return null;for(const[n,r]of e.p.t.names)if(BigInt(r)===t)return n;return null}),__repr__:e=>{const[t,n]=ei(e[0],0);return`<re.Match object; span=(${t}, ${n}), match=${U(Zn(e[0],0))}>`},__bool__:()=>!0}),ve("re",e=>{Object.assign(e,{I:BigInt(yr),IGNORECASE:BigInt(yr),M:BigInt(Kn),MULTILINE:BigInt(Kn),S:BigInt(wr),DOTALL:BigInt(wr),X:BigInt(br),VERBOSE:BigInt(br),A:BigInt(xr),ASCII:BigInt(xr),U:BigInt(Yn),UNICODE:BigInt(Yn),L:BigInt(Xr),LOCALE:BigInt(Xr),NOFLAG:0n,DEBUG:128n}),Oe(""),e.error=Wt,e.PatternError=Wt,e.Pattern=Qr,e.Match=Ao;const t=n=>n==null?0:Number(R(n));S(e,"compile",(n,r)=>{const[s,i]=z("compile",n,r||B,["pattern","flags"],1);return Hn(s,t(i))});for(const[n,r]of[["match","match"],["fullmatch","full"],["search","search"]])S(e,n,(s,i)=>{const[o,a,l]=z(n,s,i||B,["pattern","string","flags"],2);return Js(Hn(o,t(l)),r,a)});S(e,"findall",(n,r)=>{const[s,i,o]=z("findall",n,r||B,["pattern","string","flags"],2);return tf(Hn(s,t(o)),i)}),S(e,"finditer",(n,r)=>{const[s,i,o]=z("finditer",n,r||B,["pattern","string","flags"],2);return nf(Hn(s,t(o)),i)}),S(e,"sub",(n,r)=>{const[s,i,o,a,l]=z("sub",n,r||B,["pattern","repl","string","count","flags"],3);return ti(Hn(s,t(l)),i,o,a===void 0?0:G(a),!1)}),S(e,"subn",(n,r)=>{const[s,i,o,a,l]=z("subn",n,r||B,["pattern","repl","string","count","flags"],3);return ti(Hn(s,t(l)),i,o,a===void 0?0:G(a),!0)}),S(e,"split",(n,r)=>{const[s,i,o,a]=z("split",n,r||B,["pattern","string","maxsplit","flags"],2);return ef(Hn(s,t(a)),i,o===void 0?0:G(o))}),S(e,"escape",n=>{w("escape",n,1,1);const r=s=>s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g,i=>"\\"+i);return n[0]instanceof O?Et(r(ke(n[0].a)),!1):r(be(n[0],"pattern"))}),S(e,"purge",()=>(Jr.clear(),null))});let sn=null;function et(e,t,n){sn||(sn=new V("JSONDecodeError",[p.ValueError]),sn.mro=Ct(sn),sn.layout="exc",sn.module="json.decoder",sn.user=!0);const r=t.slice(0,n),s=(r.match(/\n/g)||[]).length+1,i=n-r.lastIndexOf(`
`),o=`${e}: line ${s} column ${i} (char ${n})`,a=new ue("JSONDecodeError",o);return a.exc=Qt(sn,[o]),Object.assign(a.exc.d,{msg:e,doc:t,pos:BigInt(n),lineno:BigInt(s),colno:BigInt(i)}),a}function rf(e,t){const n=e,r=n.length;let s=0;const i=()=>{for(;s<r&&(n[s]===" "||n[s]==="	"||n[s]===`
`||n[s]==="\r");)s++},o=()=>{const u=s++;let _="";for(;;){const d=s;for(;s<r&&n[s]!=='"'&&n[s]!=="\\"&&n.charCodeAt(s)>=32;)s++;if(_+=n.slice(d,s),s>=r)throw et("Unterminated string starting at",n,u);const m=n[s];if(m==='"')return s++,_;if(m!=="\\")throw et("Invalid control character at",n,s);const g=n[s+1];if(g===void 0)throw et("Unterminated string starting at",n,u);const y={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[g];if(y!==void 0){_+=y,s+=2;continue}if(g!=="u")throw et("Invalid \\escape",n,s);const N=n.slice(s+2,s+6);if(!/^[0-9a-fA-F]{4}$/.test(N))throw et("Invalid \\uXXXX escape",n,s+1);_+=String.fromCharCode(parseInt(N,16)),s+=6}},a=u=>{if(u>900)throw c("RecursionError","maximum recursion depth exceeded while decoding a JSON document");const _=n[s];if(_==='"')return o();if(_==="{"){s++,i();const m=[];if(n[s]==="}")return s++,l(m);for(;;){if(n[s]!=='"')throw et(m.length?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,s);const g=o();if(i(),n[s]!==":")throw et("Expecting ':' delimiter",n,s);if(s++,i(),s>=r)throw et("Expecting value",n,s);if(m.push([g,a(u+1)]),i(),n[s]==="}")return s++,l(m);if(n[s]!==",")throw et("Expecting ',' delimiter",n,s);if(s++,i(),n[s]!=='"')throw et(n[s]==="}"?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,n[s]==="}"?s-1-(n.slice(0,s).length-n.slice(0,s).trimEnd().length):s)}}if(_==="["){s++,i();const m=[];if(n[s]==="]")return s++,m;for(;;){if(s>=r)throw et("Expecting value",n,s);if(m.push(a(u+1)),i(),n[s]==="]")return s++,m;if(n[s]!==",")throw et("Expecting ',' delimiter",n,s);const g=s;if(s++,i(),n[s]==="]")throw et("Illegal trailing comma before end of array",n,g)}}const d=/^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(n.slice(s,s+400));if(d&&d[0]!=="-")return s+=d[0].length,d[1]||d[2]?t.parseFloat?D(t.parseFloat,[d[0]],null):parseFloat(d[0]):t.parseInt?D(t.parseInt,[d[0]],null):Gr(d[0],10);for(const[m,g]of[["null",null],["true",!0],["false",!1]])if(n.startsWith(m,s))return s+=m.length,g;for(const[m,g]of[["NaN",NaN],["Infinity",1/0],["-Infinity",-1/0]])if(n.startsWith(m,s))return s+=m.length,t.parseConstant?D(t.parseConstant,[m],null):g;throw et("Expecting value",n,s)},l=u=>{if(t.pairsHook)return D(t.pairsHook,[u.map(d=>new b(d))],null);const _=new $;for(const[d,m]of u)se(_,d,m);return t.hook?D(t.hook,[_],null):_};if(i(),s>=r)throw et("Expecting value",n,s);const f=a(0);if(i(),s<r)throw et("Extra data",n,s);return f}function sf(e,t){let n='"';for(const r of e){const s=r.codePointAt(0);if(r==='"')n+='\\"';else if(r==="\\")n+="\\\\";else if(s<32)n+={8:"\\b",9:"\\t",10:"\\n",12:"\\f",13:"\\r"}[s]||"\\u"+s.toString(16).padStart(4,"0");else if(t&&s>126)if(s>65535){const i=s-65536;n+="\\u"+(55296+(i>>10)).toString(16)+"\\u"+(56320+(i&1023)).toString(16)}else n+="\\u"+s.toString(16).padStart(4,"0");else n+=r}return n+'"'}function of(e,t){const n=new Set,r=i=>{if(Number.isFinite(i))return Ht(i);if(!t.allowNan)throw c("ValueError",`Out of range float values are not JSON compliant: ${Ht(i)}`);return Number.isNaN(i)?"NaN":i>0?"Infinity":"-Infinity"},s=(i,o)=>{if(pe(),i==null)return"null";if(i===!0)return"true";if(i===!1)return"false";if(typeof i=="string")return sf(i,t.ascii);if(typeof i=="bigint")return Qn(i);if(typeof i=="number")return r(i);if(Array.isArray(i)||i instanceof b){const a=Array.isArray(i)?i:i.items;if(!a.length)return"[]";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const l=a.map(u=>s(u,o+1));if(n.delete(i),t.indent===null)return"["+l.join(t.itemSep)+"]";const f=`
`+t.indent.repeat(o+1);return"["+f+l.join(t.itemSep+f)+`
`+t.indent.repeat(o)+"]"}if(i instanceof $){if(!i.m.size)return"{}";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);let a=[...i.m.values()];if(t.sortKeys){const u=a.map(_=>_[0]);Ds(u,null,!1),a=u.map(_=>[_,lt(i,_)])}const l=[];for(const[u,_]of a){let d;if(typeof u=="string")d=u;else if(u===!0)d="true";else if(u===!1)d="false";else if(u===null)d="null";else if(typeof u=="bigint")d=Qn(u);else if(typeof u=="number")d=r(u);else{if(t.skipKeys)continue;throw c("TypeError",`keys must be str, int, float, bool or None, not ${I(u)}`)}l.push(sf(d,t.ascii)+t.keySep+s(_,o+1))}if(n.delete(i),t.indent===null)return"{"+l.join(t.itemSep)+"}";const f=`
`+t.indent.repeat(o+1);return"{"+f+l.join(t.itemSep+f)+`
`+t.indent.repeat(o)+"}"}if(t.dflt!==null){if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const a=s(D(t.dflt,[i],null),o);return n.delete(i),a}throw c("TypeError",`Object of type ${I(i)} is not JSON serializable`)};return s(e,0)}function af(e,t){const n=Nt(e,t,["skipkeys","ensure_ascii","check_circular","allow_nan","cls","indent","separators","default","sort_keys"]);let r=n.indent===void 0||n.indent===null?null:typeof n.indent=="string"?n.indent:" ".repeat(Math.max(0,G(n.indent))),s=r===null?", ":",",i=": ";if(n.separators!==void 0&&n.separators!==null){const o=P(n.separators);s=be(o[0],"separator"),i=be(o[1],"separator")}return{indent:r,itemSep:s,keySep:i,skipKeys:n.skipkeys!==void 0&&L(n.skipkeys),ascii:n.ensure_ascii===void 0||L(n.ensure_ascii),allowNan:n.allow_nan===void 0||L(n.allow_nan),dflt:n.default===void 0?null:n.default,sortKeys:n.sort_keys!==void 0&&L(n.sort_keys)}}function lf(e,t){const n=Nt(e,t,["cls","object_hook","parse_float","parse_int","parse_constant","object_pairs_hook","strict"]),r=s=>n[s]===void 0?null:n[s];return{hook:r("object_hook"),parseFloat:r("parse_float"),parseInt:r("parse_int"),parseConstant:r("parse_constant"),pairsHook:r("object_pairs_hook")}}ve("json",e=>{et("","",0),e.JSONDecodeError=sn,S(e,"dumps",(n,r)=>(w("dumps",n,1,1),of(n[0],af("dumps",r)))),S(e,"dump",(n,r)=>(w("dump",n,2,2),fe(n[1],"write",[of(n[0],af("dump",r))],null),null));const t=n=>typeof n=="string"?n:n instanceof O?Ur(n.a,"utf-8"):(()=>{throw c("TypeError",`the JSON object must be str, bytes or bytearray, not ${I(n)}`)})();S(e,"loads",(n,r)=>(w("loads",n,1,1),rf(t(n[0]),lf("loads",r)))),S(e,"load",(n,r)=>(w("load",n,1,1),rf(t(fe(n[0],"read",[],null)),lf("load",r))))});function Kc(e){if(e===null||typeof e!="object"||e instanceof V||e instanceof xe||e instanceof me||e instanceof Be)return e;if(e.cls){const n=F(e.cls,"__copy__");if(n!==void 0)return C(n,e,[])}if(e instanceof b&&!e.cls||e instanceof j&&e.frozen&&!e.cls||e instanceof O&&!e.mut||e instanceof ye||e instanceof v||e instanceof Jn||e instanceof we)return e;let t;if(Array.isArray(e))t=e.slice(),e.cls&&(t.cls=e.cls);else if(e instanceof $)t=Fn(e),e.cls&&(t.cls=e.cls,e.factory!==void 0&&(t.factory=e.factory));else if(e instanceof j)t=Bt(e,e.frozen),e.cls&&(t.cls=e.cls);else if(e instanceof O)t=new O(e.a.slice(),!0);else if(e instanceof b)t=new b(e.items.slice()),t.cls=e.cls;else if(e instanceof re){if(e.q)return t=fe(e,"copy",[],null),t;t=new re(e.cls);for(const n of Object.keys(e))n!=="cls"&&n!=="d"&&(t[n]=e[n]);e.args&&(t.args=e.args)}else return e;if(e.d){t.d=new H;for(const n in e.d)t.d[n]=e.d[n]}return t}function on(e,t){if(e===null||typeof e!="object"||e instanceof V||e instanceof xe||e instanceof me||e instanceof Be||e instanceof ye||e instanceof v||e instanceof Jn||e instanceof O&&!e.mut)return e;const n=t.get(e);if(n!==void 0)return n;if(pe(),e.cls){const s=F(e.cls,"__deepcopy__");if(s!==void 0){const i=new $;i.memo=t;const o=C(s,e,[i]);return t.set(e,o),o}}let r;if(Array.isArray(e)){r=[],e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of e)r.push(on(s,t))}else if(e instanceof b){const s=e.items.map(i=>on(i,t));if(!e.cls&&s.every((i,o)=>i===e.items[o]))return t.set(e,e),e;r=new b(s),r.cls=e.cls}else if(e instanceof $){r=new $,e.cls&&(r.cls=e.cls,e.factory!==void 0&&(r.factory=e.factory)),t.set(e,r);for(const s of e.m.values())se(r,on(s[0],t),on(s[1],t))}else if(e instanceof j){r=new j(e.frozen),e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of Ai(e))Xt(r,on(s,t))}else if(e instanceof O)r=new O(e.a.slice(),!0);else if(e instanceof re){if(e.q){r=D(e.cls,[[],e.q.maxlen===null?null:BigInt(e.q.maxlen)],null),t.set(e,r);for(const s of Ae(e.q))hr(r.q,on(s,t));return r}r=new re(e.cls),t.set(e,r);for(const s of Object.keys(e))s!=="cls"&&s!=="d"&&(r[s]=e[s]);e.args&&(r.args=on(e.args,t))}else return e;if(t.set(e,r),e.d){r.d=new H;for(const s in e.d)r.d[s]=on(e.d[s],t)}return r}ve("copy",e=>{S(e,"copy",t=>(w("copy",t,1,1),Kc(t[0]))),S(e,"deepcopy",t=>(w("deepcopy",t,1,2),on(t[0],t.length>1&&t[1]instanceof $&&t[1].memo?t[1].memo:new Map))),S(e,"replace",(t,n)=>fe(t[0],"__replace__",t.slice(1),n)),e.Error=p.Exception}),ve("keyword",e=>{e.kwlist=Hs.slice(),e.softkwlist=Yl.slice(),S(e,"iskeyword",t=>Hs.includes(t[0])),S(e,"issoftkeyword",t=>Yl.includes(t[0]))}),ve("io",e=>{e.StringIO=Ps("StringIO","_io",!1),e.BytesIO=Ps("BytesIO","_io",!0),e.TextIOWrapper=Rs,e.UnsupportedOperation=p.OSError,e.SEEK_SET=0n,e.SEEK_CUR=1n,e.SEEK_END=2n,S(e,"open",(t,n)=>D(qe.open,t,n))}),ve("os.path",e=>{S(e,"join",t=>t.map(n=>X(n)).reduce((n,r)=>r.startsWith("/")?r:n===""||n.endsWith("/")?n+r:n+"/"+r)),S(e,"exists",t=>h.files.has(X(t[0]))),S(e,"isfile",t=>h.files.has(X(t[0]))),S(e,"isdir",t=>X(t[0])==="/"||X(t[0])==="."),S(e,"basename",t=>X(t[0]).slice(X(t[0]).lastIndexOf("/")+1)),S(e,"dirname",t=>{const n=X(t[0]),r=n.lastIndexOf("/");return r<0?"":n.slice(0,r)||"/"}),S(e,"split",t=>{const n=X(t[0]),r=n.lastIndexOf("/");return new b([r<0?"":n.slice(0,r)||"/",n.slice(r+1)])}),S(e,"splitext",t=>{const n=X(t[0]),r=/^(.*?)(\.[^./]*)?$/.exec(n);return new b([r[1]&&!r[2]?n:r[1],r[2]||""])}),S(e,"abspath",t=>X(t[0]).startsWith("/")?X(t[0]):"/"+X(t[0])),e.sep="/"}),ve("os",e=>{e.path=h.modules["os.path"]||(h.modules["os.path"]=new Be("os.path",Kr["os.path"]())),e.environ=new $,e.sep="/",e.linesep=`
`,e.name="posix",e.curdir=".",e.pardir="..",e.devnull="/dev/null",S(e,"getenv",t=>t.length>1?t[1]:null),S(e,"getcwd",()=>"/"),S(e,"listdir",()=>[...h.files.keys()]),S(e,"cpu_count",()=>1n),S(e,"getpid",()=>4242n),S(e,"urandom",t=>new O(Array.from({length:G(t[0])},()=>Math.floor(Math.random()*256)),!1)),S(e,"remove",t=>{if(!h.files.delete(X(t[0])))throw c("FileNotFoundError",`[Errno 2] No such file or directory: ${Xe(X(t[0]))}`);return null}),S(e,"_exit",t=>Ls(t))});const Mo=Ye("TypeAliasType","typing",{__repr__:e=>e[0].name,__getitem__:e=>new Ze(e[0],e[1]instanceof b?e[1].items:[e[1]]),__or__:e=>new _t([e[0],e[1]]),__ror__:e=>new _t([e[1],e[0]]),__call__:()=>{throw c("TypeError","'typing.TypeAliasType' object is not callable")},__value__:Ie("__value__",e=>e.value===void 0?e.value=e.thunk():e.value),__type_params__:Ie("__type_params__",e=>e.tparams),__parameters__:Ie("__parameters__",e=>e.tparams)});Mo.final=!0;function Yc(e,t,n){const r=Dt(Mo,{name:e,thunk:t,tparams:n,value:void 0});return r.d.__name__=e,r.d.__qualname__=e,r.d.__module__=h.globals.__name__!==void 0?h.globals.__name__:"__main__",r}function Fo(e,t,n){const r=Ut("typing",n).attrs.TypeVar,s=Ot(new H,t,!1,null),i=[];for(const o of e){const a=D(r,[o.name],null);a.d.__infer_variance__=!0,s.vars[o.name]=a,i.push(a)}for(let o=0;o<e.length;o++){const a=e[o],l=i[o];if(a.bound){let f;try{f=A(a.bound,s)}catch(u){if(!(u instanceof ue))throw u;continue}f instanceof b?l.d.__constraints__=f:l.d.__bound__=f}if(a.dflt)try{l.d.__default__=A(a.dflt,s)}catch(f){if(!(f instanceof ue))throw f}}return s.tparams=new b(i),s}const Co=Ye("SimpleNamespace","types",{__init__:(e,t)=>{if(w("SimpleNamespace",e,1,2),e.length>1){const n=new $;ft(n,e[1]);for(const r of n.m.values())e[0].d[X(r[0])]=r[1]}if(t)for(const n in t)e[0].d[n]=t[n];return null},__repr__:e=>St(e[0],`${e[0].cls===Co?"namespace":e[0].cls.name}(`,")",()=>Object.keys(e[0].d).map(t=>`${t}=${U(e[0].d[t])}`).join(", ")),__eq__:e=>e[1]instanceof re&&ce(e[1].cls,Co)?Wr(xn(e[0].d),xn(e[1].d)):Z});ve("types",e=>{Object.assign(e,{SimpleNamespace:Co,FunctionType:p.function,LambdaType:p.function,BuiltinFunctionType:p.builtin_function_or_method,MethodType:p.method,GeneratorType:p.generator,CoroutineType:p.coroutine,ModuleType:p.module,NoneType:p.NoneType,GenericAlias:p.GenericAlias,UnionType:p.UnionType,EllipsisType:p.ellipsis,NotImplementedType:p.NotImplementedType,MappingProxyType:p.dict,CodeType:oi("code")})});function es(e,t){const n=new me(e,()=>{throw c("TypeError",`Cannot instantiate typing.${e}`)});return n.getitem=t||(r=>new Ze(n,r instanceof b?r.items:[r])),n.repr=()=>"typing."+e,n}ve("typing",e=>{const t={List:p.list,Dict:p.dict,Set:p.set,FrozenSet:p.frozenset,Tuple:p.tuple,Type:p.type,Text:p.str};Object.assign(e,t);const n=Ut("_collections",h.line).attrs,r=So();Object.assign(e,{Deque:n.deque,DefaultDict:n.defaultdict,OrderedDict:n.OrderedDict,Counter:null,ChainMap:null});for(const u of["Iterable","Iterator","Generator","Sequence","MutableSequence","Mapping","MutableMapping","Set","MutableSet","Callable","Hashable","Sized","Container","Collection","Reversible","Awaitable","Coroutine","AsyncIterable","AsyncIterator","AsyncGenerator","KeysView","ItemsView","ValuesView","MappingView"])e[u]=r[u];e.AbstractSet=r.Set;const s=Ye("Any","typing",{});s.subhook=()=>!0,e.Any=s,e.Optional=es("Optional",u=>new _t([u,null])),e.Union=es("Union",u=>new _t(u instanceof b?u.items:[u]));for(const u of["Literal","Final","ClassVar","Annotated","Concatenate","Required","NotRequired","ReadOnly","Unpack","TypeGuard","TypeIs"])e[u]=es(u);for(const u of["NoReturn","Never","Self","LiteralString","TypeAlias"])e[u]=es(u);e.TYPE_CHECKING=!1,e.AnyStr=es("AnyStr"),S(e,"cast",u=>u[1]),S(e,"overload",u=>u[0]),S(e,"final",u=>u[0]),S(e,"override",u=>u[0]),S(e,"no_type_check",u=>u[0]),S(e,"runtime_checkable",u=>u[0]),S(e,"assert_never",u=>{throw c("AssertionError",`Expected code to be unreachable, but got: ${U(u[0])}`)}),S(e,"assert_type",u=>u[0]),S(e,"reveal_type",u=>(h.errOut.push(`Runtime type is ${Xe(I(u[0]))}
`),u[0])),S(e,"get_type_hints",u=>u[0]instanceof V?Da(u[0]):new $),S(e,"get_origin",u=>u[0]instanceof Ze?u[0].origin:null),S(e,"get_args",u=>new b(u[0]instanceof Ze||u[0]instanceof _t?u[0].args:[]));const i=Ye("TypeVar","typing",{__init__:(u,_)=>(u[0].d.__name__=u[1],u[0].d.__constraints__=new b(u.slice(2)),u[0].d.__bound__=_&&_.bound!==void 0?_.bound:null,null),__repr__:u=>(u[0].d.__infer_variance__===!0?"":"~")+X(u[0].d.__name__)});e.TypeAliasType=Mo,e.TypeVar=i,e.ParamSpec=i,e.TypeVarTuple=i,S(e,"NewType",u=>{const _=be(u[0],"name"),d=u[1],m=new me(_,g=>g[0]);return m.d=new H,m.d.__supertype__=d,m});const o=Ye("Generic","typing",{});o.onSubclass=u=>{u.generic=!0},o.d.__class_getitem__=new Te(ie("__class_getitem__",u=>{const _=new Ze(u[0],u[1]instanceof b?u[1].items:[u[1]]);return _.mroEntry=u[0],_})),e.Generic=o;const a=Ye("Protocol","typing",{});a.onSubclass=u=>{u.generic=!0},a.d.__class_getitem__=o.d.__class_getitem__,e.Protocol=a;const l=new V("NamedTuple",[p.tuple]);l.mro=Ct(l),l.layout="tuple",l.user=!0,l.module="typing",l.onSubclass=u=>{const _=u.ann||[],d=_.map(y=>y.name),m=[];for(const y of d)if(u.d[y]!==void 0&&!(u.d[y]instanceof yt))m.push(u.d[y]);else if(m.length)throw c("TypeError",`Non-default namedtuple field ${y} cannot follow default field${m.length>1?"s":""} ${d.slice(0,d.indexOf(y)).filter(N=>u.d[N]!==void 0).join(", ")}`);const g=Zs(u.name,d,m,u.module,!1);for(const y in g.d)(u.d[y]===void 0||d.includes(y))&&(u.d[y]=g.d[y]);u.bases=[p.tuple],u.mro=Ct(u),u.slots=new Set},e.NamedTuple=l,l.fast=(u,_)=>{const d=be(u[0],"typename"),m=u.length>1?P(u[1]).map(g=>X(P(g)[0])):_?Object.keys(_):[];return Zs(d,m,[],h.globals.__name__||"__main__",!1)};const f=new V("TypedDict",[p.dict]);f.mro=Ct(f),f.layout="dict",f.user=!0,f.module="typing",f.onSubclass=u=>{u.fast=(_,d)=>{const m=new $;return _r(m,_,d||B,u.name),m},u.bases=[p.dict],u.mro=Ct(u)},f.fast=u=>{const _=new V(be(u[0],"typename"),[p.dict]);return _.mro=Ct(_),_.layout="dict",_.user=!0,f.onSubclass(_),_},e.TypedDict=f}),Le.collections=String.raw`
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
`,Le.functools=String.raw`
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
`,Le.abc=String.raw`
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
`,Le.dataclasses=String.raw`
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
    def __init__(self, default, default_factory, init, repr, hash, compare, metadata, kw_only):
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
        self._field_type = 'field'

    def __repr__(self):
        return (f'Field(name={self.name!r},type={self.type!r},default={self.default!r},'
                f'default_factory={self.default_factory!r},init={self.init!r},repr={self.repr!r},'
                f'hash={self.hash!r},compare={self.compare!r},metadata={self.metadata!r},'
                f'kw_only={self.kw_only!r},_field_type={self._field_type})')

    def __set_name__(self, owner, name):
        pass

def field(*, default=MISSING, default_factory=MISSING, init=True, repr=True,
          hash=None, compare=True, metadata=None, kw_only=MISSING):
    if default is not MISSING and default_factory is not MISSING:
        raise ValueError('cannot specify both default and default_factory')
    return Field(default, default_factory, init, repr, hash, compare, metadata, kw_only)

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
    flds = [f for f in all_fields.values() if f._field_type in ('field', 'initvar')]
    real = [f for f in all_fields.values() if f._field_type == 'field']
    has_post_init = hasattr(cls, '__post_init__')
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
    class_hash = own.get('__hash__', MISSING)
    has_explicit_hash = not (class_hash is MISSING or (class_hash is None and '__eq__' in own))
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
`,Le.enum=String.raw`
__all__ = ['EnumType', 'EnumMeta', 'Enum', 'IntEnum', 'StrEnum', 'Flag', 'IntFlag', 'auto', 'unique', 'verify', 'member', 'nonmember', 'property', 'global_enum', 'ReprEnum']

_auto_null = object()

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
    return (isinstance(obj, (staticmethod, classmethod, property, type)) or callable(obj) and not isinstance(obj, auto)
            or hasattr(type(obj), '__get__') or hasattr(type(obj), '__set__'))

class EnumType(type):
    def __new__(metacls, cls, bases, classdict, **kwds):
        ignore = classdict.get('_ignore_', [])
        if isinstance(ignore, str):
            ignore = ignore.replace(',', ' ').split()
        member_names = []
        members = {}
        body = {}
        for key, value in classdict.items():
            if key in ignore or key == '_ignore_':
                continue
            if isinstance(value, nonmember):
                body[key] = value.value
            elif isinstance(value, member):
                member_names.append(key)
                members[key] = value.value
            elif _is_dunder(key) or _is_sunder(key) or _is_private(cls, key) or _is_descriptor(value):
                body[key] = value
            else:
                if key in members:
                    raise TypeError(f'{key!r} already defined as {members[key]!r}')
                member_names.append(key)
                members[key] = value
        for base in bases:
            if getattr(base, '_member_names_', None):
                raise TypeError(f'<enum {cls!r}> cannot extend {base!r}')
        enum_class = super().__new__(metacls, cls, bases, body, **kwds)
        enum_class._member_names_ = []
        enum_class._member_map_ = {}
        enum_class._value2member_map_ = {}
        enum_class._unhashable_values_ = []
        has_init = False
        if _EnumReady:
            for b in enum_class.__mro__[:-1]:
                if b not in (Enum, IntEnum, StrEnum, Flag, IntFlag, ReprEnum) and '__init__' in b.__dict__:
                    has_init = True
        last_values = []
        for i, name in enumerate(member_names):
            value = members[name]
            if isinstance(value, auto):
                if value.value is _auto_null:
                    value.value = enum_class._generate_next_value_(name, 1, len(last_values), last_values[:])
                value = value.value
            elif isinstance(value, tuple) and any(isinstance(v, auto) for v in value):
                value = tuple(enum_class._generate_next_value_(name, 1, len(last_values), last_values[:]) if isinstance(v, auto) else v for v in value)
            obj = object.__new__(enum_class)
            obj._name_ = name
            obj._value_ = value
            obj.__objclass__ = enum_class
            obj._sort_order_ = i
            if has_init:
                args = value if isinstance(value, tuple) else (value,)
                enum_class.__init__(obj, *args)
            value = obj._value_
            existing = None
            try:
                existing = enum_class._value2member_map_.get(value)
            except TypeError:
                for m in enum_class._unhashable_values_:
                    if m._value_ == value:
                        existing = m
            if existing is not None:
                enum_class._member_map_[name] = existing
            else:
                enum_class._member_names_.append(name)
                enum_class._member_map_[name] = obj
                try:
                    enum_class._value2member_map_[value] = obj
                except TypeError:
                    enum_class._unhashable_values_.append(obj)
            last_values.append(value)
            type.__setattr__(enum_class, name, enum_class._member_map_[name])
        return enum_class

    def __call__(cls, value, names=None, *, module=None, qualname=None, type=None, start=1, boundary=None):
        if names is None:
            return cls.__new__(cls, value)
        return cls._create_(value, names, module=module, qualname=qualname, type=type, start=start)

    def _create_(cls, class_name, names, *, module=None, qualname=None, type=None, start=1):
        bases = (cls,) if type is None else (type, cls)
        if isinstance(names, str):
            names = names.replace(',', ' ').split()
        classdict = {}
        last_values = []
        if isinstance(names, (tuple, list)) and names and isinstance(names[0], str):
            for count, name in enumerate(names):
                value = cls._generate_next_value_(name, start, count, last_values[:])
                last_values.append(value)
                classdict[name] = value
        else:
            items = names.items() if isinstance(names, dict) else names
            for name, value in items:
                classdict[name] = value
        return EnumType.__new__(EnumType, class_name, bases, classdict)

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
        try:
            return value in cls._value2member_map_ or any(m._value_ == value for m in cls._unhashable_values_)
        except TypeError:
            return False

    def __getitem__(cls, name):
        return cls._member_map_[name]

    def __repr__(cls):
        if Flag is not None and issubclass(cls, Flag):
            return f"<flag {cls.__name__!r}>"
        return f"<enum {cls.__name__!r}>"

    @property
    def __members__(cls):
        return dict(cls._member_map_)

EnumMeta = EnumType
_EnumReady = False
Flag = None

class Enum(metaclass=EnumType):
    def __new__(cls, value):
        if type(value) is cls:
            return value
        try:
            return cls._value2member_map_[value]
        except (KeyError, TypeError):
            for m in cls._member_map_.values():
                if m._value_ == value:
                    return m
        result = cls._missing_(value)
        if isinstance(result, cls):
            return result
        if result is None:
            raise ValueError(f'{value!r} is not a valid {cls.__qualname__}')
        raise TypeError(f'error in {cls.__name__}._missing_: returned {result!r} instead of None or a valid member')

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
        return '<%s.%s: %r>' % (self.__class__.__name__, self._name_, self._value_)

    def __str__(self):
        return '%s.%s' % (self.__class__.__name__, self._name_)

    def __format__(self, format_spec):
        return format(str(self), format_spec)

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

    @property
    def name(self):
        return self._name_

    @property
    def value(self):
        return self._value_

class ReprEnum(Enum):
    pass

def _num_method(op):
    def method(self, *args):
        args = [a._value_ if isinstance(a, Enum) else a for a in args]
        return getattr(self._value_, op)(*args)
    return method

class IntEnum(ReprEnum):
    def __str__(self):
        return str(self._value_)

    def __format__(self, format_spec):
        return format(self._value_, format_spec)

    def __eq__(self, other):
        if isinstance(other, Enum):
            other = other._value_
        return self._value_ == other

    def __ne__(self, other):
        return not self == other

    def __hash__(self):
        return hash(self._value_)

    def __lt__(self, other):
        return self._value_ < (other._value_ if isinstance(other, Enum) else other)

    def __le__(self, other):
        return self._value_ <= (other._value_ if isinstance(other, Enum) else other)

    def __gt__(self, other):
        return self._value_ > (other._value_ if isinstance(other, Enum) else other)

    def __ge__(self, other):
        return self._value_ >= (other._value_ if isinstance(other, Enum) else other)

    def __int__(self):
        return self._value_

    def __index__(self):
        return self._value_

    def __float__(self):
        return float(self._value_)

    def __bool__(self):
        return bool(self._value_)

    __add__ = _num_method('__add__')
    __radd__ = _num_method('__radd__')
    __sub__ = _num_method('__sub__')
    __rsub__ = _num_method('__rsub__')
    __mul__ = _num_method('__mul__')
    __rmul__ = _num_method('__rmul__')
    __truediv__ = _num_method('__truediv__')
    __rtruediv__ = _num_method('__rtruediv__')
    __floordiv__ = _num_method('__floordiv__')
    __rfloordiv__ = _num_method('__rfloordiv__')
    __mod__ = _num_method('__mod__')
    __rmod__ = _num_method('__rmod__')
    __pow__ = _num_method('__pow__')
    __rpow__ = _num_method('__rpow__')
    __neg__ = _num_method('__neg__')
    __pos__ = _num_method('__pos__')
    __abs__ = _num_method('__abs__')
    __and__ = _num_method('__and__')
    __or__ = _num_method('__or__')
    __xor__ = _num_method('__xor__')
    __lshift__ = _num_method('__lshift__')
    __rshift__ = _num_method('__rshift__')

class StrEnum(ReprEnum):
    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        return name.lower()

    def __str__(self):
        return self._value_

    def __format__(self, format_spec):
        return format(self._value_, format_spec)

    def __eq__(self, other):
        if isinstance(other, Enum):
            other = other._value_
        return self._value_ == other

    def __ne__(self, other):
        return not self == other

    def __hash__(self):
        return hash(self._value_)

    def __lt__(self, other):
        return self._value_ < (other._value_ if isinstance(other, Enum) else other)

    def __len__(self):
        return len(self._value_)

    def __add__(self, other):
        return self._value_ + (other._value_ if isinstance(other, Enum) else other)

    def __radd__(self, other):
        return other + self._value_

    def __getattr__(self, name):
        if name.startswith('_'):
            raise AttributeError(name)
        return getattr(self._value_, name)

class Flag(Enum):
    @staticmethod
    def _generate_next_value_(name, start, count, last_values):
        if not count:
            return start if start is not None else 1
        high_bit = max(last_values).bit_length() - 1
        return 2 ** (high_bit + 1)

    @classmethod
    def _missing_(cls, value):
        if not isinstance(value, int):
            return None
        pseudo = object.__new__(cls)
        names = [m._name_ for m in cls if m._value_ and (value & m._value_) == m._value_]
        pseudo._name_ = '|'.join(names) if names else None
        pseudo._value_ = value
        cls._value2member_map_[value] = pseudo
        return pseudo

    def _all_bits(self):
        v = 0
        for m in self.__class__:
            v |= m._value_
        return v

    def __or__(self, other):
        if isinstance(other, int) and not isinstance(other, Enum):
            other = self.__class__(other)
        if not isinstance(other, self.__class__):
            return NotImplemented
        return self.__class__(self._value_ | other._value_)

    def __and__(self, other):
        if isinstance(other, int) and not isinstance(other, Enum):
            other = self.__class__(other)
        if not isinstance(other, self.__class__):
            return NotImplemented
        return self.__class__(self._value_ & other._value_)

    def __xor__(self, other):
        if not isinstance(other, self.__class__):
            return NotImplemented
        return self.__class__(self._value_ ^ other._value_)

    __ror__ = __or__
    __rand__ = __and__
    __rxor__ = __xor__

    def __invert__(self):
        return self.__class__(self._all_bits() & ~self._value_)

    def __contains__(self, other):
        if not isinstance(other, self.__class__):
            raise TypeError(f"unsupported operand type(s) for 'in': {type(other).__qualname__!r} and {self.__class__.__qualname__!r}")
        return other._value_ & self._value_ == other._value_

    def __iter__(self):
        return (m for m in self.__class__ if m._value_ and m._value_ & self._value_ == m._value_)

    def __len__(self):
        return len(list(iter(self)))

    def __bool__(self):
        return bool(self._value_)

    def __repr__(self):
        if self._name_ is None:
            return '<%s: %r>' % (self.__class__.__name__, self._value_)
        return '<%s.%s: %r>' % (self.__class__.__name__, self._name_, self._value_)

    def __str__(self):
        if self._name_ is None:
            return '%s(%r)' % (self.__class__.__name__, self._value_)
        return '%s.%s' % (self.__class__.__name__, self._name_)

class IntFlag(Flag):
    def __str__(self):
        return str(self._value_)

    def __format__(self, format_spec):
        return format(self._value_, format_spec)

    def __eq__(self, other):
        if isinstance(other, Enum):
            other = other._value_
        return self._value_ == other

    def __hash__(self):
        return hash(self._value_)

    def __int__(self):
        return self._value_

    def __index__(self):
        return self._value_

_EnumReady = True

def unique(enumeration):
    duplicates = []
    for name, m in enumeration.__members__.items():
        if name != m.name:
            duplicates.append((name, m.name))
    if duplicates:
        alias_details = ', '.join(['%s -> %s' % (alias, name) for (alias, name) in duplicates])
        raise ValueError('duplicate values found in %r: %s' % (enumeration, alias_details))
    return enumeration

def verify(*checks):
    return lambda enumeration: enumeration

def _global_enum_repr(self):
    return '%s.%s' % (self.__class__.__module__.split('.')[-1], self._name_)

def _global_str(self):
    if self._name_ is None:
        return '%s(%r)' % (self.__class__.__name__, self._value_)
    return self._name_

def global_enum(cls, update_str=False):
    cls.__repr__ = _global_enum_repr
    if not issubclass(cls, ReprEnum) or update_str:
        cls.__str__ = _global_str
    return cls

property = property
`,Le.fractions=String.raw`
import math as _math
import sys as _sys

_PyHASH_MODULUS = 2305843009213693951
_PyHASH_INF = 314159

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
                s = numerator.strip().replace('_', '')
                if '/' in s:
                    a, b = s.split('/')
                    numerator = int(a.strip())
                    denominator = int(b.strip())
                    if denominator == 0:
                        raise ZeroDivisionError(f'Fraction({numerator}, 0)')
                else:
                    try:
                        if 'e' in s.lower() or '.' in s:
                            sign = -1 if s.startswith('-') else 1
                            body = s.lstrip('+-')
                            mant, _, exp = body.lower().partition('e')
                            ip, _, fp = mant.partition('.')
                            numerator = int((ip or '0') + fp)
                            denominator = 10 ** len(fp)
                            e = int(exp) if exp else 0
                            if e >= 0:
                                numerator *= 10 ** e
                            else:
                                denominator *= 10 ** -e
                            numerator *= sign
                        else:
                            numerator = int(s)
                            denominator = 1
                    except ValueError:
                        raise ValueError(f'Invalid literal for Fraction: {numerator!r}') from None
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
`,Le.statistics=String.raw`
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

def correlation(x, y):
    n = len(x)
    if len(y) != n:
        raise StatisticsError('correlation requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError('correlation requires at least two data points')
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
`,Le.string=String.raw`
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
`,Le.textwrap=String.raw`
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
`,Le.queue=String.raw`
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
`,Le.contextlib=String.raw`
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
`,Le.numbers=String.raw`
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
`,Le.__future__=String.raw`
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
`,Le.pprint=String.raw`
def pformat(obj, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    return _fmt(obj, indent, width, 0, sort_dicts)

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

def pprint(obj, stream=None, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
    print(pformat(obj, indent, width, depth, sort_dicts=sort_dicts), file=stream)

def pp(obj, *args, sort_dicts=False, **kwargs):
    pprint(obj, *args, sort_dicts=sort_dicts, **kwargs)

def isreadable(obj):
    return True

def saferepr(obj):
    return repr(obj)

class PrettyPrinter:
    def __init__(self, indent=1, width=80, depth=None, stream=None, *, compact=False, sort_dicts=True, underscore_numbers=False):
        self._indent, self._width, self._sort = indent, width, sort_dicts
        self._stream = stream

    def pformat(self, obj):
        return pformat(obj, self._indent, self._width, sort_dicts=self._sort)

    def pprint(self, obj):
        print(self.pformat(obj), file=self._stream)
`,Le.decimal=String.raw`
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
                raise InvalidOperation([InvalidOperation])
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

    def __truediv__(self, other):
        o = Decimal._conv(other)
        if o is None:
            if isinstance(other, float):
                raise TypeError("unsupported operand type(s) for /: 'decimal.Decimal' and 'float'")
            return NotImplemented
        if not o._int and not o._special:
            if not self._int:
                raise InvalidOperation([InvalidOperation])
            raise DivisionByZero([DivisionByZero])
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
        q = abs(self._fraction()) // abs(o._fraction())
        return Decimal(-q if self._sign ^ o._sign else q)

    def __mod__(self, other):
        o = Decimal._conv(other)
        if o is None:
            return NotImplemented
        q = self // o
        return self - o * q

    def __divmod__(self, other):
        return (self // other, self % other)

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
`,Le.calendar=String.raw`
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
`,Le.datetime=String.raw`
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
        raise ValueError(f'year {year} is out of range')
    if not 1 <= month <= 12:
        raise ValueError('month must be in 1..12')
    dim = _days_in_month(year, month)
    if not 1 <= day <= dim:
        raise ValueError(f'day {day} must be in range 1..{dim} for month {month} in year {year}')
    return year, month, day

def _check_time_fields(hour, minute, second, microsecond):
    for name, v, hi in (('hour', hour, 23), ('minute', minute, 59), ('second', second, 59), ('microsecond', microsecond, 999999)):
        _check_int(v)
        if not 0 <= v <= hi:
            raise ValueError(f'{name} must be in 0..{hi}')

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
`,Le.asyncio=String.raw`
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

def run(main, *, debug=None):
    global _loop
    if not iscoroutine(main):
        raise ValueError(f'a coroutine was expected, got {main!r}')
    saved = _loop
    _loop = _Loop()
    try:
        return _loop.run_until_complete(main)
    finally:
        _loop = saved

def ensure_future(aw):
    if isinstance(aw, Future):
        return aw
    get_event_loop()
    if iscoroutine(aw):
        return Task(aw)
    async def _wrap():
        return await aw
    return Task(_wrap())

def create_task(coro, *, name=None):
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

async def wait_for(aw, timeout):
    t = ensure_future(aw)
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

async def wait(aws, *, timeout=None, return_when=ALL_COMPLETED):
    tasks = {ensure_future(a) for a in aws}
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

def as_completed(aws, *, timeout=None):
    pending = [ensure_future(a) for a in aws]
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
`;class ff extends Error{}const uf=e=>e===null||typeof e=="bigint"||typeof e=="number"||typeof e=="string"||typeof e=="boolean"||Array.isArray(e)||e instanceof b||e instanceof $||e instanceof ye||e instanceof j&&!e.cls;function Gt(e,t=120){if(typeof e=="string")return'"'+e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\t/g,"\\t")+'"';if(Array.isArray(e)||e instanceof b){const n=Array.isArray(e)?e:e.items;let r="";for(let s=0;s<n.length;s++){if(r.length>t){r+=", …";break}r+=(s?", ":"")+Gt(n[s],t)}return Array.isArray(e)?`[${r}]`:`(${r}${n.length===1?",":""})`}if(e instanceof j&&!e.frozen&&!e.cls){const n=Ai(e);if(!n.length)return"set()";let r="";for(let s=0;s<n.length;s++){if(r.length>t){r+=", …";break}r+=(s?", ":"")+Gt(n[s],t)}return`{${r}}`}if(e instanceof $){let n="",r=0;for(const[s,i]of e.m.values()){if(n.length>t){n+=", …";break}n+=(r++?", ":"")+Gt(s,t)+": "+Gt(i,t)}return`{${n}}`}return U(e)}function vo(e){switch(e.k){case"BinOp":case"BoolOp":return[e.l,e.r];case"Unary":return[e.e];case"Compare":return[e.first,...e.rest];case"IfExp":return[e.test,e.body,e.orelse];case"List":case"Tuple":case"Set":return e.items;case"Starred":return[e.e];case"NamedExpr":return[e.value];case"Dict":return[...e.keys,...e.vals];case"FStr":return e.parts.filter(t=>typeof t!="string").map(t=>t.e);case"Index":return e.idx.k==="Slice"?[e.obj,e.idx.lo,e.idx.hi,e.idx.step].filter(Boolean):[e.obj,e.idx];case"Attr":return[e.obj];case"Call":return[e.fn,...e.args.map(t=>t.e),...e.kwargs.map(t=>t.e)]}return[]}const cf={or:1,and:2,"|":5,"^":6,"&":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"//":10,"%":10,"@":10,"**":12},Hc=e=>e.replace(/\\/g,"\\\\").replace(/[{}]/g,"$&$&").replace(/"/g,'\\"').replace(/\n/g,"\\n");function kr(e,t){const n=t?t.get(e):void 0;if(n!==void 0)return[n,n[0]==="-"?11:14];const r=(i,o)=>{const[a,l]=kr(i,t);return l<o?`(${a})`:a},s=(i,o)=>{const[a,l]=kr(i,t);return l<o||/^-[\d.]/.test(a)?`(${a})`:a};switch(e.k){case"Num":{const i=Gt(e.v);return[i,i[0]==="-"?11:14]}case"Str":case"Const":return[Gt(e.v),14];case"Imag":return[U(new v(0,e.v)),14];case"Bytes":return[Array.isArray(e.v)?U(new O(e.v,!1)):"b'…'",14];case"Set":return[`{${e.items.map(i=>r(i,1)).join(", ")}}`,14];case"Starred":return["*"+s(e.e,9),9];case"NamedExpr":return[`${e.target.id} := ${r(e.value,1)}`,.4];case"Await":return["await "+s(e.e,14),11];case"Name":return[e.id,14];case"BinOp":{const i=cf[e.op];return e.op==="**"?[`${s(e.l,13)} ** ${s(e.r,11)}`,12]:[`${s(e.l,i)} ${e.op} ${s(e.r,i+1)}`,i]}case"Unary":return e.op==="not"?[`not ${r(e.e,3)}`,3]:[e.op+s(e.e,11),11];case"BoolOp":{const i=cf[e.op];return[`${r(e.l,i)} ${e.op} ${r(e.r,i+1)}`,i]}case"Compare":return[[r(e.first,5),...e.ops.map((i,o)=>`${i} ${r(e.rest[o],5)}`)].join(" "),4];case"IfExp":return[`${r(e.body,1)} if ${r(e.test,1)} else ${r(e.orelse,.5)}`,.5];case"List":return[`[${e.items.map(i=>r(i,1)).join(", ")}]`,14];case"Tuple":return[`(${e.items.map(i=>r(i,1)).join(", ")}${e.items.length===1?",":""})`,14];case"Dict":return[`{${e.keys.map((i,o)=>`${r(i,1)}: ${r(e.vals[o],1)}`).join(", ")}}`,14];case"FStr":return['f"'+e.parts.map(i=>typeof i=="string"?Hc(i):`{${kr(i.e,t)[0]}${i.conv?"!"+i.conv:""}${i.spec?":"+(typeof i.spec=="string"?i.spec:i.spec.map(o=>typeof o=="string"?o:`{${kr(o.e,t)[0]}}`).join("")):""}}`).join("")+'"',14];case"Index":{const i=e.idx,o=i.k==="Slice"?`${i.lo?r(i.lo,1):""}:${i.hi?r(i.hi,1):""}${i.step?":"+r(i.step,1):""}`:r(i,0);return[`${s(e.obj,14)}[${o}]`,14]}case"Attr":return[`${s(e.obj,14)}.${e.name}`,14];case"Call":return[`${r(e.fn,14)}(${[...e.args.map(i=>(i.star?"*":"")+r(i.e,1)),...e.kwargs.map(i=>i.name===null?`**${r(i.e,1)}`:`${i.name}=${r(i.e,1)}`)].join(", ")})`,14]}return["…",14]}const ni=e=>e.k==="Tuple"||e.k==="List"?e.items.map(ni).join(", "):kr(e,null)[0],_f=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Imag"||e.k==="Bytes";function Zc(e,t,n){const r=new Map,s=new Map,i=[],o=()=>{const u=kr(e,r)[0];u!==i[i.length-1]&&i.push(u)},a=u=>{if(s.has(u))return s.get(u);let _=null;return!_f(u)&&!(n&&u===e)&&t.has(u)&&uf(t.get(u))&&!(t.get(u)instanceof ye)&&(_=Gt(t.get(u),60),_.length>(u===e?90:34)&&(_=null)),s.set(u,_),_},l=(u,_)=>{if(!r.has(u)){_(u);for(const d of vo(u))l(d,_)}},f=u=>r.has(u)||_f(u)||!t.has(u)||a(u)===null&&vo(u).every(f);o(),l(e,u=>{u.k==="Name"&&a(u)!==null&&r.set(u,a(u))}),o();for(let u=0;u<24;u++){const _=[];if(l(e,d=>{d.k!=="Name"&&a(d)!==null&&vo(d).every(f)&&_.push(d)}),!_.length)break;for(const d of _)r.set(d,a(d));o()}return i.length>8?[...i.slice(0,2),...i.slice(-6)]:i}function Xc(e,t,n={}){const r=mo(e),s=String(e).replace(/\r\n?/g,`
`).split(`
`),i=Ll(t,{maxSteps:n.maxSteps||3e6,maxMs:n.maxMs||4e3}),o=i.lines,a=[],l=[],f=new Map;let u=null,_=0,d=0;const m=A,g=Mt,y=k=>Array.isArray(k)?k.slice():k,N=(k,Y)=>{const ae=m(k,Y);return u&&u.set(k,y(ae)),ae};function x(){let k=null;for(const Y in i.globals){if(Y.startsWith("__")&&Y.endsWith("__"))continue;const ae=i.globals[Y];if(!uf(ae))continue;const De=f.get(Y),tt=Array.isArray(ae)||ae instanceof $||ae instanceof j;if(De&&!tt&&De.v===ae)continue;const ge=Gt(ae);De&&De.s===ge||(f.set(Y,{v:ae,s:ge}),(k||(k={}))[Y]=[ge,I(ae)])}return k}function T(k){i.out.length>_&&(k.o=i.out.slice(_).join(""),_=i.out.length),i.lineIdx>d&&(k.i=[d,i.lineIdx],d=i.lineIdx);const Y=x();if(Y&&(k.v=Y),l.length&&(k.lp=l[l.length-1]),a.push(k),a.length>4e3)throw new ff;return k}function M(k,Y){for(const ae of Y)ae.o&&(k.o=(k.o||"")+ae.o),ae.i&&(k.i=k.i?[k.i[0],ae.i[1]]:ae.i.slice()),ae.v&&(k.v=Object.assign(k.v||{},ae.v))}function de(k){const Y={ln:k.line,tot:0,s1:a.length,s2:a.length,S:null};return l.push(Y),Y}function Kt(k,Y){if(Y>=5){const ae=a.splice(k.s2,k.s1-k.s2);k.S?(k.S.keep&&(M(k.S,k.S.keep),k.S.keep=null),M(k.S,ae),k.S.n++,k.s1=k.s2):(k.S={k:"skip",ln:k.ln,n:1,keep:ae},a.splice(k.s2,0,k.S),k.s1=k.s2+1)}k.s2=k.s1,k.s1=a.length}function gt(k,Y){k.tot=Y,k.S&&k.S.keep&&a.splice(a.indexOf(k.S),1,...k.S.keep),l.pop()}const An=k=>{for(let Y=k.orelse[0].line;Y>=k.line;Y--)if(/^\s*else\s*:/.test(s[Y-1]||""))return Y;return k.orelse[0].line};function Ge(k,Y,ae){pe(),i.line=k.line;const De=u=new Map,tt=L(A(k.test,Y));u=null;const ge=k.orelse,le=ge.length===1&&ge[0].k==="If"&&/^\s*elif\b/.test(s[ge[0].line-1]||"");return T({k:ae,ln:k.line,res:tt,next:tt?"":le?"elif":ge.length?"else":"",_r:k.test,_v:De}),tt?je(k.body,Y):le?Ge(ge[0],Y,"elif"):ge.length?(T({k:"else",ln:An(k)}),je(ge,Y)):0}function Jc(k,Y){const ae=de(k);for(let De=1;;De++){Kt(ae,De),pe(),i.line=k.line;const tt=u=new Map,ge=L(A(k.test,Y));if(u=null,T({k:"while",ln:k.line,res:ge,it:De,_r:k.test,_v:tt}),!ge){gt(ae,De-1);break}const le=je(k.body,Y);if(le===dn)return gt(ae,De),0;if(le===Pe)return gt(ae,De),Pe}return je(k.orelse,Y)}function Qc(k,Y){pe(),i.line=k.line;const ae=u=new Map,De=W(A(k.iter,Y));u=null;const tt=de(k);let ge=0;for(let Tt=De();Tt!==E;Tt=De()){ge++,Kt(tt,ge),Qe(k.target,Tt,Y);const qo={k:"for",ln:k.line,it:ge,tgt:ni(k.target),val:Gt(Tt,60)};ge===1&&(qo._r=k.iter,qo._v=ae),T(qo);const pf=je(k.body,Y);if(pf===dn)return gt(tt,ge),0;if(pf===Pe)return gt(tt,ge),Pe;pe()}Kt(tt,ge+1);const le={k:"forend",ln:k.line,it:ge+1};return ge===0&&(le._r=k.iter,le._v=ae),T(le),gt(tt,ge),je(k.orelse,Y)}function e_(k,Y){const ae=u=new Map;let De=null,tt;k.k==="AugAssign"&&k.target.k==="Name"&&(tt=Lr(k.target,Y),ae.set(k.target,y(tt)),De={k:"BinOp",op:k.op,l:k.target,r:k.value,line:k.line});let ge;try{ge=g(k,Y)}finally{u=null}const le={k:"expr",ln:k.line,_v:ae};switch(k.k){case"Assign":le.k="set",le.tgt=k.targets.map(ni).join(" = "),le._r=k.value;break;case"AugAssign":le.k="aug",le.tgt=ni(k.target),le.op=k.op,De?(ae.set(De,y(Lr(k.target,Y))),le._r=De,le.old=Gt(tt)):le._r=k.value;break;case"Expr":{const Tt=k.e.k==="Call"?k.e.fn:null;le._r=k.e,le._keep=!0,Tt&&(Tt.k==="Name"&&Tt.id==="print"||Tt.k==="Attr"&&Tt.name==="write")&&(le.k="print",le.na=k.e.args.length);break}case"Import":le.k="import",le.mod=k.names.map(Tt=>Tt.name).join(", ");break;case"ImportFrom":le.k="import",le.mod=k.mod;break;case"Break":le.k="break";break;case"Continue":le.k="continue";break;case"Pass":le.k="pass";break}return T(le),le.i&&(le.k==="set"||le.k==="expr")&&(le.k="read"),ge}const t_=(k,Y)=>k.line?k.k==="If"?Ge(k,Y,"if"):k.k==="While"?Jc(k,Y):k.k==="For"?Qc(k,Y):e_(k,Y):g(k,Y),n_=h;h=i,A=N,Mt=t_;let Do="ok",df=null;try{je(r,Bl(i))}catch(k){k instanceof ff?Do="long":{status:Do,error:df}=Rl(k,i)}finally{A=m,Mt=g,h=n_}for(const k of a)k._r&&(k.st=Zc(k._r,k._v,k._keep)),k.lp&&(k.k==="while"||k.k==="for"||k.k==="forend")&&(k.tot=k.lp.tot),delete k._r,delete k._v,delete k._keep,delete k.lp,delete k.keep;return{status:Do,error:df,steps:a,out:i.out.join(""),lines:o,src:s,ms:dt()-i.t0}}return{compile:mo,execute:zl,run:$c,trace:Xc,tokenize:Dr,PyError:ue,formatValue:cr,pyRepr:U}})();typeof module<"u"&&module.exports&&(module.exports=PyMini);
