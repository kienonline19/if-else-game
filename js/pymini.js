const PyMini=(()=>{"use strict";class de extends Error{constructor(t,n,r){super(n),this.pyType=t,this.line=r||0,this.exc=null,this.args=null}}class or extends Error{}class ki extends Error{}const u=(e,t,n)=>new de(e,t,n),N=Symbol("done");function ne(){}ne.prototype=Object.create(null);const Ni=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);let sa=1;const ia=new WeakMap;function _n(e){let t=ia.get(e);return t===void 0&&(t=sa++,ia.set(e,t)),t}const ar=e=>"0x"+(0x7f3a5c000000+_n(e)*48).toString(16),m=Object.create(null);class b{constructor(t){this.items=t}typ(){return this.cls||m.tuple}}b.prototype.cls=null;class Ee{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}get length(){const{start:t,stop:n,step:r}=this;return r>0n?t<n?(n-t+r-1n)/r:0n:t>n?(t-n-r-1n)/-r:0n}typ(){return m.range}}class ${constructor(){this.m=new Map}typ(){return this.cls||m.dict}}$.prototype.cls=null,$.prototype.d=null;class X{constructor(t){this.m=new Map,this.frozen=!!t,this.t=[null,null,null,null,null,null,null,null],this.mask=7,this.fill=0,this.finger=0}typ(){return this.cls||(this.frozen?m.frozenset:m.set)}}X.prototype.cls=null,X.prototype.d=null;class R{constructor(t,n){this.re=t,this.im=n}typ(){return m.complex}}class C{constructor(t,n){this.a=t,this.mut=!!n}typ(){return this.mut?m.bytearray:m.bytes}}class be{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}typ(){return m.slice}}class Ne{constructor(t,n,r,s,i,o,a){this.name=t,this.qualname=t,this.P=n,this.defaults=r,this.kwdefaults=s,this.body=i,this.parent=o,this.node=a,this.owner=null,this.d=null,this.doc=null}typ(){return m.function}}class ye{constructor(t,n,r){this.name=t,this.fn=n,this.meth=!!r}typ(){return m.builtin_function_or_method}}ye.prototype.dflt=!1,ye.prototype.self=void 0;class Zt{constructor(t,n,r){this.self=t,this.name=n,this.fn=r}typ(){return m.builtin_function_or_method}}class Xe{constructor(t,n){this.self=t,this.f=n}typ(){return m.method}}class xe{constructor(t,n){this.next=t,this.name=n||"iterator"}typ(){return Ti(this.name)}}class Pe{constructor(t,n){this.name=t,this.attrs=n}typ(){return m.module}}class H{constructor(t,n,r,s){this.name=t,this.qualname=t,this.module="builtins",this.bases=n,this.d=r||new ne,this.meta=s||null,this.mro=[this],this.user=!1,this.layout="object",this.fast=null,this.doc=null,this.ann=null}typ(){return this.meta||m.type}get cls(){return this.meta!==null&&this.meta.user?this.meta:null}}class oe{constructor(t){this.cls=t,this.d=new ne}typ(){return this.cls}}class Et{constructor(t,n,r,s){this.fget=t,this.fset=n,this.fdel=r,this.doc=s,this.name=null}typ(){return m.property}}class kt{constructor(t){this.f=t}typ(){return m.staticmethod}}class Ce{constructor(t){this.f=t}typ(){return m.classmethod}}class ws{constructor(t,n){this.start=t,this.obj=n}typ(){return m.super}}class We{constructor(t,n){this.d=t,this.kind=n}typ(){return m["dict_"+this.kind]}}class et{constructor(t,n){this.origin=t,this.args=n}typ(){return m.GenericAlias}}class gt{constructor(t){this.args=t}typ(){return m.UnionType}}class lr{constructor(t,n){this.name=t,this.type=n}typ(){return m[this.type]}}const vr=new lr("Ellipsis","ellipsis"),se=new lr("NotImplemented","NotImplementedType"),Ii=Object.create(null);function Ti(e){return Ii[e]||(Ii[e]=new H(e,[m.object]))}let g=null;const _t=()=>typeof performance<"u"?performance.now():Date.now();function we(){if(++g.steps>g.maxSteps)throw new or;if((g.steps&8191)===0&&_t()-g.t0>g.maxMs)throw new or}function Bt(e){if(!g||!e)return;const t=g.steps;if((g.steps+=e)>g.maxSteps)throw new or;if(t>>13!==g.steps>>13&&_t()-g.t0>g.maxMs)throw new or}function Fe(e){switch(typeof e){case"bigint":return m.int;case"number":return m.float;case"boolean":return m.bool;case"string":return m.str;case"undefined":return m.NoneType}return e===null?m.NoneType:Array.isArray(e)?e.cls||m.list:e.typ()}const T=e=>Fe(e).name,ue=e=>typeof e=="object"&&e!==null&&!!e.cls,Bf=/[\uD800-\uDFFF]/;let Rr="",zr=null,Si="",Ai=null;function Xt(e){if(e.length<2)return null;if(e===Rr)return zr;if(e===Si){const n=Ai;return Si=Rr,Ai=zr,Rr=e,zr=n,n}const t=Bf.test(e)?Array.from(e):null;return Si=Rr,Ai=zr,Rr=e,zr=t,t}const Se=e=>{const t=Xt(e);return t?t.length:e.length};function Pf(e){const t=e[0]==="-"?"-":"+";let n=e.replace(/^[+-]/,"");return n.length<2&&(n="0"+n),t+n}function Jt(e){if(Number.isNaN(e))return"nan";if(e===1/0)return"inf";if(e===-1/0)return"-inf";if(e===0)return Object.is(e,-0)?"-0.0":"0.0";const t=Math.abs(e);if(t>=1e16||t<1e-4){const[r,s]=e.toExponential().split("e");return r+"e"+Pf(s)}let n=String(e);return n.includes(".")||(n+=".0"),n}const jf=/[\p{C}\p{Z}]/u;function oa(e,t){const n=e.codePointAt(0);return e===`
`?"\\n":e==="	"?"\\t":e==="\r"?"\\r":n<32||n===127?"\\x"+n.toString(16).padStart(2,"0"):e===" "?e:t&&n>126||jf.test(e)?n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0"):e}function tt(e,t){const n=e.includes("'")&&!e.includes('"')?'"':"'";let r=n;for(const s of e)s==="\\"?r+="\\\\":s===n?r+="\\"+n:s<" "||s>"~"?r+=oa(s,t):r+=s;return r+n}function Oi(e,t="b"){let n=!1,r=!1;for(const o of e)o===39?r=!0:o===34&&(n=!0);const s=r&&!n?'"':"'";let i=t+s;for(const o of e)o===92?i+="\\\\":o===s.charCodeAt(0)?i+="\\"+s:o===10?i+="\\n":o===13?i+="\\r":o===9?i+="\\t":o<32||o>=127?i+="\\x"+o.toString(16).padStart(2,"0"):i+=String.fromCharCode(o);return i+s}const aa=10n**4290n;function fr(e){const t=g?g.maxDigits:4300;if(t>0&&(e>=aa||e<=-aa)){if(Nt(e)>t*3.33+8)throw u("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);const n=e.toString();if(n.length-(e<0n?1:0)>t)throw u("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);return n}return e.toString()}const $i=new Set;function $t(e,t,n,r){if($i.has(e))return t+"..."+n;$i.add(e);try{return t+r()+n}finally{$i.delete(e)}}function J(e){switch(typeof e){case"bigint":return fr(e);case"number":return Jt(e);case"boolean":return e?"True":"False";case"string":return tt(e);case"undefined":return"None"}if(e===null)return"None";if(e.cls){const t=Oe(e.cls,"__repr__");if(t!==void 0&&!t.dflt)return la(t,e,"__repr__")}return Array.isArray(e)?$t(e,"[","]",()=>e.map(J).join(", ")):bs(e)}function re(e){if(typeof e=="string")return e;if(typeof e=="object"&&e!==null&&e.cls){const t=Oe(e.cls,"__str__");if(t!==void 0&&!t.dflt)return la(t,e,"__str__")}return J(e)}function la(e,t,n){const r=z(e instanceof Ne||e.meth?new Xe(t,e):e,e instanceof Ne||e.meth?[]:[t],null);if(typeof r!="string")throw u("TypeError",`${n} returned non-string (type ${T(r)})`);return r}const Mi=e=>Number.isInteger(e)&&Math.abs(e)<1e16?String(e):Jt(e);function fa(e){const t=Mi(e.im)+"j";return e.re===0&&!Object.is(e.re,-0)?t:"("+Mi(e.re)+(e.im>=0||Number.isNaN(e.im)||Object.is(e.im,0)?"+":"")+t+")"}function bs(e){if(e instanceof b)return $t(e,"(",")",()=>e.items.map(J).join(", ")+(e.items.length===1?",":""));if(e instanceof $)return $t(e,"{","}",()=>[...e.m.values()].map(([t,n])=>J(t)+": "+J(n)).join(", "));if(e instanceof X){const t=e.frozen?"frozenset":"set";if(!e.m.size)return t+"()";const n=$t(e,"{","}",()=>Fs(e).map(J).join(", "));return e.frozen?`frozenset(${n})`:n}return e instanceof R?fa(e):e instanceof Ee?e.step===1n?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`:e instanceof C?e.mut?`bytearray(${Oi(e.a)})`:Oi(e.a):e instanceof be?`slice(${J(e.start)}, ${J(e.stop)}, ${J(e.step)})`:e instanceof Ne?`<function ${e.qualname} at ${ar(e)}>`:e instanceof ye?e.meth?`<method '${e.name}' objects>`:`<built-in function ${e.name}>`:e instanceof Zt?`<built-in method ${e.name} of ${T(e.self)} object at ${ar(e)}>`:e instanceof Xe?`<bound method ${e.f.qualname||e.f.name} of ${J(e.self)}>`:e instanceof Pe?`<module '${e.name}' (built-in)>`:e instanceof H?e.module==="builtins"?`<class '${e.qualname}'>`:`<class '${e.module}.${e.qualname}'>`:e instanceof xe?e.rep?e.rep():`<${e.name} object at ${ar(e)}>`:e instanceof We?$t(e,`dict_${e.kind}([`,"])",()=>Z(e).map(J).join(", ")):e instanceof Et?`<property object at ${ar(e)}>`:e instanceof kt?`<staticmethod(${J(e.f)})>`:e instanceof Ce?`<classmethod(${J(e.f)})>`:e instanceof ws?`<super: <class '${e.start.name}'>, <${T(e.obj)} object>>`:e instanceof et?Ci(e.origin)+"["+e.args.map(Ci).join(", ")+"]":e instanceof gt?e.args.map(Ci).join(" | "):e instanceof lr?e.name:e instanceof oe?`<${e.cls.module==="builtins"?"":e.cls.module+"."}${e.cls.qualname} object at ${ar(e)}>`:typeof e.repr=="function"?e.repr():"<object>"}const Ci=e=>e instanceof H?e.module==="builtins"?e.qualname:e.module+"."+e.qualname:e===null?"None":e===vr?"...":J(e),pe=e=>typeof e=="bigint"||typeof e=="boolean",Je=e=>typeof e=="bigint"||typeof e=="number"||typeof e=="boolean",G=e=>typeof e=="boolean"?e?1n:0n:e,Pt=e=>e<0n?-e:e;function lt(e){if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;const t=Number(e);if(!Number.isFinite(t))throw u("OverflowError","int too large to convert to float");return t}function Nt(e){if(e=Pt(e),e===0n)return 0;const t=e.toString(16);return(t.length-1)*4+(32-Math.clz32(parseInt(t[0],16)))}function xs(e,t){const n=e/t;return e%t!==0n&&e<0n!=t<0n?n-1n:n}function Es(e,t){const n=e%t;return n!==0n&&n<0n!=t<0n?n+t:n}function Vf(e,t){let n=e%t;return n!==0?n<0!=t<0&&(n+=t):n=t<0?-0:0,n}function Uf(e,t){const n=e%t;let r=(e-n)/t;if(n&&t<0!=n<0&&(r-=1),r){const s=Math.floor(r);return r-s>.5?s+1:s}return 0*(e/t)||0*Math.sign(e/t)}function Wf(e,t){const n=Number(e),r=Number(t);if(Math.abs(n)<=9007199254740992&&Math.abs(r)<=9007199254740992)return n/r;const s=e<0n!=t<0n,i=Pt(e),o=Pt(t),a=BigInt(Math.max(0,64-(Nt(i)-Nt(o)))),l=(i<<a)/o,f=(i<<a)%o;let c=Number(l|(f?1n:0n))/2**Number(a);if(!Number.isFinite(c)&&(c=Number(l)*2**-Number(a),!Number.isFinite(c)))throw u("OverflowError","integer division result too large for a float");return s?-c:c}function Gf(e,t){if(t<0n){if(e===0n)throw u("ZeroDivisionError","zero to a negative power");return Math.pow(lt(e),Number(t))}if(e===0n||e===1n)return t===0n?1n:e;if(e===-1n)return t%2n===0n?1n:-1n;if(BigInt(Nt(e))*t>4000000n)throw u("MemoryError","this number would be gigantic (more than a million digits)!");return e**t}function Fi(e,t){const n=t<0n?0:Number(t);if((typeof e=="string"||Array.isArray(e)?e.length:e instanceof C?e.a.length:e.items.length)*n>4e6)throw u("MemoryError","that would be way too long!");if(typeof e=="string")return e.repeat(n);const s=Array.isArray(e)?e:e instanceof C?e.a:e.items,i=[];for(let o=0;o<n;o++)for(const a of s)i.push(a);return e instanceof C?new C(i,e.mut):Array.isArray(e)?i:new b(i)}const ua=e=>e instanceof R?e:new R(lt(e),0);function qi(e,t){return new R(e.re*t.re-e.im*t.im,e.re*t.im+e.im*t.re)}function Di(e,t){const n=Math.abs(t.re),r=Math.abs(t.im);if(n>=r){if(n===0)throw u("ZeroDivisionError","division by zero");const s=t.im/t.re,i=t.re+t.im*s;return new R((e.re+e.im*s)/i,(e.im-e.re*s)/i)}if(r>=n){const s=t.re/t.im,i=t.re*s+t.im;return new R((e.re*s+e.im)/i,(e.im*s-e.re)/i)}return new R(NaN,NaN)}function ca(e,t){if(t.im===0&&Number.isInteger(t.re)&&Math.abs(t.re)<=100){let o=Math.abs(t.re),a=new R(1,0),l=e;for(;o>0;)o&1&&(a=qi(a,l)),o>>=1,o&&(l=qi(l,l));return t.re<0?Di(new R(1,0),a):a}if(t.re===0&&t.im===0)return new R(1,0);if(e.re===0&&e.im===0){if(t.im!==0||t.re<0)throw u("ZeroDivisionError","zero to a negative or complex power");return new R(0,0)}const n=Math.hypot(e.re,e.im),r=Math.atan2(e.im,e.re);let s=Math.pow(n,t.re),i=r*t.re;return t.im!==0&&(s/=Math.exp(r*t.im),i+=t.im*Math.log(n)),new R(s*Math.cos(i),s*Math.sin(i))}function Kf(e,t,n){const r=ua(t),s=ua(n);switch(e){case"+":return new R(r.re+s.re,r.im+s.im);case"-":return new R(r.re-s.re,r.im-s.im);case"*":return qi(r,s);case"/":return Di(r,s);case"**":return ca(r,s)}return se}const _a={"+":"add","-":"sub","*":"mul","/":"truediv","//":"floordiv","%":"mod","**":"pow","@":"matmul","&":"and","|":"or","^":"xor","<<":"lshift",">>":"rshift"};function Ge(e,t,n){const r=typeof t,s=typeof n;if((r==="bigint"||r==="boolean")&&(s==="bigint"||s==="boolean")){const i=G(t),o=G(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0n)throw u("ZeroDivisionError","division by zero");return Wf(i,o);case"//":if(o===0n)throw u("ZeroDivisionError","integer division or modulo by zero");return xs(i,o);case"%":if(o===0n)throw u("ZeroDivisionError","integer modulo by zero");return Es(i,o);case"**":return Gf(i,o);case"&":return r==="boolean"&&s==="boolean"?t&&n:i&o;case"|":return r==="boolean"&&s==="boolean"?t||n:i|o;case"^":return r==="boolean"&&s==="boolean"?t!==n:i^o;case"<<":if(o<0n)throw u("ValueError","negative shift count");if(o>4000000n)throw u("MemoryError","shift too large");return i<<o;case">>":if(o<0n)throw u("ValueError","negative shift count");return i>>o}}else if((r==="number"||r==="bigint"||r==="boolean")&&(s==="number"||s==="bigint"||s==="boolean")){const i=lt(t),o=lt(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0)throw u("ZeroDivisionError","float division by zero");return i/o;case"//":if(o===0)throw u("ZeroDivisionError","float floor division by zero");return Uf(i,o);case"%":if(o===0)throw u("ZeroDivisionError","float modulo by zero");return Vf(i,o);case"**":{if(i===0&&o<0)throw u("ZeroDivisionError","zero to a negative power");if(i<0&&!Number.isInteger(o)&&Number.isFinite(o))return ca(new R(i,0),new R(o,0));const a=Math.pow(i,o);if(!Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o))throw u("OverflowError","(34, 'Numerical result out of range')");return i===1||o===0?1:a}}}else if(r==="string"&&s==="string"&&e==="+")return t+n;return Yf(e,t,n)}function Yf(e,t,n){if(ue(t)||ue(n)){const i=Hf(e,t,n);if(i!==se)return i}const r=typeof t,s=typeof n;switch(e){case"+":if(Array.isArray(t)&&Array.isArray(n))return t.concat(n);if(t instanceof b&&n instanceof b)return new b(t.items.concat(n.items));if(t instanceof C&&n instanceof C)return new C(t.a.concat(n.a),t.mut);if(r==="string")throw u("TypeError",`can only concatenate str (not "${T(n)}") to str`);if(Array.isArray(t))throw u("TypeError",`can only concatenate list (not "${T(n)}") to list`);if(t instanceof b)throw u("TypeError",`can only concatenate tuple (not "${T(n)}") to tuple`);break;case"*":{const i=r==="string"||Array.isArray(t)||t instanceof b||t instanceof C,o=s==="string"||Array.isArray(n)||n instanceof b||n instanceof C;if(i&&pe(n))return Fi(t,G(n));if(o&&pe(t))return Fi(n,G(t));if(i&&!(n instanceof R)&&!ue(n))throw u("TypeError",`can't multiply sequence by non-int of type '${T(n)}'`);if(o&&!(t instanceof R)&&!ue(t))throw u("TypeError",`can't multiply sequence by non-int of type '${T(t)}'`);break}case"%":if(r==="string")return bl(t,n);if(t instanceof C)return new C(Array.from(bl(Ae(t.a),n,!0),i=>i.charCodeAt(0)&255),t.mut);break;case"|":case"&":case"-":case"^":{const i=ur(t),o=ur(n);if(i&&o)return ru(e,i,o,t instanceof X?t.frozen:!1);if(e==="|"&&t instanceof $&&n instanceof $){const a=Ln(t);for(const l of n.m.values())ce(a,l[0],l[1]);return a}if(e==="|"&&da(t)&&da(n))return new gt([...t instanceof gt?t.args:[t],...n instanceof gt?n.args:[n]]);break}}if(t instanceof R&&(Je(n)||n instanceof R)||n instanceof R&&Je(t)){const i=Kf(e,t,n);if(i!==se)return i;throw u("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${T(t)}' and '${T(n)}'`)}throw u("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${T(t)}' and '${T(n)}'`)}const da=e=>e instanceof H||e===null||e instanceof gt||e instanceof et;function ur(e){if(e instanceof X)return e;if(e instanceof We&&e.kind!=="values"){const t=new X(!1);return pr(t,e),t}return null}function Hf(e,t,n){const r="__"+_a[e]+"__",s="__r"+_a[e]+"__",i=Fe(t),o=Fe(n),a=i.user?D(i,r):void 0;let l=o!==i&&o.user?D(o,s):void 0;if(l!==void 0&&a!==void 0&&he(o,i)){const f=v(l,n,[t]);if(f!==se)return f;l=void 0}if(a!==void 0){const f=v(a,t,[n]);if(f!==se)return f}if(l!==void 0){const f=v(l,n,[t]);if(f!==se)return f}return se}function cr(e,t){const n=typeof t;if(e==="not")return!V(t);if(e==="-"){if(n==="bigint"||n==="number")return-t;if(n==="boolean")return t?-1n:0n;if(t instanceof R)return new R(-t.re,-t.im)}else if(e==="+"){if(Je(t))return G(t);if(t instanceof R)return t}else if(pe(t))return~G(t);if(ue(t)){const r=D(t.cls,e==="-"?"__neg__":e==="+"?"__pos__":"__invert__");if(r!==void 0)return v(r,t,[])}throw u("TypeError",`bad operand type for unary ${e}: '${T(t)}'`)}function je(e,t){if(e===t)return!0;const n=typeof e,r=typeof t;return n==="object"&&e!==null||r==="object"&&t!==null?Zf(e,t):n==="string"||r==="string"?!1:Je(e)&&Je(t)?G(e)==G(t):!1}function dn(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n]&&!je(e[n],t[n]))return Bt(n),!1;return Bt(e.length),!0}function Zf(e,t){if(ue(e)||ue(t)){const n=Li("==",e,t);if(n!==se)return V(n)}if(Array.isArray(e))return Array.isArray(t)&&dn(e,t);if(e instanceof b)return t instanceof b&&dn(e.items,t.items);if(e instanceof $){if(!(t instanceof $)||e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=dt(t,n[0]);if(r===void 0||r!==n[1]&&!je(n[1],r))return!1}return!0}if(e instanceof X||e instanceof We){const n=ur(e),r=ur(t);return!n||!r?e instanceof We&&t instanceof We&&e.kind==="values"?e===t:!1:n.m.size===r.m.size&&mn(n,r)}if(e instanceof Ee){if(!(t instanceof Ee))return!1;const n=e.length;return n!==t.length?!1:n===0n||e.start===t.start&&(n===1n||e.step===t.step)}if(e instanceof R||t instanceof R){const n=e instanceof R?e:Je(e)?new R(lt(e),0):null,r=t instanceof R?t:Je(t)?new R(lt(t),0):null;return!!n&&!!r&&n.re===r.re&&n.im===r.im}return e instanceof C?t instanceof C&&dn(e.a,t.a):e instanceof be?t instanceof be&&je(e.start,t.start)&&je(e.stop,t.stop)&&je(e.step,t.step):e instanceof Xe?t instanceof Xe&&e.self===t.self&&e.f===t.f:e instanceof Zt?t instanceof Zt&&e.self===t.self&&e.name===t.name:e instanceof et?t instanceof et&&e.origin===t.origin&&dn(e.args,t.args):!1}const Xf={"<":">",">":"<","<=":">=",">=":"<=","==":"==","!=":"!="},pa={"<":"__lt__",">":"__gt__","<=":"__le__",">=":"__ge__","==":"__eq__","!=":"__ne__"};function Li(e,t,n){const r=Fe(t),s=Fe(n),i=pa[e],o=pa[Xf[e]];let a=s.user?D(s,o):void 0;if(a!==void 0&&s!==r&&he(s,r)){const f=v(a,n,[t]);if(f!==se)return f;a=void 0}const l=r.user?D(r,i):void 0;if(l!==void 0){const f=v(l,t,[n]);if(f!==se)return f}if(a!==void 0){const f=v(a,n,[t]);if(f!==se)return f}if(e==="!="&&l===void 0){const f=r.user?D(r,"__eq__"):void 0;if(f!==void 0){const c=v(f,t,[n]);if(c!==se)return!V(c)}}return se}function Jf(e,t){if(ue(e)||ue(t)){const n=Li("!=",e,t);if(n!==se)return V(n)}return!je(e,t)}function ks(e,t,n){return e==="<"?t<n:e==="<="?t<=n:e===">"?t>n:t>=n}function _r(e,t,n){const r=typeof t,s=typeof n;return(r==="bigint"||r==="number")&&(s==="bigint"||s==="number")||r==="string"&&s==="string"?ks(e,t,n):Je(t)&&Je(n)?ks(e,G(t),G(n)):Qf(e,t,n)}function Qf(e,t,n){if(ue(t)||ue(n)){const i=Li(e,t,n);if(i!==se)return V(i)}if(Array.isArray(t)&&Array.isArray(n))return Fn(e,t,n);if(t instanceof b&&n instanceof b)return Fn(e,t.items,n.items);if(t instanceof C&&n instanceof C)return Fn(e,t.a,n.a);const r=t instanceof X||t instanceof We&&t.kind!=="values"?ur(t):null,s=r&&(n instanceof X||n instanceof We&&n.kind!=="values")?ur(n):null;if(r&&s){const i=r.m.size,o=s.m.size;switch(e){case"<=":return i<=o&&mn(r,s);case"<":return i<o&&mn(r,s);case">=":return i>=o&&mn(s,r);case">":return i>o&&mn(s,r)}}throw u("TypeError",`'${e}' not supported between instances of '${T(t)}' and '${T(n)}'`)}function Fn(e,t,n){const r=Math.min(t.length,n.length);for(let s=0;s<r;s++)if(t[s]!==n[s]&&!je(t[s],n[s]))return _r(e,t[s],n[s]);return ks(e,t.length,n.length)}function Ns(e,t){return e===t?!0:typeof e==typeof t&&(typeof e=="bigint"||typeof e=="number")&&e===t}function qn(e,t){if(typeof e=="string"){if(typeof t!="string")throw u("TypeError",`'in <string>' requires string as left operand, not ${T(t)}`);return e.includes(t)}if(e!==null&&typeof e=="object"&&e.cls){const n=D(e.cls,"__contains__");if(n!==void 0)return V(v(n,e,[t]));if(D(e.cls,"__iter__")!==void 0||e instanceof oe)return Is(e,t)}if(Array.isArray(e))return ma(e,t);if(e instanceof b)return ma(e.items,t);if(e instanceof $)return Os(e,t);if(e instanceof X)return Cs(e,t);if(e instanceof Ee){if(!Je(t))return Is(e,t);let n=G(t);if(typeof n=="number"){if(!Number.isInteger(n))return!1;n=BigInt(n)}const{start:r,stop:s,step:i}=e;return(i>0n?n<r||n>=s:n>r||n<=s)?!1:(n-r)%i===0n}if(e instanceof We){if(e.kind==="keys")return Os(e.d,t);if(e.kind==="items"){if(!(t instanceof b)||t.items.length!==2)return!1;const n=dt(e.d,t.items[0]);return n!==void 0&&je(n,t.items[1])}return Is(e,t)}if(e instanceof C){if(pe(t))return e.a.includes(Number(G(t)));if(t instanceof C)return Ae(e.a).includes(Ae(t.a));throw u("TypeError",`a bytes-like object is required, not '${T(t)}'`)}return Is(e,t)}function ma(e,t){for(let n=0;n<e.length;n++)if(e[n]===t||je(t,e[n]))return Bt(n),!0;return Bt(e.length),!1}function Is(e,t){const n=Q(e);for(let r=n();r!==N;r=n())if(we(),r===t||je(t,r))return!0;return!1}function Br(e,t,n){switch(e){case"==":return je(t,n);case"!=":return Jf(t,n);case"in":return qn(n,t);case"not in":return!qn(n,t);case"is":return Ns(t,n);case"is not":return!Ns(t,n)}return _r(e,t,n)}function V(e){switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0;case"undefined":return!1}if(e===null)return!1;if(e.cls){const t=D(e.cls,"__bool__");if(t!==void 0){const r=v(t,e,[]);if(typeof r!="boolean")throw u("TypeError",`__bool__ should return bool, returned ${T(r)}`);return r}if(D(e.cls,"__len__")!==void 0)return ht(e)>0n}return Array.isArray(e)?e.length>0:e instanceof b?e.items.length>0:e instanceof $||e instanceof X?e.m.size>0:e instanceof Ee?e.length>0n:e instanceof R?e.re!==0||e.im!==0:e instanceof C?e.a.length>0:e instanceof We?e.d.m.size>0:!0}let pn=0,Qt=0;const Ts=(1n<<61n)-1n;function Pr(e){Qt=e>>>0,pn=Math.floor(e/4294967296)>>>0}function vi(e){const t=BigInt.asUintN(64,e);Qt=Number(t&0xffffffffn),pn=Number(t>>32n)}const jr=()=>BigInt.asIntN(64,BigInt(pn)<<32n|BigInt(Qt));function Ri(e){let t=Pt(e)%Ts;return e<0n&&(t=-t),t===-1n?-2n:t}const nt=new DataView(new ArrayBuffer(8));function zi(e){nt.setFloat64(0,e);const t=nt.getUint32(0),n=nt.getUint32(4),r=t>>>20&2047;let s=BigInt(t&1048575)*4294967296n+BigInt(n);return r&&(s+=1n<<52n),[e<0?-s:s,(r||1)-1075]}function Bi(e){if(Number.isInteger(e))return Math.abs(e)<9007199254740992?BigInt(e===-1?-2:e):Ri(BigInt(e));if(!Number.isFinite(e))return Number.isNaN(e)?0n:e>0?314159n:-314159n;const[t,n]=zi(e);let r=Pt(t)%Ts*((1n<<BigInt((n%61+61)%61))%Ts)%Ts;return e<0&&(r=-r),r===-1n?-2n:r}function ha(e){let t=2166136261,n=2538058380;for(let r=0;r<e.length;r++){const s=e.charCodeAt(r);t=Math.imul(t^s,16777619),n=Math.imul(n^s,1540483477),n^=n>>>15}Qt=t>>>0,pn=n>>>0,Qt===4294967295&&pn===4294967295&&(Qt=4294967294)}let Pi=0,ji=0;function ga(e,t,n,r){const s=t&65535,i=t>>>16,o=r&65535,a=r>>>16,l=s*a+i*o,f=s*o+l%65536*65536;ji=f>>>0,Pi=i*a+Math.floor(l/65536)+Math.floor(f/4294967296)+Math.imul(e,r)+Math.imul(t,n)>>>0}function Ss(e){let t=668265263,n=374761413;for(let i=0;i<e.length;i++){Vi(e[i]),ga(pn,Qt,3266489917,668265295);const o=n+ji;n=o>>>0,t=t+Pi+(o>4294967295?1:0)>>>0;const a=(t<<31|n>>>1)>>>0,l=(n<<31|t>>>1)>>>0;ga(a,l,2654435761,2246822535),t=Pi,n=ji}const r=(375633078^e.length)>>>0,s=n+r;n=s>>>0,t=t+668265263+(s>4294967295?1:0)>>>0,t===4294967295&&n===4294967295&&(t=0,n=1546275796),pn=t,Qt=n}function eu(e){const t=(1n<<64n)-1n,n=s=>(s^89869747n^s<<16n&t)*3644798167n&t;let r=0n;for(const s of e.m.values())r^=n(BigInt(s[1])<<32n|BigInt(s[2]));return r^=(BigInt(e.m.size)+1n)*1927868237n&t,r^=r>>11n^r>>25n,r=r*69069n+907133923n&t,r===t&&(r=590923713n),BigInt.asIntN(64,r)}function Vi(e){switch(typeof e){case"bigint":if(e>=-9007199254740991n&&e<=9007199254740991n){const t=Number(e);Pr(t===-1?-2:t);return}vi(Ri(e));return;case"boolean":Pr(e?1:0);return;case"number":if(Number.isInteger(e)&&Math.abs(e)<9007199254740992){Pr(e===-1?-2:e);return}vi(Bi(e));return;case"string":ha(e);return;case"undefined":Pr(4238894112);return}if(e===null){Pr(4238894112);return}if(e instanceof b&&!(e.cls&&D(e.cls,"__hash__")!==void 0)){Ss(e.items);return}vi(Dn(e))}function Dn(e){if(typeof e!="object"||e===null||e instanceof b&&!e.cls)return Vi(e),jr();if(e.cls){const t=Oe(e.cls,"__hash__");if(t===null)throw u("TypeError",`unhashable type: '${T(e)}'`);if(t!==void 0&&!t.dflt){let n=v(t,e,[]);if(!pe(n))throw u("TypeError","__hash__ method should return an integer");return n=G(n),n>=-(2n**63n)&&n<2n**63n&&n!==-1n?n:Ri(n)}if(D(e.cls,"__eq__")!==void 0)throw u("TypeError",`unhashable type: '${T(e)}'`);if(e instanceof b)return Ss(e.items),jr()}if(Array.isArray(e)||e instanceof $||e instanceof X&&!e.frozen||e instanceof C&&e.mut||e instanceof be)throw u("TypeError",`unhashable type: '${T(e)}'`);if(e instanceof X)return eu(e);if(e instanceof R){const t=(1n<<64n)-1n;let n=BigInt.asUintN(64,Bi(e.re))+1000003n*BigInt.asUintN(64,Bi(e.im))&t;return n=BigInt.asIntN(64,n),n===-1n?-2n:n}return e instanceof C?(ha(Ae(e.a)),jr()):e instanceof Ee?(Ss([e.length,e.start,e.step]),jr()):BigInt(_n(e))*1000003n%2305843009213693951n}const As=Symbol("custom");function Ui(e){switch(typeof e){case"bigint":return e;case"string":return e.charCodeAt(0)===0?"\0"+e:e;case"boolean":return e?1n:0n;case"number":return Number.isInteger(e)?BigInt(e):"\0f"+e;case"undefined":return"\0N"}return e===null?"\0N":e instanceof b&&!e.cls?ya(e.items):tu(e)}function ya(e){let t="\0t";for(let n=0;n<e.length;n++){const r=Ui(e[n]);if(typeof r=="bigint")t+="i"+r+";";else if(typeof r=="string")t+="s"+r.length+":"+r;else return As}return t}function tu(e){if(e.cls){const t=Oe(e.cls,"__hash__");if(t===null)throw u("TypeError",`unhashable type: '${T(e)}'`);return t!==void 0&&!t.dflt||D(e.cls,"__eq__")!==void 0?(Dn(e),As):e instanceof b?ya(e.items):"\0o"+_n(e)}if(Array.isArray(e)||e instanceof $||e instanceof X&&!e.frozen||e instanceof C&&e.mut||e instanceof be)throw u("TypeError",`unhashable type: '${T(e)}'`);if(e instanceof X){const t=[];for(const n of e.m.values()){const r=n[4];if(typeof r=="symbol")return As;t.push(typeof r=="bigint"?"i"+r+";":"s"+r.length+":"+r)}return"\0F"+t.sort().join("")}if(e instanceof R)return e.im===0?Ui(e.re):"\0c"+e.re+","+e.im;if(e instanceof C)return"\0b"+Ae(e.a);if(e instanceof Ee){const t=e.length;return"\0r"+t+(t===0n?"":t===1n?","+e.start:","+e.start+","+e.step)}return e instanceof Xe?"\0m"+_n(e.self)+","+_n(e.f):"\0o"+_n(e)}function nu(e,t,n){const r="\0h"+Dn(t)+"#",s=e.hc||(e.hc=new Map),i=s.has(r)?s.get(r):-1;let o=-1;for(let a=0;a<=i;a++){const l=e.get(r+a);if(l===void 0){o<0&&(o=a);continue}if(l[0]===t||je(l[0],t))return r+a}return n?(o<0&&(o=i+1,s.set(r,o)),r+o):null}function Mt(e,t,n){const r=Ui(t);return r===As?nu(e,t,n):r}function dt(e,t){const n=e.m.get(Mt(e.m,t,!1));return n===void 0?void 0:n[1]}function Os(e,t){return e.m.has(Mt(e.m,t,!1))}function ce(e,t,n){const r=Mt(e.m,t,!0),s=e.m.get(r);s!==void 0?s[1]=n:e.m.set(r,[t,n])}function dr(e,t){const n=Mt(e.m,t,!1);return n!==null&&e.m.delete(n)}function Ln(e){const t=new $;for(const n of e.m.values())ce(t,n[0],n[1]);return t}function Vr(e){const t=new $;for(const[n,r]of e)ce(t,n,r);return t}const jt={dummy:!0};function wa(e,t,n,r){let s=r&t,i=n,o=r,a=-1;for(;;){const l=s+9<=t?s+9:s;for(let f=s;f<=l;f++){const c=e[f];if(c===null)return a>=0?a:f;c===jt&&a<0&&(a=f)}o=(o>>>5|i<<27)>>>0,i>>>=5,s=s*5+1+o&t}}function $s(e,t){let n=8;for(;n<=t;)n*=2;const r=e.t,s=new Array(n).fill(null),i=n-1;for(let o=0;o<r.length;o++){const a=r[o];if(a!==null&&a!==jt){const l=wa(s,i,a[1],a[2]);s[l]=a,a[3]=l}}e.t=s,e.mask=i,e.fill=e.m.size}function ba(e,t,n,r,s){const i=wa(e.t,e.mask,r,s),o=e.t[i]===jt,a=[t,r,s,i,n];e.t[i]=a,e.m.set(n,a),o||(e.fill++,e.fill*5>=e.mask*3&&$s(e,e.m.size>5e4?e.m.size*2:e.m.size*4))}function en(e,t){const n=Mt(e.m,t,!0);return e.m.has(n)?!1:(Vi(t),ba(e,t,n,pn,Qt),!0)}function Ms(e,t){const n=typeof t[4]=="string"&&t[4].startsWith("\0h")?Mt(e.m,t[0],!0):t[4];return e.m.has(n)?!1:(ba(e,t[0],n,t[1],t[2]),!0)}const Cs=(e,t)=>e.m.has(Mt(e.m,t,!1));function Wi(e,t){return e.m.has(typeof t[4]=="string"&&t[4].startsWith("\0h")?Mt(e.m,t[0],!1):t[4])}function Gi(e,t){const n=e.m.get(t);return n===void 0?!1:(e.t[n[3]]=jt,e.m.delete(t),!0)}const Ki=(e,t)=>Gi(e,Mt(e.m,t,!1));function Ur(e){e.m.clear(),e.t=[null,null,null,null,null,null,null,null],e.mask=7,e.fill=0}function Wr(e){const t=[];for(const n of e.t)n!==null&&n!==jt&&t.push(n);return t}const Fs=e=>Wr(e).map(t=>t[0]);function Gr(e,t){const n=t.m.size;if(!(t===e||n===0)){if((e.fill+n)*5>=e.mask*3&&$s(e,(e.m.size+n)*2),e.fill===0&&e.mask===t.mask&&t.fill===n&&!t.m.hc){for(let r=0;r<=t.mask;r++){const s=t.t[r];if(s!==null){const i=[s[0],s[1],s[2],r,s[4]];e.t[r]=i,e.m.set(s[4],i)}}e.fill=n;return}for(let r=0;r<=t.mask;r++){const s=t.t[r];s!==null&&s!==jt&&Ms(e,s)}}}function pr(e,t){if(t instanceof X){Gr(e,t);return}if(t instanceof $){const r=t.m.size;(e.fill+r)*5>=e.mask*3&&$s(e,(e.m.size+r)*2);for(const s of t.m.values())en(e,s[0]);return}const n=Q(t);for(let r=n();r!==N;r=n())we(),en(e,r)}function Vt(e,t){const n=new X(t);return Gr(n,e),n}function vn(e,t){const n=new X(t);return pr(n,e),n}function mn(e,t){for(const n of e.m.values())if(!Wi(t,n))return!1;return!0}function Kr(e,t,n){const r=new X(n);if(e===t)return Vt(e,n);if(t instanceof X){let i=e,o=t;if(o.m.size>i.m.size){const a=i;i=o,o=a}for(const a of Wr(o))Wi(i,a)&&Ms(r,a);return r}const s=Q(t);for(let i=s();i!==N&&!(Cs(e,i)&&(en(r,i),r.m.size>=e.m.size));i=s());return r}function qs(e,t){if(e===t){Ur(e);return}if(t instanceof X){const n=t.m.size>>3>e.m.size?Kr(e,t,!1):t;for(const r of Wr(n))Gi(e,typeof r[4]=="string"&&r[4].startsWith("\0h")?Mt(e.m,r[0],!1):r[4])}else{const n=Q(t);for(let r=n();r!==N;r=n())Ki(e,r)}e.fill-e.m.size>e.mask>>2&&$s(e,e.m.size>5e4?e.m.size*2:e.m.size*4)}function xa(e,t,n){const r=t instanceof X||t instanceof $?t.m.size:-1;if(r<0||e.m.size>>2>r){const o=Vt(e,n);return qs(o,t),o}const s=new X(n),i=t instanceof X?t:vn(t,!1);for(const o of Wr(e))Wi(i,o)||Ms(s,o);return s}function Ds(e,t){if(e===t){Ur(e);return}const n=t instanceof X?t:vn(t,!1);for(const r of Wr(n)){const s=typeof r[4]=="string"&&r[4].startsWith("\0h")?Mt(e.m,r[0],!1):r[4];Gi(e,s)||Ms(e,r)}}function ru(e,t,n,r){switch(e){case"|":{const s=Vt(t,r);return Gr(s,n),s}case"&":return Kr(t,n,r);case"-":return xa(t,n,r);case"^":{const s=Vt(n,r);return Ds(s,t),s}}return se}function su(e){if(!e.m.size)throw bt("pop from an empty set");let t=e.finger&e.mask;for(;e.t[t]===null||e.t[t]===jt;)t++,t>e.mask&&(t=0);const n=e.t[t];return e.t[t]=jt,e.m.delete(n[4]),e.finger=t+1,n[0]}function Ea(e,t){if(!t||e.length<3){const r=new X(!1);for(const s of e)en(r,s);return r}const n=new X(!0);for(const r of e)en(n,r);return Vt(n,!1)}function Q(e){if(Array.isArray(e)&&!e.cls){let t=0;return()=>t<e.length?e[t++]:N}if(typeof e=="string"){const t=Xt(e);let n=0;return t?()=>n<t.length?t[n++]:N:()=>n<e.length?e[n++]:N}if(e!==null&&typeof e=="object"){if(e.cls){const t=iu(e);if(t)return t}if(Array.isArray(e)){let t=0;return()=>t<e.length?e[t++]:N}if(e instanceof b){const t=e.items;let n=0;return()=>n<t.length?t[n++]:N}if(e instanceof Ee){let t=e.start;const{stop:n,step:r}=e;if(r===1n&&t>=-9007199254740991n&&n<=9007199254740991n){let s=Number(t);const i=Number(n);return()=>s<i?BigInt(s++):N}return r>0n?()=>{if(t<n){const s=t;return t+=r,s}return N}:()=>{if(t>n){const s=t;return t+=r,s}return N}}if(e instanceof xe)return e.next;if(e instanceof He)return()=>qu(e);if(e instanceof $)return Yi(e.m,0,"dictionary");if(e instanceof X){const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw u("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==jt)return s[0]}return N}}if(e instanceof We)return Yi(e.d.m,e.kind==="keys"?0:e.kind==="values"?1:2,"dictionary");if(e instanceof C){const t=e.a;let n=0;return()=>n<t.length?BigInt(t[n++]):N}if(e instanceof H&&e.iterMembers){const t=e.iterMembers();let n=0;return()=>n<t.length?t[n++]:N}}throw u("TypeError",`'${T(e)}' object is not iterable`)}function Yi(e,t,n){const r=e.values(),s=e.size;return()=>{if(e.size!==s)throw u("RuntimeError",`${n} changed size during iteration`);const i=r.next();return i.done?N:t===0?i.value[0]:t===1?i.value[1]:new b([i.value[0],i.value[1]])}}function iu(e){const t=D(e.cls,"__iter__");if(t!==void 0){const n=v(t,e,[]);if(n===e&&!D(e.cls,"__next__"))throw u("TypeError",`iter() returned non-iterator of type '${T(n)}'`);if(!ue(n))return Q(n);const r=D(n.cls,"__next__");if(r===void 0)throw u("TypeError",`iter() returned non-iterator of type '${T(n)}'`);return()=>{try{return v(r,n,[])}catch(s){if(s instanceof de&&Xr(s))return N;throw s}}}if(e instanceof oe){const n=D(e.cls,"__getitem__");if(n!==void 0){let r=0n;return()=>{try{return v(n,e,[r++])}catch(s){if(s instanceof de&&(Ye(s,m.IndexError)||Xr(s)))return N;throw s}}}throw u("TypeError",`'${T(e)}' object is not iterable`)}return null}function Z(e){if(Array.isArray(e)&&!e.cls)return e.slice();if(e instanceof b&&!e.cls)return e.items.slice();const t=Q(e),n=[];for(let r=t();r!==N;r=t())we(),n.push(r);return n}function hn(e){return Array.isArray(e)&&!e.cls?e:e instanceof b&&!e.cls?e.items:Z(e)}function Ls(e){const t=hn(e);return(Array.isArray(e)&&!e.cls||e instanceof b&&!e.cls)&&Bt(t.length),t}const Ae=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode.apply(null,e.slice(n,n+8192));return t},ka=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),ou=["**=","//=",">>=","<<=","..."],au=["**","//","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","@=","->","<<",">>",":=","<>"],lu="+-*/%<>=()[]{},:.;@&|^~!",Na=/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y,vs=/[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/y,Ia=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),fu=new Set(["<",">","==",">=","<=","!="]),uu={BULLET:"•","DEGREE SIGN":"°","EM DASH":"—","EN DASH":"–","HORIZONTAL ELLIPSIS":"…","NO-BREAK SPACE":" ","MULTIPLICATION SIGN":"×","DIVISION SIGN":"÷","PLUS-MINUS SIGN":"±",INFINITY:"∞","SQUARE ROOT":"√","NOT EQUAL TO":"≠","LESS-THAN OR EQUAL TO":"≤","GREATER-THAN OR EQUAL TO":"≥","ALMOST EQUAL TO":"≈","GREEK SMALL LETTER PI":"π","GREEK SMALL LETTER ALPHA":"α","GREEK SMALL LETTER BETA":"β","GREEK SMALL LETTER THETA":"θ","GREEK CAPITAL LETTER DELTA":"Δ","GREEK CAPITAL LETTER SIGMA":"Σ","GREEK CAPITAL LETTER OMEGA":"Ω","MICRO SIGN":"µ","COPYRIGHT SIGN":"©","REGISTERED SIGN":"®","TRADE MARK SIGN":"™","EURO SIGN":"€","POUND SIGN":"£","YEN SIGN":"¥","CENT SIGN":"¢","SECTION SIGN":"§","PILCROW SIGN":"¶","MIDDLE DOT":"·","CHECK MARK":"✓","HEAVY CHECK MARK":"✔","BALLOT X":"✗","BLACK STAR":"★","WHITE STAR":"☆","BLACK HEART SUIT":"♥",SNOWMAN:"☃","WHITE SMILING FACE":"☺","RIGHTWARDS ARROW":"→","LEFTWARDS ARROW":"←","UPWARDS ARROW":"↑","DOWNWARDS ARROW":"↓","FULL BLOCK":"█","LIGHT SHADE":"░","BOX DRAWINGS LIGHT HORIZONTAL":"─","BOX DRAWINGS LIGHT VERTICAL":"│","LATIN SMALL LETTER E WITH ACUTE":"é","LATIN SMALL LETTER A WITH GRAVE":"à","LATIN SMALL LETTER N WITH TILDE":"ñ","LATIN SMALL LETTER SHARP S":"ß","GRINNING FACE":"😀","THUMBS UP SIGN":"👍",FIRE:"🔥",SPARKLES:"✨","PARTY POPPER":"🎉",ROCKET:"🚀","RED APPLE":"🍎","ROBOT FACE":"🤖",SPACE:" ","LINE FEED":`
`,"CHARACTER TABULATION":"	",NULL:"\0",SNAKE:"🐍","HEAVY BLACK HEART":"❤"};function Rs(e,t,n){const r=o=>u("SyntaxError",`(unicode error) can't decode ${o}`,n);let s="";for(let o=0;o<e.length;o++){const a=e[o];if(a!=="\\"){if(t&&a.charCodeAt(0)>127)throw u("SyntaxError","bytes can only contain ASCII literal characters",n);s+=a;continue}const l=e[++o];switch(l){case`
`:break;case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"\\":s+="\\";break;case"'":s+="'";break;case'"':s+='"';break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"x":{const f=e.substr(o+1,2);if(!/^[0-9a-fA-F]{2}$/.test(f))throw r("a truncated \\xXX escape");s+=String.fromCharCode(parseInt(f,16)),o+=2;break}case"u":case"U":{if(t){s+="\\"+l;break}const f=l==="u"?4:8,c=e.substr(o+1,f);if(!new RegExp(`^[0-9a-fA-F]{${f}}$`).test(c))throw r(`a truncated \\${l} escape`);const _=parseInt(c,16);if(_>1114111)throw r("an illegal Unicode character");s+=String.fromCodePoint(_),o+=f;break}case"N":{if(t){s+="\\N";break}const f=/^\{([^}]*)\}/.exec(e.slice(o+1));if(!f)throw r("a malformed \\N character escape");const c=uu[f[1].toUpperCase()];if(c===void 0)throw r(`the character name '${f[1]}' (this game knows only common names)`);s+=c,o+=f[0].length;break}default:if(l>="0"&&l<="7"){let f=o,c=0;for(;f<e.length&&f<o+3&&e[f]>="0"&&e[f]<="7";)c=c*8+(e.charCodeAt(f++)-48);s+=String.fromCharCode(c),o=f-1;break}s+="\\"+(l===void 0?"":l)}}if(!t)return s;const i=[];for(let o=0;o<s.length;o++)i.push(s.charCodeAt(o)&255);return i}function Ta(e){return String(e).replace(/\r\n?/g,`
`).replace(/\t/g,"    ").replace(/ /g," ").replace(/[“”]/g,'"').replace(/[‘’]/g,"'")}function Yr(e){e=Ta(e),e.endsWith(`
`)||(e+=`
`);const t=[],n=[0],r=[],s=e.length;let i=0,o=1,a=!0,l=0;const f=(y,E,k=o)=>t.push({type:y,value:E,line:k,p:l,q:i}),c=(y,E=o)=>u("SyntaxError",y,E),_=y=>u("SyntaxError","unterminated string literal (a closing quote is missing)",y);function d(){const y=e[i],E=e.substr(i,3)===y+y+y;for(i+=E?3:1;;){if(i>=s)throw _(o);const k=e[i];if(k==="\\"){i+=2;continue}if(E?e.substr(i,3)===y+y+y:k===y){i+=E?3:1;return}if(k===`
`){if(!E)throw _(o);o++}i++}}function h(y){const E=e[i],k=e.substr(i,3)===E+E+E,M=o,F=y.includes("r"),W=y.includes("f"),Ie=y.includes("b");i+=k?3:1;const Mn=i;let Dr=0,un;for(;;){if(i>=s)throw _(M);const ve=e[i];if(Dr>0){if(ve==='"'||ve==="'"){d();continue}ve==="{"||ve==="["||ve==="("?Dr++:ve==="}"||ve==="]"||ve===")"?Dr--:ve===`
`&&o++,i++;continue}if(k?e.substr(i,3)===E+E+E:ve===E){un=e.slice(Mn,i),i+=k?3:1;break}if(ve===`
`){if(!k)throw _(M);o++}if(ve==="\\"){e[i+1]===`
`&&o++,i+=2;continue}if(W&&ve==="{"){if(e[i+1]==="{"){i+=2;continue}Dr=1}else if(W&&ve==="}"&&e[i+1]==="}"){i+=2;continue}i++}W?f("FSTR",{text:un,raw:F,at:Mn},M):Ie?f("BYTES",F?Array.from(un,ve=>ve.charCodeAt(0)&255):Rs(un,!0,M),M):f("STR",F?un:Rs(un,!1,M),M)}for(;i<s;){if(a){a=!1;let F=0,W=i;for(;W<s&&(e[W]===" "||e[W]==="\f");)e[W]===" "&&F++,W++;if(W>=s){i=W;break}if(e[W]===`
`||e[W]==="#"){for(;W<s&&e[W]!==`
`;)W++;i=W+1,o++,a=!0;continue}if(e[W]==="\\"&&e[W+1]===`
`)i=W;else{const Ie=n[n.length-1];if(F>Ie)n.push(F),f("INDENT",F);else if(F<Ie){for(;F<n[n.length-1];)n.pop(),f("DEDENT",F);if(F!==n[n.length-1])throw u("IndentationError","unindent does not match any outer indentation level",o)}i=W;continue}}l=i;const y=e[i];if(y===`
`){r.length===0&&(f("NEWLINE",""),a=!0),i++,o++;continue}if(y===" "||y==="\f"){i++;continue}if(y==="#"){for(;i<s&&e[i]!==`
`;)i++;continue}if(y==="\\"){if(e[i+1]===`
`){i+=2,o++;continue}throw c("unexpected character after line continuation character")}if(y>="0"&&y<="9"||y==="."&&e[i+1]>="0"&&e[i+1]<="9"){Na.lastIndex=i;const F=Na.exec(e)[0];i+=F.length;const W=F.replace(/_/g,"");if((e[i]==="j"||e[i]==="J")&&!/[A-Za-z0-9_]/.test(e[i+1]||"")&&!/^0[xob]/i.test(W)){i++,f("IMAG",parseFloat(W));continue}vs.lastIndex=i;const Ie=vs.exec(e);if(Ie&&Ie.index===i&&!ka.has(Ie[0]))throw c(`invalid number '${F}${Ie[0]}' — did you forget a * between ${F} and ${Ie[0]}?`);if(/^0[xob]/i.test(W)){if(W.length<3)throw c(`invalid number '${F}'`);f("NUM",BigInt(W))}else if(/[.eE]/.test(W))f("NUM",parseFloat(W));else{if(W.length>1&&W[0]==="0"&&/[1-9]/.test(W))throw c("leading zeros in numbers are not allowed (write 7 instead of 07)");f("NUM",BigInt(W))}continue}if(/[A-Za-z_À-￿]/.test(y)){vs.lastIndex=i;const F=vs.exec(e)[0],W=e[i+F.length];if((W==='"'||W==="'")&&/^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(F)){i+=F.length,h(F.toLowerCase());continue}i+=F.length,f(ka.has(F)?"KW":"NAME",F);continue}if(y==='"'||y==="'"){h("");continue}let E=null;const k=e.substr(i,3),M=e.substr(i,2);if(ou.includes(k)?E=k:au.includes(M)?E=M:lu.includes(y)&&(E=y),!E)throw c(y==="$"||y==="?"||y==="`"?`invalid character '${y}' — Python doesn't use it`:`invalid character '${y}' in your code`);if(E==="<>")throw c("invalid syntax — use != for 'not equal'");if(E==="!")throw c("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");if("([{".includes(E))r.push({ch:E,line:o});else if(")]}".includes(E)){const F=r.pop(),W={")":"(","]":"[","}":"{"}[E];if(!F)throw c(`unmatched '${E}' — there is no opening bracket for it`);if(F.ch!==W)throw c(`closing bracket '${E}' does not match opening bracket '${F.ch}'${F.line!==o?" on line "+F.line:""}`)}i+=E.length,f("OP",E)}if(r.length){const y=r[r.length-1];throw u("SyntaxError",`'${y.ch}' was never closed`,y.line)}const x=t[t.length-1];for(x&&x.type!=="NEWLINE"&&x.type!=="DEDENT"&&f("NEWLINE","");n.length>1;)n.pop(),f("DEDENT",0);return f("EOF",""),t}function Sa(e,t,n){let r=0;for(;t<e.length;t++){const s=e[t];if(s==='"'||s==="'"){const i=e.substr(t,3)===s+s+s;for(t+=i?3:1;t<e.length&&!(i?e.substr(t,3)===s+s+s:e[t]===s);)t+=e[t]==="\\"?2:1;i&&(t+=2);continue}if("([{".includes(s))r++;else if(r>0&&")]}".includes(s))r--;else if(r===0&&n(s,t))return t}return-1}function Aa(e,t,n,r){const s=[];let i=0,o="";const a=()=>{o&&(s.push(t?o:Rs(o,!1,n)),o="")};for(;i<e.length;){const l=e[i];if(l==="\\"&&!t){if(e[i+1]==="N"&&e[i+2]==="{"){const f=e.indexOf("}",i);o+=e.slice(i,f+1),i=f+1;continue}o+=e.substr(i,2),i+=2;continue}if(l==="{"){if(e[i+1]==="{"){o+="{",i+=2;continue}const f=Sa(e,i+1,F=>F==="}");if(f<0)throw u("SyntaxError","f-string: expecting '}'",n);const c=e.slice(i+1,f);let _=Sa(c,0,(F,W)=>F===":"||F==="!"&&c[W+1]!=="=");_<0&&(_=c.length);let d=c.slice(0,_),h=c.slice(_),x="",y="",E=_;if(h[0]==="!"){if(x=h[1],!"rsa".includes(x||"?"))throw u("SyntaxError","f-string: invalid conversion character (use !r, !s or !a)",n);h=h.slice(2),E+=2}h[0]===":"&&(y=h.slice(1),E++);let k="";const M=/^(.*[^=!<>])=(\s*)$/s.exec(d);if(M&&(k=d,d=M[1],!x&&!y&&(x="r")),!d.trim())throw u("SyntaxError","f-string: empty expression not allowed",n);k&&(o+=k),a(),s.push({e:Oa(d,n,r+i+1),conv:x,spec:y.includes("{")?Aa(y,t,n,r+i+1+E):t?y:Rs(y,!1,n)}),i=f+1}else if(l==="}"){if(e[i+1]==="}"){o+="}",i+=2;continue}throw u("SyntaxError","f-string: single '}' is not allowed",n)}else o+=l,i++}return a(),s}function Oa(e,t,n){const r=Yr("("+e+")");for(const o of r)o.line=t,o.p+=n-1,o.q+=n-1;const s=new mr(r),i=s.parseStarList(!0);if(s.tok.type!=="NEWLINE"&&s.tok.type!=="EOF")throw u("SyntaxError","f-string: invalid expression",t);return i.p=n+e.length-e.trimStart().length,i.q=n+e.trimEnd().length,i}const $a=new Set(["Def","Lambda","Class","Comp"]);function gn(e){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){let n=!1;for(const r of e)gn(r)&&(n=!0);return n}if(e.k==="Yield"||e.k==="YieldFrom"||e.k==="Await")return gn(e.e),e.y=!0,!0;if(e.k==="Comp"){let n=!1;for(const r of e.gens)r.isAsync&&(n=!0),gn(r.iter)&&(n=!0),gn(r.ifs)&&(n=!0);return gn(e.elt)&&(n=!0),e.value&&gn(e.value)&&(n=!0),n&&e.kind!=="gen"?(e.y=!0,!0):!1}if($a.has(e.k))return!1;let t=(e.k==="With"||e.k==="For")&&e.isAsync===!0;for(const n in e){if(n==="line"||n==="k"||n==="y")continue;const r=e[n];r&&typeof r=="object"&&gn(r)&&(t=!0)}return t&&e.k&&(e.y=!0),t}class mr{constructor(t){this.toks=t,this.i=0,this.loops=0,this.fns=[]}get tok(){return this.toks[this.i]}peek(t=1){return this.toks[Math.min(this.i+t,this.toks.length-1)]}next(){return this.toks[this.i++]}isOp(t){const n=this.tok;return n.type==="OP"&&n.value===t}isKw(t){const n=this.tok;return n.type==="KW"&&n.value===t}isName(t){const n=this.tok;return n.type==="NAME"&&n.value===t}isCompFor(){return this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for"}eatOp(t){return this.isOp(t)?(this.i++,!0):!1}eatKw(t){return this.isKw(t)?(this.i++,!0):!1}fail(t,n=this.tok){return u("SyntaxError",t,n.line)}span(t,n){return t.p=n,t.q=this.toks[this.i-1].q,t}expectOp(t,n){if(!this.eatOp(t))throw this.fail(n||`expected '${t}'`)}expectName(t="a name"){const n=this.tok;if(n.type==="NAME")return this.i++,n.value;throw n.type==="KW"?this.fail(`'${n.value}' is a Python keyword, so it can't be used as a name`):this.fail(`expected ${t} here`)}curFunc(){for(let t=this.fns.length-1;t>=0;t--)if(this.fns[t].kind!=="class")return this.fns[t];return null}describe(t){return t.type==="NEWLINE"?"the end of the line":t.type==="EOF"?"the end of the program":t.type==="STR"||t.type==="FSTR"||t.type==="BYTES"?"a string":t.type==="NUM"||t.type==="IMAG"?`the number ${t.value}`:`'${t.value}'`}unexpected(){const t=this.tok;return t.type==="INDENT"?u("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line):t.type==="OP"&&t.value==="="?this.fail("invalid syntax — '=' stores a value; to compare two things use '=='"):t.type==="NAME"||t.type==="NUM"||t.type==="STR"||t.type==="FSTR"?this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`):this.fail(`invalid syntax near ${this.describe(t)}`)}parseProgram(){const t=[];for(;this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}t.push(...this.parseStatement())}return t}parseStatement(){const t=this.tok;if(t.type==="INDENT")throw u("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line);if(t.type==="OP"&&t.value==="@")return[this.parseDecorated()];if(t.type==="KW")switch(t.value){case"if":return[this.parseIf()];case"while":return[this.parseWhile()];case"for":return[this.parseFor(!1)];case"def":return[this.parseDef([],!1)];case"class":return[this.parseClass([])];case"try":return[this.parseTry()];case"with":return[this.parseWith(!1)];case"async":{const n=this.peek();if(n.type==="KW"&&n.value==="def")return this.i++,[this.parseDef([],!0)];if(n.type==="KW"&&(n.value==="for"||n.value==="with")){const r=this.curFunc();if(!r||!r.async)throw this.fail(`'async ${n.value}' can only be used inside an 'async def' function`);return this.i++,[n.value==="for"?this.parseFor(!0):this.parseWith(!0)]}throw this.fail("'async' must be followed by def, for or with")}case"elif":case"else":throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);case"except":case"finally":throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`)}return t.type==="NAME"&&t.value==="match"&&this.isMatchStmt()?[this.parseMatch()]:this.parseSimpleLine()}isMatchStmt(){const t=this.peek();if((t.type==="NEWLINE"||t.type==="OP"&&"=.,)]}:".includes(t.value)&&t.value!=="("&&t.value!=="["&&t.value!=="{")&&!(t.type==="OP"&&(t.value==="("||t.value==="["||t.value==="{"||t.value==="-")))return!1;let n=this.i+1;for(;n<this.toks.length&&this.toks[n].type!=="NEWLINE"&&this.toks[n].type!=="EOF";)n++;const r=this.toks[n-1],s=this.toks[n+1],i=this.toks[n+2];return!!(r&&r.type==="OP"&&r.value===":"&&s&&s.type==="INDENT"&&i&&i.type==="NAME"&&i.value==="case")}parseSimpleLine(){const t=[this.parseSmall()];for(;this.eatOp(";")&&!(this.tok.type==="NEWLINE"||this.tok.type==="EOF");)t.push(this.parseSmall());if(this.tok.type==="NEWLINE")this.i++;else if(this.tok.type!=="EOF")throw this.unexpected();return t}dotted(t){let n=this.expectName(t);for(;this.eatOp(".");)n+="."+this.expectName(t);return n}parseSmall(){const t=this.tok,n=t.line;if(t.type==="KW")switch(t.value){case"pass":return this.i++,{k:"Pass",line:n};case"break":case"continue":if(this.i++,!this.loops)throw this.fail(`'${t.value}' can only be used inside a loop`,t);return{k:t.value==="break"?"Break":"Continue",line:n};case"return":{if(this.i++,!this.curFunc()||this.fns[this.fns.length-1].kind==="class")throw this.fail("'return' can only be used inside a function (def)",t);return{k:"Return",value:this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";")?null:this.parseStarList(!1),line:n}}case"global":case"nonlocal":{if(this.i++,t.value==="nonlocal"&&!this.curFunc())throw this.fail("nonlocal declaration not allowed at module level",t);const i=[this.expectName()];for(;this.eatOp(",");)i.push(this.expectName());return{k:t.value==="global"?"Global":"Nonlocal",names:i,line:n}}case"import":{this.i++;const i=[];do{const o=this.dotted("a module name"),a=this.eatKw("as")?this.expectName():null;i.push({name:o,as:a})}while(this.eatOp(","));return{k:"Import",names:i,line:n}}case"from":{this.i++;let i=0;for(;this.isOp(".")||this.isOp("...");)i+=this.tok.value.length,this.i++;const o=this.isKw("import")?"":this.dotted("a module name");if(!this.eatKw("import"))throw this.fail("expected 'import' (like: from math import sqrt)");const a=[];if(this.eatOp("*"))a.push({name:"*",as:null});else{const l=this.eatOp("(");do{if(l&&this.isOp(")"))break;const f=this.expectName(),c=this.eatKw("as")?this.expectName():null;a.push({name:f,as:c})}while(this.eatOp(","));l&&this.expectOp(")")}return{k:"ImportFrom",mod:o,level:i,names:a,line:n}}case"raise":{if(this.i++,this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Raise",exc:null,cause:null,line:n};const i=this.parseTest(),o=this.eatKw("from")?this.parseTest():null;return{k:"Raise",exc:i,cause:o,line:n}}case"del":{this.i++;const i=[];do{if(this.tok.type==="NEWLINE"||this.isOp(";"))break;const o=this.parseOr();this.checkDel(o),i.push(o)}while(this.eatOp(","));if(!i.length)throw this.fail("'del' needs something to delete (like: del a[0])");return{k:"Del",targets:i,line:n}}case"assert":{this.i++;const i=this.parseTest(),o=this.eatOp(",")?this.parseTest():null;return{k:"Assert",test:i,msg:o,line:n}}}if(t.type==="NAME"&&t.value==="type"&&this.peek().type==="NAME"&&this.peek(2).type==="OP"&&(this.peek(2).value==="="||this.peek(2).value==="[")){this.i++;const i=this.expectName(),o=this.isOp("[")?this.parseTypeParams():null;return this.expectOp("="),{k:"TypeAlias",name:i,tparams:o,value:this.parseTest(),line:n}}if(t.type==="NAME"&&t.value==="print"&&["STR","NAME","NUM","FSTR"].includes(this.peek().type))throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");const r=this.isKw("yield")?this.parseYield():this.parseStarList(!1);if(this.isOp("=")){const i=[r];for(;this.eatOp("=");)i.push(this.isKw("yield")?this.parseYield():this.parseStarList(!1));const o=i.pop();for(const a of i)this.checkTarget(a,!1,!0);if(o.k==="Starred")throw u("SyntaxError","can't use a starred expression here",o.line);return{k:"Assign",targets:i,value:o,line:n}}if(this.isOp(":")){if(r.k!=="Name"&&r.k!=="Attr"&&r.k!=="Index")throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");this.i++;const i=this.parseTest(),o=this.eatOp("=")?this.isKw("yield")?this.parseYield():this.parseStarList(!1):null;return{k:"AnnAssign",target:r,ann:i,value:o,line:n}}const s=this.tok;if(s.type==="OP"&&Ia.has(s.value))return this.i++,this.checkTarget(r,!0),{k:"AugAssign",target:r,op:s.value.slice(0,-1),value:this.isKw("yield")?this.parseYield():this.parseStarList(!1),line:n};if(r.k==="Starred")throw u("SyntaxError","can't use a starred expression here",r.line);return{k:"Expr",e:r,line:n}}parseTypeParams(){this.expectOp("[");const t=[],n=new Set;for(;!this.isOp("]");){const r=this.eatOp("**")?"**":this.eatOp("*")?"*":"",s=this.expectName("a type parameter name");if(n.has(s))throw this.fail(`duplicate type parameter '${s}'`);n.add(s);const i={name:s,kind:r,bound:null,dflt:null};if(this.eatOp(":")){if(r)throw this.fail(`cannot use bound with ${r==="*"?"TypeVarTuple":"ParamSpec"}`);i.bound=this.parseTest()}if(this.eatOp("=")&&(r==="*"&&this.isOp("*")&&this.i++,i.dflt=this.parseTest()),t.push(i),!this.eatOp(","))break}if(!t.length)throw this.fail("Type parameter list cannot be empty");return this.expectOp("]","expected ']' to close the type parameters"),t}checkTarget(t,n,r){if(t.k==="Name"||t.k==="Index"||t.k==="Attr"){if(t.k==="Name"&&t.id==="__debug__")throw u("SyntaxError","cannot assign to __debug__",t.line);return}if(!n&&(t.k==="Tuple"||t.k==="List")){let s=0;for(const i of t.items)if(i.k==="Starred"){if(++s>1)throw u("SyntaxError","multiple starred expressions in assignment",t.line);this.checkTarget(i.e)}else this.checkTarget(i);return}throw t.k==="Starred"?u("SyntaxError","a starred assignment target must be in a list or tuple (like: a, *b = ...)",t.line):t.k==="Call"?u("SyntaxError","can't assign to a function call — did you mean '==' to compare?",t.line):t.k==="Num"||t.k==="Str"||t.k==="FStr"||t.k==="Bytes"||t.k==="Imag"||t.k==="Const"&&r?u("SyntaxError","can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)",t.line):t.k==="Const"?u("SyntaxError",`cannot assign to ${t.v===null?"None":t.v===!0?"True":t.v===!1?"False":"Ellipsis"}`,t.line):t.k==="Compare"?u("SyntaxError","can't assign to a comparison — did you mean '==' to compare?",t.line):n&&(t.k==="Tuple"||t.k==="List")?u("SyntaxError","'+=' and the like work on one variable at a time",t.line):u("SyntaxError","can't assign to this expression — maybe you meant '==' to compare?",t.line)}checkDel(t){if(!(t.k==="Name"||t.k==="Index"||t.k==="Attr")){if(t.k==="Tuple"||t.k==="List"){t.items.forEach(n=>this.checkDel(n));return}throw u("SyntaxError","can't delete this — 'del' works on names, items like a[0], and attributes",t.line)}}expectColon(t){if(!this.eatOp(":"))throw this.isOp("=")?this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)"):this.fail(`expected ':' at the end of the '${t}' line`)}parseBlock(t,n){if(this.expectColon(t),this.tok.type==="NEWLINE"){if(this.i++,this.tok.type!=="INDENT")throw u("IndentationError",`expected an indented block after '${t}' on line ${n} (add 4 spaces at the start of the next line)`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}r.push(...this.parseStatement())}return this.tok.type==="DEDENT"&&this.i++,r}return this.parseSimpleLine()}parseIf(){const t=this.next(),n=t.line;if(this.isOp(":"))throw this.fail(`the '${t.value}' needs a condition before the ':' (like: ${t.value} x > 0:)`);const r=this.parseNamed(),s=this.parseBlock(t.value,n);let i=[];if(this.isKw("elif"))i=[this.parseIf()];else if(this.isKw("else")){const o=this.next().line;if(!this.isOp(":"))throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");i=this.parseBlock("else",o)}return{k:"If",test:r,body:s,orelse:i,line:n}}parseLoopBody(t,n){this.loops++;try{return this.parseBlock(t,n)}finally{this.loops--}}parseLoopElse(){if(!this.isKw("else"))return[];const t=this.next().line;return this.parseBlock("else",t)}parseWhile(){const t=this.next().line;if(this.isOp(":"))throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");const n=this.parseNamed(),r=this.parseLoopBody("while",t);return{k:"While",test:n,body:r,orelse:this.parseLoopElse(),line:t}}parseFor(t){const n=this.next().line,r=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");const s=this.parseStarList(!1),i=this.parseLoopBody("for",n);return{k:"For",target:r,iter:s,body:i,orelse:this.parseLoopElse(),isAsync:t,line:n}}parseTargetList(){const t=[this.parseTargetItem()];let n=!1;for(;this.isOp(",")&&(n=!0,this.i++,!(this.isKw("in")||this.isOp("=")));)t.push(this.parseTargetItem());if(!n){if(t[0].k==="Starred")throw u("SyntaxError","a starred target must be in a list or tuple",t[0].line);return t[0]}const r={k:"Tuple",items:t,line:t[0].line};return this.checkTarget(r),r}parseTargetItem(){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseTargetItem(),line:n}}if(this.isOp("(")||this.isOp("[")){const n=this.tok.value,r=n==="("?")":"]",s=this.next().line,i=[];let o=!1;for(;!this.isOp(r)&&(i.push(this.parseTargetItem()),!!this.eatOp(","));)o=!0;if(this.expectOp(r),n==="("&&!o&&i.length===1)return i[0];const a={k:n==="("?"Tuple":"List",items:i,line:s};return this.checkTarget(a),a}const t=this.parseAtomExpr();return this.checkTarget(t),t}parseParams(t,n){const r={args:[],posonly:0,vararg:null,kwonly:[],kwarg:null},s=new Set,i=f=>{if(s.has(f))throw this.fail(`duplicate parameter '${f}' in the function definition`);s.add(f)},o=f=>{n&&this.eatOp(":")&&(this.isOp("*")&&this.i++,(r.ann||(r.ann=[])).push({name:f,e:this.parseTest()}))};let a=!1,l=!1;for(;!this.isOp(t);){if(r.kwarg)throw this.fail("nothing can come after **kwargs");if(this.eatOp("/")){if(a||r.posonly||!r.args.length)throw this.fail("'/' must come after at least one parameter and before '*'");r.posonly=r.args.length}else if(this.eatOp("**"))r.kwarg=this.expectName("a parameter name"),i(r.kwarg),o(r.kwarg);else if(this.eatOp("*")){if(a)throw this.fail("'*' can appear only once among the parameters");a=!0,this.tok.type==="NAME"&&(r.vararg=this.next().value,i(r.vararg),o(r.vararg))}else{const f=this.expectName("a parameter name");i(f),o(f);let c=null;if(this.eatOp("=")&&(c=this.parseTest()),a)r.kwonly.push({name:f,def:c});else{if(c)l=!0;else if(l)throw this.fail("a parameter without a default value cannot follow one with a default value");r.args.push({name:f,def:c})}}if(!this.eatOp(","))break}if(a&&!r.vararg&&!r.kwonly.length)throw this.fail("a bare '*' must be followed by keyword-only parameters");return r}parseDef(t,n){const r=this.next().line,s=this.expectName("a function name"),i=this.isOp("[")?this.parseTypeParams():null;this.expectOp("(","expected '(' after the function name");const o=this.parseParams(")",!0);this.expectOp(")","expected ')' to close the parameter list"),this.eatOp("->")&&(o.ann||(o.ann=[])).push({name:"return",e:this.parseTest()});const a=this.loops,l={kind:"def",gen:!1,async:n};this.loops=0,this.fns.push(l);let f;try{f=this.parseBlock("def",r)}finally{this.loops=a,this.fns.pop()}const c={k:"Def",name:s,params:o,body:f,decorators:t,isGen:l.gen,isAsync:n,line:r,doc:Ma(f),tparams:i};return(l.gen||n)&&gn(f),c}parseClass(t){const n=this.next().line,r=this.expectName("a class name"),s=this.isOp("[")?this.parseTypeParams():null;let i=[],o=[];if(this.eatOp("(")){const f=this.parseCallArgs(n);i=f.args,o=f.kwargs}const a=this.loops;this.loops=0,this.fns.push({kind:"class"});let l;try{l=this.parseBlock("class",n)}finally{this.loops=a,this.fns.pop()}return{k:"Class",name:r,bases:i,keywords:o,body:l,decorators:t,line:n,doc:Ma(l),tparams:s}}parseDecorated(){const t=[];for(;this.isOp("@");){if(this.i++,t.push(this.parseNamed()),this.tok.type!=="NEWLINE")throw this.fail("expected a new line after the decorator");for(;this.tok.type==="NEWLINE";)this.i++}if(this.isKw("def"))return this.parseDef(t,!1);if(this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="def")return this.i++,this.parseDef(t,!0);if(this.isKw("class"))return this.parseClass(t);throw this.fail("a decorator (@...) must be followed by 'def' or 'class'")}parseTry(){const t=this.next().line,n=this.parseBlock("try",t),r=[];let s=[],i=[],o=!1;for(;this.isKw("except");){const a=this.next().line,l=this.eatOp("*");let f=null,c=null;if(this.isOp(":"))o=!0;else{if(o)throw this.fail("a plain 'except:' must be the last one");if(f=this.parseTest(),this.isOp(",")){const _=[f];for(;this.eatOp(",");)_.push(this.parseTest());f={k:"Tuple",items:_,line:a}}this.eatKw("as")&&(c=this.expectName())}r.push({type:f,name:c,body:this.parseBlock("except",a),line:a,star:l})}if(this.isKw("else")){if(!r.length)throw this.fail("an 'else' after 'try' needs an 'except' before it");const a=this.next().line;s=this.parseBlock("else",a)}if(this.isKw("finally")){const a=this.next().line;i=this.parseBlock("finally",a)}if(!r.length&&!i.length)throw this.fail("expected 'except' or 'finally' after the 'try' block");return{k:"Try",body:n,handlers:r,orelse:s,finalbody:i,line:t}}parseWithItem(){const t=this.parseTest(),n=this.eatKw("as")?this.parseTargetItem():null;return{ctx:t,target:n}}parseWith(t){const n=this.next().line;let r=null;if(this.isOp("(")){const s=this.i;try{for(this.i++,r=[];!this.isOp(")")&&(r.push(this.parseWithItem()),!!this.eatOp(",")););if(this.expectOp(")"),!this.isOp(":")||!r.length)throw 0}catch{this.i=s,r=null}}if(!r)for(r=[this.parseWithItem()];this.eatOp(",");)r.push(this.parseWithItem());return{k:"With",items:r,body:this.parseBlock("with",n),isAsync:t,line:n}}parseMatch(){const t=this.next().line,n=this.parseStarList(!0);if(this.expectColon("match"),this.tok.type!=="NEWLINE")throw this.unexpected();if(this.i++,this.tok.type!=="INDENT")throw u("IndentationError",`expected an indented block after 'match' on line ${t}`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}if(!this.isName("case"))throw this.fail("expected 'case' inside the 'match' block");const s=this.next().line,i=this.parsePatterns(),o=this.eatKw("if")?this.parseNamed():null;r.push({pattern:i,guard:o,body:this.parseBlock("case",s),line:s})}if(this.tok.type==="DEDENT"&&this.i++,!r.length)throw this.fail("a 'match' needs at least one 'case'");return{k:"Match",subject:n,cases:r,line:t}}parsePatterns(){const t=this.parseStarPattern();if(!this.isOp(",")){if(t.p==="star")throw this.fail("a star pattern must be inside a sequence pattern");return t}const n=[t];for(;this.eatOp(",")&&!(this.isOp(":")||this.isKw("if"));)n.push(this.parseStarPattern());return{p:"seq",items:n}}parseStarPattern(){if(this.eatOp("*")){const t=this.expectName();return{p:"star",name:t==="_"?null:t}}return this.parsePattern()}parsePattern(){let t=this.parseOrPattern();if(this.eatKw("as")){const n=this.expectName();t={p:"as",pat:t,name:n}}return t}parseOrPattern(){const t=[this.parseClosedPattern()];for(;this.eatOp("|");)t.push(this.parseClosedPattern());return t.length===1?t[0]:{p:"or",alts:t}}parseLiteralPattern(){const t=this.tok,n=t.line;let r;if(this.isOp("-")){this.i++;const s=this.tok;if(s.type==="NUM")this.i++,r={k:"Num",v:-s.value,line:n};else if(s.type==="IMAG")this.i++,r={k:"Imag",v:-s.value,line:n};else throw this.fail("expected a number after - in the pattern")}else t.type==="NUM"?(this.i++,r={k:"Num",v:t.value,line:n}):t.type==="IMAG"&&(this.i++,r={k:"Imag",v:t.value,line:n});if((this.isOp("+")||this.isOp("-"))&&this.peek().type==="IMAG"){const s=this.next().value,i=this.next();r={k:"BinOp",op:s,l:r,r:{k:"Imag",v:i.value,line:n},line:n}}return r}parseClosedPattern(){const t=this.tok,n=t.line;if(t.type==="NUM"||t.type==="IMAG"||this.isOp("-"))return{p:"lit",e:this.parseLiteralPattern()};if(t.type==="STR"||t.type==="BYTES")return{p:"lit",e:this.parseAtom()};if(t.type==="FSTR")throw this.fail("an f-string can't be used as a pattern");if(t.type==="KW"&&(t.value==="None"||t.value==="True"||t.value==="False"))return this.i++,{p:"single",v:t.value==="None"?null:t.value==="True"};if(t.type==="NAME"){this.i++;let r={k:"Name",id:t.value,line:n},s=!1;for(;this.eatOp(".");)s=!0,r={k:"Attr",obj:r,name:this.expectName(),line:n};if(this.isOp("(")){this.i++;const i=[],o=[];for(;!this.isOp(")");){if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const a=this.next().value;this.i++,o.push({name:a,pat:this.parsePattern()})}else{if(o.length)throw this.fail("positional patterns must come before keyword patterns");i.push(this.parsePattern())}if(!this.eatOp(","))break}return this.expectOp(")"),{p:"class",cls:r,args:i,kwargs:o}}return s?{p:"value",e:r}:t.value==="_"?{p:"wild"}:{p:"capture",name:t.value}}if(this.isOp("(")||this.isOp("[")){const r=this.next().value,s=r==="("?")":"]",i=[];let o=!1;for(;!this.isOp(s)&&(i.push(this.parseStarPattern()),!!this.eatOp(","));)o=!0;if(this.expectOp(s),r==="("&&i.length===1&&!o){if(i[0].p==="star")throw this.fail("a star pattern must be inside a sequence");return i[0]}return{p:"seq",items:i}}if(this.isOp("{")){this.i++;const r=[],s=[];let i=null;for(;!this.isOp("}");){if(this.eatOp("**")){i=this.expectName(),this.eatOp(",");break}let o;const a=this.tok;if(a.type==="NUM"||a.type==="IMAG"||this.isOp("-"))o=this.parseLiteralPattern();else if(a.type==="STR"||a.type==="BYTES")o=this.parseAtom();else if(a.type==="KW"&&(a.value==="None"||a.value==="True"||a.value==="False"))this.i++,o={k:"Const",v:a.value==="None"?null:a.value==="True",line:a.line};else if(a.type==="NAME"){if(this.i++,o={k:"Name",id:a.value,line:a.line},!this.isOp("."))throw this.fail("a mapping pattern key must be a literal or a dotted name like Color.RED");for(;this.eatOp(".");)o={k:"Attr",obj:o,name:this.expectName(),line:a.line}}else throw this.fail("a mapping pattern key must be a literal or a dotted name");if(this.expectOp(":"),r.push(o),s.push(this.parsePattern()),!this.eatOp(","))break}return this.expectOp("}"),{p:"map",keys:r,pats:s,rest:i}}throw this.fail(`invalid pattern near ${this.describe(t)}`)}atExprEnd(){const t=this.tok;return t.type==="NEWLINE"||t.type==="EOF"||t.type==="OP"&&(")]}=;:".includes(t.value)||Ia.has(t.value))}parseStarList(t){const n=this.tok.line,r=this.parseStarItem(t);if(!this.isOp(","))return r;const s=[r];for(;this.eatOp(",")&&!(this.atExprEnd()||this.isKw("in"));)s.push(this.parseStarItem(t));return{k:"Tuple",items:s,line:n}}parseTestList(){return this.parseStarList(!1)}parseStarItem(t){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseBin(0),line:n}}return t?this.parseNamed():this.parseTest()}parseNamed(){const t=this.tok;if(t.type==="NAME"&&this.peek().type==="OP"&&this.peek().value===":=")return this.i+=2,{k:"NamedExpr",target:{k:"Name",id:t.value,line:t.line},value:this.parseTest(),line:t.line};const n=this.parseTest();if(this.isOp(":="))throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");return n}parseYield(){const t=this.next(),n=this.curFunc();if(!n||this.fns[this.fns.length-1].kind==="class")throw this.fail("'yield' can only be used inside a function (def)",t);if(n.kind==="lambda")throw this.fail("'yield' inside a lambda is not supported in this game",t);if(n.gen=!0,this.eatKw("from")){if(n.async)throw this.fail("'yield from' can't be used inside an 'async def' function",t);return{k:"YieldFrom",e:this.parseTest(),line:t.line}}return this.atExprEnd()||this.isOp(")")?{k:"Yield",e:null,line:t.line}:{k:"Yield",e:this.parseStarList(!1),line:t.line}}parseTest(){if(this.isKw("lambda"))return this.parseLambda();const t=this.tok.line,n=this.parseOr();if(this.isKw("if")){this.i++;const r=this.parseOr();if(!this.eatKw("else"))throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");return{k:"IfExp",test:r,body:n,orelse:this.parseTest(),line:t}}return n}parseLambda(){const t=this.next().line,n=this.parseParams(":",!1);this.expectOp(":"),this.fns.push({kind:"lambda"});let r;try{r=this.parseTest()}finally{this.fns.pop()}return{k:"Lambda",params:n,body:r,line:t}}parseOr(){let t=this.parseAnd();for(;this.isKw("or");){const n=this.next().line;t=this.span({k:"BoolOp",op:"or",l:t,r:this.parseAnd(),line:n},t.p)}return t}parseAnd(){let t=this.parseNot();for(;this.isKw("and");){const n=this.next().line;t=this.span({k:"BoolOp",op:"and",l:t,r:this.parseNot(),line:n},t.p)}return t}parseNot(){if(this.isKw("not")){const t=this.next().line;return{k:"Unary",op:"not",e:this.parseNot(),line:t}}return this.parseComparison()}parseComparison(){const t=this.tok.line,n=this.parseBin(0),r=[],s=[];for(;;){const i=this.tok;let o=null;if(i.type==="OP"&&fu.has(i.value))o=i.value,this.i++;else{if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value==="<")throw this.fail("'=<' is not an operator — write '<=' instead");if(i.type==="KW"&&i.value==="in")o="in",this.i++;else if(i.type==="KW"&&i.value==="not"&&this.peek().type==="KW"&&this.peek().value==="in")o="not in",this.i+=2;else if(i.type==="KW"&&i.value==="is")this.i++,o=this.eatKw("not")?"is not":"is";else break}r.push(o),s.push(this.parseBin(0))}return r.length?{k:"Compare",first:n,ops:r,rest:s,line:t}:n}parseBin(t){const n=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]];if(t===n.length)return this.parseFactor();let r=this.parseBin(t+1);for(;;){const s=this.tok;if(s.type!=="OP"||!n[t].includes(s.value))return r;this.i++,r=this.span({k:"BinOp",op:s.value,l:r,r:this.parseBin(t+1),line:s.line},r.p)}}parseFactor(){if(this.isOp("-")||this.isOp("+")||this.isOp("~")){const t=this.next(),n=this.parseFactor();return t.value==="-"&&n.k==="Num"?{k:"Num",v:-n.v,line:t.line}:{k:"Unary",op:t.value,e:n,line:t.line}}return this.parsePower()}parsePower(){let t;if(this.isKw("await")){const n=this.next(),r=this.curFunc();if(!r||!r.async)throw this.fail("'await' can only be used inside an 'async def' function",n);r.gen=!0,t=this.span({k:"Await",e:this.parseAtomExpr(),line:n.line},n.p)}else t=this.parseAtomExpr();if(this.isOp("**")){const n=this.next();return{k:"BinOp",op:"**",l:t,r:this.parseFactor(),line:n.line}}return t}parseAtomExpr(){let t=this.parseAtom();for(;;){const n=this.tok;if(n.type!=="OP")break;if(n.value==="("){this.i++;const r=this.parseCallArgs(n.line);t=this.span({k:"Call",fn:t,args:r.args,kwargs:r.kwargs,line:n.line},t.p)}else if(n.value==="[")this.i++,t={k:"Index",obj:t,idx:this.parseSubscript(),line:n.line},this.expectOp("]","expected ']'"),this.span(t,t.obj.p);else if(n.value===".")this.i++,t={k:"Attr",obj:t,name:this.expectName("a name after the dot"),line:n.line},this.span(t,t.obj.p);else break}return t}parseCallArgs(t){const n=[],r=[];let s=!1;for(;!this.isOp(")");){if(this.eatOp("*")){if(s)throw this.fail("*iterable must come before **mapping in a call");n.push({star:!0,e:this.parseTest()})}else if(this.eatOp("**"))s=!0,r.push({name:null,e:this.parseTest()});else if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const i=this.next().value;if(this.i++,r.some(o=>o.name===i))throw this.fail(`keyword argument repeated: ${i}`);r.push({name:i,e:this.parseTest()})}else{if(r.length)throw this.fail(s?"a positional argument cannot come after **kwargs":"a positional argument cannot come after a keyword argument");let i=this.parseNamed();if(this.isCompFor()&&(i=this.span(this.parseComprehension(i,"gen"),i.p),n.length||this.isOp(",")&&this.peek().type==="OP"&&this.peek().value!==")"))throw this.fail("a generator expression must be in its own brackets when the call has more arguments");n.push({e:i})}if(!this.eatOp(","))break}if(!this.isOp(")"))throw this.isOp("=")?this.fail("invalid syntax — use '==' to compare inside brackets"):this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");return this.i++,{args:n,kwargs:r}}parseSlicePart(){const t=this.tok.line;let n=null,r=null,s=null;return!this.isOp(":")&&(n=this.isOp("*")?this.parseStarItem(!0):this.parseNamed(),!this.isOp(":"))?n:(this.i++,!this.isOp("]")&&!this.isOp(":")&&!this.isOp(",")&&(r=this.parseTest()),this.eatOp(":")&&!this.isOp("]")&&!this.isOp(",")&&(s=this.parseTest()),{k:"Slice",lo:n,hi:r,step:s,line:t})}parseSubscript(){const t=this.tok.line,n=this.parseSlicePart();if(!this.isOp(","))return n;const r=[n];for(;this.eatOp(",")&&!this.isOp("]");)r.push(this.parseSlicePart());return{k:"Tuple",items:r,line:t}}parseComprehension(t,n,r){const s=[];for(;this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for";){const o=this.eatKw("async");this.i++;const a=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in'");const l=this.parseOr(),f=[];for(;this.isKw("if");)this.i++,f.push(this.parseOrNoCond());s.push({target:a,iter:l,ifs:f,isAsync:o})}const i={k:"Comp",kind:n,elt:t,gens:s,line:t.line};return r&&(i.value=r),i}parseOrNoCond(){return this.isKw("lambda")?this.parseLambda():this.parseOr()}parseStrings(){const t=this.tok.line,n=[];let r=!1,s=null,i=0;for(;this.tok.type==="STR"||this.tok.type==="FSTR"||this.tok.type==="BYTES";){const a=this.next();if(a.type==="BYTES"){s=(s||[]).concat(a.value);continue}i++,a.type==="STR"?n.push(a.value):(r=!0,n.push(...Aa(a.value.text,a.value.raw,a.line,a.value.at)))}if(s&&i)throw u("SyntaxError","cannot mix bytes and nonbytes literals",t);if(s)return{k:"Bytes",v:s,line:t};if(!r)return{k:"Str",v:n.join(""),line:t};const o=[];for(const a of n)typeof a=="string"&&typeof o[o.length-1]=="string"?o[o.length-1]+=a:o.push(a);return{k:"FStr",parts:o.filter(a=>a!==""),line:t}}parseAtom(){const t=this.tok,n=t.line;switch(t.type){case"NUM":return this.i++,{k:"Num",v:t.value,line:n};case"IMAG":return this.i++,{k:"Imag",v:t.value,line:n};case"NAME":return this.i++,{k:"Name",id:t.value,line:n};case"STR":case"FSTR":case"BYTES":return this.parseStrings();case"KW":if(t.value==="True"||t.value==="False"||t.value==="None")return this.i++,{k:"Const",v:t.value==="None"?null:t.value==="True",line:n};if(t.value==="lambda")return this.parseLambda();throw t.value==="yield"?this.fail("a 'yield' inside an expression needs brackets around it: (yield x)"):t.value==="else"||t.value==="elif"?this.fail(`'${t.value}' must start its own line`):this.fail(`'${t.value}' can't be used here`);case"OP":if(t.value==="...")return this.i++,{k:"Const",v:vr,line:n};if(t.value==="("){if(this.i++,this.eatOp(")"))return{k:"Tuple",items:[],line:n};if(this.isKw("yield")){const i=this.parseYield();return this.expectOp(")"),i}const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a generator expression");const i=this.parseComprehension(r,"gen");return this.expectOp(")"),i}if(this.eatOp(")")){if(r.k==="Starred")throw u("SyntaxError","can't use a starred expression here",r.line);return r.k==="NamedExpr"?r:this.span(Object.assign({},r,{paren:!0}),t.p)}const s=[r];for(;this.eatOp(",")&&!this.isOp(")");)s.push(this.parseStarItem(!0));return this.expectOp(")","expected ')' — did you forget a comma or a closing bracket?"),{k:"Tuple",items:s,line:n}}if(t.value==="["){if(this.i++,this.eatOp("]"))return{k:"List",items:[],line:n};const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a list comprehension");const i=this.parseComprehension(r,"list");return this.expectOp("]"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("]");)s.push(this.parseStarItem(!0));return this.expectOp("]","expected ']' — did you forget a comma between list items?"),{k:"List",items:s,line:n}}if(t.value==="{"){if(this.i++,this.eatOp("}"))return{k:"Dict",keys:[],vals:[],line:n};if(this.isOp("**"))return this.parseDictRest(n,[],[]);const r=this.parseStarItem(!0);if(r.k!=="Starred"&&this.eatOp(":")){const i=this.parseTest();if(this.isCompFor()){const o=this.parseComprehension(r,"dict",i);return this.expectOp("}"),o}return this.parseDictRest(n,[r],[i])}if(this.isCompFor()){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a set comprehension");const i=this.parseComprehension(r,"set");return this.expectOp("}"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("}");)s.push(this.parseStarItem(!0));return this.expectOp("}","expected '}' — did you forget a comma, or a ':' between a key and its value?"),{k:"Set",items:s,line:n}}if(t.value==="=")throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");if(t.value==="*")throw this.fail("a '*' can't be used here");break;case"NEWLINE":case"EOF":throw this.fail("invalid syntax — the line ended, but something is missing at the end");case"INDENT":throw u("IndentationError","unexpected indent",n)}throw this.unexpected()}parseDictRest(t,n,r){if(n.length&&!this.eatOp(","))return this.expectOp("}","expected '}' or a comma"),{k:"Dict",keys:n,vals:r,line:t};for(;!this.isOp("}");){if(this.eatOp("**"))n.push(null),r.push(this.parseBin(0));else{const s=this.parseTest();if(!this.isOp(":"))throw this.fail("expected ':' between the key and its value");if(this.i++,n.push(s),r.push(this.parseTest()),this.isKw("for"))throw this.fail("a dict comprehension must have just one key: value before the for")}if(!this.eatOp(","))break}return this.expectOp("}","expected '}' — did you forget a comma between the pairs?"),{k:"Dict",keys:n,vals:r,line:t}}}for(const e of["parseStarList","parseStarItem","parseNamed","parseYield","parseTest","parseLambda","parseOr","parseAnd","parseNot","parseComparison","parseBin","parseFactor","parsePower","parseAtomExpr","parseSlicePart","parseSubscript","parseStrings","parseAtom"]){const t=mr.prototype[e];mr.prototype[e]=function(n,r){const s=this.i,i=t.call(this,n,r);return i&&i.p===void 0&&this.i>s&&(i.p=this.toks[s].p,i.q=this.toks[this.i-1].q),i}}function Ma(e){const t=e[0];return t&&t.k==="Expr"&&t.e.k==="Str"?t.e.v:null}const Rn=0,Hi=1,hr=2,Ca=3,cu=4;class zn{constructor(t,n){this.kind=t,this.parent=n,this.bound=new Set,this.globals=new Set,this.nonlocals=new Set,this.names=[],this.locals=null}}const Ut=(e,t)=>({k:"Name",id:e,line:t});function Zi(e,t){const n=new zn(t?"dyn":"module",null),r=[n];yt(n,e,r);for(const s of r)s.locals=new Set([...s.bound].filter(i=>!s.globals.has(i)&&!s.nonlocals.has(i)));for(const s of r)for(const i of s.names)du(s,i);return e}function It(e,t){e.bound.add(t.id),e.names.push(t)}function yt(e,t,n){for(const r of t)_u(e,r,n)}function _u(e,t,n){switch(t.k){case"Expr":le(e,t.e,n);break;case"Assign":le(e,t.value,n);for(const r of t.targets)tn(e,r,n);break;case"AugAssign":tn(e,t.target,n),le(e,t.value,n);break;case"AnnAssign":t.value&&le(e,t.value,n),t.target.k==="Name"?(t.value||e.kind!=="module")&&It(e,t.target):tn(e,t.target,n);break;case"If":case"While":le(e,t.test,n),yt(e,t.body,n),yt(e,t.orelse,n);break;case"For":le(e,t.iter,n),tn(e,t.target,n),yt(e,t.body,n),yt(e,t.orelse,n);break;case"Return":t.value&&le(e,t.value,n);break;case"Def":{for(const i of t.decorators)le(e,i,n);const r=t.tparams?Ji(e,t.tparams,n):e;Fa(e,t.params,n,r),t.target=Ut(t.name,t.line),It(e,t.target);const s=new zn("function",r);n.push(s),Xi(t.params).forEach(i=>s.bound.add(i)),yt(s,t.body,n),t.scope=s;break}case"Class":{for(const i of t.decorators)le(e,i,n);const r=t.tparams?Ji(e,t.tparams,n):e;for(const i of t.bases)le(r,i.e,n);for(const i of t.keywords)le(r,i.e,n);t.target=Ut(t.name,t.line),It(e,t.target);const s=new zn("class",r);n.push(s),yt(s,t.body,n);break}case"Global":for(const r of t.names)e.globals.add(r);break;case"Nonlocal":for(const r of t.names)e.nonlocals.add(r);break;case"Import":for(const r of t.names)r.target=Ut(r.as||r.name.split(".")[0],t.line),It(e,r.target);break;case"ImportFrom":for(const r of t.names){if(r.name==="*"){if(e.kind!=="module"&&e.kind!=="dyn")throw u("SyntaxError","'import *' is only allowed at the top level of a program",t.line);continue}r.target=Ut(r.as||r.name,t.line),It(e,r.target)}break;case"Try":yt(e,t.body,n);for(const r of t.handlers)r.type&&le(e,r.type,n),r.name&&(r.target=Ut(r.name,r.line),It(e,r.target)),yt(e,r.body,n);yt(e,t.orelse,n),yt(e,t.finalbody,n);break;case"Raise":t.exc&&le(e,t.exc,n),t.cause&&le(e,t.cause,n);break;case"Del":for(const r of t.targets)tn(e,r,n);break;case"Assert":le(e,t.test,n),t.msg&&le(e,t.msg,n);break;case"With":for(const r of t.items)le(e,r.ctx,n),r.target&&tn(e,r.target,n);yt(e,t.body,n);break;case"Match":le(e,t.subject,n);for(const r of t.cases)Bn(e,r.pattern,n),r.guard&&le(e,r.guard,n),yt(e,r.body,n);break;case"TypeAlias":{t.target=Ut(t.name,t.line),It(e,t.target);const r=new zn("function",t.tparams?Ji(e,t.tparams,n):e);n.push(r),le(r,t.value,n);break}}}function Xi(e){const t=e.args.map(n=>n.name);e.vararg&&t.push(e.vararg);for(const n of e.kwonly)t.push(n.name);return e.kwarg&&t.push(e.kwarg),t}function Ji(e,t,n){const r=new zn("function",e);n.push(r);for(const s of t)r.bound.add(s.name),s.bound&&le(r,s.bound,n),s.dflt&&le(r,s.dflt,n);return r}function Fa(e,t,n,r){for(const s of t.args)s.def&&le(e,s.def,n);for(const s of t.kwonly)s.def&&le(e,s.def,n);if(t.ann)for(const s of t.ann)le(r||e,s.e,n);t.simple=!t.vararg&&!t.kwarg&&!t.kwonly.length}function tn(e,t,n){switch(t.k){case"Name":It(e,t);break;case"Tuple":case"List":for(const r of t.items)tn(e,r,n);break;case"Starred":tn(e,t.e,n);break;case"Attr":le(e,t.obj,n);break;case"Index":le(e,t.obj,n),le(e,t.idx,n);break;default:le(e,t,n)}}function Bn(e,t,n){switch(t.p){case"capture":t.target=Ut(t.name,0),It(e,t.target);break;case"star":t.name&&(t.target=Ut(t.name,0),It(e,t.target));break;case"as":Bn(e,t.pat,n),t.target=Ut(t.name,0),It(e,t.target);break;case"or":for(const r of t.alts)Bn(e,r,n);break;case"seq":for(const r of t.items)Bn(e,r,n);break;case"map":for(const r of t.keys)le(e,r,n);for(const r of t.pats)Bn(e,r,n);t.rest&&(t.target=Ut(t.rest,0),It(e,t.target));break;case"class":le(e,t.cls,n);for(const r of t.args)Bn(e,r,n);for(const r of t.kwargs)Bn(e,r.pat,n);break;case"lit":case"value":le(e,t.e,n);break}}function le(e,t,n){if(!(t===null||typeof t!="object")){if(Array.isArray(t)){for(const r of t)le(e,r,n);return}switch(t.k){case"Name":e.names.push(t);return;case"Num":case"Str":case"Const":case"Bytes":case"Imag":return;case"NamedExpr":{le(e,t.value,n);let r=e;for(;r.kind==="comp";)r=r.parent;if(r.kind==="class")throw u("SyntaxError","assignment expression within a comprehension cannot be used in a class body",t.line);r.bound.add(t.target.id),e.names.push(t.target);return}case"Lambda":{Fa(e,t.params,n);const r=new zn("function",e);n.push(r),Xi(t.params).forEach(s=>r.bound.add(s)),le(r,t.body,n),t.lbody=[{k:"Return",value:t.body,line:t.line}],t.scope=r;return}case"Comp":{le(e,t.gens[0].iter,n);const r=new zn("comp",e);n.push(r),t.gens.forEach((s,i)=>{i&&le(r,s.iter,n),tn(r,s.target,n);for(const o of s.ifs)le(r,o,n)}),le(r,t.elt,n),t.value&&le(r,t.value,n);return}case"List":case"Tuple":case"Set":t.st=t.items.some(r=>r.k==="Starred");break;case"Call":t.simple=!t.args.some(r=>r.star)&&!t.kwargs.some(r=>r.name===null);break}for(const r in t){if(r==="line"||r==="k"||r==="y")continue;const s=t[r];s!==null&&typeof s=="object"&&le(e,s,n)}}}function Qi(e,t,n){for(;e;e=e.parent)if(e.kind!=="class"){if(e.kind==="module"||e.kind==="dyn"||e.globals.has(t))return-1;if(e.locals.has(t))return n;n++}return-1}function du(e,t){const n=t.id;if(e.kind==="module"){t.sc=Rn;return}if(e.kind==="dyn"){t.sc=cu;return}if(e.globals.has(n)){t.sc=Rn;return}if(e.kind==="class"){t.sc=Ca,t.up=e.nonlocals.has(n)||!e.locals.has(n)?Qi(e.parent,n,1):-1;return}if(e.nonlocals.has(n)){const s=Qi(e.parent,n,1);if(s<0)throw u("SyntaxError",`no binding for nonlocal '${n}' found`,t.line);t.sc=hr,t.up=s;return}if(e.locals.has(n)){t.sc=Hi;return}const r=Qi(e.parent,n,1);r>=0?(t.sc=hr,t.up=r):t.sc=Rn}const yn=1,pu=2,Ke=3,j=new ne,Ct=(e,t,n,r)=>({vars:e,parent:t,isClass:n,ret:null,f:r});function wn(e){if(g.outLen+=e.length,g.outLen>2e5)throw new ki;g.out.push(e)}function mu(e,t){if(Math.abs(e.length-t.length)>2)return 99;const n=Array.from({length:e.length+1},(r,s)=>[s]);for(let r=1;r<=t.length;r++)n[0][r]=r;for(let r=1;r<=e.length;r++)for(let s=1;s<=t.length;s++)n[r][s]=Math.min(n[r-1][s]+1,n[r][s-1]+1,n[r-1][s-1]+(e[r-1].toLowerCase()===t[s-1].toLowerCase()?0:1));return n[e.length][t.length]}const qa={true:"True",false:"False",none:"None",null:"None",TRUE:"True",FALSE:"False",NONE:"None",Print:"print",PRINT:"print",Input:"input",INPUT:"input",Int:"int",INT:"int",elseif:"elif",elsif:"elif"};function eo(e,t,n){let r=`name '${e}' is not defined`;if(qa[e])r+=`. Did you mean: '${qa[e]}'?`;else{const i=new Set([...Object.keys(g.globals),...Object.keys(Ve)]);for(let l=t;l;l=l.parent)for(const f in l.vars)i.add(f);let o=null,a=e.length>3?3:2;for(const l of i){if(l.startsWith("__"))continue;const f=mu(e,l);f<a&&(a=f,o=l)}o&&(r+=`. Did you mean: '${o}'?`)}const s=u("NameError",r,n);return s.name=e,s}const Hr=(e,t)=>{let n=e;for(;t>0;t--)n=n.parent;return n};function Pn(e,t){const n=e.id;let r;switch(e.sc){case Hi:if(r=t.vars[n],r!==void 0)return r;throw u("UnboundLocalError",`cannot access local variable '${n}' where it is not associated with a value`,e.line);case Rn:if(r=g.globals[n],r!==void 0||(r=Ve[n],r!==void 0))return r;throw eo(n,t,e.line);case hr:if(r=Hr(t,e.up).vars[n],r!==void 0)return r;throw u("NameError",`cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,e.line);case Ca:if(r=t.vars[n],r!==void 0||e.up>0&&(r=Hr(t,e.up).vars[n],r!==void 0))return r;break;default:if(r=t.vars[n],r!==void 0)return r}if(r=g.globals[n],r!==void 0||(r=Ve[n],r!==void 0))return r;throw eo(n,t,e.line)}function rt(e,t,n){switch(e.sc){case Rn:g.globals[e.id]=t;return;case hr:Hr(n,e.up).vars[e.id]=t;return;default:n.vars[e.id]=t}}function hu(e,t){const n=e.sc===Rn?g.globals:e.sc===hr?Hr(t,e.up).vars:t.vars;if(n[e.id]===void 0)throw e.sc===Hi?u("UnboundLocalError",`cannot access local variable '${e.id}' where it is not associated with a value`,e.line):eo(e.id,t,e.line);delete n[e.id]}const ft=(e,t)=>e?O(e,t):null;function O(e,t){let n,r,s;switch(e.k){case"Num":case"Str":case"Const":case"Val":return e.v;case"Name":return Pn(e,t);case"BinOp":return Ge(e.op,O(e.l,t),O(e.r,t));case"Call":return n=e.fn,n.k==="Attr"?(r=O(n.obj,t),r instanceof oe&&r.cls.user&&!r.cls.ga&&r.d[n.name]===void 0&&(s=Oe(r.cls,n.name),s instanceof Ne)?(n=bn(e,t),n.unshift(r),Dt(s,n,xn(e,t))):wu(e,r,t)):(r=O(n,t),r instanceof Ne?Dt(r,bn(e,t),xn(e,t)):r instanceof ye?r.fn(bn(e,t),xn(e,t)):z(r,bn(e,t),xn(e,t)));case"Compare":for(n=O(e.first,t),s=0;s<e.ops.length;s++){if(r=O(e.rest[s],t),!Br(e.ops[s],n,r))return!1;n=r}return!0;case"Attr":return Ze(O(e.obj,t),e.name);case"Index":return n=O(e.obj,t),r=e.idx,r.k==="Slice"?sn(n,ft(r.lo,t),ft(r.hi,t),ft(r.step,t)):ge(n,O(r,t));case"BoolOp":return n=O(e.l,t),e.op==="and"?V(n)?O(e.r,t):n:V(n)?n:O(e.r,t);case"Unary":return cr(e.op,O(e.e,t));case"IfExp":return V(O(e.test,t))?O(e.body,t):O(e.orelse,t);case"NamedExpr":return n=O(e.value,t),rt(e.target,n,t),n}return gu(e,t)}function gu(e,t){switch(e.k){case"List":return e.st?to(e.items,t):e.items.map(n=>O(n,t));case"Tuple":return new b(e.st?to(e.items,t):e.items.map(n=>O(n,t)));case"Dict":return yu(e,t);case"Set":return Ea(e.st?to(e.items,t):e.items.map(n=>O(n,t)),e.allConst===void 0?e.allConst=e.items.every(Da):e.allConst);case"FStr":return no(e.parts,t);case"Comp":return bu(e,t);case"Lambda":return Va(e,t,"<lambda>");case"Imag":return new R(0,e.v);case"Bytes":return new C(e.v,!1);case"Slice":return new be(ft(e.lo,t),ft(e.hi,t),ft(e.step,t));case"Starred":throw u("SyntaxError","can't use starred expression here",e.line);case"Yield":case"YieldFrom":throw u("SyntaxError","'yield' outside function",e.line);case"Await":throw u("SyntaxError","'await' outside async function",e.line)}throw u("SyntaxError","unsupported expression",e.line)}const Da=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Bytes"||e.k==="Imag"||e.k==="Unary"&&(e.op==="-"||e.op==="+")&&(e.e.k==="Num"||e.e.k==="Imag")||e.k==="Tuple"&&!e.st&&e.items.every(Da);function to(e,t){const n=[];for(const r of e)if(r.k==="Starred"){const s=O(r.e,t);for(const i of hn(s))n.push(i)}else n.push(O(r,t));return n}function yu(e,t){const n=new $;for(let r=0;r<e.keys.length;r++){const s=e.keys[r];if(s===null){pt(n,O(e.vals[r],t));continue}const i=O(s,t);ce(n,i,O(e.vals[r],t))}return n}function pt(e,t){if(t instanceof $&&!(t.cls&&D(t.cls,"keys"))){for(const n of t.m.values())ce(e,n[0],n[1]);return}if(t instanceof $||ue(t)){const n=Z(me(t,"keys",[],null));for(const r of n)ce(e,r,ge(t,r));return}throw u("TypeError",`'${T(t)}' object is not a mapping`)}function no(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=O(r.e,t);r.conv==="r"?s=J(s):r.conv==="s"?s=re(s):r.conv==="a"&&(s=gr(s)),n+=Er(s,typeof r.spec=="string"?r.spec:no(r.spec,t))}return n}const gr=e=>typeof e=="string"?tt(e,!0):J(e).replace(/[^\x00-\x7e]/gu,t=>oa(t,!0));function bn(e,t){const n=e.args,r=[];if(e.simple){for(let s=0;s<n.length;s++)r.push(O(n[s].e,t));return r}for(const s of n)if(s.star)for(const i of Ls(O(s.e,t)))r.push(i);else r.push(O(s.e,t));return r}function xn(e,t){const n=e.kwargs;if(!n.length)return null;const r=new ne;for(const s of n){if(s.name!==null){r[s.name]=O(s.e,t);continue}const i=O(s.e,t),o=new $;pt(o,i);for(const[a,l]of o.m.values()){if(typeof a!="string")throw u("TypeError","keywords must be strings");if(r[a]!==void 0)throw u("TypeError",`got multiple values for keyword argument '${a}'`);r[a]=l}}return r}function wu(e,t,n){const r=e.fn.name;if(t instanceof oe){const i=t.cls.user?Oe(t.cls,r):void 0;if(i instanceof Ne&&t.d[r]===void 0&&!t.cls.ga){const o=bn(e,n);return o.unshift(t),Dt(i,o,xn(e,n))}if(i instanceof ye&&i.meth&&t.d[r]===void 0&&!t.cls.ga){const o=bn(e,n);return o.unshift(t),i.fn(o,xn(e,n))}}else if(!(t!==null&&typeof t=="object"&&t.cls)){const i=Qs(t),o=i!==null?i[r]:void 0;if(o!==void 0)return o(t,bn(e,n),xn(e,n)||j)}const s=Ze(t,r);return z(s,bn(e,n),xn(e,n))}function me(e,t,n,r){if(!(e!==null&&typeof e=="object"&&e.cls)){const s=Qs(e),i=s!==null?s[t]:void 0;if(i!==void 0)return i(e,n,r||j)}return z(Ze(e,t),n,r)}function bu(e,t){const n=Q(O(e.gens[0].iter,t)),r=Ct(new ne,t.isClass?t.parent:t,!1,null);if(e.kind==="gen")return new He(null,r,"gen",()=>Ru(e,r,n),"<genexpr>");const s=e.kind==="list"?[]:e.kind==="set"?new X(!1):new $;return La(e,0,r,n,s),s}function La(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.ifs;e:for(let l=r();l!==N;l=r()){we(),st(i.target,l,n);for(let f=0;f<a.length;f++)if(!V(O(a[f],n)))continue e;if(!o)La(e,t+1,n,Q(O(e.gens[t+1].iter,n)),s);else if(e.kind==="list")s.push(O(e.elt,n));else if(e.kind==="set")en(s,O(e.elt,n));else{const f=O(e.elt,n);ce(s,f,O(e.value,n))}}}function ro(e,t){if(e!==null&&typeof e=="object"&&!e.cls){if(Array.isArray(e))return e;if(e instanceof b)return e.items}if(Je(e)||e===null||e===void 0)throw u("TypeError",`cannot unpack non-iterable ${T(e)} object`);if(t<0)return Z(e);const n=Q(e),r=[];for(let s=n();s!==N;s=n())if(r.push(s),r.length>t)throw u("ValueError",`too many values to unpack (expected ${t})`);return r}function xu(e,t,n){let r=-1;for(let a=0;a<e.length;a++)if(e[a].k==="Starred"){r=a;break}const s=e.length;if(r<0){const a=ro(t,s);if(a.length!==s)throw a.length>s?u("ValueError",`too many values to unpack (expected ${s}, got ${a.length})`):u("ValueError",`not enough values to unpack (expected ${s}, got ${a.length})`);for(let l=0;l<s;l++)st(e[l],a[l],n);return}const i=ro(t,-1),o=s-r-1;if(i.length<s-1)throw u("ValueError",`not enough values to unpack (expected at least ${s-1}, got ${i.length})`);for(let a=0;a<r;a++)st(e[a],i[a],n);st(e[r].e,i.slice(r,i.length-o),n);for(let a=0;a<o;a++)st(e[r+1+a],i[i.length-o+a],n)}function st(e,t,n){switch(e.k){case"Name":rt(e,t,n);return;case"Tuple":case"List":xu(e.items,t,n);return;case"Index":{const r=O(e.obj,n),s=e.idx;s.k==="Slice"?es(r,ft(s.lo,n),ft(s.hi,n),ft(s.step,n),t):mt(r,O(s,n),t);return}case"Attr":Vs(O(e.obj,n),e.name,t);return}throw u("SyntaxError","cannot assign here",e.line)}function va(e,t){switch(e.k){case"Name":hu(e,t);return;case"Tuple":case"List":for(const n of e.items)va(n,t);return;case"Index":{const n=O(e.obj,t),r=e.idx;r.k==="Slice"?Kt(n,new be(ft(r.lo,t),ft(r.hi,t),ft(r.step,t))):Kt(n,O(r,t));return}case"Attr":al(O(e.obj,t),e.name);return}throw u("SyntaxError","cannot delete this",e.line)}const Eu={"+":"__iadd__","-":"__isub__","*":"__imul__","/":"__itruediv__","//":"__ifloordiv__","%":"__imod__","**":"__ipow__","@":"__imatmul__","&":"__iand__","|":"__ior__","^":"__ixor__","<<":"__ilshift__",">>":"__irshift__"};function En(e,t,n){if(t!==null&&typeof t=="object"){if(t.cls){const r=D(t.cls,Eu[e]);if(r!==void 0){const s=v(r,t,[n]);if(s!==se)return s}}if(Array.isArray(t)){if(e==="+"){const r=hn(n);for(let s=0,i=r.length;s<i;s++)t.push(r[s]);return t}if(e==="*"&&pe(n)){const r=Fi(t,G(n));t.length=0;for(const s of r)t.push(s);return t}}else if(t instanceof X&&!t.frozen&&n instanceof X)switch(e){case"|":return Gr(t,n),t;case"&":{const r=Kr(t,n,!1);return t.m=r.m,t.t=r.t,t.mask=r.mask,t.fill=r.fill,t}case"-":return qs(t,n),t;case"^":return Ds(t,n),t}else{if(t instanceof $&&e==="|")return pt(t,n),t;if(t instanceof C&&t.mut&&e==="+"){for(const r of Rt(n))t.a.push(r);return t}}}return Ge(e,t,n)}function ku(e,t){const n=e.target;if(n.k==="Name"){const r=Pn(n,t);rt(n,En(e.op,r,O(e.value,t)),t);return}if(n.k==="Attr"){const r=O(n.obj,t),s=Ze(r,n.name);Vs(r,n.name,En(e.op,s,O(e.value,t)));return}if(n.k==="Index"){const r=O(n.obj,t),s=n.idx;if(s.k==="Slice"){const o=ft(s.lo,t),a=ft(s.hi,t),l=ft(s.step,t);es(r,o,a,l,En(e.op,sn(r,o,a,l),O(e.value,t)));return}const i=O(s,t);mt(r,i,En(e.op,ge(r,i),O(e.value,t)));return}throw u("SyntaxError","'+=' and the like need a variable, an item or an attribute on the left",e.line)}function it(e,t){for(let n=0;n<e.length;n++){const r=wt(e[n],t);if(r!==0)return r}return 0}function wt(e,t){we(),g.line=e.line;let n,r,s,i;switch(e.k){case"Expr":return O(e.e,t),0;case"Assign":for(n=O(e.value,t),r=e.targets,s=0;s<r.length;s++)st(r[s],n,t);return 0;case"If":for(r=V(O(e.test,t))?e.body:e.orelse,s=0;s<r.length;s++)if((i=wt(r[s],t))!==0)return i;return 0;case"Return":return t.ret=e.value?O(e.value,t):null,Ke;case"For":n=Q(O(e.iter,t)),r=e.body;for(let o=n();o!==N;o=n()){for(e.target.k==="Name"?rt(e.target,o,t):st(e.target,o,t),i=0,s=0;s<r.length&&(i=wt(r[s],t))===0;s++);if(i===yn)return 0;if(i===Ke)return Ke;we()}return e.orelse.length?it(e.orelse,t):0;case"While":for(r=e.body;V(O(e.test,t));){for(i=0,s=0;s<r.length&&(i=wt(r[s],t))===0;s++);if(i===yn)return 0;if(i===Ke)return Ke;g.line=e.line}return e.orelse.length?it(e.orelse,t):0;case"AugAssign":return ku(e,t),0;case"Break":return yn;case"Continue":return pu;case"Pass":case"Global":case"Nonlocal":return 0}return Nu(e,t)}function Nu(e,t){switch(e.k){case"AnnAssign":return e.value?st(e.target,O(e.value,t),t):e.target.k!=="Name"&&O(e.target.obj,t),t.isClass&&e.target.k==="Name"&&(t.ann||(t.ann=[])).push({name:e.target.id,node:e.ann,has:!!e.value}),0;case"Def":{const n=e.decorators.map(s=>O(s,t));let r=Va(e,t,e.name);if(e.tparams){const s=Xo(e.tparams,r.parent,e.line);r.parent=s,r.annEnv=s,r.tparams=s.tparams}for(let s=n.length-1;s>=0;s--)r=z(n[s],[r],null);return rt(e.target,r,t),0}case"Class":return Vu(e,t),0;case"Try":return Tu(e,t);case"Raise":throw so(e,t);case"Del":for(const n of e.targets)va(n,t);return 0;case"Assert":if(!V(O(e.test,t))){if(!e.msg)throw u("AssertionError","",e.line);const n=O(e.msg,t),r=u("AssertionError",re(n),e.line);throw r.args=[n],r}return 0;case"With":return ja(e,0,t);case"Match":return Su(e,t);case"Import":for(const n of e.names){const r=Yt(n.name,e.line);rt(n.target,n.as?r:Yt(n.name.split(".")[0],e.line),t)}return 0;case"ImportFrom":{if(e.level)throw u("ImportError","attempted relative import with no known parent package",e.line);const n=Yt(e.mod,e.line);for(const r of e.names){if(r.name==="*"){const i=n.attrs.__all__,o=i!==void 0?Z(i):Object.keys(n.attrs).filter(a=>!a.startsWith("_"));for(const a of o)g.globals[a]=n.attrs[a];continue}let s=n.attrs[r.name];if(s===void 0)try{s=Yt(e.mod+"."+r.name,e.line)}catch{throw u("ImportError",`cannot import name '${r.name}' from '${e.mod}'`,e.line)}rt(r.target,s,t)}return 0}case"TypeAlias":{const n=t.isClass?t.parent:t,r=e.tparams?Xo(e.tparams,n,e.line):null;return rt(e.target,y_(e.name,()=>O(e.value,Ct(new ne,r||n,!1,null)),r?r.tparams:new b([])),t),0}}throw u("SyntaxError","unsupported statement",e.line)}function Zr(e){return e.exc?e.exc.cls:m[e.pyType]instanceof H&&m[e.pyType].layout==="exc"?m[e.pyType]:m.Exception}function Ye(e,t){return he(Zr(e),t)}const Xr=e=>Ye(e,m.StopIteration);function nn(e,t){const n=new oe(e);return n.args=new b(t),n.cause=null,n.context=null,n.notes=null,n}function rn(e){return e.exc||(e.exc=nn(Zr(e),e.args?e.args:e.message?[e.message]:[])),e.exc}function kn(e,t){const n=new de(e.cls.name,"",t);return n.exc=e,n}function Ra(e){if(!e.exc)return e.message;try{return re(e.exc)}catch{return"<exception str() failed>"}}function Ft(e){if(e instanceof de)return e;if(e instanceof Error&&!(e instanceof or)&&!(e instanceof ki)){const t=typeof e.message=="string"?e.message:"";if(t.indexOf("call stack")>=0||t.indexOf("too much recursion")>=0){g.deep=!0;const n=u("RecursionError","maximum recursion depth exceeded");return n.line=g.line,n}if(e instanceof RangeError){const n=u("MemoryError","a value got too big");return n.line=g.line,n}}return null}function so(e,t){if(!e.exc){const s=g.excStack[g.excStack.length-1];return s||u("RuntimeError","No active exception to reraise",e.line)}let n=O(e.exc,t);if(n instanceof H){if(!he(n,m.BaseException))return u("TypeError","exceptions must derive from BaseException",e.line);n=z(n,[],null)}if(!(n instanceof oe&&he(n.cls,m.BaseException)))return u("TypeError","exceptions must derive from BaseException",e.line);if(e.cause){let s=O(e.cause,t);s instanceof H&&(s=z(s,[],null)),n.cause=s}const r=g.excStack[g.excStack.length-1];return r&&r.exc!==n&&!n.context&&(n.context=rn(r)),kn(n,e.line)}function za(e,t,n){if(!e.type)return!0;const r=O(e.type,n),s=r instanceof b?r.items:[r],i=Zr(t);for(const o of s){if(!(o instanceof H)||!he(o,m.BaseException))throw u("TypeError","catching classes that do not inherit from BaseException is not allowed",e.line);if(he(i,o))return!0}return!1}function Ba(e,t,n){e.target&&rt(e.target,rn(t),n),g.excStack.push(t);try{return it(e.body,n)}finally{if(g.excStack.pop(),e.target){const r=e.target.sc===Rn?g.globals:e.target.sc===hr?Hr(n,e.target.up).vars:n.vars;delete r[e.target.id]}}}function zs(e,t,n){e===m.BaseExceptionGroup&&n.every(s=>he(s.cls,m.Exception))&&(e=m.ExceptionGroup);const r=nn(e,[t,n]);return r.d.message=t,r.d.exceptions=new b(n),r}function Pa(e,t){if((o=>t.some(a=>he(o.cls,a)))(e))return[e,null];if(!he(e.cls,m.BaseExceptionGroup))return[null,e];const r=[],s=[];for(const o of e.d.exceptions.items){const[a,l]=Pa(o,t);a&&r.push(a),l&&s.push(l)}const i=o=>{const a=zs(e.cls,e.d.message,o);return a.cause=e.cause,a.context=e.context,a};return[r.length?s.length?i(r):e:null,s.length?r.length?i(s):e:null]}function Iu(e,t,n){const r=rn(t),s=!he(r.cls,m.BaseExceptionGroup);let i=s?zs(m.BaseExceptionGroup,"",[r]):r;const o=[];for(const a of e.handlers){if(!i)break;const l=O(a.type,n),f=l instanceof b?l.items:[l];for(const h of f){if(!(h instanceof H)||!he(h,m.BaseException))throw u("TypeError","catching classes that do not inherit from BaseException is not allowed",a.line);if(he(h,m.BaseExceptionGroup))throw u("TypeError","catching ExceptionGroup with except* is not allowed. Use except instead.",a.line)}const[c,_]=Pa(i,f);if(!c)continue;i=_;const d=kn(c,t.line);try{Ba(a,d,n)}catch(h){const x=Ft(h);if(!x)throw h;const y=rn(x);y!==c?o.push(y):i=i?zs(r.cls,r.d?r.d.message:"",[c,...i.d.exceptions.items]):c}}if(o.length)throw kn(zs(m.BaseExceptionGroup,"",i?[...o,i]:o),t.line);if(i)throw s&&i.d.exceptions.items.length===1&&i.d.exceptions.items[0]===r?t:kn(i,t.line);return 0}function Tu(e,t){let n=0,r=!1;try{let s=null;try{n=it(e.body,t)}catch(i){if(s=Ft(i),!s)throw r=!0,i}if(s&&e.handlers.length&&e.handlers[0].star)n=Iu(e,s,t);else if(s){let i=null;for(const o of e.handlers)if(za(o,s,t)){i=o;break}if(!i)throw s;n=Ba(i,s,t)}else n===0&&e.orelse.length&&(n=it(e.orelse,t))}catch(s){throw Ft(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=it(e.finalbody,t);if(s!==0)return s}}return n}function Bs(e,t){if(e!==null&&typeof e=="object"&&e.cls)return Oe(e.cls,t)}function ja(e,t,n){if(t===e.items.length)return it(e.body,n);const r=e.items[t],s=O(r.ctx,n),i=Bs(s,"__enter__"),o=Bs(s,"__exit__");if(i===void 0||o===void 0)throw u("TypeError",`'${T(s)}' object does not support the context manager protocol`,e.line);const a=v(i,s,[]);r.target&&st(r.target,a,n);let l;try{l=ja(e,t+1,n)}catch(f){const c=Ft(f);if(!c)throw f;const _=rn(c);g.excStack.push(c);let d;try{d=V(v(o,s,[_.cls,_,null]))}finally{g.excStack.pop()}if(d)return 0;throw c}return v(o,s,[null,null,null]),l}function Su(e,t){const n=O(e.subject,t);for(const r of e.cases)if(qt(r.pattern,n,t)&&(!r.guard||V(O(r.guard,t))))return it(r.body,t);return 0}const Au=new Set(["bool","bytearray","bytes","dict","float","frozenset","int","list","set","str","tuple"]);function Ou(e){return typeof e=="string"||e instanceof C||e instanceof $?null:Array.isArray(e)?e:e instanceof b?e.items:e instanceof Ee||e instanceof oe&&e.cls.seqMatch?Z(e):null}function qt(e,t,n){switch(e.p){case"wild":return!0;case"capture":return rt(e.target,t,n),!0;case"lit":return je(t,O(e.e,n));case"single":return t===e.v;case"value":return je(t,O(e.e,n));case"as":return qt(e.pat,t,n)?(rt(e.target,t,n),!0):!1;case"or":for(const r of e.alts)if(qt(r,t,n))return!0;return!1;case"seq":{const r=Ou(t);if(!r)return!1;const s=e.items.findIndex(a=>a.p==="star"),i=e.items.length;if(s<0){if(r.length!==i)return!1;for(let a=0;a<i;a++)if(!qt(e.items[a],r[a],n))return!1;return!0}if(r.length<i-1)return!1;const o=i-s-1;for(let a=0;a<s;a++)if(!qt(e.items[a],r[a],n))return!1;for(let a=0;a<o;a++)if(!qt(e.items[s+1+a],r[r.length-o+a],n))return!1;return e.items[s].target&&rt(e.items[s].target,r.slice(s,r.length-o),n),!0}case"map":{if(!(t instanceof $))return!1;const r=[];for(let s=0;s<e.keys.length;s++){const i=O(e.keys[s],n);let o=dt(t,i);if(o===void 0&&t.cls)try{o=ge(t,i)}catch{o=void 0}if(o===void 0||!qt(e.pats[s],o,n))return!1;r.push(i)}if(e.target){const s=Ln(t);for(const i of r)dr(s,i);rt(e.target,s,n)}return!0}case"class":{const r=O(e.cls,n);if(!(r instanceof H))throw u("TypeError","called match pattern must be a class");if(!he(Fe(t),r))return!1;if(e.args.length)if(!r.user&&Au.has(r.name)&&!D(Fe(t),"__match_args__")){if(e.args.length>1)throw u("TypeError",`${r.name}() accepts 1 positional sub-pattern (${e.args.length} given)`);if(!qt(e.args[0],t,n))return!1}else{const s=Oe(r,"__match_args__"),i=s===void 0?[]:hn(s);if(e.args.length>i.length)throw u("TypeError",`${r.name}() accepts ${i.length} positional sub-pattern${i.length===1?"":"s"} (${e.args.length} given)`);for(let o=0;o<e.args.length;o++){let a;try{a=Ze(t,i[o])}catch(l){if(l instanceof de&&Ye(l,m.AttributeError))return!1;throw l}if(!qt(e.args[o],a,n))return!1}}for(const{name:s,pat:i}of e.kwargs){let o;try{o=Ze(t,s)}catch(a){if(a instanceof de&&Ye(a,m.AttributeError))return!1;throw a}if(!qt(i,o,n))return!1}return!0}}return!1}function Va(e,t,n){const r=e.params,s=[];let i=null;for(const l of r.args)l.def&&s.push(O(l.def,t));for(const l of r.kwonly)l.def&&((i||(i=new ne))[l.name]=O(l.def,t));const o=t.isClass?t.parent:t,a=new Ne(n,r,s,i,e.k==="Lambda"?e.lbody:e.body,o,e);return a.g=g.globals,t.isClass?(a.qualname=(t.vars.__qualname__||"")+"."+n,a.ce=t):t.f&&(a.qualname=t.f.qualname+".<locals>."+n),a.doc=e.doc===void 0?null:e.doc,r.ann&&(a.annP=r.ann,a.annEnv=t),a}const io=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function oo(e){const t=e.map(n=>`'${n}'`);return t.length===1?t[0]:t.length===2?t.join(" and "):t.slice(0,-1).join(", ")+", and "+t[t.length-1]}function $u(e,t,n,r){const s=e.P,i=s.args,o=i.length,a=e.qualname+"()",l=Math.min(t.length,o);for(let d=0;d<l;d++)r[i[d].name]=t[d];if(t.length>o){if(s.vararg===null){const d=e.defaults.length,h=t.length,x=d?`from ${o-d} to ${o}`:String(o);throw u("TypeError",`${a} takes ${x} positional argument${o===1&&!d?"":"s"} but ${h} ${h===1?"was":"were"} given`)}r[s.vararg]=new b(t.slice(o))}else s.vararg!==null&&(r[s.vararg]=new b([]));let f=s.kwarg!==null?new $:null;if(n!==null)for(const d in n){let h=-1;for(let x=0;x<o;x++)if(i[x].name===d){h=x;break}if(h>=s.posonly){if(h<l)throw u("TypeError",`${a} got multiple values for argument '${d}'`);r[d]=n[d];continue}if(s.kwonly.some(x=>x.name===d)){r[d]=n[d];continue}if(f!==null){ce(f,d,n[d]);continue}throw h>=0?u("TypeError",`${a} got some positional-only arguments passed as keyword arguments: '${i.slice(0,s.posonly).map(x=>x.name).filter(x=>x in n).join(", ")}'`):u("TypeError",`${a} got an unexpected keyword argument '${d}'`)}const c=o-e.defaults.length;let _=null;for(let d=l;d<o;d++){const h=i[d].name;r[h]===void 0&&(d>=c?r[h]=e.defaults[d-c]:(_||(_=[])).push(h))}if(_)throw u("TypeError",`${a} missing ${io(_.length,"required positional argument")}: ${oo(_)}`);for(const d of s.kwonly)if(r[d.name]===void 0){const h=e.kwdefaults!==null?e.kwdefaults[d.name]:void 0;h!==void 0?r[d.name]=h:(_||(_=[])).push(d.name)}if(_)throw u("TypeError",`${a} missing ${io(_.length,"required keyword-only argument")}: ${oo(_)}`);f!==null&&(r[s.kwarg]=f)}function Ua(e,t,n){const r=e.P,s=new ne;if(r.simple&&n===null&&t.length===r.args.length){const i=r.args;for(let o=0;o<i.length;o++)s[i[o].name]=t[o]}else $u(e,t,n,s);return s}function Mu(e,t,n){const r=Ct(Ua(e,t,n),e.parent,!1,e),s=e.node;return s.isAsync&&s.agen===void 0&&(s.agen=!!s.isGen&&Cu(s)),new He(e,r,s.isAsync?s.agen?"agen":"coro":"gen",()=>vu(e,r),e.name)}function Dt(e,t,n){if(e.node.isGen||e.node.isAsync)return Mu(e,t,n);const r=Ct(Ua(e,t,n),e.parent,!1,e),s=e.body;if(++g.depth>=g.recLimit)throw g.depth--,u("RecursionError","maximum recursion depth exceeded");const i=g.frame,o=g.line,a=g.globals;g.frame=r,g.globals=e.g;try{for(let l=0,f;l<s.length;l++)if((f=wt(s[l],r))!==0)return f===Ke?r.ret:null;return null}catch(l){throw l instanceof RangeError?Ft(l):(l instanceof de&&!l.line&&(l.line=g.line),l)}finally{g.depth--,g.frame=i,g.line=o,g.globals=a}}function Cu(e){let t=!1;const n=r=>{if(!(t||r===null||typeof r!="object")){if(Array.isArray(r)){r.forEach(n);return}if(r.k==="Yield"||r.k==="YieldFrom"){t=!0;return}if(!$a.has(r.k))for(const s in r)s!=="line"&&n(r[s])}};return e.body.forEach(n),t}function z(e,t,n){if(e instanceof Ne)return Dt(e,t,n);if(e instanceof ye||e instanceof Zt)return e.fn(t,n);if(e instanceof Xe){const r=e.f,s=[e.self];for(let i=0;i<t.length;i++)s.push(t[i]);return r instanceof Ne?Dt(r,s,n):z(r,s,n)}if(e instanceof H)return e.fast!==null?e.fast(t,n):Wu(e,t,n);if(e instanceof et){const r=z(e.origin,t,n);return r instanceof oe&&r.d&&(r.d.__orig_class__=e),r}if(e!==null&&typeof e=="object"){if(e.cls){const r=D(e.cls,"__call__");if(r!==void 0)return v(r,e,t,n)}if(e instanceof kt)return z(e.f,t,n)}throw u("TypeError",`'${T(e)}' object is not callable`)}function v(e,t,n,r){if(e instanceof Ne){const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return Dt(e,s,r||null)}if(e instanceof ye){if(!e.meth)return e.fn(n,r||null);const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return e.fn(s,r||null)}return z(jn(e,t,Fe(t)),n,r||null)}class He{constructor(t,n,r,s,i){this.f=t,this.env=n,this.kind=r,this.start=s,this.name=i,this.it=null,this.state=0,this.ret=null,this.g=t?t.g:g.globals}typ(){return this.kind==="coro"?m.coroutine:this.kind==="agen"?m.async_generator:m.generator}}const Wa=0,Fu=1,Ps=2,Wt=3;function Lt(e,t,n){if(e.state===Wt){if(t===1)throw n;return N}if(e.state===Ps)throw u("ValueError",`${e.kind==="coro"?"coroutine":"generator"} already executing`);if(e.it===null){if(t===0&&n!==null&&n!==void 0)throw u("TypeError","can't send non-None value to a just-started generator");if(t===1)throw e.state=Wt,n;e.it=e.start()}if(++g.depth>=g.recLimit)throw g.depth--,u("RecursionError","maximum recursion depth exceeded");e.state=Ps;const r=g.frame,s=g.line,i=g.globals;g.frame=e.env,g.globals=e.g;let o;try{o=t===1?e.it.throw(n):e.it.next(n)}catch(a){throw e.state=Wt,a instanceof de&&Xr(a)&&!(t===1&&a===n)?u("RuntimeError",`${e.kind==="coro"?"coroutine":"generator"} raised StopIteration`):a instanceof RangeError?Ft(a):a}finally{g.depth--,g.frame=r,g.line=s,g.globals=i,e.state===Ps&&(e.state=Fu)}return o.done?(e.state=Wt,e.ret=o.value,N):o.value}const qu=e=>Lt(e,0,null);function yr(e){const t=u("StopIteration","");return e!=null&&(t.args=[e]),t}function Du(e,t){const n=Lt(e,0,t);if(n===N)throw yr(e.ret);return n}function Lu(e,t){const n=Lt(e,1,t);if(n===N)throw yr(e.ret);return n}function Ga(e){if(e.state===Wa||e.state===Wt)return e.state=Wt,null;const t=kn(nn(m.GeneratorExit,[]),g.line);try{Lt(e,1,t)}catch(n){if(n===t||n instanceof de&&(Ye(n,m.GeneratorExit)||Xr(n)))return null;throw n}if(e.state!==Wt)throw u("RuntimeError","generator ignored GeneratorExit");return null}function*Ka(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.isAsync?me(r,"__aiter__",[],null):null,l=i.isAsync?null:Q(r);for(;;){let f;if(a!==null)try{f=yield*wr(me(a,"__anext__",[],null))}catch(_){if(_ instanceof de&&Ye(_,m.StopAsyncIteration))break;throw _}else if((f=l())===N)break;we(),st(i.target,f,n);let c=!0;for(const _ of i.ifs)if(!V(yield*fe(_,n))){c=!1;break}if(c)if(!o)yield*Ka(e,t+1,n,yield*fe(e.gens[t+1].iter,n),s);else if(e.kind==="list")s.push(yield*fe(e.elt,n));else if(e.kind==="set")en(s,yield*fe(e.elt,n));else{const _=yield*fe(e.elt,n);ce(s,_,yield*fe(e.value,n))}}}function*vu(e,t){return(yield*ut(e.body,t))===Ke?t.ret:null}function*Ru(e,t,n){yield*Ya(e,0,t,n)}function*Ya(e,t,n,r){const s=e.gens[t],i=t+1===e.gens.length;e:for(let o=r();o!==N;o=r()){we(),st(s.target,o,n);for(const a of s.ifs)if(!V(O(a,n)))continue e;i?yield O(e.elt,n):yield*Ya(e,t+1,n,Q(O(e.gens[t+1].iter,n)))}}function*ut(e,t){for(let n=0;n<e.length;n++){const r=e[n],s=r.y?yield*zu(r,t):wt(r,t);if(s!==0)return s}return 0}const fe=function*(e,t){return e.y?yield*fo(e,t):O(e,t)};function*zu(e,t){switch(we(),g.line=e.line,e.k){case"Expr":return yield*fo(e.e,t),0;case"Assign":{const n=yield*fe(e.value,t);for(const r of e.targets)st(r,n,t);return 0}case"AnnAssign":return e.value&&st(e.target,yield*fe(e.value,t),t),0;case"AugAssign":{const n=e.target;if(n.k==="Name"){const i=Pn(n,t);return rt(n,En(e.op,i,yield*fe(e.value,t)),t),0}if(n.k==="Attr"){const i=O(n.obj,t),o=Ze(i,n.name);return Vs(i,n.name,En(e.op,o,yield*fe(e.value,t))),0}const r=O(n.obj,t),s=O(n.idx,t);return mt(r,s,En(e.op,ge(r,s),yield*fe(e.value,t))),0}case"Return":return t.ret=e.value?yield*fe(e.value,t):null,Ke;case"If":return V(yield*fe(e.test,t))?yield*ut(e.body,t):yield*ut(e.orelse,t);case"While":for(;V(yield*fe(e.test,t));){const n=yield*ut(e.body,t);if(n===yn)return 0;if(n===Ke)return Ke;we()}return yield*ut(e.orelse,t);case"For":{const n=yield*fe(e.iter,t);if(e.isAsync){const s=me(n,"__aiter__",[],null);for(;;){let i;try{i=yield*wr(me(s,"__anext__",[],null))}catch(a){if(a instanceof de&&Ye(a,m.StopAsyncIteration))break;throw a}st(e.target,i,t);const o=yield*ut(e.body,t);if(o===yn)return 0;if(o===Ke)return Ke}return yield*ut(e.orelse,t)}const r=Q(n);for(let s=r();s!==N;s=r()){st(e.target,s,t);const i=yield*ut(e.body,t);if(i===yn)return 0;if(i===Ke)return Ke;we()}return yield*ut(e.orelse,t)}case"Try":{let n=0,r=!1;try{let s=null;try{n=yield*ut(e.body,t)}catch(i){if(s=Ft(i),!s)throw r=!0,i}if(s){let i=null;for(const o of e.handlers)if(za(o,s,t)){i=o;break}if(!i)throw s;i.target&&rt(i.target,rn(s),t),g.excStack.push(s);try{n=yield*ut(i.body,t)}finally{g.excStack.splice(g.excStack.lastIndexOf(s),1)}}else n===0&&e.orelse.length&&(n=yield*ut(e.orelse,t))}catch(s){throw Ft(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=yield*ut(e.finalbody,t);if(s!==0)return s}}return n}case"With":return yield*Ha(e,0,t);case"Match":{const n=yield*fe(e.subject,t);for(const r of e.cases)if(qt(r.pattern,n,t)&&(!r.guard||V(O(r.guard,t))))return yield*ut(r.body,t);return 0}case"Raise":{if(e.exc&&e.exc.y){const n=yield*fo(e.exc,t);throw so({exc:{k:"Val",v:n},cause:e.cause,line:e.line},t)}throw so(e,t)}case"Assert":if(!V(yield*fe(e.test,t)))throw u("AssertionError",e.msg?re(O(e.msg,t)):"",e.line);return 0;case"Del":return wt(e,t)}return wt(e,t)}function*Ha(e,t,n){if(t===e.items.length)return yield*ut(e.body,n);const r=e.items[t],s=yield*fe(r.ctx,n),i=e.isAsync,o=Bs(s,i?"__aenter__":"__enter__"),a=Bs(s,i?"__aexit__":"__exit__");if(o===void 0||a===void 0)throw u("TypeError",`'${T(s)}' object does not support the ${i?"asynchronous ":""}context manager protocol`,e.line);let l=v(o,s,[]);i&&(l=yield*wr(l)),r.target&&st(r.target,l,n);let f;try{f=yield*Ha(e,t+1,n)}catch(_){const d=Ft(_);if(!d)throw _;const h=rn(d);let x=v(a,s,[h.cls,h,null]);if(i&&(x=yield*wr(x)),V(x))return 0;throw d}const c=v(a,s,[null,null,null]);return i&&(yield*wr(c)),f}function*js(e){if(!(e instanceof He)){const r=Q(e);for(let s=r();s!==N;s=r())yield s;return null}let t=0,n=null;for(;;){let r;try{r=Lt(e,t,n)}catch(s){throw s}if(r===N)return e.ret;try{n=yield r,t=0}catch(s){if(s instanceof de&&Ye(s,m.GeneratorExit))throw Ga(e),s;t=1,n=s}}}function*wr(e){if(e instanceof He&&e.kind==="coro")return yield*js(e);if(e!==null&&typeof e=="object"&&e.cls){const t=D(e.cls,"__await__");if(t!==void 0)return yield*js(v(t,e,[]))}if(e instanceof He&&e.isIterCoro)return yield*js(e);throw u("TypeError",`'${T(e)}' object can't be awaited`)}class ao{constructor(t){this.v=t}}function*Bu(e,t,n){for(;;){const r=Lt(e,t,n);if(r===N)throw u("StopAsyncIteration","");if(r instanceof ao)return r.v;try{n=yield r,t=0}catch(s){t=1,n=s}}}const lo=(e,t,n,r)=>new He(null,e.env,"coro",()=>Bu(e,t,n),r);function*Pu(e){if(e.state===Wa||e.state===Wt)return e.state=Wt,null;let t=1,n=kn(nn(m.GeneratorExit,[]),g.line);for(;;){let r;try{r=Lt(e,t,n)}catch(s){if(s instanceof de&&(Ye(s,m.GeneratorExit)||Ye(s,m.StopAsyncIteration)))return null;throw s}if(r===N)return null;if(r instanceof ao)throw u("RuntimeError","async generator ignored GeneratorExit");try{n=yield r,t=0}catch(s){t=1,n=s}}}function ju(e){switch(e.k){case"BinOp":return["l","r"];case"Unary":case"Starred":return["e"];case"Attr":return["obj"];case"Index":return e.idx.k==="Slice"?["obj"]:["obj","idx"];case"NamedExpr":return["value"]}return null}function*fo(e,t){switch(e.k){case"Yield":{const r=e.e?yield*fe(e.e,t):null;return yield t.f!==null&&t.f.node.isAsync?new ao(r):r}case"YieldFrom":{const r=yield*fe(e.e,t);if(r instanceof He&&r.kind==="coro")throw u("TypeError","cannot 'yield from' a coroutine object in a non-coroutine generator");return yield*js((r instanceof He,r))}case"Await":return yield*wr(yield*fe(e.e,t));case"BoolOp":{const r=yield*fe(e.l,t);return e.op==="and"?V(r)?yield*fe(e.r,t):r:V(r)?r:yield*fe(e.r,t)}case"IfExp":return V(yield*fe(e.test,t))?yield*fe(e.body,t):yield*fe(e.orelse,t);case"Compare":{let r=yield*fe(e.first,t);for(let s=0;s<e.ops.length;s++){const i=yield*fe(e.rest[s],t);if(!Br(e.ops[s],r,i))return!1;r=i}return!0}case"List":case"Tuple":case"Set":{const r=[];for(const s of e.items)if(s.k==="Starred")for(const i of hn(yield*fe(s.e,t)))r.push(i);else r.push(yield*fe(s,t));return e.k==="List"?r:e.k==="Tuple"?new b(r):Ea(r,!1)}case"Dict":{const r=new $;for(let s=0;s<e.keys.length;s++){if(e.keys[s]===null){pt(r,yield*fe(e.vals[s],t));continue}const i=yield*fe(e.keys[s],t);ce(r,i,yield*fe(e.vals[s],t))}return r}case"Call":{const r=e.fn;let s;r.k==="Attr"?s=Ze(yield*fe(r.obj,t),r.name):s=yield*fe(r,t);const i=[];for(const a of e.args){const l=yield*fe(a.e,t);if(a.star)for(const f of Ls(l))i.push(f);else i.push(l)}let o=null;for(const a of e.kwargs){const l=yield*fe(a.e,t);if(o||(o=new ne),a.name!==null)o[a.name]=l;else{const f=new $;pt(f,l);for(const[c,_]of f.m.values())o[c]=_}}return z(s,i,o)}case"Comp":{const r=yield*fe(e.gens[0].iter,t),s=Ct(new ne,t.isClass?t.parent:t,!1,null),i=e.kind==="list"?[]:e.kind==="set"?new X(!1):new $;return yield*Ka(e,0,s,r,i),i}case"FStr":{let r="";for(const s of e.parts){if(typeof s=="string"){r+=s;continue}let i=yield*fe(s.e,t);s.conv==="r"?i=J(i):s.conv==="s"?i=re(i):s.conv==="a"&&(i=gr(i)),r+=Er(i,typeof s.spec=="string"?s.spec:no(s.spec,t))}return r}}const n=ju(e);if(n){const r=Object.assign({},e);for(const s of n)r[s]={k:"Val",v:yield*fe(e[s],t)};return O(r,t)}throw u("SyntaxError","'yield' can't be used in this part of an expression in this game",e.line)}function Oe(e,t){const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r].d[t];if(s!==void 0)return s}}function D(e,t){if(!e.user)return;const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r];if(!s.user)continue;const i=s.d[t];if(i!==void 0)return i}}function he(e,t){if(e===t)return!0;if(t instanceof b)return t.items.some(n=>he(e,n));if(t instanceof gt)return t.args.some(n=>he(e,n===null?m.NoneType:n));if(t instanceof H&&t.subhook){const n=t.subhook(e);if(n!==void 0)return n}return e.mro.includes(t)}const Za=(e,t)=>he(Fe(e),t);function vt(e){const t=e.bases.map(r=>r.mro.slice()).concat([e.bases.slice()]),n=[e];for(;;){const r=t.filter(i=>i.length);if(!r.length)return n;let s=null;for(const i of r){const o=i[0];if(!r.some(a=>a.indexOf(o)>0)){s=o;break}}if(!s)throw u("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${e.bases.map(i=>i.name).join(", ")}`);n.push(s);for(const i of r)i[0]===s&&i.shift()}}function Xa(e){let t="object";for(const n of e)if(n.layout!=="object"){if(t!=="object"&&t!==n.layout&&!(t==="exc"&&n.layout==="exc"))throw u("TypeError","multiple bases have instance lay-out conflict");t=n.layout}return t}function Vu(e,t){const n=e.decorators.map(h=>O(h,t)),r=e.tparams?Xo(e.tparams,t.isClass?t.parent:t,e.line):null,s=r||t,i=[];for(const h of e.bases)h.star?i.push(...hn(O(h.e,s))):i.push(O(h.e,s));const o=new ne;for(const h of e.keywords)if(h.name===null){const x=new $;pt(x,O(h.e,s));for(const[y,E]of x.m.values())o[y]=E}else o[h.name]=O(h.e,s);const a=new ne;a.__module__=g.globals.__name__!==void 0?g.globals.__name__:"__main__",a.__qualname__=t.isClass?t.vars.__qualname__+"."+e.name:t.f?t.f.qualname+".<locals>."+e.name:e.name,e.doc!==null&&e.doc!==void 0&&(a.__doc__=e.doc);const l=Ct(a,r||(t.isClass?t.parent:t),!0,null);l.ann=null;const f=Ja(i);let c=o.metaclass;if(delete o.metaclass,c===void 0)for(const h of f)h.meta&&h.meta.user&&(c===void 0||he(h.meta,c))&&(c=h.meta);const _=g.line;it(e.body,l),g.line=_;let d;c!==void 0&&!(c instanceof H&&!c.user)?d=z(c,[e.name,new b(i),Uu(a,l)],Gt(o)?o:null):d=Qa(e.name,f,a,c instanceof H&&c!==m.type?c:null,o,l),r&&d instanceof H&&(d.tparams=r.tparams,d.generic=!0);for(let h=n.length-1;h>=0;h--)d=z(n[h],[d],null);rt(e.target,d,t)}function Ja(e){const t=[];for(const n of e)if(n instanceof H)t.push(n);else if(n instanceof et&&n.origin instanceof H)t.push(n.origin);else if(n!==null&&typeof n=="object"&&n.mroEntry)t.push(n.mroEntry);else throw u("TypeError",`bases must be types, not ${T(n)}`);return t}function Qa(e,t,n,r,s,i){t.length||(t=[m.object]);for(const l of t)if(l.final)throw u("TypeError",`type '${l.name}' is not an acceptable base type`);if(!r)for(const l of t){const f=l.meta;f&&(!r||he(f,r))&&(r=f)}const o=new H(e,t,n,r&&r!==m.type?r:null);o.module=n.__module__||"__main__",o.qualname=n.__qualname__||e,delete n.__qualname__,o.user=!0;for(const l of t)l.user&&(l.subs||(l.subs=[])).push(o);if(o.mro=vt(o),o.layout=Xa(t),Ni(n,"__slots__")){const l=n.__slots__,f=typeof l=="string"?[l]:Z(l).map(d=>re(d)),c=new Set(f);let _=!1;for(const d of o.mro.slice(1))if(d.user)if(d.slots)for(const h of d.slots)c.add(h);else _=!0;_||(o.slots=c)}n.__doc__!==void 0&&(o.doc=n.__doc__),o.ann=i?i.ann:null,n.__new__ instanceof Ne&&(n.__new__=new kt(n.__new__));for(const l of["__init_subclass__","__class_getitem__"])n[l]instanceof Ne&&(n[l]=new Ce(n[l]));Ni(n,"__eq__")&&!Ni(n,"__hash__")&&(n.__hash__=null);for(const l in n){let f=n[l];if((f instanceof kt||f instanceof Ce)&&(f=f.f),f instanceof Et){f.name===null&&(f.name=l);for(const c of[f.fget,f.fset,f.fdel])c instanceof Ne&&i&&c.ce===i&&(c.owner=o)}f instanceof Ne&&i&&f.ce===i&&(f.owner=o)}o.ga=!!D(o,"__getattribute__")||!!D(o,"__getattr__"),t.some(l=>l.seqMatch)&&(o.seqMatch=!0);for(const l of t)l.onSubclass&&l.onSubclass(o);for(const l in n){const f=n[l];if(f!==null&&typeof f=="object"&&f.cls){const c=D(f.cls,"__set_name__");c!==void 0&&v(c,f,[o,l])}}const a=el(o,o,"__init_subclass__");if(a!==void 0&&a!==m.object.d.__init_subclass__)z(a instanceof Ce?new Xe(o,a.f):a,[],Gt(s)?s:null);else if(Gt(s))throw u("TypeError",`${e}.__init_subclass__() takes no keyword arguments`);return o}const Gt=e=>{for(const t in e)return!0;return!1};function Nn(e){const t=new $;for(const n in e)e[n]!==void 0&&ce(t,n,e[n]);return t}function Uu(e,t){const n=Nn(e);return n.cenv=t,n}function Wu(e,t,n){if(e.meta&&e.meta.user){const r=D(e.meta,"__call__");if(r!==void 0)return v(r,e,t,n)}return Vl(e,t,n)}function el(e,t,n){const r=t.mro;let s=r.indexOf(e);for(s++;s>0&&s<r.length;s++){const i=r[s].d[n];if(i!==void 0)return i}}function Gu(e){if(e.length>=1){const t=e[0],n=e.length>1?e[1]:null;if(!(t instanceof H))throw u("TypeError",`super() argument 1 must be a type, not ${T(t)}`);return new ws(t,n)}for(let t=g.frame;t;t=t.parent){const n=t.f;if(n&&n.owner){const r=n.P.args.length?n.P.args[0].name:n.P.vararg;let s=r?t.vars[r]:void 0;if(s instanceof b&&!n.P.args.length&&(s=s.items[0]),s===void 0)throw u("RuntimeError","super(): no arguments");return new ws(n.owner,s)}}throw u("RuntimeError","super(): no arguments")}function Ku(e,t){const n=e.obj,r=n instanceof H&&he(n,e.start),s=r?n:Fe(n),i=el(e.start,s,t);if(i===void 0){if(t==="__class__")return m.super;throw u("AttributeError",`'super' object has no attribute '${t}'`)}return r?i instanceof Ce?new Xe(n,i.f):i instanceof kt?i.f:i:jn(i,n,s)}function tl(e){return e instanceof Et?!0:e!==null&&typeof e=="object"&&e.cls&&e.cls.user?D(e.cls,"__set__")!==void 0||D(e.cls,"__delete__")!==void 0:!1}function jn(e,t,n){if(e instanceof Ne)return new Xe(t,e);if(e instanceof ye)return e.meth||e.bind?new Xe(t,e):e;if(e instanceof Et){if(e.fget===null)throw u("AttributeError",`property '${e.name}' of '${n.name}' object has no getter`);return z(e.fget,[t],null)}if(e instanceof kt)return e.f;if(e instanceof Ce)return new Xe(n,e.f);if(e!==null&&typeof e=="object"&&e.cls&&e.cls.user){const r=D(e.cls,"__get__");if(r!==void 0)return v(r,e,[t,n])}return e}function Jr(e,t){const n=u("AttributeError",`'${T(e)}' object has no attribute '${t}'`);return n.name=t,n}function nl(e,t){const n=e.cls;if(n.ga){const o=D(n,"__getattribute__");if(o!==void 0)try{return v(o,e,[t])}catch(a){const l=D(n,"__getattr__");if(l!==void 0&&a instanceof de&&Ye(a,m.AttributeError))return v(l,e,[t]);throw a}}const r=Oe(n,t);if(r!=null&&tl(r))return jn(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return jn(r,e,n);const i=rl(e,t);if(i!==void 0)return i;if(n.ga){const o=D(n,"__getattr__");if(o!==void 0)return v(o,e,[t])}throw Jr(e,t)}function Yu(e,t){const n=Fe(e),r=Oe(n,t);if(r!=null&&tl(r))return jn(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return jn(r,e,n);const i=rl(e,t);if(i!==void 0)return i;throw Jr(e,t)}function rl(e,t){switch(t){case"__class__":return e.cls;case"__dict__":return sl(e);case"__doc__":return e.cls.doc;case"__module__":return e.cls.module}if(e.cls.layout==="exc"){switch(t){case"args":return e.args;case"__cause__":return e.cause===void 0?null:e.cause;case"__context__":return e.context===void 0?null:e.context;case"__traceback__":return null;case"__suppress_context__":return!!e.cause;case"__notes__":if(e.notes)return e.notes;break}if(t==="value"&&he(e.cls,m.StopIteration))return e.args.items.length?e.args.items[0]:null;if(t==="code"&&he(e.cls,m.SystemExit))return e.args.items.length===1?e.args.items[0]:e.args.items.length?e.args:null;if(t==="name"&&he(e.cls,m.NameError))return null}}function sl(e){(e.d===null||e.d===void 0)&&(e.d=new ne);const t=new $,n=e.d;for(const r in n)n[r]!==void 0&&ce(t,r,n[r]);return t.ns=n,t}function Ze(e,t){if(e instanceof oe)return nl(e,t);if(e instanceof Pe){const r=e.attrs[t];if(r!==void 0)return r;if(t==="__name__")return e.name;if(t==="__dict__")return Nn(e.attrs);const s=u("AttributeError",`module '${e.name}' has no attribute '${t}'`);throw s.name=t,s}if(e instanceof H)return Hu(e,t);if(e!==null&&typeof e=="object"&&e.cls)return nl(e,t);const n=Qs(e);if(n!==null){const r=n[t];if(r!==void 0)return new Zt(e,t,(s,i)=>r(e,s,i||j))}return e instanceof ws?Ku(e,t):Zu(e,t)}function Hu(e,t){const n=Oe(e,t);if(n!==void 0){if(n instanceof kt)return n.f;if(n instanceof Ce)return new Xe(e,n.f);if(n!==null&&typeof n=="object"&&n.cls&&n.cls.user){const i=D(n.cls,"__get__");if(i!==void 0)return v(i,n,[null,e])}return n}switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__module__":return e.module;case"__mro__":return new b(e.mro.slice());case"__bases__":return new b(e.bases.slice());case"__base__":return e.bases.length?e.bases[0]:null;case"__dict__":return Nn(e.d);case"__doc__":return e.doc;case"__class__":return Fe(e);case"__annotations__":return il(e);case"__type_params__":return e.tparams||new b([]);case"mro":return new ye("mro",()=>e.mro.slice());case"__subclasses__":return new ye("__subclasses__",()=>(e.subs||[]).slice());case"__members__":if(e.members)return e.members();break}const r=Oe(e.meta||m.type,t);if(r!==void 0)return jn(r,e,e.meta||m.type);const s=u("AttributeError",`type object '${e.name}' has no attribute '${t}'`);throw s.name=t,s}function il(e){const t=new $;for(const n of e.mro.slice().reverse())if(!(n!==e||!n.ann))for(const r of n.ann){let s;try{s=O(r.node,Ct(n.d,null,!0,null))}catch{s=r.node.k==="Name"?r.node.id:"?"}ce(t,r.name,s)}return t}function Vs(e,t,n){if(e instanceof oe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof H)){const r=e.cls.user?D(e.cls,"__setattr__"):void 0;if(r!==void 0){v(r,e,[t,n]);return}ol(e,t,n);return}if(e instanceof H){if(!e.user)throw u("TypeError",`cannot set '${t}' attribute of immutable type '${e.name}'`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:e.d[t]=n,(t==="__getattr__"||t==="__getattribute__")&&(e.ga=!0);return}if(e instanceof Ne){t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:t==="__defaults__"?e.defaults=n===null?[]:hn(n).slice():(e.d||(e.d=new ne))[t]=n;return}if(e instanceof Pe){e.attrs[t]=n;return}if(e instanceof ye&&e.d){e.d[t]=n;return}throw u("AttributeError",`'${T(e)}' object has no attribute '${t}' and no __dict__ for setting new attributes`)}function ol(e,t,n){const r=e.cls,s=Oe(r,t);if(s instanceof Et){if(s.fset===null)throw u("AttributeError",`property '${s.name}' of '${r.name}' object has no setter`);z(s.fset,[e,n],null);return}if(s!==null&&typeof s=="object"&&s!==void 0&&s.cls&&s.cls.user){const i=D(s.cls,"__set__");if(i!==void 0){v(i,s,[e,n]);return}}if(r.layout==="exc"){if(t==="args"){e.args=new b(Z(n));return}if(t==="__cause__"){e.cause=n;return}if(t==="__context__"){e.context=n;return}if(t==="__traceback__"||t==="__suppress_context__")return}if(t==="__class__"){if(!(n instanceof H))throw u("TypeError","__class__ must be set to a class");e.cls=n;return}if(r.slots&&!r.slots.has(t)&&!r.slots.has("__dict__"))throw u("AttributeError",`'${r.name}' object has no attribute '${t}' and no __dict__ for setting new attributes`);(e.d===null||e.d===void 0)&&(e.d=new ne),e.d[t]=n}function al(e,t){if(e instanceof oe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof H)){const n=e.cls.user?D(e.cls,"__delattr__"):void 0;if(n!==void 0){v(n,e,[t]);return}ll(e,t);return}if(e instanceof H&&e.user&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof Ne&&e.d&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof Pe&&e.attrs[t]!==void 0){delete e.attrs[t];return}throw Jr(e,t)}function ll(e,t){const n=Oe(e.cls,t);if(n instanceof Et){if(n.fdel===null)throw u("AttributeError",`property '${n.name}' of '${e.cls.name}' object has no deleter`);z(n.fdel,[e],null);return}if(!e.d||e.d[t]===void 0)throw Jr(e,t);delete e.d[t]}function Qr(e,t){try{return Ze(e,t),!0}catch(n){if(n instanceof de&&Ye(n,m.AttributeError))return!1;throw n}}function Zu(e,t){if(t==="__class__")return Fe(e);if(typeof e=="bigint"||typeof e=="boolean")switch(t){case"real":case"numerator":return G(e);case"imag":return 0n;case"denominator":return 1n}else if(typeof e=="number"){if(t==="real")return e;if(t==="imag")return 0}else if(e instanceof R){if(t==="real")return e.re;if(t==="imag")return e.im}else if(e instanceof Ee||e instanceof be){if(t==="start"||t==="stop"||t==="step")return e[t]}else if(e instanceof Ne){switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__doc__":return e.doc;case"__module__":return e.g&&e.g.__name__!==void 0?e.g.__name__:"__main__";case"__globals__":return Kn(e.g||g.globals);case"__wrapped__":if(e.d&&e.d.__wrapped__!==void 0)return e.d.__wrapped__;break;case"__defaults__":return e.defaults.length?new b(e.defaults.slice()):null;case"__kwdefaults__":return e.kwdefaults?Nn(e.kwdefaults):null;case"__dict__":return Nn(e.d||new ne);case"__annotations__":if(e.d&&e.d.__annotations__!==void 0)return e.d.__annotations__;if(!e.annDict){const r=new $;if(e.annP)for(const s of e.annP)ce(r,s.name,O(s.e,e.annEnv));e.annDict=r}return e.annDict;case"__closure__":return null;case"__type_params__":return e.tparams||new b([]);case"__code__":return new Pe("code",Object.assign(new ne,{co_name:e.name,co_argcount:BigInt(e.P.args.length),co_varnames:new b(Xi(e.P))}));case"__get__":return new ye("__get__",r=>r[0]===null?e:new Xe(r[0],e));case"__call__":return new ye("__call__",(r,s)=>Dt(e,r,s))}if(e.d){const r=e.d[t];if(r!==void 0)return r}}else if(e instanceof ye){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__doc__")return null;if(t==="__module__")return"builtins";if(t==="__self__")return null;if(t==="__call__")return e;if(e.d){const r=e.d[t];if(r!==void 0)return r}}else{if(e instanceof Xe)return t==="__self__"?e.self:t==="__func__"?e.f:t==="__call__"?e:Ze(e.f,t);if(e instanceof Zt){if(t==="__self__")return e.self;if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__call__")return e}else if(e instanceof Et){if(t==="fget"||t==="fset"||t==="fdel")return e[t];if(t==="__doc__")return e.doc;if(t==="__isabstractmethod__")return[e.fget,e.fset,e.fdel].some(r=>r!==null&&Qr(r,t)&&V(Ze(r,t)));if(t==="getter"||t==="setter"||t==="deleter")return new ye(t,r=>new Et(t==="getter"?r[0]:e.fget,t==="setter"?r[0]:e.fset,t==="deleter"?r[0]:e.fdel,e.doc))}else if(e instanceof kt||e instanceof Ce){if(t==="__func__"||t==="__wrapped__")return e.f;if(t==="__isabstractmethod__")return Qr(e.f,t)&&V(Ze(e.f,t))}else if(e instanceof He){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="gi_running"||t==="cr_running")return e.state===Ps;if(t==="gi_frame"||t==="cr_frame")return e.state===Wt?null:vr}else{if(e instanceof et)return t==="__origin__"?e.origin:t==="__args__"?new b(e.args):Ze(e.origin,t);if(e instanceof gt&&t==="__args__")return new b(e.args)}}if(t==="__doc__")return null;const n=Xu(e,t);if(n!==null)return n;throw Jr(e,t)}function Xu(e,t){const n=/^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(t),r={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and:"&",or:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"},s=o=>new Zt(e,t,o);if(n){const o=r[n[2]];return s(a=>{try{return n[1]?Ge(o,a[0],e):Ge(o,e,a[0])}catch(l){if(l instanceof de&&l.pyType==="TypeError")return se;throw l}})}const i={__eq__:"==",__ne__:"!=",__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];if(i)return s(o=>{try{return Br(i,e,o[0])}catch(a){if(a instanceof de&&a.pyType==="TypeError")return se;throw a}});switch(t){case"__len__":return s(()=>ht(e));case"__str__":return s(()=>re(e));case"__repr__":return s(()=>J(e));case"__hash__":return s(()=>Dn(e));case"__bool__":return s(()=>V(e));case"__iter__":return s(()=>fl(e));case"__next__":if(e instanceof xe||e instanceof He)return s(()=>cl(e,void 0));break;case"__contains__":return s(o=>qn(e,o[0]));case"__getitem__":return s(o=>ge(e,o[0]));case"__setitem__":return s(o=>(mt(e,o[0],o[1]),null));case"__delitem__":return s(o=>(Kt(e,o[0]),null));case"__neg__":return s(()=>cr("-",e));case"__pos__":return s(()=>cr("+",e));case"__abs__":return s(()=>z(Ve.abs,[e],null));case"__int__":return s(()=>z(m.int,[e],null));case"__float__":return s(()=>z(m.float,[e],null));case"__index__":if(pe(e))return s(()=>G(e));break;case"__format__":return s(o=>Er(e,o[0]));case"__sizeof__":return s(()=>64n);case"__init__":return s(()=>null);case"__reversed__":return s(()=>z(m.reversed,[e],null))}return null}function fl(e){if(e instanceof xe||e instanceof He)return e;if(ue(e)&&D(e.cls,"__next__")!==void 0&&D(e.cls,"__iter__")!==void 0){const t=v(D(e.cls,"__iter__"),e,[]);if(t!==null&&typeof t=="object"&&t.cls)return t}return new xe(Q(e),ul(e))}function ul(e){return typeof e=="string"?"str_ascii_iterator":Array.isArray(e)?"list_iterator":e instanceof b?"tuple_iterator":e instanceof Ee?"range_iterator":e instanceof $?"dict_keyiterator":e instanceof X?"set_iterator":e instanceof C?"bytes_iterator":e instanceof We?e.kind==="items"?"dict_itemiterator":e.kind==="values"?"dict_valueiterator":"dict_keyiterator":"iterator"}function cl(e,t){let n;if(e instanceof xe)n=e.next();else if(e instanceof He)n=Lt(e,0,null);else if(ue(e)){const r=D(e.cls,"__next__");if(r===void 0)throw u("TypeError",`'${T(e)}' object is not an iterator`);if(t===void 0)return v(r,e,[]);try{return v(r,e,[])}catch(s){if(s instanceof de&&Xr(s))return t;throw s}}else throw u("TypeError",`'${T(e)}' object is not an iterator`);if(n===N){if(t!==void 0)return t;throw yr(e instanceof He?e.ret:null)}return n}function Re(e){if(typeof e=="bigint")return e;if(typeof e=="boolean")return e?1n:0n;if(ue(e)){const t=D(e.cls,"__index__");if(t!==void 0){const n=v(t,e,[]);if(pe(n))return G(n)}}return null}function ct(e,t,n){let r;if(typeof e=="bigint")r=Number(e);else{const s=Re(e);if(s===null)throw u("TypeError",`${n} indices must be integers or slices, not ${T(e)}`);r=Number(s)}if(r<0&&(r+=t),r<0||r>=t||!Number.isSafeInteger(r))throw u("IndexError",`${n} index out of range`);return r}function bt(e){const t=u("KeyError",J(e));return t.args=[e],t}function ge(e,t){if(Array.isArray(e)&&!e.cls){if(typeof t=="bigint"){let n=Number(t);if(n<0&&(n+=e.length),n>=0&&n<e.length)return e[n];throw u("IndexError","list index out of range")}return t instanceof be?sn(e,t.start,t.stop,t.step):e[ct(t,e.length,"list")]}if(e instanceof $&&!e.cls){const n=dt(e,t);if(n!==void 0)return n;throw bt(t)}if(typeof e=="string"){if(t instanceof be)return sn(e,t.start,t.stop,t.step);const n=Xt(e);return n?n[ct(t,n.length,"string")]:e[ct(t,e.length,"string")]}return Ju(e,t)}function Ju(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=D(e.cls,"__getitem__");if(n!==void 0)return v(n,e,[t]);if(e instanceof $){const r=dt(e,t);if(r!==void 0)return r;const s=D(e.cls,"__missing__");if(s!==void 0)return v(s,e,[t]);throw bt(t)}if(Array.isArray(e))return t instanceof be?sn(e,t.start,t.stop,t.step):e[ct(t,e.length,"list")]}if(e instanceof b)return t instanceof be?sn(e,t.start,t.stop,t.step):e.items[ct(t,e.items.length,"tuple")];if(e instanceof Ee){if(t instanceof be)return sn(e,t.start,t.stop,t.step);const n=ct(t,Number(e.length),"range object");return e.start+e.step*BigInt(n)}if(e instanceof C)return t instanceof be?sn(e,t.start,t.stop,t.step):BigInt(e.a[ct(t,e.a.length,e.mut?"bytearray":"index")]);if(e instanceof H){const n=Oe(e,"__class_getitem__");if(n!==void 0)return z(n instanceof Ce?new Xe(e,n.f):n,[t],null);if(!e.user||e.generic)return new et(e,t instanceof b?t.items:[t]);throw u("TypeError",`type '${e.name}' is not subscriptable`)}if(e instanceof et)return new et(e.origin,t instanceof b?t.items:[t]);if(e instanceof We)throw u("TypeError",`'${T(e)}' object is not subscriptable`);if(e instanceof ye&&e.getitem)return e.getitem(t);throw u("TypeError",`'${T(e)}' object is not subscriptable`)}function mt(e,t,n){if(Array.isArray(e)&&!e.cls){if(t instanceof be){es(e,t.start,t.stop,t.step,n);return}e[ct(t,e.length,"list assignment")]=n;return}if(e instanceof $&&!e.cls){ce(e,t,n),e.ns&&typeof t=="string"&&(e.ns[t]=n);return}if(e!==null&&typeof e=="object"&&e.cls){const r=D(e.cls,"__setitem__");if(r!==void 0){v(r,e,[t,n]);return}if(e instanceof $){ce(e,t,n);return}if(Array.isArray(e)){t instanceof be?es(e,t.start,t.stop,t.step,n):e[ct(t,e.length,"list assignment")]=n;return}}if(e instanceof C&&e.mut){if(t instanceof be){es(e,t.start,t.stop,t.step,n);return}const r=Re(n);if(r===null||r<0n||r>255n)throw u(r===null?"TypeError":"ValueError",r===null?`'${T(n)}' object cannot be interpreted as an integer`:"byte must be in range(0, 256)");e.a[ct(t,e.a.length,"bytearray")]=Number(r);return}throw u("TypeError",`'${T(e)}' object does not support item assignment`)}function Kt(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=D(e.cls,"__delitem__");if(n!==void 0){v(n,e,[t]);return}}if(Array.isArray(e)||e instanceof C&&e.mut){const n=Array.isArray(e)?e:e.a;if(t instanceof be){const[r,s,i,o]=br(n.length,t.start,t.stop,t.step);if(i===1){o>0&&n.splice(r,o);return}const a=[];for(let l=0,f=r;l<o;l++,f+=i)a.push(f);a.sort((l,f)=>f-l).forEach(l=>n.splice(l,1));return}n.splice(ct(t,n.length,Array.isArray(e)?"list assignment":"bytearray"),1);return}if(e instanceof $){if(!dr(e,t))throw bt(t);e.ns&&typeof t=="string"&&delete e.ns[t];return}throw u("TypeError",`'${T(e)}' object doesn't support item deletion`)}function Us(e,t,n,r){const s=Re(e);if(s===null)throw u("TypeError","slice indices must be integers or None or have an __index__ method");let i=s<-9007199254740991n?-1/0:s>9007199254740991n?1/0:Number(s);return i<0?(i+=t,i<n&&(i=n)):i>r&&(i=r),i}function br(e,t,n,r){let s=1;if(r!=null){const l=Re(r);if(l===null)throw u("TypeError","slice indices must be integers or None or have an __index__ method");if(l===0n)throw u("ValueError","slice step cannot be zero");s=l>9007199254740991n?9007199254740991:l<-9007199254740991n?-9007199254740991:Number(l)}let i,o;s>0?(i=t==null?0:Us(t,e,0,e),o=n==null?e:Us(n,e,0,e)):(i=t==null?e-1:Us(t,e,-1,e-1),o=n==null?-1:Us(n,e,-1,e-1));const a=s>0?o>i?Math.floor((o-i-1)/s)+1:0:i>o?Math.floor((i-o-1)/-s)+1:0;return[i,o,s,a]}function sn(e,t,n,r){if(typeof e=="string"){const s=Xt(e),i=s?s.length:e.length,[o,a,l,f]=br(i,t,n,r);if(l===1)return s?s.slice(o,a).join(""):e.slice(o,Math.max(o,a));let c="";for(let _=0,d=o;_<f;_++,d+=l)c+=s?s[d]:e[d];return c}if(e!==null&&typeof e=="object"&&e.cls){const s=D(e.cls,"__getitem__");if(s!==void 0)return v(s,e,[new be(t,n,r)])}return _l(e,t,n,r)}function _l(e,t,n,r){if(typeof e=="string")return sn(e,t,n,r);let s=Array.isArray(e)?e:e instanceof b?e.items:e instanceof C?e.a:null;if(e instanceof Ee){const[c,,_,d]=br(Number(e.length),t,n,r),h=e.start+e.step*BigInt(c),x=e.step*BigInt(_);return new Ee(h,h+x*BigInt(d),x)}if(!s)throw e instanceof $||e instanceof X?u("TypeError","unhashable type: 'slice'"):u("TypeError",`'${T(e)}' object is not subscriptable`);const[i,o,a,l]=br(s.length,t,n,r);let f;if(a===1)f=s.slice(i,Math.max(i,o));else{f=new Array(l);for(let c=0,_=i;c<l;c++,_+=a)f[c]=s[_]}return Array.isArray(e)?f:e instanceof C?new C(f,e.mut):new b(f)}function es(e,t,n,r,s){if(e!==null&&typeof e=="object"&&e.cls){const i=D(e.cls,"__setitem__");if(i!==void 0){v(i,e,[new be(t,n,r),s]);return}}dl(e,t,n,r,s)}function dl(e,t,n,r,s){const i=Array.isArray(e)?e:e instanceof C&&e.mut?e.a:null;if(!i)throw u("TypeError",`'${T(e)}' object does not support item assignment`);const o=e instanceof C?Rt(s):Z(s),[a,l,f,c]=br(i.length,t,n,r);if(f===1){const _=Math.max(0,l-a);if(o.length>1e5){const d=i.splice(a,_);d.length=0;const h=i.splice(a);for(const x of o)i.push(x);for(const x of h)i.push(x)}else i.splice(a,_,...o);return}if(o.length!==c)throw u("ValueError",`attempt to assign sequence of size ${o.length} to extended slice of size ${c}`);for(let _=0,d=a;_<c;_++,d+=f)i[d]=o[_]}function ht(e){if(typeof e=="string")return BigInt(Se(e));if(e!==null&&typeof e=="object"){if(e.cls){const t=D(e.cls,"__len__");if(t!==void 0){const n=v(t,e,[]);if(!pe(n))throw u("TypeError",`'${T(n)}' object cannot be interpreted as an integer`);const r=G(n);if(r<0n)throw u("ValueError","__len__() should return >= 0");return r}}if(Array.isArray(e))return BigInt(e.length);if(e instanceof b)return BigInt(e.items.length);if(e instanceof $||e instanceof X)return BigInt(e.m.size);if(e instanceof Ee)return e.length;if(e instanceof C)return BigInt(e.a.length);if(e instanceof We)return BigInt(e.d.m.size);if(e instanceof H&&e.iterMembers)return BigInt(e.iterMembers().length)}throw u("TypeError",`object of type '${T(e)}' has no len()`)}function Rt(e){if(e instanceof C)return e.a.slice();if(typeof e=="string")throw u("TypeError","can't concat str to bytes");return Z(e).map(t=>{const n=Re(t);if(n===null)throw u("TypeError",`'${T(t)}' object cannot be interpreted as an integer`);if(n<0n||n>255n)throw u("ValueError","bytes must be in range(0, 256)");return Number(n)})}const Qu=/^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;function Ws(e,t){const n=Qu.exec(e);if(!n)throw u("ValueError",`Invalid format specifier '${e}' for object of type '${t}'`);const r={fill:n[1]===void 0?null:n[1],align:n[2]||null,sign:n[3]||null,z:!!n[4],alt:!!n[5],zero:!!n[6],width:n[7]?+n[7]:0,group:n[8]||null,prec:n[9]===void 0?null:n[9]===""?-1:+n[9],fgroup:n[10]||null,type:n[11]||""};if(r.prec===-1){if(!r.fgroup)throw u("ValueError","Format specifier missing precision");r.prec=null}if(r.zero&&r.fill===null&&(r.fill="0"),r.fill===null&&(r.fill=" "),r.width>4e6||r.prec!==null&&r.prec>4e6)throw u("ValueError","Too many decimal digits in format string");return r}function Gs(e,t,n,r){const s=Se(e);if(s>=t)return e;const i=t-s;if(r==="<")return e+n.repeat(i);if(r==="^"){const o=i>>1;return n.repeat(o)+e+n.repeat(i-o)}return n.repeat(i)+e}function pl(e,t,n,r){let s="",i=0,o=e.length;for(;;){if(o>0){i===n&&(s=t+s,i=0),s=e[--o]+s,i++;continue}if(s.length>=r)break;if(i===n&&(s=t+s,i=0,s.length>=r)){s="0"+s;break}s="0"+s,i++}return s}function ml(e,t,n,r,s,i){if(i==="="){const o=t.length+n.length+r.length+Se(s);return t+n+(e.width>o?e.fill.repeat(e.width-o):"")+r+s}return Gs(t+n+r+s,e.width,e.fill,i)}const Ks=(e,t)=>e?"-":t.sign==="+"?"+":t.sign===" "?" ":"";function xr(e,t){const[n,r]=zi(e);let s=n,i=1n;r>0?s<<=BigInt(r):r<0&&(i<<=BigInt(-r)),t>0?s*=10n**BigInt(t):t<0&&(i*=10n**BigInt(-t));let o=s/i;const a=(s-o*i)*2n;return(a>i||a===i&&o&1n)&&(o+=1n),o}function ec(e){nt.setFloat64(0,e);const t=nt.getUint32(0),n=nt.getUint32(4),r=t>>>20&2047,s=(r||1)-1075;if(n!==0)return s+31-Math.clz32(n&-n);const i=t&1048575|(r?1048576:0);return s+63-Math.clz32(i&-i)}function hl(e,t){let n=Math.floor(Math.log10(e));const r=10n**BigInt(t),s=r/10n;let i=xr(e,t-1-n);return i>=r?(n++,i=xr(e,t-1-n)):i<s&&(n--,i=xr(e,t-1-n),i>=r&&(n++,i=xr(e,t-1-n))),[i.toString(),n+1]}function Ys(e,t,n){let r;if(e<1e21&&t<=100&&(e===0||ec(e)!==-(t+1)))r=e.toFixed(t);else{const s=xr(e,t).toString().padStart(t+1,"0");r=t>0?s.slice(0,s.length-t)+"."+s.slice(s.length-t):s}return n&&t===0?r+".":r}const gl=e=>"e"+(e<0?"-":"+")+String(Math.abs(e)).padStart(2,"0");function uo(e,t,n){let r,s=0;if(e===0)r="0".repeat(t+1);else{const i=hl(e,t+1);r=i[0],s=i[1]-1}return r[0]+(t>0?"."+r.slice(1):n?".":"")+gl(s)}function ts(e,t,n,r){t===0&&(t=1);let s="0",i=1;return e!==0&&([s,i]=hl(e,t)),s=n?s.padEnd(t,"0"):s.replace(/0+$/,"")||"0",i<=-4||i>(r?t-1:t)?s[0]+(s.length>1?"."+s.slice(1):n?".":"")+gl(i-1):i<=0?"0."+"0".repeat(-i)+s:i>=s.length?s+"0".repeat(i-s.length)+(n?".":r?".0":""):s.slice(0,i)+"."+s.slice(i)}function Er(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=Oe(e.cls,"__format__");if(n!==void 0&&!n.dflt){const r=v(n,e,[t]);if(typeof r!="string")throw u("TypeError",`__format__ must return a str, not ${T(r)}`);return r}}switch(typeof e){case"string":return t===""?e:tc(e,t);case"bigint":return t===""?fr(e):yl(e,t,"int");case"boolean":return t===""?e?"True":"False":yl(e?1n:0n,t,"bool");case"number":return t===""?Jt(e):wl(e,Ws(t,"float"))}if(e instanceof R)return rc(e,t);if(t==="")return re(e);throw u("TypeError",`unsupported format string passed to ${T(e)}.__format__`)}function tc(e,t){const n=Ws(t,"str");if(n.type&&n.type!=="s")throw u("ValueError",`Unknown format code '${n.type}' for object of type 'str'`);if(n.sign)throw u("ValueError","Sign not allowed in string format specifier");if(n.alt)throw u("ValueError","Alternate form (#) not allowed in string format specifier");if(n.z)throw u("ValueError","Negative zero coercion (z) not allowed in format specifier");if(n.align==="=")throw u("ValueError","'=' alignment not allowed in string format specifier");if(n.group)throw u("ValueError",`Cannot specify '${n.group}' with 's'.`);return Gs(n.prec!==null?Hs(e,0,n.prec):e,n.width,n.fill,n.align||"<")}const nc={b:2,o:8,x:16,X:16,d:10,n:10,"":10};function yl(e,t,n){const r=Ws(t,n),s=r.type;if(s&&"eEfFgG%".includes(s))return wl(lt(e),r);if(s==="s")throw u("ValueError",`Unknown format code 's' for object of type '${n}'`);if(r.prec!==null)throw u("ValueError","Precision not allowed in integer format specifier");if(r.z)throw u("ValueError","Negative zero coercion (z) not allowed in integer format specifier");if(r.group&&(s==="c"||s==="n"||r.group===","&&s&&"boxX".includes(s)))throw u("ValueError",`Cannot specify '${r.group}' with '${s}'.`);const i=r.align||(r.zero?"=":">");if(s==="c"){if(r.sign)throw u("ValueError","Sign not allowed with integer format specifier 'c'");if(r.alt)throw u("ValueError","Alternate form (#) not allowed with integer format specifier 'c'");if(e<0n||e>0x10ffffn)throw u("OverflowError","%c arg not in range(0x110000)");return Gs(String.fromCodePoint(Number(e)),r.width,r.fill,i==="="?">":i)}const o=nc[s],a=e<0n,l=a?-e:e;let f=o===10?fr(l):l.toString(o);s==="X"&&(f=f.toUpperCase());const c=Ks(a,r),_=r.alt&&o!==10?"0"+s:"";return r.group&&(f=pl(f,r.group,o===10?3:4,r.fill==="0"&&i==="="?r.width-c.length-_.length:0)),ml(r,c,_,f,"",i)}function wl(e,t){const n=t.type,r=t.prec;if(n&&"bcdoxXs".includes(n))throw u("ValueError",`Unknown format code '${n}' for object of type 'float'`);if(t.group&&n==="n")throw u("ValueError",`Cannot specify '${t.group}' with 'n'.`);let s=e<0||Object.is(e,-0),i;const o=Math.abs(e);if(!Number.isFinite(e))i=Number.isNaN(e)?"nan":"inf",Number.isNaN(e)&&(s=!1),(n==="E"||n==="F"||n==="G")&&(i=i.toUpperCase()),n==="%"&&(i+="%");else switch(n){case"f":case"F":i=Ys(o,r===null?6:r,t.alt);break;case"%":i=Ys(o*100,r===null?6:r,t.alt)+"%";break;case"e":case"E":i=uo(o,r===null?6:r,t.alt),n==="E"&&(i=i.toUpperCase());break;case"g":case"G":case"n":i=ts(o,r===null?6:r,t.alt,!1),n==="G"&&(i=i.toUpperCase());break;default:i=r===null?Jt(o):ts(o,r,t.alt,!0)}s&&t.z&&!/[1-9]/.test(i)&&(s=!1);const a=Ks(s,t),l=t.align||(t.zero?"=":">"),f=/^(\d*)([\s\S]*)$/.exec(i);let c=f[1],_=f[2];return t.fgroup&&(_=_.replace(/^\.(\d+)/,(d,h)=>"."+h.replace(/(\d{3})(?=\d)/g,"$1"+t.fgroup))),t.group&&c&&(c=pl(c,t.group,3,t.fill==="0"&&l==="="?t.width-a.length-_.length:0)),ml(t,a,"",c,_,l)}function rc(e,t){if(t==="")return fa(e);const n=Ws(t,"complex"),r=n.type;if(n.zero)throw u("ValueError","Zero padding is not allowed in complex format specifier");if(n.align==="=")throw u("ValueError","'=' alignment flag is not allowed in complex format specifier");if(r&&!"eEfFgGn".includes(r))throw u("ValueError",`Unknown format code '${r}' for object of type 'complex'`);const s=n.prec===null?6:n.prec,i=f=>{const c=Math.abs(f);return Number.isNaN(f)?"nan":c===1/0?"inf":r?r==="f"||r==="F"?Ys(c,s,n.alt):r==="e"||r==="E"?uo(c,s,n.alt):ts(c,s,n.alt,!1):n.prec===null?Mi(c):ts(c,n.prec,n.alt,!1)},o=f=>(f<0||Object.is(f,-0))&&!Number.isNaN(f),a=!r&&e.re===0&&!Object.is(e.re,-0);let l=a?"":Ks(o(e.re),n)+i(e.re);return l+=(o(e.im)?"-":a?Ks(!1,n):"+")+i(e.im)+"j",!r&&!a&&(l="("+l+")"),(r==="E"||r==="F"||r==="G")&&(l=l.toUpperCase()),Gs(l,n.width,n.fill,n.align||">")}function bl(e,t,n){const r=t instanceof b,s=r?t.items:null,i=!r&&(t instanceof $||Array.isArray(t)||t instanceof Ee||t instanceof C||ue(t)&&D(t.cls,"__getitem__")!==void 0);let o=0,a="",l=0;const f=e.length,c=()=>{if(r){if(o>=s.length)throw u("TypeError","not enough arguments for format string");return s[o++]}if(o>0)throw u("TypeError","not enough arguments for format string");return o=1,t};for(;l<f;){const _=e.indexOf("%",l);if(_<0){a+=e.slice(l);break}if(a+=e.slice(l,_),l=_+1,l>=f)throw u("ValueError","incomplete format");let d,h=!1;if(e[l]==="("){if(!i)throw u("TypeError","format requires a mapping");let M=1,F=l+1;for(;F<f&&M;)e[F]==="("?M++:e[F]===")"&&M--,F++;if(M)throw u("ValueError","incomplete format key");const W=e.slice(l+1,F-1);d=ge(t,n?new C(Array.from(W,Ie=>Ie.charCodeAt(0)),!1):W),h=!0,l=F}let x="";for(;l<f&&"-+ #0".includes(e[l]);)x+=e[l++];let y=0;if(e[l]==="*"){const M=c();if(!pe(M))throw u("TypeError","* wants int");y=Number(G(M)),y<0&&(x+="-",y=-y),l++}else{const M=l;for(;l<f&&e[l]>="0"&&e[l]<="9";)l++;l>M&&(y=+e.slice(M,l))}let E=null;if(e[l]===".")if(l++,e[l]==="*"){const M=c();if(!pe(M))throw u("TypeError","* wants int");E=Math.max(0,Number(G(M))),l++}else{const M=l;for(;l<f&&e[l]>="0"&&e[l]<="9";)l++;E=l>M?+e.slice(M,l):0}for(;l<f&&"hlL".includes(e[l]);)l++;if(l>=f)throw u("ValueError","incomplete format");const k=e[l++];if(k==="%"){a+="%";continue}h||(d=c()),a+=sc(k,d,x,y,E,n,l-1)}if(r&&o<s.length||!r&&!i&&o===0)throw u("TypeError",`not all arguments converted during ${n?"bytes":"string"} formatting`);return a}function sc(e,t,n,r,s,i,o){const a=n.includes("-"),l=n.includes("0")&&!a,f=n.includes("+"),c=n.includes(" "),_=n.includes("#");let d,h="",x="";const y=k=>{const M=r-Se(k);return M>0?a?k+" ".repeat(M):" ".repeat(M)+k:k};switch(e){case"s":case"r":case"a":case"b":{if(i&&(e==="s"||e==="b")){if(!(t instanceof C))throw u("TypeError",`%b requires a bytes-like object, or an object that implements __bytes__, not '${T(t)}'`);d=Ae(t.a)}else{if(e==="b")throw u("ValueError",`unsupported format character 'b' (0x62) at index ${o}`);d=e==="s"?re(t):gr(t)}return e==="r"&&!i&&(d=J(t)),s!==null&&(d=Hs(d,0,s)),y(d)}case"c":{if(pe(t)){const k=G(t);if(k<0n||k>(i?255n:0x10ffffn))throw u("OverflowError",`%c arg not in range(${i?256:"0x110000"})`);d=String.fromCodePoint(Number(k))}else if(typeof t=="string"&&!i&&Se(t)===1)d=t;else if(i&&t instanceof C&&t.a.length===1)d=String.fromCharCode(t.a[0]);else throw u("TypeError",i?"%c requires an integer in range(256) or a single byte":`%c requires an int or a unicode character, not ${typeof t=="string"?"a string of length "+Se(t):T(t)}`);return y(d)}case"d":case"i":case"u":case"x":case"X":case"o":{let k=null;if(pe(t))k=G(t);else if(typeof t=="number"&&"diu".includes(e)){if(!Number.isFinite(t))throw u(Number.isNaN(t)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(t)?"NaN":"infinity"} to integer`);k=BigInt(Math.trunc(t))}else if(ue(t)&&(k=Re(t),k===null&&"diu".includes(e))){const W=D(t.cls,"__int__");W!==void 0&&(k=G(v(W,t,[])))}if(k===null)throw u("TypeError",`%${e} format: ${"diu".includes(e)?"a real number":"an integer"} is required, not ${T(t)}`);const M=k<0n,F=M?-k:k;d=e==="x"?F.toString(16):e==="X"?F.toString(16).toUpperCase():e==="o"?F.toString(8):fr(F),s!==null&&d.length<s&&(d="0".repeat(s-d.length)+d),_&&"xXo".includes(e)&&(x="0"+e),h=M?"-":f?"+":c?" ":"";break}case"e":case"E":case"f":case"F":case"g":case"G":{let k;if(typeof t=="number")k=t;else if(Je(t))k=lt(t);else if(ue(t)&&D(t.cls,"__float__")!==void 0)k=lt(v(D(t.cls,"__float__"),t,[]));else throw u("TypeError",`must be real number, not ${T(t)}`);const M=s===null?6:s,F=Math.abs(k);Number.isFinite(k)?e==="f"||e==="F"?d=Ys(F,M,_):e==="e"||e==="E"?d=uo(F,M,_):d=ts(F,M,_,!1):d=Number.isNaN(k)?"nan":"inf",(e==="E"||e==="F"||e==="G")&&(d=d.toUpperCase()),h=(k<0||Object.is(k,-0))&&!Number.isNaN(k)?"-":f?"+":c?" ":"";break}default:throw u("ValueError",`unsupported format character '${e}' (0x${e.codePointAt(0).toString(16)}) at index ${o}`)}const E=h.length+x.length+d.length;return r<=E?h+x+d:a?h+x+d+" ".repeat(r-E):l?h+x+"0".repeat(r-E)+d:" ".repeat(r-E)+h+x+d}function co(e,t,n,r,s){if(s===void 0&&(s=2),s<0)throw u("ValueError","Max string recursion exceeded");const i={auto:0,mode:0};let o="",a=0;const l=e.length;for(;a<l;){const f=e[a];if(f==="{"){if(e[a+1]==="{"){o+="{",a+=2;continue}let c=a+1,_=1,d=!1;for(;c<l;c++){const h=e[c];if(d){h==="]"&&(d=!1);continue}if(h==="[")d=!0;else if(h==="{")_++;else if(h==="}"&&--_===0)break}if(c>=l)throw u("ValueError","expected '}' before end of string");o+=ic(e.slice(a+1,c),t,n,r,i,s),a=c+1}else if(f==="}"){if(e[a+1]==="}"){o+="}",a+=2;continue}throw u("ValueError","Single '}' encountered in format string")}else{const c=e.slice(a).search(/[{}]/);if(c<0){o+=e.slice(a);break}o+=e.slice(a,a+c),a+=c}}return o}function ic(e,t,n,r,s,i){let o=0;const a=e.length;for(;o<a&&e[o]!=="!"&&e[o]!==":";){if(e[o]==="[")for(;o<a&&e[o]!=="]";)o++;o++}const l=e.slice(0,Math.min(o,a));let f=null,c="";if(o<a&&e[o]==="!"){if(o+1>=a)throw u("ValueError","end of string while looking for conversion specifier");if(f=e[o+1],o+2<a&&e[o+2]!==":")throw u("ValueError","expected ':' after conversion specifier");o+=2}o<a&&e[o]===":"&&(c=e.slice(o+1));const _=/^([^.[]*)([\s\S]*)$/.exec(l),d=_[1];let h;if(d===""){if(s.mode===2)throw u("ValueError","cannot switch from manual field specification to automatic field numbering");s.mode=1;const y=s.auto++;if(y>=t.length)throw u("IndexError",`Replacement index ${y} out of range for positional args tuple`);h=t[y]}else if(/^\d+$/.test(d)){if(s.mode===1)throw u("ValueError","cannot switch from automatic field numbering to manual field specification");s.mode=2;const y=+d;if(y>=t.length)throw u("IndexError",`Replacement index ${y} out of range for positional args tuple`);h=t[y]}else if(r!==null)h=ge(r,d);else if(h=n!==null?n[d]:void 0,h===void 0)throw bt(d);let x=_[2];for(;x;){let y;if(y=/^\.([^.[]+)/.exec(x))h=Ze(h,y[1]);else if(y=/^\[([^\]]+)\]/.exec(x))h=ge(h,/^\d+$/.test(y[1])?BigInt(y[1]):y[1]);else throw u("ValueError",x[0]==="."?"Empty attribute in format string":"Missing ']' in format string");x=x.slice(y[0].length)}if(f!==null)if(f==="r")h=J(h);else if(f==="s")h=re(h);else if(f==="a")h=gr(h);else throw u("ValueError",`Unknown conversion specifier ${f}`);return c.includes("{")&&(c=co(c,t,n,r,i-1)),Er(h,c)}function _o(e,t){for(const n in t)throw u("TypeError",`${e}() takes no keyword arguments`)}function w(e,t,n,r){if(!(t.length>=n&&t.length<=r))throw n===r?u("TypeError",`${e}() takes ${n===0?"no arguments":n===1?"exactly one argument":"exactly "+n+" arguments"} (${t.length} given)`):t.length<n?u("TypeError",`${e}() takes at least ${n} argument${n>1?"s":""} (${t.length} given)`):u("TypeError",`${e}() takes at most ${r} argument${r>1?"s":""} (${t.length} given)`)}function K(e,t,n,r,s){if(t.length>r.length)throw u("TypeError",`${e}() takes at most ${r.length} argument${r.length===1?"":"s"} (${t.length} given)`);const i=t.slice();if(i.length=r.length,n!==j)for(const o in n){const a=r.indexOf(o);if(a<0)throw u("TypeError",`${e}() got an unexpected keyword argument '${o}'`);if(i[a]!==void 0)throw u("TypeError",`argument for ${e}() given by name ('${o}') and position (${a+1})`);i[a]=n[o]}for(let o=0;o<(s||0);o++)if(i[o]===void 0)throw u("TypeError",`${e}() missing required argument '${r[o]}' (pos ${o+1})`);return i}const ke=(e,t)=>{if(typeof e!="string")throw u("TypeError",`${t} must be str, not ${T(e)}`);return e};function ee(e){if(typeof e=="bigint")return e>9007199254740991n?9007199254740991:e<-9007199254740991n?-9007199254740991:Number(e);const t=Re(e);if(t===null)throw u("TypeError",`'${T(e)}' object cannot be interpreted as an integer`);return ee(t)}const B_=ee;function Hs(e,t,n){const r=Xt(e);return r?r.slice(t,Math.max(t,n)).join(""):e.slice(t,Math.max(t,n))}const po=(e,t)=>{const n=Xt(e);return n?n.slice(0,t).join("").length:t},xl=(e,t)=>Xt(e)?Array.from(e.slice(0,t)).length:t;function ns(e,t,n){let r=t.length>n&&t[n]!==null?ee(t[n]):0,s=t.length>n+1&&t[n+1]!==null?ee(t[n+1]):e;return s>e?s=e:s<0&&(s+=e,s<0&&(s=0)),r<0&&(r+=e,r<0&&(r=0)),[r,s]}function In(e,t,n,r){w(n,t,1,3);const s=t[0];if(typeof s!="string")throw u("TypeError",`must be str, not ${T(s)}`);const i=Se(e),[o,a]=ns(i,t,1);if(o>i||a-o<Se(s))return-1;const l=po(e,o),f=po(e,a),c=r?e.lastIndexOf(s,f-s.length):e.indexOf(s,l);return c<0||c<l||c+s.length>f?-1:xl(e,c)}function El(e,t){w("count",t,1,3);const n=t[0];if(typeof n!="string")throw u("TypeError",`must be str, not ${T(n)}`);const r=Se(e),[s,i]=ns(r,t,1);if(s>r||i-s<Se(n))return 0n;if(n==="")return BigInt(i-s+1);const o=s===0&&i===r?e:Hs(e,s,i);let a=0,l=0;for(;(l=o.indexOf(n,l))>=0;)a++,l+=n.length;return BigInt(a)}function kl(e,t,n,r){w(n,t,1,3);const s=Se(e),[i,o]=ns(s,t,1),a=t[0]instanceof b?t[0].items:[t[0]];for(const l of a){if(typeof l!="string")throw u("TypeError",`${n} first arg must be str or a tuple of str, not ${T(l)}`);if(i>s||o-i<Se(l))continue;const f=i===0&&o===s?e:Hs(e,i,o);if(r?f.endsWith(l):f.startsWith(l))return!0}return!1}const Tn="\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",oc=new RegExp(`[${Tn}]+`),Sn=new RegExp(`^[${Tn}]+|[${Tn}]+$`,"g"),Zs=new RegExp(`[${Tn}]`),ac=new RegExp(`^[${Tn}]+$`);function lc(e,t,n){if(t<0){const o=e.replace(Sn,"");return o===""?[]:o.split(oc)}const r=[],s=e.length;if(!n){let o=0;for(;;){for(;o<s&&Zs.test(e[o]);)o++;if(o>=s)break;if(r.length===t){r.push(e.slice(o).replace(Sn,""));break}let a=o;for(;a<s&&!Zs.test(e[a]);)a++;r.push(e.slice(o,a)),o=a}return r}let i=s;for(;;){for(;i>0&&Zs.test(e[i-1]);)i--;if(i<=0)break;if(r.length===t){r.push(e.slice(0,i).replace(Sn,""));break}let o=i;for(;o>0&&!Zs.test(e[o-1]);)o--;r.push(e.slice(o,i)),i=o}return r.reverse()}function Nl(e,t,n,r){const[s,i]=K(r?"rsplit":"split",t,n,["sep","maxsplit"]),o=i==null?-1:ee(i);if(s==null)return lc(e,o,r);if(typeof s!="string")throw u("TypeError",`must be str or None, not ${T(s)}`);if(s==="")throw u("ValueError","empty separator");if(o<0)return e.split(s);const a=[];if(!r){let f=0;for(;a.length<o;){const c=e.indexOf(s,f);if(c<0)break;a.push(e.slice(f,c)),f=c+s.length}return a.push(e.slice(f)),a}let l=e.length;for(;a.length<o&&l-s.length>=0;){const f=e.lastIndexOf(s,l-s.length);if(f<0)break;a.push(e.slice(f+s.length,l)),l=f}return a.push(e.slice(0,l)),a.reverse()}function mo(e,t,n,r){if(t==null)return n&&r?e.replace(Sn,""):n?e.replace(new RegExp(`^[${Tn}]+`),""):e.replace(new RegExp(`[${Tn}]+$`),"");if(typeof t!="string")throw u("TypeError","strip arg must be None or str");const s=new Set(Array.from(t)),i=Array.from(e);let o=0,a=i.length;if(n)for(;o<a&&s.has(i[o]);)o++;if(r)for(;a>o&&s.has(i[a-1]);)a--;return o===0&&a===i.length?e:i.slice(o,a).join("")}function fc(e,t){const n=[],r=e.length;let s=0,i=0;for(;s<r;){const o=e.charCodeAt(s);let a=0;o===13?a=e.charCodeAt(s+1)===10?2:1:(o===10||o===11||o===12||o===28||o===29||o===30||o===133||o===8232||o===8233)&&(a=1),a?(n.push(e.slice(i,t?s+a:s)),s+=a,i=s):s++}return i<r&&n.push(e.slice(i)),n}function uc(e,t,n,r){if(r===0)return e;if(t===""){const o=Array.from(e);return r<0||r>o.length?n+o.join(n)+(o.length?n:""):n+o.slice(0,r).join(n)+o.slice(r).join("")}if(r<0)return e.split(t).join(n);let s="",i=0;for(;r-- >0;){const o=e.indexOf(t,i);if(o<0)break;s+=e.slice(i,o)+n,i=o+t.length}return s+e.slice(i)}function ho(e){if(typeof e!="string")throw u("TypeError",`The fill character must be a unicode character, not ${T(e)}`);if(Se(e)!==1)throw u("TypeError","The fill character must be exactly one character long");return e}function cc(e,t){let n="",r=0;for(const s of e)if(s==="	"){if(t>0){const i=t-r%t;n+=" ".repeat(i),r+=i}}else n+=s,r=s===`
`||s==="\r"?0:r+1;return n}const _c=/[\p{Lowercase}\p{Uppercase}\p{Lt}]/u,go=/[\p{Uppercase}\p{Lt}]/u,yo=/\p{Lowercase}/u,dc={ǆ:"ǅ",Ǆ:"ǅ",ǉ:"ǈ",Ǉ:"ǈ",ǌ:"ǋ",Ǌ:"ǋ",ǳ:"ǲ",Ǳ:"ǲ",ß:"Ss",ﬀ:"Ff",ﬁ:"Fi",ﬂ:"Fl",ﬃ:"Ffi",ﬄ:"Ffl",ﬅ:"St",ﬆ:"St"},Il=e=>dc[e]||e.toUpperCase();function pc(e){if(/^[\x00-\x7f]*$/.test(e))return e.toLowerCase().replace(/(^|[^a-z])([a-z])/g,(r,s,i)=>s+i.toUpperCase());let t="",n=!1;for(const r of e){const s=_c.test(r);t+=n?r.toLowerCase():Il(r),n=s}return t}function mc(e){let t=!1,n=!1;for(const r of e)if(go.test(r)){if(t)return!1;t=n=!0}else if(yo.test(r)){if(!t)return!1;t=n=!0}else t=!1;return n}const hc=/^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u,gc=/^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u,yc=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;function Xs(e,t,n){const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"){const l=[];for(const f of e){let c=f.codePointAt(0);if(c>=55296&&c<=57343){if(s)throw u("UnicodeEncodeError",`'utf-8' codec can't encode character '\\u${c.toString(16)}': surrogates not allowed`);if(n==="ignore")continue;c=63}c<128?l.push(c):c<2048?l.push(192|c>>6,128|c&63):c<65536?l.push(224|c>>12,128|c>>6&63,128|c&63):l.push(240|c>>18,128|c>>12&63,128|c>>6&63,128|c&63)}return l}const i=r==="ascii"||r==="usascii"?128:r==="latin1"||r==="iso88591"||r==="l1"?256:0;if(!i)throw u("LookupError",`unknown encoding: ${t}`);const o=[];let a=0;for(const l of e){const f=l.codePointAt(0);if(f<i)o.push(f);else{if(s)throw u("UnicodeEncodeError",`'${i===128?"ascii":"latin-1"}' codec can't encode character ${tt(l).replace(/^'|'$/g,"'")} in position ${a}: ordinal not in range(${i})`);n==="replace"?o.push(63):n!=="ignore"&&o.push(...Array.from(`\\x${f.toString(16)}`,c=>c.charCodeAt(0)))}a++}return o}function rs(e,t,n){const r=(t||"utf-8").toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"||r==="utf8sig"){let i="",o=r==="utf8sig"&&e[0]===239&&e[1]===187&&e[2]===191?3:0;for(;o<e.length;){const a=e[o];let l=-1,f=0;if(a<128?(l=a,f=1):a>=194&&a<224&&(e[o+1]&192)===128?(l=(a&31)<<6|e[o+1]&63,f=2):a>=224&&a<240&&(e[o+1]&192)===128&&(e[o+2]&192)===128?(l=(a&15)<<12|(e[o+1]&63)<<6|e[o+2]&63,f=3,(l<2048||l>=55296&&l<=57343)&&(l=-1)):a>=240&&a<245&&(e[o+1]&192)===128&&(e[o+2]&192)===128&&(e[o+3]&192)===128&&(l=(a&7)<<18|(e[o+1]&63)<<12|(e[o+2]&63)<<6|e[o+3]&63,f=4,(l<65536||l>1114111)&&(l=-1)),l<0){if(s)throw u("UnicodeDecodeError",`'utf-8' codec can't decode byte 0x${a.toString(16).padStart(2,"0")} in position ${o}: invalid start byte`);n==="replace"&&(i+="�"),o++;continue}i+=String.fromCodePoint(l),o+=f}return i}if(r==="ascii"||r==="usascii"){let i="";for(let o=0;o<e.length;o++)if(e[o]<128)i+=String.fromCharCode(e[o]);else{if(s)throw u("UnicodeDecodeError",`'ascii' codec can't decode byte 0x${e[o].toString(16)} in position ${o}: ordinal not in range(128)`);n==="replace"&&(i+="�")}return i}if(r==="latin1"||r==="iso88591"||r==="l1")return Ae(e);throw u("LookupError",`unknown encoding: ${t}`)}function Tl(e){const t=new $;if(e.length===1){if(!(e[0]instanceof $))throw u("TypeError","if you give only one argument to maketrans it must be a dict");for(const[s,i]of e[0].m.values())if(typeof s=="string"){if(Se(s)!==1)throw u("ValueError","string keys in translate table must be of length 1");ce(t,BigInt(s.codePointAt(0)),i)}else if(pe(s))ce(t,G(s),i);else throw u("TypeError","keys in translate table must be strings or integers");return t}w("maketrans",e,1,3);const n=Array.from(ke(e[0],"maketrans() argument 1")),r=Array.from(ke(e[1],"maketrans() argument 2"));if(n.length!==r.length)throw u("ValueError","the first two maketrans arguments must have equal length");for(let s=0;s<n.length;s++)ce(t,BigInt(n[s].codePointAt(0)),BigInt(r[s].codePointAt(0)));if(e.length>2)for(const s of ke(e[2],"maketrans() argument 3"))ce(t,BigInt(s.codePointAt(0)),null);return t}function wc(e,t){let n="";for(const r of e){let s;try{s=ge(t,BigInt(r.codePointAt(0)))}catch(i){if(i instanceof de&&Ye(i,m.LookupError)){n+=r;continue}throw i}if(s!==null)if(typeof s=="string")n+=s;else if(pe(s))n+=String.fromCodePoint(Number(G(s)));else throw u("TypeError","character mapping must return integer, None or str")}return n}const wo={split:(e,t,n)=>Nl(e,t,n,!1),rsplit:(e,t,n)=>Nl(e,t,n,!0),splitlines:(e,t,n)=>{const[r]=K("splitlines",t,n,["keepends"]);return fc(e,r!==void 0&&V(r))},strip:(e,t,n)=>(_o("strip",n),w("strip",t,0,1),mo(e,t[0],!0,!0)),lstrip:(e,t,n)=>(_o("lstrip",n),w("lstrip",t,0,1),mo(e,t[0],!0,!1)),rstrip:(e,t,n)=>(_o("rstrip",n),w("rstrip",t,0,1),mo(e,t[0],!1,!0)),lower:(e,t)=>(w("lower",t,0,0),e.toLowerCase()),upper:(e,t)=>(w("upper",t,0,0),e.toUpperCase()),casefold:(e,t)=>(w("casefold",t,0,0),/^[\x00-\x7f]*$/.test(e)?e.toLowerCase():e.toUpperCase().toLowerCase()),title:(e,t)=>(w("title",t,0,0),pc(e)),capitalize:(e,t)=>{if(w("capitalize",t,0,0),!e)return e;const n=String.fromCodePoint(e.codePointAt(0));return Il(n)+e.slice(n.length).toLowerCase()},swapcase:(e,t)=>{w("swapcase",t,0,0);let n="";for(const r of e)n+=go.test(r)?r.toLowerCase():yo.test(r)?r.toUpperCase():r;return n},isdigit:e=>e!==""&&hc.test(e),isnumeric:e=>e!==""&&gc.test(e),isdecimal:e=>/^\p{Nd}+$/u.test(e),isalpha:e=>/^\p{L}+$/u.test(e),isalnum:e=>/^[\p{L}\p{N}]+$/u.test(e),isascii:e=>/^[\x00-\x7f]*$/.test(e),isspace:e=>ac.test(e),isupper:e=>/\p{Uppercase}/u.test(e)&&!/[\p{Lowercase}\p{Lt}]/u.test(e),islower:e=>yo.test(e)&&!go.test(e),istitle:e=>mc(e),isidentifier:e=>yc.test(e),isprintable:e=>!/[\p{C}\p{Z}]/u.test(e.replace(/ /g,"")),startswith:(e,t)=>kl(e,t,"startswith",!1),endswith:(e,t)=>kl(e,t,"endswith",!0),removeprefix:(e,t)=>{w("removeprefix",t,1,1);const n=ke(t[0],"removeprefix() argument");return n&&e.startsWith(n)?e.slice(n.length):e},removesuffix:(e,t)=>{w("removesuffix",t,1,1);const n=ke(t[0],"removesuffix() argument");return n&&e.endsWith(n)?e.slice(0,e.length-n.length):e},replace:(e,t,n)=>{const[r,s,i]=K("replace",t,n,["old","new","count"],2);if(typeof r!="string")throw u("TypeError",`replace() argument 1 must be str, not ${T(r)}`);if(typeof s!="string")throw u("TypeError",`replace() argument 2 must be str, not ${T(s)}`);return uc(e,r,s,i===void 0?-1:ee(i))},find:(e,t)=>BigInt(In(e,t,"find",!1)),rfind:(e,t)=>BigInt(In(e,t,"rfind",!0)),index:(e,t)=>{const n=In(e,t,"index",!1);if(n<0)throw u("ValueError","substring not found");return BigInt(n)},rindex:(e,t)=>{const n=In(e,t,"rindex",!0);if(n<0)throw u("ValueError","substring not found");return BigInt(n)},count:(e,t)=>El(e,t),join:(e,t)=>{w("join",t,1,1);const n=Ls(t[0]);for(let r=0;r<n.length;r++)if(typeof n[r]!="string")throw u("TypeError",`sequence item ${r}: expected str instance, ${T(n[r])} found`);return n.join(e)},partition:(e,t)=>{w("partition",t,1,1);const n=ke(t[0],"partition() argument");if(!n)throw u("ValueError","empty separator");const r=e.indexOf(n);return new b(r<0?[e,"",""]:[e.slice(0,r),n,e.slice(r+n.length)])},rpartition:(e,t)=>{w("rpartition",t,1,1);const n=ke(t[0],"rpartition() argument");if(!n)throw u("ValueError","empty separator");const r=e.lastIndexOf(n);return new b(r<0?["","",e]:[e.slice(0,r),n,e.slice(r+n.length)])},zfill:(e,t)=>{w("zfill",t,1,1);const n=ee(t[0]),r=Se(e);if(r>=n)return e;const s=e[0]==="+"||e[0]==="-"?e[0]:"";return s+"0".repeat(n-r)+e.slice(s.length)},rjust:(e,t)=>{w("rjust",t,1,2);const n=ee(t[0]),r=t.length>1?ho(t[1]):" ",s=Se(e);return s>=n?e:r.repeat(n-s)+e},ljust:(e,t)=>{w("ljust",t,1,2);const n=ee(t[0]),r=t.length>1?ho(t[1]):" ",s=Se(e);return s>=n?e:e+r.repeat(n-s)},center:(e,t)=>{w("center",t,1,2);const n=ee(t[0]),r=t.length>1?ho(t[1]):" ",s=Se(e);if(s>=n)return e;const i=n-s,o=(i>>1)+(i&n&1);return r.repeat(o)+e+r.repeat(i-o)},expandtabs:(e,t,n)=>{const[r]=K("expandtabs",t,n,["tabsize"]);return cc(e,r===void 0?8:ee(r))},encode:(e,t,n)=>{const[r,s]=K("encode",t,n,["encoding","errors"]);return new C(Xs(e,r,s),!1)},format:(e,t,n)=>co(e,t,n,null),format_map:(e,t)=>(w("format_map",t,1,1),co(e,[],null,t[0])),translate:(e,t)=>(w("translate",t,1,1),wc(e,t[0])),maketrans:(e,t)=>Tl(t)};function xt(e,t){return e===t||je(e,t)}function bo(e,t,n){w("index",t,1,3);const[r,s]=ns(e.length,t,1);for(let i=r;i<s&&i<e.length;i++)if(xt(e[i],t[0]))return Bt(i-r),BigInt(i);throw Bt(Math.max(0,Math.min(s,e.length)-r)),u("ValueError",`${n}.index(x): x not in ${n}`)}function xo(e,t){let n=0;Bt(e.length);for(let r=0;r<e.length;r++)xt(e[r],t)&&n++;return BigInt(n)}function Js(e,t,n){const r=e.slice();e.length=0;try{const s=t!=null,i=s?r.map(f=>z(t,[f],null)):r;n&&(i.reverse(),s&&r.reverse());let o=null;const a=i.length;if(a>1){let f=typeof i[0];for(let _=1;_<a&&f!=="mixed";_++){const d=typeof i[_];d!==f&&(f=(d==="bigint"||d==="number")&&(f==="bigint"||f==="number")?"num":"mixed")}const c=f==="bigint"||f==="number"||f==="num"||f==="string";s?(o=Array.from(i,(_,d)=>d),o.sort(c?(_,d)=>i[_]<i[d]?-1:0:(_,d)=>_r("<",i[_],i[d])?-1:0)):i.sort(c?(_,d)=>_<d?-1:0:(_,d)=>_r("<",_,d)?-1:0)}if(e.length)throw u("ValueError","list modified during sort");const l=o?o.map(f=>r[f]):s?r:i;n&&l.reverse();for(let f=0;f<l.length;f++)e.push(l[f])}catch(s){if(!e.length)for(const i of r)e.push(i);throw s}}function Sl(e,t,n){if(t.length)throw u("TypeError",`${e}() takes no positional arguments`);let r=null,s=!1;for(const i in n)if(i==="key")r=n.key;else if(i==="reverse")s=V(n.reverse);else throw u("TypeError",`'${i}' is an invalid keyword argument for ${e}()`);return[r,s]}const Al={append:(e,t,n)=>(t.length!==1&&w("list.append",t,1,1),e.push(t[0]),null),extend:(e,t)=>{w("list.extend",t,1,1);const n=hn(t[0]);for(let r=0,s=n.length;r<s;r++)e.push(n[r]);return null},insert:(e,t)=>{w("insert",t,2,2);let n=ee(t[0]);return n<0?(n+=e.length,n<0&&(n=0)):n>e.length&&(n=e.length),e.splice(n,0,t[1]),null},pop:(e,t)=>{if(w("pop",t,0,1),!e.length)throw u("IndexError","pop from empty list");if(!t.length)return e.pop();let n=ee(t[0]);if(n<0&&(n+=e.length),n<0||n>=e.length)throw u("IndexError","pop index out of range");return n===e.length-1?e.pop():e.splice(n,1)[0]},remove:(e,t)=>{w("list.remove",t,1,1);for(let n=0;n<e.length;n++)if(xt(e[n],t[0]))return Bt(n),e.splice(n,1),null;throw Bt(e.length),u("ValueError","list.remove(x): x not in list")},index:(e,t)=>bo(e,t,"list"),count:(e,t)=>(w("count",t,1,1),xo(e,t[0])),sort:(e,t,n)=>{const[r,s]=Sl("sort",t,n);return Js(e,r,s),null},reverse:(e,t)=>(w("reverse",t,0,0),e.reverse(),null),clear:(e,t)=>(w("clear",t,0,0),e.length=0,null),copy:(e,t)=>(w("copy",t,0,0),e.slice())},Ol={index:(e,t)=>bo(e.items,t,"tuple"),count:(e,t)=>(w("count",t,1,1),xo(e.items,t[0]))};function kr(e,t,n,r){if(w(r,t,0,1),t.length){const s=t[0];if(s instanceof $||ue(s)&&Qr(s,"keys"))pt(e,s);else{const i=Q(s);let o=0;for(let a=i();a!==N;a=i(),o++){let l;try{l=ro(a,2)}catch(f){throw f instanceof de&&f.pyType==="TypeError"?u("TypeError",`cannot convert dictionary update sequence element #${o} to a sequence`):f}if(l.length!==2)throw u("ValueError",`dictionary update sequence element #${o} has length ${l.length}; 2 is required`);ce(e,l[0],l[1])}}}for(const s in n)ce(e,s,n[s])}const Eo={get:(e,t)=>{w("get",t,1,2);const n=dt(e,t[0]);return n!==void 0?n:t.length>1?t[1]:null},keys:(e,t)=>(w("keys",t,0,0),new We(e,"keys")),values:(e,t)=>(w("values",t,0,0),new We(e,"values")),items:(e,t)=>(w("items",t,0,0),new We(e,"items")),pop:(e,t)=>{w("pop",t,1,2);const n=dt(e,t[0]);if(n===void 0){if(t.length>1)return t[1];throw bt(t[0])}return dr(e,t[0]),n},popitem:(e,t)=>{if(w("popitem",t,0,0),!e.m.size)throw bt("popitem(): dictionary is empty");let n;for(const s of e.m.keys())n=s;const r=e.m.get(n);return e.m.delete(n),new b([r[0],r[1]])},setdefault:(e,t)=>{w("setdefault",t,1,2);const n=dt(e,t[0]);if(n!==void 0)return n;const r=t.length>1?t[1]:null;return ce(e,t[0],r),r},update:(e,t,n)=>(kr(e,t,n,"update"),null),clear:(e,t)=>(w("clear",t,0,0),e.m.clear(),e.m.hc&&e.m.hc.clear(),null),copy:(e,t)=>(w("copy",t,0,0),Ln(e)),fromkeys:(e,t)=>$l(Fe(e),t),__reversed__:e=>{const t=[...e.m.values()].map(r=>r[0]).reverse();let n=0;return new xe(()=>n<t.length?t[n++]:N,"dict_reversekeyiterator")}};function $l(e,t){w("fromkeys",t,1,2);const n=t.length>1?t[1]:null,r=e===m.dict?new $:z(e,[],null),s=Q(t[0]);for(let i=s();i!==N;i=s())r instanceof $&&!r.cls?ce(r,i,n):mt(r,i,n);return r}const Ml={isdisjoint:(e,t)=>{w("isdisjoint",t,1,1);const n=Q(t[0]);for(let r=n();r!==N;r=n())if(qn(e,r))return!1;return!0}},Cl=e=>e instanceof X?e:vn(e,!1),ko={add:(e,t)=>(w("set.add",t,1,1),en(e,t[0]),null),remove:(e,t)=>{if(w("set.remove",t,1,1),!Ki(e,t[0]))throw bt(t[0]);return null},discard:(e,t)=>(w("set.discard",t,1,1),Ki(e,t[0]),null),pop:(e,t)=>(w("pop",t,0,0),su(e)),clear:(e,t)=>(w("clear",t,0,0),Ur(e),null),copy:e=>Vt(e,e.frozen),update:(e,t)=>{for(const n of t)pr(e,n);return null},union:(e,t)=>{const n=Vt(e,e.frozen);for(const r of t)pr(n,r);return n},intersection:(e,t)=>{let n=Vt(e,e.frozen);for(const r of t)n=Kr(n,r,e.frozen);return n},intersection_update:(e,t)=>{let n=e;for(const r of t)n=Kr(n,r,!1);return n!==e&&(Ur(e),Gr(e,n)),null},difference:(e,t)=>{if(!t.length)return Vt(e,e.frozen);const n=xa(e,t[0],e.frozen);for(let r=1;r<t.length;r++)qs(n,t[r]);return n},difference_update:(e,t)=>{for(const n of t)qs(e,n);return null},symmetric_difference:(e,t)=>{w("symmetric_difference",t,1,1);const n=vn(t[0],e.frozen);return Ds(n,e),n},symmetric_difference_update:(e,t)=>(w("symmetric_difference_update",t,1,1),Ds(e,t[0]instanceof X?t[0]:vn(t[0],!1)),null),issubset:(e,t)=>{w("issubset",t,1,1);const n=Cl(t[0]);return e.m.size<=n.m.size&&mn(e,n)},issuperset:(e,t)=>{w("issuperset",t,1,1);const n=Cl(t[0]);return mn(n,e)},isdisjoint:(e,t)=>{w("isdisjoint",t,1,1);const n=Q(t[0]);for(let r=n();r!==N;r=n())if(Cs(e,r))return!1;return!0}},No={};for(const e of["copy","union","intersection","difference","symmetric_difference","issubset","issuperset","isdisjoint"])No[e]=ko[e];function bc(e,t,n){const[r,s,i]=K("to_bytes",t,n,["length","byteorder","signed"]),o=r===void 0?1:ee(r),a=s==="little";if(s!==void 0&&s!=="big"&&s!=="little")throw u("ValueError","byteorder must be either 'little' or 'big'");const l=i!==void 0&&V(i);let f=G(e);if(f<0n&&!l)throw u("OverflowError","can't convert negative int to unsigned");f<0n&&(f+=1n<<BigInt(8*o));const c=[];for(let _=0;_<o;_++)c.push(Number(f&255n)),f>>=8n;if(f!==0n||l&&G(e)>=0n&&o>0&&c[o-1]>=128||l&&G(e)<0n&&o>0&&c[o-1]<128)throw u("OverflowError","int too big to convert");return new C(a?c:c.reverse(),!1)}function Fl(e,t,n){const[r,s,i]=K("from_bytes",t,n,["bytes","byteorder","signed"],1),o=Rt(r),a=s==="little";let l=0n;const f=a?o.slice().reverse():o;for(const c of f)l=l<<8n|BigInt(c);return i!==void 0&&V(i)&&o.length&&f[0]>=128&&(l-=1n<<BigInt(8*o.length)),l}function xc(e){if(!Number.isFinite(e))throw u(Number.isNaN(e)?"ValueError":"OverflowError",`cannot convert ${Number.isNaN(e)?"NaN":"Infinity"} to integer ratio`);let[t,n]=zi(e);if(t===0n)return[0n,1n];for(;(t&1n)===0n;)t>>=1n,n++;return n>=0?[t<<BigInt(n),1n]:[t,1n<<BigInt(-n)]}function Ec(e){if(Number.isNaN(e))return"nan";if(!Number.isFinite(e))return e>0?"inf":"-inf";const t=e<0||Object.is(e,-0)?"-":"";if(e===0)return t+"0x0.0p+0";nt.setFloat64(0,e);const n=nt.getUint32(0),r=nt.getUint32(4),s=n>>>20&2047,i=(n&1048575).toString(16).padStart(5,"0")+r.toString(16).padStart(8,"0"),o=s?s-1023:-1022;return`${t}0x${s?1:0}.${i}p${o<0?"":"+"}${o}`}function ql(e){const t=ke(e,"fromhex() argument").trim().toLowerCase(),n=/^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);if(/^[+-]?inf(inity)?$/.test(t))return t[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(t))return NaN;if(!n||!n[2]&&!n[3])throw u("ValueError","invalid hexadecimal floating-point string");const r=(n[2]||"")+(n[3]||"");let s=0;for(const i of r)s=s*16+parseInt(i,16);return s*=Math.pow(2,(n[4]?+n[4]:0)-4*(n[3]||"").length),n[1]==="-"?-s:s}const Dl={bit_length:e=>BigInt(Nt(G(e))),bit_count:e=>{let t=Pt(G(e)),n=0;for(;t;)n+=t&1n?1:0,t>>=1n;return BigInt(n)},to_bytes:(e,t,n)=>bc(e,t,n),from_bytes:(e,t,n)=>Fl(m.int,t,n),as_integer_ratio:e=>new b([G(e),1n]),conjugate:e=>G(e),is_integer:()=>!0},Ll={is_integer:e=>Number.isInteger(e),as_integer_ratio:e=>new b(xc(e)),hex:e=>Ec(e),fromhex:(e,t)=>ql(t[0]),conjugate:e=>e},vl={conjugate:e=>new R(e.re,-e.im)},Rl={count:(e,t)=>(w("count",t,1,1),qn(e,t[0])?pe(t[0])?1n:xo(Z(e),t[0]):0n),index:(e,t)=>{if(w("index",t,1,1),!qn(e,t[0]))throw u("ValueError",pe(t[0])?"range.index(x): x not in range":"sequence.index(x): x not in sequence");return pe(t[0])?(G(t[0])-e.start)/e.step:bo(Z(e),t,"list")}},Vn=e=>{if(e instanceof C)return Ae(e.a);if(pe(e))return String.fromCharCode(Number(G(e))&255);if(e instanceof b)return new b(e.items.map(Vn));if(e==null)return e;throw u("TypeError",`a bytes-like object is required, not '${T(e)}'`)},Tt=(e,t)=>new C(Array.from(e,n=>n.charCodeAt(0)),t);function zl(e,t){return(n,r,s)=>{const i=wo[e](Ae(n.a),r.map(o=>typeof o=="bigint"&&!["center","ljust","rjust","zfill","expandtabs","split","rsplit","replace","find","rfind","index","rindex","count","startswith","endswith"].includes(e)?o:o instanceof C||o instanceof b?Vn(o):o),s);return t?typeof i=="string"?Tt(i,n.mut):Array.isArray(i)?i.map(o=>Tt(o,n.mut)):i instanceof b?new b(i.items.map(o=>Tt(o,n.mut))):i:i}}const Bl={isdigit:/^[0-9]+$/,isalpha:/^[A-Za-z]+$/,isalnum:/^[A-Za-z0-9]+$/,isspace:/^[ \t\n\r\x0b\x0c]+$/},Nr={decode:(e,t,n)=>{const[r,s]=K("decode",t,n,["encoding","errors"]);return rs(e.a,r,s)},hex:(e,t)=>{const n=t.length?re(t[0]):"";return e.a.map(r=>r.toString(16).padStart(2,"0")).join(n)},fromhex:(e,t)=>Io(t[0],e.mut),join:(e,t)=>{w("join",t,1,1);const n=[];return Z(t[0]).forEach((r,s)=>{if(!(r instanceof C))throw u("TypeError",`sequence item ${s}: expected a bytes-like object, ${T(r)} found`);s&&n.push(...e.a),n.push(...r.a)}),new C(n,e.mut)},upper:e=>new C(e.a.map(t=>t>=97&&t<=122?t-32:t),e.mut),lower:e=>new C(e.a.map(t=>t>=65&&t<=90?t+32:t),e.mut),isupper:e=>e.a.some(t=>t>=65&&t<=90)&&!e.a.some(t=>t>=97&&t<=122),islower:e=>e.a.some(t=>t>=97&&t<=122)&&!e.a.some(t=>t>=65&&t<=90),isascii:e=>e.a.every(t=>t<128),count:(e,t)=>{const n=Ae(e.a);return El(n,[Vn(t[0]),...t.slice(1)])},find:(e,t)=>BigInt(In(Ae(e.a),[Vn(t[0]),...t.slice(1)],"find",!1)),rfind:(e,t)=>BigInt(In(Ae(e.a),[Vn(t[0]),...t.slice(1)],"rfind",!0)),index:(e,t)=>{const n=In(Ae(e.a),[Vn(t[0]),...t.slice(1)],"index",!1);if(n<0)throw u("ValueError","subsection not found");return BigInt(n)},rindex:(e,t)=>{const n=In(Ae(e.a),[Vn(t[0]),...t.slice(1)],"rindex",!0);if(n<0)throw u("ValueError","subsection not found");return BigInt(n)}};for(const e of["split","rsplit","strip","lstrip","rstrip","replace","partition","rpartition","center","ljust","rjust","zfill","removeprefix","removesuffix","expandtabs","splitlines","title","capitalize","swapcase"])Nr[e]=zl(e,!0);for(const e of["startswith","endswith"])Nr[e]=zl(e,!1);for(const e in Bl)Nr[e]=t=>Bl[e].test(Ae(t.a));function Io(e,t){const n=ke(e,"fromhex() argument").replace(/\s+/g,"");if(!/^([0-9a-fA-F]{2})*$/.test(n))throw u("ValueError","non-hexadecimal number found in fromhex() arg");const r=[];for(let s=0;s<n.length;s+=2)r.push(parseInt(n.slice(s,s+2),16));return new C(r,t)}const To=e=>{const t=Re(e);if(t===null)throw u("TypeError",`'${T(e)}' object cannot be interpreted as an integer`);if(t<0n||t>255n)throw u("ValueError","byte must be in range(0, 256)");return Number(t)},Pl=Object.assign({},Nr,{append:(e,t)=>(w("append",t,1,1),e.a.push(To(t[0])),null),extend:(e,t)=>{w("extend",t,1,1);for(const n of Rt(t[0]))e.a.push(n);return null},pop:(e,t)=>{if(!e.a.length)throw u("IndexError","pop from empty bytearray");let n=t.length?ee(t[0]):e.a.length-1;if(n<0&&(n+=e.a.length),n<0||n>=e.a.length)throw u("IndexError","pop index out of range");return BigInt(e.a.splice(n,1)[0])},insert:(e,t)=>{let n=ee(t[0]);return n<0&&(n=Math.max(0,n+e.a.length)),e.a.splice(Math.min(n,e.a.length),0,To(t[1])),null},remove:(e,t)=>{const n=e.a.indexOf(To(t[0]));if(n<0)throw u("ValueError","value not found in bytearray");return e.a.splice(n,1),null},reverse:e=>(e.a.reverse(),null),clear:e=>(e.a.length=0,null),copy:e=>new C(e.a.slice(),!0)}),So={send:(e,t)=>(w("send",t,1,1),Du(e,t[0])),throw:(e,t)=>{w("throw",t,1,3);let n=t[0];if(n instanceof H&&(n=z(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof oe&&he(n.cls,m.BaseException)))throw u("TypeError","exceptions must be classes or instances deriving from BaseException, not "+T(n));return Lu(e,kn(n,g.line))},close:e=>Ga(e)},jl={__aiter__:e=>e,__anext__:e=>lo(e,0,null,"__anext__"),asend:(e,t)=>(w("asend",t,1,1),lo(e,0,t[0],"asend")),athrow:(e,t)=>{w("athrow",t,1,3);let n=t[0];if(n instanceof H&&(n=z(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof oe&&he(n.cls,m.BaseException)))throw u("TypeError","exceptions must be classes or instances deriving from BaseException, not "+T(n));return lo(e,1,kn(n,g.line),"athrow")},aclose:e=>new He(null,e.env,"coro",()=>Pu(e),"aclose")};function Qs(e){switch(typeof e){case"string":return wo;case"bigint":case"boolean":return Dl;case"number":return Ll}return e==null?null:Array.isArray(e)?Al:e instanceof $?Eo:e instanceof X?e.frozen?No:ko:e instanceof b?Ol:e instanceof He?e.kind==="agen"?jl:So:e instanceof C?e.mut?Pl:Nr:e instanceof We?Ml:e instanceof Ee?Rl:e instanceof R?vl:null}function ae(e,t,n,r){const s=new H(e,t);return s.mro=t.length?vt(s):[s],s.layout=n||(t.length?t[0].layout:"object"),s.fast=r||null,m[e]=s,s}const ie=(e,t,n)=>{const r=new ye(e,t,!0);return n&&(r.dflt=!0),r},_e=(e,t)=>new ye(e,t,!1);ae("object",[]),ae("type",[m.object]);function Un(e,t){switch(e.layout){case"list":{const n=[];return e!==m.list&&(n.cls=e,n.d=new ne),n}case"dict":{const n=new $;return e!==m.dict&&(n.cls=e,n.d=new ne),n}case"set":case"frozenset":{const n=new X(e.layout==="frozenset");return e!==m.set&&e!==m.frozenset&&(n.cls=e,n.d=new ne),n}case"tuple":{const n=new b(t&&t.length?Z(t[0]):[]);return e!==m.tuple&&(n.cls=e,n.d=new ne),n}case"exc":return nn(e,t||[])}if(e.layout!=="object")throw u("TypeError",`cannot create '${e.name}' instances`);return new oe(e)}function Vl(e,t,n){const r=e.d.__abstractmethods__;if(r!=null&&V(r)){const l=Z(r).map(f=>re(f)).sort();throw u("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${l.length>1?"s":""} ${l.map(f=>`'${f}'`).join(", ")}`)}const s=Oe(e,"__new__");let i;s===m.object.d.__new__?i=Un(e,t):i=z(s instanceof kt?s.f:s,[e,...t],n);const o=Fe(i);if(!(o instanceof H)||!he(o,e))return i;const a=Oe(o,"__init__");if(a===m.object.d.__init__){if((t.length||n!==null&&Gt(n))&&s===m.object.d.__new__)throw u("TypeError",`${e.name}() takes no arguments`)}else{const l=v(a,i,t,n);if(l!==null)throw u("TypeError",`__init__() should return None, not '${T(l)}'`)}return i}const ze=m.object.d;ze.__new__=_e("__new__",(e,t)=>{if(!e.length||!(e[0]instanceof H))throw u("TypeError","object.__new__(X): X is not a type object");const n=e[0];if(e.length>1||t&&Gt(t)){if(Oe(n,"__new__")!==ze.__new__)throw u("TypeError","object.__new__() takes exactly one argument (the type to instantiate)");if(Oe(n,"__init__")===ze.__init__)throw u("TypeError",`${n.name}() takes no arguments`)}return Un(n,e.slice(1))}),ze.__init__=ie("__init__",(e,t)=>{if(e.length>1||t&&Gt(t)){const n=Fe(e[0]);if(Oe(n,"__init__")!==ze.__init__)throw u("TypeError","object.__init__() takes exactly one argument (the instance to initialize)");if(Oe(n,"__new__")===ze.__new__)throw u("TypeError",`${n.name}() takes no arguments`)}return null},!0),ze.__repr__=ie("__repr__",e=>{const t=e[0];return t instanceof oe?`<${t.cls.module==="builtins"?"":t.cls.module+"."}${t.cls.qualname} object at ${ar(t)}>`:J(t)},!0),ze.__str__=ie("__str__",e=>J(e[0]),!0),ze.__eq__=ie("__eq__",e=>e[0]===e[1]?!0:se,!0),ze.__ne__=ie("__ne__",e=>{const t=v(Oe(Fe(e[0]),"__eq__"),e[0],[e[1]]);return t===se?se:!V(t)},!0);for(const e of["__lt__","__le__","__gt__","__ge__"])ze[e]=ie(e,()=>se,!0);ze.__hash__=ie("__hash__",e=>BigInt(_n(e[0]))*1000003n%2305843009213693951n,!0),ze.__getattribute__=ie("__getattribute__",e=>Yu(e[0],ke(e[1],"attribute name")),!0),ze.__setattr__=ie("__setattr__",e=>(ol(e[0],ke(e[1],"attribute name"),e[2]),null),!0),ze.__delattr__=ie("__delattr__",e=>(ll(e[0],ke(e[1],"attribute name")),null),!0),ze.__format__=ie("__format__",e=>{if(e[1]!=="")throw u("TypeError",`unsupported format string passed to ${T(e[0])}.__format__`);return re(e[0])},!0),ze.__init_subclass__=new Ce(_e("__init_subclass__",()=>null)),ze.__subclasshook__=new Ce(_e("__subclasshook__",()=>se)),ze.__dir__=ie("__dir__",e=>ef(e[0]),!0),ze.__sizeof__=ie("__sizeof__",()=>32n,!0),ze.__reduce_ex__=ie("__reduce_ex__",e=>new b([Fe(e[0]),new b([])]),!0);const Wn=m.type.d;Wn.__call__=ie("__call__",(e,t)=>Vl(e[0],e.slice(1),t),!0),Wn.__new__=_e("__new__",(e,t)=>Ul(e,t)),Wn.__init__=ie("__init__",()=>null,!0),Wn.__prepare__=new Ce(_e("__prepare__",()=>new $)),Wn.__instancecheck__=ie("__instancecheck__",e=>Za(e[1],e[0]),!0),Wn.__subclasscheck__=ie("__subclasscheck__",e=>he(e[1],e[0]),!0),Wn.mro=ie("mro",e=>e[0].mro.slice(),!0);function Ul(e,t){const n=e[0];if(e.length===2)return Fe(e[1]);if(e.length!==4)throw u("TypeError","type() takes 1 or 3 arguments");const[,r,s,i]=e;if(typeof r!="string")throw u("TypeError",`type.__new__() argument 1 must be str, not ${T(r)}`);if(!(s instanceof b))throw u("TypeError",`type.__new__() argument 2 must be tuple, not ${T(s)}`);if(!(i instanceof $))throw u("TypeError",`type.__new__() argument 3 must be dict, not ${T(i)}`);const o=new ne;for(const[l,f]of i.m.values())o[re(l)]=f;o.__module__===void 0&&(o.__module__=g&&g.globals.__name__!==void 0?g.globals.__name__:"__main__");const a=i.cenv||null;return a&&(a.vars=o),Qa(r,Ja(s.items),o,n===m.type?null:n,t||new ne,a)}m.type.fast=(e,t)=>{if(e.length===1&&!t)return Fe(e[0]);if(e.length===3){const n=e[1]instanceof b?e[1].items:[];let r=m.type;for(const s of n)s instanceof H&&s.meta&&he(s.meta,r)&&(r=s.meta);return r!==m.type?z(r,e,t):Ul([m.type,...e],t)}throw u("TypeError","type() takes 1 or 3 arguments")};function Wl(e){const t=e.args?e.args.items:[];return t.length===1&&he(e.cls,m.KeyError)?J(t[0]):t.length===0?"":t.length===1?re(t[0]):J(e.args)}ae("BaseException",[m.object],"exc");const Gn=m.BaseException.d;Gn.__new__=_e("__new__",e=>nn(e[0],e.slice(1))),Gn.__init__=ie("__init__",(e,t)=>{if(t&&Gt(t)&&Oe(Fe(e[0]),"__init__")===Gn.__init__)throw u("TypeError",`${T(e[0])}() takes no keyword arguments`);return e[0].args=new b(e.slice(1)),null}),Gn.__str__=ie("__str__",e=>Wl(e[0])),Gn.__repr__=ie("__repr__",e=>`${e[0].cls.qualname}(${e[0].args.items.map(J).join(", ")})`),Gn.with_traceback=ie("with_traceback",e=>e[0]),Gn.add_note=ie("add_note",e=>{if(typeof e[1]!="string")throw u("TypeError",`note must be a str, not '${T(e[1])}'`);return(e[0].notes||(e[0].notes=[])).push(e[1]),null});const Gl=[["BaseExceptionGroup","BaseException"],["GeneratorExit","BaseException"],["KeyboardInterrupt","BaseException"],["SystemExit","BaseException"],["Exception","BaseException"],["ArithmeticError","Exception"],["FloatingPointError","ArithmeticError"],["OverflowError","ArithmeticError"],["ZeroDivisionError","ArithmeticError"],["AssertionError","Exception"],["AttributeError","Exception"],["BufferError","Exception"],["EOFError","Exception"],["ImportError","Exception"],["ModuleNotFoundError","ImportError"],["LookupError","Exception"],["IndexError","LookupError"],["KeyError","LookupError"],["MemoryError","Exception"],["NameError","Exception"],["UnboundLocalError","NameError"],["OSError","Exception"],["BlockingIOError","OSError"],["ChildProcessError","OSError"],["ConnectionError","OSError"],["BrokenPipeError","ConnectionError"],["ConnectionAbortedError","ConnectionError"],["ConnectionRefusedError","ConnectionError"],["ConnectionResetError","ConnectionError"],["FileExistsError","OSError"],["FileNotFoundError","OSError"],["InterruptedError","OSError"],["IsADirectoryError","OSError"],["NotADirectoryError","OSError"],["PermissionError","OSError"],["ProcessLookupError","OSError"],["TimeoutError","OSError"],["ReferenceError","Exception"],["RuntimeError","Exception"],["NotImplementedError","RuntimeError"],["PythonFinalizationError","RuntimeError"],["RecursionError","RuntimeError"],["StopAsyncIteration","Exception"],["StopIteration","Exception"],["SyntaxError","Exception"],["IndentationError","SyntaxError"],["TabError","IndentationError"],["SystemError","Exception"],["TypeError","Exception"],["ValueError","Exception"],["UnicodeError","ValueError"],["UnicodeDecodeError","UnicodeError"],["UnicodeEncodeError","UnicodeError"],["UnicodeTranslateError","UnicodeError"],["Warning","Exception"],["BytesWarning","Warning"],["DeprecationWarning","Warning"],["EncodingWarning","Warning"],["FutureWarning","Warning"],["ImportWarning","Warning"],["PendingDeprecationWarning","Warning"],["ResourceWarning","Warning"],["RuntimeWarning","Warning"],["SyntaxWarning","Warning"],["UnicodeWarning","Warning"],["UserWarning","Warning"]];for(const[e,t]of Gl)ae(e,[m[t]],"exc");ae("ExceptionGroup",[m.BaseExceptionGroup,m.Exception],"exc");for(const e of[m.BaseExceptionGroup,m.ExceptionGroup])e.d.__new__=_e("__new__",t=>{if(t.length!==3)throw u("TypeError",`${t[0].name}.__new__() takes exactly 2 arguments (${t.length-1} given)`);const n=nn(t[0],[t[1],t[2]]);return n.d.message=t[1],n.d.exceptions=new b(Z(t[2])),n}),e.d.__str__=ie("__str__",t=>{const n=t[0].d.exceptions.items.length;return`${re(t[0].d.message)} (${n} sub-exception${n===1?"":"s"})`});m.KeyError.d.__str__=ie("__str__",e=>Wl(e[0]));const St=(e,t)=>{if(t)for(const n in t)throw u("TypeError",`${e}() takes no keyword arguments`)};ae("int",[m.object],"int",(e,t)=>Fc(e,t)),ae("bool",[m.int],"int",(e,t)=>(St("bool",t),w("bool",e,0,1),e.length?V(e[0]):!1)),ae("float",[m.object],"float",(e,t)=>(St("float",t),w("float",e,0,1),e.length?Hl(e[0]):0)),ae("complex",[m.object],"complex",(e,t)=>Dc(e,t)),ae("str",[m.object],"str",(e,t)=>Lc(e,t)),ae("list",[m.object],"list",(e,t)=>(St("list",t),w("list",e,0,1),e.length?Z(e[0]):[])),ae("tuple",[m.object],"tuple",(e,t)=>(St("tuple",t),w("tuple",e,0,1),new b(e.length?Z(e[0]):[]))),ae("dict",[m.object],"dict",(e,t)=>{const n=new $;return kr(n,e,t||j,"dict"),n}),ae("set",[m.object],"set",(e,t)=>(St("set",t),w("set",e,0,1),e.length?vn(e[0],!1):new X(!1))),ae("frozenset",[m.object],"frozenset",(e,t)=>(St("frozenset",t),w("frozenset",e,0,1),e.length?e[0]instanceof X&&e[0].frozen&&!e[0].cls?e[0]:vn(e[0],!0):new X(!0))),ae("bytes",[m.object],"bytes",(e,t)=>Zl(e,t,!1)),ae("bytearray",[m.object],"bytearray",(e,t)=>Zl(e,t,!0)),ae("range",[m.object],"range",(e,t)=>vc(e,t)),ae("slice",[m.object],"slice",e=>(w("slice",e,1,3),e.length===1?new be(null,e[0],null):new be(e[0],e[1],e.length>2?e[2]:null))),ae("NoneType",[m.object],"none",e=>(w("NoneType",e,0,0),null)),ae("ellipsis",[m.object],"none",()=>vr),ae("NotImplementedType",[m.object],"none",()=>se),ae("function",[m.object],"function"),ae("builtin_function_or_method",[m.object],"function"),ae("method",[m.object],"function"),ae("module",[m.object],"module",e=>new Pe(ke(e[0],"module name"),new ne)),ae("generator",[m.object],"gen"),ae("coroutine",[m.object],"gen"),ae("async_generator",[m.object],"gen"),ae("property",[m.object],"property",(e,t)=>{const[n,r,s,i]=K("property",e,t||j,["fget","fset","fdel","doc"]);return new Et(n===void 0?null:n,r===void 0?null:r,s===void 0?null:s,i??(n instanceof Ne?n.doc:null))}),ae("staticmethod",[m.object],"object",e=>(w("staticmethod",e,1,1),new kt(e[0]))),ae("classmethod",[m.object],"object",e=>(w("classmethod",e,1,1),new Ce(e[0]))),ae("super",[m.object],"object",e=>Gu(e)),ae("dict_keys",[m.object],"view"),ae("dict_values",[m.object],"view"),ae("dict_items",[m.object],"view"),ae("GenericAlias",[m.object],"object"),ae("UnionType",[m.object],"object"),ae("enumerate",[m.object],"iter",(e,t)=>Rc(e,t)),ae("zip",[m.object],"iter",(e,t)=>zc(e,t)),ae("map",[m.object],"iter",(e,t)=>Bc(e,t)),ae("filter",[m.object],"iter",(e,t)=>(St("filter",t),w("filter",e,2,2),Pc(e[0],e[1]))),ae("reversed",[m.object],"iter",(e,t)=>(St("reversed",t),w("reversed",e,1,1),Xl(e[0]))),ae("memoryview",[m.object],"object",e=>(w("memoryview",e,1,1),new C(Rt(e[0]),!1))),m.object.fast=(e,t)=>{if(e.length||t&&Gt(t))throw u("TypeError","object() takes no arguments");return new oe(m.object)};for(const e of["enumerate","zip","map","filter","reversed"])Ii[e]=m[e];for(const e of["bool","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","generator","coroutine","async_generator","range","slice","memoryview","dict_keys","dict_values","dict_items"])m[e].final=!0;for(const e of["int","float","str","complex","bytes","bytearray"])m[e].noSub=!0;m.bool.d.__repr__=ie("__repr__",e=>e[0]?"True":"False",!0),m.NoneType.d.__bool__=ie("__bool__",()=>!1,!0);function at(e,t,n){for(const r in t){const s=t[r];e.d[r]===void 0&&(e.d[r]=ie(r,(i,o)=>{if(!i.length)throw u("TypeError",`unbound method ${e.name}.${r}() needs an argument`);const a=i[0];if(!n(a))throw u("TypeError",`descriptor '${r}' for '${e.name}' objects doesn't apply to a '${T(a)}' object`);return s(a,i.slice(1),o||j)}))}}m.dict.d.fromkeys=new Ce(_e("fromkeys",e=>$l(e[0],e.slice(1)))),m.int.d.from_bytes=new Ce(_e("from_bytes",(e,t)=>Fl(e[0],e.slice(1),t||j))),m.float.d.fromhex=new Ce(_e("fromhex",e=>ql(e[1]))),m.bytes.d.fromhex=new Ce(_e("fromhex",e=>Io(e[1],!1))),m.bytearray.d.fromhex=new Ce(_e("fromhex",e=>Io(e[1],!0))),m.str.d.maketrans=new kt(_e("maketrans",e=>Tl(e))),at(m.str,wo,e=>typeof e=="string"),at(m.list,Al,e=>Array.isArray(e)),at(m.tuple,Ol,e=>e instanceof b),at(m.dict,Eo,e=>e instanceof $),at(m.set,ko,e=>e instanceof X),at(m.frozenset,No,e=>e instanceof X),at(m.int,Dl,e=>pe(e)),at(m.float,Ll,e=>typeof e=="number"),at(m.complex,vl,e=>e instanceof R),at(m.bytes,Nr,e=>e instanceof C),at(m.bytearray,Pl,e=>e instanceof C&&e.mut),at(m.range,Rl,e=>e instanceof Ee),at(m.generator,So,e=>e instanceof He),at(m.coroutine,So,e=>e instanceof He),at(m.async_generator,jl,e=>e instanceof He&&e.kind==="agen");for(const e of["keys","values","items"])at(m["dict_"+e],Ml,t=>t instanceof We);function kc(e,t){const n=(r,s)=>{e.d[r]=ie(r,(i,o)=>{if(!i.length||!t(i[0]))throw u("TypeError",`descriptor '${r}' requires a '${e.name}' object`);return s(i,o)},!0)};n("__getitem__",r=>Nc(r[0],r[1])),n("__len__",r=>BigInt(Sc(r[0]))),n("__contains__",r=>Ac(r[0],r[1])),n("__iter__",r=>new xe(Oc(r[0]),ul(r[0]))),n("__repr__",r=>$c(r[0])),n("__eq__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?ss(r[0],r[1]):se),n("__ne__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?!ss(r[0],r[1]):se),e!==m.tuple&&e!==m.frozenset&&(n("__setitem__",r=>(Ic(r[0],r[1],r[2]),null)),n("__delitem__",r=>(Tc(r[0],r[1]),null)))}for(const e of["list","tuple","dict","set","frozenset"])kc(m[e],e==="list"?Array.isArray:e==="tuple"?t=>t instanceof b:e==="dict"?t=>t instanceof $:t=>t instanceof X);m.list.d.__init__=ie("__init__",(e,t)=>{St("list",t),w("list",e,1,2);const n=e[0],r=e.length>1?Z(e[1]):[];n.length=0;for(const s of r)n.push(s);return null},!0),m.list.d.__iadd__=ie("__iadd__",e=>{for(const t of Z(e[1]))e[0].push(t);return e[0]},!0),m.list.d.__add__=ie("__add__",e=>Array.isArray(e[1])?e[0].concat(e[1]):se,!0),m.list.d.__reversed__=ie("__reversed__",e=>Xl(e[0].slice()),!0),m.list.d.__hash__=null,m.dict.d.__init__=ie("__init__",(e,t)=>(kr(e[0],e.slice(1),t||j,"dict"),null),!0),m.dict.d.__or__=ie("__or__",e=>{if(!(e[1]instanceof $))return se;const t=Ln(e[0]);return pt(t,e[1]),t},!0),m.dict.d.__ior__=ie("__ior__",e=>(pt(e[0],e[1]),e[0]),!0),m.dict.d.__hash__=null,m.set.d.__init__=ie("__init__",(e,t)=>(St("set",t),w("set",e,1,2),Ur(e[0]),e.length>1&&pr(e[0],e[1]),null),!0),m.set.d.__hash__=null,m.tuple.d.__new__=_e("__new__",(e,t)=>(St("tuple",t),Un(e[0],e.slice(1)))),m.frozenset.d.__new__=_e("__new__",e=>{const t=Un(e[0]);return e.length>1&&pr(t,e[1]),t}),m.tuple.d.__hash__=ie("__hash__",e=>(Ss(e[0].items),jr()),!0),m.list.d.__new__=_e("__new__",e=>Un(e[0])),m.dict.d.__new__=_e("__new__",e=>Un(e[0])),m.set.d.__new__=_e("__new__",e=>Un(e[0]));function Nc(e,t){if(t instanceof be)return _l(e,t.start,t.stop,t.step);if(Array.isArray(e))return e[ct(t,e.length,"list")];if(e instanceof b)return e.items[ct(t,e.items.length,"tuple")];if(e instanceof $){const n=dt(e,t);if(n!==void 0)return n;if(e.cls){const r=D(e.cls,"__missing__");if(r!==void 0)return v(r,e,[t])}throw bt(t)}throw u("TypeError",`'${T(e)}' object is not subscriptable`)}function Ic(e,t,n){if(Array.isArray(e)){t instanceof be?dl(e,t.start,t.stop,t.step,n):e[ct(t,e.length,"list assignment")]=n;return}if(e instanceof $){ce(e,t,n);return}throw u("TypeError",`'${T(e)}' object does not support item assignment`)}function Tc(e,t){if(e instanceof $){if(!dr(e,t))throw bt(t);return}if(Array.isArray(e)){if(t instanceof be){const[n,,r,s]=br(e.length,t.start,t.stop,t.step);if(r===1){s>0&&e.splice(n,s);return}const i=[];for(let o=0,a=n;o<s;o++,a+=r)i.push(a);i.sort((o,a)=>a-o).forEach(o=>e.splice(o,1));return}e.splice(ct(t,e.length,"list assignment"),1);return}throw u("TypeError",`'${T(e)}' object doesn't support item deletion`)}const Sc=e=>Array.isArray(e)?e.length:e instanceof b?e.items.length:e.m.size;function Ac(e,t){if(Array.isArray(e)||e instanceof b){const n=Array.isArray(e)?e:e.items;for(let r=0;r<n.length;r++)if(xt(n[r],t))return!0;return!1}return e instanceof $?Os(e,t):Cs(e,t)}function Oc(e){if(Array.isArray(e)){let s=0;return()=>s<e.length?e[s++]:N}if(e instanceof b){const s=e.items;let i=0;return()=>i<s.length?s[i++]:N}if(e instanceof $)return Yi(e.m,0,"dictionary");const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw u("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==jt)return s[0]}return N}}function $c(e){return Array.isArray(e)?$t(e,"[","]",()=>e.map(J).join(", ")):bs(e)}function ss(e,t){if(Array.isArray(e))return dn(e,t);if(e instanceof b)return dn(e.items,t.items);if(e instanceof $){if(e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=dt(t,n[0]);if(r===void 0||r!==n[1]&&!je(n[1],r))return!1}return!0}return e.m.size===t.m.size&&mn(e,t)}function Mc(e){let t=e.codePointAt(0),n=t;for(;/\p{Nd}/u.test(String.fromCodePoint(n-1));)n--;return(t-n)%10}const Kl=e=>/[^\x00-\x7f]/.test(e)?e.replace(/\p{Nd}/gu,Mc):e;function Yl(e){const t=g?g.maxDigits:4300;if(t>0&&e.length>t)throw u("ValueError",`Exceeds the limit (${t} digits) for integer string conversion: value has ${e.length} digits; use sys.set_int_max_str_digits() to increase the limit`)}function is(e,t){const n=()=>u("ValueError",`invalid literal for int() with base ${t}: ${tt(e)}`);if(t!==0&&(t<2||t>36))throw u("ValueError","int() base must be >= 2 and <= 36, or 0");let r=Kl(e.replace(Sn,"")),s=!1;(r[0]==="+"||r[0]==="-")&&(s=r[0]==="-",r=r.slice(1));let i=t;const o=r.slice(0,2).toLowerCase();if(t===0&&(i=o==="0x"?16:o==="0o"?8:o==="0b"?2:10,i===10&&/^0/.test(r)&&!/^0+(_0+)*$/.test(r))||((i===16&&o==="0x"||i===8&&o==="0o"||i===2&&o==="0b")&&(r=r.slice(2),r[0]==="_"&&(r=r.slice(1))),!r||!/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(r)))throw n();r=r.replace(/_/g,"").toLowerCase();let a;if(i===10){if(!/^\d+$/.test(r))throw n();Yl(r),a=BigInt(r)}else{for(const l of r)if(parseInt(l,36)>=i)throw n();if(i===16)a=BigInt("0x"+r);else if(i===8)a=BigInt("0o"+r);else if(i===2)a=BigInt("0b"+r);else{(i&i-1)!==0&&Yl(r),a=0n;const l=BigInt(i);for(const f of r)a=a*l+BigInt(parseInt(f,36))}}return s?-a:a}function Cc(e){switch(typeof e){case"bigint":return e;case"boolean":return e?1n:0n;case"number":if(Number.isNaN(e))throw u("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(e))throw u("OverflowError","cannot convert float infinity to integer");return BigInt(Math.trunc(e));case"string":return is(e,10)}if(e instanceof C)return is(Ae(e.a),10);if(ue(e))for(const t of["__int__","__index__","__trunc__"]){const n=D(e.cls,t);if(n!==void 0){const r=v(n,e,[]);if(!pe(r))throw u("TypeError",`${t} returned non-int (type ${T(r)})`);return G(r)}}throw u("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${T(e)}'`)}function Fc(e,t){let n;if(t)for(const s in t)if(s==="base")n=t.base;else throw u("TypeError",`'${s}' is an invalid keyword argument for int()`);if(e.length>2)throw u("TypeError",`int() takes at most 2 arguments (${e.length} given)`);if(e.length===2&&(n=e[1]),!e.length){if(n!==void 0)throw u("TypeError","int() missing string argument");return 0n}const r=e[0];if(n!==void 0){const s=ee(n);if(typeof r=="string")return is(r,s);if(r instanceof C)return is(Ae(r.a),s);throw u("TypeError","int() can't convert non-string with explicit base")}return Cc(r)}function Ir(e,t){const n=Kl(e.replace(Sn,"")).toLowerCase();if(/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(n))return parseFloat(n.replace(/_/g,""));if(/^[+-]?(inf|infinity)$/.test(n))return n[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(n))return NaN;throw u("ValueError",`could not convert string to float: ${tt(t)}`)}function Hl(e){if(typeof e=="number")return e;if(Je(e))return lt(e);if(typeof e=="string")return Ir(e,e);if(e instanceof C)return Ir(Ae(e.a),Oi(e.a));if(ue(e)){const t=D(e.cls,"__float__");if(t!==void 0){const r=v(t,e,[]);if(typeof r!="number")throw u("TypeError",`${T(e)}.__float__ returned non-float (type ${T(r)})`);return r}const n=D(e.cls,"__index__");if(n!==void 0)return lt(v(n,e,[]))}throw u("TypeError",`float() argument must be a string or a real number, not '${T(e)}'`)}function qc(e){const t=e.replace(Sn,"").replace(/^\((.*)\)$/s,"$1").trim().toLowerCase().replace(/_/g,""),n="(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)";let r=new RegExp(`^([+-]?${n})?(?:([+-])(${n})?j)?$`).exec(t);const s=()=>u("ValueError","complex() arg is a malformed string");if(r&&(r[1]!==void 0||r[2]!==void 0)&&t)return r[2]===void 0?new R(Ir(r[1],e),0):new R(r[1]!==void 0?Ir(r[1],e):0,(r[2]==="-"?-1:1)*(r[3]!==void 0?Ir(r[3],e):1));if(r=new RegExp(`^([+-]?)(${n})?j$`).exec(t),r)return new R(0,(r[1]==="-"?-1:1)*(r[2]!==void 0?Ir(r[2],e):1));throw s()}function Dc(e,t){const[n,r]=K("complex",e,t||j,["real","imag"]);if(n===void 0&&r===void 0)return new R(0,0);if(typeof n=="string"){if(r!==void 0)throw u("TypeError","complex() can't take second arg if first is a string");return qc(n)}const s=a=>{if(a instanceof R)return a;if(Je(a))return new R(lt(a),0);if(ue(a)){const l=D(a.cls,"__complex__");return l!==void 0?v(l,a,[]):new R(Hl(a),0)}throw u("TypeError",`complex() argument must be a string or a number, not ${T(a)}`)},i=n===void 0?new R(0,0):s(n);if(r===void 0)return i;const o=s(r);return new R(i.re-o.im,i.im+o.re)}function Lc(e,t){if(e.length===1&&!t)return re(e[0]);const[n,r,s]=K("str",e,t||j,["object","encoding","errors"]);if(n===void 0)return"";if(r!==void 0||s!==void 0){if(!(n instanceof C))throw u("TypeError",`decoding to str: need a bytes-like object, ${T(n)} found`);return rs(n.a,r,s)}return re(n)}function Zl(e,t,n){const[r,s,i]=K(n?"bytearray":"bytes",e,t||j,["source","encoding","errors"]);if(r===void 0)return new C([],n);if(typeof r=="string"){if(s===void 0)throw u("TypeError","string argument without an encoding");return new C(Xs(r,s,i),n)}if(s!==void 0)throw u("TypeError","encoding without a string argument");if(pe(r)){const o=G(r);if(o<0n)throw u("ValueError","negative count");if(o>4000000n)throw u("MemoryError","that would be way too long!");return new C(new Array(Number(o)).fill(0),n)}if(ue(r)){const o=D(r.cls,"__bytes__");if(o!==void 0)return new C(Rt(v(o,r,[])),n)}return new C(Rt(r),n)}function vc(e,t){if(St("range",t),!e.length)throw u("TypeError","range expected at least 1 argument, got 0");if(e.length>3)throw u("TypeError",`range expected at most 3 arguments, got ${e.length}`);const n=e.map(s=>{const i=Re(s);if(i===null)throw u("TypeError",`'${T(s)}' object cannot be interpreted as an integer`);return i});if(n.length===1)return new Ee(0n,n[0],1n);const r=n.length===3?n[2]:1n;if(r===0n)throw u("ValueError","range() arg 3 must not be zero");return new Ee(n[0],n[1],r)}function Rc(e,t){const[n,r]=K("enumerate",e,t||j,["iterable","start"],1),s=Q(n);let i=r===void 0?0n:Re(r);if(i===null)throw u("TypeError",`'${T(r)}' object cannot be interpreted as an integer`);return new xe(()=>{const o=s();return o===N?N:new b([i++,o])},"enumerate")}function zc(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=V(t.strict);else throw u("TypeError",`zip() got an unexpected keyword argument '${i}'`);const r=e.map(Q);let s=!1;return new xe(()=>{if(s||!r.length)return N;const i=[];for(let o=0;o<r.length;o++){const a=r[o]();if(a===N){if(s=!0,n){if(o>0)throw u("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let l=1;l<r.length;l++)if(r[l]()!==N)throw u("ValueError",`zip() argument ${l+1} is longer than argument${l>1?"s 1-"+l:" 1"}`)}return N}i.push(a)}return new b(i)},"zip")}function Bc(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=V(t.strict);else throw u("TypeError",`map() got an unexpected keyword argument '${i}'`);if(e.length<2)throw u("TypeError","map() must have at least two arguments.");const r=e[0],s=e.slice(1).map(Q);if(s.length===1){const i=s[0];return new xe(()=>{const o=i();return o===N?N:z(r,[o],null)},"map")}return new xe(()=>{const i=[];for(let o=0;o<s.length;o++){const a=s[o]();if(a===N){if(n&&o>0)throw u("ValueError",`map() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);return N}i.push(a)}return z(r,i,null)},"map")}function Pc(e,t){const n=Q(t);return new xe(()=>{for(;;){const r=n();if(r===N)return N;if(we(),V(e===null?r:z(e,[r],null)))return r}},"filter")}function Xl(e){if(ue(e)){const t=D(e.cls,"__reversed__");if(t!==void 0)return v(t,e,[]);if(e instanceof oe){const n=D(e.cls,"__getitem__");if(n===void 0||D(e.cls,"__len__")===void 0)throw u("TypeError",`'${T(e)}' object is not reversible`);let r=ht(e);return new xe(()=>r>0n?v(n,e,[--r]):N,"reversed")}}if(Array.isArray(e)){let t=e.length;return new xe(()=>(t>e.length&&(t=e.length),t>0?e[--t]:N),"list_reverseiterator")}if(typeof e=="string"){const t=Array.from(e);let n=t.length;return new xe(()=>n>0?t[--n]:N,"reversed")}if(e instanceof b){const t=e.items;let n=t.length;return new xe(()=>n>0?t[--n]:N,"reversed")}if(e instanceof Ee){let n=e.length;return new xe(()=>n>0n?e.start+e.step*--n:N,"range_iterator")}if(e instanceof C){const t=e.a;let n=t.length;return new xe(()=>n>0?BigInt(t[--n]):N,"reversed")}if(e instanceof $||e instanceof We){const t=e instanceof $?e:e.d,n=e instanceof $?"keys":e.kind,r=[...t.m.values()].reverse();let s=0;return new xe(()=>{if(s>=r.length)return N;const i=r[s++];return n==="keys"?i[0]:n==="values"?i[1]:new b([i[0],i[1]])},`dict_reverse${n==="keys"?"key":n==="values"?"value":"item"}iterator`)}throw u("TypeError",`'${T(e)}' object is not reversible`)}const Ve=new ne;function te(e,t){Ve[e]=_e(e,t)}for(const e of["object","type","int","bool","float","complex","str","list","tuple","dict","set","frozenset","bytes","bytearray","range","slice","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview"])Ve[e]=m[e];for(const[e]of Gl)Ve[e]=m[e];Ve.BaseException=m.BaseException,Ve.ExceptionGroup=m.ExceptionGroup,Ve.EnvironmentError=m.OSError,Ve.IOError=m.OSError,Ve.Ellipsis=vr,Ve.NotImplemented=se,Ve.__debug__=!0;function jc(e,t){if(e==null){const n=g.modules.sys;e=n?n.attrs.stdout:Yn}if(e===Yn){wn(t);return}if(e===Tr){g.errOut.push(t);return}me(e,"write",[t],null)}te("print",(e,t)=>{let n=" ",r=`
`,s=null;if(t)for(const o in t){const a=t[o];if(o==="sep"||o==="end"){if(a!==null&&typeof a!="string")throw u("TypeError",`${o} must be None or a string, not ${T(a)}`);o==="sep"?n=a===null?" ":a:r=a===null?`
`:a}else if(o==="file")s=a;else if(o!=="flush")throw u("TypeError",`'${o}' is an invalid keyword argument for print()`)}let i;if(e.length===1)i=typeof e[0]=="string"?e[0]:re(e[0]);else{i="";for(let o=0;o<e.length;o++)i+=(o?n:"")+re(e[o])}return jc(s,i+r),null});function Vc(){return g.lineIdx>=g.lines.length?null:g.lines[g.lineIdx++]}te("input",e=>{if(w("input",e,0,1),e.length){const n=re(e[0]);n.length&&(g.usedPrompt=!0,wn(n))}const t=Vc();if(t===null)throw u("EOFError","EOF when reading a line");return t}),te("repr",e=>(w("repr",e,1,1),J(e[0]))),te("ascii",e=>(w("ascii",e,1,1),gr(e[0]))),te("format",e=>{w("format",e,1,2);const t=e.length>1?e[1]:"";if(typeof t!="string")throw u("TypeError",`format() argument 2 must be str, not ${T(t)}`);return Er(e[0],t)}),te("len",e=>(w("len",e,1,1),ht(e[0]))),te("abs",e=>{w("abs",e,1,1);const t=e[0];if(typeof t=="bigint")return t<0n?-t:t;if(typeof t=="number")return Math.abs(t);if(typeof t=="boolean")return t?1n:0n;if(t instanceof R)return Math.hypot(t.re,t.im);if(ue(t)){const n=D(t.cls,"__abs__");if(n!==void 0)return v(n,t,[])}throw u("TypeError",`bad operand type for abs(): '${T(t)}'`)}),te("hash",e=>(w("hash",e,1,1),Dn(e[0])));const Jl=new Map;te("id",e=>{w("id",e,1,1);const t=e[0];if(t!==null&&(typeof t=="object"||typeof t=="function"))return BigInt(_n(t))*16n+140000000000000n;const n=typeof t+":"+String(t);let r=Jl.get(n);return r===void 0&&(r=sa++,Jl.set(n,r)),BigInt(r)*16n+140000000000000n}),te("callable",e=>{w("callable",e,1,1);const t=e[0];return t instanceof Ne||t instanceof ye||t instanceof Zt||t instanceof Xe||t instanceof H||ue(t)&&D(t.cls,"__call__")!==void 0});function Ao(e,t){if(e instanceof H)return!0;if(e instanceof b)return e.items.every(n=>Ao(n,t));if(e instanceof gt)return!0;throw u("TypeError",`${t}() arg 2 must be a type, a tuple of types, or a union`)}te("isinstance",e=>{w("isinstance",e,2,2);const t=e[1];if(t instanceof H){if(t.meta&&t.meta.user){const r=D(t.meta,"__instancecheck__");if(r!==void 0)return V(v(r,t,[e[0]]))}return Za(e[0],t)||t.virtual!==void 0&&t.virtual(e[0])}return Ao(t,"isinstance"),(t instanceof b?t.items:t.args).some(r=>r===null?e[0]===null:z(Ve.isinstance,[e[0],r],null))}),te("issubclass",e=>{if(w("issubclass",e,2,2),!(e[0]instanceof H))throw u("TypeError","issubclass() arg 1 must be a class");if(Ao(e[1],"issubclass"),e[1]instanceof H&&e[1].meta&&e[1].meta.user){const t=D(e[1].meta,"__subclasscheck__");if(t!==void 0)return V(v(t,e[1],[e[0]]))}return he(e[0],e[1])}),te("getattr",e=>{w("getattr",e,2,3);const t=e[1];if(typeof t!="string")throw u("TypeError",`attribute name must be string, not '${T(t)}'`);if(e.length<3)return Ze(e[0],t);try{return Ze(e[0],t)}catch(n){if(n instanceof de&&Ye(n,m.AttributeError))return e[2];throw n}}),te("setattr",e=>{if(w("setattr",e,3,3),typeof e[1]!="string")throw u("TypeError",`attribute name must be string, not '${T(e[1])}'`);return Vs(e[0],e[1],e[2]),null}),te("hasattr",e=>{if(w("hasattr",e,2,2),typeof e[1]!="string")throw u("TypeError",`attribute name must be string, not '${T(e[1])}'`);return Qr(e[0],e[1])}),te("delattr",e=>(w("delattr",e,2,2),al(e[0],ke(e[1],"attribute name")),null));const Ql={object:"class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook",int:"abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor",float:"abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc",complex:"abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv",str:"add contains getitem getnewargs iter len mod mul rmod rmul",list:"add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem",tuple:"add class_getitem contains getitem getnewargs iter len mul rmul",dict:"class_getitem contains delitem getitem ior iter len or reversed ror setitem",set:"and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor",frozenset:"and class_getitem contains iter len or rand ror rsub rxor sub xor",bytes:"add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul",bytearray:"add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem",range:"bool contains getitem iter len reversed",NoneType:"bool"};function ef(e){const t=new Set;if(e instanceof Pe)Object.keys(e.attrs).forEach(n=>t.add(n));else if(e instanceof H){for(const n of e.mro)Object.keys(n.d).forEach(r=>t.add(r));["__name__","__qualname__","__module__","__doc__","__mro__","__bases__","__dict__","__class__"].forEach(n=>t.add(n))}else{e!==null&&typeof e=="object"&&e.d&&Object.keys(e.d).forEach(r=>t.add(r));for(const r of Fe(e).mro)if(Object.keys(r.d).forEach(s=>t.add(s)),!r.user&&Ql[r.name]!==void 0)for(const s of Ql[r.name].split(" "))t.add("__"+s+"__");const n=Qs(e);n&&Object.keys(n).forEach(r=>t.add(r)),t.add("__class__")}return[...t].sort()}te("dir",e=>{if(w("dir",e,0,1),e.length){const t=e[0];if(ue(t)){const n=D(t.cls,"__dir__");if(n!==void 0)return Z(v(n,t,[])).sort()}return ef(t)}return Object.keys(g.frame&&g.frame.vars!==g.globals?g.frame.vars:g.globals).sort()});function Kn(e){const t=new $;for(const n in e)e[n]!==void 0&&ce(t,n,e[n]);return t.ns=e,t}te("globals",e=>(w("globals",e,0,0),Kn(g.globals))),te("locals",e=>(w("locals",e,0,0),Kn(g.frame?g.frame.vars:g.globals))),te("vars",e=>{if(w("vars",e,0,1),!e.length)return Kn(g.frame?g.frame.vars:g.globals);const t=e[0];if(t instanceof Pe)return Kn(t.attrs);if(t instanceof H)return Kn(t.d);if(t!==null&&typeof t=="object"&&t.d)return sl(t);throw u("TypeError","vars() argument must have __dict__ attribute")});function tf(e,t,n,r){let s=null,i;if(n)for(const c in n)if(c==="key")s=n.key;else if(c==="default")i=n.default;else throw u("TypeError",`${e}() got an unexpected keyword argument '${c}'`);let o;if(t.length===1)o=Ls(t[0]);else if(t.length>1){if(i!==void 0)throw u("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);o=t}else throw u("TypeError",`${e} expected at least 1 argument, got 0`);if(!o.length){if(i!==void 0)return i;throw u("ValueError",`${e}() iterable argument is empty`)}let a=o[0],l=s!==null?z(s,[a],null):a;const f=typeof l=="bigint"||typeof l=="number";for(let c=1;c<o.length;c++){const _=o[c],d=s!==null?z(s,[_],null):_;(f&&(typeof d=="bigint"||typeof d=="number")?r===">"?d>l:d<l:_r(r,d,l))&&(a=_,l=d)}return a}te("max",(e,t)=>tf("max",e,t,">")),te("min",(e,t)=>tf("min",e,t,"<")),te("sorted",(e,t)=>{if(e.length!==1)throw u("TypeError",`sorted expected 1 argument, got ${e.length}`);const n=Z(e[0]),[r,s]=Sl("sort",[],t||j);return Js(n,r,s),n}),te("sum",(e,t)=>{const[n,r]=K("sum",e,t||j,["iterable","start"],1);let s=r===void 0?0n:r;if(typeof s=="string")throw u("TypeError","sum() can't sum strings [use ''.join(seq) instead]");if(s instanceof C)throw u("TypeError",`sum() can't sum ${s.mut?"bytearray":"bytes"} [use b''.join(seq) instead]`);const i=Q(n);let o=null,a=0;for(let l=i();l!==N;l=i()){if(we(),typeof s=="bigint"&&typeof l=="bigint"){s+=l;continue}if(o!==null){if(typeof l=="number"||(typeof l=="bigint"||typeof l=="boolean")&&Number.isFinite(Number(G(l)))){const f=typeof l=="number"?l:Number(G(l)),c=o+f;a+=Math.abs(o)>=Math.abs(f)?o-c+f:f-c+o,o=c;continue}s=a&&Number.isFinite(a)?o+a:o,o=null,a=0}s=Ge("+",s,l),typeof s=="number"&&(o=s,a=0)}return o!==null&&(s=a&&Number.isFinite(a)?o+a:o),s});function nf(e){return Math.abs(e%1)===.5?2*Math.round(e/2):Math.round(e)}function Uc(e,t){if(!Number.isFinite(e)||e===0||t>320)return e;if(t<-320)return 0*e;let r=xr(Math.abs(e),t).toString();t>0?(r=r.padStart(t+1,"0"),r=r.slice(0,-t)+"."+r.slice(-t)):t<0&&(r+="0".repeat(-t));const s=parseFloat(r);if(!Number.isFinite(s))throw u("OverflowError","rounded value too large to represent");return e<0?-s:s}te("round",(e,t)=>{const[n,r]=K("round",e,t||j,["number","ndigits"],1);if(ue(n)){const i=D(n.cls,"__round__");if(i!==void 0)return v(i,n,r===void 0?[]:[r])}if(!Je(n))throw u("TypeError",`type ${T(n)} doesn't define __round__ method`);if(r==null){if(pe(n))return G(n);if(!Number.isFinite(n))throw u(Number.isNaN(n)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(n)?"NaN":"infinity"} to integer`);return BigInt(nf(n))}const s=ee(r);if(pe(n)){const i=G(n);if(s>=0)return i;const o=10n**BigInt(-s),a=xs(i,o),l=2n*(i-a*o);return(l>o||l===o&&a%2n!==0n?a+1n:a)*o}return Uc(n,s)});function Wc(e,t){let[n,r]=[Es(e,t),t],[s,i]=[1n,0n];for(;r!==0n;){const o=n/r;[n,r]=[r,n-o*r],[s,i]=[i,s-o*i]}if(n!==1n&&n!==-1n)throw u("ValueError","base is not invertible for the given modulus");return Es(n===1n?s:-s,t)}function Gc(e,t,n){if(n===0n)throw u("ValueError","pow() 3rd argument cannot be 0");const r=n<0n,s=r?-n:n;t<0n&&(e=Wc(e,s),t=-t);let i=1n%s;for(e=Es(e,s);t>0n;)t&1n&&(i=i*e%s),e=e*e%s,t>>=1n;return r&&i!==0n?i-s:i}te("pow",(e,t)=>{const[n,r,s]=K("pow",e,t||j,["base","exp","mod"],2);if(s!=null){if(ue(n)){const i=D(n.cls,"__pow__");if(i!==void 0)return v(i,n,[r,s])}if(!pe(n)||!pe(r)||!pe(s))throw u("TypeError","pow() 3rd argument not allowed unless all arguments are integers");return Gc(G(n),G(r),G(s))}return Ge("**",n,r)}),te("divmod",e=>{w("divmod",e,2,2);const[t,n]=e;if(ue(t)||ue(n)){const r=ue(t)?D(t.cls,"__divmod__"):void 0;if(r!==void 0){const i=v(r,t,[n]);if(i!==se)return i}const s=ue(n)?D(n.cls,"__rdivmod__"):void 0;if(s!==void 0){const i=v(s,n,[t]);if(i!==se)return i}}if(!Je(t)||!Je(n))throw u("TypeError",`unsupported operand type(s) for divmod(): '${T(t)}' and '${T(n)}'`);return new b([Ge("//",t,n),Ge("%",t,n)])}),te("chr",e=>{w("chr",e,1,1);const t=Re(e[0]);if(t===null)throw u("TypeError",`'${T(e[0])}' object cannot be interpreted as an integer`);if(t<0n||t>0x10ffffn)throw u("ValueError","chr() arg not in range(0x110000)");return String.fromCodePoint(Number(t))}),te("ord",e=>{w("ord",e,1,1);const t=e[0];if(typeof t=="string"){const n=Se(t);if(n!==1)throw u("TypeError",`ord() expected a character, but string of length ${n} found`);return BigInt(t.codePointAt(0))}if(t instanceof C){if(t.a.length!==1)throw u("TypeError",`ord() expected a character, but string of length ${t.a.length} found`);return BigInt(t.a[0])}throw u("TypeError",`ord() expected string of length 1, but ${T(t)} found`)}),te("any",e=>{w("any",e,1,1);const t=Q(e[0]);for(let n=t();n!==N;n=t())if(we(),V(n))return!0;return!1}),te("all",e=>{w("all",e,1,1);const t=Q(e[0]);for(let n=t();n!==N;n=t())if(we(),!V(n))return!1;return!0}),te("iter",e=>{if(w("iter",e,1,2),e.length===2){const t=e[0],n=e[1];let r=!1;return new xe(()=>{if(r)return N;const s=z(t,[],null);return je(s,n)?(r=!0,N):s},"callable_iterator")}return fl(e[0])}),te("next",e=>(w("next",e,1,2),cl(e[0],e.length>1?e[1]:void 0))),te("aiter",e=>(w("aiter",e,1,1),me(e[0],"__aiter__",[],null))),te("anext",e=>(w("anext",e,1,2),me(e[0],"__anext__",[],null)));for(const[e,t,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])te(e,r=>{w(e,r,1,1);const s=Re(r[0]);if(s===null)throw u("TypeError",`'${T(r[0])}' object cannot be interpreted as an integer`);return(s<0n?"-":"")+n+Pt(s).toString(t)});function ei(e){const t=e.length?e[0]:null,n=u("SystemExit",t===null?"":re(t));throw n.args=e.length?[t]:[],n}te("exit",e=>ei(e)),te("quit",e=>ei(e)),te("breakpoint",()=>null),te("help",e=>(wn(e.length?`Help on ${T(e[0])}: ${e[0]instanceof Ne&&e[0].doc?e[0].doc:"no help here, try the real Python!"}
`:`Type help(object) for help about object.
`),null)),te("copyright",()=>(wn(`Copyright (c) 2001 Python Software Foundation.
`),null)),te("credits",()=>(wn(`Thanks to the Python community!
`),null)),te("license",()=>(wn(`See https://www.python.org/psf/license/
`),null)),te("__import__",(e,t)=>{w("__import__",e,1,5);const n=ke(e[0],"__import__() argument 1"),r=Yt(n,g.line),s=e.length>3?e[3]:t&&t.fromlist;return s&&V(s)?r:Yt(n.split(".")[0],g.line)}),te("__build_class__",()=>{throw u("TypeError","__build_class__ is not available")});class rf{constructor(t,n,r){this.body=t,this.src=n,this.mode=r}typ(){return m.code||Ti("code")}}function Oo(e,t){if(e instanceof rf)return e;if(e instanceof C&&(e=rs(e.a)),typeof e!="string")throw u("TypeError",`${t}() arg 1 must be a string, bytes or code object`);const n=t==="eval"?e.replace(Sn,""):e,r=Yr(t==="eval"?n+`
`:n),s=new mr(r);let i;return t==="eval"?i=[{k:"Return",value:Oa(n,g.line),line:g.line}]:i=s.parseProgram(),new rf(Zi(i,!0),e,t)}function sf(e,t,n){const r=g.globals,s=g.frame,i=g.line;let o=g.globals,a=g.frame?g.frame.vars:g.globals,l=null,f=null;if(t!=null){if(!(t instanceof $))throw u("TypeError",`globals must be a dict, not ${T(t)}`);if(l=t,o=t.ns||new ne,!t.ns)for(const[_,d]of t.m.values())typeof _=="string"&&(o[_]=d);a=o}if(n!=null&&(f=n,a=n instanceof $&&n.ns?n.ns:new ne,!(n instanceof $&&n.ns)))for(const[_,d]of n.m.values())typeof _=="string"&&(a[_]=d);const c=Ct(a,g.frame&&!l?g.frame.parent:null,!1,g.frame&&!l?g.frame.f:null);g.globals=o;try{return it(e.body,c)===Ke?c.ret:null}finally{if(g.globals=r,g.frame=s,g.line=i,l&&!l.ns)for(const _ in o)ce(l,_,o[_]);if(f&&!(f instanceof $&&f.ns))for(const _ in a)mt(f,_,a[_])}}te("eval",(e,t)=>{const[n,r,s]=K("eval",e,t||j,["source","globals","locals"],1);return sf(Oo(n,"eval"),r,s)}),te("exec",(e,t)=>{const[n,r,s]=K("exec",e,t||j,["source","globals","locals"],1);return sf(Oo(n,"exec"),r,s),null}),te("compile",(e,t)=>{const[n,,r]=K("compile",e,t||j,["source","filename","mode","flags","dont_inherit","optimize"],3);if(r!=="exec"&&r!=="eval"&&r!=="single")throw u("ValueError","compile() mode must be 'exec', 'eval' or 'single'");return Oo(n,r==="eval"?"eval":"exec")});let Yn=null,Tr=null,An=null;te("open",(e,t)=>{const[n,r,,s]=K("open",e,t||j,["file","mode","buffering","encoding","errors","newline","closefd","opener"],1),i=r===void 0?"r":ke(r,"open() argument mode");if(pe(n)||n==="/dev/stdin"){if(G(n==="/dev/stdin"?0n:n)===0n)return i.includes("b")?An.attrs.buffer:An;if(G(n)===1n)return Yn;if(G(n)===2n)return Tr;throw u("OSError","[Errno 9] Bad file descriptor")}const o=typeof n=="string"?n:re(n);return Zc(o,i,s)});function Qe(e,t,n,r){const s=new H(e,r||[m.object]);s.mro=vt(s),s.module=t,s.user=!0,s.layout=Xa(s.bases);for(const i in n){const o=n[i];s.d[i]=typeof o=="function"?ie(i,o):o}return s}const zt=(e,t)=>Object.assign(new oe(e),t),Me=(e,t,n)=>new Et(_e(e,r=>t(r[0])),n?_e(e,r=>(n(r[0],r[1]),null)):null,null,null);function Kc(){const e=g.lines;let t="";for(let n=g.lineIdx;n<e.length;n++)t+=(n===g.lineIdx&&g.col?e[n].slice(g.col):e[n])+`
`;return t}function of(e){if(e==null||e<0){const n=Kc();return g.lineIdx=g.lines.length,g.col=0,n}let t="";for(;t.length<e&&g.lineIdx<g.lines.length;){const n=g.lines[g.lineIdx].slice(g.col)+`
`,r=n.slice(0,e-t.length);t+=r,r.length===n.length?(g.lineIdx++,g.col=0):g.col+=r.length}return t}function On(){if(g.lineIdx>=g.lines.length)return"";const e=g.lines[g.lineIdx].slice(g.col)+`
`;return g.lineIdx++,g.col=0,e}const ti=e=>new C(Xs(e,"utf-8","replace"),!1),$o=e=>e==null?-1:ee(e),ni=Qe("TextIOWrapper","_io",{read:e=>e[0].kind==="in"?of($o(e[1])):ri(),readline:e=>e[0].kind==="in"?On():ri(),readlines:e=>{e[0].kind!=="in"&&ri();const t=[];for(let n=On();n;n=On())t.push(n);return t},write:e=>{if(e[0].kind==="in")throw u("io.UnsupportedOperation","not writable");if(typeof e[1]!="string")throw u("TypeError",`write() argument must be str, not ${T(e[1])}`);return e[0].kind==="err"?g.errOut.push(e[1]):wn(e[1]),BigInt(Se(e[1]))},writelines:e=>{for(const t of Z(e[1]))me(e[0],"write",[t],null);return null},flush:()=>null,close:()=>null,fileno:e=>e[0].kind==="in"?0n:e[0].kind==="out"?1n:2n,isatty:()=>!1,readable:e=>e[0].kind==="in",writable:e=>e[0].kind!=="in",__iter__:e=>e[0],__next__:e=>{e[0].kind!=="in"&&ri();const t=On();if(!t)throw yr(null);return t},__enter__:e=>e[0],__exit__:()=>!1,__repr__:e=>`<_io.TextIOWrapper name='<${e[0].kind==="in"?"stdin":e[0].kind==="out"?"stdout":"stderr"}>' mode='${e[0].kind==="in"?"r":"w"}' encoding='utf-8'>`,name:Me("name",e=>`<${e.kind==="in"?"stdin":e.kind==="out"?"stdout":"stderr"}>`),encoding:Me("encoding",()=>"utf-8"),closed:Me("closed",()=>!1)});function ri(){throw u("io.UnsupportedOperation","not readable")}const Mo=Qe("BufferedReader","_io",{read:e=>{const t=of($o(e[1]));return ti(t)},readline:e=>ti(On()),readlines:()=>{const e=[];for(let t=On();t;t=On())e.push(ti(t));return e},write:e=>{const t=Rt(e[1]),n=rs(t,"utf-8","replace");return e[0].kind==="err"?g.errOut.push(n):wn(n),BigInt(t.length)},flush:()=>null,__iter__:e=>e[0],__next__:()=>{const e=On();if(!e)throw yr(null);return ti(e)}});An=zt(ni,{kind:"in"}),Yn=zt(ni,{kind:"out"}),Tr=zt(ni,{kind:"err"}),An.attrs={buffer:zt(Mo,{kind:"in"})},An.d.buffer=An.attrs.buffer,Yn.d.buffer=zt(Mo,{kind:"out"}),Tr.d.buffer=zt(Mo,{kind:"err"});function si(e,t,n){const r=s=>s.buf;return Qe(e,t,{__init__:(s,i)=>{const[o]=K(e,s.slice(1),i||j,[n?"initial_bytes":"initial_value","newline"]),a=s[0];return a.buf=o==null?"":n?Ae(Rt(o)):ke(o,"initial_value"),a.pos=0,a.closed=!1,a.name=null,a.mode="r+",null},read:s=>{const i=s[0],o=$o(s[1]);Co(i);const a=o<0?i.buf.slice(i.pos):i.buf.slice(i.pos,i.pos+o);return i.pos+=a.length,n?Tt(a,!1):a},readline:s=>{const i=s[0];Co(i);const o=i.buf.indexOf(`
`,i.pos),a=o<0?i.buf.length:o+1,l=i.buf.slice(i.pos,a);return i.pos=a,n?Tt(l,!1):l},readlines:s=>{const i=s[0],o=[];for(;;){const a=me(i,"readline",[],null);if(n?!a.a.length:!a)break;o.push(a)}return o},write:s=>{const i=s[0];if(Co(i),i.mode==="r")throw u("io.UnsupportedOperation","not writable");const o=n?Ae(Rt(s[1])):s[1];if(!n&&typeof o!="string")throw u("TypeError",`string argument expected, got '${T(s[1])}'`);return i.mode==="a"&&(i.pos=i.buf.length),i.buf=i.buf.slice(0,i.pos)+o+i.buf.slice(i.pos+o.length),i.pos+=o.length,i.file&&g.files.set(i.file,i.buf),BigInt(o.length)},writelines:s=>{for(const i of Z(s[1]))me(s[0],"write",[i],null);return null},getvalue:s=>n?Tt(r(s[0]),!1):r(s[0]),seek:s=>(s[0].pos=Math.max(0,ee(s[1])+(s.length>2&&G(s[2])===2n?s[0].buf.length:s.length>2&&G(s[2])===1n?s[0].pos:0)),BigInt(s[0].pos)),tell:s=>BigInt(s[0].pos),truncate:s=>{const i=s[0],o=s.length>1&&s[1]!==null?ee(s[1]):i.pos;return i.buf=i.buf.slice(0,o),i.file&&g.files.set(i.file,i.buf),BigInt(o)},close:s=>(s[0].closed=!0,null),flush:()=>null,readable:()=>!0,writable:()=>!0,__iter__:s=>s[0],__next__:s=>{const i=me(s[0],"readline",[],null);if(n?!i.a.length:!i)throw yr(null);return i},__enter__:s=>s[0],__exit__:s=>(s[0].closed=!0,!1),closed:Me("closed",s=>s.closed),name:Me("name",s=>s.name),mode:Me("mode",s=>s.mode)})}function Co(e){if(e.closed)throw u("ValueError","I/O operation on closed file.")}const Yc=si("TextIOWrapper","_io",!1),Hc=si("BufferedReader","_io",!0);function Zc(e,t,n){const r=/^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(t.replace(/(.)(?=.*\1)/g,""));if(!r)throw u("ValueError",`invalid mode: '${t}'`);const s=r[1],i=!!r[3];if(g.files.has(e)){if(s==="x")throw u("FileExistsError",`[Errno 17] File exists: ${tt(e)}`)}else if(s==="r"){const a=u("FileNotFoundError",`[Errno 2] No such file or directory: ${tt(e)}`);throw a.args=[2n,"No such file or directory"],a}(s==="w"||s==="x")&&g.files.set(e,""),s==="a"&&!g.files.has(e)&&g.files.set(e,"");const o=new oe(i?Hc:Yc);return o.buf=g.files.get(e),o.pos=s==="a"?o.buf.length:0,o.closed=!1,o.name=e,o.mode=s==="r"&&!r[2]&&!r[5]?"r":s,o.file=e,o}function Xc(){const e=new ne,t=(n,r)=>_e(n,r);return Object.assign(e,{stdin:An,stdout:Yn,stderr:Tr,__stdin__:An,__stdout__:Yn,__stderr__:Tr,argv:[""],maxsize:9223372036854775807n,maxunicode:1114111n,byteorder:"little",platform:"linux",version:"3.14.0 (main) [PyMini]",hexversion:0x30e00f0n,executable:"/usr/bin/python3",path:[""],prefix:"/usr",implementation:new Pe("implementation",Object.assign(new ne,{name:"cpython",version:new b([3n,14n,0n,"final",0n])})),version_info:new b([3n,14n,0n,"final",0n]),float_info:new Pe("float_info",Object.assign(new ne,{max:Number.MAX_VALUE,min:22250738585072014e-324,epsilon:Number.EPSILON,dig:15n,mant_dig:53n,max_exp:1024n,min_exp:-1021n,max_10_exp:308n,min_10_exp:-307n,radix:2n,rounds:1n})),int_info:new Pe("int_info",Object.assign(new ne,{bits_per_digit:30n,sizeof_digit:4n,default_max_str_digits:4300n,str_digits_check_threshold:640n})),modules:Kn(g.modules),builtin_module_names:new b(Object.keys(os).sort()),exit:t("exit",n=>ei(n)),setrecursionlimit:t("setrecursionlimit",n=>{const r=Re(n[0]);if(r===null)throw u("TypeError","'"+T(n[0])+"' object cannot be interpreted as an integer");if(r<1n)throw u("ValueError","recursion limit must be greater or equal than 1");return g.recLimit=r>1000000n?1e6:Number(r),null}),getrecursionlimit:t("getrecursionlimit",()=>BigInt(g.recLimit)),set_int_max_str_digits:t("set_int_max_str_digits",(n,r)=>{const s=ee(n.length?n[0]:r.maxdigits);if(s!==0&&s<640)throw u("ValueError","maxdigits must be >= 640 or 0 for unlimited");return g.maxDigits=s,null}),get_int_max_str_digits:t("get_int_max_str_digits",()=>BigInt(g.maxDigits)),getsizeof:t("getsizeof",n=>{const r=n[0];return typeof r=="bigint"?BigInt(28+4*Math.max(0,Math.ceil(Nt(r)/30)-1)):typeof r=="string"?BigInt(41+Se(r)):Array.isArray(r)?BigInt(56+8*r.length):64n}),exc_info:t("exc_info",()=>{const n=g.excStack[g.excStack.length-1];if(!n)return new b([null,null,null]);const r=rn(n);return new b([r.cls,r,null])}),exception:t("exception",()=>{const n=g.excStack[g.excStack.length-1];return n?rn(n):null}),intern:t("intern",n=>n[0]),getdefaultencoding:t("getdefaultencoding",()=>"utf-8"),is_finalizing:t("is_finalizing",()=>!1),flags:new Pe("flags",Object.assign(new ne,{optimize:0n,debug:0n,utf8_mode:1n}))}),e}const os=Object.create(null),Ue=Object.create(null),af=Object.create(null);function Be(e,t){os[e]=()=>{const n=new ne;return n.__name__=e,t(n),n}}function Yt(e,t){const n=g.modules[e];if(n)return n;let r;const s=e.lastIndexOf(".");if(s>0&&(Yt(e.slice(0,s),t),g.modules[e]))return g.modules[e];if(os[e])r=new Pe(e,os[e]()),g.modules[e]=r;else if(Ue[e]!==void 0)r=Jc(e);else{const i=u("ModuleNotFoundError",`No module named '${e}'`,t);throw i.modName=e,i}return s>0&&(Yt(e.slice(0,s),t).attrs[e.slice(s+1)]=r),r}function Fo(e,t){if(!(e===null||typeof e!="object"||t.has(e))){if(t.add(e),Array.isArray(e)){for(const n of e)Fo(n,t);return}typeof e.line=="number"&&(e.line=0);for(const n in e)n!=="v"&&n!=="scope"&&Fo(e[n],t)}}function Jc(e){let t=af[e];if(!t){const l=new mr(Yr(Ue[e])).parseProgram();Fo(l,new Set),t=Zi(l,!1),af[e]=t}const n=new ne;n.__name__=e;const r=new Pe(e,n);g.modules[e]=r;const s=g.globals,i=g.frame,o=g.line;g.globals=n;const a=Ct(n,null,!1,null);g.frame=a;try{it(t,a)}catch(l){throw delete g.modules[e],l}finally{g.globals=s,g.frame=i,g.line=o}return r}function qo(e){try{return Zi(new mr(Yr(String(e))).parseProgram(),!1)}catch(t){throw t instanceof de?t:t instanceof RangeError?u("SyntaxError","too many nested parentheses",0):u("SyntaxError","this program is too complicated to read",0)}}function lf(e,t){const n=String(e).replace(/\r\n?/g,`
`).split(`
`);return n.length&&n[n.length-1]===""&&n.pop(),{lines:n,lineIdx:0,col:0,out:[],outLen:0,errOut:[],steps:0,depth:0,line:0,usedPrompt:!1,maxSteps:t.maxSteps||12e6,maxMs:t.maxMs||2e3,t0:_t(),globals:new ne,modules:Object.create(null),maxDigits:4300,recLimit:1e3,excStack:[],frame:null,files:new Map}}function ff(e){const t=e.globals;t.__name__="__main__",t.__doc__=null,t.__builtins__=new Pe("builtins",Ve),e.modules.sys=new Pe("sys",Xc());const n=Ct(t,null,!1,null);return e.frame=n,n}function uf(e,t){if(e instanceof or)return{status:"tle",error:null};if(e instanceof ki)return{status:"ole",error:null};const n=Ft(e);if(!n)return{status:"re",error:{type:"InternalError",msg:String(e&&e.message||e),line:t.line}};const r=Zr(n);if(he(r,m.SystemExit)){const i=n.exc?n.exc.args.items:n.args||[],o=i.length?i[0]:null;return o===null||o===0n||o===!1?{status:"ok",error:null}:(pe(o)||t.errOut.push(re(o)+`
`),{status:"re",error:{type:"SystemExit",msg:re(o),line:n.line||t.line}})}let s;try{s=Ra(n)}catch{s=""}return{status:"re",error:{type:r.name,msg:s,line:n.line||t.line,value:he(r,m.ValueError)}}}function cf(e,t,n={}){const r=lf(t,n),s=g;g=r;let i={status:"ok",error:null};try{it(e,ff(r))}catch(o){i=uf(o,r)}finally{g=s}return{status:i.status,stdout:r.out.join(""),stderr:r.errOut.join(""),error:i.error,steps:r.steps,ms:_t()-r.t0,usedPrompt:r.usedPrompt,inputLeft:r.lines.length-r.lineIdx,deep:!!r.deep}}const as=new Map;function Qc(e,t,n){let r=as.get(e);if(!r)try{r=qo(e),as.size>5&&as.delete(as.keys().next().value),as.set(e,r)}catch(s){return{status:"ce",stdout:"",stderr:"",error:{type:s.pyType||"SyntaxError",msg:s.message,line:s.line||0},steps:0,ms:0}}return cf(r,t,n)}const P=(e,t)=>{if(typeof e=="number")return e;if(typeof e=="bigint"||typeof e=="boolean")return lt(e);if(ue(e)){const n=D(e.cls,"__float__");if(n!==void 0)return lt(v(n,e,[]));const r=D(e.cls,"__index__");if(r!==void 0)return lt(v(r,e,[]))}throw u("TypeError",`must be real number, not ${T(e)}`)},on=e=>{const t=Re(e);if(t===null)throw u("TypeError",`'${T(e)}' object cannot be interpreted as an integer`);return t};function _f(e){if(e<0n)throw u("ValueError","isqrt() argument must be nonnegative");if(e<2n)return e;if(e<4503599627370496n){let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return n}let t=1n<<BigInt(Math.ceil(Nt(e)/2));for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function ii(e,t){if(t-e<16n){let r=1n;for(let s=e;s<=t;s++)r*=s;return r}const n=e+t>>1n;return ii(e,n)*ii(n+1n,t)}function e_(e){const t=Nt(e);if(t<1e3)return Math.log(Number(e));const n=BigInt(t-60);return Math.log(Number(e>>n))+Number(n)*Math.LN2}function oi(e,t){if(pe(e)){const r=G(e);if(r<=0n)throw u("ValueError","expected a positive input");return e_(r)}const n=P(e);if(n<=0||Number.isNaN(n)){if(Number.isNaN(n))return NaN;throw u("ValueError",`expected a positive input, got ${Jt(n)}`)}return Math.log(n)}function t_(e){const t=[];let n=0,r=0;for(const o of e){let a=P(o);if(!Number.isFinite(a)){Number.isNaN(a)?n=NaN:r&&r!==a?n=NaN:r=a;continue}let l=0;for(let f of t){if(Math.abs(a)<Math.abs(f)){const d=a;a=f,f=d}const c=a+f,_=f-(c-a);_&&(t[l++]=_),a=c}t.length=l,t.push(a)}if(Number.isNaN(n))throw u("ValueError","-inf + inf in fsum");if(r)return r;let s=t.length,i=0;if(s>0){i=t[--s];let o=0;for(;s>0;){const a=i,l=t[--s];i=a+l;const f=i-a;if(o=l-f,o)break}if(s>0&&(o<0&&t[s-1]<0||o>0&&t[s-1]>0)){const a=o*2,l=i+a,f=l-i;a===f&&(i=l)}}return i}function Do(e){if(Number.isInteger(e)){if(e<=0)throw u("ValueError","expected a noninteger or positive integer, got "+Jt(e));if(e<=23){let o=1;for(let a=2;a<e;a++)o*=a;return o}}if(e<.5)return Math.PI/(Math.sin(Math.PI*e)*Do(1-e));const t=7,n=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];e-=1;let r=n[0];const s=e+t+.5;for(let o=1;o<t+2;o++)r+=n[o]/(e+o);const i=Math.sqrt(2*Math.PI)*Math.pow(s,e+.5)*Math.exp(-s)*r;if(!Number.isFinite(i))throw u("OverflowError","math range error");return i}function df(e){if(Number.isNaN(e))return e;const t=Math.abs(e);if(t<2.5){let r=t,s=t,i=0;const o=t*t;for(;Math.abs(s)>1e-17*Math.abs(r);)i++,s*=-o/i,r+=s/(2*i+1);const a=2/Math.sqrt(Math.PI)*r;return e<0?-a:a}const n=1-Lo(t);return e<0?-n:n}function Lo(e){let t=0;for(let n=60;n>=1;n--)t=n/2/(e+t);return Math.exp(-e*e)/Math.sqrt(Math.PI)/(e+t)}const n_=e=>Number.isNaN(e)?e:e>=2.5?Lo(e):e<=-2.5?2-Lo(-e):1-df(e);Be("math",e=>{const t=(o,a)=>{e[o]=_e(o,a)},n=()=>u("ValueError","math domain error"),r=()=>u("OverflowError","math range error"),s=(o,a)=>{if(Number.isNaN(o)&&!Number.isNaN(a))throw n();if(!Number.isFinite(o)&&Number.isFinite(a))throw r();return o},i=(o,a)=>t(o,l=>{w(o,l,1,1);const f=P(l[0]);return s(a(f),f)});Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN}),t("sqrt",o=>{w("sqrt",o,1,1);const a=P(o[0]);if(a<0)throw u("ValueError",`expected a nonnegative input, got ${Jt(a)}`);return Math.sqrt(a)}),t("isqrt",o=>(w("isqrt",o,1,1),_f(on(o[0]))));for(const[o,a,l]of[["floor",Math.floor,"__floor__"],["ceil",Math.ceil,"__ceil__"],["trunc",Math.trunc,"__trunc__"]])t(o,f=>{w(o,f,1,1);const c=f[0];if(pe(c))return G(c);if(ue(c)){const d=D(c.cls,l);if(d!==void 0)return v(d,c,[])}const _=P(c);if(Number.isNaN(_))throw u("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(_))throw u("OverflowError","cannot convert float infinity to integer");return BigInt(a(_))});t("fabs",o=>(w("fabs",o,1,1),Math.abs(P(o[0])))),t("gcd",o=>{let a=0n;for(const l of o){let f=Pt(on(l)),c=a;for(;c;)[f,c]=[c,f%c];a=f}return a}),t("lcm",o=>{let a=1n;for(const l of o){const f=Pt(on(l));if(a===0n||f===0n){a=0n;continue}let c=a,_=f;for(;_;)[c,_]=[_,c%_];a=a/c*f}return a}),t("pow",o=>{w("pow",o,2,2);const a=P(o[0]),l=P(o[1]);if(a===0&&l<0&&Number.isFinite(l)||a<0&&Number.isFinite(a)&&!Number.isInteger(l)&&Number.isFinite(l))throw n();if(a===1||l===0)return 1;const f=Math.pow(a,l);if(!Number.isFinite(f)&&Number.isFinite(a)&&Number.isFinite(l))throw r();return f}),i("exp",Math.exp),i("exp2",o=>Math.pow(2,o)),i("expm1",Math.expm1),t("log",o=>{w("log",o,1,2);const a=oi(o[0],"log");if(o.length<2)return a;const l=oi(o[1],"log");if(l===0)throw u("ZeroDivisionError","float division by zero");return a/l}),t("log2",o=>{if(w("log2",o,1,1),pe(o[0])&&G(o[0])>0n){const a=G(o[0]);if((a&a-1n)===0n)return Nt(a)-1}return oi(o[0],"log2")/Math.LN2}),t("log10",o=>(w("log10",o,1,1),typeof o[0]=="number"&&o[0]>0?Math.log10(o[0]):pe(o[0])&&G(o[0])>0n&&Nt(G(o[0]))<1e3?Math.log10(Number(G(o[0]))):oi(o[0],"log10")/Math.LN10)),t("log1p",o=>{w("log1p",o,1,1);const a=P(o[0]);if(a<=-1)throw n();return Math.log1p(a)});for(const o of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","cbrt"])i(o,Math[o]);t("atan2",o=>(w("atan2",o,2,2),Math.atan2(P(o[0]),P(o[1])))),t("hypot",o=>Math.hypot(...o.map(a=>P(a)))),t("dist",o=>{w("dist",o,2,2);const a=Z(o[0]),l=Z(o[1]);if(a.length!==l.length)throw u("ValueError","both points must have the same number of dimensions");return Math.hypot(...a.map((f,c)=>P(f)-P(l[c])))}),t("degrees",o=>P(o[0])*(180/Math.PI)),t("radians",o=>P(o[0])*(Math.PI/180)),t("factorial",o=>{if(w("factorial",o,1,1),typeof o[0]=="number")throw u("TypeError","'float' object cannot be interpreted as an integer");const a=on(o[0]);if(a<0n)throw u("ValueError","factorial() not defined for negative values");if(a>300000n)throw u("MemoryError","that factorial is too gigantic");return a<2n?1n:ii(2n,a)}),t("comb",o=>{w("comb",o,2,2);const a=on(o[0]);let l=on(o[1]);if(a<0n)throw u("ValueError","n must be a non-negative integer");if(l<0n)throw u("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>a-l&&(l=a-l),l>200000n)throw u("MemoryError","that number is too gigantic");let f=1n;for(let c=0n;c<l;c++)f=f*(a-c)/(c+1n);return f}),t("perm",o=>{w("perm",o,1,2);const a=on(o[0]),l=o.length>1&&o[1]!==null?on(o[1]):a;if(a<0n)throw u("ValueError","n must be a non-negative integer");if(l<0n)throw u("ValueError","k must be a non-negative integer");if(l>a)return 0n;if(l>300000n)throw u("MemoryError","that number is too gigantic");return l===0n?1n:ii(a-l+1n,a)}),t("prod",(o,a)=>{const[l,f]=K("prod",o,a||j,["iterable","start"],1);let c=f===void 0?1n:f;const _=Q(l);for(let d=_();d!==N;d=_())we(),c=Ge("*",c,d);return c}),t("fsum",o=>(w("fsum",o,1,1),t_(Z(o[0])))),t("sumprod",o=>{w("sumprod",o,2,2);const a=Z(o[0]),l=Z(o[1]);if(a.length!==l.length)throw u("ValueError","Inputs are not the same length");let f=0n;for(let c=0;c<a.length;c++)f=Ge("+",f,Ge("*",a[c],l[c]));return f}),t("isclose",(o,a)=>{const[l,f,c,_]=K("isclose",o,a||j,["a","b","rel_tol","abs_tol"],2),d=P(l),h=P(f),x=c===void 0?1e-9:P(c),y=_===void 0?0:P(_);if(x<0||y<0)throw u("ValueError","tolerances must be non-negative");if(d===h)return!0;if(!Number.isFinite(d)||!Number.isFinite(h))return!1;const E=Math.abs(h-d);return E<=Math.abs(x*h)||E<=Math.abs(x*d)||E<=y}),t("isfinite",o=>Number.isFinite(P(o[0]))),t("isinf",o=>{const a=P(o[0]);return a===1/0||a===-1/0}),t("isnan",o=>Number.isNaN(P(o[0]))),t("copysign",o=>{const a=Math.abs(P(o[0])),l=P(o[1]);return l<0||Object.is(l,-0)||Number.isNaN(l)&&!1?-a:a}),t("fmod",o=>{const a=P(o[0]),l=P(o[1]);if(l===0||!Number.isFinite(a)){if(Number.isNaN(a)||Number.isNaN(l))return NaN;throw n()}return a%l}),t("remainder",o=>{const a=P(o[0]),l=P(o[1]);if(Number.isNaN(a)||Number.isNaN(l))return NaN;if(!Number.isFinite(a)||l===0)throw n();if(!Number.isFinite(l))return a;const f=a/l,c=nf(f);let _=a-c*l;return Math.abs(_)*2===Math.abs(l)&&(_=a-2*Math.round(f/2)*l),_===0?a<0?-0:0:_}),t("modf",o=>{const a=P(o[0]);if(!Number.isFinite(a))return new b([Number.isNaN(a)?a:a>0?0:-0,a]);const l=Math.trunc(a);return new b([a-l===0&&a<0?-0:a-l,l])}),t("frexp",o=>{const a=P(o[0]);if(a===0||!Number.isFinite(a))return new b([a,0n]);let l=Math.max(-1073,Math.floor(Math.log2(Math.abs(a)))+1),f=a*Math.pow(2,-l);for(;Math.abs(f)<.5;)f*=2,l--;for(;Math.abs(f)>=1;)f/=2,l++;return new b([f,BigInt(l)])}),t("ldexp",o=>{const a=P(o[0]),l=Number(on(o[1]));if(a===0||!Number.isFinite(a))return a;let f=a,c=l;for(;c>1e3;)f*=Math.pow(2,1e3),c-=1e3;for(;c<-1e3;)f*=Math.pow(2,-1e3),c+=1e3;if(f*=Math.pow(2,c),!Number.isFinite(f))throw r();return f}),t("nextafter",o=>{const a=P(o[0]),l=P(o[1]);if(Number.isNaN(a)||Number.isNaN(l))return NaN;if(a===l)return l;if(a===0)return l>0?5e-324:-5e-324;nt.setFloat64(0,a);let f=nt.getBigUint64(0);return f+=l>a==a>0?1n:-1n,nt.setBigUint64(0,f),nt.getFloat64(0)}),t("ulp",o=>{const a=Math.abs(P(o[0]));return Number.isFinite(a)?a===Number.MAX_VALUE?Math.pow(2,971):(nt.setFloat64(0,a),nt.setBigUint64(0,nt.getBigUint64(0)+1n),nt.getFloat64(0)-a):a}),t("fma",o=>P(o[0])*P(o[1])+P(o[2])),t("gamma",o=>Do(P(o[0]))),t("lgamma",o=>{const a=P(o[0]);if(a<=0&&Number.isInteger(a))throw n();return Math.log(Math.abs(Do(a)))}),t("erf",o=>df(P(o[0]))),t("erfc",o=>n_(P(o[0])))}),Be("cmath",e=>{const t=s=>s instanceof R?s:new R(P(s),0),n=(s,i)=>{e[s]=_e(s,i)};Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,infj:new R(0,1/0),nanj:new R(0,NaN)});const r=s=>{if(s.re===0&&s.im===0)return new R(0,s.im);const i=Math.hypot(s.re,s.im),o=Math.sqrt((i+Math.abs(s.re))/2);return s.re>=0?new R(o,s.im/(2*o)):new R(Math.abs(s.im)/(2*o),s.im>=0?o:-o)};n("sqrt",s=>r(t(s[0]))),n("phase",s=>{const i=t(s[0]);return Math.atan2(i.im,i.re)}),n("polar",s=>{const i=t(s[0]);return new b([Math.hypot(i.re,i.im),Math.atan2(i.im,i.re)])}),n("rect",s=>{const i=P(s[0]),o=P(s[1]);return new R(i*Math.cos(o),i*Math.sin(o))}),n("exp",s=>{const i=t(s[0]),o=Math.exp(i.re);return new R(o*Math.cos(i.im),o*Math.sin(i.im))}),n("log",s=>{const i=t(s[0]);let o=new R(Math.log(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re));if(s.length>1){const a=t(s[1]);o=Di(o,new R(Math.log(Math.hypot(a.re,a.im)),Math.atan2(a.im,a.re)))}return o}),n("log10",s=>{const i=t(s[0]);return new R(Math.log10(Math.hypot(i.re,i.im)),Math.atan2(i.im,i.re)/Math.LN10)}),n("sin",s=>{const i=t(s[0]);return new R(Math.sin(i.re)*Math.cosh(i.im),Math.cos(i.re)*Math.sinh(i.im))}),n("cos",s=>{const i=t(s[0]);return new R(Math.cos(i.re)*Math.cosh(i.im),-Math.sin(i.re)*Math.sinh(i.im))}),n("isclose",(s,i)=>{const o=t(s[0]),a=t(s[1]),l=i&&i.rel_tol!==void 0?P(i.rel_tol):1e-9,f=i&&i.abs_tol!==void 0?P(i.abs_tol):0,c=Math.hypot(o.re-a.re,o.im-a.im);return c<=l*Math.hypot(o.re,o.im)||c<=l*Math.hypot(a.re,a.im)||c<=f}),n("isfinite",s=>{const i=t(s[0]);return Number.isFinite(i.re)&&Number.isFinite(i.im)}),n("isnan",s=>{const i=t(s[0]);return Number.isNaN(i.re)||Number.isNaN(i.im)}),n("isinf",s=>{const i=t(s[0]);return Math.abs(i.re)===1/0||Math.abs(i.im)===1/0})}),Be("time",e=>{const t=(s,i)=>{e[s]=_e(s,i)},n=Date.now()/1e3-_t()/1e3;t("time",()=>n+_t()/1e3),t("time_ns",()=>BigInt(Math.round((n+_t()/1e3)*1e9))),t("perf_counter",()=>_t()/1e3),t("perf_counter_ns",()=>BigInt(Math.round(_t()*1e6))),t("monotonic",()=>_t()/1e3),t("monotonic_ns",()=>BigInt(Math.round(_t()*1e6))),t("process_time",()=>(_t()-g.t0)/1e3),t("process_time_ns",()=>BigInt(Math.round((_t()-g.t0)*1e6))),t("sleep",s=>{if(P(s[0])<0)throw u("ValueError","sleep length must be non-negative");return null});const r=s=>new b([BigInt(s.getFullYear()),BigInt(s.getMonth()+1),BigInt(s.getDate()),BigInt(s.getHours()),BigInt(s.getMinutes()),BigInt(s.getSeconds()),BigInt((s.getDay()+6)%7),BigInt(Math.floor((s-new Date(s.getFullYear(),0,1))/864e5)+1),-1n]);t("localtime",s=>r(s.length&&s[0]!==null?new Date(P(s[0])*1e3):new Date)),t("gmtime",s=>{const i=s.length&&s[0]!==null?new Date(P(s[0])*1e3):new Date;return r(new Date(i.getTime()+i.getTimezoneOffset()*6e4))}),t("ctime",s=>new Date(s.length&&s[0]!==null?P(s[0])*1e3:Date.now()).toString().slice(0,24)),t("strftime",s=>{const i=ke(s[0],"strftime() argument 1"),o=s.length>1?Z(s[1]).map(_=>Number(_)):null,a=o?new Date(o[0],o[1]-1,o[2],o[3],o[4],o[5]):new Date,l=(_,d=2)=>String(_).padStart(d,"0"),f=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],c=["January","February","March","April","May","June","July","August","September","October","November","December"];return i.replace(/%([a-zA-Z%])/g,(_,d)=>({Y:a.getFullYear(),m:l(a.getMonth()+1),d:l(a.getDate()),H:l(a.getHours()),M:l(a.getMinutes()),S:l(a.getSeconds()),y:l(a.getFullYear()%100),A:f[a.getDay()],a:f[a.getDay()].slice(0,3),B:c[a.getMonth()],b:c[a.getMonth()].slice(0,3),j:l(Math.floor((a-new Date(a.getFullYear(),0,1))/864e5)+1,3),p:a.getHours()<12?"AM":"PM",I:l((a.getHours()+11)%12+1),"%":"%"})[d]??_)})});const A=(e,t,n)=>{e[t]=_e(t,n)},Hn=(e,t)=>typeof e=="bigint"&&typeof t=="bigint"||typeof e=="number"&&typeof t=="number"?e<t:_r("<",e,t),ls=e=>e??null,At=(e,t,n)=>{const r={};if(t)for(const s in t){if(!n.includes(s))throw u("TypeError",`${e}() got an unexpected keyword argument '${s}'`);r[s]=t[s]}return r},fs=(e,t)=>{if(!Array.isArray(e))throw u("TypeError",`${t}() argument 1 must be list, not ${T(e)}`);return e};function r_(e){let t=1n<<BigInt(Math.ceil(Nt(e)/3)+1);for(;;){const n=(2n*t+e/(t*t))/3n;if(n>=t)return t;t=n}}let vo=null,pf=null;function s_(e){const t=(1n<<64n)-1n;if(!vo){const l=[];for(let f=2;l.length<80;f++)l.every(c=>f%c)&&l.push(f);vo=l.map(f=>r_(BigInt(f)<<192n)&t),pf=l.slice(0,8).map(f=>_f(BigInt(f)<<128n)&t)}const n=(l,f)=>(l>>BigInt(f)|l<<BigInt(64-f))&t,r=e.slice(),s=BigInt(e.length)*8n;for(r.push(128);r.length%128!==112;)r.push(0);for(let l=15;l>=0;l--)r.push(Number(s>>BigInt(l*8)&0xffn));const i=pf.slice(),o=new Array(80);for(let l=0;l<r.length;l+=128){for(let k=0;k<16;k++){let M=0n;for(let F=0;F<8;F++)M=M<<8n|BigInt(r[l+k*8+F]);o[k]=M}for(let k=16;k<80;k++){const M=n(o[k-15],1)^n(o[k-15],8)^o[k-15]>>7n,F=n(o[k-2],19)^n(o[k-2],61)^o[k-2]>>6n;o[k]=o[k-16]+M+o[k-7]+F&t}let[f,c,_,d,h,x,y,E]=i;for(let k=0;k<80;k++){const M=E+(n(h,14)^n(h,18)^n(h,41))+(h&x^~h&t&y)+vo[k]+o[k]&t,F=(n(f,28)^n(f,34)^n(f,39))+(f&c^f&_^c&_)&t;E=y,y=x,x=h,h=d+M&t,d=_,_=c,c=f,f=M+F&t}[f,c,_,d,h,x,y,E].forEach((k,M)=>{i[M]=i[M]+k&t})}const a=[];for(const l of i)for(let f=7;f>=0;f--)a.push(Number(l>>BigInt(f*8)&0xffn));return a}function i_(e,t){e[0]=19650218;for(let s=1;s<624;s++)e[s]=Math.imul(1812433253,e[s-1]^e[s-1]>>>30)+s>>>0;let n=1,r=0;for(let s=Math.max(624,t.length);s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1664525))+t[r]+r>>>0,n++,r++,n>=624&&(e[0]=e[623],n=1),r>=t.length&&(r=0);for(let s=623;s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(e[0]=e[623],n=1);e[0]=2147483648}function ai(e){const t=e.mt;if(e.i>=624){let r=0,s;for(;r<227;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r+397]^s>>>1^(s&1?2567483615:0);for(;r<623;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r-227]^s>>>1^(s&1?2567483615:0);s=t[623]&2147483648|t[0]&2147483647,t[623]=t[396]^s>>>1^(s&1?2567483615:0),e.i=0}let n=t[e.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}const Ot=e=>((ai(e)>>>5)*67108864+(ai(e)>>>6))/9007199254740992;function li(e,t){if(t<0)throw u("ValueError","number of bits must be non-negative");if(t===0)return 0n;if(t<=32)return BigInt(ai(e)>>>32-t);let n=0n,r=0n;for(let s=t;s>0;s-=32,r+=32n){let i=ai(e);s<32&&(i>>>=32-s),n|=BigInt(i)<<r}return n}function an(e,t){const n=Nt(t);let r=li(e,n);for(;r>=t;)r=li(e,n);return r}function Ro(e,t){let n;if(t==null)n=BigInt(Math.floor(Math.random()*4503599627370496))*4096n+BigInt(Date.now()%4096);else if(pe(t))n=Pt(G(t));else if(typeof t=="number"||t instanceof R)n=BigInt.asUintN(64,Dn(t));else if(typeof t=="string"||t instanceof C){const s=typeof t=="string"?Xs(t,"utf-8","surrogatepass"):t.a.slice();n=0n;for(const i of s.concat(s_(s)))n=n<<8n|BigInt(i)}else throw u("TypeError",`The only supported seed types are:
None, int, float, str, bytes, and bytearray.`);const r=[];do r.push(Number(n&0xffffffffn)),n>>=32n;while(n>0n);i_(e.mt,r),e.i=624,e.gauss=null}const mf=()=>({mt:new Uint32Array(624),i:625,gauss:null});function hf(e,t){const[n,r,s]=t,i=(_,d)=>{const h=Re(_);if(h===null)throw u("TypeError",`'${T(_)}' object cannot be interpreted as an integer`);return h},o=i(n);if(r==null){if(s!==void 0&&s!==1n)throw u("TypeError","Missing a non-None stop argument");if(o>0n)return an(e,o);throw u("ValueError","empty range for randrange()")}const a=i(r),l=a-o,f=s===void 0?1n:i(s);if(f===1n){if(l>0n)return o+an(e,l);throw u("ValueError",`empty range in randrange(${J(n)}, ${J(r)})`)}let c;if(f>0n)c=xs(l+f-1n,f);else if(f<0n)c=xs(l+f+1n,f);else throw u("ValueError","zero step for randrange()");if(c<=0n)throw u("ValueError",`empty range in randrange(${J(n)}, ${J(r)}, ${J(s)})`);return o+f*an(e,c)}function gf(e,t,n,r){for(;n<r;){const s=n+r>>1;Hn(t,e[s])?r=s:n=s+1}return n}const us=Qe("Random","random",{__init__:e=>(e[0].st=mf(),Ro(e[0].st,e.length>1?e[1]:null),null),seed:(e,t)=>{const[n]=K("seed",e.slice(1),t||j,["a","version"]);return Ro(e[0].st,n===void 0?null:n),null},random:e=>Ot(e[0].st),getrandbits:e=>(w("getrandbits",e,2,2),li(e[0].st,ee(e[1]))),randbytes:e=>{const t=ee(e[1]);let n=li(e[0].st,t*8);const r=[];for(let s=0;s<t;s++)r.push(Number(n&255n)),n>>=8n;return new C(r,!1)},randrange:(e,t)=>hf(e[0].st,K("randrange",e.slice(1),t||j,["start","stop","step"],1)),randint:e=>{w("randint",e,3,3);const t=Re(e[2]);if(t===null)throw u("TypeError",`'${T(e[2])}' object cannot be interpreted as an integer`);return hf(e[0].st,[e[1],t+1n])},choice:e=>{w("choice",e,2,2);const t=e[1];if((t instanceof X||t instanceof $)&&!t.m.size)throw u("IndexError","Cannot choose from an empty sequence");const n=ht(t);if(n===0n)throw u("IndexError","Cannot choose from an empty sequence");return ge(t,an(e[0].st,n))},shuffle:e=>{w("shuffle",e,2,2);const t=e[1],n=e[0].st;if(Array.isArray(t)&&!t.cls){for(let r=t.length-1;r>0;r--){const s=Number(an(n,BigInt(r+1))),i=t[r];t[r]=t[s],t[s]=i}return null}for(let r=Number(ht(t))-1;r>0;r--){const s=an(n,BigInt(r+1)),i=BigInt(r),o=ge(t,i);mt(t,i,ge(t,s)),mt(t,s,o)}return null},sample:(e,t)=>{const n=e[0].st,[r,s]=K("sample",e.slice(1),j,["population","k"],2),{counts:i}=At("sample",t,["counts"]);if(r instanceof X||r instanceof $||!(Array.isArray(r)||r instanceof b||typeof r=="string"||r instanceof Ee||r instanceof C||ue(r)))throw u("TypeError","Population must be a sequence.  For dicts or sets, use sorted(d).");const o=Number(ht(r)),a=ee(s);if(i!=null){const c=[];let _=0n;for(const x of Z(i))_=Ge("+",_,x),c.push(_);if(c.length!==o)throw u("ValueError","The number of counts does not match the population");const d=c.length?c.pop():0n;if(!pe(d))throw u("TypeError","Counts must be integers");if(d<0n)throw u("ValueError","Counts must be non-negative");return me(e[0],"sample",[new Ee(0n,G(d),1n),BigInt(a)],null).map(x=>ge(r,BigInt(gf(c,x,0,c.length))))}if(!(a>=0&&a<=o))throw u("ValueError","Sample larger than population or is negative");const l=new Array(a);let f=21;if(a>5&&(f+=4**Math.ceil(Math.log(a*3)/Math.log(4))),o<=f){const c=Z(r);for(let _=0;_<a;_++){const d=Number(an(n,BigInt(o-_)));l[_]=c[d],c[d]=c[o-_-1]}}else{const c=new Set;for(let _=0;_<a;_++){let d=Number(an(n,BigInt(o)));for(;c.has(d);)d=Number(an(n,BigInt(o)));c.add(d),l[_]=ge(r,BigInt(d))}}return l},choices:(e,t)=>{const n=e[0].st,[r,s]=K("choices",e.slice(1),j,["population","weights"],1),i=At("choices",t,["weights","cum_weights","k"]),o=s!==void 0?s:i.weights,a=i.k===void 0?1:ee(i.k);let l=i.cum_weights===void 0?null:i.cum_weights;const f=Number(ht(r));if(l===null){if(o==null){const h=[];for(let x=0;x<a;x++)h.push(ge(r,BigInt(Math.floor(Ot(n)*f))));return h}l=[];let d=null;for(const h of Z(o))d=d===null?h:Ge("+",d,h),l.push(d)}else if(o!=null)throw u("TypeError","Cannot specify both weights and cumulative weights");if(l=Z(l),l.length!==f)throw u("ValueError","The number of weights does not match the population");const c=P(l[l.length-1])+0;if(c<=0)throw u("ValueError","Total of weights must be greater than zero");if(!Number.isFinite(c))throw u("ValueError","Total of weights must be finite");const _=[];for(let d=0;d<a;d++)_.push(ge(r,BigInt(gf(l,Ot(n)*c,0,f-1))));return _},uniform:e=>{const t=P(e[1]),n=P(e[2]);return t+(n-t)*Ot(e[0].st)},triangular:(e,t)=>{const[n,r,s]=K("triangular",e.slice(1),t||j,["low","high","mode"]);let i=n===void 0?0:P(n),o=r===void 0?1:P(r),a=Ot(e[0].st),l;if(o===i)return i;if(l=s==null?.5:(P(s)-i)/(o-i),a>l){a=1-a,l=1-l;const f=i;i=o,o=f}return i+(o-i)*Math.sqrt(a*l)},gauss:(e,t)=>{const[n,r]=K("gauss",e.slice(1),t||j,["mu","sigma"]),s=e[0].st;let i=s.gauss;if(s.gauss=null,i===null){const o=Ot(s)*2*Math.PI,a=Math.sqrt(-2*Math.log(1-Ot(s)));i=Math.cos(o)*a,s.gauss=Math.sin(o)*a}return(n===void 0?0:P(n))+i*(r===void 0?1:P(r))},normalvariate:(e,t)=>{const[n,r]=K("normalvariate",e.slice(1),t||j,["mu","sigma"]),s=e[0].st,i=4*Math.exp(-.5)/Math.sqrt(2);let o;for(;;){const a=Ot(s),l=1-Ot(s);if(o=i*(a-.5)/l,o*o/4<=-Math.log(l))break}return(n===void 0?0:P(n))+o*(r===void 0?1:P(r))},lognormvariate:e=>Math.exp(me(e[0],"normalvariate",[e[1],e[2]],null)),expovariate:e=>-Math.log(1-Ot(e[0].st))/(e.length>1?P(e[1]):1),paretovariate:e=>1/Math.pow(1-Ot(e[0].st),1/P(e[1])),weibullvariate:e=>P(e[1])*Math.pow(-Math.log(1-Ot(e[0].st)),1/P(e[2])),getstate:e=>new b([3n,new b([...e[0].st.mt].map(BigInt).concat([BigInt(e[0].st.i)])),e[0].st.gauss]),setstate:e=>{const t=Z(e[1]),n=Z(t[1]),r=e[0].st;for(let s=0;s<624;s++)r.mt[s]=Number(G(n[s]));return r.i=Number(G(n[624])),r.gauss=t[2],null}});Be("random",e=>{const t=new oe(us);t.st=mf(),Ro(t.st,null),e.Random=us;for(const n of Object.keys(us.d))n.startsWith("_")||(e[n]=new Xe(t,us.d[n]));e.SystemRandom=us});function yf(e,t,n,r){const s=e[n];for(;n>t;){const i=n-1>>1,o=e[i];if(r(s,o)){e[n]=o,n=i;continue}break}e[n]=s}function fi(e,t,n){const r=e.length,s=t,i=e[t];let o=2*t+1;for(;o<r;){const a=o+1;a<r&&!n(e[o],e[a])&&(o=a),e[t]=e[o],t=o,o=2*t+1}e[t]=i,yf(e,s,t,n)}const o_=(e,t)=>Hn(t,e);Be("heapq",e=>{for(const[n,r]of[["",Hn],["_max",o_]])A(e,"heappush"+n,s=>{w("heappush"+n,s,2,2);const i=fs(s[0],"heappush"+n);return i.push(s[1]),yf(i,0,i.length-1,r),null}),A(e,"heappop"+n,s=>{w("heappop"+n,s,1,1);const i=fs(s[0],"heappop"+n);if(!i.length)throw u("IndexError","index out of range");const o=i.pop();if(!i.length)return o;const a=i[0];return i[0]=o,fi(i,0,r),a}),A(e,"heapreplace"+n,s=>{w("heapreplace"+n,s,2,2);const i=fs(s[0],"heapreplace"+n);if(!i.length)throw u("IndexError","index out of range");const o=i[0];return i[0]=s[1],fi(i,0,r),o}),A(e,"heappushpop"+n,s=>{w("heappushpop"+n,s,2,2);const i=fs(s[0],"heappushpop"+n);if(i.length&&r(i[0],s[1])){const o=i[0];return i[0]=s[1],fi(i,0,r),o}return s[1]}),A(e,"heapify"+n,s=>{w("heapify"+n,s,1,1);const i=fs(s[0],"heapify"+n);for(let o=(i.length>>1)-1;o>=0;o--)we(),fi(i,o,r);return null});for(const n of["heappop_max","heapreplace_max","heapify_max","heappush_max","heappushpop_max"])e["_"+n]=e[n];const t=(n,r)=>(s,i)=>{w(n,s,2,2);const{key:o}=At(n,i,["key"]),a=ee(s[0]),l=Z(s[1]);return a<=0?[]:(Js(l,ls(o),r),l.slice(0,a))};A(e,"nsmallest",t("nsmallest",!1)),A(e,"nlargest",t("nlargest",!0)),A(e,"merge",(n,r)=>{const s=At("merge",r,["key","reverse"]),i=ls(s.key),o=s.reverse!==void 0&&V(s.reverse),a=n.map(Q),l=a.map(()=>N),f=[];let c=!1;const _=d=>{l[d]=a[d](),l[d]!==N&&(f[d]=i===null?l[d]:z(i,[l[d]],null))};return new xe(()=>{if(!c){c=!0;for(let x=0;x<a.length;x++)_(x)}let d=-1;for(let x=0;x<a.length;x++)l[x]!==N&&(d<0||(o?Hn(f[d],f[x]):Hn(f[x],f[d])))&&(d=x);if(d<0)return N;const h=l[d];return _(d),h},"generator")})}),Be("bisect",e=>{const t=(r,s,i)=>{const[o,a,l,f]=K(r,s,j,["a","x","lo","hi"],2),c=At(r,i,["lo","hi","key"]),_=ee(l!==void 0?l:c.lo!==void 0?c.lo:0n),d=f!==void 0?f:c.hi;if(_<0)throw u("ValueError","lo must be non-negative");return[o,a,_,d==null?Number(ht(o)):ee(d),ls(c.key)]},n=(r,s,i,o,a,l)=>{const f=Array.isArray(r)&&!r.cls;for(;i<o;){const c=Math.floor((i+o)/2);let _=f?r[c]:ge(r,BigInt(c));a!==null&&(_=z(a,[_],null)),(l?Hn(s,_):Hn(_,s))?l?o=c:i=c+1:l?i=c+1:o=c}return i};for(const[r,s]of[["bisect_left",!1],["bisect_right",!0],["bisect",!0]])A(e,r,(i,o)=>{const[a,l,f,c,_]=t(r,i,o);return BigInt(n(a,l,f,c,_,s))});for(const[r,s]of[["insort_left",!1],["insort_right",!0],["insort",!0]])A(e,r,(i,o)=>{const[a,l,f,c,_]=t(r,i,o),d=n(a,_===null?l:z(_,[l],null),f,c,_,s);return Array.isArray(a)&&!a.cls?a.splice(d,0,l):me(a,"insert",[BigInt(d),l],null),null})}),Be("itertools",e=>{const t=(s,i,o)=>{const a=new xe(i,"itertools."+s);return o&&(a.rep=o),a};A(e,"count",(s,i)=>{const[o,a]=K("count",s,i||j,["start","step"]);let l=o===void 0?0n:o;const f=a===void 0?1n:a;if(!Je(l)&&!(l instanceof R)&&!ue(l))throw u("TypeError","a number is required");const c=t("count",()=>{const _=l;return l=typeof l=="bigint"&&typeof f=="bigint"?l+f:Ge("+",l,f),_});return c.rep=()=>`count(${J(l)}${a===void 0||f===1n?"":", "+J(f)})`,c}),A(e,"cycle",s=>{w("cycle",s,1,1);const i=Q(s[0]),o=[];let a=-1;return t("cycle",()=>{if(a<0){const f=i();if(f!==N)return o.push(f),f;if(!o.length)return N;a=0}if(!o.length)return N;const l=o[a];return a=(a+1)%o.length,l})}),A(e,"repeat",(s,i)=>{const[o,a]=K("repeat",s,i||j,["object","times"],1);let l=a===void 0?-1:Math.max(0,ee(a));const f=t("repeat",()=>l===0?N:(l>0&&l--,o));return f.rep=()=>`repeat(${J(o)}${a===void 0?"":", "+l})`,f}),A(e,"accumulate",(s,i)=>{const[o,a]=K("accumulate",s,j,["iterable","func"],1),l=At("accumulate",i,["initial","func"]),f=ls(a!==void 0?a:l.func),c=Q(o);let _=l.initial===void 0?null:l.initial,d=!0;return t("accumulate",()=>{if(d)return d=!1,_===null&&(_=c()),_;if(_===N)return N;const h=c();return h===N?N:(_=f===null?Ge("+",_,h):z(f,[_,h],null),_)})}),A(e,"batched",(s,i)=>{const[o,a]=K("batched",s,j,["iterable","n"],2),{strict:l}=At("batched",i,["strict"]),f=ee(a),c=Q(o);if(f<1)throw u("ValueError","n must be at least one");return t("batched",()=>{const _=[];for(;_.length<f;){const d=c();if(d===N)break;_.push(d)}if(!_.length)return N;if(l!==void 0&&V(l)&&_.length!==f)throw u("ValueError","batched(): incomplete batch");return new b(_)})});const n=s=>{const i=Q(s);let o=null;return t("chain",()=>{for(;;){if(o===null){const l=i();if(l===N)return N;o=Q(l)}const a=o();if(a!==N)return a;o=null}})};A(e,"chain",s=>n(s)),e.chain.d=new ne,e.chain.d.from_iterable=_e("from_iterable",s=>(w("from_iterable",s,1,1),n(s[0]))),A(e,"compress",s=>{w("compress",s,2,2);const i=Q(s[0]),o=Q(s[1]);return t("compress",()=>{for(;;){const a=i(),l=o();if(a===N||l===N)return N;if(V(l))return a}})}),A(e,"dropwhile",s=>{w("dropwhile",s,2,2);const i=Q(s[1]);let o=!0;return t("dropwhile",()=>{for(;;){const a=i();if(a===N)return N;if(!(o&&V(z(s[0],[a],null))))return o=!1,a}})}),A(e,"takewhile",s=>{w("takewhile",s,2,2);const i=Q(s[1]);let o=!1;return t("takewhile",()=>{if(o)return N;const a=i();return a===N?N:V(z(s[0],[a],null))?a:(o=!0,N)})}),A(e,"filterfalse",s=>{w("filterfalse",s,2,2);const i=Q(s[1]);return t("filterfalse",()=>{for(;;){const o=i();if(o===N)return N;if(!V(s[0]===null?o:z(s[0],[o],null)))return o}})}),A(e,"groupby",(s,i)=>{const[o,a]=K("groupby",s,i||j,["iterable","key"],1),l=ls(a),f=Q(o),c={};let _=c,d=c,h=c,x=0,y=!1;const E=F=>l===null?F:z(l,[F],null),k=()=>{const F=f();return F===N?(y=!0,!1):(h=F,d=E(F),!0)},M=(F,W)=>F!==c&&W!==c&&je(F,W);return t("groupby",()=>{if(x++,y)return N;for(;d===c||M(d,_);)if(!k())return N;_=d;const F=x,W=_;let Ie=!0;const Mn=t("_grouper",()=>F!==x||y?N:Ie?(Ie=!1,M(d,W)?h:N):!k()||!M(d,W)?N:h);return new b([_,Mn])})}),A(e,"islice",s=>{w("islice",s,2,4);const i=(d,h)=>{if(d===null)return null;const x=Re(d);if(x===null||x<0n||x>9223372036854775807n)throw u("ValueError",h);return Number(x)};let o=0,a,l=1;if(s.length===2)a=i(s[1],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.");else if(o=i(s[1],"Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.")||0,a=i(s[2],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize."),s.length>3&&s[3]!==null){const d=Re(s[3]);if(d===null||d<1n)throw u("ValueError","Step for islice() must be a positive integer or None.");l=Number(d)}const f=Q(s[0]);let c=0,_=o;return t("islice",()=>{if(a!==null&&_>=a){for(;c<a&&f()!==N;)c++;return N}for(;;){const d=f();if(d===N)return _=1/0,N;if(c++===_)return _+=l,d}})}),A(e,"pairwise",s=>{w("pairwise",s,1,1);const i=Q(s[0]);let o=N,a=!1;return t("pairwise",()=>{if(a||(a=!0,o=i()),o===N)return N;const l=i();if(l===N)return o=N,N;const f=new b([o,l]);return o=l,f})}),A(e,"starmap",s=>{w("starmap",s,2,2);const i=Q(s[1]);return t("starmap",()=>{const o=i();return o===N?N:z(s[0],Z(o),null)})}),A(e,"tee",s=>{w("tee",s,1,2);const i=s.length>1?ee(s[1]):2;if(i<0)throw u("ValueError","n must be >= 0");const o=Q(s[0]),a=[],l=new Array(i).fill(0);let f=0;const c=[];for(let _=0;_<i;_++)c.push(t("_tee",()=>{if(l[_]-f>=a.length){const y=o();if(y===N)return N;a.push(y)}const h=a[l[_]-f];l[_]++;const x=Math.min(...l)-f;return x>64&&(a.splice(0,x),f+=x),h}));return new b(c)}),A(e,"zip_longest",(s,i)=>{const{fillvalue:o}=At("zip_longest",i,["fillvalue"]),a=o===void 0?null:o,l=s.map(Q),f=l.map(()=>!0);let c=l.length;return t("zip_longest",()=>{if(!c)return N;const _=[];for(let d=0;d<l.length;d++){if(!f[d]){_.push(a);continue}const h=l[d]();if(h===N){if(f[d]=!1,c--,!c)return N;_.push(a)}else _.push(h)}return new b(_)})}),A(e,"product",(s,i)=>{const{repeat:o}=At("product",i,["repeat"]),a=o===void 0?1:ee(o);if(a<0)throw u("ValueError","repeat argument cannot be negative");const l=s.map(Z),f=[];for(let h=0;h<a;h++)f.push(...l);const c=new Array(f.length).fill(0);let _=f.some(h=>!h.length),d=!0;return t("product",()=>{if(_)return N;if(d)d=!1;else{let h=f.length-1;for(;h>=0&&(c[h]++,!(c[h]<f[h].length));h--)c[h]=0;if(h<0)return _=!0,N}return we(),new b(f.map((h,x)=>h[c[x]]))})}),A(e,"permutations",(s,i)=>{const[o,a]=K("permutations",s,i||j,["iterable","r"],1),l=Z(o),f=l.length,c=a==null?f:ee(a);if(c<0)throw u("ValueError","r must be non-negative");const _=[...Array(f).keys()],d=[];for(let y=f;y>f-c;y--)d.push(y);let h=!0,x=c>f;return t("permutations",()=>{if(x)return N;if(h)return h=!1,new b(_.slice(0,c).map(y=>l[y]));we();for(let y=c-1;y>=0;y--)if(d[y]--,d[y]===0){const E=_.splice(y,1)[0];_.push(E),d[y]=f-y}else{const E=d[y],k=_[y];return _[y]=_[f-E],_[f-E]=k,new b(_.slice(0,c).map(M=>l[M]))}return x=!0,N})});const r=(s,i)=>(o,a)=>{const[l,f]=K(s,o,a||j,["iterable","r"],2),c=Z(l),_=c.length,d=ee(f);if(d<0)throw u("ValueError","r must be non-negative");const h=i?new Array(d).fill(0):[...Array(d).keys()];let x=!0,y=i?!_&&d>0:d>_;return t(s,()=>{if(y)return N;if(x)return x=!1,new b(h.map(k=>c[k]));we();let E=d-1;if(i){for(;E>=0&&h[E]===_-1;)E--;if(E<0)return y=!0,N;const k=h[E]+1;for(let M=E;M<d;M++)h[M]=k}else{for(;E>=0&&h[E]===E+_-d;)E--;if(E<0)return y=!0,N;h[E]++;for(let k=E+1;k<d;k++)h[k]=h[k-1]+1}return new b(h.map(k=>c[k]))})};A(e,"combinations",r("combinations",!1)),A(e,"combinations_with_replacement",r("combinations_with_replacement",!0))});const ui=Qe("partial","functools",{__call__:(e,t)=>{const n=e[0],r=new ne;for(const s in n.kw)r[s]=n.kw[s];if(t)for(const s in t)r[s]=t[s];return z(n.func,n.args.concat(e.slice(1)),Gt(r)?r:null)},__repr__:e=>{const t=e[0],n=[J(t.func),...t.args.map(J)];for(const r in t.kw)n.push(`${r}=${J(t.kw[r])}`);return`functools.partial(${n.join(", ")})`},func:Me("func",e=>e.func),args:Me("args",e=>new b(e.args.slice())),keywords:Me("keywords",e=>Nn(e.kw))});function a_(e,t,n){if(e instanceof oe&&e.cls===ui){t=e.args.concat(t);const r=Object.assign(new ne,e.kw);n&&Object.assign(r,n),n=r,e=e.func}return zt(ui,{func:e,args:t,kw:n||new ne})}const ci=Qe("KeyWrapper","functools",{});for(const[e,t]of[["<","__lt__"],[">","__gt__"],["<=","__le__"],[">=","__ge__"],["==","__eq__"],["!=","__ne__"]])ci.d[t]=ie(t,n=>{const r=n[0],s=n[1];if(!(s instanceof oe&&s.cls===ci))throw u("TypeError","other argument must be K instance");const i=z(r.cmp,[r.obj,s.obj],null);return Br(e,i,0n)});ci.d.__hash__=null;function zo(e,t,n){const r=new $;let s=0n,i=0n;const o=(l,f)=>{const c=l.slice();if(f&&Gt(f)){c.push(l_);for(const _ in f)c.push(_,f[_])}if(n)for(const _ of l)c.push(Fe(_));return c.length===1&&(typeof c[0]=="bigint"||typeof c[0]=="string")?c[0]:new b(c)},a=new ye(e.name||"wrapper",(l,f)=>{const c=o(l,f),_=dt(r,c);if(_!==void 0)return s++,t!==null&&(dr(r,c),ce(r,c,_)),_;i++;const d=e instanceof Ne?Dt(e,l,f):z(e,l,f);return(t===null||t>0)&&(t!==null&&r.m.size>=t&&!Os(r,c)&&r.m.delete(r.m.keys().next().value),ce(r,c,d)),d},!1);return a.d=new ne,a.d.__wrapped__=e,a.d.__name__=e instanceof Ne?e.name:re(Ze(e,"__name__")),a.d.cache_info=_e("cache_info",()=>f_(s,i,t===null?null:BigInt(t),BigInt(r.m.size))),a.d.cache_clear=_e("cache_clear",()=>(r.m.clear(),r.m.hc&&r.m.hc.clear(),s=0n,i=0n,null)),a.d.cache_parameters=_e("cache_parameters",()=>Vr([["maxsize",t===null?null:BigInt(t)],["typed",n]])),a.bind=!0,a}const l_=new lr("<kwd_mark>","object");let Bo=null;const f_=(e,t,n,r)=>{Bo||(Bo=di("CacheInfo",["hits","misses","maxsize","currsize"],[],"functools"));const s=new b([e,t,n,r]);return s.cls=Bo,s};Be("_functools",e=>{A(e,"reduce",t=>{w("reduce",t,2,3);const n=Q(t[1]);let r=t.length>2?t[2]:n();if(r===N)throw u("TypeError","reduce() of empty iterable with no initial value");for(let s=n();s!==N;s=n())we(),r=z(t[0],[r,s],null);return r}),e.partial=ui,ui.fast=(t,n)=>{if(!t.length)throw u("TypeError","type 'partial' takes at least one argument");return a_(t[0],t.slice(1),n)},A(e,"cmp_to_key",t=>{w("cmp_to_key",t,1,1);const n=t[0];return new ye("K",r=>zt(ci,{cmp:n,obj:r[0]}))}),A(e,"lru_cache",(t,n)=>{let[r,s]=K("lru_cache",t,n||j,["maxsize","typed"]);if(r!=null&&!pe(r)){if(z(Ve.callable,[r],null))return zo(r,128,!1);throw u("TypeError","Expected first argument to be an integer, a callable, or None")}const i=r===void 0?128:r===null?null:Math.max(0,ee(r));return s=s!==void 0&&V(s),_e("decorating_function",o=>zo(o[0],i,s))}),A(e,"cache",t=>(w("cache",t,1,1),zo(t[0],null,!1)))}),Be("operator",e=>{const t={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and_:"&",or_:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"};for(const s in t){A(e,s,o=>(w(s,o,2,2),Ge(t[s],o[0],o[1])));const i="i"+s.replace(/_$/,"");A(e,i,o=>(w(i,o,2,2),En(t[s],o[0],o[1]))),e[`__${s.replace(/_$/,"")}__`]=e[s]}const n={lt:"<",le:"<=",eq:"==",ne:"!=",gt:">",ge:">="};for(const s in n)A(e,s,i=>(w(s,i,2,2),Br(n[s],i[0],i[1]))),e[`__${s}__`]=e[s];A(e,"neg",s=>cr("-",s[0])),A(e,"pos",s=>cr("+",s[0])),A(e,"invert",s=>cr("~",s[0])),e.inv=e.invert,A(e,"not_",s=>!V(s[0])),A(e,"truth",s=>V(s[0])),A(e,"abs",s=>z(Ve.abs,s,null)),A(e,"index",s=>{const i=Re(s[0]);if(i===null)throw u("TypeError",`'${T(s[0])}' object cannot be interpreted as an integer`);return i}),A(e,"is_",s=>Ns(s[0],s[1])),A(e,"is_not",s=>!Ns(s[0],s[1])),A(e,"is_none",s=>s[0]===null),A(e,"is_not_none",s=>s[0]!==null),A(e,"contains",s=>qn(s[0],s[1])),A(e,"countOf",s=>{let i=0n;const o=Q(s[0]);for(let a=o();a!==N;a=o())xt(a,s[1])&&i++;return i}),A(e,"indexOf",s=>{let i=0n;const o=Q(s[0]);for(let a=o();a!==N;a=o(),i++)if(xt(a,s[1]))return i;throw u("ValueError","sequence.index(x): x not in sequence")}),A(e,"concat",s=>Ge("+",s[0],s[1])),A(e,"getitem",s=>ge(s[0],s[1])),A(e,"setitem",s=>(mt(s[0],s[1],s[2]),null)),A(e,"delitem",s=>(Kt(s[0],s[1]),null)),A(e,"length_hint",s=>{try{return ht(s[0])}catch{return s.length>1?s[1]:0n}}),A(e,"call",(s,i)=>z(s[0],s.slice(1),i)),A(e,"itemgetter",s=>{if(!s.length)throw u("TypeError","itemgetter expected 1 argument, got 0");const i=s.slice(),o=new ye("itemgetter",a=>i.length===1?ge(a[0],i[0]):new b(i.map(l=>ge(a[0],l))));return o.repr=()=>`operator.itemgetter(${i.map(J).join(", ")})`,o});const r=(s,i)=>{for(const o of i.split("."))s=Ze(s,o);return s};A(e,"attrgetter",s=>{if(!s.length)throw u("TypeError","attrgetter expected 1 argument, got 0");const i=s.map(o=>ke(o,"attribute name"));return new ye("attrgetter",o=>i.length===1?r(o[0],i[0]):new b(i.map(a=>r(o[0],a))))}),A(e,"methodcaller",(s,i)=>{const o=ke(s[0],"method name"),a=s.slice(1);return new ye("methodcaller",l=>me(l[0],o,a,i))})});const _i=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],wf=["_","case","match","type"];function di(e,t,n,r,s){const i=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;if(s){const _=new Set;t=t.map((d,h)=>{const x=!i.test(d)||_i.includes(d)||d.startsWith("_")||_.has(d);return _.add(d),x?"_"+h:d})}for(const _ of[e,...t]){if(!i.test(_))throw u("ValueError",`Type names and field names must be valid identifiers: ${tt(_)}`);if(_i.includes(_))throw u("ValueError",`Type names and field names cannot be a keyword: ${tt(_)}`)}const o=new Set;for(const _ of t){if(_.startsWith("_"))throw u("ValueError",`Field names cannot start with an underscore: ${tt(_)}`);if(o.has(_))throw u("ValueError",`Encountered duplicate field name: ${tt(_)}`);o.add(_)}if(n.length>t.length)throw u("TypeError","Got more default values than field names");const a=new H(e,[m.tuple]);a.mro=vt(a),a.layout="tuple",a.user=!0,a.module=r||"__main__",a.slots=new Set;const l=t.length,f=l-n.length,c=(_,d,h)=>{const x=new Array(l);if(d.length>l)throw u("TypeError",`${e}.__new__() takes ${l+1} positional argument${l?"s":""} but ${d.length+1} were given`);for(let k=0;k<d.length;k++)x[k]=d[k];if(h)for(const k in h){const M=t.indexOf(k);if(M<0)throw u("TypeError",`${e}.__new__() got an unexpected keyword argument '${k}'`);if(M<d.length)throw u("TypeError",`${e}.__new__() got multiple values for argument '${k}'`);x[M]=h[k]}const y=[];for(let k=0;k<l;k++)x[k]===void 0&&(k>=f?x[k]=n[k-f]:y.push(t[k]));if(y.length)throw u("TypeError",`${e}.__new__() missing ${io(y.length,"required positional argument")}: ${oo(y)}`);const E=new b(x);return E.cls=_,_!==a&&(E.d=new ne),E};return a.d.__new__=new kt(_e("__new__",(_,d)=>c(_[0],_.slice(1),d))),t.forEach((_,d)=>{a.d[_]=new Et(_e(_,h=>h[0].items[d]),null,null,`Alias for field number ${d}`),a.d[_].name=_}),a.d._fields=new b(t.slice()),a.d.__match_args__=new b(t.slice()),a.d._field_defaults=Vr(n.map((_,d)=>[t[f+d],_])),a.d.__repr__=ie("__repr__",_=>$t(_[0],`${_[0].cls.name}(`,")",()=>t.map((d,h)=>`${d}=${J(_[0].items[h])}`).join(", "))),a.d._asdict=ie("_asdict",_=>Vr(t.map((d,h)=>[d,_[0].items[h]]))),a.d._replace=ie("_replace",(_,d)=>{const h=_[0].items.slice();if(d)for(const x in d){const y=t.indexOf(x);if(y<0)throw u("ValueError",`Got unexpected field names: [${tt(x)}]`);h[y]=d[x]}return z(_[0].cls,h,null)}),a.d._make=new Ce(_e("_make",_=>{const d=Z(_[1]);if(d.length!==l)throw u("TypeError",`Expected ${l} arguments, got ${d.length}`);return c(_[0],d,null)})),a.d.__getnewargs__=ie("__getnewargs__",_=>new b(_[0].items.slice())),a.d.__doc__=`${e}(${t.join(", ")})`,a.doc=a.d.__doc__,a}function u_(e){return typeof e=="string"?e.replace(/,/g," ").split(/\s+/).filter(Boolean):Z(e).map(t=>re(t))}const P_=e=>e.n,Zn=(e,t)=>e.buf[e.h+t&e.buf.length-1];function bf(e){const t=e.buf,n=new Array(t.length*2);for(let r=0;r<e.n;r++)n[r]=t[e.h+r&t.length-1];e.buf=n,e.h=0}function Sr(e,t){e.maxlen!==0&&(e.n===e.buf.length&&bf(e),e.buf[e.h+e.n&e.buf.length-1]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&xf(e))}function Po(e,t){e.maxlen!==0&&(e.n===e.buf.length&&bf(e),e.h=e.h-1&e.buf.length-1,e.buf[e.h]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&jo(e))}function jo(e){if(!e.n)throw u("IndexError","pop from an empty deque");e.n--,e.state++;const t=e.h+e.n&e.buf.length-1,n=e.buf[t];return e.buf[t]=void 0,n}function xf(e){if(!e.n)throw u("IndexError","pop from an empty deque");const t=e.buf[e.h];return e.buf[e.h]=void 0,e.h=e.h+1&e.buf.length-1,e.n--,e.state++,t}const qe=e=>{const t=new Array(e.n);for(let n=0;n<e.n;n++)t[n]=Zn(e,n);return t};function Ar(e,t){let n=8;for(;n<t.length;)n*=2;e.buf=new Array(n);for(let r=0;r<t.length;r++)e.buf[r]=t[r];e.h=0,e.n=t.length,e.state++}function Vo(e,t,n){const r=Re(t);if(r===null)throw u("TypeError",`sequence index must be integer, not '${T(t)}'`);let s=Number(r);if(s<0&&(s+=e.n),s<0||s>=e.n)throw u("IndexError",`deque ${n}index out of range`);return s}const De=e=>{if(!(e instanceof oe&&e.q))throw u("TypeError",`descriptor requires a 'collections.deque' object but received '${T(e)}'`);return e.q},Uo=Qe("deque","collections",{__init__:(e,t)=>{const[n,r]=K("deque",e.slice(1),t||j,["iterable","maxlen"]);let s=null;if(r!=null&&(s=ee(r),s<0))throw u("ValueError","maxlen must be non-negative");const i={buf:new Array(8),h:0,n:0,maxlen:s,state:0};if(e[0].q=i,n!==void 0){const o=Q(n);for(let a=o();a!==N;a=o())we(),Sr(i,a)}return null},append:e=>(w("append",e,2,2),Sr(De(e[0]),e[1]),null),appendleft:e=>(w("appendleft",e,2,2),Po(De(e[0]),e[1]),null),pop:e=>(w("pop",e,1,1),jo(De(e[0]))),popleft:e=>(w("popleft",e,1,1),xf(De(e[0]))),extend:e=>{const t=De(e[0]),n=e[1]===e[0]?qe(t):Z(e[1]);for(const r of n)Sr(t,r);return null},extendleft:e=>{const t=De(e[0]),n=e[1]===e[0]?qe(t):Z(e[1]);for(const r of n)Po(t,r);return null},clear:e=>(Ar(De(e[0]),[]),null),copy:e=>{const t=De(e[0]);return z(e[0].cls,[qe(t),t.maxlen===null?null:BigInt(t.maxlen)],null)},__copy__:e=>me(e[0],"copy",[],null),count:e=>{const t=De(e[0]);let n=0n;for(let r=0;r<t.n;r++)xt(Zn(t,r),e[1])&&n++;return n},index:e=>{const t=De(e[0]),[n,r]=ns(t.n,e.slice(1),1);for(let s=n;s<Math.min(r,t.n);s++)if(xt(Zn(t,s),e[1]))return BigInt(s);throw u("ValueError","deque.index(x): x not in deque")},insert:e=>{const t=De(e[0]);if(t.maxlen!==null&&t.n>=t.maxlen)throw u("IndexError","deque already at its maximum size");const n=qe(t);let r=ee(e[1]);return r<0?(r+=n.length,r<0&&(r=0)):r>n.length&&(r=n.length),n.splice(r,0,e[2]),Ar(t,n),null},remove:e=>{const t=De(e[0]),n=qe(t);for(let r=0;r<n.length;r++)if(xt(n[r],e[1]))return n.splice(r,1),Ar(t,n),null;throw u("ValueError","deque.remove(x): x not in deque")},reverse:e=>{const t=De(e[0]);return Ar(t,qe(t).reverse()),null},rotate:e=>{const t=De(e[0]);let n=e.length>1?ee(e[1]):1;if(t.n<=1)return null;n%=t.n,n<0&&(n+=t.n);for(let r=0;r<n;r++)Po(t,jo(t));return null},maxlen:Me("maxlen",e=>e.q.maxlen===null?null:BigInt(e.q.maxlen)),__len__:e=>BigInt(De(e[0]).n),__bool__:e=>De(e[0]).n>0,__getitem__:e=>{const t=De(e[0]);if(e[1]instanceof be)throw u("TypeError","sequence index must be integer, not 'slice'");return Zn(t,Vo(t,e[1],""))},__setitem__:e=>{const t=De(e[0]);return t.buf[t.h+Vo(t,e[1],"assignment ")&t.buf.length-1]=e[2],null},__delitem__:e=>{const t=De(e[0]),n=qe(t);return n.splice(Vo(t,e[1],"assignment "),1),Ar(t,n),null},__contains__:e=>{const t=De(e[0]);for(let n=0;n<t.n;n++)if(xt(Zn(t,n),e[1]))return!0;return!1},__iter__:e=>{const t=De(e[0]),n=t.state;let r=0;return new xe(()=>{if(t.state!==n)throw u("RuntimeError","deque mutated during iteration");return r<t.n?Zn(t,r++):N},"_collections._deque_iterator")},__reversed__:e=>{const t=De(e[0]);let n=t.n;return new xe(()=>n>0?Zn(t,--n):N,"_collections._deque_reverse_iterator")},__repr__:e=>{const t=De(e[0]);return $t(e[0],`${e[0].cls.name}([`,t.maxlen===null?"])":`], maxlen=${t.maxlen})`,()=>qe(t).map(J).join(", "))},__eq__:e=>e[1]instanceof oe&&e[1].q?dn(qe(e[0].q),qe(e[1].q)):se,__ne__:e=>e[1]instanceof oe&&e[1].q?!dn(qe(e[0].q),qe(e[1].q)):se,__lt__:e=>e[1]instanceof oe&&e[1].q?Fn("<",qe(e[0].q),qe(e[1].q)):se,__le__:e=>e[1]instanceof oe&&e[1].q?Fn("<=",qe(e[0].q),qe(e[1].q)):se,__gt__:e=>e[1]instanceof oe&&e[1].q?Fn(">",qe(e[0].q),qe(e[1].q)):se,__ge__:e=>e[1]instanceof oe&&e[1].q?Fn(">=",qe(e[0].q),qe(e[1].q)):se,__add__:e=>{if(!(e[1]instanceof oe&&e[1].q))throw u("TypeError",`can only concatenate deque (not "${T(e[1])}") to deque`);const t=me(e[0],"copy",[],null);for(const n of qe(e[1].q))Sr(t.q,n);return t},__iadd__:e=>(me(e[0],"extend",[e[1]],null),e[0]),__mul__:e=>{const t=qe(e[0].q),n=me(e[0],"copy",[],null);Ar(n.q,[]);const r=ee(e[1]);for(let s=0;s<r;s++)for(const i of t)Sr(n.q,i);return n},__class_getitem__:new Ce(_e("__class_getitem__",e=>new et(e[0],[e[1]])))});Uo.d.__hash__=null,Uo.seqMatch=!0;const c_=Qe("defaultdict","collections",{__init__:(e,t)=>{const n=e[0],r=e.length>1?e[1]:null;if(r!==null&&!V(z(Ve.callable,[r],null)))throw u("TypeError","first argument must be callable or None");return n.factory=r,kr(n,e.slice(2),t||j,"defaultdict"),null},__missing__:e=>{const t=e[0];if(t.factory===null||t.factory===void 0)throw bt(e[1]);const n=z(t.factory,[],null);return ce(t,e[1],n),n},__repr__:e=>$t(e[0],`${e[0].cls.name}(`,")",()=>`${e[0].factory===null||e[0].factory===void 0?"None":J(e[0].factory)}, ${bs(Ln(e[0]))}`),copy:e=>{const t=z(e[0].cls,[e[0].factory===void 0?null:e[0].factory],null);for(const n of e[0].m.values())ce(t,n[0],n[1]);return t},__copy__:e=>me(e[0],"copy",[],null),__or__:e=>{if(!(e[1]instanceof $))return se;const t=me(e[0],"copy",[],null);return pt(t,e[1]),t},default_factory:Me("default_factory",e=>e.factory===void 0?null:e.factory,(e,t)=>{e.factory=t})},[m.dict]),Wo=Qe("OrderedDict","collections",{move_to_end:(e,t)=>{const[n,r]=K("move_to_end",e.slice(1),t||j,["key","last"],1),s=e[0],i=dt(s,n);if(i===void 0)throw bt(n);if(dr(s,n),r===void 0||V(r))ce(s,n,i);else{const o=[...s.m.values()];s.m.clear(),s.m.hc&&s.m.hc.clear(),ce(s,n,i);for(const a of o)ce(s,a[0],a[1])}return null},popitem:(e,t)=>{const[n]=K("popitem",e.slice(1),t||j,["last"]),r=e[0];if(!r.m.size)throw bt("dictionary is empty");const s=[...r.m.keys()],i=n===void 0||V(n)?s[s.length-1]:s[0],o=r.m.get(i);return r.m.delete(i),new b([o[0],o[1]])},__repr__:e=>e[0].m.size?$t(e[0],`${e[0].cls.name}(`,")",()=>bs(Ln(e[0]))):`${e[0].cls.name}()`,__eq__:e=>{const t=e[0],n=e[1];if(!(n instanceof $))return se;if(!ss(t,n))return!1;if(n.cls&&he(n.cls,Wo)){const r=[...t.m.values()],s=[...n.m.values()];for(let i=0;i<r.length;i++)if(!je(r[i][0],s[i][0]))return!1}return!0},__ne__:e=>{const t=me(e[0],"__eq__",[e[1]],null);return t===se?t:!t},copy:e=>{const t=z(e[0].cls,[],null);for(const n of e[0].m.values())ce(t,n[0],n[1]);return t},__copy__:e=>me(e[0],"copy",[],null),__reversed__:e=>Eo.__reversed__(e[0]),__or__:e=>{if(!(e[1]instanceof $))return se;const t=me(e[0],"copy",[],null);return pt(t,e[1]),t}},[m.dict]);Wo.d.__hash__=null,Be("_collections",e=>{e.deque=Uo,e.defaultdict=c_,e.OrderedDict=Wo,A(e,"namedtuple",(t,n)=>{const[r,s]=K("namedtuple",t,j,["typename","field_names"],2),i=At("namedtuple",n,["rename","defaults","module"]),o=i.defaults===void 0||i.defaults===null?[]:Z(i.defaults),a=i.module!==void 0&&i.module!==null?re(i.module):g.globals.__name__||"__main__";return di(ke(r,"typename"),u_(s),o,a,i.rename!==void 0&&V(i.rename))}),A(e,"_count_elements",t=>{const n=t[0],r=Q(t[1]),s=n instanceof $&&(!n.cls||!D(n.cls,"__setitem__")&&!D(n.cls,"__getitem__")&&!D(n.cls,"get"));for(let i=r();i!==N;i=r())if(we(),s){const o=dt(n,i);ce(n,i,o===void 0?1n:typeof o=="bigint"?o+1n:Ge("+",o,1n))}else mt(n,i,Ge("+",me(n,"get",[i,0n],null),1n));return null})});const Ef={Hashable:"int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis",Iterable:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview",Iterator:"generator",Reversible:"list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque",Sized:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Container:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Collection:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Sequence:"str bytes bytearray list tuple range memoryview deque",MutableSequence:"list bytearray deque",ByteString:"bytes bytearray",Set:"set frozenset dict_keys dict_items",MutableSet:"set",Mapping:"dict",MutableMapping:"dict",MappingView:"dict_keys dict_values dict_items",KeysView:"dict_keys",ItemsView:"dict_items",ValuesView:"dict_values",Callable:"function builtin_function_or_method method type",Generator:"generator",Coroutine:"coroutine",Awaitable:"coroutine",AsyncGenerator:"async_generator",AsyncIterable:"async_generator",AsyncIterator:"async_generator",Buffer:"bytes bytearray memoryview"},__={Hashable:["__hash__"],Iterable:["__iter__"],Iterator:["__iter__","__next__"],Reversible:["__reversed__","__iter__"],Sized:["__len__"],Container:["__contains__"],Collection:["__len__","__iter__","__contains__"],Callable:["__call__"],Generator:["__iter__","__next__","send","throw","close"],Awaitable:["__await__"],Coroutine:["__await__","send","throw","close"],AsyncIterable:["__aiter__"],AsyncIterator:["__aiter__","__anext__"],Buffer:["__buffer__"]},d_={Iterator:["Iterable"],Reversible:["Iterable"],Collection:["Sized","Iterable","Container"],Generator:["Iterator"],Sequence:["Reversible","Collection"],MutableSequence:["Sequence"],ByteString:["Sequence"],Set:["Collection"],MutableSet:["Set"],Mapping:["Collection"],MutableMapping:["Mapping"],MappingView:["Sized"],KeysView:["MappingView","Set"],ItemsView:["MappingView","Set"],ValuesView:["MappingView","Collection"],Coroutine:["Awaitable"],AsyncIterator:["AsyncIterable"],AsyncGenerator:["AsyncIterator"]};let Xn=null;function Go(){if(Xn)return Xn;Xn=Object.create(null);const e=r=>{const s=r[0];let i=0n;return new xe(()=>{try{return ge(s,i++)}catch(o){if(o instanceof de&&Ye(o,m.IndexError))return N;throw o}},"iterator")},t={Iterator:{__iter__:r=>r[0]},Sequence:{__iter__:e,__contains__:r=>{const s=e([r[0]]).next;for(let i=s();i!==N;i=s())if(xt(i,r[1]))return!0;return!1},__reversed__:r=>{const s=r[0];let i=ht(s);return new xe(()=>i>0n?ge(s,--i):N,"reversed")},index:r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==N;o=s(),i++)if(xt(o,r[1]))return i;throw u("ValueError","sequence.index(x): x not in sequence")},count:r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==N;o=s())xt(o,r[1])&&i++;return i}},MutableSequence:{append:r=>(me(r[0],"insert",[ht(r[0]),r[1]],null),null),extend:r=>{for(const s of Z(r[1]))me(r[0],"append",[s],null);return null},pop:r=>{const s=r.length>1?G(r[1]):-1n,i=ge(r[0],s);return Kt(r[0],s),i},remove:r=>(Kt(r[0],me(r[0],"index",[r[1]],null)),null),reverse:r=>{const s=ht(r[0]);for(let i=0n;i<s/2n;i++){const o=ge(r[0],i),a=ge(r[0],s-1n-i);mt(r[0],i,a),mt(r[0],s-1n-i,o)}return null},clear:r=>{for(;ht(r[0])>0n;)Kt(r[0],-1n);return null},__iadd__:r=>(me(r[0],"extend",[r[1]],null),r[0])},Mapping:{get:r=>{try{return ge(r[0],r[1])}catch(s){if(s instanceof de&&Ye(s,m.KeyError))return r.length>2?r[2]:null;throw s}},__contains__:r=>{try{return ge(r[0],r[1]),!0}catch(s){if(s instanceof de&&Ye(s,m.KeyError))return!1;throw s}},keys:r=>Z(r[0]),items:r=>Z(r[0]).map(s=>new b([s,ge(r[0],s)])),values:r=>Z(r[0]).map(s=>ge(r[0],s)),__eq__:r=>{const s=r[1];if(!(s instanceof $||ue(s)&&Qr(s,"keys")))return se;const i=new $,o=new $;return pt(i,r[0]),pt(o,s),ss(i,o)}},MutableMapping:{pop:r=>{try{const s=ge(r[0],r[1]);return Kt(r[0],r[1]),s}catch(s){if(s instanceof de&&Ye(s,m.KeyError)&&r.length>2)return r[2];throw s}},popitem:r=>{const s=Q(r[0])();if(s===N)throw u("KeyError","");const i=ge(r[0],s);return Kt(r[0],s),new b([s,i])},clear:r=>{for(const s of Z(r[0]))Kt(r[0],s);return null},update:(r,s)=>{const i=new $;kr(i,r.slice(1),s||j,"update");for(const o of i.m.values())mt(r[0],o[0],o[1]);return null},setdefault:r=>{try{return ge(r[0],r[1])}catch(s){if(!(s instanceof de&&Ye(s,m.KeyError)))throw s;const i=r.length>2?r[2]:null;return mt(r[0],r[1],i),i}}}},n=r=>{if(Xn[r])return Xn[r];const s=(d_[r]||[]).map(n),i=Qe(r,"collections.abc",t[r]||{},s.length?s:[m.object]),o=new Set((Ef[r]||"").split(" ").filter(Boolean)),a=__[r];return i.subhook=l=>{if(l instanceof H){for(const f of l.mro)if(!f.user&&o.has(f.name))return!0;if(r==="Iterator"&&l.mro.some(f=>f.name.endsWith("iterator")||f===m.enumerate||f===m.zip||f===m.map||f===m.filter||f===m.reversed)||r==="Iterable"&&l.mro.some(f=>f.name.endsWith("iterator")||f===m.enumerate||f===m.zip||f===m.map||f===m.filter||f===m.reversed)||a&&l.user&&a.every(f=>{const c=Oe(l,f);return c!=null&&!(c instanceof ye&&c.dflt)}))return!0}},i.d.__class_getitem__=new Ce(_e("__class_getitem__",l=>new et(l[0],l[1]instanceof b?l[1].items:[l[1]]))),i.d.register=new Ce(_e("register",l=>{const f=i.subhook;return i.subhook=c=>c instanceof H&&(c===l[1]||c.mro.includes(l[1]))?!0:f(c),l[1]})),Xn[r]=i,i};for(const r of Object.keys(Ef))n(r);return Xn}Be("collections.abc",e=>{Object.assign(e,Go())}),Be("_collections_abc",e=>{Object.assign(e,Go())});const Or=2,cs=4,Jn=8,$r=16,Qn=32,Mr=64,Cr=256,p_="\\p{L}\\p{N}_";let Ht=null;function Le(e,t,n){Ht||(Ht=new H("PatternError",[m.Exception]),Ht.mro=vt(Ht),Ht.layout="exc",Ht.module="re",Ht.user=!0);const r=n===void 0?e:`${e} at position ${n}`,s=new de("PatternError",r);return s.exc=nn(Ht,[r]),s.exc.d.msg=e,s.exc.d.pattern=t,s.exc.d.pos=n===void 0?null:BigInt(n),s}function m_(e,t){typeof e!="string"&&(e=Ae(Rt(e)));let n=/^\(\?([aiLmsux]+)\)/.exec(e);for(;n;){for(const y of n[1])t|={a:Cr,i:Or,L:cs,m:Jn,s:$r,u:Qn,x:Mr}[y];e=e.slice(n[0].length),n=/^\(\?([aiLmsux]+)\)/.exec(e)}const r=!!(t&Cr),s=!!(t&Mr),i=r?"A-Za-z0-9_":p_,o=r?" \\t\\n\\r\\f\\v":Tn,a=new Map;let l="",f=0,c=0,_=!1;const d=e.length,h=y=>/[\^$\\.*+?()[\]{}|/]/.test(y)?"\\"+y:y===`
`?"\\n":y,x=y=>{const E=e[f++];if(E===void 0)throw Le("bad escape (end of pattern)",e,f-1);switch(E){case"d":return r?y?"0-9":"[0-9]":"\\p{Nd}";case"D":return r?"[^0-9]":"\\P{Nd}";case"w":return y?i:`[${i}]`;case"W":return y?"\\W":`[^${i}]`;case"s":return y?o:`[${o}]`;case"S":return y?"\\S":`[^${o}]`;case"b":return y?"\\x08":`(?:(?<=[${i}])(?![${i}])|(?<![${i}])(?=[${i}]))`;case"B":return`(?:(?<=[${i}])(?=[${i}])|(?<![${i}])(?![${i}]))`;case"A":return"(?<![\\s\\S])";case"Z":case"z":return"(?![\\s\\S])";case"n":return"\\n";case"t":return"\\t";case"r":return"\\r";case"f":return"\\f";case"v":return"\\v";case"a":return"\\x07";case"x":{const k=/^[0-9a-fA-F]{2}/.exec(e.slice(f));if(!k)throw Le("incomplete escape \\x",e,f-2);return f+=2,h(String.fromCharCode(parseInt(k[0],16)))}case"u":case"U":{const k=E==="u"?4:8,M=new RegExp(`^[0-9a-fA-F]{${k}}`).exec(e.slice(f));if(!M)throw Le(`incomplete escape \\${E}`,e,f-2);return f+=k,h(String.fromCodePoint(parseInt(M[0],16)))}case"N":throw Le("named Unicode escapes are not supported here",e,f-2)}if(E>="0"&&E<="9"){if(E==="0"||y&&E<="7"){let M=E;for(;M.length<3&&/[0-7]/.test(e[f]||"");)M+=e[f++];return h(String.fromCharCode(parseInt(M,8)))}if(y)throw Le(`bad escape \\${E}`,e,f-2);let k=E;if(/[0-9]/.test(e[f]||"")){if(/[0-7]/.test(E)&&/[0-7]/.test(e[f])&&/[0-7]/.test(e[f+1]||"")){const M=E+e[f]+e[f+1];return f+=2,h(String.fromCharCode(parseInt(M,8)))}k+=e[f++]}if(Number(k)>c)throw Le(`invalid group reference ${k}`,e,f-k.length);return`\\${k}(?:)`}if(/[A-Za-z]/.test(E))throw Le(`bad escape \\${E}`,e,f-2);return y&&(E==="-"||E==="]"||E==="\\"||E==="^"||E==="[")?"\\"+E:h(E)};for(;f<d;){let y=e[f];if(s&&/\s/.test(y)){f++;continue}if(s&&y==="#"){for(;f<d&&e[f]!==`
`;)f++;continue}if(y==="\\"){f++;const E=x(!1);l+=E,_=!/^\(\?<?[=!]/.test(E)&&E!=="(?<![\\s\\S])"&&E!=="(?![\\s\\S])";continue}if(y==="["){f++;let E="[";for(e[f]==="^"&&(E+="^",f++),e[f]==="]"&&(E+="\\]",f++);f<d&&e[f]!=="]";){const k=e[f];if(k==="\\"){f++,E+=x(!0);continue}if(k==="["){E+="\\[",f++;continue}if(k==="&"||k==="~"||k==="|"){E+=k,f++;continue}E+=k===`
`?"\\n":k,f++}if(f>=d)throw Le("unterminated character set",e,l.length);f++,l+=E+"]",_=!0;continue}if(y==="("){if(e[f+1]==="?"){const E=e.slice(f+2);if(E.startsWith("P<")||E[0]==="<"&&E[1]!=="="&&E[1]!=="!"){const M=E.startsWith("P<")?4:3,F=e.indexOf(">",f+M),W=e.slice(f+M,F);if(F<0||!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(W))throw Le(`bad character in group name ${tt(W)}`,e,f+M);if(a.has(W))throw Le(`redefinition of group name ${tt(W)} as group ${c+1}; was group ${a.get(W)}`,e,f+M);c++,a.set(W,c),l+=`(?<${W}>`,f=F+1,_=!1;continue}if(E.startsWith("P=")){const M=e.indexOf(")",f),F=e.slice(f+4,M);if(!a.has(F))throw Le(`unknown group name ${tt(F)}`,e,f+4);l+=`\\k<${F}>`,f=M+1,_=!0;continue}if(E[0]==="#"){const M=e.indexOf(")",f);f=M<0?d:M+1;continue}if(E[0]===":"||E[0]==="="||E[0]==="!"||E.startsWith("<=")||E.startsWith("<!")){const M=E[0]==="<"?4:3;l+=e.slice(f,f+M),f+=M,_=!1;continue}const k=/^([aiLmsux]*)(?:-([imsx]+))?:/.exec(E);if(k){for(const M of k[1])t|={a:Cr,i:Or,L:cs,m:Jn,s:$r,u:Qn,x:Mr}[M];l+="(?:",f+=2+k[0].length,_=!1;continue}throw/^[aiLmsux]+\)/.test(E)?Le("global flags not at the start of the expression",e,f):Le(E[0]===">"?"atomic groups are not supported here":E[0]==="("?"conditional groups are not supported here":`unknown extension ?${E[0]||""}`,e,f+1)}c++,l+="(",f++,_=!1;continue}if(y===")"){l+=")",f++,_=!0;continue}if(y==="."){l+=t&$r?"[\\s\\S]":"[^\\n]",f++,_=!0;continue}if(y==="^"){l+=t&Jn?"(?:(?<![\\s\\S])|(?<=\\n))":"(?<![\\s\\S])",f++,_=!1;continue}if(y==="$"){l+=t&Jn?"(?=\\n|(?![\\s\\S]))":"(?=\\n?(?![\\s\\S]))",f++,_=!1;continue}if(y==="*"||y==="+"||y==="?"||y==="{"){let E=y;if(y==="{"){const k=/^\{(\d*)(?:(,)(\d*))?\}/.exec(e.slice(f));if(!k||k[1]===""&&k[2]===void 0){l+="\\{",f++,_=!0;continue}if(k[1]!==""&&k[3]!==void 0&&k[3]!==""&&Number(k[3])<Number(k[1]))throw Le("min repeat greater than max repeat",e,f+1);E=`{${k[1]||"0"}${k[2]?","+(k[3]||""):""}}`,f+=k[0].length}else f++;if(!_)throw Le(l.endsWith("*")||l.endsWith("+")||l.endsWith("?")||l.endsWith("}")?"multiple repeat":"nothing to repeat",e,f-1);if(e[f]==="?")E+="?",f++;else if(e[f]==="+")throw Le("possessive quantifiers are not supported here",e,f);l+=E,_=!1;continue}if(y==="}"){l+="\\}",f++,_=!0;continue}if(y==="|"){l+="|",f++,_=!1;continue}l+=h(y),f++,_=!0}return{src:l,flags:t|(r?0:Qn),groups:c,names:a,jsFlags:"du"+(t&Or?"i":"")}}const _s=new Map;let ds=null,Ko=null;function er(e,t){if(e instanceof oe&&e.cls===ds){if(t)throw u("ValueError","cannot process flags argument with a compiled pattern");return e}if(typeof e!="string"&&!(e instanceof C))throw u("TypeError","first argument must be string or compiled pattern");const n=(typeof e=="string"?"s":"b")+t+":"+(typeof e=="string"?e:Ae(e.a));let r=_s.get(n);if(!r){const s=m_(e,t);let i,o,a;try{i=new RegExp(s.src,s.jsFlags+"g"),o=new RegExp(s.src,s.jsFlags+"y"),a=new RegExp(`(?:${s.src})(?![\\s\\S])`,s.jsFlags+"y")}catch(l){throw Le(String(l.message).replace(/^Invalid regular expression: /,""),e)}r=zt(ds,{t:s,g:i,y:o,full:a,src:e,bytes:typeof e!="string"}),_s.size>200&&_s.clear(),_s.set(n,r)}return r}const $n=(e,t)=>{if(e.bytes){if(!(t instanceof C))throw u("TypeError","cannot use a bytes pattern on a string-like object");return Ae(t.a)}if(typeof t!="string")throw u("TypeError","cannot use a string pattern on a bytes-like object");return t},pi=(e,t)=>Xt(e)?po(e,t):t,kf=(e,t)=>Xt(e)?xl(e,t):t;function Yo(e,t,n){const r=Se(e);let s=t==null?0:ee(t),i=n==null?r:ee(n);return s<0&&(s=0),s>r&&(s=r),i<0&&(i=0),i>r&&(i=r),[s,i]}function Ho(e,t,n,r,s){return zt(Ko,{p:e,s:t,m:n,pos:r,endpos:s})}function mi(e,t,n,r,s){const i=$n(e,n),[o,a]=Yo(i,r,s),l=a<Se(i)?i.slice(0,pi(i,a)):i,f=t==="match"?e.y:t==="full"?e.full:e.g;if(f.lastIndex=pi(i,o),o>a)return null;const c=f.exec(l);return c?Ho(e,n,c,o,a):null}function hi(e,t,n,r,s,i){const o=$n(e,t),[a,l]=Yo(o,n,r),f=l<Se(o)?o.slice(0,pi(o,l)):o,c=e.g;c.lastIndex=pi(o,a);let _=0;for(;c.lastIndex<=f.length&&(s<=0||_<s);){we();const d=c.exec(f);if(!d)break;if(_++,i(d,o,a,l),d[0]===""){if(d.index>=f.length)break;c.lastIndex=d.index+(f.codePointAt(d.index)>65535?2:1)}}}const tr=(e,t)=>{const n=e.m[t];return n===void 0?null:e.p.bytes?Tt(n,!1):n};function Fr(e,t){if(typeof t=="string"){const r=e.p.t.names.get(t);if(r===void 0)throw u("IndexError","no such group");return r}const n=Re(t);if(n===null||n<0n||n>BigInt(e.p.t.groups))throw u("IndexError","no such group");return Number(n)}function gi(e,t){const n=e.m.indices[t];if(!n)return[-1,-1];const r=e.p.bytes?Ae(e.s.a):e.s;return[kf(r,n[0]),kf(r,n[1])]}function Nf(e,t){let n="";for(let r=0;r<t.length;r++){const s=t[r];if(s!=="\\"){n+=s;continue}const i=t[++r];if(i===void 0)throw Le("bad escape (end of pattern)",t,r-1);if(i==="g"){const a=/^<([^>]*)>/.exec(t.slice(r+1));if(!a)throw Le("missing <",t,r+1);const l=a[1];let f;if(/^\d+$/.test(l)){if(f=Number(l),f>e.p.t.groups)throw Le(`invalid group reference ${l}`,t,r+2)}else if(f=e.p.t.names.get(l),f===void 0)throw u("IndexError",`unknown group name '${l}'`);n+=e.m[f]===void 0?"":e.m[f],r+=a[0].length;continue}if(/[0-9]/.test(i)){let a=i;if(/[0-9]/.test(t[r+1]||"")&&(a+=t[++r]),i==="0"||a.length===2&&/[0-7]/.test(t[r+1]||"")&&/^[0-7]+$/.test(a)){let f=a;for(;f.length<3&&/[0-7]/.test(t[r+1]||"");)f+=t[++r];n+=String.fromCharCode(parseInt(f,8)&255);continue}const l=Number(a);if(l>e.p.t.groups)throw Le(`invalid group reference ${l}`,t,r-a.length+1);n+=e.m[l]===void 0?"":e.m[l];continue}const o={n:`
`,t:"	",r:"\r",f:"\f",v:"\v",a:"\x07",b:"\b","\\":"\\"}[i];if(o!==void 0){n+=o;continue}if(/[A-Za-z]/.test(i))throw Le(`bad escape \\${i}`,t,r-1);n+="\\"+i}return n}function yi(e,t,n,r,s){const i=$n(e,n);let o="",a=0,l=0;const f=!(typeof t=="string"||t instanceof C),c=f?null:$n(e,t),_=!f&&!c.includes("\\");hi(e,n,void 0,void 0,r,(h,x)=>{if(o+=x.slice(a,h.index),f){const y=z(t,[Ho(e,n,h,0,Se(i))],null);o+=$n(e,y)}else o+=_?c:Nf({p:e,m:h,s:n},c);a=h.index+h[0].length,l++}),o+=i.slice(a);const d=e.bytes?Tt(o,!1):o;return s?new b([d,BigInt(l)]):d}function If(e,t,n){const r=$n(e,t),s=[];let i=0;const o=a=>a===void 0?null:e.bytes?Tt(a,!1):a;return hi(e,t,void 0,void 0,n,a=>{s.push(o(r.slice(i,a.index)));for(let l=1;l<=e.t.groups;l++)s.push(o(a[l]));i=a.index+a[0].length}),s.push(o(r.slice(i))),s}function Tf(e,t,n,r){const s=[],i=o=>o===void 0?e.bytes?new C([],!1):"":e.bytes?Tt(o,!1):o;return hi(e,t,n,r,0,o=>{const a=e.t.groups;if(a===0)s.push(i(o[0]));else if(a===1)s.push(i(o[1]));else{const l=[];for(let f=1;f<=a;f++)l.push(i(o[f]));s.push(new b(l))}}),s}function Sf(e,t,n,r){const s=[];hi(e,t,n,r,0,f=>s.push(f));const i=$n(e,t),[o,a]=Yo(i,n,r);let l=0;return new xe(()=>l<s.length?Ho(e,t,s[l++],o,a):N,"callable_iterator")}const h_=e=>{const t=[];for(const[n,r]of[[Or,"IGNORECASE"],[cs,"LOCALE"],[Jn,"MULTILINE"],[$r,"DOTALL"],[Qn,"UNICODE"],[Mr,"VERBOSE"],[Cr,"ASCII"]])e&n&&t.push("re."+r);return t.join("|")};ds=Qe("Pattern","re",{match:(e,t)=>{const[n,r,s]=K("match",e.slice(1),t||j,["string","pos","endpos"],1);return mi(e[0],"match",n,r,s)},fullmatch:(e,t)=>{const[n,r,s]=K("fullmatch",e.slice(1),t||j,["string","pos","endpos"],1);return mi(e[0],"full",n,r,s)},search:(e,t)=>{const[n,r,s]=K("search",e.slice(1),t||j,["string","pos","endpos"],1);return mi(e[0],"search",n,r,s)},findall:(e,t)=>{const[n,r,s]=K("findall",e.slice(1),t||j,["string","pos","endpos"],1);return Tf(e[0],n,r,s)},finditer:(e,t)=>{const[n,r,s]=K("finditer",e.slice(1),t||j,["string","pos","endpos"],1);return Sf(e[0],n,r,s)},sub:(e,t)=>{const[n,r,s]=K("sub",e.slice(1),t||j,["repl","string","count"],2);return yi(e[0],n,r,s===void 0?0:ee(s),!1)},subn:(e,t)=>{const[n,r,s]=K("subn",e.slice(1),t||j,["repl","string","count"],2);return yi(e[0],n,r,s===void 0?0:ee(s),!0)},split:(e,t)=>{const[n,r]=K("split",e.slice(1),t||j,["string","maxsplit"],1);return If(e[0],n,r===void 0?0:ee(r))},pattern:Me("pattern",e=>e.src),flags:Me("flags",e=>BigInt(e.t.flags)),groups:Me("groups",e=>BigInt(e.t.groups)),groupindex:Me("groupindex",e=>Vr([...e.t.names].map(([t,n])=>[t,BigInt(n)]))),__repr__:e=>{const t=e[0].t.flags&~Qn;return`re.compile(${J(e[0].src)}${t?", "+h_(t):""})`},__eq__:e=>e[1]instanceof oe&&e[1].cls===ds?je(e[0].src,e[1].src)&&e[0].t.flags===e[1].t.flags:se,__hash__:e=>Dn(new b([e[0].src,BigInt(e[0].t.flags)]))}),Ko=Qe("Match","re",{group:e=>{const t=e[0];return e.length<=1?tr(t,0):e.length===2?tr(t,Fr(t,e[1])):new b(e.slice(1).map(n=>tr(t,Fr(t,n))))},__getitem__:e=>tr(e[0],Fr(e[0],e[1])),groups:(e,t)=>{const[n]=K("groups",e.slice(1),t||j,["default"]),r=[];for(let s=1;s<=e[0].p.t.groups;s++){const i=tr(e[0],s);r.push(i===null&&n!==void 0?n:i)}return new b(r)},groupdict:(e,t)=>{const[n]=K("groupdict",e.slice(1),t||j,["default"]);return Vr([...e[0].p.t.names].map(([r,s])=>{const i=tr(e[0],s);return[r,i===null&&n!==void 0?n:i]}))},start:e=>BigInt(gi(e[0],e.length>1?Fr(e[0],e[1]):0)[0]),end:e=>BigInt(gi(e[0],e.length>1?Fr(e[0],e[1]):0)[1]),span:e=>new b(gi(e[0],e.length>1?Fr(e[0],e[1]):0).map(BigInt)),expand:e=>{const t=Nf(e[0],$n(e[0].p,e[1]));return e[0].p.bytes?Tt(t,!1):t},string:Me("string",e=>e.s),re:Me("re",e=>e.p),pos:Me("pos",e=>BigInt(e.pos)),endpos:Me("endpos",e=>BigInt(e.endpos)),lastindex:Me("lastindex",e=>{let t=-1,n=-1;for(let r=1;r<=e.p.t.groups;r++){const s=e.m.indices[r];s&&s[1]>n&&(t=r,n=s[1])}return t<0?null:BigInt(t)}),lastgroup:Me("lastgroup",e=>{const t=Ze(e,"lastindex");if(t===null)return null;for(const[n,r]of e.p.t.names)if(BigInt(r)===t)return n;return null}),__repr__:e=>{const[t,n]=gi(e[0],0);return`<re.Match object; span=(${t}, ${n}), match=${J(tr(e[0],0))}>`},__bool__:()=>!0}),Be("re",e=>{Object.assign(e,{I:BigInt(Or),IGNORECASE:BigInt(Or),M:BigInt(Jn),MULTILINE:BigInt(Jn),S:BigInt($r),DOTALL:BigInt($r),X:BigInt(Mr),VERBOSE:BigInt(Mr),A:BigInt(Cr),ASCII:BigInt(Cr),U:BigInt(Qn),UNICODE:BigInt(Qn),L:BigInt(cs),LOCALE:BigInt(cs),NOFLAG:0n,DEBUG:128n}),Le(""),e.error=Ht,e.PatternError=Ht,e.Pattern=ds,e.Match=Ko;const t=n=>n==null?0:Number(G(n));A(e,"compile",(n,r)=>{const[s,i]=K("compile",n,r||j,["pattern","flags"],1);return er(s,t(i))});for(const[n,r]of[["match","match"],["fullmatch","full"],["search","search"]])A(e,n,(s,i)=>{const[o,a,l]=K(n,s,i||j,["pattern","string","flags"],2);return mi(er(o,t(l)),r,a)});A(e,"findall",(n,r)=>{const[s,i,o]=K("findall",n,r||j,["pattern","string","flags"],2);return Tf(er(s,t(o)),i)}),A(e,"finditer",(n,r)=>{const[s,i,o]=K("finditer",n,r||j,["pattern","string","flags"],2);return Sf(er(s,t(o)),i)}),A(e,"sub",(n,r)=>{const[s,i,o,a,l]=K("sub",n,r||j,["pattern","repl","string","count","flags"],3);return yi(er(s,t(l)),i,o,a===void 0?0:ee(a),!1)}),A(e,"subn",(n,r)=>{const[s,i,o,a,l]=K("subn",n,r||j,["pattern","repl","string","count","flags"],3);return yi(er(s,t(l)),i,o,a===void 0?0:ee(a),!0)}),A(e,"split",(n,r)=>{const[s,i,o,a]=K("split",n,r||j,["pattern","string","maxsplit","flags"],2);return If(er(s,t(a)),i,o===void 0?0:ee(o))}),A(e,"escape",n=>{w("escape",n,1,1);const r=s=>s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g,i=>"\\"+i);return n[0]instanceof C?Tt(r(Ae(n[0].a)),!1):r(ke(n[0],"pattern"))}),A(e,"purge",()=>(_s.clear(),null))});let ln=null;function ot(e,t,n){ln||(ln=new H("JSONDecodeError",[m.ValueError]),ln.mro=vt(ln),ln.layout="exc",ln.module="json.decoder",ln.user=!0);const r=t.slice(0,n),s=(r.match(/\n/g)||[]).length+1,i=n-r.lastIndexOf(`
`),o=`${e}: line ${s} column ${i} (char ${n})`,a=new de("JSONDecodeError",o);return a.exc=nn(ln,[o]),Object.assign(a.exc.d,{msg:e,doc:t,pos:BigInt(n),lineno:BigInt(s),colno:BigInt(i)}),a}function Af(e,t){const n=e,r=n.length;let s=0;const i=()=>{for(;s<r&&(n[s]===" "||n[s]==="	"||n[s]===`
`||n[s]==="\r");)s++},o=()=>{const c=s++;let _="";for(;;){const d=s;for(;s<r&&n[s]!=='"'&&n[s]!=="\\"&&n.charCodeAt(s)>=32;)s++;if(_+=n.slice(d,s),s>=r)throw ot("Unterminated string starting at",n,c);const h=n[s];if(h==='"')return s++,_;if(h!=="\\")throw ot("Invalid control character at",n,s);const x=n[s+1];if(x===void 0)throw ot("Unterminated string starting at",n,c);const y={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[x];if(y!==void 0){_+=y,s+=2;continue}if(x!=="u")throw ot("Invalid \\escape",n,s);const E=n.slice(s+2,s+6);if(!/^[0-9a-fA-F]{4}$/.test(E))throw ot("Invalid \\uXXXX escape",n,s+1);_+=String.fromCharCode(parseInt(E,16)),s+=6}},a=c=>{if(c>900)throw u("RecursionError","maximum recursion depth exceeded while decoding a JSON document");const _=n[s];if(_==='"')return o();if(_==="{"){s++,i();const h=[];if(n[s]==="}")return s++,l(h);for(;;){if(n[s]!=='"')throw ot(h.length?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,s);const x=o();if(i(),n[s]!==":")throw ot("Expecting ':' delimiter",n,s);if(s++,i(),s>=r)throw ot("Expecting value",n,s);if(h.push([x,a(c+1)]),i(),n[s]==="}")return s++,l(h);if(n[s]!==",")throw ot("Expecting ',' delimiter",n,s);if(s++,i(),n[s]!=='"')throw ot(n[s]==="}"?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",n,n[s]==="}"?s-1-(n.slice(0,s).length-n.slice(0,s).trimEnd().length):s)}}if(_==="["){s++,i();const h=[];if(n[s]==="]")return s++,h;for(;;){if(s>=r)throw ot("Expecting value",n,s);if(h.push(a(c+1)),i(),n[s]==="]")return s++,h;if(n[s]!==",")throw ot("Expecting ',' delimiter",n,s);const x=s;if(s++,i(),n[s]==="]")throw ot("Illegal trailing comma before end of array",n,x)}}const d=/^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(n.slice(s,s+400));if(d&&d[0]!=="-")return s+=d[0].length,d[1]||d[2]?t.parseFloat?z(t.parseFloat,[d[0]],null):parseFloat(d[0]):t.parseInt?z(t.parseInt,[d[0]],null):is(d[0],10);for(const[h,x]of[["null",null],["true",!0],["false",!1]])if(n.startsWith(h,s))return s+=h.length,x;for(const[h,x]of[["NaN",NaN],["Infinity",1/0],["-Infinity",-1/0]])if(n.startsWith(h,s))return s+=h.length,t.parseConstant?z(t.parseConstant,[h],null):x;throw ot("Expecting value",n,s)},l=c=>{if(t.pairsHook)return z(t.pairsHook,[c.map(d=>new b(d))],null);const _=new $;for(const[d,h]of c)ce(_,d,h);return t.hook?z(t.hook,[_],null):_};if(i(),s>=r)throw ot("Expecting value",n,s);const f=a(0);if(i(),s<r)throw ot("Extra data",n,s);return f}function Of(e,t){let n='"';for(const r of e){const s=r.codePointAt(0);if(r==='"')n+='\\"';else if(r==="\\")n+="\\\\";else if(s<32)n+={8:"\\b",9:"\\t",10:"\\n",12:"\\f",13:"\\r"}[s]||"\\u"+s.toString(16).padStart(4,"0");else if(t&&s>126)if(s>65535){const i=s-65536;n+="\\u"+(55296+(i>>10)).toString(16)+"\\u"+(56320+(i&1023)).toString(16)}else n+="\\u"+s.toString(16).padStart(4,"0");else n+=r}return n+'"'}function $f(e,t){const n=new Set,r=i=>{if(Number.isFinite(i))return Jt(i);if(!t.allowNan)throw u("ValueError",`Out of range float values are not JSON compliant: ${Jt(i)}`);return Number.isNaN(i)?"NaN":i>0?"Infinity":"-Infinity"},s=(i,o)=>{if(we(),i==null)return"null";if(i===!0)return"true";if(i===!1)return"false";if(typeof i=="string")return Of(i,t.ascii);if(typeof i=="bigint")return fr(i);if(typeof i=="number")return r(i);if(Array.isArray(i)||i instanceof b){const a=Array.isArray(i)?i:i.items;if(!a.length)return"[]";if(n.has(i))throw u("ValueError","Circular reference detected");n.add(i);const l=a.map(c=>s(c,o+1));if(n.delete(i),t.indent===null)return"["+l.join(t.itemSep)+"]";const f=`
`+t.indent.repeat(o+1);return"["+f+l.join(t.itemSep+f)+`
`+t.indent.repeat(o)+"]"}if(i instanceof $){if(!i.m.size)return"{}";if(n.has(i))throw u("ValueError","Circular reference detected");n.add(i);let a=[...i.m.values()];if(t.sortKeys){const c=a.map(_=>_[0]);Js(c,null,!1),a=c.map(_=>[_,dt(i,_)])}const l=[];for(const[c,_]of a){let d;if(typeof c=="string")d=c;else if(c===!0)d="true";else if(c===!1)d="false";else if(c===null)d="null";else if(typeof c=="bigint")d=fr(c);else if(typeof c=="number")d=r(c);else{if(t.skipKeys)continue;throw u("TypeError",`keys must be str, int, float, bool or None, not ${T(c)}`)}l.push(Of(d,t.ascii)+t.keySep+s(_,o+1))}if(n.delete(i),t.indent===null)return"{"+l.join(t.itemSep)+"}";const f=`
`+t.indent.repeat(o+1);return"{"+f+l.join(t.itemSep+f)+`
`+t.indent.repeat(o)+"}"}if(t.dflt!==null){if(n.has(i))throw u("ValueError","Circular reference detected");n.add(i);const a=s(z(t.dflt,[i],null),o);return n.delete(i),a}throw u("TypeError",`Object of type ${T(i)} is not JSON serializable`)};return s(e,0)}function Mf(e,t){const n=At(e,t,["skipkeys","ensure_ascii","check_circular","allow_nan","cls","indent","separators","default","sort_keys"]);let r=n.indent===void 0||n.indent===null?null:typeof n.indent=="string"?n.indent:" ".repeat(Math.max(0,ee(n.indent))),s=r===null?", ":",",i=": ";if(n.separators!==void 0&&n.separators!==null){const o=Z(n.separators);s=ke(o[0],"separator"),i=ke(o[1],"separator")}return{indent:r,itemSep:s,keySep:i,skipKeys:n.skipkeys!==void 0&&V(n.skipkeys),ascii:n.ensure_ascii===void 0||V(n.ensure_ascii),allowNan:n.allow_nan===void 0||V(n.allow_nan),dflt:n.default===void 0?null:n.default,sortKeys:n.sort_keys!==void 0&&V(n.sort_keys)}}function Cf(e,t){const n=At(e,t,["cls","object_hook","parse_float","parse_int","parse_constant","object_pairs_hook","strict"]),r=s=>n[s]===void 0?null:n[s];return{hook:r("object_hook"),parseFloat:r("parse_float"),parseInt:r("parse_int"),parseConstant:r("parse_constant"),pairsHook:r("object_pairs_hook")}}Be("json",e=>{ot("","",0),e.JSONDecodeError=ln,A(e,"dumps",(n,r)=>(w("dumps",n,1,1),$f(n[0],Mf("dumps",r)))),A(e,"dump",(n,r)=>(w("dump",n,2,2),me(n[1],"write",[$f(n[0],Mf("dump",r))],null),null));const t=n=>typeof n=="string"?n:n instanceof C?rs(n.a,"utf-8"):(()=>{throw u("TypeError",`the JSON object must be str, bytes or bytearray, not ${T(n)}`)})();A(e,"loads",(n,r)=>(w("loads",n,1,1),Af(t(n[0]),Cf("loads",r)))),A(e,"load",(n,r)=>(w("load",n,1,1),Af(t(me(n[0],"read",[],null)),Cf("load",r))))});function g_(e){if(e===null||typeof e!="object"||e instanceof H||e instanceof Ne||e instanceof ye||e instanceof Pe)return e;if(e.cls){const n=D(e.cls,"__copy__");if(n!==void 0)return v(n,e,[])}if(e instanceof b&&!e.cls||e instanceof X&&e.frozen&&!e.cls||e instanceof C&&!e.mut||e instanceof Ee||e instanceof R||e instanceof lr||e instanceof be)return e;let t;if(Array.isArray(e))t=e.slice(),e.cls&&(t.cls=e.cls);else if(e instanceof $)t=Ln(e),e.cls&&(t.cls=e.cls,e.factory!==void 0&&(t.factory=e.factory));else if(e instanceof X)t=Vt(e,e.frozen),e.cls&&(t.cls=e.cls);else if(e instanceof C)t=new C(e.a.slice(),!0);else if(e instanceof b)t=new b(e.items.slice()),t.cls=e.cls;else if(e instanceof oe){if(e.q)return t=me(e,"copy",[],null),t;t=new oe(e.cls);for(const n of Object.keys(e))n!=="cls"&&n!=="d"&&(t[n]=e[n]);e.args&&(t.args=e.args)}else return e;if(e.d){t.d=new ne;for(const n in e.d)t.d[n]=e.d[n]}return t}function fn(e,t){if(e===null||typeof e!="object"||e instanceof H||e instanceof Ne||e instanceof ye||e instanceof Pe||e instanceof Ee||e instanceof R||e instanceof lr||e instanceof C&&!e.mut)return e;const n=t.get(e);if(n!==void 0)return n;if(we(),e.cls){const s=D(e.cls,"__deepcopy__");if(s!==void 0){const i=new $;i.memo=t;const o=v(s,e,[i]);return t.set(e,o),o}}let r;if(Array.isArray(e)){r=[],e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of e)r.push(fn(s,t))}else if(e instanceof b){const s=e.items.map(i=>fn(i,t));if(!e.cls&&s.every((i,o)=>i===e.items[o]))return t.set(e,e),e;r=new b(s),r.cls=e.cls}else if(e instanceof $){r=new $,e.cls&&(r.cls=e.cls,e.factory!==void 0&&(r.factory=e.factory)),t.set(e,r);for(const s of e.m.values())ce(r,fn(s[0],t),fn(s[1],t))}else if(e instanceof X){r=new X(e.frozen),e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of Fs(e))en(r,fn(s,t))}else if(e instanceof C)r=new C(e.a.slice(),!0);else if(e instanceof oe){if(e.q){r=z(e.cls,[[],e.q.maxlen===null?null:BigInt(e.q.maxlen)],null),t.set(e,r);for(const s of qe(e.q))Sr(r.q,fn(s,t));return r}r=new oe(e.cls),t.set(e,r);for(const s of Object.keys(e))s!=="cls"&&s!=="d"&&(r[s]=e[s]);e.args&&(r.args=fn(e.args,t))}else return e;if(t.set(e,r),e.d){r.d=new ne;for(const s in e.d)r.d[s]=fn(e.d[s],t)}return r}Be("copy",e=>{A(e,"copy",t=>(w("copy",t,1,1),g_(t[0]))),A(e,"deepcopy",t=>(w("deepcopy",t,1,2),fn(t[0],t.length>1&&t[1]instanceof $&&t[1].memo?t[1].memo:new Map))),A(e,"replace",(t,n)=>me(t[0],"__replace__",t.slice(1),n)),e.Error=m.Exception}),Be("keyword",e=>{e.kwlist=_i.slice(),e.softkwlist=wf.slice(),A(e,"iskeyword",t=>_i.includes(t[0])),A(e,"issoftkeyword",t=>wf.includes(t[0]))}),Be("io",e=>{e.StringIO=si("StringIO","_io",!1),e.BytesIO=si("BytesIO","_io",!0),e.TextIOWrapper=ni,e.UnsupportedOperation=m.OSError,e.SEEK_SET=0n,e.SEEK_CUR=1n,e.SEEK_END=2n,A(e,"open",(t,n)=>z(Ve.open,t,n))}),Be("os.path",e=>{A(e,"join",t=>t.map(n=>re(n)).reduce((n,r)=>r.startsWith("/")?r:n===""||n.endsWith("/")?n+r:n+"/"+r)),A(e,"exists",t=>g.files.has(re(t[0]))),A(e,"isfile",t=>g.files.has(re(t[0]))),A(e,"isdir",t=>re(t[0])==="/"||re(t[0])==="."),A(e,"basename",t=>re(t[0]).slice(re(t[0]).lastIndexOf("/")+1)),A(e,"dirname",t=>{const n=re(t[0]),r=n.lastIndexOf("/");return r<0?"":n.slice(0,r)||"/"}),A(e,"split",t=>{const n=re(t[0]),r=n.lastIndexOf("/");return new b([r<0?"":n.slice(0,r)||"/",n.slice(r+1)])}),A(e,"splitext",t=>{const n=re(t[0]),r=/^(.*?)(\.[^./]*)?$/.exec(n);return new b([r[1]&&!r[2]?n:r[1],r[2]||""])}),A(e,"abspath",t=>re(t[0]).startsWith("/")?re(t[0]):"/"+re(t[0])),e.sep="/"}),Be("os",e=>{e.path=g.modules["os.path"]||(g.modules["os.path"]=new Pe("os.path",os["os.path"]())),e.environ=new $,e.sep="/",e.linesep=`
`,e.name="posix",e.curdir=".",e.pardir="..",e.devnull="/dev/null",A(e,"getenv",t=>t.length>1?t[1]:null),A(e,"getcwd",()=>"/"),A(e,"listdir",()=>[...g.files.keys()]),A(e,"cpu_count",()=>1n),A(e,"getpid",()=>4242n),A(e,"urandom",t=>new C(Array.from({length:ee(t[0])},()=>Math.floor(Math.random()*256)),!1)),A(e,"remove",t=>{if(!g.files.delete(re(t[0])))throw u("FileNotFoundError",`[Errno 2] No such file or directory: ${tt(re(t[0]))}`);return null}),A(e,"_exit",t=>ei(t))});const Zo=Qe("TypeAliasType","typing",{__repr__:e=>e[0].name,__getitem__:e=>new et(e[0],e[1]instanceof b?e[1].items:[e[1]]),__or__:e=>new gt([e[0],e[1]]),__ror__:e=>new gt([e[1],e[0]]),__call__:()=>{throw u("TypeError","'typing.TypeAliasType' object is not callable")},__value__:Me("__value__",e=>e.value===void 0?e.value=e.thunk():e.value),__type_params__:Me("__type_params__",e=>e.tparams),__parameters__:Me("__parameters__",e=>e.tparams)});Zo.final=!0;function y_(e,t,n){const r=zt(Zo,{name:e,thunk:t,tparams:n,value:void 0});return r.d.__name__=e,r.d.__qualname__=e,r.d.__module__=g.globals.__name__!==void 0?g.globals.__name__:"__main__",r}function Xo(e,t,n){const r=Yt("typing",n).attrs.TypeVar,s=Ct(new ne,t,!1,null),i=[];for(const o of e){const a=z(r,[o.name],null);a.d.__infer_variance__=!0,s.vars[o.name]=a,i.push(a)}for(let o=0;o<e.length;o++){const a=e[o],l=i[o];if(a.bound){let f;try{f=O(a.bound,s)}catch(c){if(!(c instanceof de))throw c;continue}f instanceof b?l.d.__constraints__=f:l.d.__bound__=f}if(a.dflt)try{l.d.__default__=O(a.dflt,s)}catch(f){if(!(f instanceof de))throw f}}return s.tparams=new b(i),s}const Jo=Qe("SimpleNamespace","types",{__init__:(e,t)=>{if(w("SimpleNamespace",e,1,2),e.length>1){const n=new $;pt(n,e[1]);for(const r of n.m.values())e[0].d[re(r[0])]=r[1]}if(t)for(const n in t)e[0].d[n]=t[n];return null},__repr__:e=>$t(e[0],`${e[0].cls===Jo?"namespace":e[0].cls.name}(`,")",()=>Object.keys(e[0].d).map(t=>`${t}=${J(e[0].d[t])}`).join(", ")),__eq__:e=>e[1]instanceof oe&&he(e[1].cls,Jo)?ss(Nn(e[0].d),Nn(e[1].d)):se});Be("types",e=>{Object.assign(e,{SimpleNamespace:Jo,FunctionType:m.function,LambdaType:m.function,BuiltinFunctionType:m.builtin_function_or_method,MethodType:m.method,GeneratorType:m.generator,CoroutineType:m.coroutine,ModuleType:m.module,NoneType:m.NoneType,GenericAlias:m.GenericAlias,UnionType:m.UnionType,EllipsisType:m.ellipsis,NotImplementedType:m.NotImplementedType,MappingProxyType:m.dict,CodeType:Ti("code")})});function ps(e,t){const n=new ye(e,()=>{throw u("TypeError",`Cannot instantiate typing.${e}`)});return n.getitem=t||(r=>new et(n,r instanceof b?r.items:[r])),n.repr=()=>"typing."+e,n}Be("typing",e=>{const t={List:m.list,Dict:m.dict,Set:m.set,FrozenSet:m.frozenset,Tuple:m.tuple,Type:m.type,Text:m.str};Object.assign(e,t);const n=Yt("_collections",g.line).attrs,r=Go();Object.assign(e,{Deque:n.deque,DefaultDict:n.defaultdict,OrderedDict:n.OrderedDict,Counter:null,ChainMap:null});for(const c of["Iterable","Iterator","Generator","Sequence","MutableSequence","Mapping","MutableMapping","Set","MutableSet","Callable","Hashable","Sized","Container","Collection","Reversible","Awaitable","Coroutine","AsyncIterable","AsyncIterator","AsyncGenerator","KeysView","ItemsView","ValuesView","MappingView"])e[c]=r[c];e.AbstractSet=r.Set;const s=Qe("Any","typing",{});s.subhook=()=>!0,e.Any=s,e.Optional=ps("Optional",c=>new gt([c,null])),e.Union=ps("Union",c=>new gt(c instanceof b?c.items:[c]));for(const c of["Literal","Final","ClassVar","Annotated","Concatenate","Required","NotRequired","ReadOnly","Unpack","TypeGuard","TypeIs"])e[c]=ps(c);for(const c of["NoReturn","Never","Self","LiteralString","TypeAlias"])e[c]=ps(c);e.TYPE_CHECKING=!1,e.AnyStr=ps("AnyStr"),A(e,"cast",c=>c[1]),A(e,"overload",c=>c[0]),A(e,"final",c=>c[0]),A(e,"override",c=>c[0]),A(e,"no_type_check",c=>c[0]),A(e,"runtime_checkable",c=>c[0]),A(e,"assert_never",c=>{throw u("AssertionError",`Expected code to be unreachable, but got: ${J(c[0])}`)}),A(e,"assert_type",c=>c[0]),A(e,"reveal_type",c=>(g.errOut.push(`Runtime type is ${tt(T(c[0]))}
`),c[0])),A(e,"get_type_hints",c=>c[0]instanceof H?il(c[0]):new $),A(e,"get_origin",c=>c[0]instanceof et?c[0].origin:null),A(e,"get_args",c=>new b(c[0]instanceof et||c[0]instanceof gt?c[0].args:[]));const i=Qe("TypeVar","typing",{__init__:(c,_)=>(c[0].d.__name__=c[1],c[0].d.__constraints__=new b(c.slice(2)),c[0].d.__bound__=_&&_.bound!==void 0?_.bound:null,null),__repr__:c=>(c[0].d.__infer_variance__===!0?"":"~")+re(c[0].d.__name__)});e.TypeAliasType=Zo,e.TypeVar=i,e.ParamSpec=i,e.TypeVarTuple=i,A(e,"NewType",c=>{const _=ke(c[0],"name"),d=c[1],h=new ye(_,x=>x[0]);return h.d=new ne,h.d.__supertype__=d,h});const o=Qe("Generic","typing",{});o.onSubclass=c=>{c.generic=!0},o.d.__class_getitem__=new Ce(_e("__class_getitem__",c=>{const _=new et(c[0],c[1]instanceof b?c[1].items:[c[1]]);return _.mroEntry=c[0],_})),e.Generic=o;const a=Qe("Protocol","typing",{});a.onSubclass=c=>{c.generic=!0},a.d.__class_getitem__=o.d.__class_getitem__,e.Protocol=a;const l=new H("NamedTuple",[m.tuple]);l.mro=vt(l),l.layout="tuple",l.user=!0,l.module="typing",l.onSubclass=c=>{const _=c.ann||[],d=_.map(y=>y.name),h=[];for(const y of d)if(c.d[y]!==void 0&&!(c.d[y]instanceof Et))h.push(c.d[y]);else if(h.length)throw u("TypeError",`Non-default namedtuple field ${y} cannot follow default field${h.length>1?"s":""} ${d.slice(0,d.indexOf(y)).filter(E=>c.d[E]!==void 0).join(", ")}`);const x=di(c.name,d,h,c.module,!1);for(const y in x.d)(c.d[y]===void 0||d.includes(y))&&(c.d[y]=x.d[y]);c.bases=[m.tuple],c.mro=vt(c),c.slots=new Set},e.NamedTuple=l,l.fast=(c,_)=>{const d=ke(c[0],"typename"),h=c.length>1?Z(c[1]).map(x=>re(Z(x)[0])):_?Object.keys(_):[];return di(d,h,[],g.globals.__name__||"__main__",!1)};const f=new H("TypedDict",[m.dict]);f.mro=vt(f),f.layout="dict",f.user=!0,f.module="typing",f.onSubclass=c=>{c.fast=(_,d)=>{const h=new $;return kr(h,_,d||j,c.name),h},c.bases=[m.dict],c.mro=vt(c)},f.fast=c=>{const _=new H(ke(c[0],"typename"),[m.dict]);return _.mro=vt(_),_.layout="dict",_.user=!0,f.onSubclass(_),_},e.TypedDict=f}),Ue.collections=String.raw`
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
`,Ue.functools=String.raw`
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
`,Ue.abc=String.raw`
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
`,Ue.dataclasses=String.raw`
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
`,Ue.enum=String.raw`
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
`,Ue.fractions=String.raw`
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
`,Ue.statistics=String.raw`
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
`,Ue.string=String.raw`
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
`,Ue.textwrap=String.raw`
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
`,Ue.queue=String.raw`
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
`,Ue.contextlib=String.raw`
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
`,Ue.numbers=String.raw`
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
`,Ue.__future__=String.raw`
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
`,Ue.pprint=String.raw`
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
`,Ue.decimal=String.raw`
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
`,Ue.calendar=String.raw`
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
`,Ue.datetime=String.raw`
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
`,Ue.asyncio=String.raw`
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
`;class Ff extends Error{}class qf{constructor(){this.n=0}}const w_=2e4,qr=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Imag"||e.k==="Bytes"||e.k==="Unary"&&e.op==="-"&&e.e.k==="Num"||(e.k==="List"||e.k==="Tuple"||e.k==="Set")&&!e.st&&e.items.length<12&&e.items.every(qr)||e.k==="Dict"&&e.keys.length<12&&e.keys.every((t,n)=>t!==null&&qr(t)&&qr(e.vals[n]));function b_(e){const t=new Set,n=(r,s)=>{if(!(r===null||typeof r!="object"||t.has(r))){if(Array.isArray(r)){for(const i of r)n(i,s);return}if(t.add(r),typeof r.k=="string"){if(r.dbg=1,s&&(r.nb=1),r.k==="Comp"){r.gens.forEach((i,o)=>{n(i.target,!0),n(i.iter,s||o>0),n(i.ifs,!0)}),n(r.elt,!0),r.value&&n(r.value,!0);return}if(r.k==="Lambda"){n(r.params,s),n(r.body,!0),n(r.lbody,!0);return}}for(const i in r)i!=="scope"&&n(r[i],s)}};n(e,!1)}function nr(e,t,n){return ms(e,{n:t,fp:n?new Set:null})}function ms(e,t){if(t.n<=0)return"…";const n=t.n;let r;if(e==null)r="None";else if(typeof e=="string")if(e.length>t.n+8){const s=J(e.slice(0,Math.max(4,t.n)));r=s.slice(0,-1)+"…"+s.slice(-1)}else r=J(e);else if(typeof e!="object")r=J(e),r.length>60&&typeof e=="bigint"&&(r=r.slice(0,24)+"…"+r.slice(-8));else if(Array.isArray(e))r=Qo("[","]",e,t);else if(e instanceof b)r=Qo("(",e.items.length===1?",)":")",e.items,t);else if(e instanceof X){const s=Fs(e);r=s.length?(e.frozen?"frozenset(":"")+Qo("{","}",s,t)+(e.frozen?")":""):e.frozen?"frozenset()":"set()"}else if(e instanceof $){let s="{",i=!0;for(const[o,a]of e.m.values()){if(t.n<=0){s+=", …";break}s+=(i?"":", ")+ms(o,t)+": "+ms(a,t),t.n-=4,i=!1}r=s+"}"}else e instanceof oe?r=e.cls.user?t.fp?x_(e,t):`<${e.cls.name} object>`:E_(e):e instanceof Ne?r=`<function ${e.name}>`:e instanceof H?r=`<class '${e.name}'>`:e instanceof Pe?r=`<module '${e.name}'>`:e instanceof ye||e instanceof Zt?r=`<built-in function ${e.name}>`:e instanceof Xe?r=`<bound method ${e.f&&e.f.name?e.f.name:""}>`:e instanceof Ee||e instanceof R||e instanceof be||e instanceof C?(r=J(e),r.length>t.n+8&&(r=r.slice(0,Math.max(8,t.n))+"…")):r=`<${T(e)} object>`;return t.n=n-r.length,r}function Qo(e,t,n,r){let s=e;for(let i=0;i<n.length;i++){if(r.n<=0){s+=(i?", ":"")+"…";break}s+=(i?", ":"")+ms(n[i],r),r.n-=2}return s+t}function x_(e,t){if(!e.d||t.fp.has(e))return`<${e.cls.name} object>`;t.fp.add(e);let n=`<${e.cls.name}`;for(const r in e.d){if(t.n<=0){n+=" …";break}n+=" "+r+"="+ms(e.d[r],t),t.n-=r.length+2}return n+">"}let wi=e=>e();function E_(e){try{return wi(()=>J(e))}catch{return`<${T(e)} object>`}}const k_=e=>e===null||typeof e!="object"||Array.isArray(e)||e instanceof b||e instanceof $||e instanceof X||e instanceof Ee||e instanceof R||e instanceof C||e instanceof be||e instanceof oe;function Df(e,t){const n=T(e),r=nr(e,90);let s=null,i=0;if(Array.isArray(e)||e instanceof b){const a=Array.isArray(e)?e:e.items;i=a.length,s=a.slice(0,40).map((l,f)=>[String(f),l])}else if(e instanceof X){const a=Fs(e);i=a.length,s=a.slice(0,40).map(l=>["",l])}else if(e instanceof $){i=e.m.size,s=[];for(const[a,l]of e.m.values()){if(s.length>=40)break;s.push([nr(a,30),l])}}else if(e instanceof oe&&e.cls.user&&e.d){s=[];for(const a in e.d){if(s.length>=40)break;s.push([a,e.d[a]])}i=-1}const o={t:n,r};return s&&i>=0&&(o.n=i),s&&s.length&&t.n>0&&(t.n-=s.length,o.c=s.map(([a,l])=>[a,Df(l,t)])),o}function N_(e){if(e==null)return!1;switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0}if(Array.isArray(e)&&!e.cls)return e.length>0;if(e instanceof b&&!e.cls)return e.items.length>0;if(e instanceof $&&!e.cls)return e.m.size>0}function I_(e,t,n={}){const r=qo(e);b_(r);const s=Ta(String(e)),i=[0];for(let p=0;p<s.length;p++)s[p]===`
`&&i.push(p+1);const o=p=>{let I=0,S=i.length-1;for(;I<S;){const q=I+S+1>>1;i[q]<=p?I=q:S=q-1}return I+1},a=p=>p.replace(/\s*\n\s*/g," "),l=p=>a(s.slice(p.p,p.q)),f=(p,I=70)=>p.length>I?p.slice(0,I-1)+"…":p,c=n.maxSteps||w_,_=lf(t,{maxSteps:n.maxRunSteps||12e6,maxMs:n.maxMs||2500}),d=[],h=[];let x=0,y=1,E=null,k=0;const M=p=>{if(p.dbgB)return p.dbgB;let I=p.line||0;const S=new Set,q=L=>{if(!(L===null||typeof L!="object"||S.has(L))){if(S.add(L),Array.isArray(L)){L.forEach(q);return}typeof L.k=="string"&&(L.line>I&&(I=L.line),L.q!==void 0&&L.q>0&&(I=Math.max(I,o(L.q-1))));for(const Y in L)Y!=="scope"&&q(L[Y])}};return q(p),p.dbgB=I},F=p=>p&&p.length?[p[0].line,Math.max(...p.map(M))]:null;function W(p,I,S){const q=p.qualname.includes(".")&&!p.qualname.includes("<locals>")&&I.length&&I[0]instanceof oe,L=(q?I.slice(1):I).map(U=>nr(U,24));if(S)for(const U in S)L.push(U+"="+nr(S[U],24));const Y=p.P,B=[...Y.args.map(U=>U.name),...Y.vararg?[Y.vararg]:[],...Y.kwonly.map(U=>U.name),...Y.kwarg?[Y.kwarg]:[]];return{id:y++,f:p,env:null,t:f(`${q?p.qualname:p.name}(${L.join(", ")})`,64),a:p.node.line,b:M(p.node),ln:p.node.line,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!0,params:B}}const Ie={id:0,f:null,env:null,t:"",a:0,b:0,ln:0,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!1};h.push(Ie);const Mn=p=>p===null||typeof p!="object";function Dr(p){const I=p===Ie?_.globals:p.env&&p.env.vars;if(!I)return p.vs;const S=[];let q=!0,L=0;for(const Y in I){if(p===Ie&&Y.startsWith("__")&&Y.endsWith("__"))continue;const B=I[Y];if(B===void 0)continue;let U=p.vc.get(Y);if(!U||U.v!==B||!Mn(B)){const cn=Mn(B)?null:nr(B,3e3,!0);!U||(Mn(B)?U.v!==B:U.fp!==cn||T(U.v)!==T(B))?(U={v:B,fp:cn,view:Df(B,{n:200})},p.vc.set(Y,U)):(U.v=B,U.fp=cn)}const $e=p.vs[L];(!$e||$e[0]!==Y||$e[1]!==U.view)&&(q=!1),S.push($e&&$e[0]===Y&&$e[1]===U.view?$e:[Y,U.view]),L++}return q&&S.length===p.vs.length?p.vs:p.vs=S}function un(p,I){const S=I?Dr(p):p.vs,q=p.snap;return q&&q.ln===p.ln&&q.box===p.bs&&q.sk===p.sk&&q.v===S?q:p.snap={id:p.id,t:p.t,a:p.a,b:p.b,ln:p.ln,box:p.bs,sk:p.sk,v:S}}function ve(p,I){if(d.length>=c)throw new Ff;E=null;const S=h.length-1,q=d[d.length-1],L=h.map((B,U)=>un(B,U===0||U>=S-1||B.vs.some($e=>$e[1].c||$e[1].n!==void 0))),Y=q&&q.fr.length===L.length&&L.every((B,U)=>B===q.fr[U]);d.push({k:p,fr:Y?q.fr:L,o:_.outLen,i:_.lineIdx,m:I})}function bi(p,I,S,q){const L=[...p.reps.keys()].filter(B=>B.p>=I&&B.q<=S).sort((B,U)=>B.p-U.p);let Y=I;for(const B of L)B.p<Y||(B.p>Y&&q.push([a(s.slice(Y,B.p)),0]),q.push([p.reps.get(B),p.hot.has(B)?2:1]),Y=B.q);return Y<S&&q.push([a(s.slice(Y,S)),0]),q}function Lf(p){const I=p.root;if(p.reps.has(I))return[[p.reps.get(I),p.hot.has(I)?2:1]];if(!p.aug)return bi(p,I.p,I.q,[]);const S=bi(p,I.l.p,I.l.q,[]);return S.push([` ${p.aug} `,0]),bi(p,I.r.p,I.r.q,S)}const ea=(p,I)=>p.reps.has(I)?p.reps.get(I):I===p.root&&p.aug?Lf(p).map(S=>S[0]).join(""):bi(p,I.p,I.q,[]).map(S=>S[0]).join(""),ta=(p,I)=>{p.bs={p:I.root.p,q:I.root.q,seg:Lf(I)}};function na(p,I,S,q,L){const Y=S===I.root,B=p.cur;for(const Te of I.reps.keys())if(Te!==S&&Te.p<=S.p&&S.q<=Te.q)return;if(Y&&B.k==="Expr"&&q===null&&S.k==="Call"){const Te=d.length?d[d.length-1].o:0,ir=_.outLen>Te?_.out.join("").slice(Te):null;ve("e",[L?["eRetNone",L]:ir!==null?["ePrint",f(ir.replace(/\n$/,""),80)]:["eDone",f(ea(I,S))]]);return}if(!k_(q)||!Y&&S.k==="Name"&&q instanceof oe&&q.cls.user)return;const U=nr(q,60),$e=f(ea(I,S));if(U===l(S)||U===$e)return;const cn=S.k==="Call"&&S.args.length===1&&!S.args[0].star?ea(I,S.args[0].e):"";if(S.k==="Name"&&!Y&&I.names&&d.length-1===I.namesAt){I.reps.set(S,U),I.hot.add(S),I.names.push(S.id),ta(p,I);const Te=d[d.length-1].m;Te[0]=["eNames",I.names.slice()],d.pop(),ve("e",Te);return}for(const Te of[...I.reps.keys()])Te.p>=S.p&&Te.q<=S.q&&I.reps.delete(Te);I.reps.set(S,U),I.hot=new Set([S]),ta(p,I);let sr;if(S.k==="Name")sr=["eNames",[S.id]];else if(S.k==="Call"){const Te=S.fn.k==="Name"?S.fn.id:"";L?sr=["eRet",L,U]:Te==="input"?sr=["eInput",U]:(Te==="int"||Te==="float")&&/^['"]/.test(cn)?sr=["eConv",$e,U,Te]:sr=["eGives",$e,U]}else sr=["eIs",$e,U];const ys=[sr];if(Y){const Te=I.dec;if(Te){const ir=N_(q);ir!==void 0&&(ys[0]=[Te.kind==="while"?"eWhile":"eIf",$e,U,ir,Te.kind,ir?"":Te.next,Te.round||0],p.sk=ir?Te.yes:Te.no,p.skN=1,ta(p,I))}else I.aug?ys[0]=["eAug",$e,U,l(I.root.l)]:B.k==="Assign"?ys.push(["toVar",B.targets.map(l).join(" = ")]):B.k==="Return"&&ys.push(["retVal",U])}ve("e",ys),I.names=S.k==="Name"&&!Y?[S.id]:null,I.namesAt=d.length-1}function Lr(p,I,S,q,L){p.cur=I,p.ln=I.line,p.sk&&(p.skN>0?p.skN--:p.sk=null),p.box=q&&!qr(q)&&q.p!==void 0?{root:q,aug:"",reps:new Map,hot:new Set,dec:L||null,names:null,namesAt:-1,outAt:_.outLen}:null,p.bs=null;const Y=[S];p.fresh&&(p.fresh=!1,Y.unshift(["call",p.t,p.params])),ve("s",Y)}const hs={},T_=p=>p.k==="Name"||p.k==="Num"||p.k==="Str"||p.k==="Unary"&&p.e.k==="Num";function vf(p,I){x++;try{if(p.k==="Name")return Pn(p,I);if(p.k==="Attr"&&p.obj.k==="Name"){const S=Pn(p.obj,I);return S instanceof oe&&S.cls.user&&S.d&&S.d[p.name]!==void 0&&!S.cls.ga?S.d[p.name]:hs}if(p.k==="Index"&&p.obj.k==="Name"&&p.idx.k!=="Slice"&&T_(p.idx)){const S=Pn(p.obj,I);if((Array.isArray(S)||S instanceof $)&&!S.cls)return ge(S,gs(p.idx,I))}}catch(S){if(!Ft(S))throw S}finally{x--}return hs}const ra=p=>(p.k==="Tuple"||p.k==="List")&&!p.paren?p.items.map(ra).join(", "):l(p),S_=p=>p.k==="Call"&&p.fn.k==="Name"&&p.fn.id==="print";function A_(p,I,S){let q=null,L,Y=hs;switch(p.k){case"Expr":q=p.e,L=[S_(p.e)?"sPrint":"sExpr"];break;case"Assign":{q=p.value;const U=p.targets.map(ra).join(" = ");L=qr(p.value)?["sAssignLit",U,l(p.value)]:["sAssign",U];break}case"AnnAssign":q=p.value,L=p.value?["sAssign",l(p.target)]:["sOther"];break;case"AugAssign":Y=vf(p.target,I),q=Y!==hs&&p.target.p!==void 0?{k:"BinOp",op:p.op,l:p.target,r:p.value,p:p.target.p,q:p.value.q}:p.value,L=["sAug",l(p.target),p.op,l(p.value)];break;case"Return":q=p.value,L=p.value?["sReturn",f(l(p.value),50)]:["sReturnNone"];break;case"Def":L=["sDef",p.name];break;case"Class":L=["sClass",p.name];break;case"Import":L=["sImport",p.names.map(U=>U.name).join(", ")];break;case"ImportFrom":L=["sImport",p.mod];break;case"Break":L=["sBreak"];break;case"Continue":L=["sContinue"];break;case"Pass":L=["sPass"];break;case"Try":L=["sTry"];break;case"Raise":q=p.exc,L=["sRaise"];break;case"Assert":q=p.test,L=["sAssert"];break;case"Global":L=["sGlobal",p.names.join(", ")];break;case"Nonlocal":L=["sNonlocal",p.names.join(", ")];break;case"Match":q=p.subject,L=["sMatch"];break;default:L=["sOther"]}Lr(S,p,L,q);const B=S.box;if(p.k==="AugAssign"&&B&&q!==p.value){B.aug=p.op,na(S,B,p.target,Y);const U=xi(p,I);if(S.box===B){const $e=vf(p.target,I);$e!==hs&&na(S,B,B.root,$e)}return U}return xi(p,I)}function Rf(p,I,S,q){we(),g.line=p.line;const L=p.orelse,Y=L.length===1&&L[0].k==="If"&&L[0].line!==p.line&&/^\s*elif\b/.test(s.slice(i[L[0].line-1],i[L[0].line]||s.length)),B=F(p.body),U=L.length?[B?B[1]+1:p.line+1,Math.max(...L.map(M))]:null;return Lr(S,p,[q==="elif"?"sElif":"sIf",f(l(p.test),60)],p.test,{kind:q,next:Y?"elif":L.length?"else":"",yes:U,no:B}),V(O(p.test,I))?it(p.body,I):Y?Rf(L[0],I,S,"elif"):L.length?it(L,I):0}function O_(p,I,S){const q=F(p.body);for(let L=1;we(),g.line=p.line,Lr(S,p,["sWhile",f(l(p.test),60),L],p.test,{kind:"while",next:"",yes:null,no:q,round:L}),!!V(O(p.test,I));L++){let Y=0;for(let B=0;B<p.body.length&&(Y=wt(p.body[B],I))===0;B++);if(Y===yn)return 0;if(Y===Ke)return Ke}return p.orelse.length?it(p.orelse,I):0}function $_(p,I,S){we(),g.line=p.line;const q=ra(p.target),L=new qf;Lr(S,p,["sFor0",f(l(p.iter),60)],p.iter);const Y=Q(O(p.iter,I));let B=0;for(let U=Y();U!==N;U=Y()){B++,p.target.k==="Name"?rt(p.target,U,I):st(p.target,U,I),Lr(S,p,["sFor",q,nr(U,40),B,L]);let $e=0;for(let cn=0;cn<p.body.length&&($e=wt(p.body[cn],I))===0;cn++);if($e===yn)return 0;if($e===Ke)return Ke;we()}return L.n=B,B||(S.sk=F(p.body),S.skN=2),Lr(S,p,["sForEnd",B]),p.orelse.length?it(p.orelse,I):0}function M_(p,I){let S=I.pyType||"Error",q=I.message||"";x++;try{S=Zr(I).name,q=Ra(I)}catch{}finally{x--}ve("x",[["raise",S,f(String(q),120)]])}const gs=O,xi=wt,Ei=Dt,zf=Lt,C_=(p,I)=>{if(x||!p.dbg||p.nb)return gs(p,I);const S=h[h.length-1],q=S.box;if(!q||p.p===void 0||p.p<q.root.p||p.q>q.root.q)return gs(p,I);const L=k,Y=gs(p,I);if(S.box===q&&!qr(p)){const B=E,U=p.k==="Call"&&B&&B.at>L&&B.v===Y&&(p.fn.k==="Name"?Pn(p.fn,I)===B.f:p.fn.k!=="Attr"||p.fn.name===B.f.name)?B.f.name:"";na(S,q,p,Y,U)}return Y},F_=(p,I)=>{if(x||!p.dbg||!p.line)return xi(p,I);const S=h[h.length-1];S.f&&!S.env&&(S.env=I);try{return p.k==="If"?Rf(p,I,S,"if"):p.k==="While"?O_(p,I,S):p.k==="For"&&!p.isAsync?$_(p,I,S):A_(p,I,S)}catch(q){throw q instanceof de&&!q.dbgSeen&&(q.dbgSeen=!0,M_(S,q)),q}},q_=(p,I,S)=>{const q=p.node;if(x||q.isGen||q.isAsync)return Ei(p,I,S);if(!q.dbg||q.k==="Lambda"){x++;try{return Ei(p,I,S)}finally{x--}}const L=W(p,I,S),Y=++k;h.push(L);let B=!1,U;try{return U=Ei(p,I,S),B=!0,U}finally{h.pop(),B&&(E={f:p,v:U,at:Y})}},D_=(p,I,S)=>{x++;try{return zf(p,I,S)}finally{x--}},L_=g,v_=wi;g=_,wi=p=>{x++;try{return p()}finally{x--}},O=C_,wt=F_,Dt=q_,Lt=D_;let rr="ok",Cn=null;try{Ie.env=ff(_),it(r,Ie.env)}catch(p){p instanceof Ff?rr="long":{status:rr,error:Cn}=uf(p,_)}finally{O=gs,wt=xi,Dt=Ei,Lt=zf,g=L_,wi=v_}h.length=1,Ie.box=null,Ie.bs=null,Ie.sk=null,Cn&&Cn.line&&(Ie.ln=Cn.line);const R_=rr==="ok"?["end"]:rr==="long"?["cut",c]:rr==="tle"?["tle"]:rr==="ole"?["ole"]:["endErr",Cn.type,f(String(Cn.msg||""),120),Cn.line||0];d.length=Math.min(d.length,c),_.steps=0;const z_=g;g=_;try{d.push({k:"end",fr:[un(Ie,!0)],o:_.outLen,i:_.lineIdx,m:[R_]})}finally{g=z_}for(const p of d)for(const I of p.m)for(let S=1;S<I.length;S++)I[S]instanceof qf&&(I[S]=I[S].n);return{status:rr,error:Cn,src:s,steps:d,stdout:_.out.join(""),lines:_.lines,ms:_t()-_.t0}}return{compile:qo,execute:cf,run:Qc,debug:I_,tokenize:Yr,PyError:de,formatValue:Er,pyRepr:J}})();typeof module<"u"&&module.exports&&(module.exports=PyMini),typeof WorkerGlobalScope<"u"&&(self.onmessage=de=>self.postMessage(PyMini.run(...de.data)));
